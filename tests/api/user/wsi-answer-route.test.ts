/**
 * The answer route: a typed answer is graded on the server, and a client-reported
 * outcome can never land on a typed question.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

const { gradeTypedEvent, calls } = vi.hoisted(() => ({
  gradeTypedEvent: vi.fn(),
  calls: [] as [string, ...unknown[]][],
}));

vi.mock("@/features/user/wsi-questions/server/wsi-typed", () => ({
  gradeTypedEvent,
  TYPED_TEXT_MAX: 200,
}));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => {
    const builder: Record<string, unknown> = {};
    for (const m of ["from", "update", "eq", "is"]) {
      builder[m] = (...args: unknown[]) => (calls.push([m, ...args]), builder);
    }
    builder.select = async () => ({ data: [{ id: "x" }], error: null });
    return builder;
  },
}));
vi.mock("@/shared/utils/logging", () => ({
  log: { debug: vi.fn(), warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import { POST } from "@/app/api/user/wsi-questions/answer/route";

const EVENT = "22222222-2222-2222-2222-222222222222";
const post = (body: unknown) =>
  new Request("http://localhost/api/user/wsi-questions/answer", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-user-id": "u1" },
    body: JSON.stringify(body),
  }) as never;

beforeEach(() => {
  vi.clearAllMocks();
  calls.length = 0;
  process.env.NEXT_PUBLIC_SUPABASE_URL = "http://db";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "key";
});

describe("POST /api/user/wsi-questions/answer, typed", () => {
  it("returns the server's verdict and answer", async () => {
    gradeTypedEvent.mockResolvedValue({
      status: "graded",
      recorded: true,
      grade: { verdict: "too_general", method: "ancestor", matchedName: "Lymphoma" },
      answer: {
        display: "DLBCL",
        accepted: [],
        explanation: "",
        teachingPoint: "",
        references: [],
      },
    });
    const res = await POST(post({ event_id: EVENT, typed_text: "lymphoma" }));
    const body = await res.json();
    expect(gradeTypedEvent).toHaveBeenCalledWith({
      eventId: EVENT,
      userId: "u1",
      typedText: "lymphoma",
      confirmed: false,
    });
    expect(body).toMatchObject({
      status: "graded",
      verdict: "too_general",
      was_correct: false,
      matched_name: "Lymphoma",
      answer: { display: "DLBCL" },
    });
  });

  it("passes suggestions through without recording", async () => {
    gradeTypedEvent.mockResolvedValue({
      status: "suggest",
      suggestions: [{ conceptId: "s", name: "Seminoma", preferred: null }],
    });
    const body = await (await POST(post({ event_id: EVENT, typed_text: "seminomma" }))).json();
    expect(body).toEqual({
      success: true,
      status: "suggest",
      suggestions: [{ conceptId: "s", name: "Seminoma", preferred: null }],
    });
  });

  it("maps a missing event to 404 and a missing lexicon to 503", async () => {
    gradeTypedEvent.mockResolvedValue({ status: "not_found" });
    expect((await POST(post({ event_id: EVENT, typed_text: "x" }))).status).toBe(404);
    gradeTypedEvent.mockResolvedValue({ status: "unavailable" });
    expect((await POST(post({ event_id: EVENT, typed_text: "x" }))).status).toBe(503);
  });

  it("refuses a typed answer mixed with a client-reported outcome", async () => {
    const res = await POST(post({ event_id: EVENT, typed_text: "x", was_correct: true }));
    expect(res.status).toBe(400);
    expect(gradeTypedEvent).not.toHaveBeenCalled();
  });
});

describe("POST /api/user/wsi-questions/answer, multiple choice", () => {
  it("only lets a reported outcome land on a multiple-choice event", async () => {
    await POST(post({ event_id: EVENT, was_correct: true }));
    expect(calls).toContainEqual(["eq", "answer_mode", "choice"]);
    expect(calls).toContainEqual(["is", "answered_at", null]);
  });

  it("still stamps delivery on any event", async () => {
    await POST(post({ event_id: EVENT, delivered: true }));
    expect(calls).not.toContainEqual(["eq", "answer_mode", "choice"]);
  });
});
