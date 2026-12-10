// Which knowledge base pages carry a flow figure, and what each figure shows.
// The case data itself (gates, events) is on R2 under data/flow-sim/<caseId>/.

export interface FigureView {
  x: string;
  y: string;
  /** Show only the events of these populations; all events when absent. */
  only?: string[];
  /** Populations drawn again as large dots, for the few cells that would otherwise vanish. */
  big?: string[];
}

export interface FigureConfig {
  caseId: string;
  views: FigureView[];
  /** Colored populations, in legend order. */
  legend: { id: string; label: string }[];
  /** Short names for gate outlines, and a fixed corner where outlines would collide. */
  gates: Record<string, { label: string; corner?: "top-left" | "bottom-right" }>;
}

const B_CELLS = ["abnormal-b-cells", "kappa-b-cells-2", "kappa-b-cells"];

export const PAGE_FIGURES: Record<string, FigureConfig> = {
  "diffuse-large-b-cell-lymphoma-nos": {
    caseId: "lbcl",
    views: [
      { x: "FSC-A", y: "SSC-A" },
      { x: "CD45", y: "SSC-A" },
      { x: "CD19", y: "CD20" },
      { x: "CD10", y: "CD5" },
      { x: "CD5", y: "CD20" },
      // B cells only: other cells pick up light chain antibody and would hide them.
      { x: "Kappa", y: "Lambda", only: B_CELLS, big: ["kappa-b-cells-2", "kappa-b-cells"] },
    ],
    legend: [
      { id: "abnormal-b-cells", label: "Abnormal B cells" },
      { id: "cd5-presumptive-t-cells", label: "T cells" },
      { id: "kappa-b-cells-2", label: "Kappa" },
      { id: "kappa-b-cells", label: "Lambda" },
    ],
    gates: {
      lymphocytes: { label: "Lymphs" },
      "b-cells": { label: "B cells" },
      "cd5-presumptive-t-cells": { label: "T cells" },
      "abnormal-b-cells": { label: "Abnormal" },
      "kappa-b-cells-2": { label: "Kappa", corner: "bottom-right" },
      "kappa-b-cells": { label: "Lambda", corner: "top-left" },
    },
  },
};
