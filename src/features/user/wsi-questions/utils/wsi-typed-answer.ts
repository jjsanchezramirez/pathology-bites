/**
 * Typed answers for slide questions: the learner types the diagnosis instead of
 * picking it, and the answer is graded against the knowledge base.
 *
 * Pure and dependency-light, like wsi-question-parts.ts: the loader script, the
 * answer route, the autocomplete and the tests all use these same functions.
 *
 * Grading, in order (see gradeTypedAnswer):
 *
 * 1. A name the answer key accepts outright (`alsoAccept`, e.g. "ALK-negative
 *    anaplastic large cell lymphoma" on a key that grades "anaplastic large cell
 *    lymphoma") is correct.
 * 2. Any knowledge-base name of the key's concept is correct.
 * 3. A name of a MORE specific concept (an is_a descendant of the key) is
 *    correct: keys are deliberately broad, so naming the subtype is not wrong.
 * 4. A name of a BROADER concept (an ancestor) is "too general": right family,
 *    not counted as correct.
 * 5. A name of any other concept is wrong, and the learner is told what they
 *    named, since "follicular adenoma" for "follicular lymphoma" is a different
 *    answer, not a spelling slip.
 * 6. Anything else is unrecognized. Misspellings are never accepted silently:
 *    suggestTypedAnswers offers near names from the WHOLE lexicon (never only the
 *    correct answer, which would give it away) and the learner confirms one.
 */
import { normalizeTerm } from "@/shared/utils/domain/normalize-term";
import { normalizeMedicalSpelling } from "@/shared/utils/text/medical-spelling";

/** One knowledge-base concept as the lexicon carries it. */
export interface TypedLexiconConcept {
  id: string;
  /** Preferred name. */
  name: string;
  slug: string;
  /** Other names that count: common, acceptable and abbreviation names. */
  names: string[];
  /** is_a parents, by concept id. */
  parents: string[];
}

export interface TypedLexicon {
  version: string;
  concepts: TypedLexiconConcept[];
}

/** What a slide's question set is graded against (one row of wsi_typed_answers). */
export interface TypedAnswerKey {
  conceptId: string;
  display: string;
  /** Extra names that count, beyond the concept's own (usually the slide's exact label). */
  alsoAccept: string[];
}

export type TypedVerdict = "correct" | "too_general" | "wrong" | "unrecognized" | "empty";

export type TypedMatchMethod =
  | "also_accept"
  | "exact"
  | "synonym"
  | "descendant"
  | "ancestor"
  | "other_entity"
  | "none";

export interface TypedGrade {
  verdict: TypedVerdict;
  method: TypedMatchMethod;
  /** The concept the typed text named, when it named one. */
  matchedConceptId: string | null;
  /** That concept's preferred name. */
  matchedName: string | null;
}

export interface TypedSuggestion {
  conceptId: string;
  /** The name that was nearly typed. */
  name: string;
  /** The concept's preferred name, when it differs from `name`. */
  preferred: string | null;
}

// --- normalization ----------------------------------------------------------

/**
 * Spellings normalizeMedicalSpelling does not cover. Kept here rather than added
 * there: that one is shared with search, where a broader rewrite has costs these
 * answers do not.
 */
const EXTRA_SPELLING: [RegExp, string][] = [
  [/\bhaem/g, "hem"],
  [/aemia\b/g, "emia"],
  [/\bnaev/g, "nev"],
  [/\bfoet/g, "fet"],
  [/\bischaem/g, "ischem"],
  [/\bpaed/g, "ped"],
];

/** Words that carry nothing in a diagnosis. "NOS" is dropped so "DLBCL, NOS" = "DLBCL". */
const STOP = new Set(["the", "a", "an", "of", "nos"]);

/** Crude plural folding, applied to both sides alike, so it only has to be consistent. */
function singular(word: string): string {
  if (word.length <= 3 || /\d/.test(word)) return word;
  if (/(ss|us|is)$/.test(word)) return word;
  return word.endsWith("s") ? word.slice(0, -1) : word;
}

