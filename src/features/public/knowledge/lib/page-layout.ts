/**
 * Pure shaping for the /e diagnosis page layout: section order, merged WHO
 * sentences, the name line, WHO criteria and the "At a glance" panel. No data
 * access, so it is unit-tested (page-layout.test.ts).
 */
import { bookTitle, plainText } from "./format";
import type {
  CriteriaPassage,
  EntityFact,
  EntityPageData,
  Excerpt,
  NameRow,
  Placement,
} from "./types";

/** A WHO book as a chip: where to read the sentence. */
export interface BookChip {
  label: string;
  url: string | null;
}

/** "Digestive System Tumours (6th ed.)" → "Digestive System 6e"; "… and Bone …" → "… & Bone …". */
export function shortBook(title: string | null): string {
  const t = bookTitle(title);
  if (!t) return "WHO";
  const edition = t.match(/\((\d+)(?:st|nd|rd|th)\s+ed\.?\)/i)?.[1];
  const name = t
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace(/\s+Tumours$/i, "")
    .replace(/\s+and\s+/gi, " & ")
    .trim();
  return edition ? `${name} ${edition}e` : name;
}

/** One sentence as the page prints it, with every book that says the same. */
export interface MergedSentence {
  text: string;
  books: BookChip[];
}

function words(text: string): Set<string> {
  const tokens: string[] = plainText(text).toLowerCase().match(/[a-z0-9À-ɏ]+/g) ?? [];
  return new Set(tokens.filter((w) => w.length > 2));
}

function numbers(text: string): string {
  return (plainText(text).match(/\d+(\.\d+)?%?/g) ?? []).join(" ");
}

function sameSentence(a: string, b: string): boolean {
  if (numbers(a) !== numbers(b)) return false;
  const wa = words(a);
  const wb = words(b);
  // Divide by the LARGER set: a longer sentence never merges into a shorter one,
  // so a book is never credited with text it did not print.
  const max = Math.max(wa.size, wb.size);
  if (max === 0) return false;
  let shared = 0;
  for (const w of wa) if (wb.has(w)) shared++;
  return shared / max > 0.75;
}

/**
 * The same WHO sentence printed by several books, once, with each book as a
 * chip. Two sentences merge only when more than 3/4 of the words of the longer
 * one appear in the other AND their numbers are identical, so a 5th-edition figure never hides under a 6th.
 */
export function mergeSentences(items: Excerpt[]): MergedSentence[] {
  const out: MergedSentence[] = [];
  for (const item of items) {
    const book = { label: shortBook(item.book), url: item.url };
    const group = out.find((g) => sameSentence(g.text, item.excerpt));
    if (!group) {
      out.push({ text: item.excerpt, books: [book] });
    } else if (!group.books.some((b) => b.label === book.label)) {
      group.books.push(book);
    }
  }
  return out;
}

export interface PageSection {
  /** The topic code, used as the anchor id. */
  id: string;
  label: string;
  sentences: MergedSentence[];
}

export const SECTION_ORDER = [
  "epidemiology",
  "site",
  "clinical",
  "etiology",
  "gross",
  "histology",
  "cytology",
  "ihc",
  "molecular",
  "differential",
  "criteria",
  "staging",
  "prognosis",
];

/** WHO excerpts as page sections in WHO order; the definition is printed in the hero instead. */
export function orderSections(excerpts: Excerpt[]): PageSection[] {
  const groups = new Map<string, Excerpt[]>();
  for (const e of excerpts) {
    if (e.topic === "definition") continue;
    const list = groups.get(e.topic);
    if (list) list.push(e);
    else groups.set(e.topic, [e]);
  }
  const rank = (topic: string) => {
    const i = SECTION_ORDER.indexOf(topic);
    return i === -1 ? SECTION_ORDER.length : i;
  };
  // Array.prototype.sort is stable, so unknown topics keep their input order.
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([id, list]) => ({ id, label: list[0].label, sentences: mergeSentences(list) }));
}

