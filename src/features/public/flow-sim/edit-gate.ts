import { inPoly } from "./gate-math";
import type { Scale } from "./scale";
import type { Pt } from "./types";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Share of an axis a moved gate must still reach into, and how far past the plot its points may go. */
const IN_VIEW = 0.05;
const FURTHEST = 0.9;

/**
 * A polygon moved by `by`, in shares of the axes as shown. It keeps its shape on screen whatever the
 * scale. It may go past the edge of the plot, but part of it always stays in view, to be dragged back by.
 * An axis it does not move along keeps its exact positions.
 */
export function movePoly(poly: Pt[], by: Pt, scales: [Scale | null, Scale | null]): Pt[] {
  const axis = (i: 0 | 1) => {
    const s = scales[i];
    const at = poly.map((p) => s?.toShown(p[i]) ?? p[i]);
    const from = Math.min(...at);
    const to = Math.max(...at);
    const least = Math.max(IN_VIEW - to, -FURTHEST - from);
    const most = Math.min(1 - IN_VIEW - from, 1 + FURTHEST - to);
    const d = clamp(by[i], Math.min(0, least), Math.max(0, most));
    return d === 0 ? poly.map((p) => p[i]) : at.map((u) => s?.toStored(u + d) ?? u + d);
  };
  const ys = axis(1);
  return axis(0).map((x, k) => [x, ys[k]]);
}

/** Pieces each edge is cut into: a straight edge curves when an axis is remapped. */
const PIECES = 24;

/** Where on the outline a press landed: the point of it nearest to `at`, both in screen pixels. */
export function nearestOnOutline(poly: Pt[], at: Pt, toScreen: (p: Pt) => Pt): { index: number; point: Pt } {
  let best = { index: 0, point: poly[0], d: Infinity };
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const along = (t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    for (let k = 0; k < PIECES; k++) {
      const [x0, y0] = toScreen(along(k / PIECES));
      const [x1, y1] = toScreen(along((k + 1) / PIECES));
      const len2 = (x1 - x0) ** 2 + (y1 - y0) ** 2;
      const t = len2 ? clamp(((at[0] - x0) * (x1 - x0) + (at[1] - y0) * (y1 - y0)) / len2, 0, 1) : 0;
      const d = Math.hypot(x0 + t * (x1 - x0) - at[0], y0 + t * (y1 - y0) - at[1]);
      if (d < best.d) best = { index: i + 1, point: along((k + t) / PIECES), d };
    }
  });
  return { index: best.index, point: best.point };
}

function area(poly: Pt[]) {
  return Math.abs(poly.reduce((s, [x, y], i) => {
    const [x2, y2] = poly[(i + 1) % poly.length];
    return s + x * y2 - x2 * y;
  }, 0));
}

/** The smallest polygon around a point, so a gate lying inside a bigger one can still be reached. */
export function smallestAt<T extends { poly: Pt[] }>(items: T[], [x, y]: Pt): T | undefined {
  return items.filter((i) => inPoly(i.poly, x, y)).sort((a, b) => area(a.poly) - area(b.poly))[0];
}

/** True while keys belong to a text field, a menu or a dialog. */
export function keysTaken(e: KeyboardEvent): boolean {
  const el = e.target instanceof HTMLElement ? e.target : null;
  return !!el?.closest("input, textarea, select, [contenteditable=true], [role=dialog], [role=listbox], [role=menu]");
}
