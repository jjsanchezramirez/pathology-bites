// Pure matcher for diagnosis marks (see diagnosis-marks.tsx): finds diagnosis names in a
// piece of text so the marks layer can pre-highlight them after a question is answered.
//
// The dictionary is the knowledge search index the header search bar already loads
// (/api/public/knowledge-index: diagnoses, categories and syndromes with their
// abbreviations and acceptable names), plus the question's own answer options. Matching is
// whole-token and longest-first, with the same normalization as knowledge search
// (normalizeForSearch: accents off, British spellings folded), so "B-cell"/"B cell",
// "tumour"/"tumor" and "Hodgkin's"/"Hodgkin" all meet. Unit-tested in
// diagnosis-marks-match.test.ts.

import { normalizeForSearch, type KnowledgeIndex } from "@/features/public/knowledge/lib/search";

export type DxEntry = {
  /** The knowledge base's preferred name, or the answer option's text. */
  label: string;
  /** Knowledge page slug (/e/<slug>), when the term is in the knowledge base. */
  slug: string | null;
  /** True when the term is one of the question's answer options. */
  isOption: boolean;
  /**
   * Short single-word names (abbreviations such as ALL, CLL, DCIS) only match with the same
   * capitalization, so the English word "all" never reads as acute lymphoblastic leukemia.
   */
  exactCase?: string;
};

export type DxDictionary = { map: Map<string, DxEntry>; maxTokens: number };

export type DxSpan = { start: number; end: number; text: string; entry: DxEntry };

/** Single-word names too broad to be worth a mark, or that are knowledge-base noise. */
const GENERIC_SINGLE_WORDS = new Set([
  "carcinoma",
  "carcinomas",
  "adenocarcinomas",
  "lymphoma",
  "lymphomas",
  "leukemia",
  "leukemias",
  "sarcoma",
  "sarcomas",
  "tumor",
  "tumors",
  "neoplasm",
  "neoplasms",
  "cancer",
  "cancers",
  "metastasis",
  "metastases",
  "syndrome",
  "syndromes",
  "genetics",
  "helicases",
  "angiogenesis",
  "microrna",
  "diffuse",
  "differentiating",
  "inflammatory",
  "localized",
  "unknown",
  "hypoplasia",
  "pseudocyst",
  "disease",
  "lesion",
  "lesions",
]);

/** A name ending in one of these describes a pattern, not a diagnosis ("lymphocyte-rich"). */
const ADJECTIVE_LAST_WORDS = new Set([
  "rich",
  "depleted",
  "predominant",
  "positive",
  "negative",
  "associated",
  "related",
  "like",
  "type",
]);

const SHORT_NAME_MAX = 5;
const MIN_NAME_CHARS = 3;
/** Option texts longer than this are sentences, not terms (same bar as the selection bubble). */
export const OPTION_WORD_LIMIT = 8;

/** normalizeForSearch plus a few British spellings it leaves alone (naevus, coeliac, oedema). */
function normalize(s: string): string {
  return normalizeForSearch(s)
    .replace(/naev/g, "nev")
    .replace(/coeliac/g, "celiac")
    .replace(/oedema/g, "edema")
    .replace(/foet/g, "fet");
}

/** Tokens of a normalized string, with the "s" of a possessive dropped ("hodgkin s"). */
function keyTokens(norm: string): string[] {
  return norm.split(" ").filter((t) => t && t !== "s");
}

/**
 * Knowledge-base abbreviations that collide with lab and physiology shorthand ("ADH" is
 * atypical ductal hyperplasia in the breast book and antidiuretic hormone everywhere else).
 * Applies to knowledge-base names only; an answer option spelled this way is still marked.
 */
const AMBIGUOUS_ABBREVIATIONS = new Set([
  "ADH",
  "MS",
  "PT",
  "PTT",
  "ALT",
  "AST",
  "ALP",
  "LDH",
  "TSH",
  "PTH",
  "ACTH",
  "GH",
  "BUN",
  "CRP",
  "ESR",
  "HR",
  "BP",
  "CT",
  "MRI",
  "PCR",
  "ISH",
  "IHC",
  "FISH",
  "EM",
  "CSF",
  "ED",
  "ER",
  "PR",
  "OR",
  "ICU",
  "IV",
  "IM",
  "HPF",
  "LPF",
  "CBC",
  "WBC",
  "RBC",
  "INR",
  "DNA",
  "RNA",
  "HE",
  "AI",
  "US",
  "UK",
  "NOS",
  "WHO",
]);

