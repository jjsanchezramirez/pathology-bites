/**
 * The knowledge pages the sitemap lists (owner, 2026-12-06: "Pages with content"). The lists come
 * from kb_pages_sitemap(): /e pages with a shown fact or WHO text, /m and /g pages with a shown
 * fact, so the ~52,000 empty shells the routes also serve stay out of it.
 *
 * No server-only import here: the loader is passed in, so this is unit-tested
 * (sitemap-entries.test.ts) without a knowledge base.
 */
import type { MetadataRoute } from "next";

import { log } from "@/shared/utils/logging";

import type { KnowledgeSitemapSlugs } from "./types";

type Loader = () => Promise<Partial<KnowledgeSitemapSlugs> | null>;

/** Diagnoses, then tests, then genes; all below the tool pages (0.7–0.9). */
const ROUTES = [
  { key: "entities", path: "e", priority: 0.6 },
  { key: "markers", path: "m", priority: 0.5 },
  { key: "genes", path: "g", priority: 0.4 },
] as const;

/** A failed read must not cost the fixed pages their sitemap; say why the knowledge pages are missing. */
async function loadOrNull(load: Loader): Promise<Partial<KnowledgeSitemapSlugs> | null> {
  try {
    return await load();
  } catch (err) {
    log.error("sitemap: knowledge pages left out:", err instanceof Error ? err.message : err);
    return null;
  }
}

/**
 * Sitemap entries for the knowledge pages, or none when the pages are switched off or the
 * knowledge base cannot be read. No lastModified: the knowledge base keeps no per-page date, and
 * "now" on every URL teaches crawlers to ignore the field.
 */
export async function knowledgeSitemap(
  baseUrl: string,
  load: Loader,
  enabled: boolean
): Promise<MetadataRoute.Sitemap> {
  if (!enabled) return [];
  const lists = await loadOrNull(load);
  if (!lists) return [];
  return ROUTES.flatMap(({ key, path, priority }) =>
    (lists[key] ?? []).map((slug) => ({
      // encoded as the app's own links encode gene symbols (fact-table.tsx)
      url: `${baseUrl}/${path}/${encodeURIComponent(slug)}`,
      changeFrequency: "weekly" as const,
      priority,
    }))
  );
}
