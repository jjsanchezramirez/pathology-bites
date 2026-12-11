/**
 * Reads behind the public /e, /m and /g pages, on the rebuilt knowledge base
 * (concepts / names / relationships / facts / statements; dev/resources/kb2/schema.sql).
 *
 * Each page is ONE call to a `kb_pages_*` function
 * (docs/database/kb-migrations/kb_pages_readers.sql) returning a single jsonb
 * value, so PostgREST's 1,000-row cap cannot truncate it and there is no N+1.
 * They run server-side through the KB secret key; nothing here reaches a browser
 * except what the page renders.
 *
 * What the readers guarantee, and the pages rely on:
 *   - only `facts.shown = true` rows are returned as facts (the verified stain
 *     and alteration set); every other fact stays in the database. A fact
 *     limited to a subgroup is never a row of its own: a shown one comes nested
 *     under its parent as `scoped`;
 *   - a slug is a current concept slug first, then an old KB slug
 *     (`names.name_type = 'former_slug'`), so links written against the old
 *     knowledge base keep working, without a redirect;
 *   - WHO text arrives as the first paragraph of each section (<= 600 chars) and
 *     is reduced to one attributed sentence here — the page never prints more.
 */
import "server-only";

import { cache } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

import { createKbClient } from "@/shared/services/kb-client";
import { log } from "@/shared/utils/logging";

import { imageCredit, selectExcerpts } from "./format";
import { withReviewedEntitiesOnly } from "./indexing";
import type {
  CriteriaPassage,
  EntityImage,
  EntityPageData,
  GenePageData,
  KnowledgeSitemapSlugs,
  MarkerPageData,
  RawExcerpt,
  ReviewData,
} from "./types";

/**
 * The generated `Database` type describes the main project, not the KB, so
 * these functions are not in it; call them through an untyped client and type
 * the result here instead.
 */
async function rpcJson<T>(fn: string, args: Record<string, string>): Promise<T | null> {
  const sb = createKbClient() as unknown as SupabaseClient;
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(`${fn}: ${error.message}`);
  return (data ?? null) as T | null;
}

/**
 * A diagnosis, category or syndrome page. Null when the slug matches nothing
 * the /e route serves, which the page turns into a 404.
 *
 * A diagnosis with no shown facts still comes back — name, names, place in the
 * classification and its WHO excerpts — and the page says that structured facts
 * are not yet available (owner decision; ~570 leaf diagnoses have none).
 */
export const entityPage = cache(async (slug: string): Promise<EntityPageData | null> => {
  const raw = await rpcJson<Omit<EntityPageData, "excerpts"> & { excerpts: RawExcerpt[] }>(
    "kb_pages_entity",
    { p_slug: slug }
  );
  if (!raw?.concept) return null;
  return {
    ...raw,
    names: raw.names ?? [],
    parents: raw.parents ?? [],
    children: raw.children ?? [],
    excerpts: selectExcerpts(raw.excerpts ?? []),
    facts: (raw.facts ?? []).map((f) => ({
      ...f,
      sources: f.sources ?? [],
      scoped: (f.scoped ?? []).map((s) => ({ ...s, sources: s.sources ?? [] })),
    })),
  };
});

/**
 * The hand-written review of a diagnosis page, or null when it has none (most pages). A failed read
 * also returns null, so the page falls back to the standard layout instead of failing.
 */
export const entityReview = cache(async (slug: string): Promise<ReviewData | null> => {
  try {
    const raw = await rpcJson<ReviewData>("kb_pages_review", { p_slug: slug });
    return raw?.blocks?.length ? { ...raw, sources: raw.sources ?? {} } : null;
  } catch (e) {
    log.error("entityReview:", e instanceof Error ? e.message : String(e));
    return null;
  }
});

/**
 * A test or alteration page (/m): a protein, antibody, special stain, probe,
 * lab test or alteration, with every diagnosis that has a shown fact about it.
 */
export const markerPage = cache(async (slug: string): Promise<MarkerPageData | null> => {
  const raw = await rpcJson<MarkerPageData>("kb_pages_marker", { p_slug: slug });
  if (!raw?.concept) return null;
  return { ...raw, genes: raw.genes ?? [], names: raw.names ?? [], facts: raw.facts ?? [] };
});

/**
 * Library images filed under a diagnosis or its direct subtypes (`images.diagnosis_id`, linked by
 * dev/resources/kb2/load/l10_images.py). The diagnosis's own images come first. A plain select: the
 * table is public-read and small, and a page never shows more than `limit`. On error it logs
 * and returns [], as entityCriteria does.
 */
