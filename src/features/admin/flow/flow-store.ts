// The flow cytometry library in the private bucket (no domain, no r2.dev URL):
//   library/index.json                       every exported case and its tubes
//   library/<case>/<tube>/{channels.json,events.p12.br or events.u16}
//   library/<case>/<tube>/umap.p12.br        where each event lies on the tube's UMAP, once one was made
//   library/<case>/case.json                 title, gates and plots, as last saved
//   history/<case>/<when saved>.json         every version a save replaced
//   deleted/<case>/...                       a deleted case: its files, and entry.json (its index entry)
//   deleted/<case>/<tube>/...                a deleted tube: its files, and entry.json ({listed, saved})
import {
  copyR2Object,
  deleteFromR2,
  getVersionedFile,
  listR2Files,
  putFileIfVersion,
} from "@/shared/services/r2-storage";
import { readSavedCase } from "@/features/public/flow-sim/saved-case";
import { caseName, type FlowCase, type LibraryCase } from "@/features/public/flow-sim/library";
import type { CaseDef } from "@/features/public/flow-sim/types";
import { isMap, MAP_FILE } from "@/features/public/flow-sim/map-file";
import { brotliCompressSync, constants as zlib } from "node:zlib";
import { CASE_ID, TUBE_ID } from "./case-schema";
import { checkPlanes, type UploadTube } from "./upload-schema";

const BUCKET = "pathology-bites-sources";
const LIBRARY = "cases/flow/library/";
const HISTORY = "cases/flow/history/";
const DELETED = "cases/flow/deleted/";
const FILE = new RegExp(
  `^(index\\.json|(lbcl|case-[0-9a-f]{12})/(case\\.json|tube\\d{1,2}/(channels\\.json|(events\\.(u16|p12\\.br)|umap\\.p12\\.br))))$`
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
    channels: [...new Set(t.panels.filter((p) => !isMap(p)).flatMap((p) => [p.x, p.y]))],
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

/** Copy the version a write is about to replace to history/. */
async function keepVersion(
  id: string,
  current: NonNullable<Awaited<ReturnType<typeof readLibraryFile>>>
) {
  const when = (current.lastModified ?? new Date()).toISOString().replace(/[:.]/g, "-");
  // Named by version too, so a copy that is already there is this same one.
  const copy = `${HISTORY}${id}/${when}-${current.version}.json`;
  await putFileIfVersion(BUCKET, copy, current.body, "application/json", null);
}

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

  if (current) await keepVersion(def.id, current);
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

/**
 * Take a case out of the library. Its files move to deleted/, so it can be put back.
 * Everything is copied before anything is removed, and the index goes last: a delete that
 * fails half way leaves the case listed, and deleting it again finishes the job.
 */
export async function deleteFlowCase(id: string): Promise<"deleted" | "unknown-case"> {
  if (!CASE_ID.test(id)) return "unknown-case";
  const listed = await listR2Files({ bucket: BUCKET, prefix: `${LIBRARY}${id}/`, maxKeys: 1000 });
  const keys = listed.files.map((f) => f.key);
  const entry = (await readIndex()).find((c) => c.id === id);
  if (!entry && keys.length === 0) return "unknown-case";

  const aside = (key: string) => DELETED + key.slice(LIBRARY.length);
  await Promise.all(keys.map((key) => copyR2Object(key, aside(key), BUCKET, BUCKET)));
  if (entry) {
    const path = `${DELETED}${id}/entry.json`;
    const old = await getVersionedFile(BUCKET, path);
    const body = JSON.stringify(entry);
    if (!(await putFileIfVersion(BUCKET, path, body, "application/json", old?.version ?? null)))
      throw new Error(`flow case ${id}: could not keep its index entry`);
  }
  await Promise.all(keys.map((key) => deleteFromR2(key, BUCKET)));

  await changeIndex((index) =>
    index.some((c) => c.id === id) ? index.filter((c) => c.id !== id) : null
  );
  return "deleted";
}

/** Rewrite the case index. Two changes at once: whoever loses reads it again. null = nothing to change. */
async function changeIndex(change: (index: LibraryCase[]) => LibraryCase[] | null): Promise<void> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const file = await readLibraryFile("index.json");
    const next = file && change(readJson(file.body));
    if (!next) return;
    const key = LIBRARY + "index.json";
    const body = JSON.stringify(next);
    if (await putFileIfVersion(BUCKET, key, body, "application/json", file.version)) return;
  }
  throw new Error("flow cases: the index kept changing");
}

