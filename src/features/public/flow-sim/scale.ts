import { Logicle } from "./logicle";
import type { Tick } from "./types";

/**
 * Marker channels are stored biexponential (logicle: top 262144, width 1, 4.5 decades; see the
 * converter in the FCS viewer repo). The other log modes are display-only remaps of those
 * positions, so gates and counts never change when the axis does.
 */
export type ScaleMode = "biex" | "log" | "arcsinh";

/**
 * What an axis shows. "full" is the stored scale over its whole range (biexponential for markers,
 * linear for scatter) and is where every axis starts; "fit" is that scale zoomed to the events.
 */
export type AxisView = "full" | "fit" | "log" | "arcsinh";
const MARKER_VIEWS: AxisView[] = ["full", "fit", "log", "arcsinh"];
const SCATTER_VIEWS: AxisView[] = ["full", "fit"];

/** The view a click on the axis numbers moves to. */
export function nextView(view: AxisView | undefined, scatter: boolean): AxisView {
  const views = scatter ? SCATTER_VIEWS : MARKER_VIEWS;
  return views[(views.indexOf(view ?? "full") + 1) % views.length];
}
export const scaleOf = (view: AxisView | undefined): ScaleMode =>
  view === "log" || view === "arcsinh" ? view : "biex";
export function viewName(view: AxisView | undefined, scatter: boolean): string {
  if (view === "fit") return "fit to events";
  return scatter ? "full range" : scaleOf(view) === "biex" ? "biexponential" : scaleOf(view);
}

const TOP = 262144;
const logicle = new Logicle(TOP, 1, 4.5, 0);
const biex = logicle.fastForward();

const COFACTOR = 260;
const LOG_FLOOR = 10;
const lo = Math.asinh(-3);
const hi = Math.asinh(TOP / COFACTOR);

const clamp = (u: number) => Math.min(1, Math.max(0, u));

/** Axis position (0..1) of a fluorescence value, and back. */
const AXIS: Record<ScaleMode, { at: (v: number) => number; value: (u: number) => number }> = {
  biex: { at: biex, value: (u) => logicle.inverse(u) },
  log: {
    at: (v) => clamp(Math.log10(Math.max(v, LOG_FLOOR) / LOG_FLOOR) / Math.log10(TOP / LOG_FLOOR)),
    value: (u) => LOG_FLOOR * Math.pow(TOP / LOG_FLOOR, u),
  },
  arcsinh: {
    at: (v) => clamp((Math.asinh(v / COFACTOR) - lo) / (hi - lo)),
    value: (u) => COFACTOR * Math.sinh(lo + u * (hi - lo)),
  },
};

/**
 * Gates may reach past the plot (below 0, above 1), where there are no values to convert: there the
 * stored and the shown position are the same on every scale.
 */
const beyond = (f: (u: number) => number) => (u: number) => (u < 0 || u > 1 ? u : f(u));

export interface Scale {
  /** Stored position (0..1) to position on this axis. */
  toShown: (u: number) => number;
  toStored: (u: number) => number;
  /** toShown for every stored uint16, for drawing. */
  lut: Uint16Array;
}

const cache = new Map<ScaleMode, Scale>();

/** null = the stored positions are already what is shown. */
export function scaleFor(mode: ScaleMode): Scale | null {
  if (mode === "biex") return null;
  let s = cache.get(mode);
  if (!s) {
    const toShown = beyond((u) => AXIS[mode].at(logicle.inverse(u)));
    const lut = new Uint16Array(65536);
    for (let i = 0; i < lut.length; i++) lut[i] = Math.round(toShown(i / 65535) * 65535);
    s = { toShown, toStored: beyond((u) => clamp(biex(AXIS[mode].value(u)))), lut };
    cache.set(mode, s);
  }
  return s;
}

/** Labelled values, most important first: when two would collide, the earlier one wins. */
const MAJORS: [number, string][] = [
  [0, "0"],
  [1e3, "10³"],
  [1e4, "10⁴"],
  [1e5, "10⁵"],
  [-1e3, "−10³"],
  [1e2, "10²"],
  [-1e2, "−10²"],
];

