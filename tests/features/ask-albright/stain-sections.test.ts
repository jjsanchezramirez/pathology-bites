import { describe, expect, it } from "vitest";
import {
  labelStainSections,
  splitStainList,
  startsStain,
} from "@/features/user/ask-albright/lib/stain-sections";

// PathologyOutlines DFSP page as PathTalk returns it (2026-12-04): the answer model listed CD31,
// ERG and AE1/AE3 as positive because the SMA note ran into them.
const DFSP =
  "lesion on abdomen Positive stains CD34: may be diminished / absent with fibrosarcomatous transformation " +
  "Vimentin p53: with fibrosarcomatous transformation (Am J Surg Pathol 2006;30:436) Fontana-Masson (Bednar tumor) " +
  "Negative stains Factor XIIIa S100, HMB45, MelanA, Fontana-Masson: usually negative but positive in dendritic " +
  "melanocytic cells in pigmented DFSP (Bednar tumor) Desmin Smooth muscle actin: positive in the context of myoid " +
  "differentiation CD31 ERG AE1 / AE3 Prussian blue Reference: J Cutan Pathol 1996;23:30 Electron microscopy description " +
  "Ultrastructural features are compatible with fibroblasts";

/** The tag on the piece that names `stain`. */
function tagOf(out: string, stain: string): string | undefined {
  return out
    .split(/\]; |\]\. |Positive stains:|Negative stains:/)
    .find((p) => p.includes(stain))
    ?.match(/\[(positive|negative)\]?\s*$/)?.[1];
}

describe("labelStainSections", () => {
  const out = labelStainSections(DFSP);

  it("tags the stains after an inline 'positive in …' note as negative", () => {
    expect(tagOf(out, "CD31")).toBe("negative");
    expect(tagOf(out, "ERG")).toBe("negative");
    expect(tagOf(out, "AE1 / AE3")).toBe("negative");
    expect(tagOf(out, "Prussian blue")).toBe("negative");
  });

  it("keeps the note with its own stain", () => {
    expect(out).toContain(
      "Smooth muscle actin: positive in the context of myoid differentiation [negative]"
    );
  });

  it("gives a note only to the stain right before it", () => {
    expect(out).toContain("Factor XIIIa S100, HMB45, MelanA [negative]");
    expect(out).toContain(
      "Fontana-Masson: usually negative but positive in dendritic melanocytic cells in pigmented DFSP (Bednar tumor) [negative]"
    );
  });

  it("tags the positive list", () => {
    expect(tagOf(out, "CD34")).toBe("positive");
    expect(tagOf(out, "Vimentin")).toBe("positive");
  });

  it("stops at the reference line and leaves the rest of the page alone", () => {
    expect(out).toContain("Reference: J Cutan Pathol 1996;23:30 Electron microscopy description");
    expect(out.startsWith("lesion on abdomen Positive stains:")).toBe(true);
  });

  it("leaves text without stain lists unchanged", () => {
    const plain =
      "CD34 is typically diffusely positive in cases of dermatofibrosarcoma protuberans.";
    expect(labelStainSections(plain)).toBe(plain);
  });
});

describe("splitStainList", () => {
  it("does not end a note at a citation, a percentage or inside parentheses", () => {
    expect(splitStainList("p53: in 30% (Mod Pathol 2018;31:1683) of cases CD31")).toEqual([
      "p53: in 30% (Mod Pathol 2018;31:1683) of cases",
      "CD31",
    ]);
  });
});

describe("startsStain", () => {
  it("knows stains from names that only look like them", () => {
    for (const t of ["CD31", "AE1", "p53", "S100,", "ERG", "Desmin", "D2-40"])
      expect(startsStain(t)).toBe(true);
    for (const t of ["30%", "2006;30:436)", "DFSP", "cells", "(Bednar"])
      expect(startsStain(t)).toBe(false);
  });
});
