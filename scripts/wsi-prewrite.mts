/* eslint-disable no-console -- a CLI: stdout is its interface */
/**
 * Pre-write WSI questions: three kinds per slide, stored as parts.
 *
 *   npx tsx --conditions=react-server --env-file=.env.local scripts/wsi-prewrite.mts <command> [flags]
 *
 *   pick     --out DIR [--n 20] [--seed 1]      choose a stratified sample of slides
 *   prompts  --out DIR                          write one prompt file per slide and kind
 *   write    --out DIR --writer NAME [--model ID] [--attempts 3] [--limit N]
 *                                               call the model, validate, save. Resumable.
 *   validate --out DIR --writer NAME            validate answers written by something else
 *   bundle   --out DIR --to FILE                one JSON of every valid answer, for review
 *
 * Without `pick`, every renderable slide is in scope (DIR/slides.json absent).
 *
 * It builds the slides with the client's own transform and the prompts with the
 * client's own builder, so a pre-written question starts from exactly what a
 * runtime one does -- the difference is the "parts" shape and the stricter
 * validation (see wsi-question-parts.ts).
 *
 * Layout under DIR:
 *   slides.json                        the sample, when one was picked
 *   prompts/<slide>.<kind>.txt         the prompt, for any writer
 *   <writer>/<slide>.<kind>.json       a validated answer (model, date, parts)
 *   <writer>/<slide>.<kind>.raw.txt    a writer's raw output awaiting `validate`
 *   <writer>/<slide>.<kind>.error.json why the last attempt was rejected
 *
 * `--conditions=react-server` is what lets ai-keys' `server-only` import load
 * outside Next.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import * as transformMod from "@/features/user/wsi-questions/utils/wsi-case-transform";
import * as kindsMod from "@/features/user/wsi-questions/utils/wsi-question-kinds";
import * as optionsMod from "@/features/user/wsi-questions/utils/wsi-question-options";
import * as partsMod from "@/features/user/wsi-questions/utils/wsi-question-parts";
import * as repoMod from "@/shared/utils/domain/repository";
import * as hiddenMod from "@/shared/utils/domain/hidden-sources";
import type { VirtualSlide } from "@/shared/types/virtual-slides";
import type { WsiQuestionKind } from "@/features/user/wsi-questions/utils/wsi-question-kinds";
import type { WsiQuestionParts } from "@/features/user/wsi-questions/utils/wsi-question-parts";

// tsx loads these .ts files as CommonJS, so named ESM imports do not resolve.
const unwrap = <T,>(m: T): T => ((m as { default?: T }).default ?? m) as T;
const { transformWsiCases } = unwrap(transformMod);
const { buildWsiQuestionPrompt, slideSupportsKind, immunoProfile } = unwrap(kindsMod);
const { candidateAlterations, buildImmunoOptions } = unwrap(optionsMod);
const { parseQuestionParts, validateQuestionParts } = unwrap(partsMod);
const { isViewerSupported } = unwrap(repoMod);
const { hiddenSlidePrefixesFromManifest } = unwrap(hiddenMod);

const DATA = "https://data.pathologybites.com/virtual-slides";
const KINDS: WsiQuestionKind[] = ["diagnosis", "ihc", "molecular"];

// ---------- args ----------
const [command, ...rest] = process.argv.slice(2);
const flag = (name: string, fallback?: string): string | undefined => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : fallback;
};
const need = (name: string): string => {
  const v = flag(name);
  if (!v) {
    console.error(`missing --${name}`);
    process.exit(2);
  }
  return v;
};

// ---------- slides ----------
/** The pool exactly as the question page builds it: transformed, then renderable. */
async function loadSlides(): Promise<VirtualSlide[]> {
  const manifest = await fetch(`${DATA}/manifest.json`).then((r) => (r.ok ? r.json() : null));
  const casesUrl = manifest?.cases?.url ?? `${DATA}/public_wsi_cases.json`;
  const raw = await fetch(casesUrl).then((r) => r.json());
  return transformWsiCases(raw, hiddenSlidePrefixesFromManifest(manifest)).filter(
    (s) => Boolean(s.tileSourceUrl) || isViewerSupported(s.repository || "")
  );
}

/**
 * Detects a slide id that now points at a different case.
 *
 * PathPresenter ids are positional ("pathpresenter_<n>"), so a corpus republish
 * that reorders or drops a case silently re-aims every id after it. A stored
 * question is only valid for the diagnosis and slide it was written against.
 */
