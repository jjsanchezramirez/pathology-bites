import { describe, expect, it } from "vitest";
import {
  labelCutDifferential,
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

// PathTalk's breast myofibroblastoma chunk (2026-12-04): it opens inside the differential list, on
// spindle cell carcinoma's profile with its name cut off, and the model gave that profile as
// myofibroblastoma's.
const MFB =
  "Presence of in situ carcinoma supports malignant process Cytokeratin and p63 positive, CD34 negative " +
  "Fibromatosis: Long, sweeping fascicles CD34 negative, nuclear expression of beta catenin " +
  "Nodular fasciitis: Loose storiform proliferation of bland spindle cells CD34 and desmin negative " +
  "Solitary fibrous tumor: STAT6 positive Additional references WHO Classification of Tumours Editorial Board";

describe("labelCutDifferential", () => {
  const out = labelCutDifferential(MFB, "myofibroblastoma");

  it("gives a chunk cut inside the differential list its heading back", () => {
    expect(
      out.startsWith(
        "Differential diagnosis (each entry is a different diagnosis, not myofibroblastoma):"
      )
    ).toBe(true);
  });

  it("drops text before the first entry, whose diagnosis was cut off", () => {
    expect(out).not.toContain("Cytokeratin and p63 positive");
    expect(out).toContain("not myofibroblastoma): Fibromatosis: Long, sweeping fascicles");
  });

  it("reads joined chunks one at a time", () => {
    const joined = labelCutDifferential(
      `Definition Benign spindle cell tumour … ${MFB}`,
      "myofibroblastoma"
    );
    expect(
      joined.startsWith("Definition Benign spindle cell tumour … Differential diagnosis (")
    ).toBe(true);
  });

  it("leaves a chunk alone when its heading is still there or it is not a differential", () => {
    const withHeading = `Positive stains CD34 Desmin Differential diagnosis Fibromatosis: CD34 negative Nodular fasciitis: x Additional references y`;
    expect(labelCutDifferential(withHeading, "myofibroblastoma")).toBe(withHeading);
    const report = "Breast, core needle biopsy: Myofibroblastoma Additional references WHO";
    expect(labelCutDifferential(report, "myofibroblastoma")).toBe(report);
    expect(labelCutDifferential("CD34 and desmin positive.", "myofibroblastoma")).toBe(
      "CD34 and desmin positive."
    );
  });
});