export type DeleteTubeResult =
  | { status: "deleted"; version: string | null }
  | { status: "conflict"; version: string | null }
  | { status: "unknown-tube" }
  | { status: "last-tube" };

/**
 * Take one tube out of a case that is still at `base`. As with a whole case, its files and what was
 * saved for it are kept in deleted/ first, and a delete that fails half way can be repeated.
 */
export async function deleteFlowTube(
  id: string,
  tubeId: string,
  base: string | null
): Promise<DeleteTubeResult> {
  if (!CASE_ID.test(id) || !TUBE_ID.test(tubeId)) return { status: "unknown-tube" };
  const path = `${id}/case.json`;
  const [current, index] = await Promise.all([readLibraryFile(path), readIndex()]);
  const saved: CaseDef | null = current ? readJson(current.body) : null;
  const listed = index.find((c) => c.id === id);
  const isIt = (t: { id: string }) => t.id === tubeId;
  const not = <T extends { id: string }>(tubes: T[]) => tubes.filter((t) => !isIt(t));
  if (!saved?.tubes.some(isIt) && !listed?.tubes.some(isIt)) return { status: "unknown-tube" };
  if ((current?.version ?? null) !== base)
    return { status: "conflict", version: current?.version ?? null };
  if ([saved, listed].some((c) => c && !not<{ id: string }>(c.tubes).length))
    return { status: "last-tube" };

  const folder = `${id}/${tubeId}/`;
  const found = await listR2Files({ bucket: BUCKET, prefix: LIBRARY + folder, maxKeys: 1000 });
  const keys = found.files.map((f) => f.key);
  await Promise.all(
    keys.map((key) => copyR2Object(key, DELETED + key.slice(LIBRARY.length), BUCKET, BUCKET))
  );
  const entryPath = `${DELETED}${folder}entry.json`;
  const old = await getVersionedFile(BUCKET, entryPath);
  const entry = JSON.stringify({
    ...(old && readJson(old.body)),
    ...(listed?.tubes.some(isIt) && { listed: listed.tubes.find(isIt) }),
    ...(saved?.tubes.some(isIt) && { saved: saved.tubes.find(isIt) }),
  });
  const kept = old?.version ?? null;
  if (!(await putFileIfVersion(BUCKET, entryPath, entry, "application/json", kept)))
    throw new Error(`flow tube ${folder}: could not keep its entry`);

  await changeIndex((all) =>
    all.some((c) => c.id === id && c.tubes.some(isIt))
      ? all.map((c) => (c.id === id ? { ...c, tubes: not(c.tubes) } : c))
      : null
  );
  let version: string | null = null;
  if (current && saved) {
    await keepVersion(id, current);
    const body = JSON.stringify({ ...saved, tubes: not(saved.tubes) }, null, 2) + "\n";
    version = await putFileIfVersion(BUCKET, LIBRARY + path, body, "application/json", base);
    if (!version)
      return { status: "conflict", version: (await readLibraryFile(path))?.version ?? null };
  }
  // Nothing points at the files any more and copies are kept, so a leftover does no harm.
  await Promise.allSettled(keys.map((key) => deleteFromR2(key, BUCKET)));
  return { status: "deleted", version };
}

