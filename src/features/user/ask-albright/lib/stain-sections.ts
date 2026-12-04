/**
 * Label every stain in a PathologyOutlines "Positive stains" / "Negative stains" list with its polarity.
 *
 * PathTalk flattens those bullet lists into one run of text, so the line breaks that ended each
 * bullet are gone. DFSP's negative list arrives as
 *
 *   Negative stains Factor XIIIa S100, HMB45 … Desmin Smooth muscle actin: positive in the context
 *   of myoid differentiation CD31 ERG AE1 / AE3 Prussian blue Reference: …
 *
 * and the answer model read "positive in the context of myoid differentiation CD31 ERG AE1 / AE3" as
 * one phrase: it told a user DFSP is CD31, ERG and AE1/AE3 positive (production, 2026-12-04). The
 * excerpt step can also cut the "Negative stains" heading off entirely.
 *
 * So each list is cut where an inline note ("SMA: positive in …") ends — at the next token that is
 * certainly a stain — and every piece is tagged [positive] / [negative], which survives excerpting.
 * Pure and zero-token. A section it cannot read is left as it was.
 */

import { KNOWN_STAINS } from "./tables";

/** "Positive stains" / "Negative stains" as PathologyOutlines prints them. */
const SECTION = /\b(Positive|Negative) stains\b:?/gi;

/**
 * What ends a stain list: the next stain list, a reference line, or the next section heading of a
 * PathologyOutlines topic page.
 */
const SECTION_END =
  /\b(?:Positive stains|Negative stains|Reference:|References:|Electron microscopy|Molecular \/ cytogenetics|Molecular \/ cytogenetic|Sample pathology report|Differential diagnosis|Board review|Videos|Microscopic \(histologic\)|Cytology description|Flow cytometry|Gross description|Gross images|Microscopic \(histologic\) images|Immunohistochemistry & special stains|Additional references)/i;

/** A stain list longer than this has run into prose we did not recognise as a heading. */
const MAX_SECTION_TOKENS = 80;

/** Stains PathologyOutlines lists that the shared marker list does not know. */
const MORE_STAINS = new Set([
  "fontana-masson",
  "prussian",
  "smooth",
  "factor",
  "pankeratin",
  "s100",
  "sox10",
]);

/**
 * A token that is certainly a stain, so an inline note before it has ended: a known stain name, or a
 * letter-led name carrying a digit (CD31, AE1, p53, S100, D2-40). "30%" and "2006;30:436" are not.
 */
export function startsStain(token: string): boolean {
  const t = token.replace(/[,;.]+$/, "");
  if (!t) return false;
  const lower = t.toLowerCase();
  if (KNOWN_STAINS.has(lower) || MORE_STAINS.has(lower)) return true;
  return /^[A-Za-z][A-Za-z-]*\d[A-Za-z0-9-]*$/.test(t);
}

/**
 * Cut one flattened stain list into pieces at the end of each inline note. A note starts at a token
 * ending in ":" and runs until the next token that starts a stain, outside parentheses.
 */
export function splitStainList(body: string): string[] {
  const tokens = body.trim().split(/\s+/).filter(Boolean);
  const pieces: string[][] = [[]];
  let inNote = false;
  let depth = 0;
  for (const tok of tokens) {
    if (inNote && depth === 0 && startsStain(tok)) {
      pieces.push([]);
      inNote = false;
    }
    pieces[pieces.length - 1].push(tok);
    for (const ch of tok) {
      if (ch === "(") depth++;
      else if (ch === ")") depth = Math.max(0, depth - 1);
    }
    if (depth === 0 && tok.endsWith(":")) inNote = true;
  }
  return pieces
    .flatMap((p) => splitNoteOwner(p.join(" ")))
    .map((p) => p.replace(/[,;]\s*$/, ""))
    .filter((p) => p.length > 0);
}

/**
 * A note belongs only to the stain right before its colon: in "Factor XIIIa S100, HMB45, MelanA,
 * Fontana-Masson: usually negative but positive in …" the model read the "positive" as Factor XIIIa's
 * (production, 2026-12-04). Split the stains before the owner off at the last comma ahead of the colon.
 */
