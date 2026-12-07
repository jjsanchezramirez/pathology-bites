/**
 * Pure formatting for the knowledge pages: no data access, so it is unit-tested
 * (format.test.ts) and safe to import from any component.
 */
import type { ConceptRef, FactCore, FactSource, RawExcerpt, SourceRef, Excerpt } from "./types";

/** {12345678; 23456789} or [[Author. Title. Publisher; 2017.]] */
// [\s\S] rather than `.` with the /s flag: a book reference can span lines and
// this tsconfig targets below es2018, where dotAll is not available.
export const CITATION_MARKER = /\{([0-9][0-9;\s]*)\}|\[\[([\s\S]+?)\]\]/g;

/**
 * The same text with every citation marker removed, for places that need a
 * plain string rather than nodes — the SEO meta description and the page lede.
 * Never use this where the citation matters; it is a summary, not the evidence.
 */
export function plainText(body: string): string {
  return body.replace(CITATION_MARKER, "").replace(/\s+/g, " ").trim();
}

/** Cut at a word boundary so the cut reads as one; adds "…". */
export function clampText(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > max / 2 ? cut.slice(0, at) : cut).trimEnd()}…`;
}

/**
 * The first sentence of a WHO paragraph, at most `max` characters.
 *
 * A sentence ends at . ! or ? followed by whitespace and a capital, digit or
 * opening bracket — so "e.g. the" and "approx. 40%" do not end one — and is at
 * least 40 characters, so "SS." or "Fig. 1." cannot be a whole excerpt. Inline
 * citation markers are kept: they are the provenance.
 */
export function firstSentence(body: string, max = 240): string {
  const text = body.replace(/\s+/g, " ").trim();
  const re = /[.!?](?=\s+[A-Z0-9({[])/g;
  let end = text.length;
  for (const m of text.matchAll(re)) {
    const at = (m.index ?? 0) + 1;
    if (at >= 25) {
      end = at;
      break;
    }
  }
  return dropOpenMarker(clampText(text.slice(0, end), max));
}

/**
 * A cut can land inside a citation marker ("…survival approaches 100% [[Wang T,
 * Askan G…"), which would print raw brackets. Cut before an unclosed one.
 */
function dropOpenMarker(text: string): string {
  let cut = -1;
  if (text.lastIndexOf("[[") > text.lastIndexOf("]]")) cut = text.lastIndexOf("[[");
  if (text.lastIndexOf("{") > text.lastIndexOf("}")) {
    cut = cut === -1 ? text.lastIndexOf("{") : Math.min(cut, text.lastIndexOf("{"));
  }
  if (cut === -1) return text;
  return `${text.slice(0, cut).trimEnd()}…`;
}

/** "Digestive System Tumours (5th ed. Volume outdated, new edition available)" → "… (5th ed.)" */
export function bookTitle(title: string | null): string | null {
  if (!title) return null;
  return title.replace(/\s*Volume outdated, new edition available/i, "").replace(/\s+\)/, ")");
}

/**
 * One excerpt per WHO chapter per section comes back from the database; a
 * tumour described in eight books would print eight near-identical sentences
 * under every heading. Keep the first (newest edition) of each distinct
 * sentence and at most `perTopic` per section.
 */
export function selectExcerpts(raw: RawExcerpt[], perTopic = 3): Excerpt[] {
  const out: Excerpt[] = [];
  const seen = new Set<string>();
  const perTopicCount = new Map<string, number>();
  for (const r of raw) {
    const excerpt = firstSentence(r.body ?? "");
    if (!excerpt) continue;
    const key = `${r.topic}|${plainText(excerpt).toLowerCase()}`;
    if (seen.has(key)) continue;
    const n = perTopicCount.get(r.topic) ?? 0;
    if (n >= perTopic) continue;
    seen.add(key);
    perTopicCount.set(r.topic, n + 1);
    out.push({
      topic: r.topic,
      label: r.label,
      chapter_id: r.chapter_id,
      book: bookTitle(r.book) ?? "WHO Classification of Tumours",
      edition: r.edition,
      year: r.year,
      url: r.url,
      heading: r.heading,
      excerpt,
      n_passages: r.n_passages,
      n_citations: r.n_citations,
    });
  }
  return out;
}

function pct(n: number): string {
  return `${Number.isInteger(n) ? n : Number(n.toFixed(1))}%`;
}

/**
 * "29–90%", "67%", "up to 67%", or null.
 *
 * The extractor writes a bound as one side only: "up to 67%", "as many as two
 * thirds", "< 1%" -> pct_low null, pct_high 67 (an upper bound; 134 of the 137
 * behind shown facts state one, 2026-12-06), and "> 90%" -> pct_low 90,
 * pct_high null. A lone LOWER bound is printed as its number, not "over 90%":
 * 48 of the 279 behind shown facts were point values the extractor wrote that
 * way ("MALT1 (in 43%)"; 46 fixed with l7c on 2026-12-06, the other 2 are real
 * bounds), so the shape alone could not say which is which.
 *
 * A fact's own range (pct_low_seen / pct_high_seen) has had the upper-bound
 * shape since the 2026-12-06 ship: facts_live leaves pct_low_seen null when no
 * source states a lower end.
 */
function pctRange(lo: number | null, hi: number | null): string | null {
  if (lo === null && hi === null) return null;
  if (lo === null) return `up to ${pct(hi as number)}`;
  if (hi !== null && lo !== hi) return `${pct(lo)}–${pct(hi)}`;
  return pct(lo);
}

/**
 * How often, as the page may say it.
 *
 * Owner rule (2026-12-01, "numbers only"): a frequency word is shown only when
 * a source gave a percentage or case counts. Otherwise the fact is "reported",
 * because the word would be the default for a bare statement, not a finding.
 */
export function frequencyText(f: FactCore): { word: string; figure: string | null } {
  if (!f.number_stated) return { word: "reported", figure: null };
  const figure =
    f.pooled_total !== null && f.pooled_total > 0 && f.pooled_positive !== null
      ? `${f.pooled_positive}/${f.pooled_total} cases`
      : pctRange(f.pct_low_seen, f.pct_high_seen);
  return { word: f.frequency ?? "reported", figure };
}

/** One source's own figure: "3/6 cases · 50%", "40–67%", or null. */
export function sourceFigure(s: FactSource): string | null {
  const parts: string[] = [];
  if (s.n_positive !== null && s.n_total !== null) parts.push(`${s.n_positive}/${s.n_total} cases`);
  const p = pctRange(s.pct_low, s.pct_high);
  if (p) parts.push(p);
  return parts.length ? parts.join(" · ") : null;
}

/**
 * One source's own frequency word, under the same "numbers only" rule as
 * frequencyText (owner, 2026-12-05): shown only beside that source's own
 * percentage or case counts, else null. The sentence itself is on the line.
 */
export function sourceFrequency(s: FactSource): string | null {
  return sourceFigure(s) ? s.frequency : null;
}

/** Who printed it, and where to read it. */
export function sourceLabel(s: SourceRef): { text: string; href: string | null } {
  if (s.kind === "classification_chapter" || s.kind === "classification_book") {
    const book = bookTitle(s.book) ?? s.title;
    return { text: `WHO ${book}`, href: s.url };
  }
  if (s.publisher === "PathologyOutlines") return { text: "PathologyOutlines", href: s.url };
  if (s.kind === "article") {
    const name = [s.journal ?? s.title, s.year].filter(Boolean).join(" ");
    if (s.pmid) {
      return { text: `${name} · PMID ${s.pmid}`, href: `https://pubmed.ncbi.nlm.nih.gov/${s.pmid}/` };
    }
    return { text: name, href: s.doi ? `https://doi.org/${s.doi}` : s.url };
  }
  return { text: [s.publisher, s.title].filter(Boolean).join(" · "), href: s.url };
}