const compress = (bytes: Uint8Array) =>
  brotliCompressSync(bytes, {
    params: { [zlib.BROTLI_PARAM_QUALITY]: 9, [zlib.BROTLI_PARAM_LGWIN]: 24 },
  });

/**
 * Store a tube's UMAP, as the browser worked it out: two positions per event, packed as events are.
 * It follows from the events, so a later one simply replaces it.
 */
export async function putTubeMap(
  id: string,
  tubeId: string,
  data: string
): Promise<"stored" | "unknown-tube" | "bad-data"> {
  const folder = `${id}/${tubeId}/`;
  const meta = await readLibraryFile(`${folder}channels.json`);
  if (!meta) return "unknown-tube";
  const bytes = new Uint8Array(Buffer.from(data, "base64"));
  if (checkPlanes(bytes, readJson(meta.body).events, 2)) return "bad-data";
  const old = await readLibraryFile(folder + MAP_FILE);
  // Losing to another copy being stored at the same moment is fine: either will do.
  await putFileIfVersion(
    BUCKET,
    LIBRARY + folder + MAP_FILE,
    new Uint8Array(compress(bytes)),
    "application/octet-stream",
    old?.version ?? null
  );
  return "stored";
}

/** A case id an upload may use: never one that is listed, saved or deleted. */
async function isFreshId(id: string): Promise<boolean> {
  if (!/^case-[0-9a-f]{12}$/.test(id)) return false;
  const [index, saved, gone] = await Promise.all([
    readIndex(),
    readLibraryFile(`${id}/case.json`),
    listR2Files({ bucket: BUCKET, prefix: `${DELETED}${id}/`, maxKeys: 1 }),
  ]);
  return !index.some((c) => c.id === id) && !saved && gone.files.length === 0;
}

/**
 * Store one uploaded tube of a case not yet in the library. The tube is checked by the route's
 * schema; here its values are, and they are kept compressed as pack_events.mjs keeps them.
 */
export async function putUploadedTube(
  id: string,
  tubeId: string,
  tube: UploadTube
): Promise<"stored" | "taken" | "bad-data"> {
  if (!TUBE_ID.test(tubeId)) return "bad-data";
  if (!(await isFreshId(id))) return "taken";
  const bytes = new Uint8Array(Buffer.from(tube.data, "base64"));
  if (checkPlanes(bytes, tube.events, tube.channels.length)) return "bad-data";
  const packed = compress(bytes);
  const meta = JSON.stringify({ format: "p12", events: tube.events, channels: tube.channels });
  const put = async (name: string, body: Uint8Array | string, type: string) => {
    const key = `${LIBRARY}${id}/${tubeId}/${name}`;
    // A repeated upload of the same tube (after a failed one) replaces what it left.
    const old = await getVersionedFile(BUCKET, key);
    if (!(await putFileIfVersion(BUCKET, key, body, type, old?.version ?? null)))
      throw new Error(`flow upload ${id}/${tubeId}: ${name} changed while writing`);
  };
  await put("events.p12.br", new Uint8Array(packed), "application/octet-stream");
  await put("channels.json", meta, "application/json");
  return "stored";
}

/** Add an uploaded case to the library once all its tubes are stored. */
export async function publishUploadedCase(
  id: string,
  tubeIds: string[]
): Promise<"published" | "taken" | "missing-tube"> {
  if (!(await isFreshId(id))) return "taken";
  const tubes: LibraryCase["tubes"] = [];
  for (const t of tubeIds) {
    const [meta, events] = await Promise.all([
      readLibraryFile(`${id}/${t}/channels.json`),
      readLibraryFile(`${id}/${t}/events.p12.br`),
    ]);
    if (!meta || !events) return "missing-tube";
    tubes.push({ id: t, channels: readJson(meta.body).channels.map((c: { id: string }) => c.id) });
  }
  await changeIndex((all) => (all.some((c) => c.id === id) ? null : [...all, { id, tubes }]));
  return "published";
}
