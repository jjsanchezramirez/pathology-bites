import type { EventData, Pt } from "./types";

/** Density grid resolution on each axis, over the stored 0..1 range. */
const N = 128;
/** Few enough corners to adjust by hand: four, or five when the shape needs it. */
const MIN_POINTS = 4;
const MAX_POINTS = 5;
/** How much wider than the traced cluster the gate is drawn, so it doesn't clip the edges. */
const GROW = 1.12;
const TUNING = {
  /** The gate follows the cluster out to this share of its peak density. */
  level: 0.1,
  /** A bump counts as its own cluster if it stands this far (share of its height) above the valley. */
  valley: 0.1,
  /** Smoothing, in grid cells. */
  smooth: 1,
};

/**
 * A polygon around the cluster under `seed`: smooth the plot into a density map, split it into
 * one basin per peak along the valleys, and outline the clicked basin out to where it fades.
 * Coordinates are stored plot space. null = nothing there.
 */
export function gateAround(
  data: EventData,
  xi: number,
  yi: number,
  mask: Uint8Array | null,
  seed: Pt,
  tune = TUNING
): Pt[] | null {
  const P = data.channels.length;
  const hist = new Float32Array(N * N);
  let total = 0;
  for (let e = 0; e < data.n; e++) {
    if (mask && !mask[e]) continue;
    hist[(data.a[e * P + yi] >> 9) * N + (data.a[e * P + xi] >> 9)]++;
    total++;
  }
  // Sparse plots need more smoothing before a cluster holds together.
  const density = blur(hist, total < 3000 ? tune.smooth + 1 : tune.smooth);
  const { basin, peaks } = basins(density, tune.valley);

  const cell = (u: number) => Math.min(N - 1, Math.max(0, Math.floor(u * N)));
  const clicked = basin[cell(seed[1]) * N + cell(seed[0])];
  if (clicked < 0) return null;
  const peak = peaks[clicked];
  const top = density[peak];
  // A few events' worth of density is noise, not a cluster.
  if (top < 0.15) return null;

  const region = new Set([peak]);
  const queue = [peak];
  while (queue.length) {
    for (const j of neighbors(queue.pop()!)) {
      if (region.has(j) || basin[j] !== clicked || density[j] < top * tune.level) continue;
      region.add(j);
      queue.push(j);
    }
  }
  return simplify(outline(region));
}

/**
 * Watershed: filling from the densest cell down, each cell joins the peak it hangs off. Where
 * two peaks' areas meet, they merge only if the smaller one barely rises above that point.
 */
function basins(density: Float32Array, valley: number) {
  const order = [...density.keys()].filter((i) => density[i] > 0.02).sort((a, b) => density[b] - density[a]);
  const label = new Int32Array(density.length).fill(-1);
  const peaks: number[] = [];
  const parent: number[] = [];
  const find = (k: number): number => (parent[k] === k ? k : (parent[k] = find(parent[k])));
  for (const i of order) {
    const around = [...new Set(neighbors(i).filter((j) => label[j] >= 0).map((j) => find(label[j])))];
    if (!around.length) {
      label[i] = peaks.length;
      parent.push(peaks.length);
      peaks.push(i);
      continue;
    }
    around.sort((a, b) => density[peaks[b]] - density[peaks[a]]);
    const main = around[0];
    label[i] = main;
    for (const other of around.slice(1)) {
      const h = density[peaks[other]];
      // Random scatter makes bumps of about the square root of the height; those always merge.
      if (h - density[i] < Math.max(valley * h, 0.5 * Math.sqrt(h))) parent[other] = main;
    }
  }
  return { basin: label.map((k) => (k < 0 ? -1 : find(k))), peaks };
}

function neighbors(i: number): number[] {
  const x = i % N;
  const y = Math.floor(i / N);
  const out: number[] = [];
  if (x > 0) out.push(i - 1);
  if (x < N - 1) out.push(i + 1);
  if (y > 0) out.push(i - N);
  if (y < N - 1) out.push(i + N);
  return out;
}

/** Gaussian blur, one axis then the other. */
function blur(src: Float32Array, sigma: number): Float32Array {
  const r = Math.ceil(sigma * 2.5);
  const k = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * sigma * sigma)));
  const sum = k.reduce((a, b) => a + b, 0);
  const pass = (from: Float32Array, step: number) => {
    const to = new Float32Array(N * N);
    for (let i = 0; i < to.length; i++) {
      const pos = step === 1 ? i % N : Math.floor(i / N);
      for (let j = -r; j <= r; j++)
        if (pos + j >= 0 && pos + j < N) to[i] += (from[i + j * step] * k[j + r]) / sum;
    }
    return to;
  };
  return pass(pass(src, 1), N);
}

const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

/** The outer edge of a connected set of grid cells, as a loop of corner points. */
function outline(region: Set<number>): Pt[] {
  const W = N + 1;
  const edges = new Map<number, number[]>();
  const add = (x1: number, y1: number, x2: number, y2: number) => {
    const from = y1 * W + x1;
    edges.set(from, [...(edges.get(from) ?? []), y2 * W + x2]);
  };
  for (const i of region) {
    const x = i % N;
    const y = Math.floor(i / N);
    // One counterclockwise edge for every side that faces outside the set.
    if (y === 0 || !region.has(i - N)) add(x, y, x + 1, y);
    if (x === N - 1 || !region.has(i + 1)) add(x + 1, y, x + 1, y + 1);
    if (y === N - 1 || !region.has(i + N)) add(x + 1, y + 1, x, y + 1);
    if (x === 0 || !region.has(i - 1)) add(x, y + 1, x, y);
  }
  // Chain edges into loops; the longest is the outside, the others are holes.
  let best: number[] = [];
  for (const start of edges.keys()) {
    const loop: number[] = [];
    let at = start;
    while (edges.get(at)?.length) {
      loop.push(at);
      at = edges.get(at)!.pop()!;
    }
    if (loop.length > best.length) best = loop;
  }
  return best.map((c) => [(c % W) / N, Math.floor(c / W) / N] as Pt);
}

/** Signed area (shoelace). */
function area(poly: Pt[]): number {
  return poly.reduce((sum, [x, y], i) => {
    const [x2, y2] = poly[(i + 1) % poly.length];
    return sum + (x * y2 - x2 * y) / 2;
  }, 0);
}

/**
 * Drop the corners that matter least, down to MAX_POINTS, and on to MIN_POINTS unless that would
 * cut away a real part of the shape. Cutting corners shrinks the polygon, so it is then scaled
 * back up to the area it started with, plus GROW.
 */
function simplify(poly: Pt[]): Pt[] {
  const full = Math.abs(area(poly));
  const out = [...poly];
  while (out.length > MIN_POINTS) {
    let drop = 0;
    let least = Infinity;
    for (let i = 0; i < out.length; i++) {
      const lost = Math.abs(cross(out[(i + out.length - 1) % out.length], out[i], out[(i + 1) % out.length])) / 2;
      if (lost < least) {
        least = lost;
        drop = i;
      }
    }
    if (out.length <= MAX_POINTS && least > full * 0.18) break;
    out.splice(drop, 1);
  }
  const k = Math.min(1.25, Math.sqrt(full / Math.abs(area(out)))) * GROW;
  const cx = out.reduce((s, p) => s + p[0], 0) / out.length;
  const cy = out.reduce((s, p) => s + p[1], 0) / out.length;
  const clamp = (u: number) => Math.min(1, Math.max(0, u));
  return out.map(([x, y]) => [clamp(cx + (x - cx) * k), clamp(cy + (y - cy) * k)] as Pt);
}