export function slideFingerprint(slide: VirtualSlide): string {
  return createHash("sha1")
    .update(`${slide.diagnosis}\n${slide.tileSourceUrl || slide.slide_url || ""}`)
    .digest("hex")
    .slice(0, 12);
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const supported = (slide: VirtualSlide): WsiQuestionKind[] =>
  KINDS.filter((k) => slideSupportsKind(slide, k));

const specimenOf = (slide: VirtualSlide): string =>
  String((slide.source_metadata as Record<string, unknown> | undefined)?.specimen ?? "");

interface Item {
  slide: VirtualSlide;
  kind: WsiQuestionKind;
  key: string;
}

function scope(out: string, pool: VirtualSlide[]): Item[] {
  const sampleFile = path.join(out, "slides.json");
  let slides = pool;
  if (fs.existsSync(sampleFile)) {
    const ids = new Set<string>(JSON.parse(fs.readFileSync(sampleFile, "utf8")).ids);
    slides = pool.filter((s) => ids.has(s.id));
  }
  return slides.flatMap((slide) =>
    supported(slide).map((kind) => ({ slide, kind, key: `${slide.id}.${kind}` }))
  );
}

function promptFor(item: Item, pool: VirtualSlide[]): string {
  return buildWsiQuestionPrompt(
    item.slide,
    item.kind,
    item.kind === "molecular" ? candidateAlterations(pool, item.slide) : [],
    "parts"
  );
}

function check(item: Item, content: string): WsiQuestionParts {
  return validateQuestionParts(parseQuestionParts(content), {
    kind: item.kind,
    diagnosis: item.slide.diagnosis,
    specimen: specimenOf(item.slide),
    suppliedOptions:
      item.kind === "ihc" ? (buildImmunoOptions(immunoProfile(item.slide))?.options ?? null) : null,
  });
}

function save(
  dir: string,
  item: Item,
  parts: WsiQuestionParts,
  extra: Record<string, unknown>
): void {
  fs.writeFileSync(
    path.join(dir, `${item.key}.json`),
    JSON.stringify(
      {
        slide_id: item.slide.id,
        kind: item.kind,
        fingerprint: slideFingerprint(item.slide),
        diagnosis: item.slide.diagnosis,
        written_at: new Date().toISOString(),
        ...extra,
        parts,
      },
      null,
      2
    )
  );
  fs.rmSync(path.join(dir, `${item.key}.error.json`), { force: true });
}

// ---------- commands ----------
async function main() {
  const out = need("out");
  fs.mkdirSync(out, { recursive: true });
  const pool = await loadSlides();

  if (command === "pick") {
    // Stratified so a small sample still exercises every path: slides that carry
    // all three kinds (from both profile sources), and diagnosis-only slides
    // spread over as many chapters as there are places.
    const n = Number(flag("n", "20"));
    const random = mulberry32(Number(flag("seed", "1")));
    const shuffled = [...pool]
      .map((s) => [random(), s] as const)
      .sort((a, b) => a[0] - b[0])
      .map(([, s]) => s);
    const full = shuffled.filter((s) => supported(s).length === 3);
    const isWho = (s: VirtualSlide) =>
      (s.source_metadata as Record<string, unknown> | undefined)?.profile_source === "who-entity";
    const fullCount = Math.round(n * 0.4);
    const picked: VirtualSlide[] = [
      ...full.filter(isWho).slice(0, Math.floor(fullCount / 2)),
      ...full.filter((s) => !isWho(s)).slice(0, Math.ceil(fullCount / 2)),
    ];
    const chapters = new Set<string>(picked.map((s) => s.category));
    for (const pass of [true, false]) {
      for (const s of shuffled) {
        if (picked.length >= n) break;
        if (picked.includes(s) || supported(s).length === 3) continue;
        if (pass && chapters.has(s.category)) continue;
        chapters.add(s.category);
        picked.push(s);
      }
    }
    fs.writeFileSync(
      path.join(out, "slides.json"),
      JSON.stringify({ ids: picked.map((s) => s.id) }, null, 2)
    );
    for (const s of picked) {
      console.log(`${s.id}\t${supported(s).join(",")}\t${s.category}\t${s.diagnosis}`);
    }
    console.log(`picked ${picked.length} of ${pool.length} slides`);
    return;
  }

  const items = scope(out, pool);

  if (command === "prompts") {
    const dir = path.join(out, "prompts");
    fs.mkdirSync(dir, { recursive: true });
    for (const item of items) {
      fs.writeFileSync(path.join(dir, `${item.key}.txt`), promptFor(item, pool));
    }
    console.log(`wrote ${items.length} prompts to ${dir}`);
    return;
  }

  if (command === "write") {
    const writer = need("writer");
    const model = flag("model");
    const attempts = Number(flag("attempts", "3"));
    const limit = Number(flag("limit", "0"));
    const dir = path.join(out, writer);
    fs.mkdirSync(dir, { recursive: true });

    const { runAITask } = unwrap(await import("@/shared/services/ai-fallback"));
    const { WSI_SYSTEM_PROMPT } = unwrap(
      await import("@/app/api/user/wsi-questions/generate/wsi-question-prompt")
    );

    let done = 0;
    let failed = 0;
    let skipped = 0;
    for (const item of items) {
      if (fs.existsSync(path.join(dir, `${item.key}.json`))) {
        skipped++;
        continue;
      }
      if (limit && done + failed >= limit) break;

      const prompt = promptFor(item, pool);
      const errors: string[] = [];
      let saved = false;
      for (let attempt = 1; attempt <= attempts && !saved; attempt++) {
        const started = Date.now();
        try {
          const result = await runAITask("wsi-prewrite", prompt, {
            system: WSI_SYSTEM_PROMPT,
            modelOverride: model,
            label: "WSI prewrite",
            parse: (content: string) => check(item, content),
          });
          save(dir, item, result.parsed, {
            writer,
            model: result.model,
            attempts: attempt,
            rejected: errors,
            ms: Date.now() - started,
            tokens: result.tokenUsage ?? null,
          });
          saved = true;
          done++;
          console.log(`ok   ${item.key} (${result.model}, attempt ${attempt})`);
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          errors.push(message);
          // A spent quota will not clear between attempts; stop rather than
          // record every remaining item as a failure it is not.
          if (/rate limit|429|quota/i.test(message)) {
            console.error(`stopped at ${item.key}: ${message.slice(0, 300)}`);
            console.log(`done ${done}, failed ${failed}, skipped ${skipped}`);
            process.exit(3);
          }
        }
      }
      if (!saved) {
        failed++;
        fs.writeFileSync(
          path.join(dir, `${item.key}.error.json`),
          JSON.stringify({ slide_id: item.slide.id, kind: item.kind, errors }, null, 2)
        );
        console.log(`FAIL ${item.key}: ${errors[errors.length - 1]?.slice(0, 160)}`);
      }
    }
    console.log(`done ${done}, failed ${failed}, already present ${skipped}`);
    return;
  }

  if (command === "validate") {
    const writer = need("writer");
    const dir = path.join(out, writer);
    let ok = 0;
    let bad = 0;
    let missing = 0;
    for (const item of items) {
      const rawFile = path.join(dir, `${item.key}.raw.txt`);
      if (!fs.existsSync(rawFile)) {
        if (!fs.existsSync(path.join(dir, `${item.key}.json`))) missing++;
        continue;
      }
      try {
        const parts = check(item, fs.readFileSync(rawFile, "utf8"));
        save(dir, item, parts, { writer, model: flag("model", writer) });
        ok++;
      } catch (e) {
        bad++;
        const message = e instanceof Error ? e.message : String(e);
        fs.writeFileSync(
          path.join(dir, `${item.key}.error.json`),
          JSON.stringify({ slide_id: item.slide.id, kind: item.kind, errors: [message] }, null, 2)
        );
        console.log(`FAIL ${item.key}: ${message.slice(0, 200)}`);
      }
    }
    console.log(`valid ${ok}, rejected ${bad}, not written ${missing}`);
    return;
  }

  if (command === "bundle") {
    const to = need("to");
    const writers = fs
      .readdirSync(out, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "prompts")
      .map((d) => d.name);
    const bundle = items.map((item) => ({
      key: item.key,
      kind: item.kind,
      slide: {
        id: item.slide.id,
        diagnosis: item.slide.diagnosis,
        category: item.slide.category,
        subcategory: item.slide.subcategory,
        repository: item.slide.repository,
        clinical_history: item.slide.clinical_history,
        case_url: item.slide.case_url,
        immuno_profile: immunoProfile(item.slide),
        molecular_profile: String(
          (item.slide.source_metadata as Record<string, unknown> | undefined)?.molecular_profile ??
            ""
        ),
      },
      answers: Object.fromEntries(
        writers.map((w) => {
          const file = path.join(out, w, `${item.key}.json`);
          const errorFile = path.join(out, w, `${item.key}.error.json`);
          if (fs.existsSync(file)) return [w, JSON.parse(fs.readFileSync(file, "utf8"))];
          if (fs.existsSync(errorFile)) {
            return [w, { rejected: JSON.parse(fs.readFileSync(errorFile, "utf8")).errors }];
          }
          return [w, null];
        })
      ),
    }));
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, JSON.stringify({ writers, items: bundle }, null, 2));
    console.log(`bundled ${bundle.length} items from ${writers.join(", ")} to ${to}`);
    return;
  }

  console.error("commands: pick | prompts | write | validate | bundle");
  process.exit(2);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
