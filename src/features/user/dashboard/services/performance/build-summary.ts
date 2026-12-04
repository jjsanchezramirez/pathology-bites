// Pure calculators for the summary block: attempt flattening, overall/average
// scores, and percentile-RPC result mapping.

import type { FlattenedAttempt, SessionWithAttempts } from "./types";

export interface ScoreSummary {
  totalAttempts: number;
  correctAttempts: number;
  overallScore: number;
}

/** Lifetime whole-slide (WSI) question answers, from wsi_question_events. */
export interface WsiAnswerCounts {
  answered: number;
  correct: number;
}

/**
 * Who get_user_percentile ranks. MUST match the eligible_users CTE in
 * docs/database/migrations/20261203120000_percentile_include_wsi.sql — the
 * dashboard uses this to decide whether to show the percentile/rank or the
 * "unlock" prompt (the RPC's placeholder row is indistinguishable from a real 50).
 */
export const RANKING_MIN_COMPLETED_QUIZZES = 3;
export const RANKING_MIN_WSI_ANSWERS = 30;

export function isInRankingPool(completedQuizzes: number, wsiAnswered: number): boolean {
  return (
    completedQuizzes >= RANKING_MIN_COMPLETED_QUIZZES || wsiAnswered >= RANKING_MIN_WSI_ANSWERS
  );
}

/** Row shape returned by the get_user_percentile RPC. */
export interface PercentileRow {
  percentile: number | null;
  rank: number | null;
  total_users: number | string | null;
}

export interface PercentileSummary {
  userPercentile: number;
  peerRank: number;
  totalUsers: number;
}

/** Flatten the windowed sessions' attempts, tagging each with session context. */
export function flattenSessionAttempts(sessions: SessionWithAttempts[]): FlattenedAttempt[] {
  return sessions.flatMap((s) =>
    (s.quiz_attempts || []).map((a) => ({
      ...a,
      session_id: s.id,
      session_created_at: s.created_at,
      session_completed_at: s.completed_at,
      session_score: s.score,
      session_status: s.status,
    }))
  );
}

/**
 * Overall accuracy: quiz attempts from the windowed sessions plus every WSI
 * answer the user has given, one question = one vote. WSI answers are a
 * lifetime count (two cheap COUNTs), so they are not cut by the 100-session
 * window that caps the quiz side.
 */
export function calculateScoreSummary(
  allAttempts: FlattenedAttempt[],
  wsi: WsiAnswerCounts = { answered: 0, correct: 0 }
): ScoreSummary {
  const totalAttempts = allAttempts.length + wsi.answered;
  const correctAttempts = allAttempts.filter((a) => a.is_correct).length + wsi.correct;
  const overallScore = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

  return { totalAttempts, correctAttempts, overallScore };
}

/**
 * Map the get_user_percentile RPC result onto the response fields.
 *
 * IMPORTANT: use ?? (nullish coalescing), NOT ||. The SQL function can legitimately
 * return percentile=0 (bottom of the pool — PERCENT_RANK starts at 0) or rank=1 with
 * total_users=1 (you're the only user in the pool). Both cases used to silently get
 * overwritten by the || defaults, baking nonsense values into the cache forever.
 */
export function resolvePercentile(percentileData: PercentileRow[] | null): PercentileSummary {
  const userPercentile = percentileData?.[0]?.percentile ?? 50;
  const peerRank = percentileData?.[0]?.rank ?? 50;
  const totalUsers = Number(percentileData?.[0]?.total_users ?? 100);

  return { userPercentile, peerRank, totalUsers };
}
