import { describe, expect, it } from "vitest";
import { defaultPanels } from "./library";

const SCATTER = ["FSC-A", "FSC-H", "FSC-W", "SSC-A", "SSC-H", "SSC-W"];
const plots = (markers: string) =>
  defaultPanels([...SCATTER, ...markers.split(" "), "Time"]).map((p) => `${p.y} vs ${p.x}`);

const TUBES = {
  T: "CD4 CD7 CD5 CD2 CD56 CD8 CD3 CD45 CD14",
  TRBC1: "TCR-αβ TRBC1 TCR-γδ CD2 CD16+57 CD5 CD8 CD7 CD45 CD56 CD4 CD3",
  NK: "CD57 CD52 CD7 CD16 CD2 CD3 CD45 CD56",
  B: "Kappa Lambda CD23 CD5 CD10 CD200 CD20 FMC7 CD45 CD19",
  "B with CD38": "CD19 CD25 CD5 CD103 CD20 CD138 CD45 CD38",
  "B with 7-AAD": "CD19 7-AAD CD5 CD20 CD45",
  plasma: "Lambda CD319 CD19 CD27 Kappa CD56 CD81 CD117 CD45 CD38",
  myeloid: "CD36 CD34 CD15 CD123 CD33 CD64 HLA-DR CD117 CD45 CD14",
  PNH: "FLAER CD15 CD19 CD24 CD33 CD45 CD14",
  isotype: "MIG PE-A APC-A CD45",
};

describe("the plots a tube opens with", () => {
  it.each(Object.entries(TUBES))("%s: scatter first, every marker plotted, none twice", (_, m) => {
    const all = plots(m);
    expect(all.slice(0, 3)).toEqual(["FSC-H vs FSC-A", "SSC-A vs FSC-A", "SSC-A vs CD45"]);
    expect(new Set(all).size).toBe(all.length);
    const shown = new Set(all.flatMap((p) => p.split(" vs ")));
    for (const marker of m.split(" ")) expect(shown).toContain(marker);
  });

  it.each<[keyof typeof TUBES, string[]]>([
    ["T", ["CD2 vs CD3", "CD5 vs CD3", "CD7 vs CD3", "CD56 vs CD3", "CD4 vs CD8"]],
    ["TRBC1", ["TRBC1 vs CD3", "TRBC1 vs CD4", "TRBC1 vs CD8"]],
    ["NK", ["CD16 vs CD3", "CD16 vs CD57", "CD56 vs CD57", "CD52 vs CD3"]],
    ["B", ["CD19 vs CD20", "Kappa vs Lambda", "CD5 vs CD10", "CD200 vs CD19"]],
    ["B with CD38", ["CD38 vs CD19", "CD38 vs CD20"]],
    ["plasma", ["CD56 vs CD19", "CD27 vs CD38", "CD81 vs CD38"]],
    [
      "myeloid",
      [
        "CD45 vs CD36",
        "SSC-A vs CD34",
        "SSC-A vs CD117",
        "CD14 vs CD64",
        "CD33 vs CD64",
        "CD36 vs CD64",
        "CD123 vs HLA-DR",
        "CD117 vs HLA-DR",
      ],
    ],
    ["B with 7-AAD", ["SSC-A vs 7-AAD", "CD5 vs CD19"]],
    ["PNH", ["FLAER vs CD24", "FLAER vs CD14", "SSC-A vs CD15"]],
    ["isotype", ["SSC-A vs MIG"]],
  ])("%s: has its key plots", (tube, expected) => {
    expect(plots(TUBES[tube])).toEqual(expect.arrayContaining(expected));
  });
});
