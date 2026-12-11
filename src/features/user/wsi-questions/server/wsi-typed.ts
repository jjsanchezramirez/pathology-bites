/**
 * Serving and grading side of the typed-answer slide quiz.
 *
 * A typed question is a pre-written diagnosis set served without its options.
 * The answer is graded here, on the server, against the set's key
 * (wsi_typed_answers) and the KB lexicon snapshot (wsi_typed_lexicon), so the
 * client never holds the answer before it has committed to one.
 *
 * Service role only: both tables have RLS on and no policy.
 */
import { createClient as createServiceClient, type SupabaseClient } from "@supabase/supabase-js";

import { log } from "@/shared/utils/logging";
import {
  buildTypedLexiconIndex,
  gradeTypedAnswer,
  suggestTypedAnswers,
  type TypedAnswerKey,
  type TypedGrade,
  type TypedLexicon,
  type TypedLexiconIndex,
  type TypedSuggestion,
} from "../utils/wsi-typed-answer";
import type { WsiQuestionParts } from "../utils/wsi-question-parts";

/** Longest answer stored; the events column enforces the same cap. */
export const TYPED_TEXT_MAX = 200;

function serviceClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createServiceClient(url, key, { auth: { persistSession: false } });
}

// --- lexicon -------------------------------------------------------------------

/** Re-read the row this often, so a reload of the lexicon reaches warm instances. */
const LEXICON_TTL_MS = 30 * 60 * 1000;
let cached: { at: number; lexicon: TypedLexicon; index: TypedLexiconIndex } | null = null;
let loading: Promise<{ lexicon: TypedLexicon; index: TypedLexiconIndex } | null> | null = null;

/** The lexicon and its index, read once per instance (about 1 MB of JSON, ~80 ms to index). */
export async function loadTypedLexicon(): Promise<{
  lexicon: TypedLexicon;
  index: TypedLexiconIndex;
} | null> {
  if (cached && Date.now() - cached.at < LEXICON_TTL_MS) return cached;
  if (loading) return loading;
  loading = (async () => {
    try {
      const db = serviceClient();
      if (!db) return null;
      const { data, error } = await db
        .from("wsi_typed_lexicon")
        .select("payload")
        .eq("id", 1)
        .maybeSingle();
      if (error || !data) {
        if (error) log.warn("[WSI typed] lexicon read failed:", error.message);
        return cached;
      }
      const lexicon = data.payload as TypedLexicon;
      cached = { at: Date.now(), lexicon, index: buildTypedLexiconIndex(lexicon) };
      return cached;
    } finally {
      loading = null;
    }
  })();
  return loading;
}

/** Test hook: forget the cached lexicon. */
export function resetTypedLexiconCache(): void {
  cached = null;
  loading = null;
}

// --- keys ----------------------------------------------------------------------

/** The key for a set, only when it is active and reviewed as ready. */
export async function findTypedKey(setKey: string): Promise<TypedAnswerKey | null> {
  const db = serviceClient();
  if (!db) return null;
  try {
    const { data } = await db
      .from("wsi_typed_answers")
      .select("concept_id, display, also_accept")
      .eq("set_key", setKey)
      .eq("active", true)
      .eq("status", "ready")
      .maybeSingle();
    if (!data) return null;
    return {
      conceptId: data.concept_id as string,
      display: data.display as string,
      alsoAccept: (data.also_accept as string[] | null) ?? [],
    };
  } catch (error) {
    log.warn("[WSI typed] key lookup failed:", error);
    return null;
  }
}

/** Set keys that can be served typed, for the coverage route. */
export async function listTypedSetKeys(): Promise<Set<string>> {
  const db = serviceClient();
  const out = new Set<string>();
  if (!db) return out;
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db
      .from("wsi_typed_answers")
      .select("set_key")
      .eq("active", true)
      .eq("status", "ready")
      .order("set_key")
      .range(from, from + 999);
    // A missing table (migration not applied yet) means no typed slides, not an outage.
    if (error) {
      log.warn("[WSI typed] key list failed:", error.message);
      return out;
    }
    for (const r of data ?? []) out.add(r.set_key as string);
    if (!data || data.length < 1000) return out;
  }
}

