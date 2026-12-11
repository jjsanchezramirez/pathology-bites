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
  type WhoSentence,
  buildEntityIndex,
  entityProfileText,
  findEntities,
  matchNorm,
  namesakeChoices,
  whoExcerpt,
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
import { REVIEWED_ONLY } from "./kb-scope";
import { type KbSnapshot, loadKbSnapshot } from "./kb-snapshot";
import { SOURCE_LABEL } from "./router";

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
  /** The rows behind `text`, for checking the answer's table (table-check.ts); none for a WHO excerpt. */
  rows?: ProfileRow[];
  /** Shown with the citation; the knowledge-base profiles are "Pathology Bites". */
  sourceLabel?: string;
}

const PAGE = 1000;
const LOAD_TIMEOUT_MS = 4000;
const QUERY_TIMEOUT_MS = 2000;
/** A WHO excerpt is a profile: held to the same length (ask.ts PROFILE_CHARS). */
const WHO_EXCERPT_CHARS = 900;
const WHO_SITE = "https://tumourclassification.iarc.who.int/";
/** Reload names this often; the knowledge base changes rarely and a stale index is harmless. */
const INDEX_TTL_MS = 6 * 60 * 60 * 1000;

// The tables are public-read; service role because this runs outside any
// request's cookie scope (the index is shared by every request on the instance).
// Untyped: these tables postdate the generated Database types (as in history.ts).
const db = () => createKbClient() as unknown as SupabaseClient;

type Query = ReturnType<ReturnType<SupabaseClient["from"]>["select"]>;

/**
 * Every row of a filtered table, paged in key order (unordered paging drops
 * rows). The first page also returns the row count, so the other pages are
 * read side by side: names alone is 9 pages, and one after another they were
 * most of a cold instance's 1–4 s wait before its first answer.
 */
async function allRows<T>(
  table: string,
  select: string,
  filter: (q: Query) => Query = (q) => q
): Promise<T[]> {
  const page = (from: number, count = false) =>
    filter(
      db()
        .from(table)
        .select(select, count ? { count: "exact" } : undefined)
    )
      .order("id")
      .range(from, from + PAGE - 1)
      .abortSignal(AbortSignal.timeout(LOAD_TIMEOUT_MS));
  const first = await page(0, true);
  if (first.error) throw first.error;
  const out = [...((first.data ?? []) as T[])];
  if (out.length < PAGE) return out;
  const total = first.count ?? null;
  if (total === null) {
    // No count came back: read on page by page, as before.
    for (let from = PAGE; ; from += PAGE) {
      const { data, error } = await page(from);
      if (error) throw error;
      out.push(...((data ?? []) as T[]));
      if (!data || data.length < PAGE) return out;
    }
  }
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, Math.ceil(total / PAGE) - 1) }, (_, i) => page((i + 1) * PAGE))
  );
  for (const r of rest) {
    if (r.error) throw r.error;
    out.push(...((r.data ?? []) as T[]));
  }
  return out;
}

interface NameRow {
  concept_id: string;
  name: string;
  name_type: string;
  shared_name: boolean;
}

/**
 * The WHO organ systems each concept is placed in: its is_a rows sourced to a
 * WHO book, or to a chapter of one. And the site variants: is_a rows with
 * facet "site" (a tumour told again by one organ's book → the general tumour).
 * Empty on failure: the matcher then has no organ pointer, which only costs it
 * the namesake tie-break.
 */
