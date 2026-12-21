import type { EventData, Gate, Pt } from "./types";

/**
 * A group found on the UMAP, gated again from scratch on ordinary plots: the markers that define it
 * (and side scatter) are tried in pairs, and up to three gates are chained, each a convex outline of
 * where the group's cells lie on its plot. The UMAP only says which cells to look for.
 */

/** Density grid resolution on each axis. */
const G = 64;
/** Paths kept at each step. */
const BEAM = 6;
/** Gates in a row, at most. */
const STEPS = 3;
/** Corners of a gate, at most: few enough to adjust by hand. */
const CORNERS = 7;
/** A gate must keep this share of the group's cells. */
const KEEPS = 0.6;
/** A further gate must improve the match by this much to be worth drawing. */
const GAIN = 0.01;
/** Head start for a gate drawn against side scatter, the way most gating is done. */
const USUAL = 0.015;

type Cell = [number, number];
const cross = (o: Cell, a: Cell, b: Cell) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

/** Convex hull, counterclockwise. */
function hull(points: Cell[]): Cell[] {
  const s = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: Cell[]) => {
    const out: Cell[] = [];
    for (const p of list) {
      while (out.length > 1 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...half(s), ...half(s.reverse())];
}

/** Fewer corners: drop, one at a time, the corner whose removal cuts off the least. */
function fewer(h: Cell[], n: number): Cell[] {
  const out = [...h];
  while (out.length > n) {
    let at = 0;
    let least = Infinity;
    out.forEach((p, i) => {
      const a = cross(out[(i + out.length - 1) % out.length], p, out[(i + 1) % out.length]);
      if (a < least) [least, at] = [a, i];
    });
    out.splice(at, 1);
  }
  return out;
}

const inside = (h: Cell[], x: number, y: number) =>
  h.length > 2 && h.every((p, i) => cross(p, h[(i + 1) % h.length], [x, y]) >= -1e-9);

/** Light smoothing, so a gate follows the cells rather than single events. */
function blur(a: Float32Array): Float32Array {
  const k = [0.06, 0.24, 0.4, 0.24, 0.06];
  let src = a;
  for (const step of [1, G]) {
    const out = new Float32Array(G * G);
    for (let i = 0; i < out.length; i++) {
      const p = step === 1 ? i % G : (i / G) | 0;
      for (let j = -2; j <= 2; j++) if (p + j >= 0 && p + j < G) out[i] += src[i + j * step] * k[j + 2];
    }
    src = out;
  }
  return src;
}

export interface StandardGates {
  gates: Gate[];
  /** Agreement with the group, 0..1 (F1: both the group's cells kept and others left out). */
  match: number;
}

/**
 * Gates on ordinary plots for `group`, among the `within` events (null = all), using only the
 * `channels` given (indexes into `d.channels`). Empty gates when nothing keeps enough of the group.
 */
export function standardGates(
  d: EventData,
  group: Uint8Array,
  within: Uint8Array | null,
  channels: number[]
): StandardGates {
  const C = d.channels.length;
  const ssc = d.channels.findIndex((c) => c.id === "SSC-A");
  const usual = (g: { x: number; y: number }) => (g.x === ssc || g.y === ssc ? USUAL : 0);
  const events: number[] = [];
  for (let e = 0; e < d.n; e++) if (!within || within[e]) events.push(e);
  const target = Uint8Array.from(events, (e) => group[e]);
  const nT = target.reduce((s, v) => s + v, 0);
  if (!nT || channels.length < 2) return { gates: [], match: 0 };
  const bin = new Map(channels.map((c) => [c, Uint8Array.from(events, (e) => Math.min(G - 1, d.a[e * C + c] >> 10))]));
  const score = (tp: number, n: number, beta = 1) => ((1 + beta * beta) * tp) / (beta * beta * nT + n);

  interface Path {
    gates: { x: number; y: number; h: Cell[] }[];
    keep: Uint8Array;
    f1: number;
    f2: number;
  }
  let beam: Path[] = [{ gates: [], keep: new Uint8Array(events.length).fill(1), f1: 0, f2: 0 }];
  const best: Path[] = [];
  for (let step = 0; step < STEPS; step++) {
    const next: Path[] = [];
    for (const path of beam)
      for (let i = 0; i < channels.length; i++)
        for (let j = i + 1; j < channels.length; j++) {
          const [x, y] = [channels[i], channels[j]];
          if (path.gates.some((g) => g.x === x && g.y === y)) continue;
          const [bx, by] = [bin.get(x)!, bin.get(y)!];
          const mine = new Float32Array(G * G);
          const rest = new Float32Array(G * G);
          for (let k = 0; k < events.length; k++) if (path.keep[k]) (target[k] ? mine : rest)[by[k] * G + bx[k]]++;
          const A = blur(mine);
          const O = blur(rest);
          const top = Math.max(...A);
          if (!top) continue;
          // From generous (most of the group, some others) to strict (only where it dominates).
          for (const level of [0.01, 0.04, 0.12])
            for (const purity of [0, 0.2, 0.5]) {
              const corners: Cell[] = [];
              let kept = 0;
              for (let q = 0; q < A.length; q++)
                if (mine[q] && A[q] >= level * top && A[q] >= purity * (A[q] + O[q])) {
                  kept += mine[q];
                  const [cx, cy] = [q % G, (q / G) | 0];
                  corners.push([cx, cy], [cx + 1, cy], [cx, cy + 1], [cx + 1, cy + 1]);
                }
              if (kept < KEEPS * nT) continue;
              const h = fewer(hull(corners), CORNERS);
              let tp = 0;
              let n = 0;
              for (let q = 0; q < A.length; q++)
                if ((mine[q] || rest[q]) && inside(h, (q % G) + 0.5, ((q / G) | 0) + 0.5)) {
                  tp += mine[q];
                  n += mine[q] + rest[q];
                }
              next.push({ gates: [...path.gates, { x, y, h }], keep: path.keep, f1: score(tp, n), f2: score(tp, n, 2) });
            }
        }
    if (!next.length) break;
    // Half the beam for the closest match, half for keeping the most of the group: a loose first gate
    // often makes the best second one possible.
    const pick = (by: "f1" | "f2", n: number) => {
      const seen = new Set<string>();
      return [...next]
        .sort((a, b) => b[by] + usual(b.gates[b.gates.length - 1]) - (a[by] + usual(a.gates[a.gates.length - 1])))
        .filter((p) => {
          const id = p.gates.map((g) => `${g.x}-${g.y}`).join("|");
          return !seen.has(id) && !!seen.add(id);
        })
        .slice(0, n);
    };
    beam = [...pick("f1", BEAM / 2), ...pick("f2", BEAM / 2)].map((p) => {
      const g = p.gates[p.gates.length - 1];
      const keep = p.keep.slice();
      let tp = 0;
      let n = 0;
      events.forEach((e, k) => {
        if (keep[k] && !inside(g.h, (d.a[e * C + g.x] / 65535) * G, (d.a[e * C + g.y] / 65535) * G)) keep[k] = 0;
        if (keep[k]) {
          n++;
          tp += target[k];
        }
      });
      return { ...p, keep, f1: score(tp, n), f2: score(tp, n, 2) };
    });
    best.push(beam.reduce((a, b) => (b.f1 > a.f1 ? b : a)));
  }
  if (!best.length) return { gates: [], match: 0 };
  // The fewest gates that come within GAIN of the best.
  const top = Math.max(...best.map((b) => b.f1));
  const chosen = best.find((b) => b.f1 >= top - GAIN)!;
  return {
    gates: chosen.gates.map((g) => ({
      x: d.channels[g.x].id,
      y: d.channels[g.y].id,
      poly: g.h.map(([cx, cy]) => [Math.round((cx / G) * 1e4) / 1e4, Math.round((cy / G) * 1e4) / 1e4] as Pt),
    })),
    match: chosen.f1,
  };
}
