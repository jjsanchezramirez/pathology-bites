import { describe, expect, it } from "vitest";

import {
  bookTitle,
  conceptHref,
  firstSentence,
  frequencyText,
  imageCredit,
  plainText,
  selectExcerpts,
  sourceFigure,
  sourceFrequency,
  sourceLabel,
} from "./format";
import type { FactCore, FactSource, RawExcerpt, SourceRef } from "./types";

describe("firstSentence", () => {
  it("stops at the first sentence end, keeping citation markers", () => {
    expect(
      firstSentence(
        "SS may occur at any age and is equally distributed between the sexes {12409719}. Most occur in young adults."
      )
    ).toBe("SS may occur at any age and is equally distributed between the sexes {12409719}.");
  });

  it("does not end a sentence on a short abbreviation", () => {
    expect(firstSentence("SS. Synovial sarcoma is a sarcoma of young adults. More.")).toBe(
      "SS. Synovial sarcoma is a sarcoma of young adults."
    );
  });

  it("never leaves a citation marker half-open", () => {
    const s = firstSentence(
      `Patients' 5-year survival approaches 100% ${"x ".repeat(90)}[[Wang T, Askan G, Adsay V, et al.`
    );
    expect(s).not.toContain("[[");
    expect(s.endsWith("…")).toBe(true);
  });

  it("clamps a long sentence at a word boundary", () => {
    const s = firstSentence("word ".repeat(100));
    expect(s.length).toBeLessThanOrEqual(240);
    expect(s.endsWith("…")).toBe(true);
  });
});

describe("plainText", () => {
  it("drops PMID and book markers", () => {
    expect(plainText("Positive {123; 456} in most [[Smith. Book. 2017.]] cases.")).toBe(
      "Positive in most cases."
    );
  });
});

describe("bookTitle", () => {
  it("drops the outdated-volume note", () => {
    expect(bookTitle("Digestive System Tumours (5th ed. Volume outdated, new edition available)")).toBe(
      "Digestive System Tumours (5th ed.)"
    );
  });
});

const fact = (over: Partial<FactCore>): FactCore => ({
  kind: "test_result",
  alternative: false,
  objects: null,
  result: "positive",
  frequency: "usually",
  frequency_stated: true,
  number_stated: false,
  pooled_positive: null,
  pooled_total: null,
  pooled_pct: null,
  basis: "statements",
  pct_low_seen: null,
  pct_high_seen: null,
  n_sources: 1,
  intensity: null,
  conflicting: false,
  ...over,
});

describe("frequencyText", () => {
  it("says 'reported' when no source gave a number", () => {
    expect(frequencyText(fact({}))).toEqual({ word: "reported", figure: null });
  });

  it("shows the word and the stated range when a number was given", () => {
    expect(frequencyText(fact({ number_stated: true, pct_low_seen: 80, pct_high_seen: 95 }))).toEqual({
      word: "usually",
      figure: "80%–95%",
    });
  });

  it("prefers pooled case counts", () => {
    expect(
      frequencyText(fact({ number_stated: true, pooled_positive: 17, pooled_total: 52, pct_low_seen: 67 }))
        .figure
    ).toBe("17/52 cases");
  });

  it("says 'up to' when the only % stated is an upper bound", () => {
    expect(
      frequencyText(fact({ number_stated: true, frequency: "often", pct_low_seen: null, pct_high_seen: 67 }))
    ).toEqual({ word: "often", figure: "up to 67%" });
  });

  it("shows a lone lower bound as its number, since the extraction does not mark one reliably", () => {
    expect(frequencyText(fact({ number_stated: true, pct_low_seen: 90, pct_high_seen: null })).figure).toBe("90%");
  });
});

describe("sourceFigure", () => {
  const line: FactSource = {
    source: {
      id: "s",
      kind: "classification_chapter",
      publisher: "WHO/IARC",
      title: "Example tumour",
      book: null,
      edition: null,
      year: null,
      journal: null,
      pmid: null,
      doi: null,
      url: null,
    },
    result: "present",
    frequency: null,
    pct_low: null,
    pct_high: null,
    n_positive: null,
    n_total: null,
    pattern: null,
    intensity: null,
    quote: null,
    pmids: [],
  };

  it("reads an upper bound as one: 'as many as two thirds' is up to 67%, not 67%", () => {
    expect(sourceFigure({ ...line, pct_high: 67 })).toBe("up to 67%");
  });

  it("keeps a point value and a range as printed", () => {
    expect(sourceFigure({ ...line, pct_low: 55, pct_high: 55 })).toBe("55%");
    expect(sourceFigure({ ...line, pct_low: 10, pct_high: 15 })).toBe("10%–15%");
  });

  it("shows a lone lower bound as its number", () => {
    expect(sourceFigure({ ...line, pct_low: 90 })).toBe("90%");
  });

  it("puts case counts first", () => {
    expect(sourceFigure({ ...line, n_positive: 3, n_total: 6, pct_low: 50, pct_high: 50 })).toBe("3/6 cases · 50%");
  });

  it("returns null when the source gave no number", () => {
    expect(sourceFigure(line)).toBeNull();
  });
});

