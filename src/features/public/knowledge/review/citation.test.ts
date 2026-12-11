import { describe, expect, it } from "vitest";

import { displayName, formatCitation, formatRis, parsePerson } from "./citation";

const c = {
  authors: ["Sanchez Ramirez, Juan Jose"],
  title: "Diffuse large B-cell lymphoma, NOS",
  reviewed: "2026-12-08",
  url: "https://www.pathologybites.com/e/diffuse-large-b-cell-lymphoma-nos",
  accessed: new Date(2026, 11, 9),
};

describe("names", () => {
  it("keeps a two-word family name written as Family, Given", () => {
    expect(parsePerson("Sanchez Ramirez, Juan Jose")).toEqual({ family: "Sanchez Ramirez", given: "Juan Jose" });
    expect(displayName("Sanchez Ramirez, Juan Jose")).toBe("Juan Jose Sanchez Ramirez");
  });
  it("takes the last word as the family name without a comma", () => {
    expect(parsePerson("Jane Q Public")).toEqual({ family: "Public", given: "Jane Q" });
  });
});

describe("formatCitation", () => {
  it("AMA", () => {
    expect(formatCitation("ama", c)).toBe(
      "Sanchez Ramirez JJ. Diffuse large B-cell lymphoma, NOS. Pathology Bites. Updated December 8, 2026. Accessed December 9, 2026. " +
        c.url
    );
  });
  it("APA", () => {
    expect(formatCitation("apa", c)).toBe(
      `Sanchez Ramirez, J. J. (2026, December 8). Diffuse large B-cell lymphoma, NOS. Pathology Bites. ${c.url}`
    );
  });
  it("Vancouver", () => {
    expect(formatCitation("vancouver", c)).toBe(
      `Sanchez Ramirez JJ. Diffuse large B-cell lymphoma, NOS [Internet]. Pathology Bites; 2026 Dec 8 [cited 2026 Dec 9]. Available from: ${c.url}`
    );
  });
  it("BibTeX", () => {
    const b = formatCitation("bibtex", c);
    expect(b).toContain("@misc{sanchezramirez2026diffuse,");
    expect(b).toContain("author = {Sanchez Ramirez, Juan Jose}");
  });
  it("RIS", () => {
    expect(formatRis(c)).toContain("AU  - Sanchez Ramirez, Juan Jose\r\n");
  });
});
