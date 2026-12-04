import { describe, it, expect } from "vitest";
import {
  type MarkerConcept,
  type MarkerName,
  buildMarkerGroups,
  nameVariants,
  namedBy,
} from "@/features/user/ask-albright/lib/synonyms";

// Shaped like kb_next rows (Dec 2026): antibodies carry one name; proteins
// carry the HGNC symbol, common name and aliases.
const C: Record<string, MarkerConcept> = {
  ttf1Ab: { id: "ttf1Ab", slug: "ttf-1", name: "TTF-1", kind: "antibody" },
  nkx21: { id: "nkx21", slug: "protein-nkx2-1", name: "NKX2-1", kind: "protein" },
  ttf1Wrong: { id: "ttf1Wrong", slug: "protein-ttf1", name: "TTF1", kind: "protein" },
  emaAb: { id: "emaAb", slug: "ema", name: "EMA", kind: "antibody" },
  muc1: { id: "muc1", slug: "protein-muc1", name: "MUC1", kind: "protein" },
  etfa: { id: "etfa", slug: "protein-etfa", name: "ETFA", kind: "protein" },
  kit: { id: "kit", slug: "protein-kit", name: "KIT", kind: "protein" },
  cd117Ab: { id: "cd117Ab", slug: "cd117", name: "CD117", kind: "antibody" },
  d240Ab: { id: "d240Ab", slug: "d2-40", name: "D2-40", kind: "antibody" },
  pdpn: { id: "pdpn", slug: "protein-pdpn", name: "PDPN", kind: "protein" },
};
const n = (concept_id: string, name: string, name_type = "abbreviation"): MarkerName => ({
  concept_id,
  name,
  name_type,
});
const NAMES: MarkerName[] = [
  n("ttf1Ab", "TTF-1", "preferred"),
  n("nkx21", "NKX2-1", "preferred"),
  n("nkx21", "NK2 homeobox 1", "common"),
  n("nkx21", "TTF-1"),
  n("nkx21", "TTF1"),
  n("ttf1Wrong", "TTF1", "preferred"),
  n("emaAb", "EMA", "preferred"),
  n("muc1", "MUC1", "preferred"),
  n("muc1", "EMA"),
  n("muc1", "ADMCKD"),
  n("muc1", "PEM"),
  n("etfa", "ETFA", "preferred"),
  n("etfa", "EMA"),
  n("kit", "KIT", "preferred"),
  n("kit", "CD117"),
  n("kit", "SCFR"),
  n("cd117Ab", "CD117", "preferred"),
  n("d240Ab", "D2-40", "preferred"),
  n("pdpn", "PDPN", "preferred"),
  n("pdpn", "podoplanin", "common"),
  n("pdpn", "D2-40"),
  n("pdpn", "Gp38"),
];

describe("nameVariants / namedBy", () => {
  it("spells a word the ways sources do", () => {
    expect(nameVariants("TTF1")).toEqual(["TTF1", "TTF-1"]);
    expect(nameVariants("D2-40")).toEqual(["D2-40", "D240"]);
  });
  it("needs a capital or digit for abbreviations and short names", () => {
    expect(namedBy("IN", "abbreviation", ["what", "in"])).toBe(false);
    expect(namedBy("MET", "preferred", ["criteria", "met"])).toBe(false);
    expect(namedBy("EMA", "preferred", ["ema"])).toBe(false);
    expect(namedBy("EMA", "preferred", ["EMA"])).toBe(true);
    expect(namedBy("podoplanin", "common", ["podoplanin"])).toBe(true);
    expect(namedBy("TTF-1", "abbreviation", ["TTF1"])).toBe(true);
  });
});

describe("buildMarkerGroups", () => {
  it("joins the TTF-1 antibody and NKX2-1, never the termination factor TTF1", () => {
    const groups = buildMarkerGroups(
      ["Which", "tumours", "are", "TTF-1", "positive"],
      [C.ttf1Ab, C.nkx21, C.ttf1Wrong],
      NAMES,
      new Set(["ttf1Ab", "nkx21"])
    );
    expect(groups).toHaveLength(1);
    expect(groups[0]).toMatchObject({ name: "TTF-1", id: "ttf1Ab", slug: "ttf-1" });
    expect(groups[0].ids).toEqual(["ttf1Ab", "nkx21"]);
    expect(groups[0].aliases).toEqual(["TTF-1", "NKX2-1"]);
  });

  it("keeps EMA with MUC1 but not ETFA, and drops MUC1's stray HGNC aliases", () => {
    const groups = buildMarkerGroups(
      ["EMA"],
      [C.emaAb, C.muc1, C.etfa],
      NAMES,
      new Set(["emaAb", "muc1"])
    );
    expect(groups).toHaveLength(1);
    expect(groups[0].ids).toEqual(["emaAb", "muc1"]);
    expect(groups[0].aliases).toEqual(["EMA", "MUC1"]);
  });

  it("joins KIT to the CD117 antibody, and orders groups by the question", () => {
    const groups = buildMarkerGroups(
      ["D2-40", "and", "KIT"],
      [C.kit, C.cd117Ab, C.d240Ab, C.pdpn],
      NAMES,
      new Set(["kit", "cd117Ab", "d240Ab"])
    );
    expect(groups.map((g) => g.name)).toEqual(["D2-40", "CD117"]);
    expect(groups[0].aliases).toEqual(["D2-40", "PDPN", "podoplanin"]);
    expect(groups[1].aliases).toEqual(["CD117", "KIT"]);
    expect(groups[1].ids?.sort()).toEqual(["cd117Ab", "kit"]);
  });

  it("drops a protein with no stain facts and no antibody alias", () => {
    expect(buildMarkerGroups(["TTF1"], [C.ttf1Wrong], NAMES, new Set())).toEqual([]);
  });
});
