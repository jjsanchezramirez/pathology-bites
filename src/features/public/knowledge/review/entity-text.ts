/**
 * The default page of a diagnosis nobody has reviewed yet, as review blocks, so it renders in the
 * same layout as a written review (DLBCL). Nothing here is written: every sentence is the one the
 * standard page printed (WHO's first sentence of each section, merged across volumes), each WHO
 * volume becomes a numbered reference, and the tables, images, slides and questions are the
 * computed blocks a review uses. Pure, so it can be tested without the page's fonts.
 */
import { bookTitle, plainText } from "../lib/format";
import { shortBook } from "../lib/page-layout";
import type { BookChip, Criteria, MergedSentence, PageSection } from "../lib/page-layout";
import type { EntityPageData, ReviewBlock, ReviewData, SourceRef } from "../lib/types";
import { blocksFromMarkdown } from "./from-markdown";

/** KB text made safe for the review grammar: no citation markers, markup or line breaks. */
export const clean = (s: string) =>
  plainText(s)
    .replace(/\s*\{[^}]*\}/g, "")
    // "(see #19268 Table 12.04)": a pointer to a WHO table the page does not have
    .replace(/\s*\(see (also )?#\d+[^)]*\)/gi, "")
    .replace(/[*[\]|]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:])/g, "$1")
    .trim();

