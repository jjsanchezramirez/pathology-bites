import { liveGate } from "@/features/public/flow-sim/auto-groups";
import { cleanMask } from "@/features/public/flow-sim/gate-math";
import type { EventData, PopDef } from "@/features/public/flow-sim/types";

/**
 * Cleanup gates drafted for a new tube: time (the steady stretch of the run, kept out of sight),
 * singlets (along the FSC-H/FSC-A ridge), debris (small events dimmer for CD45 than the smallest
 * lymphocytes) and, with a viability dye, live cells (those it leaves unstained).
 * A port of dev/resources/flow-sim/cleanup_gates.py, which drafted them for the first cases; drafts
 * for the owner to adjust, never population gates. Values are stored positions, 0..1.
 */
type Col = Float64Array;
type Data = Record<string, Col>;

const sorted = (v: ArrayLike<number>) => Float64Array.from(v).sort();
/** numpy's default (linear) quantile. */
function quantile(v: ArrayLike<number>, q: number): number {
  const s = sorted(v);
  if (!s.length) return NaN;
  const p = (s.length - 1) * q;
  const i = Math.floor(p);
  return i + 1 < s.length ? s[i] + (s[i + 1] - s[i]) * (p - i) : s[i];
}
const median = (v: ArrayLike<number>) => quantile(v, 0.5);
const nanMedian = (v: number[]) => median(v.filter((x) => !Number.isNaN(x)));
const pick = (v: Col, m: Uint8Array) => v.filter((_, i) => m[i]);
const count = (m: Uint8Array) => m.reduce((a, b) => a + b, 0);
const mask = (n: number, f: (i: number) => boolean) =>
  Uint8Array.from({ length: n }, (_, i) => (f(i) ? 1 : 0));

/** numpy.histogram over [lo, hi]: values outside are dropped, the last bin includes hi. */
function histogram(v: ArrayLike<number>, n: number, lo: number, hi: number): number[] {
  const h = new Array(n).fill(0);
  for (let i = 0; i < v.length; i++) {
    const x = v[i];
    if (!(x >= lo && x <= hi)) continue;
    h[Math.min(n - 1, Math.floor(((x - lo) / (hi - lo)) * n))]++;
  }
  return h;
}
function smooth(h: number[], s: number): number[] {
  const r = Math.floor(4 * s) + 1;
  const g = Array.from({ length: 2 * r + 1 }, (_, k) => Math.exp(-((k - r) ** 2) / (2 * s * s)));
  const sum = g.reduce((a, b) => a + b, 0);
  return h.map((_, i) =>
    g.reduce((a, w, k) => a + (w / sum) * h[Math.min(h.length - 1, Math.max(0, i + k - r))], 0)
  );
}
const argmax = (h: number[]) => h.reduce((b, x, i) => (x > h[b] ? i : b), 0);

function mode(v: Col, lo: number, hi: number, n = 120, s = 2.5): [number, number, number] {
  const h = smooth(histogram(v, n, lo, hi), s);
  const i = argmax(h);
  const half = h[i] * 0.5;
  let l = i;
  while (l > 0 && h[l] > half) l--;
  let r = i;
  while (r < n - 1 && h[r] > half) r++;
  const w = (hi - lo) / n;
  return [lo + (i + 0.5) * w, ((i - l) * w) / 1.177, ((r - i) * w) / 1.177];
}

/** Least-squares polynomial, highest power first, as numpy.polyfit. */
function polyfit(x: number[], y: number[], deg: number): number[] {
  const m = deg + 1;
  const A = Array.from({ length: m }, (_, r) =>
    Array.from({ length: m + 1 }, (_, c) =>
      c < m
        ? x.reduce((a, xi) => a + xi ** (2 * deg - r - c), 0)
        : x.reduce((a, xi, i) => a + y[i] * xi ** (deg - r), 0)
    )
  );
  for (let c = 0; c < m; c++) {
    const p = A.slice(c).reduce(
      (b, row, k) => (Math.abs(row[c]) > Math.abs(A[b][c]) ? c + k : b),
      c
    );
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < m; r++)
      if (r !== c) {
        const f = A[r][c] / A[c][c];
        for (let k = c; k <= m; k++) A[r][k] -= f * A[c][k];
      }
  }
  return A.map((row, r) => row[m] / row[r]);
}
const polyval = (k: number[], t: number) => k.reduce((a, c) => a * t + c, 0);
const q4 = (t: number) => Math.round(t * 1e4) / 1e4;

