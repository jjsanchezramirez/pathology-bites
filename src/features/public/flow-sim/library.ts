import type { CaseDef, PanelDef } from "./types";

export interface LibraryCase {
  id: string;
  tubes: { id: string; channels: string[] }[];
}

/** A case as /api/admin/flow lists it. */
export interface FlowCase extends LibraryCase {
  title: string;
  /** Gated populations, over all tubes. */
  populations: number;
  /** ISO time of the last save; null when nothing was saved yet. */
  savedAt: string | null;
}

export async function fetchFlowCases(): Promise<FlowCase[]> {
  const r = await fetch("/api/admin/flow", { cache: "no-store" });
  if (!r.ok) throw new Error(`flow cases: ${r.status}`);
  return r.json();
}

export async function deleteFlowCase(id: string): Promise<void> {
  const r = await fetch(`/api/admin/flow/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error(`delete flow case: ${r.status}`);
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
export const markersOf = (channels: string[]) => channels.filter((c) => !NOT_MARKERS.test(c));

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

/** A case before anything was saved for it: every event, standard plots, no gates. */
export function caseFromEntry(c: LibraryCase & { title?: string }): CaseDef {
  return {
    id: c.id,
    title: c.title ?? caseName(c.id),
    tubes: c.tubes.map((t, i) => {
      const markers = markersOf(t.channels);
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
