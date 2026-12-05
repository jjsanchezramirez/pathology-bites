/* eslint-disable no-console -- a CLI: stdout is its interface */
/**
 * Pre-written WSI questions, step 1: candidate slides for each reference topic.
 *
 *   npx tsx --conditions=react-server scripts/wsi-prewrite-candidates.mts \
 *     --topics DIR_OF_TOPIC_JSON --out FILE [--top 8]
 *     --topics DIR --reverse DX_LIST_JSON --out FILE     the other direction, for leftovers
 *
 * For every diagnosis topic (a JSON file with `title`, `documentType: "DX"`,
 * `category`, `breadcrumbs`) it asks the site's own slide search for slides and
 * keeps the top distinct diagnoses. The search score is not a verdict -- it is
 * not even monotonic -- so nothing is thresholded here: a model judges each
 * candidate pair afterwards.
 *
 * --reverse takes a JSON array of slide diagnoses that found no topic and
 * searches the topic titles for each, with the same engine (the topics are
 * indexed as if they were slides). It catches what the first pass loses when a
 * common word crowds a topic's top candidates.
 */
import fs from "node:fs";
import path from "node:path";

import * as transformMod from "@/features/user/wsi-questions/utils/wsi-case-transform";
import * as searchMod from "@/shared/utils/domain/virtual-slide-search";
import * as repoMod from "@/shared/utils/domain/repository";
import * as hiddenMod from "@/shared/utils/domain/hidden-sources";
import type { VirtualSlide } from "@/shared/types/virtual-slides";

const unwrap = <T,>(m: T): T => ((m as { default?: T }).default ?? m) as T;
const { transformWsiCases } = unwrap(transformMod);
const { buildSearchIndex, rankSlidesWithExpansion } = unwrap(searchMod);
const { isViewerSupported } = unwrap(repoMod);
const { hiddenSlidePrefixesFromManifest } = unwrap(hiddenMod);

const DATA = "https://data.pathologybites.com/virtual-slides";
const args = process.argv.slice(2);
const flag = (name: string, fallback?: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};

async function main() {
  const topicsDir = flag("topics");
  const out = flag("out");
  const top = Number(flag("top", "8"));
  if (!topicsDir || !out) {
    console.error("usage: --topics DIR --out FILE [--top 8]");
    process.exit(2);
  }

  const reverse = flag("reverse");
  if (reverse) {
    const asSlides = fs
      .readdirSync(topicsDir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(fs.readFileSync(path.join(topicsDir, f), "utf8")))
      .filter((t) => t.documentType === "DX")
      .map(
        (t) =>
          ({
            id: t.documentId,
            diagnosis: t.title,
            repository: "topic",
            category: t.category,
            subcategory: (t.breadcrumbs ?? []).map((b: { name: string }) => b.name).join(" > "),
          }) as unknown as VirtualSlide
      );
    buildSearchIndex(asSlides);
    const wanted: string[] = JSON.parse(fs.readFileSync(reverse, "utf8"));
    const rows = [];
    for (const dx of wanted) {
      const ranked = await rankSlidesWithExpansion(asSlides, dx);
      rows.push({
        dx,
        topics: (ranked.scoredSlides ?? []).slice(0, top + 4).map((s) => ({
          t: s.slide.id.slice(0, 8),
          id: s.slide.id,
          title: s.slide.diagnosis,
          path: s.slide.subcategory,
          score: Math.round(s.score),
        })),
      });
    }
    fs.writeFileSync(out, JSON.stringify(rows, null, 1));
    console.log(
      `RESULT: ${rows.filter((r) => r.topics.length).length} of ${rows.length} diagnoses have topic candidates -> ${out}`
    );
    return;
  }

  const manifest = await fetch(`${DATA}/manifest.json`).then((r) => (r.ok ? r.json() : null));
  const casesUrl = manifest?.cases?.url ?? `${DATA}/public_wsi_cases.json`;
  const raw = await fetch(casesUrl).then((r) => r.json());
  const slides: VirtualSlide[] = transformWsiCases(
    raw,
    hiddenSlidePrefixesFromManifest(manifest)
  ).filter((s) => Boolean(s.tileSourceUrl) || isViewerSupported(s.repository || ""));
  buildSearchIndex(slides);

  const topics: unknown[] = [];
  let withHits = 0;
  for (const file of fs.readdirSync(topicsDir).filter((f) => f.endsWith(".json"))) {
    const t = JSON.parse(fs.readFileSync(path.join(topicsDir, file), "utf8"));
    if (t.documentType !== "DX") continue;
    const ranked = await rankSlidesWithExpansion(slides, t.title);
    const seen = new Set<string>();
    const candidates: { diagnosis: string; score: number }[] = [];
    for (const s of ranked.scoredSlides ?? []) {
      const key = s.slide.diagnosis.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      candidates.push({ diagnosis: s.slide.diagnosis.trim(), score: Math.round(s.score) });
      if (candidates.length >= top) break;
    }
    if (candidates.length) withHits++;
    topics.push({
      id: t.documentId,
      title: t.title,
      category: t.category,
      path: (t.breadcrumbs ?? []).map((b: { name: string }) => b.name).join(" > "),
      candidates,
    });
  }

  const slideList = slides.map((s) => ({
    id: s.id,
    diagnosis: s.diagnosis.trim(),
    repository: s.repository,
    category: s.category,
    subcategory: s.subcategory,
    stain: s.stain_type,
    specimen: (s.source_metadata as Record<string, unknown> | undefined)?.specimen ?? null,
    tile: s.tileSourceUrl || s.slide_url || "",
  }));
  fs.writeFileSync(out, JSON.stringify({ slides: slideList, topics }, null, 1));
  console.log(
    `RESULT: ${slides.length} slides, ${topics.length} DX topics, ${withHits} with at least one candidate -> ${out}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
