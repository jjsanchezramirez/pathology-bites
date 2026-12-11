import type { Metadata } from "next";

import type { EntityPageData, GenePageData, KnowledgeSitemapSlugs, MarkerPageData } from "./types";

/*
 * Which knowledge pages have something to show. A diagnosis with nothing yet (no verified finding
 * and no WHO text) still answers visitors, and crawlers still follow its links, but it stays out of
 * search results. An empty marker or gene page answers "not found" instead: there are about 50,000
 * of them, and crawlers fetched them by the thousand a day although none could be indexed, each
 * one a server render (Dec 2026, Vercel CPU limit).
 *
 * Keep these in step with kb_pages_sitemap() (docs/database/kb-migrations/kb_pages_readers.sql):
 * the sitemap lists the pages they pass (diagnoses only once reviewed, see below), so none of its
 * URLs answers noindex.
 */
export const entityHasContent = (d: EntityPageData): boolean =>
  d.facts.length > 0 || d.excerpts.length > 0;

/*
 * What search engines and the site's search bar are offered (owner, 2026-12-11): "IHC pages and
 * molecular pages can be found in search, entity pages only those that have been reviewed". Every
 * /m and /g page with content is put forward, each labelled not reviewed and AI-assisted
 * (review/marker-review.tsx); a diagnosis page only once it has a hand-written review (a
 * `pathology_bites` source, as DLBCL has). The other diagnosis pages are still served, answer
 * `noindex, follow`, and are left out of the sitemap and the search bar.
 */
export function withReviewedEntitiesOnly(
  lists: Partial<KnowledgeSitemapSlugs>,
  reviewed: string[]
): Partial<KnowledgeSitemapSlugs> {
  const keep = new Set(reviewed);
  return { ...lists, entities: (lists.entities ?? []).filter((s) => keep.has(s)) };
}

export const markerHasContent = (d: MarkerPageData): boolean => d.facts.length > 0;

export const geneHasContent = (d: GenePageData): boolean =>
  d.markers.some((m) => m.n_diagnoses > 0);

/**
 * Spread into a page's metadata: `noindex, follow` when it has nothing to show, and no `robots`
 * key at all otherwise. `robots: undefined` would not do: Next reads any key the page returns, and
 * an empty one drops the site's default robots tag (resolveRobots in next/dist/lib/metadata).
 */
export function noindexUnless(hasContent: boolean): Pick<Metadata, "robots"> {
  return hasContent ? {} : { robots: { index: false, follow: true } };
}