/**
 * The one comparison form for typed answers and lexicon names: accents and
 * possessives dropped, Commonwealth spelling folded to American, punctuation to
 * spaces, filler words out, plurals folded.
 */
export function normalizeAnswer(text: string): string {
  let s = (text || "").normalize("NFKD").replace(/[̀-ͯ]/g, "");
  s = normalizeMedicalSpelling(s).replace(/['’]s\b/g, "");
  for (const [re, to] of EXTRA_SPELLING) s = s.replace(re, to);
  return normalizeTerm(s)
    .split(" ")
    .filter((w) => w && !STOP.has(w))
    .map(singular)
    .join(" ");
}

// --- index ------------------------------------------------------------------

interface SuggestEntry {
  words: string[];
  name: string;
  conceptId: string;
}

export interface TypedLexiconIndex {
  concepts: Map<string, TypedLexiconConcept>;
  /** normalized name -> concept ids carrying it (a shared name maps to several) */
  byNorm: Map<string, string[]>;
  /** suggestion entries bucketed by word count */
  byWordCount: Map<number, SuggestEntry[]>;
  ancestors: (id: string) => Set<string>;
}

export function buildTypedLexiconIndex(lexicon: TypedLexicon): TypedLexiconIndex {
  const concepts = new Map(lexicon.concepts.map((c) => [c.id, c]));
  const byNorm = new Map<string, string[]>();
  const byWordCount = new Map<number, SuggestEntry[]>();

  for (const c of lexicon.concepts) {
    const seen = new Set<string>();
    for (const name of [c.name, ...c.names]) {
      const norm = normalizeAnswer(name);
      if (!norm || seen.has(norm)) continue;
      seen.add(norm);
      const ids = byNorm.get(norm);
      if (!ids) byNorm.set(norm, [c.id]);
      else if (!ids.includes(c.id)) ids.push(c.id);
      const words = norm.split(" ");
      const bucket = byWordCount.get(words.length) ?? [];
      bucket.push({ words, name, conceptId: c.id });
      byWordCount.set(words.length, bucket);
    }
  }

  const memo = new Map<string, Set<string>>();
  const ancestors = (id: string): Set<string> => {
    const hit = memo.get(id);
    if (hit) return hit;
    const out = new Set<string>();
    const stack = [...(concepts.get(id)?.parents ?? [])];
    while (stack.length) {
      const p = stack.pop()!;
      if (out.has(p) || p === id) continue;
      out.add(p);
      stack.push(...(concepts.get(p)?.parents ?? []));
    }
    memo.set(id, out);
    return out;
  };

  return { concepts, byNorm, byWordCount, ancestors };
}

// --- grading ----------------------------------------------------------------

const grade = (
  verdict: TypedVerdict,
  method: TypedMatchMethod,
  index: TypedLexiconIndex,
  conceptId: string | null
): TypedGrade => ({
  verdict,
  method,
  matchedConceptId: conceptId,
  matchedName: conceptId ? (index.concepts.get(conceptId)?.name ?? null) : null,
});

export function gradeTypedAnswer(
  index: TypedLexiconIndex,
  key: TypedAnswerKey,
  typed: string
): TypedGrade {
  const norm = normalizeAnswer(typed);
  if (!norm) return grade("empty", "none", index, null);

  if (key.alsoAccept.some((a) => normalizeAnswer(a) === norm)) {
    return grade("correct", "also_accept", index, key.conceptId);
  }

  const ids = index.byNorm.get(norm) ?? [];
  if (ids.includes(key.conceptId)) {
    const preferred = index.concepts.get(key.conceptId)?.name ?? key.display;
    const exact = normalizeAnswer(preferred) === norm || normalizeAnswer(key.display) === norm;
    return grade("correct", exact ? "exact" : "synonym", index, key.conceptId);
  }

  const narrower = ids.find((id) => index.ancestors(id).has(key.conceptId));
  if (narrower) return grade("correct", "descendant", index, narrower);

  const keyAncestors = index.ancestors(key.conceptId);
  const broader = ids.find((id) => keyAncestors.has(id));
  if (broader) return grade("too_general", "ancestor", index, broader);

  if (ids.length) return grade("wrong", "other_entity", index, ids[0]);
  return grade("unrecognized", "none", index, null);
}

/** Whether the typed text names some concept in the lexicon (no suggestion needed). */
export function isRecognized(index: TypedLexiconIndex, typed: string): boolean {
  return index.byNorm.has(normalizeAnswer(typed));
}

// --- suggestions ------------------------------------------------------------

/** Optimal-string-alignment distance, giving up past `max`. */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev2 = new Array<number>(b.length + 1).fill(0);
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev2[j - 2] + 1);
      }
      cur[j] = v;
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
    for (let j = 0; j <= b.length; j++) prev2[j] = prev[j];
    prev = cur;
  }
  return prev[b.length];
}

