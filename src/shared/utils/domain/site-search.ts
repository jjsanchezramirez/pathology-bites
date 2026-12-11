/**
 * Pure pieces of the site search (knowledge pages + virtual slides) that every search bar shares:
 * useSiteSearch (shared/hooks/use-site-search.ts) does the matching, and these decide what a bar
 * lists and where Enter goes. No React here, so they are tested on their own.
 */
import { normalizeForSearch, type KnowledgeHit } from "@/features/public/knowledge/lib/search";
import type { VirtualSlide } from "@/shared/types/virtual-slides";

export const VIRTUAL_SLIDES_PATH = "/tools/virtual-slides";

/** The full virtual slide search page for a query ("See all"). */
export function slideSearchHref(query: string): string {
  const term = query.trim();
  return term ? `${VIRTUAL_SLIDES_PATH}?search=${encodeURIComponent(term)}` : VIRTUAL_SLIDES_PATH;
}

/**
 * The first `max` ranked slides, one per diagnosis: a dropdown of eight "Follicular lymphoma"
 * slides from different repositories tells the reader less than eight different diagnoses.
 * Slides with no diagnosis are skipped.
 */
export function distinctSlidesByDiagnosis(ranked: VirtualSlide[], max: number): VirtualSlide[] {
  if (max <= 0) return [];
  const seen = new Set<string>();
  const out: VirtualSlide[] = [];
  for (const s of ranked) {
    const key = (s.diagnosis || "").toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(s);
    if (out.length >= max) break;
  }
  return out;
}

/** The knowledge hit whose name is exactly what was typed (case, accents and spelling folded). */
export function exactKnowledgeHit(hits: KnowledgeHit[], query: string): KnowledgeHit | undefined {
  const q = normalizeForSearch(query);
  if (!q) return undefined;
  return hits.find((h) => normalizeForSearch(h.name) === q);
}

/**
 * Where Enter goes: the knowledge page named exactly what was typed, else the full slide search
 * for it. Null for an empty query, so a bar can decide what an empty submit means.
 */
export function siteSearchTarget(hits: KnowledgeHit[], query: string): string | null {
  if (!query.trim()) return null;
  return exactKnowledgeHit(hits, query)?.href ?? slideSearchHref(query);
}

/** A slide's diagnosis as plain text (a few repositories put markup in it). */
export function slideDiagnosisLabel(slide: VirtualSlide): string {
  return (slide.diagnosis || "").replace(/<[^>]+>/g, "").trim() || "(no diagnosis)";
}