async function placementsByConcept(): Promise<{
  organs: Map<string, Set<string>>;
  siteOf: Map<string, string[]>;
  chapters: Map<string, Chapter[]>;
}> {
  const out = new Map<string, Set<string>>();
  const siteOf = new Map<string, string[]>();
  const chapters = new Map<string, Chapter[]>();
  try {
    const [rels, books] = await Promise.all([
      allRows<{ from_id: string; to_id: string; source_id: string; facet: string | null }>(
        "relationships",
        "id, from_id, to_id, source_id, facet",
        (q) => q.eq("type", "is_a")
      ),
      allRows<{
        id: string;
        kind: string;
        parent_id: string | null;
        title: string;
        url: string | null;
        publisher: string | null;
      }>("sources", "id, kind, parent_id, title, url, publisher", (q) =>
        q.in("kind", ["classification_book", "classification_chapter"])
      ),
    ]);
    const byId = new Map(books.map((s) => [s.id, s]));
    const organOf = new Map<string, string | null>();
    for (const s of books) {
      const book = s.kind === "classification_book" ? s : byId.get(s.parent_id ?? "");
      organOf.set(s.id, book ? organOfBook(book.title) : null);
    }
    for (const r of rels) {
      if (r.facet === "site") siteOf.set(r.from_id, [...(siteOf.get(r.from_id) ?? []), r.to_id]);
      // The concept's own WHO chapters, for reading its sections (whoChapterPassages).
      const ch = byId.get(r.source_id);
      if (ch?.kind === "classification_chapter" && ch.publisher === "WHO/IARC") {
        const list = chapters.get(r.from_id) ?? [];
        if (!list.some((c) => c.id === ch.id)) {
          const book = byId.get(ch.parent_id ?? "");
          list.push({ id: ch.id, title: ch.title, url: ch.url, book: book?.title ?? null });
        }
        chapters.set(r.from_id, list);
      }
      const organ = organOf.get(r.source_id);
      if (!organ) continue;
      if (!out.has(r.from_id)) out.set(r.from_id, new Set());
      out.get(r.from_id)!.add(organ);
    }
  } catch (err) {
    log.warn("[ask-albright] WHO placements unavailable; matching without organs", err);
  }
  return { organs: out, siteOf, chapters };
}

let index: { at: number; value: Promise<EntityIndex> } | null = null;
/** Each concept's own WHO chapters, filled with the index (and replaced when it reloads). */
let chaptersOf = new Map<string, Chapter[]>();

