import { islands } from "./autogate";
import { newId } from "./combine";
import { computeMasks, count } from "./gate-math";
import { freeName, groupName, tellApart, UNCLEAR } from "./group-names";
import { MAP_AXES } from "./map-file";
import { shadeFor } from "./palette";
import { cutoffs, markersOf, markerStats, median } from "./phenotype";
import { standardGates } from "./standard-gates";
import type { EventData, Gate, PopDef, Pt } from "./types";

/** Fewer events than this make no group: they can't carry a description either. */
const ENOUGH = 50;
/** Overlap (F1) with a population already there at which a group is that population. */
const SAME = 0.5;
/** Share of a group that has to lie apart from the rest before it is cut off. */
const STRAYS = 0.01;

/** Side scatter below which a cell is no granulocyte. Strays below it spread too thin to show as a bump. */
const GRANULAR = 0.18;

/** A viability dye: what it stains is dead. */
export const VIABILITY = /^(7-?AAD|DAPI|PI|Live.*|Viability.*|Zombie.*)$/i;
const BINS = 50;

/**
 * Where a second bump starts on the way from a channel's main peak to one end: the lowest point
 * before it. null = the events just tail off. `low` = how deep, as a share of the peak, it must be.
 */
export function dip(
  d: EventData,
  channel: number,
  mask: Uint8Array | null,
  way: 1 | -1,
  low: number
): number | null {
  const raw = new Float64Array(BINS);
  let n = 0;
  for (let e = 0; e < d.n; e++) {
    if (mask && !mask[e]) continue;
    raw[Math.min(BINS - 1, Math.floor((d.a[e * d.channels.length + channel] / 65536) * BINS))]++;
    n++;
  }
  const at = (i: number) => raw[Math.min(BINS - 1, Math.max(0, i))];
  const h = raw.map((_, i) => (at(i - 1) + 2 * at(i) + at(i + 1)) / 4);
  // The main peak of the side the events should be on; a dead or saturated pile-up at the end is not it.
  let peak = 0;
  for (let i = 0; i < BINS; i++) if (h[i] > h[peak] && (way < 0 || i < BINS * 0.7)) peak = i;
  let least = peak;
  let cut: number | null = null;
  let beyond = 0;
  for (let i = peak + way; i >= 0 && i < BINS; i += way) {
    if (h[i] < h[least]) least = i;
    const rises = h[i] - h[least] > Math.max(0.2 * h[least], 1.5 * Math.sqrt(h[least] + 1));
    if (rises && h[least] < low * h[peak]) {
      cut = least;
      break;
    }
  }
  if (cut === null) return null;
  for (let i = cut; i >= 0 && i < BINS; i += way) beyond += raw[i];
  return beyond >= Math.max(5, STRAYS * n) ? (cut + 0.5) / BINS : null;
}

