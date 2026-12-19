import { UMAP } from "umap-js";
import type { EventData } from "./types";

/** A fixed series of random numbers, so the same tube always gives the same map. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Empty edge left around the map, as a share of the axis. */
const MARGIN = 0.04;

/**
 * Lay a tube's events out by similarity across all its markers (not scatter or time). The layout is
 * worked out from the `clean` events alone. The others then take the place of the event most like
 * them, so the map still holds for every event if the cleanup gates change later.
 */
export function makeMap(d: EventData, clean: Uint8Array | null, onProgress: (share: number) => void): Uint16Array {
  const P = d.channels.length;
  const markers = d.channels.flatMap((c, i) => (c.scatter ? [] : [i]));
  const row = (e: number) => markers.map((i) => d.a[e * P + i] / 65535);
  const kept: number[] = [];
  const others: number[] = [];
  for (let e = 0; e < d.n; e++) (!clean || clean[e] ? kept : others).push(e);
  const rows = kept.map(row);

  const umap = new UMAP({ nNeighbors: 15, minDist: 0.1, random: seeded(1) });
  const epochs = umap.initializeFit(rows);
  for (let i = 0; i < epochs; i++) {
    umap.step();
    if (i % 5 === 0) onProgress(i / epochs);
  }
  const at = umap.getEmbedding();

  const out = new Uint16Array(d.n * 2);
  for (let k = 0; k < 2; k++) {
    let lo = Infinity;
    let hi = -Infinity;
    for (const p of at) {
      lo = Math.min(lo, p[k]);
      hi = Math.max(hi, p[k]);
    }
    const size = (1 - 2 * MARGIN) / (hi - lo || 1);
    kept.forEach((e, i) => (out[e * 2 + k] = Math.round((MARGIN + (at[i][k] - lo) * size) * 65535)));
  }

  const M = markers.length;
  const flat = Float32Array.from(rows.flat());
  for (const e of others) {
    const r = row(e);
    let best = Infinity;
    let like = 0;
    for (let i = 0; i < kept.length; i++) {
      let far = 0;
      for (let m = 0; m < M && far < best; m++) far += (flat[i * M + m] - r[m]) ** 2;
      if (far < best) {
        best = far;
        like = kept[i];
      }
    }
    out[e * 2] = out[like * 2];
    out[e * 2 + 1] = out[like * 2 + 1];
  }
  return out;
}
