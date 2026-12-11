/**
 * The typed-answer box: autocomplete, did-you-mean, show answer, the verdict
 * copy, and the end-of-round score. The server's grading is pinned elsewhere;
 * here it is a fetch stub returning each shape the answer route can return.
 */
import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

vi.mock("@/shared/components/common/fake-selection-highlight", () => ({
  FakeSelectionHighlight: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import {
  WSITypedAnswer,
  resetTypedLexiconIndex,
  type TypedAnswerResult,
} from "@/features/user/wsi-questions/components/wsi-typed-answer";

const LEXICON = [
  { id: "c1", name: "Meningioma", aliases: [] },
  { id: "c2", name: "Medulloblastoma", aliases: [] },
  { id: "c3", name: "Follicular lymphoma", aliases: ["FL"] },
];

const ANSWER = {
  display: "Meningioma",
  accepted: ["Meningioma", "Meningothelial meningioma"],
  explanation: "Whorls and psammoma bodies.",
  teachingPoint: "Most are WHO grade 1.",
  references: [],
};

let answerReplies: Array<Record<string, unknown>>;
const answerBodies: Array<Record<string, unknown>> = [];

beforeEach(() => {
  resetTypedLexiconIndex();
  answerBodies.length = 0;
  answerReplies = [];
  vi.stubGlobal("fetch", (url: string, init?: { body?: string }) => {
    if (String(url).includes("typed-lexicon")) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => ({ success: true, version: "v1", items: LEXICON }),
      });
    }
    answerBodies.push(JSON.parse(init?.body ?? "{}"));
    const reply = answerReplies.shift() ?? { success: false };
    return Promise.resolve({ ok: reply.success !== false, status: 200, json: async () => reply });
  });
});

function renderBox(over: Partial<React.ComponentProps<typeof WSITypedAnswer>> = {}) {
  const props = {
    eventId: "11111111-1111-4111-8111-111111111111",
    onGraded: vi.fn(),
    onNext: vi.fn(),
    onNewRound: vi.fn(),
    round: { position: 3, size: 10, correct: 1 },
    isGenerating: false,
    allSlides: [],
    onViewSlide: vi.fn(),
    ...over,
  };
  render(<WSITypedAnswer {...props} />);
  return props;
}

const input = () => screen.getByRole("combobox") as HTMLInputElement;

describe("WSITypedAnswer", () => {
  it("offers autocomplete from the entity list after four characters", async () => {
    renderBox();
    fireEvent.change(input(), { target: { value: "men" } });
    expect(screen.queryByRole("listbox")).toBeNull();

    fireEvent.change(input(), { target: { value: "meni" } });
    const row = await screen.findByRole("button", { name: "Meningioma" });
    fireEvent.click(row);
    expect(input().value).toBe("Meningioma");
  });

  it("grades a typed answer and shows the key", async () => {
    answerReplies.push({
      success: true,
      status: "graded",
      verdict: "correct",
      was_correct: true,
      matched_name: "Meningioma",
      answer: ANSWER,
    });
    const props = renderBox();
    fireEvent.change(input(), { target: { value: "meningioma" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Correct")).toBeTruthy();
    expect(answerBodies[0]).toEqual({
      event_id: props.eventId,
      typed_text: "meningioma",
      confirmed: false,
    });
    expect(screen.getByText("Also accepted: Meningothelial meningioma")).toBeTruthy();
    expect(screen.getByText("Whorls and psammoma bodies.")).toBeTruthy();
    const graded = (props.onGraded as ReturnType<typeof vi.fn>).mock
      .calls[0][0] as TypedAnswerResult;
    expect(graded.wasCorrect).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: /Next slide/ }));
    expect(props.onNext).toHaveBeenCalled();
  });

  it("asks 'did you mean' and grades the picked name as confirmed", async () => {
    answerReplies.push(
      {
        success: true,
        status: "suggest",
        suggestions: [{ conceptId: "c1", name: "Meningioma", preferred: null }],
      },
      {
        success: true,
        status: "graded",
        verdict: "correct",
        was_correct: true,
        matched_name: "Meningioma",
        answer: ANSWER,
      }
    );
    renderBox();
    fireEvent.change(input(), { target: { value: "menigioma" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Did you mean…")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Meningioma" }));
    expect(await screen.findByText("Correct")).toBeTruthy();
    expect(answerBodies[1]).toMatchObject({ typed_text: "Meningioma", confirmed: true });
  });

  it("'Keep what I wrote' grades the text as typed", async () => {
    answerReplies.push(
      {
        success: true,
        status: "suggest",
        suggestions: [{ conceptId: "c1", name: "Meningioma", preferred: null }],
      },
      {
        success: true,
        status: "graded",
        verdict: "unrecognized",
        was_correct: false,
        matched_name: null,
        answer: ANSWER,
      }
    );
    renderBox();
    fireEvent.change(input(), { target: { value: "menigioma" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    fireEvent.click(await screen.findByRole("button", { name: "Keep what I wrote" }));

    expect(await screen.findByText("We didn't recognize that diagnosis")).toBeTruthy();
    expect(answerBodies[1]).toMatchObject({ typed_text: "menigioma", confirmed: true });
  });

  it("names a different entity when the answer is wrong", async () => {
    answerReplies.push({
      success: true,
      status: "graded",
      verdict: "wrong",
      was_correct: false,
      matched_name: "Medulloblastoma",
      answer: ANSWER,
    });
    renderBox();
    fireEvent.change(input(), { target: { value: "medullo" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Not quite")).toBeTruthy();
    expect(screen.getByText(/which is Medulloblastoma, a different entity\./)).toBeTruthy();
  });

  it("Show answer grades an empty answer", async () => {
    answerReplies.push({
      success: true,
      status: "graded",
      verdict: "empty",
      was_correct: false,
      matched_name: null,
      answer: ANSWER,
    });
    renderBox();
    fireEvent.click(screen.getByRole("button", { name: /Show answer/ }));

    expect(await screen.findByText("Here's the answer")).toBeTruthy();
    expect(answerBodies[0]).toMatchObject({ typed_text: "", confirmed: true });
  });

  it("ends the round with the score", async () => {
    answerReplies.push({
      success: true,
      status: "graded",
      verdict: "correct",
      was_correct: true,
      matched_name: "Meningioma",
      answer: ANSWER,
    });
    const props = renderBox({ round: { position: 10, size: 10, correct: 7 } });
    fireEvent.change(input(), { target: { value: "meningioma" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Round complete")).toBeTruthy();
    expect(screen.getByText("7 of 10")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Start a new round/ }));
    expect(props.onNewRound).toHaveBeenCalled();
  });

  it("says so when the question has no event to grade against", async () => {
    renderBox({ eventId: null });
    fireEvent.change(input(), { target: { value: "meningioma" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(screen.getByText(/can't be checked right now/)).toBeTruthy());
    expect(answerBodies).toHaveLength(0);
  });
});
