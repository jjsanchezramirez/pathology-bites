import type { CaseDef, PopDef } from "./types";

// PLACEHOLDER gates: the owner gates every real case (Author mode → Copy case JSON → paste here).
const lymph: PopDef = {
  id: "lymph",
  name: "Lymphocytes",
  color: "#2563eb",
  gates: [{ x: "CD45", y: "SSC-A", poly: [[0.38, 0.0], [0.74, 0.0], [0.74, 0.3], [0.38, 0.3]] }],
  note: "CD45 bright, low side scatter",
};
const b: PopDef = {
  id: "b",
  name: "B cells",
  color: "#dc2626",
  parent: "lymph",
  gates: [{ x: "CD19", y: "CD20", poly: [[0.25, 0.5], [0.28, 0.92], [0.92, 0.92], [0.92, 0.5]] }],
  note: "CD19 and CD20 positive",
};
const tcell: PopDef = {
  id: "tcell",
  name: "T cells (normal)",
  color: "#16a34a",
  parent: "lymph",
  gates: [{ x: "CD5", y: "CD20", poly: [[0.55, 0.0], [0.55, 0.32], [0.78, 0.34], [0.95, 0.3], [0.95, 0.0]] }],
  note: "CD5 positive, CD20 negative",
};

export const LBCL: CaseDef = {
  id: "lbcl",
  title: "Large B-cell lymphoma",
  placeholder: true,
  tubes: [
    {
      id: "tube1",
      label: "Tube 1 · κ/λ, CD5, CD10, CD200, FMC7",
      dataUrl: "/data/flow-sim/lbcl/tube1",
      show: ["b", "tcell"],
      populations: [
        lymph,
        b,
        tcell,
        {
          id: "large",
          name: "Large B cells",
          color: "#ea580c",
          parent: "b",
          gates: [{ x: "FSC-A", y: "SSC-A", poly: [[0.42, 0.0], [0.42, 0.8], [1.0, 0.8], [1.0, 0.0]] }],
          note: "B cells with high forward scatter",
        },
        {
          id: "small",
          name: "Small B cells (comparison)",
          color: "#7c3aed",
          parent: "b",
          gates: [{ x: "FSC-A", y: "SSC-A", poly: [[0.1, 0.0], [0.1, 0.5], [0.36, 0.5], [0.36, 0.0]] }],
          note: "B cells with low forward scatter",
        },
      ],
      panels: [
        { x: "CD45", y: "SSC-A" },
        { x: "FSC-A", y: "SSC-A" },
        { x: "CD19", y: "CD20", source: "lymph" },
        { x: "CD5", y: "CD20", source: "lymph" },
        { x: "FSC-A", y: "SSC-A", source: "b" },
        { x: "Kappa", y: "Lambda", source: "b" },
        { x: "CD10", y: "CD5", source: "b" },
        { x: "CD200", y: "FMC7", source: "b" },
      ],
    },
    {
      id: "tube2",
      label: "Tube 2 · CD25, CD103, CD38, CD138",
      dataUrl: "/data/flow-sim/lbcl/tube2",
      show: ["b", "tcell"],
      populations: [lymph, b, tcell],
      panels: [
        { x: "CD45", y: "SSC-A" },
        { x: "FSC-A", y: "SSC-A" },
        { x: "CD19", y: "CD20", source: "lymph" },
        { x: "CD5", y: "CD20", source: "lymph" },
        { x: "CD25", y: "CD103", source: "b" },
        { x: "CD38", y: "CD138", source: "b" },
      ],
    },
  ],
};

export const CASES: CaseDef[] = [LBCL];