export const entityImages = cache(
  async (conceptId: string, childIds: string[], limit = 48): Promise<EntityImage[]> => {
    const sb = createKbClient() as unknown as SupabaseClient;
    const ids = [conceptId, ...childIds];
    const { data, error } = await sb
      .from("images")
      .select(
        "id, kind, url, caption, description, diagnosis_id, " +
          "stain:concepts!images_stain_id_fkey(name, slug), source:sources!images_source_id_fkey(title)"
      )
      .in("diagnosis_id", ids)
      .order("id")
      .limit(limit);
    if (error) {
      // Images are an extra: a failed read must not turn the page into a 500.
      log.error("entityImages:", error.message);
      return [];
    }
    const rows = (data ?? []) as unknown as Array<
      Omit<EntityImage, "own" | "credit"> & {
        diagnosis_id: string;
        source: { title: string } | null;
      }
    >;
    return rows
      .map(({ diagnosis_id, source, ...r }) => ({
        ...r,
        own: diagnosis_id === conceptId,
        credit: imageCredit(source?.title),
      }))
      .sort((a, b) => Number(b.own) - Number(a.own));
  }
);

/**
 * Every WHO diagnostic-criteria passage of the given chapters, in position order. The
 * kb_pages_entity reader returns only the first passage of each section, so the
 * "Desirable:" passage never arrives through it; this reads source_copies → source_text
 * directly (public-read). `chapter_id` is the copy's source id, as on `Excerpt`.
 */
export const entityCriteria = cache(async (chapterIds: string[]): Promise<CriteriaPassage[]> => {
  if (chapterIds.length === 0) return [];
  const sb = createKbClient() as unknown as SupabaseClient;
  const { data, error } = await sb
    .from("source_copies")
    .select("source_id, source_text(position, body, heading)")
    .in("source_id", chapterIds)
    .eq("is_current", true)
    .eq("source_text.topic", "criteria")
    .order("position", { referencedTable: "source_text" });
  if (error) {
    log.error("entityCriteria:", error.message);
    return [];
  }
  if (!data) return [];
  const rows = data as unknown as Array<{
    source_id: string;
    source_text: { position: number; body: string; heading: string | null }[] | null;
  }>;
  return rows.flatMap((r) =>
    (r.source_text ?? []).map((t) => ({
      chapter_id: r.source_id,
      position: t.position,
      body: t.body,
      heading: t.heading,
    }))
  );
});

/** A gene page (/g/<symbol>): the protein it makes and the alterations that name it. */
export const genePage = cache(async (symbol: string): Promise<GenePageData | null> => {
  const raw = await rpcJson<GenePageData>("kb_pages_gene", { p_symbol: symbol });
  if (!raw?.gene) return null;
  return { ...raw, markers: raw.markers ?? [] };
});

/**
 * The pages the sitemap lists: /e with a shown fact or WHO text, /m and /g with a shown fact
 * (owner, 2026-12-06). One call returning jsonb, so the 1,000-row cap cannot truncate it.
 */
export async function sitemapSlugs(): Promise<Partial<KnowledgeSitemapSlugs> | null> {
  return rpcJson<Partial<KnowledgeSitemapSlugs>>("kb_pages_sitemap", {});
}

/**
 * Slugs of the /e pages that have a hand-written review: one `pathology_bites` source per page,
 * its url https://pathologybites.com/e/<slug> (dev/resources/kb2/load/l11_reviews.py).
 */
export async function reviewedEntitySlugs(): Promise<string[]> {
  const sb = createKbClient() as unknown as SupabaseClient;
  const { data, error } = await sb.from("sources").select("url").eq("kind", "pathology_bites");
  if (error) throw new Error(`reviewed pages: ${error.message}`);
  return (data ?? [])
    .map((r: { url: string | null }) => /\/e\/([^/?#]+)$/.exec(r.url ?? "")?.[1])
    .filter((s): s is string => !!s);
}

/**
 * The knowledge pages offered to search engines (sitemap) and the search bar: every /m and /g
 * page with content, and the /e pages with a hand-written review (lib/indexing.ts).
 */
export async function indexableSlugs(): Promise<Partial<KnowledgeSitemapSlugs> | null> {
  const [lists, reviewed] = await Promise.all([sitemapSlugs(), reviewedEntitySlugs()]);
  return lists ? withReviewedEntitiesOnly(lists, reviewed) : null;
}
