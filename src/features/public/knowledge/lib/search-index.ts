/**
 * Builds the knowledge search index the header search bar filters in the browser (./search.ts).
 *
 * The page list is kb_pages_sitemap() — the same pages the sitemap lists — cut to the reviewed
 * pages while REVIEWED_ONLY is on; the names come from
 * `concepts` (preferred name) and `names` (abbreviations, acceptable and common names). That is a
 * few dozen PostgREST reads, so the route that serves it (/api/public/knowledge-index) is cached
 * at the CDN for a day: the knowledge base is read about once a day, however many people search.
 */
import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import { createKbClient } from "@/shared/services/kb-client";

import { reviewedEntitySlugs, sitemapSlugs } from "./queries";
import type { KnowledgeIndex, KnowledgeIndexRow } from "./search";

const ENTITY_KINDS = ["diagnosis", "category", "syndrome"];
const MARKER_KINDS = ["protein", "antibody", "stain", "probe", "lab_test", "alteration"];
/** Other names worth matching. Codes, former slugs and obsolete names are left out. */
const ALIAS_TYPES = ["abbreviation", "acceptable", "common"];
const MAX_ALIASES = 6;
/** Values per `in.(...)` filter: keeps each request URL well under PostgREST's limits. */
const CHUNK = 150;
const PAGE = 1000;
const PARALLEL = 6;

function chunks<T>(list: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/** Runs the tasks a few at a time, keeping their order. */
async function inBatches<T>(tasks: (() => Promise<T>)[], parallel: number): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; i < tasks.length; i += parallel) {
    out.push(...(await Promise.all(tasks.slice(i, i + parallel).map((t) => t()))));
  }
  return out;
}

type ConceptRow = { id: string; slug: string; name: string };
type NameRow = { concept_id: string; name: string };

async function conceptsBySlug(
  sb: SupabaseClient,
  slugs: string[],
  kinds: string[]
): Promise<ConceptRow[]> {
  const parts = await inBatches(
    chunks(slugs, CHUNK).map((slice) => async () => {
      const { data, error } = await sb
        .from("concepts")
        .select("id, slug, name")
        .in("slug", slice)
        .in("kind", kinds)
        .eq("status", "active");
      if (error) throw new Error(`knowledge index concepts: ${error.message}`);
      return (data ?? []) as ConceptRow[];
    }),
    PARALLEL
  );
  return parts.flat();
}

async function aliasesFor(sb: SupabaseClient, ids: string[]): Promise<Map<string, string[]>> {
  const parts = await inBatches(
    chunks(ids, CHUNK).map((slice) => async () => {
      const rows: NameRow[] = [];
      for (let from = 0; ; from += PAGE) {
        const { data, error } = await sb
          .from("names")
          .select("concept_id, name")
          .in("concept_id", slice)
          .in("name_type", ALIAS_TYPES)
          .order("id")
          .range(from, from + PAGE - 1);
        if (error) throw new Error(`knowledge index names: ${error.message}`);
        rows.push(...((data ?? []) as NameRow[]));
        if (!data || data.length < PAGE) break;
      }
      return rows;
    }),
    PARALLEL
  );
  const out = new Map<string, string[]>();
  for (const r of parts.flat()) {
    const list = out.get(r.concept_id) ?? [];
    list.push(r.name);
    out.set(r.concept_id, list);
  }
  return out;
}

/** One row per concept, its aliases deduplicated against its name and each other. */
export function toRows(concepts: ConceptRow[], aliases: Map<string, string[]>): KnowledgeIndexRow[] {
  const seenSlug = new Set<string>();
  const rows: KnowledgeIndexRow[] = [];
  for (const c of concepts) {
    if (!c.slug || !c.name || seenSlug.has(c.slug)) continue;
    seenSlug.add(c.slug);
    const seen = new Set([c.name.trim().toLowerCase()]);
    const extra: string[] = [];
    for (const a of aliases.get(c.id) ?? []) {
      const key = a.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      extra.push(a.trim());
      if (extra.length >= MAX_ALIASES) break;
    }
    rows.push(extra.length ? [c.slug, c.name, extra] : [c.slug, c.name]);
  }
  return rows.sort((a, b) => a[1].localeCompare(b[1]));
}

/**
 * Only pages with a hand-written, signed review are offered in the search bar (2026-12-08): the
 * rest are still served and in the sitemap, but not put forward until someone has reviewed them.
 * Marker and gene pages have no reviews yet, so they are left out for now.
 */
export const REVIEWED_ONLY = true;

export async function buildKnowledgeSearchIndex(): Promise<KnowledgeIndex> {
  const [lists, reviewed] = await Promise.all([sitemapSlugs(), REVIEWED_ONLY ? reviewedEntitySlugs() : null]);
  const keep = reviewed ? new Set(reviewed) : null;
  const entitySlugs = (lists?.entities ?? []).filter((s) => !keep || keep.has(s));
  const sb = createKbClient() as unknown as SupabaseClient;
  const [entities, markers] = await Promise.all([
    conceptsBySlug(sb, entitySlugs, ENTITY_KINDS),
    keep ? Promise.resolve([]) : conceptsBySlug(sb, lists?.markers ?? [], MARKER_KINDS),
  ]);
  const aliases = await aliasesFor(sb, [...entities, ...markers].map((c) => c.id));
  return {
    entities: toRows(entities, aliases),
    markers: toRows(markers, aliases),
    genes: keep ? [] : [...(lists?.genes ?? [])].sort(),
  };
}
