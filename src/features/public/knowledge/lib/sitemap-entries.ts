/**
 * The knowledge pages the sitemap lists (owner, 2026-12-06: "Pages with content"). The lists come
 * from kb_pages_sitemap(): /e pages with a shown fact or WHO text, /m and /g pages with a shown
 * fact, so the ~52,000 empty shells the routes also serve stay out of it.
 *
 * No server-only import here: the loader is passed in, so this is unit-tested
 * (sitemap-entries.test.ts) without a knowledge base.
 */
import type { MetadataRoute } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

import { log } from "@/shared/utils/logging";

import type { KnowledgeSitemapSlugs } from "./types";

type Loader = () => Promise<Partial<KnowledgeSitemapSlugs> | null>;

/** Diagnoses, then tests, then genes; all below the tool pages (0.7–0.9). */
const ROUTES = [
  { key: "entities", path: "e", priority: 0.6 },
  { key: "markers", path: "m", priority: 0.5 },
  { key: "genes", path: "g", priority: 0.4 },
] as const;

/**
 * How long a build waits for the knowledge base. Listing every page normally takes about 10 s;
 * Next gives a prerendered route 60 s and retries it twice, so a call that hangs until the
 * database's own statement timeout failed the whole deploy on 2026-12-08 even though the error
 * was caught. Past this, the build gives up on the knowledge pages and goes on.
 */
export const BUILD_LOAD_TIMEOUT_MS = 20_000;

/** Rejects when `promise` has not settled within `ms`; the timer never outlives the race. */
async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`knowledge base did not answer within ${ms} ms`)), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * At runtime a failed read throws: Next then keeps serving the last good sitemap and retries,
 * instead of caching one without the knowledge pages for a day. During a build it leaves them out
 * (a knowledge-base outage must not block a deploy), also when the call is still running after
 * BUILD_LOAD_TIMEOUT_MS, and logs the error itself, since the logger redacts plain strings that
 * mention keys or tokens, which is most of these messages.
 */
async function loadOrNull(
  load: Loader,
  buildTimeoutMs: number
): Promise<Partial<KnowledgeSitemapSlugs> | null> {
  const building = process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;
  try {
    return building ? await withTimeout(load(), buildTimeoutMs) : await load();
  } catch (err) {
    if (!building) throw err;
    log.error("sitemap: knowledge pages left out of this build:", err);
    return null;
  }
}

/**
 * Sitemap entries for the knowledge pages, or none when the pages are switched off. No
 * lastModified: the knowledge base keeps no per-page date, and "now" on every URL teaches crawlers
 * to ignore the field.
 */
export async function knowledgeSitemap(
  baseUrl: string,
  load: Loader,
  enabled: boolean,
  buildTimeoutMs: number = BUILD_LOAD_TIMEOUT_MS
): Promise<MetadataRoute.Sitemap> {
  if (!enabled) return [];
  const lists = await loadOrNull(load, buildTimeoutMs);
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
