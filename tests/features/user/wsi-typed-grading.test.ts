/**
 * Server-side grading of typed answers: the answer is looked up from the event
 * the learner was served, graded against the set's key, and recorded once.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

type Row = Record<string, unknown>;
const { tables, updates } = vi.hoisted(() => ({
  tables: {} as Record<string, Row[]>,
  updates: [] as { table: string; patch: Row; filters: [string, string, unknown][] }[],
}));

/** A small stand-in for the PostgREST builder, enough for these reads and one update. */
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    from(table: string) {
      const filters: [string, string, unknown][] = [];
      let patch: Row | null = null;
      const match = () =>
        (tables[table] ?? []).filter((r) =>
          filters.every(([op, col, v]) => (op === "is" ? r[col] == v : r[col] === v))
        );
      const builder = {
        select: () => builder,
        order: () => builder,
        range: async () => ({ data: match(), error: null }),
        eq: (col: string, v: unknown) => (filters.push(["eq", col, v]), builder),
        is: (col: string, v: unknown) => (filters.push(["is", col, v]), builder),
        update: (p: Row) => ((patch = p), builder),
        maybeSingle: async () => ({ data: match()[0] ?? null, error: null }),
        then: (resolve: (v: unknown) => void) => {
          const rows = match();
          if (patch) {
            updates.push({ table, patch, filters: [...filters] });
            rows.forEach((r) => Object.assign(r, patch));
          }
          resolve({ data: rows.map((r) => ({ id: r.id })), error: null });
        },
      };
      return builder;
    },
  }),
}));
vi.mock("@/shared/utils/logging", () => ({
  log: { debug: vi.fn(), warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import {
  gradeTypedEvent,
  resetTypedLexiconCache,
} from "@/features/user/wsi-questions/server/wsi-typed";

const USER = "11111111-1111-1111-1111-111111111111";
const EVENT = "22222222-2222-2222-2222-222222222222";

beforeEach(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "http://db";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "key";
  resetTypedLexiconCache();
  updates.length = 0;
  tables.wsi_question_events = [
    { id: EVENT, user_id: USER, prewritten_id: "q1", answer_mode: "typed", answered_at: null },
  ];
  tables.wsi_prewritten_questions = [
    {
      id: "q1",
      set_key: "set-1",
      parts: {
        teaching_point: "Sheets of large B cells.",
        references: ["WHO"],
        stems: ["…"],
        correct: { text: "DLBCL", explanation: "Large cells in sheets." },
        distractors: [],
      },
    },
  ];
  tables.wsi_typed_answers = [
    {
      set_key: "set-1",
      concept_id: "dlbcl",
      display: "Diffuse large B-cell lymphoma",
      also_accept: [],
    },
  ];
  tables.wsi_typed_lexicon = [
    {
      id: 1,
      payload: {
        version: "t",
        concepts: [
          { id: "lym", name: "Lymphoma", slug: "lymphoma", names: [], parents: [] },
          {
            id: "dlbcl",
            name: "Diffuse large B-cell lymphoma",
            slug: "dlbcl",
            names: ["DLBCL"],
            parents: ["lym"],
          },
          { id: "fl", name: "Follicular lymphoma", slug: "fl", names: [], parents: ["lym"] },
          { id: "semi", name: "Seminoma", slug: "seminoma", names: [], parents: [] },
        ],
      },
    },
  ];
});

const grade = (typedText: string, confirmed = false) =>
  gradeTypedEvent({ eventId: EVENT, userId: USER, typedText, confirmed });

describe("gradeTypedEvent", () => {
  it("grades, records once and reveals the answer", async () => {
    const result = await grade("dlbcl");
    expect(result).toMatchObject({
      status: "graded",
      recorded: true,
      grade: { verdict: "correct", method: "synonym" },
      answer: {
        display: "Diffuse large B-cell lymphoma",
        accepted: ["DLBCL"],
        explanation: "Large cells in sheets.",
        teachingPoint: "Sheets of large B cells.",
      },
    });
    expect(updates[0].patch).toMatchObject({
      was_correct: true,
      typed_text: "dlbcl",
      match_method: "synonym",
      matched_concept_id: "dlbcl",
    });
    expect(updates[0].filters).toContainEqual(["is", "answered_at", null]);

    const again = await grade("follicular lymphoma");
    expect(again).toMatchObject({ status: "graded", recorded: false });
  });

  it("records a broader name as not correct", async () => {
    const result = await grade("lymphoma");
    expect(result).toMatchObject({ grade: { verdict: "too_general" } });
    expect(updates[0].patch.was_correct).toBe(false);
  });

  it("offers suggestions for a typo without recording, then records once confirmed", async () => {
    const first = await grade("seminomma");
    expect(first).toMatchObject({
      status: "suggest",
      suggestions: [{ conceptId: "semi", name: "Seminoma" }],
    });
    expect(updates).toHaveLength(0);

    const kept = await grade("seminomma", true);
    expect(kept).toMatchObject({ status: "graded", grade: { verdict: "unrecognized" } });
    expect(updates[0].patch.was_correct).toBe(false);
  });

  it("records an empty answer (show answer) as wrong", async () => {
    const result = await grade("");
    expect(result).toMatchObject({ grade: { verdict: "empty" } });
    expect(updates[0].patch).toMatchObject({ was_correct: false, typed_text: null });
  });

  it("will not grade another learner's event or a multiple-choice event", async () => {
    expect(
      await gradeTypedEvent({
        eventId: EVENT,
        userId: "33333333-3333-3333-3333-333333333333",
        typedText: "dlbcl",
        confirmed: false,
      })
    ).toEqual({ status: "not_found" });
    tables.wsi_question_events[0].answer_mode = "choice";
    expect(await grade("dlbcl")).toEqual({ status: "not_found" });
    expect(updates).toHaveLength(0);
  });

  it("is unavailable until the lexicon is loaded", async () => {
    tables.wsi_typed_lexicon = [];
    expect(await grade("dlbcl")).toEqual({ status: "unavailable" });
  });
});
