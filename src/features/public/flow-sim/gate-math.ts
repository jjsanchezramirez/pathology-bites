import { isLocal, localEvents } from "./local-tubes";
import { flowDataUrl } from "./data-url";
import { unpackEvents } from "./packed-events";
import { trimsOf, waysIn } from "./gate-groups";
import type { EventData, Gate, PopDef, Pt } from "./types";

export function inPoly(p: Pt[], x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export interface TreeRow {
  pop: PopDef;
  depth: number;
}

/** Populations in pre-order (parent before children, siblings in definition order). */
export function treeOrder(pops: PopDef[]): TreeRow[] {
  const ids = new Set(pops.map((p) => p.id));
  const out: TreeRow[] = [];
  const walk = (parent: string | undefined, depth: number) => {
    for (const p of pops) {
      const par = p.parent && ids.has(p.parent) ? p.parent : undefined;
      if (par === parent) {
        out.push({ pop: p, depth });
        walk(p.id, depth + 1);
      }
    }
  };
  walk(undefined, 0);
  return out;
}

/** The population and everything that depends on it: what lies inside it, and what is combined from it. */
export function subtree(pops: PopDef[], id: string): Set<string> {
  const s = new Set([id]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const p of pops) {
      if (!s.has(p.id) && [p.parent, ...(p.combo?.in ?? []), ...(p.combo?.out ?? [])].some((q) => q && s.has(q))) {
        s.add(p.id);
        grew = true;
      }
    }
  }
  return s;
}

function gateTest(d: EventData, g: Gate): ((e: number) => boolean) | null {
  const P = d.channels.length;
  const xi = d.channels.findIndex((c) => c.id === g.x);
  const yi = d.channels.findIndex((c) => c.id === g.y);
  if (xi < 0 || yi < 0 || g.poly.length < 3) return null;
  let x0 = 1, x1 = 0, y0 = 1, y1 = 0;
  for (const [u, v] of g.poly) {
    x0 = Math.min(x0, u);
    x1 = Math.max(x1, u);
    y0 = Math.min(y0, v);
    y1 = Math.max(y1, v);
  }
  const a = d.a;
  return (e) => {
    const u = a[e * P + xi] / 65535;
    const v = a[e * P + yi] / 65535;
    return u >= x0 && u <= x1 && v >= y0 && v <= y1 && inPoly(g.poly, u, v);
  };
}

/** Events inside every cleanup gate; null when the tube has none. A gate on a channel it lacks is skipped. */
export function cleanMask(d: EventData, cleanup: PopDef[] = []): Uint8Array | null {
  const tests = cleanup.flatMap((p) => p.gates).flatMap((g) => gateTest(d, g) ?? []);
  if (!tests.length) return null;
  return Uint8Array.from({ length: d.n }, (_, e) => (tests.every((t) => t(e)) ? 1 : 0));
}

/**
 * Membership of every population: inside its parent and its gates (or combination), among the `clean`
 * events. With `untrimmed`, the populations with trims are also filled in there as they are before them.
 */
export function computeMasks(
  d: EventData,
  pops: PopDef[],
  clean: Uint8Array | null = null,
  untrimmed?: Record<string, Uint8Array>
): Record<string, Uint8Array> {
  const byId = new Map(pops.map((p) => [p.id, p]));
  const out: Record<string, Uint8Array> = {};
  /** Computes the parent first; undefined if there is no such population. */
  const visit = (id: string): Uint8Array | undefined => {
    const pop = byId.get(id);
    if (!pop) return undefined;
    if (out[id]) return out[id];
    const m = (out[id] = new Uint8Array(d.n)); // set before recursing, so a loop ends as empty
    const par = pop.parent ? visit(pop.parent) : undefined;
    if (pop.combo) {
      const { in: some, out: none, all } = pop.combo;
      const ins = some.map(visit);
      const outs = none.map(visit);
      const inside = (e: number) => (q: Uint8Array | undefined) => !!q?.[e];
      for (let e = 0; e < d.n; e++) {
        if ((clean && !clean[e]) || (par && !par[e]) || outs.some(inside(e))) continue;
        if (!ins.length || (all ? ins.every(inside(e)) : ins.some(inside(e)))) m[e] = 1;
      }
      return m;
    }
    // A gate on a channel this tube lacks matches nothing, rather than silently everything.
    const own = waysIn(pop.gates);
    const ways = own.map((gates) => gates.map((g) => gateTest(d, g))).filter((tests) => tests.every((t) => t !== null));
    if (own.length && !ways.length) return m;
    const trims = trimsOf(pop.gates).map((g) => gateTest(d, g));
    if (trims.some((t) => t === null)) return m;
    const before = trims.length && untrimmed ? (untrimmed[id] = new Uint8Array(d.n)) : null;
    for (let e = 0; e < d.n; e++) {
      if ((clean && !clean[e]) || (par && !par[e])) continue;
      if (ways.length && !ways.some((tests) => tests.every((t) => t(e)))) continue;
      if (before) before[e] = 1;
      if (trims.every((t) => t!(e))) m[e] = 1;
    }
    return m;
  };
  for (const p of pops) visit(p.id);
  return out;
}

/** Events in any of these. */
export function union(n: number, masks: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(n);
  for (const m of masks) for (let e = 0; e < n; e++) out[e] |= m[e];
  return out;
}

export function count(m: Uint8Array): number {
  let c = 0;
  for (let i = 0; i < m.length; i++) c += m[i];
  return c;
}

/**
 * For each event: 0 = no shown population, k = shown[k-1]. `shown` must be in tree order,
 * so a child drawn later wins over its parent.
 */
export function ownerOf(n: number, masks: Record<string, Uint8Array>, shown: PopDef[]): Uint8Array {
  const o = new Uint8Array(n);
  shown.forEach((p, k) => {
    const m = masks[p.id];
    if (m) for (let e = 0; e < n; e++) if (m[e]) o[e] = k + 1;
  });
  return o;
}

export async function loadEvents(dataUrl: string): Promise<EventData> {
  if (isLocal(dataUrl)) return localEvents(dataUrl);
  const get = async (file: string) => {
    const r = await fetch(flowDataUrl(`${dataUrl}/${file}`));
    if (!r.ok) throw new Error(`${file}: ${r.status}`);
    return r;
  };
  const meta = await get("channels.json").then((r) => r.json());
  const packed = meta.format === "p12";
  const buf = await get(packed ? "events.p12.br" : "events.u16").then((r) => r.arrayBuffer());
  const a = packed
    ? unpackEvents(new Uint8Array(buf), meta.events, meta.channels.length)
    : new Uint16Array(buf);
  return { n: meta.events, channels: meta.channels, a };
}