/** A criterion as a list item: WHO lists them in lower case after "Essential:". */
const item = (s: string) => {
  const t = clean(s);
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** The WHO chapters the page quotes, as sources keyed by chapter, and how to find one from a chip. */
function whoSources(d: EntityPageData) {
  const sources: Record<string, SourceRef> = {};
  const byChip = new Map<string, string>();
  for (const x of d.excerpts) {
    const key = `who:${x.chapter_id}`;
    if (!sources[key])
      sources[key] = {
        id: key,
        kind: "classification_chapter",
        publisher: "WHO",
        title: d.concept.name,
        book: bookTitle(x.book),
        edition: x.edition,
        year: x.year,
        journal: null,
        pmid: null,
        doi: null,
        url: x.url,
      };
    for (const k of [x.url, shortBook(x.book)]) if (k && !byChip.has(k)) byChip.set(k, key);
  }
  const keyOf = (b: BookChip) => (b.url && byChip.get(b.url)) || byChip.get(b.label) || null;
  return { sources, keyOf };
}

const markers = (keys: (string | null)[]) => [...new Set(keys.filter(Boolean))].map((k) => `{${k}}`).join("");

/** Merged sentences as one paragraph, each followed by its volumes' reference numbers. */
function paragraph(sentences: MergedSentence[], keyOf: (b: BookChip) => string | null): string {
  return sentences
    .map((s) => {
      const text = clean(s.text);
      return text ? `${text}${markers(s.books.map(keyOf))}` : "";
    })
    .filter(Boolean)
    .join(" ");
}

/** Topics merged into one section, as the DLBCL review groups them. */
const MERGED: Record<string, { label: string; topics: string[] }> = {
  gross: { label: "Gross and histology", topics: ["gross", "histology"] },
  histology: { label: "Gross and histology", topics: ["gross", "histology"] },
  staging: { label: "Staging and prognosis", topics: ["staging", "prognosis"] },
  prognosis: { label: "Staging and prognosis", topics: ["staging", "prognosis"] },
};

export function entityDefaultReview(d: EntityPageData, criteria: Criteria | null, sections: PageSection[]): ReviewData {
  const { concept, names, parents, children } = d;
  const { sources, keyOf } = whoSources(d);
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l.filter(Boolean));
  const section = (id: string) => sections.find((s) => s.id === id);
  const text = (id: string) => {
    const s = section(id);
    return s ? paragraph(s.sentences, keyOf) : "";
  };

  // Overview: WHO's definition, then the other names in use.
  push("## Overview");
  const defExcerpt = d.excerpts.find((x) => x.topic === "definition") ?? null;
  const def = concept.definition ?? defExcerpt?.excerpt ?? null;
  const defKey = concept.definition
    ? d.definition_source?.url
      ? keyOf({ label: shortBook(bookTitle(d.definition_source.book)), url: d.definition_source.url })
      : null
    : defExcerpt
      ? `who:${defExcerpt.chapter_id}`
      : null;
  if (def) push(`${clean(def)}${markers([defKey])}`);
  const abbreviations = distinct(names.filter((n) => n.name_type === "abbreviation").map((n) => clean(n.name)));
  const also = distinct(names.filter((n) => ["acceptable", "common"].includes(n.name_type)).map((n) => clean(n.name)));
  const former = distinct(names.filter((n) => ["not_recommended", "obsolete"].includes(n.name_type)).map((n) => clean(n.name)));
  const nameBits = [
    abbreviations.length ? `Abbreviated ${abbreviations.join(", ")}.` : "",
    also.length ? `Also called ${also.join(", ")}.` : "",
    former.length ? `Formerly ${former.join(", ")}.` : "",
  ].filter(Boolean);
  if (nameBits.length) push(nameBits.join(" "));
  if (!def && !nameBits.length) push(`${clean(concept.name)} in the WHO classification.`);

  // Diagnostic criteria, as WHO lists them; WHO's sentence when the lists can't be read.
  if (criteria && (criteria.sets.length || criteria.unlabelled.length)) {
    push("## Diagnostic criteria");
    const cite = markers([keyOf(criteria.book)]);
    const list = (head: string, items: string[]) => {
      const kept = items.map(item).filter(Boolean);
      if (!kept.length) return;
      push(`**${head}**${cite}`, kept.map((i) => `- ${i}`).join("\n"));
    };
    for (const n of criteria.notes) push(`> ${clean(n)}`);
    for (const set of criteria.sets) {
      const of = set.label ? ` (${clean(set.label)})` : "";
      list(`Essential${of}`, set.essential);
      list(`Desirable${of}`, set.desirable);
      for (const n of set.notes) push(`> ${clean(n)}`);
    }
    list("WHO diagnostic criteria", criteria.unlabelled);
  } else if (text("criteria")) {
    push("## Diagnostic criteria", text("criteria"));
  }

  const done = new Set(["criteria", "ihc", "molecular"]);
  const whoSection = (id: string) => {
    if (done.has(id)) return;
    const merged = MERGED[id];
    const topics = merged?.topics ?? [id];
    topics.forEach((t) => done.add(t));
    const label = merged?.label ?? section(id)?.label ?? id;
    const paras = topics.map(text).filter(Boolean);
    if (id === "gross" || id === "histology") {
      // Slides and images sit under the morphology, as in the DLBCL review.
      push(`## ${label}`, ...paras, "### Virtual slides", "[[slides]]", "### Images", "[[images]]");
    } else if (paras.length) push(`## ${label}`, ...paras);
  };

  const before = sections.filter((s) => ["epidemiology", "site", "clinical", "etiology", "gross", "histology", "cytology"].includes(s.id));
  for (const s of before) whoSection(s.id);
  // No morphology section: the slides and images still get one.
  if (!done.has("histology")) {
    done.add("gross").add("histology");
    push("## Gross and histology", "### Virtual slides", "[[slides]]", "### Images", "[[images]]");
  }

  push("## Immunohistochemistry", "[[facts test_result]]\nFrom the knowledge base: *", text("ihc"));
  push("## Molecular", "[[facts carries]]\nFrom the knowledge base: *", text("molecular"));

  for (const s of sections) whoSection(s.id);

  if (children.length) {
    push("## Subtypes", children.map((c) => `- [${clean(c.name)}](/e/${c.slug})`).join("\n"));
  }

  const who = distinctBy(
    parents.filter((p) => p.who),
    (p) => p.parent.slug
  );
  if (who.length) {
    push(
      "## Related pages",
      who.map((p) => `- [${clean(p.parent.name)}](/e/${p.parent.slug}), in WHO ${clean(shortBook(p.book))}`).join("\n")
    );
  }

  const blocks: ReviewBlock[] = blocksFromMarkdown(lines.join("\n\n"));
  return {
    source: { id: `default:${concept.slug}`, title: concept.name, authors: [], year: null },
    reviewed: "",
    blocks,
    sources,
  };
}

function distinct(list: string[]): string[] {
  const seen = new Set<string>();
  return list.filter((s) => {
    const k = s.toLowerCase();
    if (!s || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function distinctBy<T>(list: T[], key: (t: T) => string): T[] {
  const seen = new Set<string>();
  return list.filter((t) => (seen.has(key(t)) ? false : (seen.add(key(t)), true)));
}
