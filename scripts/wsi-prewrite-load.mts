/* eslint-disable no-console -- a CLI: stdout is its interface */
/**
 * Pre-written WSI questions, last step: load accepted sets into the main database.
 *
 *   npx tsx --conditions=react-server --env-file=.env.local scripts/wsi-prewrite-load.mts \
 *     --dir DIR --batch 2026-12-05 [--write]
 *
 * A set is accepted when it passed the structural validator (DIR/valid/) AND the
 * fact-checker's last verdict for it is "pass" (DIR/checked/). Without --write it
 * only reports what it would load.
 *
 * Loading is additive per batch label: rows of an earlier batch for the same set
 * and kind are deactivated, not deleted, so telemetry that points at them keeps
 * its referent. The slide map is replaced for the slides this run covers.
 *
 * Needs migration 20261205120000_wsi_prewritten_questions.sql applied first.
 */
import fs from "node:fs";
import path from "node:path";

import { createClient } from "@supabase/supabase-js";

import * as prewrittenMod from "@/features/user/wsi-questions/server/wsi-prewritten";

const unwrap = <T,>(m: T): T => ((m as { default?: T }).default ?? m) as T;
const { slideFingerprint } = unwrap(prewrittenMod);

const KINDS = ["diagnosis", "ihc", "molecular"] as const;
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const dir = flag("dir");
const batch = flag("batch");
const write = args.includes("--write");
const writerModel = flag("writer") ?? "claude-sonnet-5-5";
const checkerModel = flag("checker") ?? "claude-sonnet-5-5";
if (!dir || !batch) {
  console.error("usage: --dir DIR --batch LABEL [--write]");
  process.exit(2);
}

interface Entity {
  key: string;
  diagnosis: string;
  organ: string;
  slides: string[];
}
const entities: Entity[] = JSON.parse(fs.readFileSync(path.join(dir, "entities.json"), "utf8"));
const slideInfo = new Map<string, { diagnosis: string; tile: string }>(
  (
    JSON.parse(fs.readFileSync(path.join(dir, "candidates.json"), "utf8")).slides as {
      id: string;
      diagnosis: string;
      tile: string;
    }[]
  ).map((s) => [s.id, s])
);

const rows: Record<string, unknown>[] = [];
const slides: Record<string, unknown>[] = [];
const tally: Record<string, number> = { diagnosis: 0, ihc: 0, molecular: 0 };
let unchecked = 0;

for (const entity of entities) {
  const checkedFile = path.join(dir, "checked", `${entity.key}.json`);
  const verdicts = fs.existsSync(checkedFile)
    ? (JSON.parse(fs.readFileSync(checkedFile, "utf8")).sets ?? {})
    : {};
  let any = false;
  for (const kind of KINDS) {
    const validFile = path.join(dir, "valid", `${entity.key}.${kind}.json`);
    if (!fs.existsSync(validFile)) continue;
    if (verdicts[kind]?.verdict !== "pass") {
      unchecked++;
      continue;
    }
    rows.push({
      set_key: entity.key,
      kind,
      diagnosis: entity.diagnosis,
      organ: entity.organ || null,
      parts: JSON.parse(fs.readFileSync(validFile, "utf8")).parts,
      writer_model: writerModel,
      checker_model: checkerModel,
      batch,
    });
    tally[kind]++;
    any = true;
  }
  if (!any) continue;
  for (const id of entity.slides) {
    const info = slideInfo.get(id);
    if (!info) continue;
    slides.push({
      slide_id: id,
      fingerprint: slideFingerprint(info.diagnosis, info.tile),
      set_key: entity.key,
    });
  }
}

console.log(
  `sets: ${JSON.stringify(tally)}; valid but not passed by the checker: ${unchecked}; slides mapped: ${slides.length}`
);
if (!write) {
  console.log("RESULT: dry run, nothing written (pass --write)");
  process.exit(0);
}

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { persistSession: false },
  }
);
const chunk = <T,>(items: T[], n: number) =>
  Array.from({ length: Math.ceil(items.length / n) }, (_, i) => items.slice(i * n, (i + 1) * n));

for (const part of chunk(rows, 100)) {
  const { error } = await db
    .from("wsi_prewritten_questions")
    .upsert(part, { onConflict: "set_key,kind,batch" });
  if (error) throw new Error(`questions: ${error.message}`);
}
// Older batches of the same set and kind step aside.
for (const part of chunk(rows, 100)) {
  for (const row of part) {
    const { error } = await db
      .from("wsi_prewritten_questions")
      .update({ active: false })
      .eq("set_key", row.set_key as string)
      .eq("kind", row.kind as string)
      .neq("batch", batch);
    if (error) throw new Error(`deactivate: ${error.message}`);
  }
}
for (const part of chunk(slides, 200)) {
  const { error } = await db.from("wsi_prewritten_slides").upsert(part, { onConflict: "slide_id" });
  if (error) throw new Error(`slides: ${error.message}`);
}
console.log(
  `RESULT: loaded ${rows.length} sets and ${slides.length} slide mappings as batch ${batch}`
);
