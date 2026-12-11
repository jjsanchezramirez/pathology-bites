/**
 * Typed-answer mode in the WSI question generator hook.
 *
 * Pins what the server relies on: a typed request asks only for diagnosis, says
 * mode "typed", draws only from slides the coverage route lists as typed, and is
 * never served a prefetched multiple-choice question.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";

vi.mock("@/shared/utils/logging", () => ({
  log: { debug: vi.fn(), warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

const SLIDES = [
  {
    id: "s1",
    category: "Hematopathology",
    diagnosis: "Follicular lymphoma",
    slide_url: "u1",
    tileSourceUrl: "https://example.org/s1.dzi",
  },
  {
    id: "s2",
    category: "Hematopathology",
    diagnosis: "Mantle cell lymphoma",
    slide_url: "u2",
    tileSourceUrl: "https://example.org/s2.dzi",
  },
];

vi.mock("@/shared/hooks/use-client-wsi-data", () => ({
  useClientWSIData: () => ({ wsiData: SLIDES, isLoading: false, error: null }),
  loadClientWSIData: async () => SLIDES,
}));
vi.mock("@/features/user/wsi-questions/utils/wsi-history-tracker", () => ({
  getWSIHistoryTracker: () => ({
    getRecentIds: () => [] as string[],
    addToHistory: vi.fn(),
    clearAll: vi.fn(),
    clearCategory: vi.fn(),
    getStats: () => ({}),
  }),
}));

import { useWSIQuestionGenerator } from "@/shared/hooks/use-wsi-question-generator";

const generateCalls: Array<Record<string, unknown>> = [];

beforeEach(() => {
  generateCalls.length = 0;
  vi.stubGlobal("fetch", (url: string, init?: { body?: string }) => {
    const u = String(url);
    if (u.includes("/wsi-questions/coverage")) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          coverage: { s1: ["diagnosis"], s2: ["diagnosis", "ihc"] },
          // Only s2 has a reviewed answer key.
          typed: ["s2"],
        }),
      });
    }
    if (u.includes("/wsi-questions/generate")) {
      const body = JSON.parse(init?.body ?? "{}");
      generateCalls.push(body);
      const typed = body.mode === "typed";
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          question: {
            stem: "What is the diagnosis?",
            options: typed ? [] : [{ id: "a", text: "X", is_correct: true, explanation: "" }],
            teaching_point: "",
            references: [],
          },
          metadata: { model: "prewritten:test", event_id: "e1", answer_mode: body.mode },
        }),
      });
    }
    // delivered pings
    return Promise.resolve({ ok: true, status: 200, json: async () => ({ success: true }) });
  });
});

describe("WSI typed-answer mode", () => {
  it("asks for a typed diagnosis question on a slide with an answer key", async () => {
    const { result } = renderHook(() => useWSIQuestionGenerator());
    let q: Awaited<ReturnType<typeof result.current.generateQuestion>> | undefined;
    await act(async () => {
      q = await result.current.generateQuestion(undefined, ["ihc"], "typed");
    });

    expect(generateCalls[0]).toMatchObject({ kind: "diagnosis", mode: "typed" });
    expect((generateCalls[0].wsi as { id: string }).id).toBe("s2");
    expect(q?.metadata.answer_mode).toBe("typed");
    expect(q?.question.options).toEqual([]);
  });

  it("does not send a mode for multiple choice", async () => {
    const { result } = renderHook(() => useWSIQuestionGenerator());
    await act(async () => {
      await result.current.generateQuestion(undefined, ["diagnosis"]);
    });
    expect("mode" in generateCalls[0]).toBe(false);
  });

  it("never serves a multiple-choice prefetch to a typed request", async () => {
    const { result } = renderHook(() => useWSIQuestionGenerator());
    await act(async () => {
      await result.current.generateQuestion(undefined, ["diagnosis"], "choice");
    });
    // The choice prefetch is in flight; a typed request must generate its own.
    await waitFor(() => expect(generateCalls.length).toBe(2));
    await act(async () => {
      await result.current.generateQuestion(undefined, ["diagnosis"], "typed");
    });
    expect(generateCalls[2]).toMatchObject({ mode: "typed" });
  });
});
