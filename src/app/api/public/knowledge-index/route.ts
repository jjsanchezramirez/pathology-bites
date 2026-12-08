// src/app/api/public/knowledge-index/route.ts
import { NextResponse } from "next/server";

import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import type { KnowledgeIndex } from "@/features/public/knowledge/lib/search";
import { buildKnowledgeSearchIndex } from "@/features/public/knowledge/lib/search-index";
import { log } from "@/shared/utils/logging";

/** Read on every request so the CDN headers below decide caching, not a build-time snapshot. */
export const dynamic = "force-dynamic";

/**
 * Reading every name out of the knowledge base takes 15 to 20 s, past the 10 s
 * a function gets by default with Fluid Compute off (vercel.json).
 */
export const maxDuration = 60;

/** A day at the CDN, then served stale for up to a week while one request refreshes it. */
const CACHED = "public, s-maxage=86400, stale-while-revalidate=604800";

/**
 * @swagger
 * /api/public/knowledge-index:
 *   get:
 *     summary: Knowledge page search index
 *     description: Names (and abbreviations, acceptable and common names) of the knowledge pages the sitemap lists, for the header search bar to filter in the browser. Cached at the CDN for a day, so the knowledge base is read about once a day however many people search. Empty when the knowledge pages are switched off.
 *     tags:
 *       - Public - Knowledge
 *     responses:
 *       200:
 *         description: "entities and markers are [slug, name, aliases?] rows; genes are symbols."
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 entities: { type: array, items: { type: array } }
 *                 markers: { type: array, items: { type: array } }
 *                 genes: { type: array, items: { type: string } }
 *       503:
 *         description: The knowledge base could not be read; not cached, so the next request retries.
 */
export async function GET() {
  if (!KNOWLEDGE_PAGES_ENABLED) {
    const empty: KnowledgeIndex = { entities: [], markers: [], genes: [] };
    return NextResponse.json(empty, {
      headers: { "Cache-Control": "public, s-maxage=3600" },
    });
  }
  try {
    const index = await buildKnowledgeSearchIndex();
    return NextResponse.json(index, { headers: { "Cache-Control": CACHED } });
  } catch (err) {
    log.error("knowledge index:", err);
    return NextResponse.json(
      { error: "Knowledge index unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
