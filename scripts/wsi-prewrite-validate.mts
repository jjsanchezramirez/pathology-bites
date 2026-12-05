/* eslint-disable no-console -- a CLI: stdout is its interface */
/**
 * Pre-written WSI questions, step 4: validate what the writers produced.
 *
 *   npx tsx --conditions=react-server scripts/wsi-prewrite-validate.mts --dir DIR
 *
 * DIR holds entities.json (one row per diagnosis and organ, with its slides) and
 * written/<key>.json (three sets per entity, or {"skip": reason}). Each set goes
 * through the same parser and contract a served question does
 * (wsi-question-parts.ts), plus the rules that only apply to a stored set.
 *
 *   DIR/valid/<key>.<kind>.json    a set that passed
 *   DIR/errors/<key>.<kind>.txt    why one did not (the writer is sent back with this)
 *
 * Structure only. Whether the medicine is right is the checker's job.
 */
import fs from "node:fs";
import path from "node:path";

import * as partsMod from "@/features/user/wsi-questions/utils/wsi-question-parts";
import type { WsiQuestionKind } from "@/features/user/wsi-questions/utils/wsi-question-kinds";

const unwrap = <T,>(m: T): T => ((m as { default?: T }).default ?? m) as T;
const { parseQuestionParts, validateQuestionParts } = unwrap(partsMod);

const KINDS: WsiQuestionKind[] = ["diagnosis", "ihc", "molecular"];
const MIN_STEMS = 4;
const MIN_DISTRACTORS = 6;
const PRIVATE_SOURCE = /expert\s?path|elsevier|pathprimer|private reference|fact sheet/i;
const NEGATIVE_KEY = /^(?:no|negative|absence|absent|lack|wild[- ]?type|none)\b/i;

interface Entity {
  key: string;
  diagnosis: string;
  specimens: string[];
}

const args = process.argv.slice(2);
const dir = args[args.indexOf("--dir") + 1];
if (!dir || args.indexOf("--dir") < 0) {
  console.error("usage: --dir DIR");
  process.exit(2);
}

const entities: Entity[] = JSON.parse(fs.readFileSync(path.join(dir, "entities.json"), "utf8"));
for (const sub of ["valid", "errors"]) fs.mkdirSync(path.join(dir, sub), { recursive: true });

const tally = { valid: 0, skipped: 0, rejected: 0, missing: 0, unreadable: 0 };
const reasons = new Map<string, number>();

for (const entity of entities) {
  const file = path.join(dir, "written", `${entity.key}.json`);
  if (!fs.existsSync(file)) {
    tally.missing++;
    continue;
  }
  let sets: Record<string, unknown>;
  try {
    sets = JSON.parse(fs.readFileSync(file, "utf8")).sets ?? {};
  } catch (e) {
    tally.unreadable++;
    fs.writeFileSync(
      path.join(dir, "errors", `${entity.key}.file.txt`),
      `File is not valid JSON: ${e instanceof Error ? e.message : e}`
    );
    continue;
  }
  fs.rmSync(path.join(dir, "errors", `${entity.key}.file.txt`), { force: true });

  for (const kind of KINDS) {
    const out = path.join(dir, "valid", `${entity.key}.${kind}.json`);
    const err = path.join(dir, "errors", `${entity.key}.${kind}.txt`);
    const set = sets[kind] as Record<string, unknown> | undefined;
    fs.rmSync(out, { force: true });
    fs.rmSync(err, { force: true });
    if (!set || typeof set.skip === "string") {
      tally.skipped++;
      continue;
    }
    try {
      const parts = validateQuestionParts(parseQuestionParts(JSON.stringify(set)), {
        kind,
        diagnosis: entity.diagnosis,
        specimen: entity.specimens[0] ?? "",
      });
      if (parts.stems.length < MIN_STEMS) throw new Error(`Expected ${MIN_STEMS} stems`);
      if (parts.distractors.length < MIN_DISTRACTORS) {
        throw new Error(`Expected at least ${MIN_DISTRACTORS} distractors`);
      }
      const everything = JSON.stringify(parts);
      if (PRIVATE_SOURCE.test(everything)) throw new Error("Names a private source");
      if (kind === "molecular" && NEGATIVE_KEY.test(parts.correct.text)) {
        throw new Error("Molecular key is a negative finding");
      }
      if (kind === "diagnosis") {
        const key = parts.correct.text.toLowerCase();
        const head = entity.diagnosis.toLowerCase().split(/[,(]/)[0].trim();
        if (!key.includes(head) && !head.includes(key)) {
          throw new Error(`Diagnosis key "${parts.correct.text}" is not the entity`);
        }
      }
      fs.writeFileSync(
        out,
        JSON.stringify({ key: entity.key, kind, diagnosis: entity.diagnosis, parts }, null, 1)
      );
      tally.valid++;
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      fs.writeFileSync(err, message);
      tally.rejected++;
      const bucket = message.replace(/["(:].*$/, "").trim();
      reasons.set(bucket, (reasons.get(bucket) ?? 0) + 1);
    }
  }
}

console.log(`RESULT: ${JSON.stringify(tally)}`);
for (const [reason, n] of [...reasons].sort((a, b) => b[1] - a[1]))
  console.log(`  ${n}  ${reason}`);