describe("sourceFrequency", () => {
  // one sentence behind a fact; `frequency` is the word our extractor read from it
  const sentence: FactSource = {
    source: {
      id: "s",
      kind: "web_page",
      publisher: "PathologyOutlines",
      title: "Example tumour",
      book: null,
      edition: null,
      year: null,
      journal: null,
      pmid: null,
      doi: null,
      url: null,
    },
    result: "positive",
    frequency: "usually",
    pct_low: null,
    pct_high: null,
    n_positive: null,
    n_total: null,
    pattern: null,
    intensity: null,
    quote: "An example sentence that gives no number.",
    pmids: [],
  };

  it("leaves out the word when that source gave no number", () => {
    expect(sourceFrequency(sentence)).toBeNull();
  });

  it("keeps the word beside the source's own percentage", () => {
    expect(sourceFrequency({ ...sentence, frequency: "sometimes", pct_low: 10, pct_high: 15 })).toBe("sometimes");
  });

  it("keeps the word beside the source's own case counts, a count of zero included", () => {
    expect(
      sourceFrequency({ ...sentence, result: "negative", frequency: "never", n_positive: 0, n_total: 11 })
    ).toBe("never");
  });

  it("keeps the word beside an upper bound, which is a number too", () => {
    expect(sourceFrequency({ ...sentence, frequency: "sometimes", pct_high: 20 })).toBe("sometimes");
  });
});

describe("selectExcerpts", () => {
  const raw = (topic: string, body: string, chapter: string): RawExcerpt => ({
    topic,
    label: topic,
    chapter_id: chapter,
    book: "Soft Tissue and Bone Tumours (6th ed.)",
    edition: 6,
    year: null,
    url: null,
    heading: null,
    body,
    n_passages: 1,
    n_citations: 0,
  });

  it("drops repeated sentences and caps each section", () => {
    const same = "Synovial sarcoma is a monomorphic spindle cell sarcoma of young adults.";
    const out = selectExcerpts(
      [
        raw("definition", same, "a"),
        raw("definition", same, "b"),
        raw("site", "The majority arise in the deep soft tissue of the extremities.", "a"),
        raw("site", "Head and neck examples arise in the parapharyngeal space mostly.", "b"),
        raw("site", "Thoracic examples arise in the pleura and lung parenchyma usually.", "c"),
        raw("site", "Gastrointestinal examples arise in the stomach wall most often.", "d"),
      ],
      3
    );
    expect(out.filter((x) => x.topic === "definition")).toHaveLength(1);
    expect(out.filter((x) => x.topic === "site")).toHaveLength(3);
  });
});

describe("sourceLabel", () => {
  const base: SourceRef = {
    id: "x",
    kind: "classification_chapter",
    publisher: "WHO/IARC",
    title: "Synovial sarcoma",
    book: "Soft Tissue and Bone Tumours (6th ed.)",
    edition: 6,
    year: null,
    journal: null,
    pmid: null,
    doi: null,
    url: "https://tumourclassification.iarc.who.int/chaptercontent/87/121",
  };

  it("names a WHO chapter by its volume and links the chapter", () => {
    expect(sourceLabel(base)).toEqual({
      text: "WHO Soft Tissue and Bone Tumours (6th ed.)",
      href: base.url,
    });
  });

  it("links an article to PubMed", () => {
    expect(
      sourceLabel({ ...base, kind: "article", publisher: null, journal: "Am J Surg Pathol", year: 2019, pmid: "123", url: null })
        .href
    ).toBe("https://pubmed.ncbi.nlm.nih.gov/123/");
  });
});

describe("conceptHref", () => {
  it("sends a gene to /g/<name> and anything else to /m/<slug>", () => {
    expect(conceptHref({ kind: "gene", name: "KIT", slug: "kit" })).toBe("/g/KIT");
    expect(conceptHref({ kind: "gene", name: "NKX2-2/x", slug: "nkx" })).toBe("/g/NKX2-2%2Fx");
    expect(conceptHref({ kind: "antibody", name: "CD117", slug: "cd117" })).toBe("/m/cd117");
    expect(conceptHref({ kind: "alteration", name: "KIT mutation", slug: "kit-mutation" })).toBe(
      "/m/kit-mutation"
    );
  });
});

describe("imageCredit", () => {
  it("cuts a mangled link to its host, without www", () => {
    expect(imageCredit("pecan.stjude.cloud:histology:sample:SJMPNST009089_D1")).toBe("pecan.stjude.cloud");
    expect(
      imageCredit(
        "www.virtualpathology.leeds.ac.uk:slides:library:view.php?path=%2FResearch_4%2F235594.svs"
      )
    ).toBe("virtualpathology.leeds.ac.uk");
    expect(imageCredit("pathpresenter.net:public:case?token=c84946e6#")).toBe("pathpresenter.net");
    expect(imageCredit("recutclub.com")).toBe("recutclub.com");
  });
  it("keeps names, handles and citations as they are", () => {
    expect(imageCredit("Recut Club")).toBe("Recut Club");
    expect(imageCredit("@OralWeird")).toBe("@OralWeird");
    expect(imageCredit("Juan Jose Sanchez Ramirez, MD - UIHC")).toBe("Juan Jose Sanchez Ramirez, MD - UIHC");
    expect(imageCredit("Gupta S, Lieberman D. Recommendations. Gastrointest Endosc. 2020;91(3):463.")).toBe(
      "Gupta S, Lieberman D. Recommendations. Gastrointest Endosc. 2020;91(3):463."
    );
  });
  it("credits nothing for the library itself or an empty title", () => {
    expect(imageCredit("Pathology Bites image library")).toBeNull();
    expect(imageCredit(null)).toBeNull();
    expect(imageCredit("  ")).toBeNull();
  });
});
