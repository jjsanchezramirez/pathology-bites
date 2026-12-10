import type { CaseDef, PanelDef } from "./types";

export interface LibraryCase {
  id: string;
  set: string;
  tubes: { id: string; events: number; channels: string[] }[];
}

/** Plots worth opening with, in order; a tube gets the ones it has both channels for. */
const STANDARD: [string, string][] = [
  ["CD45", "SSC-A"],
  ["FSC-A", "SSC-A"],
  ["CD38", "CD319"],
  ["CD38", "CD138"],
  ["CD45", "CD38"],
  ["CD45", "CD138"],
  ["CD19", "CD56"],
  ["CD27", "CD81"],
  ["CD117", "CD56"],
  ["Kappa", "Lambda"],
  ["CD19", "CD20"],
  ["CD5", "CD20"],
  ["CD10", "CD20"],
  ["CD3", "CD4"],
  ["CD4", "CD8"],
  ["CD34", "CD117"],
  ["CD13", "CD33"],
  ["HLA-DR", "CD34"],
];

const NOT_MARKERS = /^(FSC|SSC)-|^Time$/i;

function defaultPanels(channels: string[]): PanelDef[] {
  const has = new Set(channels);
  const panels = STANDARD.filter(([x, y]) => has.has(x) && has.has(y)).map(([x, y]) => ({ x, y }));
  // Every marker gets onto at least one plot: leftovers are shown against side scatter.
  const plotted = new Set(panels.flatMap((p) => [p.x, p.y]));
  const rest = channels.filter((c) => !NOT_MARKERS.test(c) && !plotted.has(c));
  return [...panels, ...rest.map((x) => ({ x, y: has.has("SSC-A") ? "SSC-A" : channels[0] }))];
}

/** "case-6e2717996666" -> "Case 6E2717". */
export const caseName = (id: string) => `Case ${id.replace(/^case-/, "").slice(0, 6).toUpperCase()}`;

/** An exported case with no gates yet: every event, standard plots. */
export function caseFromEntry(c: LibraryCase): CaseDef {
  return {
    id: c.id,
    title: caseName(c.id),
    tubes: c.tubes.map((t, i) => {
      const markers = t.channels.filter((m) => !NOT_MARKERS.test(m));
      return {
        id: t.id,
        label: `Tube ${i + 1} · ${markers.join(", ")}`,
        dataUrl: `/data/flow-sim/${c.id}/${t.id}`,
        populations: [],
        panels: defaultPanels(t.channels),
        show: [],
      };
    }),
  };
}
