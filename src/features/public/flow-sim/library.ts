import type { CaseDef, PanelDef, PopDef } from "./types";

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

const LIST_KEY = "pb-admin-flow-cases";
let pendingList: Promise<FlowCase[]> | null = null;

/**
 * The case list, fresh from storage. Calls made while one is on its way share it (the media
 * page's tab count and the tab itself ask at once), and the answer is kept for cachedFlowCases.
 */
export function fetchFlowCases(): Promise<FlowCase[]> {
  pendingList ??= fetch("/api/admin/flow", { cache: "no-store" })
    .then(async (r) => {
      if (!r.ok) throw new Error(`flow cases: ${r.status}`);
      const cases: FlowCase[] = await r.json();
      rememberFlowCases(cases);
      return cases;
    })
    .finally(() => (pendingList = null));
  return pendingList;
}

/** The list as last seen in this browser, to show while a fresh one loads. Titles and counts only. */
export function cachedFlowCases(): FlowCase[] | null {
  try {
    const raw = localStorage.getItem(LIST_KEY);
    return raw ? (JSON.parse(raw) as FlowCase[]) : null;
  } catch {
    return null;
  }
}

/** Keep the list for next time (after a fetch, or a delete that changed it). */
export function rememberFlowCases(cases: FlowCase[]): void {
  try {
    localStorage.setItem(LIST_KEY, JSON.stringify(cases));
  } catch {
    // Storage full or blocked: the next visit just waits for the server.
  }
}

