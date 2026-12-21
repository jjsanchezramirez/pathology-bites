import { Logicle } from "@/features/public/flow-sim/logicle";
import { markerTicks } from "@/features/public/flow-sim/scale";
import type { Tick } from "@/features/public/flow-sim/types";
import { kindOf, MAX_EVENTS, type UploadTube } from "../upload-schema";
import { accessor, buildCompensation } from "./compensation";
import { cleanMarker } from "./naming";
import type { FcsFile } from "./types";

/**
 * Turns a parsed FCS file into an upload: new events, not the patient's. Every event is a real one
 * moved by a small random amount (JITTER of the axis, under a pixel on a plot), at most MAX_EVENTS
 * of them, in random order. Only the numbers and the channel names chosen leave the browser; the
 * file's header (names, dates, instrument, file name) is never copied.
 */
export const JITTER = 0.002;

/** Markers are stored biexponential, as scale.ts expects. */
const biex = new Logicle(262144, 1, 4.5, 0).fastForward();

export interface ChannelChoice {
  /** Position in the file. */
  index: number;
  /** What the file calls it, shown in the dialog only. */
  detector: string;
  stain: string;
  /** The name it will be stored under; null = left out. */
  id: string | null;
}

/** "TCR a/b" -> "TCR-αβ" and the like; null when the name is not one the library allows. */
export function markerName(stain: string, detector: string): string | null {
  const s = `${stain} ${detector}`;
  if (/TCR\s*-?\s*(a|α)\s*\/?\s*(b|β)/i.test(s)) return "TCR-αβ";
  if (/TCR\s*-?\s*(g|γ)\s*\/?\s*(d|δ)/i.test(s)) return "TCR-γδ";
  if (/7-?AAD/i.test(s)) return "7-AAD";
  const m = /CD(\d{1,3})([a-z]?)\s*\+\s*(?:CD)?(\d{1,3})/i.exec(stain);
  if (m) return `CD${m[1]}${m[2]}+${m[3]}`;
  const id = cleanMarker({ name: detector, stain });
  const fixed = /^cd\d/i.test(id) ? "CD" + id.slice(2) : id;
  return kindOf(fixed) === "marker" ? fixed : null;
}

/** The channels of a file and what each would be stored as. Unstained channels are left out. */
export function channelChoices(f: FcsFile): ChannelChoice[] {
  const used = new Set<string>();
  return f.params.map((p) => {
    const name = p.name.toUpperCase();
    let id: string | null = /^(FSC|SSC)-[AHW]$/.test(name)
      ? name
      : /^TIME$/.test(name)
        ? "Time"
        : p.stain.trim()
          ? markerName(p.stain, p.name)
          : null;
    if (id && used.has(id)) id = null;
    if (id) used.add(id);
    return { index: p.index, detector: p.name, stain: p.stain, id };
  });
}

function niceTicks(top: number, unit: string, fmt: (v: number) => string): Tick[] {
  const step0 = Math.pow(10, Math.floor(Math.log10(top / 4)));
  const step = step0 * ([1, 2, 5, 10].find((m) => top / (step0 * m) <= 6) ?? 10);
  const ticks: Tick[] = [];
  for (let v = 0; v <= top + 1e-9; v += step)
    ticks.push({ u: v / top, label: fmt(v) + unit, major: true });
  return ticks;
}
const kilo = (v: number) =>
  v >= 1e6
    ? `${+(v / 1e6).toFixed(1)}M`
    : v >= 1e3
      ? `${+(v / 1e3).toFixed(1)}K`
      : String(Math.round(v));
const seconds = (v: number) => String(+v.toFixed(v < 10 ? 2 : 0));

/** A standard normal number. */
function gauss(rng: () => number) {
  return Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
}

export function makeTube(
  f: FcsFile,
  choices: ChannelChoice[],
  rng: () => number = Math.random
): UploadTube {
  const chosen = choices.filter((c): c is ChannelChoice & { id: string } => c.id !== null);
  const total = Math.floor(f.data.length / f.par);
  const n = Math.min(total, MAX_EVENTS);
  // Which events, in a random order: the first n of a shuffle.
  const order = new Uint32Array(total);
  for (let i = 0; i < total; i++) order[i] = i;
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(rng() * (total - i));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const comp = buildCompensation(f);
  const bytes = new Uint8Array(n * chosen.length * 2);
  const u = new Float64Array(n);
  const channels = chosen.map((c, k) => {
    const p = f.params[c.index];
    const get = accessor(f, comp, c.index, true);
    // A name not on the list (the public viewer keeps every channel) is read as a marker.
    const kind = kindOf(c.id) ?? "marker";
    for (let e = 0; e < n; e++) u[e] = get(order[e]);
    let ticks: Tick[];
    if (kind === "marker") {
      for (let e = 0; e < n; e++) u[e] = biex(u[e]);
      ticks = markerTicks("biex");
    } else if (kind === "scatter") {
      const top = p.displayMax > 0 ? p.displayMax : 262144;
      for (let e = 0; e < n; e++) u[e] /= top;
      ticks = niceTicks(top, "", kilo);
    } else {
      // Time from the first event on, never the clock time.
      let lo = Infinity,
        hi = -Infinity;
      for (let e = 0; e < n; e++) {
        lo = Math.min(lo, u[e]);
        hi = Math.max(hi, u[e]);
      }
      const span = hi - lo || 1;
      for (let e = 0; e < n; e++) u[e] = (u[e] - lo) / span;
      // Some instruments record a time step that is off by orders of magnitude: no labels then.
      const length = span * f.timestep;
      ticks = length >= 0.1 && length <= 3600 ? niceTicks(length, "s", seconds) : [];
    }
    const high = k * n * 2;
    for (let e = 0; e < n; e++) {
      let x = u[e];
      // Events piled on an edge stay there; the rest move a little.
      if (x > 0 && x < 1) x += gauss(rng) * JITTER;
      const v = Math.round(Math.min(1, Math.max(0, x)) * 4095);
      bytes[high + e] = v >> 8;
      bytes[high + n + e] = v & 255;
    }
    return { id: c.id, scatter: kind !== "marker", ticks };
  });
  let data = "";
  for (let i = 0; i < bytes.length; i += 0x8000)
    data += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return { events: n, channels, data: btoa(data) };
}
