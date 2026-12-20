import { islands } from "./autogate";
import { newId } from "./combine";
import { computeMasks, count } from "./gate-math";
import { freeName, groupName, tellApart, UNCLEAR } from "./group-names";
import { MAP_AXES } from "./map-file";
import { shadeFor } from "./palette";
import { cutoffs, markerStats, median } from "./phenotype";
import type { EventData, Gate, PopDef, Pt } from "./types";

/** Fewer events than this make no group: they can't carry a description either. */
const ENOUGH = 50;
/** Overlap (F1) with a population already there at which a group is that population. */
const SAME = 0.5;
/** Share of a group that has to lie apart from the rest before it is cut off. */
const STRAYS = 0.01;

/** Side scatter below which a cell is no granulocyte. Strays below it spread too thin to show as a bump. */
const GRANULAR = 0.18;

const VIABILITY = /^(7-?AAD|DAPI|PI|Live.*|Viability.*|Zombie.*)$/i;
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

/** The events to lay a map out from: what the cleanup gates leave, without dead cells. */
export function living(d: EventData, clean: Uint8Array | null): Uint8Array | null {
  const gate = liveGate(d, clean);
  return gate ? computeMasks(d, [{ id: "live", name: "", color: "", gates: [gate] }], clean).live : clean;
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

/**
 * Populations for the groups on a tube's map (`d` has its two axes), named by their markers. Those
 * that are already there are left out. With a viability dye they lie inside "Live cells".
 */
export function autoPopulations(d: EventData, clean: Uint8Array | null, pops: PopDef[]): PopDef[] {
  const [x, y] = MAP_AXES;
  const live = liveGate(d, clean);
  const alive = living(d, clean);
  const theirs = Object.values(computeMasks(d, pops, clean));
  const maskOf = (gates: Gate[]) => computeMasks(d, [{ id: "g", name: "", color: "", gates }], alive).g;

  const found = islands(d, index(d, x), index(d, y), alive)
    .map((poly) => {
      const gate: Gate = { x, y, poly };
      return { gate, mask: maskOf([gate]) };
    })
    .filter(({ mask }) => count(mask) >= ENOUGH);
  // The groups serve as each other's background: for each marker, some lack it.
  const cuts = cutoffs(d, alive, found.map((f) => f.mask));
  const ssc = index(d, "SSC-A");
  const groups = found
    .filter(({ mask }) => !theirs.some((m) => (2 * overlap(mask, m)) / (count(mask) + count(m)) > SAME))
    .map(({ gate, mask }) => {
      const stats = markerStats(d, mask, cuts, null).filter((s) => !VIABILITY.test(s.id));
      const at = (share: number) => (ssc < 0 ? 0 : median(d, ssc, mask, share));
      const name = groupName({ stats, ssc: [at(0.25), at(0.5), at(0.75)] });
      return { gate, more: ssc < 0 || name === UNCLEAR ? [] : trims(d, mask, name), stats, name };
    });

  const out: PopDef[] = [];
  const add = (kind: string, gates: Gate[], parent?: string) => {
    const others = [...pops, ...out];
    const name = freeName(kind, others.map((p) => p.name));
    const id = newId(others, name);
    const color = shadeFor(name.replace(/(?<=CD[48]\+ )TRBC1./, ""), others.map((p) => p.color));
    out.push({ id, name, color, gates, ...(parent ? { parent } : {}) });
    return id;
  };
  if (!groups.length) return out;
  const same = live && pops.find((p) => /^(live|viable)\b/i.test(p.name));
  const parent = same ? same.id : live ? add("Live cells", [live]) : undefined;
  const names = tellApart(groups);
  const kinds = [...new Set(names)].sort((a, b) => place(a) - place(b));
  // Islands of one name are one population with several ways in. "Unclear" ones too, so they don't fill the list.
  for (const kind of kinds) {
    const ways = groups.filter((_, i) => names[i] === kind).map((g) => [g.gate, ...g.more]);
    add(kind, ways.flatMap(([first, ...more], i) => [i ? { ...first, or: true } : first, ...more]).slice(0, 50), parent);
  }
  return out;
}
