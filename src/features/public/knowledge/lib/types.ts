/**
 * The shapes the kb_pages_* readers return (docs/database/kb-migrations/kb_pages_readers.sql),
 * on the rebuilt knowledge-base schema (concepts / names / relationships / facts / statements).
 */

/** A concept as a link target. `alteration_kind` is set for alterations only. */
export interface ConceptRef {
  id: string;
  slug: string;
  name: string;
  kind: string;
  alteration_kind: string | null;
}

/** A cited source: a WHO chapter, a PathologyOutlines page, an article, a guideline page. */
export interface SourceRef {
  id: string;
  kind: string;
  publisher: string | null;
  title: string;
  /** The WHO volume a chapter belongs to. */
  book: string | null;
  edition: number | null;
  year: number | null;
  journal: string | null;
  pmid: string | null;
  doi: string | null;
  url: string | null;
}

export interface NameRow {
  name: string;
  /** acceptable | common | not_recommended | obsolete | abbreviation | code */
  name_type: string;
  code_system: string | null;
  note: string | null;
}

/** One sentence behind a fact, as that source printed it. */
export interface FactSource {
  source: SourceRef;
  result: string;
  frequency: string | null;
  pct_low: number | null;
  pct_high: number | null;
  n_positive: number | null;
  n_total: number | null;
  pattern: string | null;
  intensity: string | null;
  /** The statement's byte span in the passage, <= 400 characters, inline citation markers kept. */
  quote: string | null;
  /** PMIDs the source cites in that sentence. */
  pmids: string[];
}

/** The columns of a `facts` row the pages use. Only rows with shown = true are ever returned. */
export interface FactCore {
  kind: "test_result" | "carries";
  /** true: "one or more of `objects`" — says nothing about any member alone. */
  alternative: boolean;
  /** The object, or for an either-or row every member, commonest first. */
  objects: ConceptRef[] | null;
  result: string;
  frequency: string | null;
  frequency_stated: boolean;
  /** A source gave a % or case counts — the only basis for a frequency word on the page. */
  number_stated: boolean;
  pooled_positive: number | null;
  pooled_total: number | null;
  pooled_pct: number | null;
  basis: string | null;
  pct_low_seen: number | null;
  pct_high_seen: number | null;
  n_sources: number;
  intensity: string | null;
  conflicting: boolean | null;
}

export interface EntityFact extends FactCore {
  object: ConceptRef | null;
  n_statements: number;
  /** A gene-level row no statement names directly, shown from its variants. */
  rolled_up: boolean;
  variants: ConceptRef[] | null;
  /** Up to 8 sentences, WHO first. */
  sources: FactSource[];
  /**
   * Verified facts limited to a subgroup of the subject, nested under this row
   * (kb_pages_scoped_facts): the same object, or a variant of this gene-level
   * alteration. Absent from readers older than 2026-12-06.
   */
  scoped?: ScopedFact[];
}

/** A shown fact limited to a subgroup of the subject: PDGFRA p.D842V, 55% "among PDGFRA mutations". */
export interface ScopedFact extends Omit<EntityFact, "scoped"> {
  /** The subgroup as the source names it. */
  scope_note: string | null;
  /** The subgroup as a concept, when it is one. */
  scope: ConceptRef | null;
}

export interface MarkerFact extends FactCore {
  subject: ConceptRef;
}

/** One is_a parent, as one volume (or grouping) places it. */
export interface Placement {
  parent: ConceptRef;
  rank: string | null;
  book: string;
  edition: number | null;
  chapter_url: string | null;
  who: boolean;
}

/** The first paragraph of one WHO section of one chapter, as the reader returns it. */
export interface RawExcerpt {
  topic: string;
  label: string;
  chapter_id: string;
  book: string | null;
  edition: number | null;
  year: number | null;
  url: string | null;
  heading: string | null;
  /** The paragraph, cut to 600 characters by the reader. Never rendered as is. */
  body: string | null;
}

/** What the page prints: one sentence, attributed. */
export interface Excerpt {
  topic: string;
  label: string;
  chapter_id: string;
  book: string;
  edition: number | null;
  year: number | null;
  url: string | null;
  heading: string | null;
  /** First sentence, <= 240 chars, may end in "…"; inline `{pmid}` markers kept. */
  excerpt: string;
}

