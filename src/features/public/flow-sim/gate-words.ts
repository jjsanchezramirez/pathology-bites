import { MAP_AXES } from "./map-file";
import { markerLabel } from "./phenotype";
import type { Gate } from "./types";

/**
 * A gate in words, from where it lies on each of its axes: "CD2+ CD3−", "SSC low CD45+", "UMAP".
 * `mid` gives each axis its dividing point (a marker's cutoff, the middle of a scatter channel),
 * stored 0..1; null when it has none.
 */
export function gateWords(g: Gate, mid: (id: string) => number | null, scatter: (id: string) => boolean): string {
  if ((MAP_AXES as readonly string[]).includes(g.x)) return "UMAP";
  const part = (id: string, k: 0 | 1) => {
    const at = mid(id);
    if (at === null) return "";
    const vals = g.poly.map((p) => p[k]);
    const [lo, hi] = [Math.min(...vals), Math.max(...vals)];
    const side = lo >= at ? 1 : hi <= at ? -1 : 0;
    if (!side) return "";
    if (scatter(id)) return `${id.replace(/-[AHW]$/, "")} ${side > 0 ? "high" : "low"}`;
    return `${markerLabel(id)}${side > 0 ? "+" : "−"}`;
  };
  // Side scatter first, as it is said: "SSC low CD45+".
  const parts = [part(g.x, 0), part(g.y, 1)].filter(Boolean).sort((a, b) => Number(/SC /.test(b)) - Number(/SC /.test(a)));
  return parts.length ? parts.join(" ") : `${markerLabel(g.y)} vs ${markerLabel(g.x)}`;
}

/** A piece of a population's logic line; `flip` = the gate a click on this "and"/"or" switches. */
export interface Piece {
  text: string;
  flip?: number;
}

/**
 * A population's gates as one line: its ways in joined by "or", then its trims by "and".
 * "(CD2+ CD3− or CD7+ CD3−) and UMAP". Ways narrowed by more than one gate (older cases) read as
 * "(A and B)", and only their "and" can't be switched.
 */
export function logicLine(gates: Gate[], words: string[]): Piece[] {
  const ways: number[][] = [];
  const trims: number[] = [];
  gates.forEach((g, i) => {
    if (g.trim) trims.push(i);
    else if (g.or || !ways.length) ways.push([i]);
    else ways[ways.length - 1].push(i);
  });
  const out: Piece[] = [];
  const wrapWays = ways.length > 1 && trims.length > 0;
  if (wrapWays) out.push({ text: "(" });
  ways.forEach((w, k) => {
    if (k) out.push({ text: " or ", ...(w.length === 1 ? { flip: w[0] } : {}) });
    const inner = w.map((i) => words[i]).join(" and ");
    out.push({ text: w.length > 1 && (ways.length > 1 || trims.length) ? `(${inner})` : inner });
  });
  if (wrapWays) out.push({ text: ")" });
  trims.forEach((i, k) => {
    if (k || ways.length) out.push({ text: " and ", flip: i });
    out.push({ text: words[i] });
  });
  return out;
}