export async function deleteFlowCase(id: string): Promise<void> {
  const r = await fetch(`/api/admin/flow/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error(`delete flow case: ${r.status}`);
}

/** A deleted case, or a deleted tube of a case still in the library, whose files are still kept. */
export interface DeletedFlow {
  id: string;
  /** null for a whole case. */
  tube: string | null;
  title: string;
  deletedAt: string;
}

export async function fetchDeletedFlow(): Promise<DeletedFlow[]> {
  const r = await fetch("/api/admin/flow/deleted", { cache: "no-store" });
  if (!r.ok) throw new Error(`deleted flow cases: ${r.status}`);
  return r.json();
}

/** Erase a deleted case or tube for good, with its edit history. */
export async function eraseDeletedFlow({ id, tube }: DeletedFlow): Promise<void> {
  const query = new URLSearchParams({ case: id, ...(tube && { tube }) });
  const r = await fetch(`/api/admin/flow/deleted?${query}`, { method: "DELETE" });
  if (!r.ok) throw new Error(`erase flow case: ${r.status}`);
}

/** Delete one tube of a case still at saved version `base`. Returns the case's new version. */
export async function deleteFlowTube(id: string, tube: string, base: string | null): Promise<string | null> {
  const query = base === null ? "" : `?base=${encodeURIComponent(base)}`;
  const r = await fetch(`/api/admin/flow/${id}/${tube}${query}`, { method: "DELETE" });
  const reply = await r.json().catch(() => null);
  if (r.status === 409) throw new FlowConflict(reply?.version ?? null);
  if (!r.ok) throw new Error(reply?.error ?? `delete flow tube: ${r.status}`);
  return reply.version;
}

/** The case was saved elsewhere after these edits began; `version` is what is saved now. */
export class FlowConflict extends Error {
  constructor(readonly version: string | null) {
    super("This case was saved somewhere else");
  }
}

/** The case was uploaded, but its cleanup gates were not saved. */
export class CleanupNotSaved extends Error {
  constructor(readonly id: string) {
    super("cleanup gates not saved");
  }
}

/**
 * Upload a new case, one tube at a time (each request stays small), then add it to the library.
 * The tubes come from makeTube; returns the new case's id.
 */
export async function uploadFlowCase(
  tubes: { channels: { id: string }[] }[],
  onTube?: (i: number) => void,
  /** Hidden cleanup gates for each tube, saved with the new case. */
  cleanup?: PopDef[][]
): Promise<string> {
  const hex = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => b.toString(16).padStart(2, "0"));
  const id = `case-${hex.join("")}`;
  const send = async (path: string, body: unknown) => {
    const r = await fetch(`/api/admin/flow/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const reply = await r.json().catch(() => null);
    if (!r.ok) throw new Error(reply?.error ?? `upload: ${r.status}`);
  };
  for (const [i, tube] of tubes.entries()) {
    onTube?.(i);
    await send(`${id}/tube${i + 1}`, tube);
  }
  await send(id, { tubes: tubes.map((_, i) => `tube${i + 1}`) });
  if (cleanup) {
    const def = caseFromEntry({
      id,
      tubes: tubes.map((t, i) => ({ id: `tube${i + 1}`, channels: t.channels.map((c) => c.id) })),
    });
    def.tubes.forEach((t, i) => cleanup[i]?.length && (t.cleanup = cleanup[i]));
    const r = await fetch(`/api/admin/flow/${id}/case.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base: null, case: def }),
    });
    // The case is in the library already; it only lacks its cleanup gates.
    if (!r.ok) throw new CleanupNotSaved(id);
  }
  return id;
}

/** "tube3" -> 3. A tube keeps its number when another one is deleted. */
export const tubeNumber = (id: string) => Number(id.replace(/^tube/, ""));

/**
 * Plots worth opening with, in order, as "Y vs X". A tube gets the ones it has both channels for.
 * Markers are read against a reference (CD3, CD19, CD64), next to the pairs that contrast.
 */
const STANDARD = `
  FSC-H vs FSC-A
  SSC-A vs FSC-A
  SSC-A vs CD45
  SSC-A vs 7-AAD
  CD45 vs CD36
  SSC-A vs CD34
  SSC-A vs CD117

  CD2 vs CD3
  CD5 vs CD3
  CD7 vs CD3
  CD16 vs CD3
  CD56 vs CD3
  CD57 vs CD3
  CD16+57 vs CD3
  CD4 vs CD8
  TRBC1 vs CD3
  TRBC1 vs CD4
  TRBC1 vs CD8
  TCR-γδ vs TCR-αβ
  CD16 vs CD57
  CD56 vs CD57
  CD16+57 vs CD56
  CD4 vs CD14
  CD19 vs CD3

  CD19 vs CD20
  Kappa vs Lambda
  CD5 vs CD10
  CD5 vs CD19
  CD10 vs CD19
  CD23 vs CD19
  FMC7 vs CD23
  CD25 vs CD19
  CD103 vs CD19
  CD103 vs CD25
  CD34 vs CD19

  CD319 vs CD38
  CD138 vs CD38
  CD38 vs CD19
  CD38 vs CD20
  CD56 vs CD19
  CD27 vs CD38
  CD27 vs CD138
  CD81 vs CD38
  CD81 vs CD138
  CD117 vs CD38

  CD14 vs CD64
  CD33 vs CD64
  CD36 vs CD64
  CD15 vs CD64
  CD123 vs HLA-DR
  CD117 vs HLA-DR
  CD117 vs CD34
  CD38 vs CD34
  CD7 vs CD34
  CD56 vs CD34
  CD13 vs CD16
  CD11B vs CD16
  CD71 vs CD45

  FLAER vs CD24
  FLAER vs CD14
  FLAER vs CD157
`
  .split("\n")
  .filter((line) => line.trim())
  .map((line) => line.trim().split(" vs "))
  .map(([y, x]) => ({ x, y }));

/** What a marker without a plot above is shown against: the first of these the tube has. */
const REFERENCES = ["CD3", "CD19", "CD20", "CD64"];

const NOT_MARKERS = /^(FSC|SSC)-|^Time$/i;
export const markersOf = (channels: string[]) => channels.filter((c) => !NOT_MARKERS.test(c));

export function defaultPanels(channels: string[]): PanelDef[] {
  const has = new Set(channels);
  const panels = STANDARD.filter(({ x, y }) => has.has(x) && has.has(y));
  // Every marker gets onto at least one plot. In a PNH tube (FLAER) the lineage markers only
  // pick out granulocytes and monocytes, so they go against side scatter, as in a tube without a reference.
  const plotted = new Set(panels.flatMap((p) => [p.x, p.y]));
  const rest = markersOf(channels).filter((c) => !plotted.has(c));
  const reference = has.has("FLAER") ? undefined : REFERENCES.find((r) => has.has(r));
  const scatter = has.has("SSC-A") ? "SSC-A" : channels[0];
  return [
    ...panels.map((p) => ({ ...p })),
    ...rest.map((c) => (reference && c !== reference ? { x: reference, y: c } : { x: c, y: scatter })),
  ];
}

/** "case-6e2717996666" -> "Case 6E2717". */
export const caseName = (id: string) => `Case ${id.replace(/^case-/, "").slice(0, 6).toUpperCase()}`;

/** A case before anything was saved for it: every event, standard plots, no gates. */
export function caseFromEntry(c: LibraryCase & { title?: string }): CaseDef {
  return {
    id: c.id,
    title: c.title ?? caseName(c.id),
    tubes: c.tubes.map((t) => {
      const markers = markersOf(t.channels);
      return {
        id: t.id,
        label: `Tube ${tubeNumber(t.id)} · ${markers.join(", ")}`,
        dataUrl: `/data/flow-sim/${c.id}/${t.id}`,
        populations: [],
        panels: defaultPanels(t.channels),
        show: [],
      };
    }),
  };
}
