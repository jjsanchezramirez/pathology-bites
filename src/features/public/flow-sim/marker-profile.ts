import type { EventData } from "./types";

export const BINS = 64;
/** Weights of a bin and its neighbors, so that a small population still draws a smooth curve. */
const KERNEL = [1, 4, 8, 10, 8, 4, 1];

/**
 * How a population spreads along one channel: BINS heights, the tallest 1. Events piled up at either
 * end of the scale are drawn but don't set the height, or they would flatten everything else.
 */
export function profile(d: EventData, channel: number, mask: Uint8Array | null): number[] {
  const P = d.channels.length;
  const raw = new Array<number>(BINS).fill(0);
  for (let e = 0; e < d.n; e++)
    if (!mask || mask[e]) raw[Math.min(BINS - 1, Math.floor((d.a[e * P + channel] / 65536) * BINS))]++;
  const half = (KERNEL.length - 1) / 2;
  const smooth = raw.map((_, i) => KERNEL.reduce((sum, w, k) => sum + w * (raw[i + k - half] ?? 0), 0));
  const top = Math.max(...smooth.slice(half + 1, BINS - half - 1)) || Math.max(...smooth);
  return smooth.map((v) => (top ? Math.min(1, v / top) : 0));
}