/** The reviewed articles: one `pathology_bites` source per /e page, found by its url. */
async function reviewSources(): Promise<Map<string, string>> {
  const rows = await allRows<{ id: string; url: string | null }>("sources", "id, url", (q) =>
    q.eq("kind", "pathology_bites")
  );
  return new Map(
    rows.flatMap((r) => {
      const slug = /^https:\/\/pathologybites\.com\/e\/([^/?#]+)$/.exec(r.url ?? "")?.[1];
      return slug ? [[slug, r.id] as const] : [];
    })
  );
}

/**
 * The index of the reviewed diagnoses only (kb-scope.ts): a few small reads.
 * Each one's "chapter" is its own article, so whoChapterPassages quotes that.
 */
async function loadReviewedIndex(): Promise<EntityIndex> {
  const snapshot = await loadKbSnapshot();
  if (snapshot) return reviewedIndexOf(snapshot);
  const kinds = [...ENTITY_CONCEPT_KINDS];
  const reviews = await reviewSources();
  const entities = await allRows<EntityRow>("concepts", "id, slug, name", (q) =>
    q
      .in("slug", [...reviews.keys()])
      .in("kind", kinds)
      .eq("status", "active")
  );
  const names = await allRows<NameRow>(
    "names",
    "id, concept_id, name, name_type, shared_name",
    (q) =>
      q
        .in(
          "concept_id",
          entities.map((e) => e.id)
        )
        .in("name_type", [...NAME_TYPES])
  );
  return indexReviewed(
    entities.map((e) => ({ entity: e, sourceId: reviews.get(e.slug)! })),
    names
  );
}

function reviewedIndexOf(snapshot: KbSnapshot): EntityIndex {
  return indexReviewed(
    snapshot.reviewed.map((r) => ({ entity: { ...r.concept }, sourceId: r.sourceId })),
    snapshot.reviewed.flatMap((r) =>
      r.names.map((n) => ({ ...n, concept_id: r.concept.id, shared_name: false }))
    )
  );
}

function indexReviewed(
  reviewed: Array<{ entity: EntityRow; sourceId: string }>,
  names: NameRow[]
): EntityIndex {
  chaptersOf = new Map(
    reviewed.map(({ entity: e, sourceId }) => [
      e.id,
      [{ id: sourceId, title: e.name, url: `/e/${e.slug}`, book: null }],
    ])
  );
  const entities = reviewed.map((r) => ({ ...r.entity, organs: [] }));
  // No "which one?": a name shared with an unreviewed diagnosis has no second page to offer.
  return buildEntityIndex(entities, synonymRows(names), []);
}

function synonymRows(names: NameRow[]): SynonymRow[] {
  return names.map((n) => ({
    entity_id: n.concept_id,
    term: n.name,
    kind: n.name_type === "abbreviation" ? "abbreviation" : "alias",
  }));
}

function loadIndex(): Promise<EntityIndex> {
  if (index && Date.now() - index.at < INDEX_TTL_MS) return index.value;
  const value = REVIEWED_ONLY ? loadReviewedIndex() : loadFullIndex();
  index = { at: Date.now(), value };
  // A failed load is retried on the next question, not cached for six hours.
  value.catch(() => {
    if (index?.value === value) index = null;
  });
  return value;
}

function loadFullIndex(): Promise<EntityIndex> {
  return (async () => {
    const kinds = [...ENTITY_CONCEPT_KINDS];
    const [entities, names, { organs, siteOf, chapters }] = await Promise.all([
      allRows<EntityRow>("concepts", "id, slug, name", (q) =>
        q.in("kind", kinds).eq("status", "active")
      ),
      // One paged read through the names → concepts foreign key, diagnoses only.
      allRows<NameRow>(
        "names",
        "id, concept_id, name, name_type, shared_name, concepts!inner(kind)",
        (q) => q.in("concepts.kind", kinds).in("name_type", [...NAME_TYPES])
      ),
      placementsByConcept(),
    ]);
    for (const e of entities) {
      e.organs = [...(organs.get(e.id) ?? [])];
      e.siteOf = siteOf.get(e.id);
    }
    chaptersOf = chapters;
    // A name flagged as shared is one different diseases answer to: the
    // knowledge base's homonyms (Oncocytoma: salivary, renal, adrenal).
    const homonyms = [...new Set(names.filter((n) => n.shared_name).map((n) => n.name))];
    return buildEntityIndex(entities, synonymRows(names), homonyms);
  })();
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
  // Reviewed pages have no namesakes to choose between: don't hold the question.
  if (REVIEWED_ONLY) return null;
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

interface Chapter {
  id: string;
  title: string;
  url: string | null;
  book: string | null;
}

/**
 * For each found diagnosis, its own WHO chapter quoted (whoExcerpt): the
 * sentences behind its has_feature and differs_from statements — and behind
 * the differs_from statements that name it as the other side — from a chapter
 * that places it (an is_a row sourced to that chapter). A sentence that names
 * another compared diagnosis, or a differs_from row against one, goes first.
 * Empty on any failure: an excerpt improves a comparison, never holds it.
 */
async function whoExcerpts(
  groups: Array<{ name: string; ids: string[] }>
): Promise<EntityProfile[]> {
  try {
    const allIds = groups.flatMap((g) => g.ids);
    const rels = await db()
      .from("relationships")
      .select("from_id, source_id")
      .eq("type", "is_a")
      .in("from_id", allIds)
      .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS));
    if (rels.error) throw rels.error;
    const placed = (rels.data ?? []) as Array<{ from_id: string; source_id: string }>;
    const src = await db()
      .from("sources")
      .select("id, kind, title, url, parent_id, publisher")
      .in("id", [...new Set(placed.map((r) => r.source_id))])
      .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS));
    if (src.error) throw src.error;
    type SourceRow = {
      id: string;
      kind: string;
      title: string;
      url: string | null;
      parent_id: string | null;
      publisher: string | null;
    };
    const rows = ((src.data ?? []) as SourceRow[]).filter(
      (r) => r.kind === "classification_chapter" && r.publisher === "WHO/IARC"
    );
    if (!rows.length) return [];
    const books = await db()
      .from("sources")
      .select("id, title")
      .in("id", [...new Set(rows.map((r) => r.parent_id).filter((x): x is string => !!x))])
      .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS));
    const bookTitle = new Map(
      ((books.data ?? []) as Array<{ id: string; title: string }>).map((b) => [b.id, b.title])
    );
    const chapters = new Map<string, Chapter>(
      rows.map((r) => [
        r.id,
        { id: r.id, title: r.title, url: r.url, book: bookTitle.get(r.parent_id ?? "") ?? null },
      ])
    );
    /** concept → its own WHO chapters */
    const own = new Map<string, Set<string>>();
    for (const r of placed) {
      if (!chapters.has(r.source_id)) continue;
      own.set(r.from_id, (own.get(r.from_id) ?? new Set()).add(r.source_id));
    }
    const chapterIds = [...chapters.keys()];
    const cols = "kind, subject_id, object_id, source_id, text_id, span_start, span_end";
    const [bySubject, byObject] = await Promise.all([
      db()
        .from("statements")
        .select(cols)
        .in("subject_id", allIds)
        .in("kind", ["has_feature", "differs_from"])
        .in("source_id", chapterIds)
        .eq("status", "active")
        .not("text_id", "is", null)
        .order("id")
        .limit(2000)
        .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS)),
      db()
        .from("statements")
        .select(cols)
        .in("object_id", allIds)
        .eq("kind", "differs_from")
        .in("source_id", chapterIds)
        .eq("status", "active")
        .not("text_id", "is", null)
        .order("id")
        .limit(500)
        .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS)),
    ]);
    if (bySubject.error) throw bySubject.error;
    if (byObject.error) throw byObject.error;
    type StatementRow = {
      kind: string;
      subject_id: string;
      object_id: string | null;
      source_id: string;
      text_id: string;
      span_start: number | null;
      span_end: number | null;
    };
    const statements = [
      ...((bySubject.data ?? []) as StatementRow[]),
      ...((byObject.data ?? []) as StatementRow[]),
    ].filter((r) => r.span_start !== null && r.span_end !== null && r.span_end > r.span_start);
    if (!statements.length) return [];
    const texts = await Promise.all(
      chunks([...new Set(statements.map((r) => r.text_id))]).map((part) =>
        db()
          .from("source_text")
          .select("id, heading, body")
          .in("id", part)
          .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS))
      )
    );
    const passage = new Map<string, { heading: string | null; body: string }>();
    for (const r of texts) {
      if (r.error) throw r.error;
      for (const t of (r.data ?? []) as Array<{ id: string; heading: string | null; body: string }>)
        passage.set(t.id, t);
    }

    return groups.flatMap((g) => {
      const mine = new Set(g.ids);
      const others = groups.filter((o) => o !== g);
      const otherIds = new Set(others.flatMap((o) => o.ids));
      const otherNames = others.map((o) => ` ${matchNorm(o.name)} `);
      const sentences: WhoSentence[] = statements.flatMap((r) => {
        const side = mine.has(r.subject_id)
          ? r.object_id
          : r.object_id && mine.has(r.object_id)
            ? r.subject_id
            : undefined;
        if (side === undefined) return [];
        // Only the diagnosis's OWN chapter speaks for it.
        const ownChapter = [r.subject_id, r.object_id].some(
          (id) => id && mine.has(id) && own.get(id)?.has(r.source_id)
        );
        const p = passage.get(r.text_id);
        if (!ownChapter || !p) return [];
        const text = p.body.slice(r.span_start!, r.span_end!).trim();
        return [
          {
            kind: r.kind,
            chapterId: r.source_id,
            heading: p.heading,
            text,
            namesOther:
              (side !== null && otherIds.has(side)) ||
              otherNames.some((n) => ` ${matchNorm(text)} `.includes(n)),
          },
        ];
      });
      const ex = whoExcerpt(g.name, sentences, WHO_EXCERPT_CHARS);
      if (!ex) return [];
      const ch = chapters.get(ex.chapterId)!;
      return [
        {
          // "Osteosarcoma, WHO Soft Tissue and Bone Tumours (6th ed.)"
          title: ch.book ? `${ch.title}, WHO ${ch.book}` : `${ch.title} (WHO)`,
          href: ch.url ?? WHO_SITE,
          text: ex.text,
          sourceLabel: SOURCE_LABEL.who,
        },
      ];
    });
  } catch (err) {
    log.warn("[ask-albright] WHO chapter excerpts failed; continuing without", err);
    return [];
  }
}

