import type { Metadata } from "next";

import type { EntityPageData, GenePageData, MarkerPageData } from "./types";

/*
 * Which knowledge pages search engines may index. A page with nothing to show yet (no verified
 * finding and, for a diagnosis, no WHO text) still answers visitors, and crawlers still follow its
 * links, but it stays out of search results.
 *
 * Keep these in step with kb_pages_sitemap() (docs/database/kb-migrations/kb_pages_readers.sql):
 * the sitemap lists exactly the pages they pass, so none of its URLs answers noindex.
 */
export const entityHasContent = (d: EntityPageData): boolean =>
  d.facts.length > 0 || d.excerpts.length > 0;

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