/**
 * Edits allowed between one typed word and one lexicon word. Short words and
 * anything with a digit must match exactly: CD5 and CD56 are different markers,
 * and three-letter words are too close to each other to forgive.
 */
function wordBudget(word: string): number {
  if (word.length <= 3 || /\d/.test(word)) return 0;
  return word.length < 8 ? 1 : 2;
}

/**
 * Near names for a misspelled answer, from the whole lexicon. Narrow on purpose:
 * same number of words, each word's first two letters the same, at most one edit
 * per short word and two per long one, two in all. Checked against real near
 * misses in the slide labels (ameloblastoma / myeloblastoma, astroblastoma /
 * gastroblastoma, bacillary / capillary angiomatosis): none of those passes.
 */
export function suggestTypedAnswers(
  index: TypedLexiconIndex,
  typed: string,
  limit = 3
): TypedSuggestion[] {
  const norm = normalizeAnswer(typed);
  if (!norm || index.byNorm.has(norm)) return [];
  const words = norm.split(" ");
  const bucket = index.byWordCount.get(words.length) ?? [];

  const scored: { entry: SuggestEntry; cost: number }[] = [];
  for (const entry of bucket) {
    let cost = 0;
    for (let i = 0; i < words.length && cost <= 2; i++) {
      const w = words[i];
      const e = entry.words[i];
      if (w === e) continue;
      if (w.slice(0, 2) !== e.slice(0, 2)) {
        cost = 3;
        break;
      }
      const budget = Math.min(wordBudget(w), wordBudget(e));
      const d = budget > 0 ? editDistance(w, e, budget) : budget + 1;
      cost += d > budget ? 3 : d;
    }
    if (cost > 0 && cost <= 2) scored.push({ entry, cost });
  }

  scored.sort((a, b) => a.cost - b.cost || a.entry.name.length - b.entry.name.length);
  const out: TypedSuggestion[] = [];
  const seen = new Set<string>();
  for (const { entry } of scored) {
    const nameKey = entry.words.join(" ");
    if (seen.has(entry.conceptId) || seen.has(nameKey)) continue;
    seen.add(entry.conceptId);
    seen.add(nameKey);
    const preferred = index.concepts.get(entry.conceptId)?.name ?? null;
    out.push({
      conceptId: entry.conceptId,
      name: entry.name,
      preferred: preferred && preferred !== entry.name ? preferred : null,
    });
    if (out.length >= limit) break;
  }
  return out;
}

// --- autocomplete -----------------------------------------------------------

/** Characters typed before the autocomplete list opens. */
export const TYPED_AUTOCOMPLETE_MIN_CHARS = 4;

/** The lexicon as flat {id, name, aliases} records for the IHC tool's text index. */
export function lexiconSearchItems(
  lexicon: Pick<TypedLexicon, "concepts">
): { id: string; name: string; aliases: string[] }[] {
  return lexicon.concepts.map((c) => ({ id: c.id, name: c.name, aliases: c.names }));
}
