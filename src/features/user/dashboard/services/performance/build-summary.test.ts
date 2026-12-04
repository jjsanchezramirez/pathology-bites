import { describe, expect, it } from "vitest";

import { calculateScoreSummary, isInRankingPool, resolvePercentile } from "./build-summary";
import type { FlattenedAttempt } from "./types";

function attempt(is_correct: boolean): FlattenedAttempt {
  return {
    question_id: "q",
    is_correct,
    time_spent: 10,
    attempted_at: "2026-12-01T00:00:00Z",
    session_id: "s",
    session_created_at: "2026-12-01T00:00:00Z",
    session_completed_at: "2026-12-01T00:10:00Z",
    session_score: 50,
    session_status: "completed",
  } as FlattenedAttempt;
}

describe("calculateScoreSummary", () => {
  it("counts quiz attempts only when there are no WSI answers", () => {
    const r = calculateScoreSummary([attempt(true), attempt(false)]);
    expect(r).toEqual({ totalAttempts: 2, correctAttempts: 1, overallScore: 50 });
  });

  it("adds WSI answers one question = one vote", () => {
    const r = calculateScoreSummary([attempt(true), attempt(false)], { answered: 8, correct: 8 });
    expect(r).toEqual({ totalAttempts: 10, correctAttempts: 9, overallScore: 90 });
  });

  it("scores a WSI-only user", () => {
    const r = calculateScoreSummary([], { answered: 4, correct: 1 });
    expect(r).toEqual({ totalAttempts: 4, correctAttempts: 1, overallScore: 25 });
  });

  it("returns 0 with nothing answered", () => {
    expect(calculateScoreSummary([], { answered: 0, correct: 0 }).overallScore).toBe(0);
  });
});

describe("resolvePercentile", () => {
  it("keeps a legitimate 0th percentile", () => {
    expect(resolvePercentile([{ percentile: 0, rank: 108, total_users: 108 }])).toEqual({
      userPercentile: 0,
      peerRank: 108,
      totalUsers: 108,
    });
  });
});

describe("isInRankingPool (mirrors get_user_percentile's eligible_users)", () => {
  it("ranks after 3 completed quizzes or 30 WSI answers", () => {
    expect(isInRankingPool(2, 29)).toBe(false);
    expect(isInRankingPool(3, 0)).toBe(true);
    expect(isInRankingPool(0, 30)).toBe(true);
  });
});
