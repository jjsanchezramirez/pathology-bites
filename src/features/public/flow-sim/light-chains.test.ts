import { describe, expect, it } from "vitest";
import { lightChainPanels } from "./light-chains";

const pops = ["Lymphocytes", "B cells", "T cells", "Abnormal plasma cells", "Lambda B cells", "CD5+ B-cells"].map(
  (name) => ({ id: name, name, color: "", gates: [] })
);
const sources = (panels: { source?: string }[]) => panels.map((p) => p.source);

describe("lightChainPanels", () => {
  it("covers B cell and plasma cell populations, not their light-chain subsets", () => {
    expect(sources(lightChainPanels(pops, [], ["Kappa", "Lambda"]))).toEqual([
      "B cells",
      "Abnormal plasma cells",
      "CD5+ B-cells",
    ]);
  });

  it("skips a population that already has the plot, either way round", () => {
    const panels = [{ x: "Lambda", y: "Kappa", source: "B cells" }];
    expect(sources(lightChainPanels(pops, panels, ["Kappa", "Lambda"]))).not.toContain("B cells");
  });

  it("adds no second plot once one of its axes was switched", () => {
    const panels = [{ x: "CD19", y: "Kappa", source: "B cells" }];
    expect(sources(lightChainPanels(pops, panels, ["Kappa", "Lambda", "CD19"]))).not.toContain("B cells");
  });

  it("needs both channels", () => {
    expect(lightChainPanels(pops, [], ["Kappa", "CD19"])).toEqual([]);
  });
});
