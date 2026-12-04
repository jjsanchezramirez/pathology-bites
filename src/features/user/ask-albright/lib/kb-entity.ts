import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { createKbClient } from "@/shared/services/kb-client";
import { log } from "@/shared/utils/logging";
import {
  type EntityIndex,
  type EntityRow,
  type ProfileRow,
  type SynonymRow,
  buildEntityIndex,
  entityProfileText,
  findEntities,
  namesakeChoices,
} from "./entity-match";
import {
  ENTITY_CONCEPT_KINDS,
  FACT_SELECT,
  type FactRow,
  NAME_TYPES,
  PROFILE_FACT_KINDS,
  chunks,
  factCall,
  factPct,
  markerKind,
  organOfBook,
} from "./kb-rows";

/**
 * Knowledge-base profiles for the diagnoses a question names ("immunoprofile
 * of solid pseudopapillary neoplasm"): the markers the knowledge base's
 * verified facts call positive, negative and the molecular alterations,
 * pooled across WHO and PathologyOutlines. Sent to the answer model as one
 * more numbered source, like the marker profile.
 *
 * Names are matched in memory: the diagnoses' names load once per instance (a
 * SQL matcher cost ~400 ms a question). Never throws and never waits long — a
 * profile improves an answer but must not hold it.
 *
 * Reads the v3 knowledge base: `concepts` (diagnoses and syndromes), `names`
 * (every name; `shared_name` marks one that names different diseases),
 * `relationships` is_a rows sourced to a WHO book or chapter (the organ
 * systems namesakes are told apart by) and `facts` (shown rows only).
 */

export interface EntityProfile {
  title: string;
  href: string;
  text: string;
  /** The rows behind `text`, for checking the answer's table (table-check.ts). */
  rows: ProfileRow[];
}

const PAGE = 1000;
const LOAD_TIMEOUT_MS = 4000;
const QUERY_TIMEOUT_MS = 2000;
/** Reload names this often; the knowledge base changes rarely and a stale index is harmless. */
const INDEX_TTL_MS = 6 * 60 * 60 * 1000;

// The tables are public-read; service role because this runs outside any
// request's cookie scope (the index is shared by every request on the instance).
// Untyped: these tables postdate the generated Database types (as in history.ts).
const db = () => createKbClient() as unknown as SupabaseClient;

type Query = ReturnType<ReturnType<SupabaseClient["from"]>["select"]>;

/** Every row of a filtered table, paged in key order (unordered paging drops rows). */
async function allRows<T>(
  table: string,
  select: string,
  filter: (q: Query) => Query = (q) => q
): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await filter(db().from(table).select(select))
      .order("id")
      .range(from, from + PAGE - 1)
      .abortSignal(AbortSignal.timeout(LOAD_TIMEOUT_MS));
    if (error) throw error;
    out.push(...((data ?? []) as T[]));
    if (!data || data.length < PAGE) return out;
  }
}

interface NameRow {
  concept_id: string;
  name: string;
  name_type: string;
  shared_name: boolean;
}

/**
 * The WHO organ systems each concept is placed in: its is_a rows sourced to a
 * WHO book, or to a chapter of one. Empty on failure: the matcher then has no
 * organ pointer, which only costs it the namesake tie-break.
 */
async function organsByConcept(): Promise<Map<string, Set<string>>> {
  const out = new Map<string, Set<string>>();
  try {
    const [rels, books] = await Promise.all([
      allRows<{ from_id: string; source_id: string }>(
        "relationships",
        "id, from_id, source_id",
        (q) => q.eq("type", "is_a")
      ),
      allRows<{ id: string; kind: string; parent_id: string | null; title: string }>(
        "sources",
        "id, kind, parent_id, title",
        (q) => q.in("kind", ["classification_book", "classification_chapter"])
      ),
    ]);
    const byId = new Map(books.map((s) => [s.id, s]));
    const organOf = new Map<string, string | null>();
    for (const s of books) {
      const book = s.kind === "classification_book" ? s : byId.get(s.parent_id ?? "");
      organOf.set(s.id, book ? organOfBook(book.title) : null);
    }
    for (const r of rels) {
      const organ = organOf.get(r.source_id);
      if (!organ) continue;
      if (!out.has(r.from_id)) out.set(r.from_id, new Set());
      out.get(r.from_id)!.add(organ);
    }
  } catch (err) {
    log.warn("[ask-albright] WHO placements unavailable; matching without organs", err);
  }
  return out;
}

let index: { at: number; value: Promise<EntityIndex> } | null = null;

function loadIndex(): Promise<EntityIndex> {
  if (index && Date.now() - index.at < INDEX_TTL_MS) return index.value;
  const value = (async () => {
    const kinds = [...ENTITY_CONCEPT_KINDS];
    const [entities, names, organs] = await Promise.all([
      allRows<EntityRow>("concepts", "id, slug, name", (q) =>
        q.in("kind", kinds).eq("status", "active")
      ),
      // One paged read through the names → concepts foreign key, diagnoses only.
      allRows<NameRow>(
        "names",
        "id, concept_id, name, name_type, shared_name, concepts!inner(kind)",
        (q) => q.in("concepts.kind", kinds).in("name_type", [...NAME_TYPES])
      ),
      organsByConcept(),
    ]);
    for (const e of entities) e.organs = [...(organs.get(e.id) ?? [])];
    const synonyms: SynonymRow[] = names.map((n) => ({
      entity_id: n.concept_id,
      term: n.name,
      kind: n.name_type === "abbreviation" ? "abbreviation" : "alias",
    }));
    // A name flagged as shared is one different diseases answer to: the
    // knowledge base's homonyms (Oncocytoma: salivary, renal, adrenal).
    const homonyms = [...new Set(names.filter((n) => n.shared_name).map((n) => n.name))];
    return buildEntityIndex(entities, synonyms, homonyms);
  })();
  index = { at: Date.now(), value };
  // A failed load is retried on the next question, not cached for six hours.
  value.catch(() => {
    if (index?.value === value) index = null;
  });
  return value;
}

