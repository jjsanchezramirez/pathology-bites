/**
 * The WSI question route serves stored, fact-checked questions only.
 *
 * Questions are no longer written on demand. The route either returns the stored
 * set for the slide or says there is none (404) so the client draws another
 * slide; it must never fall back to a model.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

const { findPrewrittenQuestion, recordWsiQuestionEvent } = vi.hoisted(() => ({
  findPrewrittenQuestion: vi.fn(),
  recordWsiQuestionEvent: vi.fn(),
}));

vi.mock("@/features/user/wsi-questions/server/wsi-prewritten", () => ({ findPrewrittenQuestion }));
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
});
