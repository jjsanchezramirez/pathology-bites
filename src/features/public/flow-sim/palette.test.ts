import { describe, expect, it } from "vitest";
import { colorFor, LINEAGES, lineageColor, recolored } from "./palette";

const of = (n: string) => LINEAGES.find((l) => l.color === lineageColor(n))?.name;

describe("lineageColor", () => {
  it.each([
    ["Lymphocytes", "Lymphocytes"],
    ["B cells", "B cells"],
    ["T cells (normal)", "T cells"],
    ["CD5+ Presumptive T cells", "T cells"],
    ["CD4+ T cells", "Kappa, CD4, TRBC1+, αβ"],
    ["CD8+ T cells", "Lambda, CD8, TRBC1−, γδ"],
    ["CD4+CD8+ T cells", "T cells"],
    ["CD8+ NK cells", "NK cells"],
    ["CD45 bright T cells", "T cells"],
    ["Abnormal B cells", "Abnormal"],
    ["Abnormal plasma cells", "Abnormal"],
    ["Normal plasma cells", "Plasma cells"],
    ["Lambda B cells", "Lambda, CD8, TRBC1−, γδ"],
    ["Kappa", "Kappa, CD4, TRBC1+, αβ"],
    ["TRBC1+ T cells", "Kappa, CD4, TRBC1+, αβ"],
    ["TRBC1- T cells", "Lambda, CD8, TRBC1−, γδ"],
    ["TCR gamma-delta T cells", "Lambda, CD8, TRBC1−, γδ"],
    ["αβ T cells", "Kappa, CD4, TRBC1+, αβ"],
    ["Monocytes", "Monocytes"],
    ["Monoblasts", "Immature or atypical monocytes"],
    ["Atypical monocytes", "Immature or atypical monocytes"],
    ["Hematogones", "Hematogones"],
    ["Lymphoblasts", "Lymphoblasts"],
    ["Blasts", "Blasts"],
    ["Neutrophils", "Granulocytes"],
    ["Eosinophils", "Eosinophils"],
    ["Basophils", "Basophils"],
    ["PDCs", "Plasmacytoid dendritic cells"],
    ["Plasmacytoid dendritic cells", "Plasmacytoid dendritic cells"],
  ])("%s", (name, lineage) => expect(of(name)).toBe(lineage));

  it("gives every population its own color", () => {
    expect(new Set(LINEAGES.map((l) => l.color)).size).toBe(LINEAGES.length);
  });

  it("never gives a step like CD3− the color of a lineage, nor the same tone twice in a row", () => {
    const first = colorFor("CD3−", []);
    const second = colorFor("CD56+", [first]);
    expect(LINEAGES.map((l) => l.color)).not.toContain(first);
    expect(second).not.toBe(first);
    expect(colorFor("NK cells", [first, second])).toBe(lineageColor("NK cells"));
  });

  it("leaves unknown names alone", () => expect(lineageColor("CD19 bright")).toBeUndefined());
});

describe("recolored", () => {
  const pop = (color: string) => ({ id: "x", name: "B cells", color, gates: [] });
  it("follows the name, unless the color was chosen by hand", () => {
    expect(recolored(pop(lineageColor("B cells")!), "T cells", [])).toBe(lineageColor("T cells"));
    expect(recolored(pop("#00a814"), "T cells", [])).toBe("#00a814");
  });
});