/** Test hook: forget the instance's index. */
export function resetEntityIndexForTests(): void {
  index = null;
}

/**
 * The namesakes to ask the user to choose between, when the question uses a
 * shared name without saying which organ (namesakeChoices). Null when there is
 * nothing to ask, or the index can't be had within `waitMs`.
 */
export async function namesakeQuestion(
  question: string,
  waitMs = LOAD_TIMEOUT_MS
): Promise<ReturnType<typeof namesakeChoices>> {
  try {
    const idx = await Promise.race([
      loadIndex(),
      new Promise<null>((r) => setTimeout(() => r(null), waitMs)),
    ]);
    return idx ? namesakeChoices(idx, question) : null;
  } catch (err) {
    log.warn("[ask-albright] namesake check failed; answering without it", err);
    return null;
  }
}

/** Start loading names before the first question needs them. */
export function warmEntityIndex(): void {
  void loadIndex().catch(() => {});
}

/**
 * The knowledge-base names of the diagnoses a text names, spelled out
 * ("chromophobe RCC" → "Chromophobe renal cell carcinoma"). No query: the
 * index is in memory; empty while it is still loading.
 */
export async function entityNamesIn(text: string, max = 2): Promise<string[]> {
  try {
    const idx = await Promise.race([
      loadIndex(),
      new Promise<null>((r) => setTimeout(() => r(null), QUERY_TIMEOUT_MS)),
    ]);
    if (!idx) return [];
    return findEntities(idx, text)
      .slice(0, max)
      .flatMap((f) => f.entities.map((e) => e.name));
  } catch {
    return [];
  }
}

/**
 * The profile rows of some diagnoses: their shown stain and alteration facts,
 * general ones only (a row limited to a subtype or cohort is not the tumour's
 * profile), with each object's name and marker kind.
 */
async function profileRows(ids: string[]): Promise<ProfileRow[]> {
  const { data, error } = await db()
    .from("facts")
    .select(FACT_SELECT)
    .in("subject_id", ids)
    .in("kind", [...PROFILE_FACT_KINDS])
    .eq("shown", true)
    .not("object_id", "is", null)
    .is("scope_id", null)
    .is("scope_note", null)
    .is("qualifier", null)
    .order("subject_id")
    .order("object_id")
    .limit(1000)
    .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS));
  if (error) throw error;
  const facts = ((data ?? []) as FactRow[]).filter((f) => f.object_id && factCall(f));
  const objectIds = [...new Set(facts.map((f) => f.object_id!))];
  if (objectIds.length === 0) return [];

  // No foreign keys on facts (a copy of a materialized view): names come in a second read.
  const [concepts, alterations] = await Promise.all([
    Promise.all(
      chunks(objectIds).map((part) =>
        db()
          .from("concepts")
          .select("id, name, kind")
          .in("id", part)
          .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS))
      )
    ),
    Promise.all(
      chunks(objectIds).map((part) =>
        db()
          .from("alterations")
          .select("concept_id, kind")
          .in("concept_id", part)
          .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS))
      )
    ),
  ]);
  const byId = new Map<string, { name: string; kind: string }>();
  for (const r of concepts) {
    if (r.error) throw r.error;
    for (const c of (r.data ?? []) as Array<{ id: string; name: string; kind: string }>)
      byId.set(c.id, c);
  }
  const altKind = new Map<string, string>();
  for (const r of alterations) {
    if (r.error) throw r.error;
    for (const a of (r.data ?? []) as Array<{ concept_id: string; kind: string }>)
      altKind.set(a.concept_id, a.kind);
  }
  return facts.flatMap((f) => {
    const o = byId.get(f.object_id!);
    if (!o) return [];
    return [
      {
        entity_id: f.subject_id,
        call: factCall(f)!,
        pooled_pct: factPct(f),
        sources: f.n_sources,
        name: o.name,
        kind: markerKind(o.kind, altKind.get(f.object_id!)),
      },
    ];
  });
}

/**
 * Profiles for the diagnoses named in `text` (the question plus the planner's
 * spelled-out items), at most `max`, longest name first.
 */
export async function entityProfiles(text: string, max: number): Promise<EntityProfile[]> {
  if (max <= 0) return [];
  try {
    const idx = await Promise.race([
      loadIndex(),
      new Promise<null>((r) => setTimeout(() => r(null), QUERY_TIMEOUT_MS)),
    ]);
    if (!idx) return []; // still loading: skip this time, the next question gets it
    const found = findEntities(idx, text).slice(0, max);
    if (found.length === 0) return [];

    const rows = await profileRows(found.flatMap((f) => f.entities.map((e) => e.id)));

    return found.flatMap((f) => {
      const mine = new Set(f.entities.map((e) => e.id));
      const own = rows.filter((r) => mine.has(r.entity_id));
      const text = entityProfileText(f.name, own, f.namesakeOf);
      if (!text) return [];
      const slug = f.entities[0].slug;
      return [
        {
          title: f.name,
          href: KNOWLEDGE_PAGES_ENABLED ? `/e/${slug}` : "/tools/ihc",
          text,
          rows: own,
        },
      ];
    });
  } catch (err) {
    log.warn("[ask-albright] knowledge-base entity profile failed; continuing without", err);
    return [];
  }
}