/**
 * Profiles for the diagnoses named in `text` (the question plus the planner's
 * spelled-out items), at most `max`, longest name first. With `whoChapters`
 * (comparisons), each diagnosis's own WHO chapter is quoted too, after the
 * profiles (whoExcerpts).
 */
export async function entityProfiles(
  text: string,
  max: number,
  { whoChapters = false }: { whoChapters?: boolean } = {}
): Promise<EntityProfile[]> {
  if (max <= 0) return [];
  try {
    const idx = await Promise.race([
      loadIndex(),
      new Promise<null>((r) => setTimeout(() => r(null), QUERY_TIMEOUT_MS)),
    ]);
    if (!idx) return []; // still loading: skip this time, the next question gets it
    const found = findEntities(idx, text).slice(0, max);
    if (found.length === 0) return [];

    const [rows, excerpts] = await Promise.all([
      profileRows(found.flatMap((f) => f.entities.map((e) => e.id))),
      // WHO chapter quotes are not reviewed pages (kb-scope.ts).
      !REVIEWED_ONLY && whoChapters && found.length >= 2
        ? whoExcerpts(found.map((f) => ({ name: f.name, ids: f.entities.map((e) => e.id) })))
        : Promise.resolve([]),
    ]);

    const profiles = found.flatMap((f) => {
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
    return [...profiles, ...excerpts];
  } catch (err) {
    log.warn("[ask-albright] knowledge-base entity profile failed; continuing without", err);
    return [];
  }
}

/**
 * The WHO chapter sections a question is about, by the topic tags the
 * knowledge base gives each paragraph (source_text.topic). Several patterns
 * can match ("histologic features and IHC"); with none, the chapter's core:
 * definition, histology and criteria. Pure.
 */
const TOPIC_RULES: Array<[RegExp, string[]]> = [
  [/\b(criteri|essential|desirable)/i, ["criteria"]],
  [
    /\b(ihc|immuno\w*|stain\w*|markers?|positive|negative|express\w*|profile)\b/i,
    ["histology", "criteria"],
  ],
  [
    /\b(molecular|mutat\w*|fusion|translocat\w*|rearrang\w*|genetic\w*|genomic\w*|fish|ngs|amplif\w*|deletion|karyotype|pathogenes\w*)\b/i,
    ["molecular", "etiology"],
  ],
  [
    /\b(histolog\w*|morpholog\w*|microscop\w*|features?|look\w*|appearance|patterns?|architecture)\b/i,
    ["histology", "criteria"],
  ],
  [/\b(differential|distinguish\w*|mimic\w*|versus|vs)\b/i, ["histology"]],
  [/\b(gross|macroscop\w*)\b/i, ["gross"]],
  [/\b(prognos\w*|outcome|survival|recurr\w*|metasta\w*|behaviou?r)\b/i, ["prognosis"]],
  [/\b(grade|grading)\b/i, ["prognosis", "histology"]],
  [/\b(stag\w*)\b/i, ["staging"]],
  [
    /\b(epidemiolog\w*|incidence|prevalence|age|sex|population|common)\b/i,
    ["epidemiology", "clinical"],
  ],
  [/\b(clinical|present\w*|symptom\w*|imaging)\b/i, ["clinical"]],
  [/\b(site|location|localization|where)\b/i, ["site"]],
  [/\b(cause|etiolog\w*|risk|associat\w*|syndrome|hereditary)\b/i, ["etiology"]],
  [/\b(cytolog\w*|fna|smear\w*)\b/i, ["cytology"]],
  [/\b(defin\w*|what is|what are)\b/i, ["definition", "criteria"]],
];

export function chapterTopics(question: string): string[] {
  const topics = new Set<string>();
  for (const [re, ts] of TOPIC_RULES) if (re.test(question)) ts.forEach((t) => topics.add(t));
  return topics.size ? [...topics] : ["definition", "histology", "criteria"];
}

/** A chapter read for one question is at most this long; the answer step trims it further. */
const CHAPTER_CHARS = 6000;

export interface ChapterPassage {
  title: string;
  href: string;
  body: string;
}

interface Blocks {
  copyRows: Array<{ id: string; source_id: string }>;
  rows: Array<{ copy_id: string; heading: string | null; position: number; body: string }>;
}

/** The current text of some chapters or articles: their paragraphs on these topics, in order. */
async function readBlocks(chapters: Chapter[], topics: string[], kinds: string[]): Promise<Blocks> {
  const copies = await db()
    .from("source_copies")
    .select("id, source_id")
    .in(
      "source_id",
      chapters.map((c) => c.id)
    )
    .eq("is_current", true)
    .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS));
  if (copies.error) throw copies.error;
  const copyRows = (copies.data ?? []) as Blocks["copyRows"];
  if (!copyRows.length) return { copyRows, rows: [] };
  const texts = await db()
    .from("source_text")
    .select("copy_id, heading, position, body")
    .in(
      "copy_id",
      copyRows.map((c) => c.id)
    )
    .in("topic", topics)
    .in("kind", kinds)
    .eq("says_not_applicable", false)
    .order("position")
    .abortSignal(AbortSignal.timeout(QUERY_TIMEOUT_MS));
  if (texts.error) throw texts.error;
  return { copyRows, rows: (texts.data ?? []) as Blocks["rows"] };
}