export function markerTicks(mode: ScaleMode): Tick[] {
  const { at, value } = AXIS[mode];
  const min = value(0);
  const max = value(1);
  const on = (v: number) => v >= min && v <= max && !(mode === "log" && v < LOG_FLOOR);
  const ticks: Tick[] = MAJORS.filter(([v]) => on(v)).map(([v, label]) => ({ u: at(v), label, major: true }));
  for (const base of [1e1, 1e2, 1e3, 1e4])
    for (let m = 2; m <= 9; m++)
      for (const v of mode === "log" ? [base * m] : [base * m, -base * m])
        if (on(v) && Math.abs(v) >= 100) ticks.push({ u: at(v), label: "", major: false });
  return ticks;
}

/** Blank any label that would run into one listed before it. `px` is the axis length. */
export function declutter(ticks: Tick[], px: number, labelSize: (label: string) => number): Tick[] {
  const placed: [number, number][] = [];
  return ticks.map((t) => {
    if (!t.major || !t.label) return t;
    const half = labelSize(t.label) / 2 + 2;
    const from = t.u * px - half;
    const to = t.u * px + half;
    if (placed.some(([a, b]) => from < b && to > a)) return { ...t, label: "" };
    placed.push([from, to]);
    return t;
  });
}

/** Blank space left at each end of a fitted axis, as a share of the axis. */
const MARGIN = 0.02;
/** Share of events at each end allowed to pile up on the edge, so a few strays don't set the range. */
const STRAYS = 0.0005;
const MIN_SPAN = 0.25;

/**
 * The part of a channel's stored range (0..1) that holds its events. `keep` are positions that
 * must stay visible whatever the events do (gate corners; past the plot's edge counts as at it).
 */
export function extent(
  a: Uint16Array,
  channels: number,
  i: number,
  keep: number[] = [],
  mask: Uint8Array | null = null
): [number, number] {
  const bins = new Uint32Array(1024);
  let n = 0;
  for (let e = 0; e < a.length / channels; e++) {
    if (mask && !mask[e]) continue;
    bins[a[e * channels + i] >> 6]++;
    n++;
  }
  if (!n) return [0, 1];
  const held = keep.map(clamp);
  const skip = Math.floor(n * STRAYS);
  let from = 0;
  for (let seen = bins[0]; from < 1023 && seen <= skip; seen += bins[++from]);
  let to = 1023;
  for (let seen = bins[1023]; to > 0 && seen <= skip; seen += bins[--to]);
  return [Math.min(from / 1024, ...held), Math.max((to + 1) / 1024, ...held)];
}

const fitted = new WeakMap<Scale | typeof LINEAR, Map<string, Scale>>();
const LINEAR = {};

/** Zoom a scale so that the stored range `from`..`to` fills the axis, with a small margin. */
export function fitScale(base: Scale | null, [from, to]: [number, number]): Scale {
  // Every plot asks again on every render; the answer only depends on these three.
  const byRange = fitted.get(base ?? LINEAR) ?? new Map<string, Scale>();
  fitted.set(base ?? LINEAR, byRange);
  const key = `${from}:${to}`;
  const known = byRange.get(key);
  if (known) return known;

  const shown = (u: number) => base?.toShown(u) ?? u;
  let a = shown(from) - MARGIN;
  let b = shown(to) + MARGIN;
  // A channel with all its events in one spot shouldn't be blown up to fill the plot.
  const grow = Math.max(0, MIN_SPAN - (b - a)) / 2;
  a = Math.max(-MARGIN, a - grow);
  b = Math.min(1 + MARGIN, b + grow);
  const toShown = (u: number) => (shown(u) - a) / (b - a);
  let table: Uint16Array | null = null;
  const scale: Scale = {
    toShown,
    toStored: (s) => {
      const u = a + s * (b - a);
      return base ? base.toStored(u) : u;
    },
    get lut() {
      if (!table) {
        table = new Uint16Array(65536);
        const from = base?.lut;
        const k = 65535 / (b - a);
        for (let i = 0; i < table.length; i++)
          table[i] = Math.min(65535, Math.max(0, Math.round(((from ? from[i] : i) / 65535 - a) * k)));
      }
      return table;
    },
  };
  byRange.set(key, scale);
  return scale;
}

/** Move ticks (positions on the unfitted axis) onto the fitted one, dropping those outside it. */
export function fitTicks(ticks: Tick[], base: Scale | null, fitted: Scale): Tick[] {
  return ticks
    .map((t) => ({ ...t, u: fitted.toShown(base ? base.toStored(t.u) : t.u) }))
    .filter((t) => t.u >= 0 && t.u <= 1);
}