function singlets(d: Data): number[][] | null {
  const A = d["FSC-A"],
    H = d["FSC-H"];
  const ok = mask(A.length, (i) => A[i] < 0.985 && H[i] < 0.985);
  const a0 = quantile(pick(A, ok), 0.01);
  const top = quantile(pick(A, ok), 0.93);
  const pts: [number, number, number][] = [];
  for (let k = 0; k < 8; k++) {
    const a = a0 + ((top - a0) * k) / 8,
      b = a0 + ((top - a0) * (k + 1)) / 8;
    const s = mask(A.length, (i) => !!ok[i] && A[i] >= a && A[i] < b);
    if (count(s) < 80) continue;
    const inBin = pick(A, s);
    const r = Float64Array.from(pick(H, s), (h, j) => h / inBin[j]);
    const [m, , sr] = mode(r, Math.max(0.2, Math.min(...r)), Math.max(...r) + 0.02);
    const mid = (a + b) / 2;
    pts.push([mid, m * mid, Math.min(Math.max(5 * sr, 0.17 * m), 0.28 * m) * mid]);
  }
  if (pts.length < 3) return null;
  const x = pts.map((p) => p[0]);
  const k = polyfit(
    x,
    pts.map((p) => p[1]),
    2
  );
  const g = polyfit(
    x,
    pts.map((p) => p[2]),
    1
  );
  const f = (t: number) => polyval(k, t) - Math.max(0.015, polyval(g, t));
  const k1 = x[0] + (x[x.length - 1] - x[0]) * 0.45;
  const e = x[x.length - 1];
  const sl = Math.max(0.3, (f(e) - f(k1)) / (e - k1)) * 0.85;
  return [
    [0, 0],
    [q4(x[0]), q4(Math.max(0, f(x[0])))],
    [q4(k1), q4(f(k1))],
    [1.02, q4(f(e) + sl * (1.02 - e))],
    [1.02, 1.02],
    [0, 1.02],
  ];
}

/** The smallest CD45+ low-scatter cluster: its FSC peak and the width of its left side. */
function cells(d: Data): [number, number] | null {
  const A = d["FSC-A"],
    Y = d["SSC-A"],
    c = d["CD45"];
  const n = A.length;
  let low = mask(n, (i) => Y[i] < 0.3 && A[i] < 0.97);
  const peaks = (h: number[], from: number, to: number, frac: number) => {
    const max = Math.max(...h);
    const out: number[] = [];
    for (let i = from; i < to; i++)
      if (h[i] >= h[i - 1] && h[i] > h[i + 1] && h[i] > frac * max) out.push(i);
    return out;
  };
  if (c) {
    const pk = peaks(smooth(histogram(pick(c, low), 100, 0, 1), 2), 1, 99, 0.12);
    const top = pk.length ? pk[pk.length - 1] / 100 : 0.7;
    low = mask(n, (i) => !!low[i] && c[i] > top - 0.12);
  }
  if (count(low) < 150) return null;
  const h = smooth(histogram(pick(A, low), 160, 0, 1), 2.2);
  let pk = peaks(h, 2, 158, 0.2);
  if (!pk.length) return null;
  const edge = quantile(A, 0.01);
  if (c) {
    const near = (q: number) =>
      median(c.filter((_, i) => Y[i] < 0.3 && Math.abs(A[i] - (q + 0.5) / 160) < 0.02));
    const best = Math.max(...pk.map(near).filter((v) => !Number.isNaN(v)));
    const kept = pk.filter((q) => (q + 0.5) / 160 > edge + 0.045 || near(q) > best - 0.04);
    if (kept.length) pk = kept;
  }
  const i = pk[0];
  let l = i;
  while (l > 0 && h[l] > 0.5 * h[i]) l--;
  return [(i + 0.5) / 160, Math.max((i - l) / 160 / 1.177, 0.012)];
}

function debris0(d: Data): number | null {
  const r = cells(d);
  if (!r) return null;
  const [m, sl] = r;
  const A = d["FSC-A"];
  const h = smooth(
    histogram(
      pick(
        A,
        mask(A.length, (i) => d["SSC-A"][i] < 0.35)
      ),
      200,
      0,
      1
    ),
    2
  );
  const lo = Math.trunc(Math.max(0, m - 5 * sl) * 200),
    hi = Math.trunc((m - 2 * sl) * 200);
  if (hi - lo < 3) return m - 2.3 * sl;
  const part = h.slice(lo, hi + 1);
  const k = part.indexOf(Math.min(...part));
  return k > 0 && k < hi - lo && Math.max(...h.slice(lo, lo + k)) > 1.15 * h[lo + k]
    ? (lo + k + 0.5) / 200
    : m - 2.3 * sl;
}

/** Below the smallest cells, or up to where small events stop being CD45 dim. */
function debris(d: Data): number | null {
  let cut = debris0(d);
  const r = cells(d),
    c = d["CD45"];
  if (cut === null || !c || !r) return cut;
  const [m, sl] = r;
  const A = d["FSC-A"],
    Y = d["SSC-A"],
    n = A.length;
  const ref = median(c.filter((_, i) => Y[i] < 0.3 && Math.abs(A[i] - m) < sl));
  let out: number | null = null;
  for (let q = m - 1.9 * sl; q > 0.1; q -= 0.005) {
    const s = mask(n, (i) => Y[i] < 0.3 && A[i] >= q - 0.02 && A[i] < q);
    if (count(s) > 60 && median(pick(c, s)) < ref - 0.07) {
      out = q;
      break;
    }
  }
  if (out !== null && count(mask(n, (i) => Y[i] < 0.3 && A[i] < out!)) > 0.02 * n)
    cut = Math.max(cut, out);
  return cut;
}