function splitNoteOwner(piece: string): string[] {
  const colon = piece.search(/:(\s|$)/);
  if (colon === -1) return [piece];
  const head = piece.slice(0, colon);
  const comma = head.lastIndexOf(",");
  if (comma === -1 || head.lastIndexOf("(") > comma) return [piece];
  return [head.slice(0, comma), piece.slice(comma + 1).trim()];
}

/** Rewrite every stain list in a passage with a polarity tag on each piece. */
export function labelStainSections(text: string): string {
  const out: string[] = [];
  let at = 0;
  for (const m of [...text.matchAll(SECTION)]) {
    const start = m.index ?? 0;
    if (start < at) continue; // inside a section already rewritten
    const bodyStart = start + m[0].length;
    const rest = text.slice(bodyStart);
    const end = rest.search(SECTION_END);
    let body = end === -1 ? rest : rest.slice(0, end);
    const tokens = body.trim().split(/\s+/);
    if (tokens.length > MAX_SECTION_TOKENS) {
      // No heading closed it: label only the first stretch and leave the rest as prose.
      body = rest.slice(0, nthTokenEnd(rest, MAX_SECTION_TOKENS));
    }
    const pieces = splitStainList(body);
    if (pieces.length === 0) continue;
    const polarity = m[1].toLowerCase() as "positive" | "negative";
    const label = polarity === "positive" ? "Positive stains" : "Negative stains";
    out.push(text.slice(at, start));
    out.push(`${label}: ${pieces.map((p) => `${p} [${polarity}]`).join("; ")}. `);
    at = bodyStart + body.length;
  }
  out.push(text.slice(at));
  return out.join("").replace(/\s+/g, " ").trim();
}

/** The PathologyOutlines sections that follow the differential list on a topic page. */
const AFTER_DIFFERENTIAL = /^(?:Additional references|Board review)/i;

/**
 * Where each differential entry's name starts ("Fibromatosis:", "Nodular fasciitis:", "Solitary fibrous
 * tumor:"): the SHORTEST capital-led run of at most 6 words ending at a colon. The longest would swallow
 * the previous entry's tail ("CD34 negative Fibromatosis:").
 */
function entryStarts(list: string): number[] {
  const starts: number[] = [];
  for (const m of list.matchAll(/:\s/g)) {
    const before = list.slice(0, m.index);
    const words = [...before.matchAll(/\S+/g)].slice(-6).reverse();
    const head = words.find((w) => /^[A-Z]/.test(w[0]));
    if (head && !/[.;]$/.test(head[0])) starts.push(head.index ?? 0);
  }
  return starts;
}

/**
 * A PathTalk chunk can start inside a page's differential list, past its heading and past the
 * name of the first entry. The breast myofibroblastoma chunk opened with "Presence of in situ
 * carcinoma supports malignant process Cytokeratin and p63 positive, CD34 negative Fibromatosis:
 * …" -- spindle cell carcinoma's profile -- and the model gave it as myofibroblastoma's (production,
 * 2026-12-04). The answer rule about differential sections cannot apply to a section with no heading.
 *
 * So a chunk whose first heading is the one that follows the differential list ("Additional
 * references", "Board review"), with at least two "Name:" entries before it, gets the heading back,
 * and text before its first entry -- an entry whose name was cut off -- is dropped. Chunks joined by
 * " … " (rank.ts mergeByHref) are read one at a time. Pure.
 */
export function labelCutDifferential(text: string, pageTitle: string): string {
  return text
    .split(" … ")
    .map((chunk) => {
      const head = chunk.search(SECTION_END);
      if (head === -1 || !AFTER_DIFFERENTIAL.test(chunk.slice(head))) return chunk;
      const list = chunk.slice(0, head);
      const starts = entryStarts(list);
      if (starts.length < 2) return chunk;
      const first = starts[0];
      // Text before the first entry belongs to an entry whose name was cut off: no diagnosis can be
      // given for it, and labelled it was still read as the page's own (2026-12-04), so it goes.
      return `Differential diagnosis (each entry is a different diagnosis, not ${pageTitle}): ${chunk.slice(first)}`;
    })
    .join(" … ");
}

/** Index just past the nth whitespace-separated token of s. */
function nthTokenEnd(s: string, n: number): number {
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  let count = 0;
  let end = s.length;
  while ((m = re.exec(s))) {
    count++;
    end = m.index + m[0].length;
    if (count === n) break;
  }
  return end;
}
