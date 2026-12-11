/**
 * The WSI question route serves stored, fact-checked questions only.
 *
 * Questions are no longer written on demand. The route either returns the stored
 * set for the slide or says there is none (404) so the client draws another
 * slide; it must never fall back to a model.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

const { findPrewrittenQuestion, recordWsiQuestionEvent, findTypedKey } = vi.hoisted(() => ({
  findPrewrittenQuestion: vi.fn(),
  recordWsiQuestionEvent: vi.fn(),
  findTypedKey: vi.fn(),
}));

vi.mock("@/features/user/wsi-questions/server/wsi-prewritten", () => ({ findPrewrittenQuestion }));
vi.mock("@/features/user/wsi-questions/server/wsi-typed", () => ({ findTypedKey }));
vi.mock("@/app/api/user/wsi-questions/generate/wsi-question-events", () => ({
  recordWsiQuestionEvent,
}));
vi.mock("@/shared/utils/logging", () => ({
  log: { debug: vi.fn(), warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import { POST } from "@/app/api/user/wsi-questions/generate/route";

const SLIDE = { id: "slide-1", diagnosis: "Tubular adenoma", slide_url: "https://example.org/s" };

function postRequest(body: unknown) {
  return new Request("http://localhost/api/user/wsi-questions/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }) as never;
}

beforeEach(() => {
  vi.clearAllMocks();
  recordWsiQuestionEvent.mockResolvedValue("evt-1");
});

describe("POST /api/user/wsi-questions/generate", () => {
  it("returns the stored question with its writer and checker", async () => {
    findPrewrittenQuestion.mockResolvedValue({
      id: "q1",
      question: { stem: "A 62-year-old man…", options: [] },
      picks: { stem: 0, distractors: [1, 2] },
      writerModel: "claude-x",
      checkerModel: "claude-y",
    });
    const res = await POST(postRequest({ wsi: SLIDE, kind: "diagnosis" }));
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.metadata.model).toBe("prewritten:claude-x");
    expect(body.metadata.checker_model).toBe("claude-y");
    expect(body.metadata.event_id).toBe("evt-1");
  });

  it("answers 404 when the slide has no stored question, with no model fallback", async () => {
    findPrewrittenQuestion.mockResolvedValue(null);
    const res = await POST(postRequest({ wsi: SLIDE, kind: "ihc" }));
    expect(res.status).toBe(404);
    expect((await res.json()).success).toBe(false);
  });

  it("requires the question kind", async () => {
    const res = await POST(postRequest({ wsi: SLIDE }));
    expect(res.status).toBe(400);
    expect(findPrewrittenQuestion).not.toHaveBeenCalled();
  });

  describe("typed mode", () => {
    const stored = {
      id: "q1",
      setKey: "set-1",
      question: {
        title: "Lymph node",
        stem: "A 62-year-old man…",
        teaching_point: "Sheets of large cells",
        references: ["WHO"],
        options: [
          { id: "A", text: "Diffuse large B-cell lymphoma", is_correct: true, explanation: "…" },
        ],
      },
      picks: { stem: 1, distractors: [0, 2, 3, 4] },
      writerModel: "claude-x",
      checkerModel: null,
    };

    it("serves the stem only, with no options, explanation or diagnosis", async () => {
      findPrewrittenQuestion.mockResolvedValue(stored);
      findTypedKey.mockResolvedValue({ conceptId: "c", display: "DLBCL", alsoAccept: [] });
      const res = await POST(postRequest({ wsi: SLIDE, kind: "diagnosis", mode: "typed" }));
      const body = await res.json();
      expect(res.status).toBe(200);
      expect(body.question).toEqual({
        title: "Lymph node",
        stem: "A 62-year-old man…",
        teaching_point: "",
        references: [],
        options: [],
      });
      expect(JSON.stringify(body)).not.toMatch(/lymphoma|Tubular/i);
      expect(body.metadata.answer_mode).toBe("typed");
      expect(findTypedKey).toHaveBeenCalledWith("set-1");
      expect(recordWsiQuestionEvent.mock.calls[0][1]).toMatchObject({
        answerMode: "typed",
        prewritten: { id: "q1", stem: 1, distractors: [] },
      });
    });

    it("answers 404 when the set has no reviewed answer key", async () => {
      findPrewrittenQuestion.mockResolvedValue(stored);
      findTypedKey.mockResolvedValue(null);
      const res = await POST(postRequest({ wsi: SLIDE, kind: "diagnosis", mode: "typed" }));
      expect(res.status).toBe(404);
      expect(recordWsiQuestionEvent).not.toHaveBeenCalled();
    });

    it("refuses typed mode for IHC and molecular questions", async () => {
      const res = await POST(postRequest({ wsi: SLIDE, kind: "ihc", mode: "typed" }));
      expect(res.status).toBe(400);
      expect(findPrewrittenQuestion).not.toHaveBeenCalled();
    });

    it("does not look up a key in multiple-choice mode", async () => {
      findPrewrittenQuestion.mockResolvedValue(stored);
      await POST(postRequest({ wsi: SLIDE, kind: "diagnosis" }));
      expect(findTypedKey).not.toHaveBeenCalled();
    });
  });
});
