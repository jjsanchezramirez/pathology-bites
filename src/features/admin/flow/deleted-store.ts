// What was deleted from the flow library but is still kept, and erasing it for good.
import {
  deleteFromR2,
  getVersionedFile,
  listR2Files,
  putFileIfVersion,
} from "@/shared/services/r2-storage";
import { caseName, tubeNumber, type DeletedFlow } from "@/features/public/flow-sim/library";
import type { CaseDef } from "@/features/public/flow-sim/types";
import { CASE_ID, TUBE_ID } from "./case-schema";
import { BUCKET, DELETED, HISTORY, readIndex, readJson, readLibraryFile } from "./flow-store";

async function listAll(prefix: string) {
  const files: { key: string; lastModified: Date }[] = [];
  let continuationToken: string | undefined;
  do {
    const page = await listR2Files({ bucket: BUCKET, prefix, continuationToken });
    files.push(...page.files);
    continuationToken = page.nextContinuationToken;
  } while (continuationToken);
  return files;
}

/** The tubes a case in the library has now; null when the case is not in it. */
async function liveTubes(id: string): Promise<{ title: string; tubes: Set<string> } | null> {
  const [index, file] = await Promise.all([readIndex(), readLibraryFile(`${id}/case.json`)]);
  const listed = index.find((c) => c.id === id);
  const saved: CaseDef | null = file ? readJson(file.body) : null;
  if (!listed && !saved) return null;
  const tubes = [...(listed?.tubes ?? []), ...(saved?.tubes ?? [])].map((t) => t.id);
  return { title: saved?.title ?? caseName(id), tubes: new Set(tubes) };
}

/**
 * Deleted cases, and deleted tubes of cases still in the library. Copies left by a delete that
 * failed half way are not listed: their case or tube is still in the library.
 */
export async function listDeletedFlow(): Promise<DeletedFlow[]> {
  const byCase = new Map<string, { key: string; lastModified: Date }[]>();
  for (const f of await listAll(DELETED)) {
    const id = f.key.slice(DELETED.length).split("/")[0];
    if (CASE_ID.test(id)) byCase.set(id, [...(byCase.get(id) ?? []), f]);
  }
  const at = (files: { lastModified: Date }[]) =>
    new Date(Math.max(...files.map((f) => f.lastModified.getTime()))).toISOString();

  const found = await Promise.all(
    [...byCase].map(async ([id, files]): Promise<DeletedFlow[]> => {
      const live = await liveTubes(id);
      if (!live) {
        const file = await getVersionedFile(BUCKET, `${DELETED}${id}/case.json`);
        const title = file ? (readJson(file.body) as CaseDef).title : caseName(id);
        return [{ id, tube: null, title, deletedAt: at(files) }];
      }
      const tubes = new Set(files.map((f) => f.key.slice(DELETED.length).split("/")[1]));
      return [...tubes]
        .filter((t) => TUBE_ID.test(t) && !live.tubes.has(t))
        .map((tube) => ({
          id,
          tube,
          title: `${live.title}, tube ${tubeNumber(tube)}`,
          deletedAt: at(files.filter((f) => f.key.startsWith(`${DELETED}${id}/${tube}/`))),
        }));
    })
  );
  return found.flat().sort((a, b) => b.deletedAt.localeCompare(a.deletedAt));
}

export type EraseResult = "erased" | "unknown" | "in-library";

/**
 * Erase a deleted case, or one deleted tube, with its edit history. There is no way back.
 * Never touches what is still in the library. The deleted files go last, so an erase that fails
 * half way leaves the item listed and can be repeated.
 */
export async function eraseDeletedFlow(id: string, tube: string | null): Promise<EraseResult> {
  if (!CASE_ID.test(id) || (tube !== null && !TUBE_ID.test(tube))) return "unknown";
  const kept = await listAll(`${DELETED}${id}/${tube === null ? "" : `${tube}/`}`);
  if (kept.length === 0) return "unknown";
  const live = await liveTubes(id);
  if (tube === null ? live : live?.tubes.has(tube)) return "in-library";

  const history = await listAll(`${HISTORY}${id}/`);
  await Promise.all(
    history.map(({ key }) => (tube === null ? deleteFromR2(key, BUCKET) : dropTube(key, tube)))
  );
  await Promise.all(kept.map(({ key }) => deleteFromR2(key, BUCKET)));
  return "erased";
}

/** Take one tube out of an old version of its case. The case's other tubes keep their history. */
async function dropTube(key: string, tube: string): Promise<void> {
  const file = await getVersionedFile(BUCKET, key);
  if (!file) return;
  const old: CaseDef = readJson(file.body);
  const tubes = old.tubes.filter((t) => t.id !== tube);
  if (tubes.length === old.tubes.length) return;
  if (tubes.length === 0) return deleteFromR2(key, BUCKET);
  const body = JSON.stringify({ ...old, tubes }, null, 2) + "\n";
  if (!(await putFileIfVersion(BUCKET, key, body, "application/json", file.version)))
    throw new Error(`flow history ${key}: changed while erasing a tube`);
}
