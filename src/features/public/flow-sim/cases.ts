import type { CaseDef } from "./types";

export const LBCL_56: CaseDef = {
  id: "lbcl-56",
  title: "Large B-cell lymphoma",
  dataUrl: "/data/flow-sim/lbcl-56",
  plots: [
    { x: "SSC-A", y: "CD45" },
    { x: "CD19", y: "CD20" },
    { x: "FSC-A", y: "SSC-A" },
  ],
  show: ["large", "small", "tcell"],
  populations: [
    { id: "lymph", name: "Lymphocytes", color: "#2563eb", x: "SSC-A", y: "CD45",
      poly: [[0.0, 0.38], [0.0, 0.74], [0.3, 0.74], [0.3, 0.38]], note: "CD45 bright, low side scatter" },
    { id: "tcell", name: "T cells (normal)", color: "#16a34a", parent: "lymph", x: "CD5", y: "CD20",
      poly: [[0.55, 0.0], [0.55, 0.32], [0.78, 0.34], [0.95, 0.3], [0.95, 0.0]], note: "CD5 positive, CD20 negative" },
    { id: "b", name: "B cells", color: "#dc2626", parent: "lymph", x: "CD19", y: "CD20",
      poly: [[0.25, 0.5], [0.28, 0.92], [0.92, 0.92], [0.92, 0.5]], note: "CD19 and CD20 positive" },
      { id: "large", name: "Large B cells", color: "#ea580c", parent: "b", x: "FSC-A", y: "SSC-A",
      poly: [[0.42, 0.0], [0.42, 0.8], [1.0, 0.8], [1.0, 0.0]], note: "B cells with high forward scatter" },
    { id: "small", name: "Small B cells (comparison)", color: "#7c3aed", parent: "b", x: "FSC-A", y: "SSC-A",
      poly: [[0.1, 0.0], [0.1, 0.5], [0.36, 0.5], [0.36, 0.0]], note: "B cells with low forward scatter" },
  ],
};