/** Last words that make an answer option read as a diagnosis rather than a test or a step. */
const DISEASE_WORD =
  /(oma|omas|itis|osis|oses|emia|aemia|pathy|plasia|trophy|ia|syndrome|disease|tumou?r|carcinoma|lymphoma|leukemia|sarcoma|nev(us|i)|naev(us|i)|cyst|infection|insipidus|purpura|deficiency|anomaly|malformation|polyp|ulcer|abscess|fistula|hernia|thrombosis|embolism|infarct(ion)?|hemorrhage|aneurysm|mellitus)$/i;
/** Words that make an option a test, a treatment or a grade, whatever it ends with. */
const NOT_DISEASE_WORDS =
  /\b(test|testing|assay|antibod(y|ies)|level|levels|stain|staining|grade|stage|score|biopsy|resection|therapy|treatment|transfusion|database|count|ratio|index|cryoprecipitate|plasma|platelets)\b/i;

/** Options that are sentences ("Cowdry A inclusions are characteristic of …"), not terms. */
const SENTENCE_WORDS =
  /\b(is|are|was|were|indicates?|causes?|causing|presents?|characteristic|production|due)\b/i;

function looksLikeDiagnosis(term: string): boolean {
  if (/^(to|it|they|the patient)\b/i.test(term)) return false;
  if (NOT_DISEASE_WORDS.test(term)) return false;
  const last =
    term
      .replace(/[^\p{L}\p{N} ]/gu, " ")
      .trim()
      .split(/\s+/)
      .pop() ?? "";
  return DISEASE_WORD.test(last);
}

function isUsableName(tokens: string[]): boolean {
  if (tokens.length === 0) return false;
  if (tokens.length === 1) {
    if (tokens[0].length < 2) return false;
    if (GENERIC_SINGLE_WORDS.has(tokens[0])) return false;
  }
  if (ADJECTIVE_LAST_WORDS.has(tokens[tokens.length - 1])) return false;
  return true;
}

function addName(dict: DxDictionary, raw: string, entry: Omit<DxEntry, "exactCase">) {
  const tokens = keyTokens(normalize(raw));
  if (!isUsableName(tokens)) return;
  const key = tokens.join(" ");
  if (key.replace(/ /g, "").length < 2) return;
  const compact = raw.replace(/[^\p{L}\p{N}]/gu, "");
  const exactCase = tokens.length === 1 && compact.length <= SHORT_NAME_MAX ? compact : undefined;
  if (exactCase && !entry.isOption && AMBIGUOUS_ABBREVIATIONS.has(exactCase.toUpperCase())) return;
  // A one-word name under MIN_NAME_CHARS is only safe as a case-exact abbreviation.
  if (tokens.length === 1 && !exactCase && key.length < MIN_NAME_CHARS) return;
  const prev = dict.map.get(key);
  if (prev) {
    // An answer option keeps its own text but gains the knowledge page, and vice versa.
    dict.map.set(key, {
      label: prev.isOption ? prev.label : entry.isOption ? raw.trim() : prev.label,
      slug: prev.slug ?? entry.slug,
      isOption: prev.isOption || entry.isOption,
      exactCase: prev.exactCase && exactCase ? prev.exactCase : undefined,
    });
    return;
  }
  dict.map.set(key, { ...entry, exactCase });
  if (tokens.length > dict.maxTokens) dict.maxTokens = tokens.length;
}

const kbCache = new WeakMap<KnowledgeIndex, DxDictionary>();

function kbDictionary(index: KnowledgeIndex | null): DxDictionary {
  if (!index) return { map: new Map(), maxTokens: 0 };
  const hit = kbCache.get(index);
  if (hit) return hit;
  const dict: DxDictionary = { map: new Map(), maxTokens: 0 };
  for (const [slug, name, aliases] of index.entities) {
    addName(dict, name, { label: name, slug, isOption: false });
    for (const alias of aliases ?? []) {
      addName(dict, alias, { label: name, slug, isOption: false });
    }
  }
  kbCache.set(index, dict);
  return dict;
}

/**
 * The knowledge-base dictionary plus the question's answer options. Options are terms the
 * question itself treats as diagnoses, so they are marked even when the knowledge base has no
 * page for them (Google and the slide search still work).
 */