/** The badge vocabulary for a test or alteration concept. */
export function markerKindOf(c: { kind: string; alteration_kind: string | null }): string {
  return c.kind === "alteration" ? (c.alteration_kind ?? "altered") : c.kind;
}

/** Where a test or alteration concept's page lives: a gene at /g/<symbol>, anything else at /m/<slug>. */
export function conceptHref(c: Pick<ConceptRef, "kind" | "name" | "slug">): string {
  return c.kind === "gene" ? `/g/${encodeURIComponent(c.name)}` : `/m/${c.slug}`;
}

/**
 * The credit line under a library image. The image library stores many credits as a
 * mangled link — `host:path:…` (`pecan.stjude.cloud:histology:sample:SJMPNST009089_D1`,
 * `www.virtualpathology.leeds.ac.uk:slides:library:view.php?path=…`) — so a credit that
 * starts with a bare host followed by `:` is cut to that host, without `www.`. A plain
 * name ("Recut Club"), handle or citation is returned as it is. The library's own name
 * credits nothing, so it gives null.
 */
export function imageCredit(title: string | null | undefined): string | null {
  const t = title?.trim();
  if (!t || t === "Pathology Bites image library") return null;
  const link = /^(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,})(?:[:/?#]|$)/i.exec(t);
  return link ? link[1].replace(/^www\./i, "").toLowerCase() : t;
}
