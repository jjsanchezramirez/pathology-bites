import { ancestors } from "./gate-groups";
import { subtree } from "./gate-math";
import { isMapChannel } from "./map-file";
import { cutoff, markerLabel as label, median, stored } from "./phenotype";
import type { EventData, PopDef } from "./types";

const BRIGHT = stored(8000);

/** How the gated cells look on each channel. Scatter runs 0..1; a missing marker is absent. */
interface Look {
  at: (id: string) => number | undefined;
  pos: (id: string) => boolean;
  neg: (id: string) => boolean;
  bright: (id: string) => boolean;
}

function lookOf(d: EventData, inside: Uint8Array, clean: Uint8Array | null): Look {
  const index = (id: string) => d.channels.findIndex((c) => c.id === id);
  const memo = new Map<string, { at: number; cut: number } | null>();
  const read = (id: string) => {
    if (!memo.has(id)) {
      const i = index(id);
      memo.set(id, i < 0 ? null : { at: median(d, i, inside), cut: cutoff(d, i, clean) });
    }
    return memo.get(id)!;
  };
  return {
    at: (id) => read(id)?.at,
    pos: (id) => {
      const r = read(id);
      return !!r && r.at > r.cut;
    },
    neg: (id) => {
      const r = read(id);
      return !!r && r.at <= r.cut;
    },
    bright: (id) => (read(id)?.at ?? 0) > BRIGHT,
  };
}

/** What kind of cell the parent already is, so "CD4+" inside T cells reads "CD4+ T cells". */
function kindOf(name: string): string | null {
  if (/plasma(?!cytoid)/i.test(name)) return "plasma cells";
  if (/\bnk\b/i.test(name)) return "NK cells";
  if (/\bt[\s-]?(cell|lymph)/i.test(name)) return "T cells";
  if (/\bb[\s-]?(cell|lymph)/i.test(name)) return "B cells";
  if (/mono/i.test(name)) return "monocytes";
  if (/blast/i.test(name)) return "blasts";
  if (/mast/i.test(name)) return "mast cells";
  return null;
}

const ABNORMAL = /abnormal|atypical|neoplastic|malignant|clonal|leuk|lymphoma|blast/i;

/** Populations to judge the others by: those whose names don't call them abnormal. */
export const background = (pops: PopDef[]) => pops.filter((p) => !ABNORMAL.test(p.name));

/** The normal populations of the same kind as an abnormal one: normal B cells, for abnormal B cells. */
export function counterparts(pops: PopDef[], pop: PopDef): PopDef[] {
  const kind = kindOf(pop.name);
  if (!kind || !ABNORMAL.test(pop.name)) return [];
  const related = new Set([...subtree(pops, pop.id), ...ancestors(pops, pop.id).map((p) => p.id)]);
  return background(pops).filter((p) => kindOf(p.name) === kind && !related.has(p.id));
}

/** The lineages the markers fit, likeliest first. */
function lineages(k: Look): string[] {
  const out: string[] = [];
  const b = k.pos("CD19") || k.pos("CD20") || k.pos("CD22");
  if (k.bright("CD38") && !k.pos("CD20") && !k.pos("CD3") && (k.pos("CD138") || k.pos("CD319"))) out.push("plasma cells");
  if (k.bright("CD117") && !k.pos("CD34") && !b) out.push("mast cells");
  if (b && !k.pos("CD3")) out.push("B cells");
  if (k.pos("CD3")) out.push("T cells");
  if (k.pos("CD14")) out.push("monocytes");
  // Monocytes carry some CD4 without CD3.
  if (k.neg("CD3") && k.pos("CD4") && !b && !k.pos("CD14")) out.push("monocytes");
  if (k.neg("CD3") && !b && k.pos("CD56") && !k.pos("CD14")) out.push("NK cells");
  if (k.pos("CD34") && !out.length) out.push("blasts");
  if (k.at("CD3") === undefined && !b && (k.pos("CD5") || (k.pos("CD2") && k.pos("CD7")))) out.push("T cells");
  if (k.pos("CD123") && !k.pos("CD14") && !b) out.push(k.pos("HLA-DR") ? "plasmacytoid dendritic cells" : "basophils");
  if (k.pos("CD71") && k.neg("CD45")) out.push("erythroid cells");
  if (!out.length && k.pos("CD64")) out.push((k.at("SSC-A") ?? 0) > 0.45 ? "granulocytes" : "monocytes");
  if (!out.length && k.pos("CD15")) out.push("granulocytes");
  return out;
}

/** The usual regions of SSC vs CD45. */
function regions(k: Look): string[] {
  const ssc = k.at("SSC-A") ?? 0;
  if (k.neg("CD45")) return ssc < 0.3 ? ["CD45-negative cells", "Erythroid cells"] : ["CD45-negative cells"];
  if (ssc > 0.4) return ["Granulocytes"];
  const bright = k.bright("CD45");
  if (ssc > 0.17) return bright ? ["Monocytes", "Lymphocytes"] : ["Granulocytes", "Blasts", "Monocytes"];
  return bright ? ["Lymphocytes"] : ["Lymphocytes", "Blasts", "CD45-dim cells"];
}

const sign = (k: Look, id: string) => `${label(id)}${k.pos(id) ? "+" : "−"}`;
const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