function distinct(list: string[]): string[] {
  const seen = new Set<string>();
  return list.filter((s) => {
    const key = s.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** The line under the title: abbreviations, other names in use, and former names. */
export function nameLine(names: NameRow[]): {
  abbreviations: string[];
  also: string[];
  former: string[];
} {
  const of = (...types: string[]) =>
    distinct(names.filter((n) => types.includes(n.name_type)).map((n) => n.name));
  const abbreviations = of("abbreviation");
  const also = of("acceptable", "common");
  const formerAll = of("not_recommended", "obsolete");
  const abbr = new Set(abbreviations.map((a) => a.toLowerCase()));
  const formerKeys = new Set(formerAll.map((f) => f.toLowerCase()));
  const former = formerAll.filter((f) => {
    if (abbr.has(f.toLowerCase())) return false;
    // "gastrointestinal autonomic nerve sheath tumour (GANT)" next to the same name without "(GANT)".
    const base = f.match(/^(.*\S)\s*\([^()]+\)$/)?.[1];
    return !(base && formerKeys.has(base.toLowerCase()));
  });
  return { abbreviations, also, former };
}

/**
 * One set of WHO criteria. A chapter that covers several tumours or subtypes (oesophageal
 * adenosquamous and mucoepidermoid carcinomas; NET / NEC / MiNEN) gives one set each, and a
 * set must never be read as part of another.
 */
export interface CriteriaSet {
  /**
   * WHO's subheading for the set ("Adenosquamous carcinoma", "NET"), from the passage
   * heading "Essential and desirable diagnostic criteria > NET"; null when WHO gives none.
   */
  label: string | null;
  essential: string[];
  desirable: string[];
  /** WHO's "Note: …" lines after this set, whole — caveats, not criteria. */
  notes: string[];
}

/**
 * WHO essential and desirable diagnostic criteria, from one chapter. Shown in full (owner, 2026-12-06).
 * `unlabelled` holds items whose list cannot be told from the source (see criteriaOf); they are
 * printed under a neutral "WHO diagnostic criteria" label, never as essential or desirable.
 */
export interface Criteria {
  /** In WHO order; usually one. */
  sets: CriteriaSet[];
  unlabelled: string[];
  /** Notes that come before any set. */
  notes: string[];
  book: BookChip;
}

type CriteriaList = "essential" | "desirable";

/** A header passage with nothing after the colon: "Essential:", "Desirable (in selected cases):". */
const CRITERIA_HEADER = /^\s*(essential|desirable)\b([^:]{0,80}):\s*$/i;
/** An inline prefix with the items after it: "Essential: a; b", "Desirable (as available): a". */
const CRITERIA_PREFIX = /^\s*(essential|desirable)\b([^:]{0,80}):\s*(?=\S)/i;
/** "See #37360 Table 3.04." — a pointer to a table the page does not have. */
const TABLE_POINTER = /^\s*see\s+(also\s+)?#\d+/i;
/** "Note: …" — a caveat printed after the criteria, never one of them. */
const NOTE_PREFIX = /^\s*notes?\s*:\s*/i;
/** A note that only points elsewhere ("See also Table #0084", "See Histopathology, above"). */
const POINTER_NOTE = /^see\b/i;

/** "Essential and desirable diagnostic criteria > NET" → "NET"; null for a plain section heading. */
function subheadingOf(heading: string | null | undefined): string | null {
  const at = heading?.indexOf(" > ") ?? -1;
  if (!heading || at < 0) return null;
  return plainText(heading.slice(at + 3)).trim() || null;
}

/** "for CHL-like MGZL" → "CHL-like MGZL"; "in early-stage MF" → "Early-stage MF"; "low-grade" → "Low-grade". */
function qualifierLabel(q: string): string {
  const t = q.replace(/^(for|in)\s+/i, "").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/**
 * Sets WHO names only in the Essential line ("Essential – low-grade:", "Essential for PEL:")
 * take that qualifier as their label, and their Essential items stop repeating it — when
 * there are several sets, every Essential item of the set carries the same qualifier, and
 * no two sets would get the same name. One set keeps its qualifiers on the items, where
 * they are the only place it shows.
 */
function nameByQualifier(sets: CriteriaSet[]): void {
  if (sets.length < 2) return;
  const found = sets.map((set) => {
    if (set.label || set.essential.length === 0) return null;
    const q = set.essential[0].match(/ \(([^()]+)\)$/)?.[1];
    return q && set.essential.every((e) => e.endsWith(` (${q})`)) ? q : null;
  });
  const named = found.filter((q): q is string => q !== null).map(qualifierLabel);
  if (new Set(named.map((n) => n.toLowerCase())).size !== named.length) return;
  sets.forEach((set, i) => {
    const q = found[i];
    if (!q) return;
    set.label = qualifierLabel(q);
    set.essential = set.essential.map((e) => e.slice(0, -` (${q})`.length));
  });
}

/** " (in selected cases)" / " – low-grade" / " for CHL-like MGZL" → "in selected cases" / "low-grade" / "for CHL-like MGZL". */
function qualifierOf(raw: string | undefined): string {
  return (raw ?? "")
    .trim()
    .replace(/^[\s\-–—,]+/, "")
    .replace(/^\((.*)\)$/, "$1")
    .trim();
}

/**
 * Split on ";" only outside brackets: "t(X;18)(p11;q11)", "(… nuclei; numerous …)",
 * "{123; 456}" and "[[Author; 2017.]]" stay whole.
 */
function splitTopLevel(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "(" || c === "[" || c === "{") depth++;
    else if ((c === ")" || c === "]" || c === "}") && depth > 0) depth--;
    else if (c === ";" && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

function itemsOf(text: string, qualifier: string): string[] {
  return splitTopLevel(text)
    .map((s) => plainText(s).replace(/\.$/, "").trim())
    .filter((s) => s !== "" && !s.endsWith(":") && !CRITERIA_HEADER.test(s))
    .map((s) => (qualifier ? `${s} (${qualifier})` : s));
}

/**
 * The criteria of the newest edition's chapter only — editions are never
 * interleaved. `year` is null in production, so the edition decides; a tie goes
 * to the first excerpt.
 *
 * Passages are walked in position order with a running "current list":
 *   - "Essential: a; b" (inline prefix) puts its own items in that list;
 *   - "Essential:" alone (a header) sets the current list for the passages after it;
 *   - two headers with no item between them ("Essential:", "Desirable:", then the
 *     items — a common WHO export shape) make the split unknowable, so the items
 *     after them go to `unlabelled` until a header follows an item again;
 *   - items before any header, and chapters with no header, go to `unlabelled`.
 * A qualifier on a header or prefix ("Desirable (in selected cases):") is kept,
 * in brackets after each item. Items split on top-level ";" only (never inside
 * (), [] or {}), citation markers are stripped, and no item that is only a header
 * or ends in a bare ":" is ever returned. "See #N Table" pointers are dropped.
 * "Note: …" passages go to the notes of the set before them (or `notes` when there
 * is none), unsplit, and do not break a run of headers; a note that only says
 * "See …" is dropped.
 *
 * An "Essential" prefix or header that comes after the current set already holds
 * items starts a new set: WHO repeats Essential/Desirable once per tumour or
 * subtype, and merging them would print contradictory criteria as one list
 * ("absence of intermediate cells" … "intermediate cells").
 *
 * WHO names those sets with a subheading, carried in the passage heading
 * ("… criteria > Mucoepidermoid carcinoma"). A passage under a new subheading always
 * starts a new set with that `label`, whatever it holds, so a Note or a Desirable that
 * opens a named block lands in it; sets inside one named block keep its name. Passages
 * back under the bare section heading after named blocks belong to none of them.
 */
export function criteriaOf(excerpts: Excerpt[], passages: CriteriaPassage[]): Criteria | null {
  let chosen: Excerpt | null = null;
  for (const e of excerpts) {
    if (e.topic !== "criteria") continue;
    if (!chosen || (e.edition ?? -Infinity) > (chosen.edition ?? -Infinity)) chosen = e;
  }
  if (!chosen) return null;
  const chapterId = chosen.chapter_id;
  const sets: CriteriaSet[] = [];
  const unlabelled: string[] = [];
  const notes: string[] = [];
  /** The set an Essential/Desirable item goes to; a new one when Essential follows items. */
  /** The WHO subheading of the passages being read. */
  let label: string | null = null;
  const setFor = (list: CriteriaList): CriteriaSet => {
    const last = sets[sets.length - 1];
    if (last && !(list === "essential" && last.essential.length + last.desirable.length > 0)) return last;
    const fresh: CriteriaSet = { label, essential: [], desirable: [], notes: [] };
    sets.push(fresh);
    return fresh;
  };
  /** Opening a list: a header or prefix for Essential starts a new set when the last has items. */
  let open: CriteriaSet | null = null;
  // Duplicate is_current copies would repeat every passage.
  const seen = new Set<string>();
  const own = passages
    .filter((p) => {
      if (p.chapter_id !== chapterId) return false;
      const key = `${p.chapter_id}\u0000${p.position}\u0000${p.body}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.position - b.position);

  let current: CriteriaList | "unlabelled" = "unlabelled";
  let qualifier = "";
  let lastWasHeader = false;
  for (const p of own) {
    const sub = subheadingOf(p.heading);
    if (sub !== label && (sub || p.heading)) {
      // A new named block gets its own set, opened now so its first passage (even a Note)
      // lands in it. Back under the bare section heading after named blocks (the scrape puts
      // a section's bullets after its paragraphs, 35/176) is no block's: an unnamed set.
      // The list is unknown until a header or prefix says; a run of headers stays a run.
      label = sub;
      sets.push({ label, essential: [], desirable: [], notes: [] });
      open = null;
      current = "unlabelled";
      qualifier = "";
    }
    if (TABLE_POINTER.test(p.body)) continue;
    const note = p.body.match(NOTE_PREFIX);
    if (note) {
      // The WHO export leaves a space before punctuation ("Histopathology , above").
      const text = plainText(p.body.slice(note[0].length)).replace(/\s+([,.;:)])/g, "$1");
      if (text && !POINTER_NOTE.test(text)) (sets[sets.length - 1]?.notes ?? notes).push(text);
      continue;
    }
    const header = p.body.match(CRITERIA_HEADER);
    if (header) {
      if (lastWasHeader) {
        current = "unlabelled";
        qualifier = "";
        open = null;
      } else {
        current = header[1].toLowerCase() as CriteriaList;
        qualifier = qualifierOf(header[2]);
        open = null; // the set is picked when the first item under it arrives
      }
      lastWasHeader = true;
      continue;
    }
    lastWasHeader = false;
    const prefix = p.body.match(CRITERIA_PREFIX);
    if (prefix) {
      const list = prefix[1].toLowerCase() as CriteriaList;
      const items = itemsOf(p.body.slice(prefix[0].length), qualifierOf(prefix[2]));
      if (items.length > 0) setFor(list)[list].push(...items);
    } else if (current === "unlabelled") {
      unlabelled.push(...itemsOf(p.body, ""));
    } else {
      const items = itemsOf(p.body, qualifier);
      if (items.length === 0) continue;
      // Items under one header stay in one set; the first of them may open a new set.
      open ??= setFor(current);
      open[current].push(...items);
    }
  }
  const filled = sets.filter((x) => x.essential.length + x.desirable.length > 0);
  if (filled.length + unlabelled.length === 0) return null;
  nameByQualifier(filled);
  return {
    sets: filled,
    unlabelled,
    notes,
    book: { label: shortBook(chosen.book), url: chosen.url },
  };
}

/** The right-hand "At a glance" panel. */
export interface Glance {
  criteria: Criteria | null;
  /** Green chips: positive and retained. */
  positive: EntityFact[];
  /** Rose chips: negative, absent and loss. */
  negative: EntityFact[];
  /** Neutral chips that print their result word: value, aberrant, wildtype, … */
  other: EntityFact[];
  molecular: EntityFact[];
  classifiedAs: Placement | null;
  icdo: string[];
}

const POSITIVE = /^(positive|retained)$/i;
const NEGATIVE = /^(negative|absent|loss)$/i;
const CHIPS = 8;

/** Highest pooled percentage first, rows without one last; ties keep their order (stable sort). */
function byPooledPct(list: EntityFact[]): EntityFact[] {
  return [...list].sort((a, b) => (b.pooled_pct ?? -1) - (a.pooled_pct ?? -1));
}

export function glanceOf(d: EntityPageData, criteria: Criteria | null): Glance {
  const stains = d.facts.filter((f) => f.kind === "test_result" && !f.alternative);
  const own = d.concept.name.toLowerCase();
  const who = d.parents.filter((p) => p.who);
  return {
    criteria,
    positive: byPooledPct(stains.filter((f) => POSITIVE.test(f.result))).slice(0, CHIPS),
    negative: byPooledPct(stains.filter((f) => NEGATIVE.test(f.result))).slice(0, CHIPS),
    other: byPooledPct(
      stains.filter((f) => !POSITIVE.test(f.result) && !NEGATIVE.test(f.result))
    ).slice(0, CHIPS),
    molecular: d.facts.filter((f) => f.kind === "carries" && !f.alternative).slice(0, 3),
    // A WHO parent named differently from the page itself ("GIST" under "GIST" says nothing).
    classifiedAs:
      who.find((p) => p.parent.name.toLowerCase() !== own) ?? who[0] ?? d.parents[0] ?? null,
    icdo: distinct(d.names.filter((n) => n.code_system === "ICD-O").map((n) => n.name)),
  };
}