// --- grading -------------------------------------------------------------------

export type TypedAnswerResult =
  | { status: "not_found" }
  | { status: "unavailable" }
  | { status: "suggest"; suggestions: TypedSuggestion[] }
  | {
      status: "graded";
      recorded: boolean;
      grade: TypedGrade;
      answer: {
        display: string;
        /** Other names that would have counted, preferred first. */
        accepted: string[];
        explanation: string;
        teachingPoint: string;
        references: string[];
      };
    };

/**
 * Grade a typed answer for one served question and record it.
 *
 * An unrecognized answer with near names comes back as suggestions and is NOT
 * recorded, unless `confirmed` says the learner chose to keep what they typed.
 * Everything else is recorded once: the update's WHERE clause carries the
 * write-once guard (answered_at IS NULL), so a second submission records
 * nothing but still gets the reveal.
 */
export async function gradeTypedEvent(input: {
  eventId: string;
  userId: string;
  typedText: string;
  confirmed: boolean;
}): Promise<TypedAnswerResult> {
  const db = serviceClient();
  if (!db) return { status: "unavailable" };

  const { data: event, error: eventError } = await db
    .from("wsi_question_events")
    .select("id, prewritten_id, answer_mode")
    .eq("id", input.eventId)
    .eq("user_id", input.userId)
    .maybeSingle();
  if (eventError) throw new Error(eventError.message);
  if (!event || event.answer_mode !== "typed" || !event.prewritten_id) {
    return { status: "not_found" };
  }

  const { data: set } = await db
    .from("wsi_prewritten_questions")
    .select("set_key, parts")
    .eq("id", event.prewritten_id as string)
    .maybeSingle();
  if (!set) return { status: "not_found" };

  // The key is read whatever its current status: a set pulled from typed serving
  // after this question went out is still graded against the key it was served with.
  const { data: keyRow } = await db
    .from("wsi_typed_answers")
    .select("concept_id, display, also_accept")
    .eq("set_key", set.set_key as string)
    .maybeSingle();
  const lexicon = await loadTypedLexicon();
  if (!keyRow || !lexicon) return { status: "unavailable" };

  const key: TypedAnswerKey = {
    conceptId: keyRow.concept_id as string,
    display: keyRow.display as string,
    alsoAccept: (keyRow.also_accept as string[] | null) ?? [],
  };
  const typed = input.typedText.slice(0, TYPED_TEXT_MAX);
  const grade = gradeTypedAnswer(lexicon.index, key, typed);

  if (grade.verdict === "unrecognized" && !input.confirmed) {
    const suggestions = suggestTypedAnswers(lexicon.index, typed);
    if (suggestions.length > 0) return { status: "suggest", suggestions };
  }

  const now = new Date().toISOString();
  const { data: updated, error: updateError } = await db
    .from("wsi_question_events")
    .update({
      delivered_at: now,
      answered_at: now,
      was_correct: grade.verdict === "correct",
      typed_text: typed.trim() || null,
      match_method: grade.method,
      matched_concept_id: grade.matchedConceptId,
    })
    .eq("id", input.eventId)
    .eq("user_id", input.userId)
    .is("answered_at", null)
    .select("id");
  if (updateError) throw new Error(updateError.message);

  const parts = set.parts as WsiQuestionParts;
  const concept = lexicon.index.concepts.get(key.conceptId);
  const accepted = [
    ...new Set([concept?.name, ...(concept?.names ?? []), ...key.alsoAccept].filter(Boolean)),
  ].filter((n) => n !== key.display) as string[];

  return {
    status: "graded",
    recorded: (updated ?? []).length > 0,
    grade,
    answer: {
      display: key.display,
      accepted,
      explanation: parts.correct?.explanation ?? "",
      teachingPoint: parts.teaching_point ?? "",
      references: parts.references ?? [],
    },
  };
}