/** The same, from the snapshot (reviewed articles only). */
function snapshotBlocks(
  snapshot: KbSnapshot,
  chapters: Chapter[],
  topics: string[],
  kinds: string[]
): Blocks {
  const articles = snapshot.reviewed.filter((r) => chapters.some((c) => c.id === r.sourceId));
  return {
    copyRows: articles.map((a) => ({ id: a.sourceId, source_id: a.sourceId })),
    rows: articles.flatMap((a) =>
      a.blocks
        .filter((b) => b.topic && topics.includes(b.topic) && kinds.includes(b.kind))
        .map((b) => ({ ...b, copy_id: a.sourceId }))
    ),
  };
}

/** A reviewed article's block without its markdown, citation marks and [[figure]] placeholders. */
function plainText(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\[\[[^\]]*\]\]/g, "")
    .replace(/\{[^}]*\}/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*/g, "")
    .replace(/^> /gm, "")
    .trim();
}

/** The articles file immunohistochemistry, differential and staging under their own topics. */
function reviewTopics(question: string): string[] {
  const topics = chapterTopics(question);
  if (/\b(ihc|immuno\w*|stain\w*|markers?|positive|negative|express\w*|profile)\b/i.test(question))
    topics.push("ihc");
  if (/\b(differential|distinguish\w*|mimic\w*|versus|vs)\b/i.test(question))
    topics.push("differential");
  if (topics.includes("prognosis")) topics.push("staging");
  return topics;
}