/**
 * Names for a gate just drawn on `x` vs `y`, likeliest first, from the markers its cells carry and
 * the population it lies in. Suggestions only: they describe a pattern, not a diagnosis.
 */
export function suggestNames({
  data,
  x,
  y,
  inside,
  from,
  clean = null,
  parent,
  used = [],
  limit = 4,
}: {
  data: EventData;
  x: string;
  y: string;
  /** The gated events. */
  inside: Uint8Array;
  /** The events the gate was drawn among; null = all of them. */
  from: Uint8Array | null;
  clean?: Uint8Array | null;
  parent?: PopDef;
  /** Names the tube already has; not offered again. */
  used?: string[];
  limit?: number;
}): string[] {
  if (!inside.some(Boolean)) return [];
  const k = lookOf(data, inside, clean);
  const axes = [x, y];
  const on = (a: string, b: string) => axes.includes(a) && axes.includes(b);
  const markers = axes.filter((id) => !/^(FSC|SSC)|^Time$/.test(id) && !isMapChannel(id));
  const parentKind = parent ? kindOf(parent.name) : null;
  const found = lineages(k);
  const out: string[] = [];
  // The gate was drawn on CD14, so CD14 decides.
  if (axes.includes("CD14") && k.pos("CD14")) found.unshift("monocytes");
  // CD117 is drawn against CD25 or CD2 to look for mast cells.
  if ((on("CD117", "CD25") || on("CD117", "CD2")) && k.pos("CD117")) found.unshift("mast cells");
  const kind = parentKind ?? found[0] ?? null;
  const pair = on("Kappa", "Lambda") || on("CD4", "CD8") || on("TCR-αβ", "TCR-γδ");

  if (on("Kappa", "Lambda")) {
    const [kappa, lambda] = [k.at("Kappa")!, k.at("Lambda")!];
    const cells = kind === "plasma cells" ? kind : "B cells";
    const none = `Light chain-negative ${cells}`;
    if (k.pos("Kappa") || k.pos("Lambda")) out.push(`${kappa > lambda ? "Kappa" : "Lambda"} ${cells}`);
    else {
      // Normal B cells can be dim for both, so the side is judged against the cells the gate was drawn among.
      const middle = (id: string) => median(data, data.channels.findIndex((c) => c.id === id), from);
      const lean = kappa - middle("Kappa") - (lambda - middle("Lambda"));
      const side = `${lean > 0 ? "Kappa" : "Lambda"} ${cells}`;
      out.push(...(Math.abs(lean) > 0.03 ? [side, none] : [none]));
    }
    out.push(`Abnormal ${cells}`);
  } else if (on("CD4", "CD8")) {
    const [four, eight] = [k.pos("CD4"), k.pos("CD8")];
    if (four !== eight) out.push(`${four ? "CD4+" : "CD8+"} T cells`);
    else out.push(`${four ? "Double-positive" : "Double-negative"} T cells`);
    out.push("Abnormal T cells");
  } else if (on("TCR-αβ", "TCR-γδ")) {
    if (k.pos("TCR-αβ") || k.pos("TCR-γδ"))
      out.push(k.at("TCR-αβ")! > k.at("TCR-γδ")! ? "Alpha-beta T cells" : "Gamma-delta T cells");
  } else if (axes.includes("TRBC1")) out.push(`TRBC1${k.pos("TRBC1") ? "+" : "−"} T cells`);
  else if (isMapChannel(x)) out.push(...found.map(capital), ...(kind ? [`Abnormal ${kind}`] : []));
  else if (markers.length === 1 && markers[0] === "CD45") out.push(...regions(k));
  else if (!markers.length) {
    const area = k.at("CD45") === undefined ? [] : regions(k);
    const cells = found.map(capital);
    if (!parent) out.push(...(area[0] === "Lymphocytes" ? [...area, ...cells] : [...cells, ...area]));
  } else if (!parentKind) out.push(...found.map(capital));

  const plain = markers.filter((id) => id !== "CD45");
  if (plain.length) {
    // Inside B cells, CD19+ says nothing new; a marker from another lineage does.
    const says = pair ? [] : plain.filter((id) => k.pos(id) && !DEFINING[kind ?? ""]?.includes(id));
    if (kind && says.length) out.push(`${says.map((id) => `${label(id)}+`).join(" ")} ${kind}`);
    if (kind && !out.some((n) => n.startsWith("Abnormal"))) out.push(`Abnormal ${kind}`);
    out.push(plain.map((id) => sign(k, id)).join(" ") + (kind && parentKind ? ` ${kind}` : ""));
  }
  const taken = new Set(used.map((n) => n.trim().toLowerCase()));
  return [...new Set(out)].filter((n) => !taken.has(n.toLowerCase())).slice(0, limit);
}

/** Markers a lineage is recognised by, left out of its own name. */
const DEFINING: Record<string, string[]> = {
  "B cells": ["CD19", "CD20", "CD22"],
  "T cells": ["CD3"],
  "plasma cells": ["CD38", "CD138", "CD319"],
  "NK cells": ["CD56"],
  monocytes: ["CD14", "CD64"],
  blasts: ["CD34"],
  "mast cells": ["CD117"],
};
