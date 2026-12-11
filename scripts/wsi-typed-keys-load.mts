/* eslint-disable no-console -- a CLI: stdout is its interface */
/**
 * Typed-answer slide quiz: load answer keys and the entity lexicon into the main database.
 *
 *   npx tsx --conditions=react-server --env-file=.env.local scripts/wsi-typed-keys-load.mts \
 *     --file typed-answer-keys.csv --batch 2026-12-11 [--status ready[,check]] [--write]
 *
 * The CSV has one row per pre-written set: set_key, status, organ, slide_label, concept_slug,
 * concept_id, display, also_accept, slides, flags. Only rows whose status is in --status (default
 * "ready") are loaded; "check" rows wait for a reviewer.
 *
 * It reads the knowledge base (KB_SUPABASE_URL, KB_SUPABASE_SERVICE_ROLE_KEY) to build the
 * lexicon, then checks every key before writing anything: its concept must be in the lexicon,
 * its set must have an active pre-written diagnosis question, and its own display name and
 * accepted names must grade correct. Without --write it only reports.
 *
 * Writing upserts wsi_typed_answers by set_key and replaces the single wsi_typed_lexicon row.
 * Keys already loaded but absent from this file are left as they are.
 *
 * Needs migration 20261211120000_wsi_typed_answers.sql applied first. Run it again after a KB
 * release so grading sees the new names.
 */
import fs from "node:fs";

import { createClient } from "@supabase/supabase-js";

import * as lexiconMod from "@/features/user/wsi-questions/server/wsi-typed-lexicon";
import * as typedMod from "@/features/user/wsi-questions/utils/wsi-typed-answer";

const unwrap = <T,>(m: T): T => ((m as { default?: T }).default ?? m) as T;
const { buildTypedLexicon } = unwrap(lexiconMod);
const { buildTypedLexiconIndex, gradeTypedAnswer, normalizeAnswer } = unwrap(typedMod);

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const file = flag("file");
const batch = flag("batch");
const statuses = new Set((flag("status") ?? "ready").split(","));
const write = args.includes("--write");
if (!file || !batch) {
  console.error("usage: --file CSV --batch LABEL [--status ready,check] [--write]");
  process.exit(2);
}

// --- CSV ---------------------------------------------------------------------

function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell || row.length) rows.push([...row, cell]);
  const [head, ...body] = rows.filter((r) => r.some((c) => c.trim()));
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

const TYPO_FLAG = "label typo?";
const split = (s: string) =>
  s
    .split("|")
    .map((x) => x.trim())
    .filter(Boolean);

const csv = parseCsv(fs.readFileSync(file, "utf8"));
const picked = csv.filter((r) => statuses.has(r.status));
const keys = picked.map((r) => {
  // The slide's own label is accepted as typed, unless the label itself is misspelled.
  const accept = [...split(r.also_accept), ...(r.flags.includes(TYPO_FLAG) ? [] : [r.slide_label])];
  return {
    set_key: r.set_key,
    concept_id: r.concept_id,
    concept_slug: r.concept_slug,
    display: r.display,
    // Spelled-alike duplicates of the display name add nothing.
    also_accept: [
      ...new Map(
        accept
          .filter((a) => normalizeAnswer(a) && normalizeAnswer(a) !== normalizeAnswer(r.display))
          .map((a) => [normalizeAnswer(a), a])
      ).values(),
    ],
    status: r.status,
    batch,
  };
});
console.log(
  `rows: ${csv.length}; picked (${[...statuses].join(",")}): ${keys.length}; slides: ${picked.reduce((n, r) => n + Number(r.slides || 0), 0)}`
);

// --- lexicon and checks ------------------------------------------------------

const kb = createClient(process.env.KB_SUPABASE_URL!, process.env.KB_SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false },
});
const lexicon = await buildTypedLexicon(kb, `kb-${batch}`);
const index = buildTypedLexiconIndex(lexicon);
const nameCount = lexicon.concepts.reduce((n, c) => n + 1 + c.names.length, 0);
console.log(`lexicon: ${lexicon.concepts.length} concepts, ${nameCount} names`);

const problems: string[] = [];
for (const k of keys) {
  if (!index.concepts.has(k.concept_id)) {
    problems.push(`${k.set_key}: concept ${k.concept_slug} is not an active KB entity`);
    continue;
  }
  const key = { conceptId: k.concept_id, display: k.display, alsoAccept: k.also_accept };
  for (const typed of [k.display, ...k.also_accept]) {
    const g = gradeTypedAnswer(index, key, typed);
    if (g.verdict !== "correct") problems.push(`${k.set_key}: "${typed}" grades ${g.verdict}`);
  }
}

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);
const withQuestion = new Set<string>();
for (let i = 0; i < keys.length; i += 200) {
  const { data, error } = await db
    .from("wsi_prewritten_questions")
    .select("set_key")
    .eq("kind", "diagnosis")
    .eq("active", true)
    .in(
      "set_key",
      keys.slice(i, i + 200).map((k) => k.set_key)
    );
  if (error) throw new Error(`prewritten: ${error.message}`);
  for (const r of data ?? []) withQuestion.add(r.set_key as string);
}
for (const k of keys) {
  if (!withQuestion.has(k.set_key)) problems.push(`${k.set_key}: no active pre-written question`);
}

if (problems.length) {
  console.log(problems.slice(0, 40).join("\n"));
  console.log(`RESULT: ${problems.length} problems, nothing written`);
  process.exit(1);
}
if (!write) {
  console.log(
    `RESULT: dry run, ${keys.length} keys pass every check, nothing written (pass --write)`
  );
  process.exit(0);
}

// --- write -------------------------------------------------------------------

const now = new Date().toISOString();
for (let i = 0; i < keys.length; i += 100) {
  const { error } = await db.from("wsi_typed_answers").upsert(
    keys.slice(i, i + 100).map((k) => ({ ...k, active: true, updated_at: now })),
    { onConflict: "set_key" }
  );
  if (error) throw new Error(`keys: ${error.message}`);
}
const { error } = await db.from("wsi_typed_lexicon").upsert(
  {
    id: 1,
    version: lexicon.version,
    concept_count: lexicon.concepts.length,
    payload: lexicon,
    built_at: now,
  },
  { onConflict: "id" }
);
if (error) throw new Error(`lexicon: ${error.message}`);
console.log(
  `RESULT: loaded ${keys.length} keys as batch ${batch} and lexicon ${lexicon.version} (${lexicon.concepts.length} concepts)`
);