const NOT_STEADY = ["Time", "FSC-H", "SSC-H", "FSC-W", "SSC-W"];
/** The stretch of the run where the event rate and every channel stay level. */
function steady(d: Data): [number, number] {
  const T = d["Time"],
    N = 50;
  const h = histogram(T, N, 0, 1);
  const med = median(h);
  const bin = Uint8Array.from(T, (t) => Math.min(Math.floor(t * N), N - 1));
  const bad = h.map((x) => x < 0.35 * med || x > 2.2 * med);
  const bins = Array.from({ length: N }, (_, b) => mask(T.length, (i) => bin[i] === b));
  for (const [name, v] of Object.entries(d)) {
    if (NOT_STEADY.includes(name)) continue;
    const ms = bins.map((m) => (count(m) > 25 ? median(pick(v, m)) : NaN));
    const mv = median(v);
    const sd = 1.48 * median(v.map((x) => Math.abs(x - mv)));
    const center = nanMedian(ms);
    const dv = ms.map((x) => Math.abs(x - center));
    const nz = nanMedian(dv);
    const limit = Math.max(0.5 * sd, 8 * nz, 0.02);
    dv.forEach((x, b) => (bad[b] ||= (Number.isNaN(x) ? 0 : x) > limit));
  }
  let l = 0;
  while (l < Math.floor(N / 3) && bad.slice(l, l + 2).some(Boolean)) l++;
  let r = N;
  while (r > Math.floor((2 * N) / 3) && bad.slice(Math.max(0, r - 2), r).some(Boolean)) r--;
  return [l / N, r / N];
}

const gate = (
  id: string,
  name: string,
  color: string,
  x: string,
  y: string,
  poly: number[][]
): PopDef => ({
  id,
  name,
  color,
  gates: [{ x, y, poly: poly.map(([a, b]) => [q4(a), q4(b)] as [number, number]) }],
});

/** Cleanup gates for a tube, from its stored channels; a gate whose channels are missing is left out. */
export function cleanupGates(d: Data): PopDef[] {
  const out: PopDef[] = [];
  const has = (...c: string[]) => c.every((x) => d[x]?.length);
  if (has("Time", "FSC-A")) {
    const [start, b] = steady(d);
    const a = start === 0 ? -0.02 : start;
    const r = b === 1 ? 1.02 : b;
    out.push(
      gate("cleanup-time", "Time", "#475569", "Time", "FSC-A", [
        [a, -0.02],
        [r, -0.02],
        [r, 1.02],
        [a, 1.02],
      ])
    );
  }
  const s = has("FSC-A", "FSC-H") ? singlets(d) : null;
  if (s) out.push(gate("cleanup-singlets", "Singlets", "#0f766e", "FSC-A", "FSC-H", s));
  if (has("FSC-A", "SSC-A")) {
    const cut = debris(d) ?? 0;
    out.push(
      gate("cleanup-cells", "No debris", "#b45309", "FSC-A", "SSC-A", [
        [cut, -0.02],
        [1.02, -0.02],
        [1.02, 1.02],
        [cut, 1.02],
      ])
    );
  }
  const live = liveCells(d, out);
  if (live) out.push(live);
  return out;
}

/** Cells a viability dye left unstained, among those the other cleanup gates keep; null without a dye or a clear split. */
function liveCells(d: Data, before: PopDef[]): PopDef | null {
  const ids = Object.keys(d);
  const n = ids.length ? d[ids[0]].length : 0;
  if (!n) return null;
  const a = new Uint16Array(n * ids.length);
  ids.forEach((id, c) => {
    for (let e = 0; e < n; e++)
      a[e * ids.length + c] = Math.round(Math.min(1, Math.max(0, d[id][e])) * 65535);
  });
  const ev: EventData = {
    n,
    channels: ids.map((id) => ({ id, scatter: /^[FS]SC/.test(id), ticks: [] })),
    a,
  };
  const g = liveGate(ev, cleanMask(ev, before));
  return g ? gate("cleanup-live", "Live cells", "#7c3aed", g.x, g.y, g.poly) : null;
}

/** The channels of a made tube (see make-tube.ts), as stored positions. */
export function tubeData(ids: string[], bytes: Uint8Array, events: number): Data {
  return Object.fromEntries(
    ids.map((id, c) => [
      id,
      Float64Array.from(
        { length: events },
        (_, e) => ((bytes[c * events * 2 + e] << 8) | bytes[c * events * 2 + events + e]) / 4095
      ),
    ])
  );
}