export function buildDiagnosisDictionary(
  index: KnowledgeIndex | null,
  optionTerms: string[] = []
): DxDictionary {
  const base = kbDictionary(index);
  if (optionTerms.length === 0) return base;
  const dict: DxDictionary = { map: new Map(base.map), maxTokens: base.maxTokens };
  const options = optionTerms
    .map((t) => t.replace(/[*_`]/g, "").replace(/\s+/g, " ").trim())
    .filter((t) => t && t.split(" ").length <= OPTION_WORD_LIMIT);
  const isDx = options.map(
    (t) => looksLikeDiagnosis(t.replace(/\s*\([^)]*\)\s*/g, " ").trim()) || inKnowledgeBase(base, t)
  );
  // A "which diagnosis?" question: when most options read as diagnoses, the rest are too
  // (the knowledge base just lacks them). Otherwise only the diagnosis-like ones are terms, so
  // "Endomysial antibody" or "Grade 3" never gets a mark.
  const diagnosisQuestion = isDx.filter(Boolean).length * 2 >= options.length;
  options.forEach((term, i) => {
    if (SENTENCE_WORDS.test(term)) return;
    if (!diagnosisQuestion && !isDx[i]) return;
    if (!diagnosisQuestion && NOT_DISEASE_WORDS.test(term)) return;
    for (const part of splitParenthetical(term)) {
      addName(dict, part, { label: part, slug: null, isOption: true });
    }
  });
  return dict;
}

/** "Thrombotic thrombocytopenic purpura (TTP)" → the whole, the name, and "TTP". */
function splitParenthetical(term: string): string[] {
  const m = term.match(/^(.+?)\s*\(([^()]+)\)\s*$/);
  if (!m) return [term];
  return [term, m[1].trim(), m[2].trim()];
}

/** True when the knowledge base names the option, whole or as its last words. */
function inKnowledgeBase(dict: DxDictionary, term: string): boolean {
  const tokens = keyTokens(normalize(term));
  for (let i = 0; i < tokens.length; i++) {
    if (dict.map.has(tokens.slice(i).join(" "))) return true;
  }
  return false;
}

type Token = { start: number; end: number; norm: string; raw: string; segment: number };

/** Punctuation that ends a phrase: a name never runs across a sentence or a line. */
const HARD_BREAK = /[.;:!?\n•|]/;

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  let segment = 0;
  let last = 0;
  for (const m of text.matchAll(/[\p{L}\p{N}]+/gu)) {
    const start = m.index ?? 0;
    const gap = text.slice(last, start);
    // "e.g." / decimal points stay soft: only a break followed by space or end counts.
    if (out.length > 0 && HARD_BREAK.test(gap) && !/^\.$/.test(gap)) segment++;
    last = start + m[0].length;
    const norm = normalize(m[0]);
    if (!norm || norm === "s") continue;
    for (const part of norm.split(" ")) {
      out.push({ start, end: last, norm: part, raw: m[0], segment });
    }
  }
  return out;
}

/** Singular forms to try for a phrase's last word ("adenomas", "metastases", "nevi"). */
function lastWordVariants(word: string): string[] {
  const out = [word];
  if (word.length > 4) {
    if (word.endsWith("ies")) out.push(word.slice(0, -3) + "y");
    if (word.endsWith("ses")) out.push(word.slice(0, -2) + "is");
    if (word.endsWith("es")) out.push(word.slice(0, -2));
    if (word.endsWith("s") && !word.endsWith("ss") && !word.endsWith("sis"))
      out.push(word.slice(0, -1));
  }
  if (word.length > 3 && word.endsWith("i")) out.push(word.slice(0, -1) + "us");
  return out;
}

/** Longest-first, non-overlapping diagnosis spans in `text`. */
export function findDiagnosisSpans(text: string, dict: DxDictionary): DxSpan[] {
  if (!text || dict.map.size === 0) return [];
  const tokens = tokenize(text);
  const spans: DxSpan[] = [];
  let i = 0;
  while (i < tokens.length) {
    let matched = 0;
    const maxN = Math.min(dict.maxTokens, tokens.length - i);
    for (let n = maxN; n >= 1 && !matched; n--) {
      const window = tokens.slice(i, i + n);
      if (window[n - 1].segment !== window[0].segment) continue;
      const head = window
        .slice(0, -1)
        .map((t) => t.norm)
        .join(" ");
      for (const last of lastWordVariants(window[n - 1].norm)) {
        const key = head ? `${head} ${last}` : last;
        const entry = dict.map.get(key);
        if (!entry) continue;
        if (entry.exactCase && window[0].raw !== entry.exactCase) continue;
        const start = window[0].start;
        const end = window[n - 1].end;
        spans.push({ start, end, text: text.slice(start, end), entry });
        matched = n;
        break;
      }
    }
    i += matched || 1;
  }
  return spans;
}
