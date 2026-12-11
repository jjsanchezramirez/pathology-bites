import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

import { createKbClient } from "@/shared/services/kb-client";
import type { ReviewChange } from "@/features/public/knowledge/lib/types";

/** One written review and whether the knowledge-base rows it shows changed since approval. */
export interface ReviewStatusRow {
  slug: string;
  name: string;
  reviewed_by: string[] | null;
  /** When the current version was approved; null while only drafts exist. */
  approved_at: string | null;
  versions: number;
  drafts: number;
  data_changed: boolean;
  changes: ReviewChange[];
}

/**
 * The re-review list: the knowledge base's kb_review_status view (review_versions.sql), with
 * changed reviews first. `missing` is true when that view is not in the knowledge base yet.
 */
export async function reviewStatus(): Promise<{ rows: ReviewStatusRow[]; missing: boolean }> {
  const sb = createKbClient() as unknown as SupabaseClient;
  const { data, error } = await sb
    .from("kb_review_status")
    .select("slug,name,reviewed_by,approved_at,versions,drafts,data_changed,changes");
  if (error) return { rows: [], missing: true };
  return { rows: sortReviews((data ?? []) as ReviewStatusRow[]), missing: false };
}

/** Changed reviews first, then reviews with drafts waiting, then by name. */
export function sortReviews(rows: ReviewStatusRow[]): ReviewStatusRow[] {
  const rank = (r: ReviewStatusRow) =>
    r.data_changed ? 0 : r.drafts > 0 || !r.approved_at ? 1 : 2;
  return [...rows].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

const CHANGE_TEXT: Record<ReviewChange["change"], string> = {
  added: "row added",
  removed: "row removed",
  result: "result changed",
  percentage: "percentage moved 5 points or more",
};

/** "CD20: percentage moved 5 points or more" */
export function changeLine(c: ReviewChange): string {
  return `${c.name || "Unnamed row"}: ${CHANGE_TEXT[c.change] ?? c.change}`;
}
