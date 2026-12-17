// The flow cytometry library in the private bucket (no domain, no r2.dev URL):
//   library/index.json                       every exported case and its tubes
//   library/<case>/<tube>/{channels.json,events.p12.br or events.u16}
//   library/<case>/case.json                 title, gates and plots, as last saved
//   history/<case>/<when saved>.json         every version a save replaced
import { listR2Files, getVersionedFile, putFileIfVersion } from "@/shared/services/r2-storage";
import { readSavedCase } from "@/features/public/flow-sim/saved-case";
import { caseName, type FlowCase, type LibraryCase } from "@/features/public/flow-sim/library";
import type { CaseDef } from "@/features/public/flow-sim/types";
import { CASE_ID } from "./case-schema";

const BUCKET = "pathology-bites-sources";
const LIBRARY = "cases/flow/library/";
const HISTORY = "cases/flow/history/";
const FILE = new RegExp(
  `^(index\\.json|(lbcl|case-[0-9a-f]{12})/(case\\.json|tube\\d{1,2}/(channels\\.json|events\\.(u16|p12\\.br))))$`
);

export const readLibraryFile = async (path: string) =>
  FILE.test(path) ? getVersionedFile(BUCKET, LIBRARY + path) : null;

const readJson = (body: Uint8Array) => JSON.parse(new TextDecoder().decode(body));

async function readIndex(): Promise<LibraryCase[]> {
  const file = await readLibraryFile("index.json");
  return file ? readJson(file.body) : [];
}

/** Tubes of a case that is not in the index (the demo case): its channels are those it plots. */
const fromSaved = (c: CaseDef): LibraryCase => ({
  id: c.id,
  tubes: c.tubes.map((t) => ({
    id: t.id,
    channels: [...new Set(t.panels.flatMap((p) => [p.x, p.y]))],
  })),
});

/** Every case, with what was last saved for it. */
export async function listFlowCases(): Promise<FlowCase[]> {
  const [index, listed] = await Promise.all([
    readIndex(),
    listR2Files({ bucket: BUCKET, prefix: LIBRARY, maxKeys: 1000 }),
  ]);
  const savedIds = listed.files
    .map((f) => f.key.slice(LIBRARY.length).split("/"))
    .filter(([id, file]) => file === "case.json" && CASE_ID.test(id))
    .map(([id]) => id);
  const saved = new Map(
    await Promise.all(
      savedIds.map(async (id) => {
        const file = await readLibraryFile(`${id}/case.json`);
        return [
          id,
          file && { def: readSavedCase(readJson(file.body)), at: file.lastModified },
        ] as const;
      })
    )
  );
  const known = new Set(index.map((c) => c.id));
  const extra = savedIds.filter((id) => !known.has(id)).map((id) => fromSaved(saved.get(id)!.def));
  return [...extra, ...index].map((c) => {
    const s = saved.get(c.id);
    return {
      id: c.id,
      tubes: c.tubes.map((t) => ({ id: t.id, channels: t.channels })),
      title: s?.def.title ?? caseName(c.id),
      populations: s?.def.tubes.reduce((n, t) => n + t.populations.length, 0) ?? 0,
      savedAt: s?.at?.toISOString() ?? null,
    };
  });
}

export type SaveResult =
  | { status: "saved"; version: string }
  | { status: "conflict"; version: string | null }
  | { status: "unknown-case" };

/** Save a case if it is still at `base`, keeping a copy of the version it replaces. */
export async function saveFlowCase(def: CaseDef, base: string | null): Promise<SaveResult> {
  const path = `${def.id}/case.json`;
  const current = await readLibraryFile(path);
  if ((current?.version ?? null) !== base)
    return { status: "conflict", version: current?.version ?? null };

  const tubes = current
    ? (readJson(current.body) as CaseDef).tubes
    : (await readIndex()).find((c) => c.id === def.id)?.tubes;
  const ids = (ts: { id: string }[]) =>
    ts
      .map((t) => t.id)
      .sort()
      .join();
  if (!tubes || ids(tubes) !== ids(def.tubes)) return { status: "unknown-case" };

  if (current) {
    const when = (current.lastModified ?? new Date()).toISOString().replace(/[:.]/g, "-");
    // Named by version too, so a copy that is already there is this same one.
    const copy = `${HISTORY}${def.id}/${when}-${current.version}.json`;
    await putFileIfVersion(BUCKET, copy, current.body, "application/json", null);
  }
  const version = await putFileIfVersion(
    BUCKET,
    LIBRARY + path,
    JSON.stringify(def, null, 2) + "\n",
    "application/json",
    base
  );
  if (version) return { status: "saved", version };
  return { status: "conflict", version: (await readLibraryFile(path))?.version ?? null };
}
