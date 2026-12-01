/**
 * Pre-written WSI questions, stored as parts and assembled per serving.
 *
 * The runtime generator writes one five-option question per request. Pre-writing
 * stores, per slide and kind, several stems, the one correct option, and a pool
 * of distractors -- and a serving is one stem plus four distractors drawn from
 * the pool. A slide seen again reads differently, and every draw is correct by
 * construction because each piece was validated on its own:
 *
 * - every stem passes the full runtime contract against the WHOLE pool, so no
 *   draw can leak the answer or narrate the slide;
 * - every explanation stands alone, so it still makes sense when the options it
 *   might have leaned on are not on screen.
 *
 * Pure and dependency-light on purpose: the generation script, the serving
 * route and the tests all use these same three functions.
 */
import {
  enforceQuestionContract,
  extractJSONFast,
  type QuestionData,
} from "@/app/api/user/wsi-questions/generate/wsi-question-parsing";
import type { WsiQuestionKind } from "./wsi-question-kinds";

export interface WsiQuestionPart {
  text: string;
  explanation: string;
}

export interface WsiQuestionParts {
  title?: string;
  difficulty?: string;
  teaching_point: string;
  references: string[];
  stems: string[];
  correct: WsiQuestionPart;
  distractors: WsiQuestionPart[];
}

/** Options shown per question: the correct one plus this many distractors. */
export const DISTRACTORS_PER_QUESTION = 4;

const asPart = (raw: unknown): WsiQuestionPart => {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return { text: String(o.text ?? "").trim(), explanation: String(o.explanation ?? "").trim() };
};

/** Parse a writer's raw output into parts. Shape only -- see validateQuestionParts. */
export function parseQuestionParts(content: string): WsiQuestionParts {
  const json = extractJSONFast(content);
  if (!json) throw new Error("No JSON found in writer output");

  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(json.replace(/,(\s*[}\]])/g, "$1")) as Record<string, unknown>;
  } catch (e) {
    throw new Error(`JSON parsing failed: ${e instanceof Error ? e.message : "parse error"}`);
  }

  const references =
    typeof raw.question_references === "string"
      ? [raw.question_references]
      : Array.isArray(raw.references)
        ? raw.references.map(String)
        : [];

  return {
    title: typeof raw.title === "string" ? raw.title : undefined,
    difficulty: typeof raw.difficulty === "string" ? raw.difficulty : undefined,
    teaching_point: typeof raw.teaching_point === "string" ? raw.teaching_point.trim() : "",
    references: references.map((r) => r.trim()).filter(Boolean),
    stems: Array.isArray(raw.stems) ? raw.stems.map((s) => String(s).trim()).filter(Boolean) : [],
    correct: asPart(raw.correct),
    distractors: Array.isArray(raw.distractors) ? raw.distractors.map(asPart) : [],
  };
}

/**
 * An explanation that points at another option. Harmless in a fixed question,
 * broken here: "unlike option C" may be shown beside a set with no such option.
 */
const REFERS_TO_ANOTHER_OPTION =
  /\b(?:options?|choices?|answers?)\s+[A-E]\b|\bthe (?:other|remaining) (?:options?|choices?|answers?|distractors?)\b|\b(?:all|none) of the (?:above|other)\b|\bdistractors?\b/i;

export interface PartsContext {
  kind: WsiQuestionKind;
  diagnosis?: string;
  /** What the slide physically is, for the narration check. */
  specimen?: string;
  /** For IHC: the option texts built in code, correct one first. */
  suppliedOptions?: string[] | null;
}

/**
 * Throws on the first defect, so a generation run can retry or move on -- the
 * same convention as enforceQuestionContract, which this wraps.
 */
export function validateQuestionParts(
  parts: WsiQuestionParts,
  ctx: PartsContext
): WsiQuestionParts {
  if (parts.stems.length < 1) throw new Error("No stems");
  const stemKeys = parts.stems.map((s) => s.toLowerCase().replace(/\s+/g, " "));
  if (new Set(stemKeys).size !== stemKeys.length) throw new Error("Duplicate stems");
  const unfinished = parts.stems.find((s) => !/\?\s*$/.test(s));
  if (unfinished) throw new Error(`Stem does not end in a question: "${unfinished.slice(-60)}"`);

  if (!parts.correct.text) throw new Error("No correct option");
  if (parts.distractors.length < DISTRACTORS_PER_QUESTION) {
    throw new Error(
      `Expected at least ${DISTRACTORS_PER_QUESTION} distractors, found ${parts.distractors.length}`
    );
  }
  if (!parts.teaching_point) throw new Error("No teaching point");

  const all = [parts.correct, ...parts.distractors];
  const blank = all.find((o) => !o.text || !o.explanation);
  if (blank) throw new Error(`Option missing text or explanation: "${blank.text.slice(0, 60)}"`);
  const dependent = all.find((o) => REFERS_TO_ANOTHER_OPTION.test(o.explanation));
  if (dependent) {
    throw new Error(
      `Explanation refers to another option: "${dependent.explanation.slice(0, 90)}"`
    );
  }

  // IHC options are arithmetic done in code (buildImmunoOptions). A writer that
  // "improves" one has broken the shared-marker-set design, so hold it to them.
  if (ctx.suppliedOptions?.length) {
    const want = [...ctx.suppliedOptions].sort().join("\n");
    const got = all
      .map((o) => o.text)
      .sort()
      .join("\n");
    if (parts.correct.text !== ctx.suppliedOptions[0] || want !== got) {
      throw new Error("Option texts differ from the supplied immunophenotype options");
    }
  }

  // The runtime contract, against every stem and the WHOLE pool at once: a stem
  // that is clean beside all eight options is clean beside any five of them.
  for (const stem of parts.stems) {
    const asQuestion: QuestionData = {
      stem,
      options: all.map((o, i) => ({
        id: String(i),
        text: o.text,
        explanation: o.explanation,
        is_correct: i === 0,
      })),
    };
    enforceQuestionContract(asQuestion, ctx.diagnosis, ctx.specimen);
  }

  return parts;
}

export interface AssembledWsiQuestion {
  question: {
    title?: string;
    stem: string;
    difficulty?: string;
    teaching_point: string;
    references: string[];
    options: Array<{
      id: string;
      text: string;
      is_correct: boolean;
      explanation: string;
      order_index: number;
    }>;
  };
  /** Which pieces were drawn, so telemetry can tell two servings apart. */
  picks: { stem: number; distractors: number[] };
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** One serving: a stem, the correct option and four distractors, in random order. */
export function assembleQuestion(
  parts: WsiQuestionParts,
  random: () => number = Math.random
): AssembledWsiQuestion {
  const stem = Math.floor(random() * parts.stems.length);
  const drawn = shuffled(
    parts.distractors.map((_, i) => i),
    random
  ).slice(0, DISTRACTORS_PER_QUESTION);

  const options = shuffled(
    [
      { ...parts.correct, is_correct: true },
      ...drawn.map((i) => ({ ...parts.distractors[i], is_correct: false })),
    ],
    random
  ).map((o, index) => ({ ...o, id: String.fromCharCode(65 + index), order_index: index }));

  return {
    question: {
      title: parts.title,
      stem: parts.stems[stem],
      difficulty: parts.difficulty,
      teaching_point: parts.teaching_point,
      references: parts.references,
      options,
    },
    picks: { stem, distractors: [...drawn].sort((a, b) => a - b) },
  };
}
