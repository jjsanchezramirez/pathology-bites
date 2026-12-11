import type { SourceRef } from "../../lib/types";

export function article(a: { pmid: string; title: string; journal: string; year: number; doi: string | null }): SourceRef {
  return {
    id: a.pmid,
    kind: "article",
    publisher: null,
    title: a.title,
    book: null,
    edition: null,
    year: a.year,
    journal: a.journal,
    pmid: a.pmid,
    doi: a.doi,
    url: null,
  };
}

export function whoChapter(id: string, title: string, book: string, url: string): SourceRef {
  return { id, kind: "classification_chapter", publisher: "IARC", title, book, edition: 5, year: 2024, journal: null, pmid: null, doi: null, url };
}

export const WHO_HAEM5 = article({
  pmid: "35732829",
  title: "The 5th edition of the World Health Organization Classification of Haematolymphoid Tumours: Lymphoid Neoplasms",
  journal: "Leukemia",
  year: 2022,
  doi: "10.1038/s41375-022-01620-2",
});
