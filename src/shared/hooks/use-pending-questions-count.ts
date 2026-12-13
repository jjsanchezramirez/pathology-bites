// src/shared/hooks/use-pending-questions-count.ts
"use client";

// Sidebar badge counts for the signed-in user's questions.
//
// One cached copy (SWR) shared by every component that shows a badge, the four counts
// fetched in parallel. Refetched after a status change (notifyAdminCountsChanged) and on
// window focus.

import useSWR from "swr";
import { createClient } from "@/shared/services/client";
import { useAuthContext } from "@/features/auth/components/auth-provider";
import { log } from "@/shared/utils/logging";

interface PendingCounts {
  revisionQueueCount: number; // rejected questions for creators
  reviewQueueCount: number; // pending_review questions for reviewers
  draftsCount: number; // draft questions for creators
  flaggedCount: number; // flagged questions for creators
  myQuestionsCount: number; // combined count: drafts + rejected + flagged
}

const EMPTY: PendingCounts = {
  revisionQueueCount: 0,
  reviewQueueCount: 0,
  draftsCount: 0,
  flaggedCount: 0,
  myQuestionsCount: 0,
};

async function fetchCounts(userId: string): Promise<PendingCounts> {
  const supabase = createClient();
  const count = (
    column: "created_by" | "reviewer_id",
    status: "rejected" | "pending_review" | "draft" | "flagged"
  ) =>
    supabase
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq(column, userId)
      .eq("status", status)
      .then(({ count: n, error }) => {
        if (error) log.error("Error fetching pending questions count:", error);
        return n ?? 0;
      });

  const [rejected, pendingReview, drafts, flagged] = await Promise.all([
    count("created_by", "rejected"),
    count("reviewer_id", "pending_review"),
    count("created_by", "draft"),
    count("created_by", "flagged"),
  ]);

  return {
    revisionQueueCount: rejected,
    reviewQueueCount: pendingReview,
    draftsCount: drafts,
    flaggedCount: flagged,
    myQuestionsCount: drafts + rejected + flagged,
  };
}

export function usePendingQuestionsCount() {
  const { user } = useAuthContext();
  const key = user ? (["pending-question-counts", user.id] as const) : null;

  const { data, isLoading } = useSWR(key, () => fetchCounts(user!.id), {
    dedupingInterval: 30_000,
    // The global config trusts the localStorage copy, which may predate other changes.
    revalidateOnMount: true,
    revalidateOnFocus: true,
  });

  return { ...(data ?? EMPTY), loading: !!key && isLoading };
}