export interface EntityPageData {
  concept: { id: string; slug: string; name: string; kind: string; definition: string | null };
  /** The address used was an old KB slug (names.name_type = 'former_slug'). */
  via_former_slug: boolean;
  definition_source: SourceRef | null;
  names: NameRow[];
  parents: Placement[];
  children: ConceptRef[];
  excerpts: Excerpt[];
  facts: EntityFact[];
}

export interface MarkerPageData {
  concept: { id: string; slug: string; name: string; kind: string; definition: string | null };
  via_former_slug: boolean;
  alteration: {
    kind: string;
    variant: string | null;
    cytoband: string | null;
    gene: ConceptRef | null;
    /** Fusions: the 3′ partner. */
    partner: ConceptRef | null;
  } | null;
  /** The gene a protein is made by. */
  genes: ConceptRef[];
  names: NameRow[];
  facts: MarkerFact[];
}

export interface GenePageData {
  gene: { id: string; slug: string; symbol: string };
  full_name: string | null;
  hgnc: string | null;
  cytoband: string | null;
  markers: {
    marker: ConceptRef;
    /** Fusions only: which side of the fusion this gene is. */
    role: "five_prime" | "three_prime" | null;
    /** Diagnoses with a shown fact about this marker. */
    n_diagnoses: number;
  }[];
}

/** kb_pages_sitemap(): the pages with content, per route (slugs; gene symbols for /g). */
export interface KnowledgeSitemapSlugs {
  entities: string[];
  markers: string[];
  genes: string[];
}

/** A library image filed under a diagnosis page (kb `images`, public-read). */
export interface EntityImage {
  id: string;
  kind: "figure" | "photo" | "slide" | "diagram";
  url: string;
  /** The library's title for the image. */
  caption: string | null;
  description: string | null;
  stain: { name: string; slug: string } | null;
  /** Filed under this diagnosis itself, not one of its subtypes. */
  own: boolean;
  /** Whom to credit, when the image is not Pathology Bites' own. */
  credit: string | null;
}

/**
 * One WHO diagnostic-criteria passage ("Essential: …" / "Desirable: …"), read straight from
 * source_text: the kb_pages_entity reader returns only the first passage of each section.
 */
export interface CriteriaPassage {
  /** The chapter (sources.id) the passage belongs to; matches `Excerpt.chapter_id`. */
  chapter_id: string;
  position: number;
  body: string;
  /**
   * source_text.heading. In a chapter covering several tumours it names the set:
   * "Essential and desirable diagnostic criteria > Adenosquamous carcinoma".
   */
  heading?: string | null;
}

/** A citation inside a review block: the marker as printed ("{WHO}", "{33657296}") at its character position. */
export interface ReviewRef {
  at: number;
  text: string;
  source_id: string;
}

/**
 * One block of a hand-written review page, in page order (kb_pages_review; written by
 * dev/resources/kb2/load/l11_reviews.py). `heading` is "Section" or "Section › Subsection".
 * A `table` block is a pipe table, a ```mermaid diagram, or a computed block ("[[slides]]").
 */
export interface ReviewBlock {
  position: number;
  kind: "paragraph" | "list_item" | "table" | "figure_caption" | "abstract";
  topic: string | null;
  heading: string;
  body: string;
  refs: ReviewRef[];
}

/** A knowledge-base table row that changed after a review was approved (kb_review_changes). */
export interface ReviewChange {
  name: string;
  kind: string;
  change: "added" | "removed" | "result" | "percentage";
}

export interface ReviewData {
  source: { id: string; title: string; authors: string[] | null; year: number | null };
  /** Date of the current version (YYYY-MM-DD): the day it was approved. */
  reviewed: string;
  /** Who approved the current version; falls back to the source's authors. */
  reviewed_by?: string[] | null;
  /** True when a table row the review shows changed after approval (see `changes`). */
  data_changed?: boolean;
  changes?: ReviewChange[];
  /** Every approved version, newest first. */
  versions?: { approved: string; reviewed_by: string[] | null }[];
  blocks: ReviewBlock[];
  /** Every cited source, by id. */
  sources: Record<string, SourceRef>;
}
