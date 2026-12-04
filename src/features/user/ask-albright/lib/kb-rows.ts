/**
 * Knowledge-base rows → the shapes Ask Dr. Albright's profiles were written
 * for. Pure: shared by kb-entity.ts, kb-marker.ts and kb-fact.ts, and
 * unit-tested directly.
 *
 * Since the v3 knowledge base (kb_next, Dec 2026) a marker × tumour answer is
 * one row of `facts`: the subject (a diagnosis), the object (an antibody,
 * protein, stain, probe or alteration), the pooled result and frequency, and
 * how many sources say so. Only rows with `shown = true` (verified stain and
 * alteration facts) may be presented to users as facts.
 */

/** Statement kinds that carry stains and molecular alterations. */
export const PROFILE_FACT_KINDS = ["test_result", "carries"] as const;

/** Concept kinds a stain fact's object can be: the markers. */
export const MARKER_CONCEPT_KINDS = ["antibody", "protein", "stain", "probe"] as const;

/** Concept kinds that are diagnoses a question can name (categories are WHO groupings, not tumours). */
export const ENTITY_CONCEPT_KINDS = ["diagnosis", "syndrome"] as const;

/** Name types worth matching; `former_slug` and `code` are identifiers, not names. */
export const NAME_TYPES = [
  "preferred",
  "acceptable",
  "common",
  "abbreviation",
  "not_recommended",
  "obsolete",
] as const;

/** The `facts` columns the profiles read. */
export const FACT_SELECT =
  "subject_id, kind, object_id, result, conflicting, n_sources, pooled_pct, pooled_total, pct_low_seen, pct_high_seen";

export interface FactRow {
  subject_id: string;
  kind: string;
  object_id: string | null;
  result: string;
  conflicting: boolean | null;
  n_sources: number | null;
  /** numeric columns may arrive as strings from PostgREST */
  pooled_pct: number | string | null;
  pooled_total: number | string | null;
  pct_low_seen: number | string | null;
  pct_high_seen: number | string | null;
}

/** `items` in request-sized chunks: ids per `in` filter, keeping URLs under PostgREST's limit. */
export function chunks<T>(items: T[], size = 200): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

const num = (v: number | string | null | undefined): number | null => {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

/** Below this many pooled cases a pooled % is an anecdote (the facts view uses the same cut). */
const MIN_POOLED_CASES = 10;

/**
 * The old call vocabulary (marker_summary.call) for a fact: a stain result as
 * is ("positive", "loss", "aberrant"…), "mixed" when the sources disagree on a
 * positive call, and present/absent alterations as positive/negative. Null for
 * rows the profiles never listed (values such as a Ki-67 index).
 */
export function factCall(f: Pick<FactRow, "kind" | "result" | "conflicting">): string | null {
  if (f.kind === "carries") {
    if (f.result === "present") return "positive";
    if (f.result === "absent") return "negative";
    return null;
  }
  if (f.kind !== "test_result") return null;
  if (f.result === "positive") return f.conflicting ? "mixed" : "positive";
  return ["negative", "loss", "retained", "aberrant", "wildtype"].includes(f.result)
    ? f.result
    : null;
}

/**
 * The percentage to print next to a call, of cases showing THAT call. Pooled
 * case counts count cases expressing the marker, so a loss is their
 * complement. Otherwise the % sources stated, when they all stated the same
 * one; a range is left out (the frequency word is not shown on its own).
 */
export function factPct(f: FactRow): number | null {
  const call = factCall(f);
  if (!call || call === "negative" || call === "mixed") return null;
  const pooled = num(f.pooled_pct);
  const total = num(f.pooled_total);
  if (pooled !== null && total !== null && total >= MIN_POOLED_CASES) {
    if (call === "positive" || call === "retained") return pooled;
    if (call === "loss") return 100 - pooled;
  }
  const lo = num(f.pct_low_seen);
  const hi = num(f.pct_high_seen);
  return lo !== null && hi !== null && lo === hi ? hi : null;
}

/**
 * The marker kind the profiles group by: "protein" for antibodies, proteins
 * and ISH probes (stain rows), "dye" for special stains, and the alteration's
 * own kind (mutation, fusion, amplification…) for molecular rows.
 */
export function markerKind(conceptKind: string, alterationKind?: string | null): string {
  if (conceptKind === "stain") return "dye";
  if (conceptKind === "alteration") return alterationKind || "alteration";
  return "protein";
}

/**
 * The WHO organ system a classification book stands for, in the words the
 * matcher's organ lists use ("Head and Neck Tumours (5th ed.)" → "Head and
 * Neck"). Null for the cytopathology reporting systems, which are not organs.
 */
export function organOfBook(title: string): string | null {
  if (/^WHO Reporting System/i.test(title)) return null;
  const t = title.replace(/\s*\(.*\)\s*$/, "").trim();
  return t.replace(/\s+Tumours$/i, "").trim() || null;
}