const index = (d: EventData, id: string) => d.channels.findIndex((c) => c.id === id);
/** Just past the edges, so events on them count. */
const ends = [-0.02, 1.02] as const;
const box = (x: string, y: string, [x0, x1]: readonly [number, number], [y0, y1]: readonly [number, number]): Gate => {
  const poly: Pt[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  return { x, y, poly };
};

/** A gate around the cells a viability dye left unstained; null without such a dye, or a clear split. */
export function liveGate(d: EventData, clean: Uint8Array | null): Gate | null {
  const dye = d.channels.find((c) => VIABILITY.test(c.id));
  if (!dye || index(d, "SSC-A") < 0) return null;
  const cut = dip(d, index(d, dye.id), clean, 1, 0.5);
  return cut === null ? null : box(dye.id, "SSC-A", [ends[0], cut], ends);
}

/** Gates that cut off events lying apart from the rest of a group in scatter or CD45, which the map can't see. */
function trims(d: EventData, mask: Uint8Array, name: string): Gate[] {
  const span = (id: string): [number, number] | null => {
    const i = index(d, id);
    if (i < 0) return null;
    const lo = dip(d, i, mask, -1, 0.1);
    const top = dip(d, i, mask, 1, 0.1);
    // What piles up at the very end is off the scale, not another kind of cell.
    const hi = top !== null && top < 0.9 ? top : null;
    return lo === null && hi === null ? null : [lo ?? ends[0], hi ?? ends[1]];
  };
  const [fsc, cd45] = [span("FSC-A"), span("CD45")];
  let ssc = span("SSC-A");
  if (name === "Granulocytes" && median(d, index(d, "SSC-A"), mask, STRAYS) < GRANULAR)
    ssc = [Math.max(GRANULAR, ssc?.[0] ?? 0), ssc?.[1] ?? ends[1]];
  const out: Gate[] = [];
  if (cd45 || (ssc && index(d, "CD45") >= 0)) out.push(box("CD45", "SSC-A", cd45 ?? ends, ssc ?? ends));
  if (fsc || (ssc && !out.length)) out.push(box("FSC-A", "SSC-A", fsc ?? ends, out.length ? ends : (ssc ?? ends)));
  return out;
}

/** The order of the list: like with like, then the cells no lineage marker names. */
const ORDER = [/CD4\+.*T cells/, /CD8\+.*T cells/, /T cells/, /NK cells/, /B cells/, /Plasma/, /Monocytes/, /Granulocytes/];
const place = (name: string) => {
  if (name === UNCLEAR) return ORDER.length + 1;
  const at = ORDER.findIndex((r) => r.test(name));
  return at < 0 ? ORDER.length : at;
};

const overlap = (a: Uint8Array, b: Uint8Array) => a.reduce((n, v, e) => n + (v & b[e]), 0);

/** Markers tried for a group's gates: those that set it apart most from the rest. */
const MARKERS = 8;

/** Below this agreement with its group, a population would mislead: the group is named instead. */
export const POOR = 0.5;

export interface AutoGating {
  pops: PopDef[];
  /** How closely each population's gates find its group on the UMAP, 0..1, by id. */
  match: Record<string, number>;
  /** Groups no gates on ordinary plots could find well enough, and how close they came. */
  missed: { name: string; match: number }[];
}

/**
 * Populations for the groups on a tube's map (`d` has its two axes), named by their markers and
 * gated from scratch on ordinary plots: the map only finds the groups. Groups that already have a
 * population are left out. Dead cells are the cleanup's to remove (see cleanup-gates.ts).
 */
export function* autoSteps(
  d: EventData,
  clean: Uint8Array | null,
  pops: PopDef[]
): Generator<{ done: number; of: number }, AutoGating> {
  const [x, y] = MAP_AXES;
  const theirs = Object.values(computeMasks(d, pops, clean));
  const maskOf = (gates: Gate[]) => computeMasks(d, [{ id: "g", name: "", color: "", gates }], clean).g;

  const found = islands(d, index(d, x), index(d, y), clean)
    .map((poly) => maskOf([{ x, y, poly }]))
    .filter((mask) => count(mask) >= ENOUGH);
  // The groups serve as each other's background: for each marker, some lack it.
  const cuts = cutoffs(d, clean, found);
  const ssc = index(d, "SSC-A");
  const groups = found
    .filter((mask) => !theirs.some((m) => (2 * overlap(mask, m)) / (count(mask) + count(m)) > SAME))
    .map((mask) => {
      const stats = markerStats(d, mask, cuts, null).filter((s) => !VIABILITY.test(s.id));
      const at = (share: number) => (ssc < 0 ? 0 : median(d, ssc, mask, share));
      return { mask, stats, name: groupName({ stats, ssc: [at(0.25), at(0.5), at(0.75)] }) };
    });

  const out: AutoGating = { pops: [], match: {}, missed: [] };
  if (!groups.length) return out;
  const names = tellApart(groups);
  const kinds = [...new Set(names)].sort((a, b) => place(a) - place(b));
  yield { done: 0, of: kinds.length };
  // Groups of one name are one population. "Unclear" ones too, so they don't fill the list.
  for (const kind of kinds) {
    const found = new Uint8Array(d.n);
    groups.forEach((g, i) => names[i] === kind && g.mask.forEach((v, e) => (found[e] |= v)));
    // Strays the map can't tell apart, cut off in scatter and CD45 first: what is gated is what the group should be.
    const cut = kind === UNCLEAR || ssc < 0 ? [] : trims(d, found, kind);
    const mask = cut.length ? computeMasks(d, [{ id: "g", name: "", color: "", gates: cut }], found).g : found;
    const { gates, match } = standardGates(d, mask, clean, channelsFor(d, mask, clean, cuts));
    const others = [...pops, ...out.pops];
    const name = freeName(kind, others.map((p) => p.name));
    yield { done: kinds.indexOf(kind) + 1, of: kinds.length };
    if (!gates.length || match < POOR) {
      out.missed.push({ name, match });
      continue;
    }
    const id = newId(others, name);
    const color = shadeFor(name.replace(/(?<=CD[48]\+ )TRBC1./, ""), others.map((p) => p.color));
    // The first gate finds the group; each one after it cleans what that let in.
    out.pops.push({ id, name, color, gates: gates.map((g, i) => (i ? { ...g, trim: true } : g)) });
    out.match[id] = match;
  }
  return out;
}

/** All of autoSteps at once. */
export function autoGating(d: EventData, clean: Uint8Array | null, pops: PopDef[]): AutoGating {
  const steps = autoSteps(d, clean, pops);
  for (;;) {
    const r = steps.next();
    if (r.done) return r.value;
  }
}

export const autoPopulations = (d: EventData, clean: Uint8Array | null, pops: PopDef[]): PopDef[] =>
  autoGating(d, clean, pops).pops;

/**
 * The channels to gate a group on: the markers that set it apart most from the other events (its
 * share past each marker's cutoff against theirs), then forward and side scatter, side scatter last
 * so that it goes up the side of the plot.
 */
function channelsFor(d: EventData, mask: Uint8Array, clean: Uint8Array | null, cuts: Record<string, { at: number }>): number[] {
  const C = d.channels.length;
  const apart = markersOf(d)
    .filter(({ id }) => !VIABILITY.test(id) && !MAP_AXES.includes(id as (typeof MAP_AXES)[number]) && cuts[id])
    .map(({ id, i }) => {
      const at = cuts[id].at * 65535;
      let [mine, nMine, rest, nRest] = [0, 0, 0, 0];
      for (let e = 0; e < d.n; e++) {
        if (clean && !clean[e]) continue;
        const over = d.a[e * C + i] > at ? 1 : 0;
        if (mask[e]) [mine, nMine] = [mine + over, nMine + 1];
        else [rest, nRest] = [rest + over, nRest + 1];
      }
      return { i, by: Math.abs(mine / (nMine || 1) - rest / (nRest || 1)) };
    })
    .sort((a, b) => b.by - a.by)
    .slice(0, MARKERS)
    .map((m) => m.i);
  return [...apart, ...["FSC-A", "SSC-A"].map((id) => index(d, id)).filter((i) => i >= 0)];
}