/**
 * With REVIEWED_ONLY, the sections of the diagnosis's reviewed article. Otherwise
 * the knowledge base's own copy of the WHO chapter for the one diagnosis a
 * question names, cut to the sections it asks about (chapterTopics), as one
 * passage: read by id, no search, no PathTalk. Empty when the question names
 * no diagnosis, names two or more (comparisons have whoExcerpts), uses a
 * shared name, or the index is still loading. Never throws.
 */
export async function whoChapterPassages(question: string): Promise<ChapterPassage[]> {
  try {
    const idx = await Promise.race([
      loadIndex(),
      new Promise<null>((r) => setTimeout(() => r(null), QUERY_TIMEOUT_MS)),
    ]);
    if (!idx) return [];
    const found = findEntities(idx, question);
    if (found.length !== 1 || found[0].namesakeOf) return [];
    const chapterList = [
      ...new Map(
        found[0].entities.flatMap((e) => chaptersOf.get(e.id) ?? []).map((c) => [c.id, c])
      ).values(),
    ].slice(0, 2);
    if (!chapterList.length) return [];

    const topics = REVIEWED_ONLY ? reviewTopics(question) : chapterTopics(question);
    const kinds = REVIEWED_ONLY ? ["paragraph", "list_item", "table"] : ["paragraph"];
    const snapshot = REVIEWED_ONLY ? await loadKbSnapshot() : null;
    const { copyRows, rows } = snapshot
      ? snapshotBlocks(snapshot, chapterList, topics, kinds)
      : await readBlocks(chapterList, topics, kinds);

    return chapterList.flatMap((ch) => {
      const mine = new Set(copyRows.filter((c) => c.source_id === ch.id).map((c) => c.id));
      let body = "";
      let last: string | null = null;
      for (const r of rows) {
        const text = REVIEWED_ONLY ? plainText(r.body) : r.body.trim();
        if (!mine.has(r.copy_id) || !text) continue;
        // Each section once by name, then its paragraphs: "Histopathology: … Immunohistochemistry: …".
        const heading = r.heading?.split(" > ").pop() ?? null;
        const piece = heading && heading !== last ? `${heading}: ${text}` : text;
        last = heading;
        if (body.length + piece.length > CHAPTER_CHARS) break;
        body += (body ? " " : "") + piece;
      }
      if (!body) return [];
      // Titled and linked as PathTalk's WHO hit for the same chapter is: the
      // same href is one page when passages are chosen, and the criteria
      // picker matches the bare title against the question.
      return [{ title: ch.title, href: ch.url ?? WHO_SITE, body }];
    });
  } catch (err) {
    log.warn("[ask-albright] WHO chapter read failed; searching without it", err);
    return [];
  }
}
