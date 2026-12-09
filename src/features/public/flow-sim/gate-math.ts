import type { EventData, PopDef, Pt } from "./types";

export function inPoly(p: Pt[], x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Membership of every population (inside its parent), in definition order. */
export function computeMasks(d: EventData, pops: PopDef[]): Record<string, Uint8Array> {
  const P = d.channels.length;
  const idx = (id: string) => d.channels.findIndex((c) => c.id === id);
  const out: Record<string, Uint8Array> = {};
  for (const pop of pops) {
    const m = new Uint8Array(d.n);
    const xi = idx(pop.x);
    const yi = idx(pop.y);
    const par = pop.parent ? out[pop.parent] : null;
    if (xi >= 0 && yi >= 0) {
      for (let e = 0; e < d.n; e++) {
        if (par && !par[e]) continue;
        if (inPoly(pop.poly, d.a[e * P + xi] / 65535, d.a[e * P + yi] / 65535)) m[e] = 1;
      }
    }
    out[pop.id] = m;
  }
  return out;
}

export function count(m: Uint8Array): number {
  let c = 0;
  for (let i = 0; i < m.length; i++) c += m[i];
  return c;
}

export async function loadEvents(dataUrl: string): Promise<EventData> {
  const meta = await (await fetch(`${dataUrl}/channels.json`)).json();
  const buf = await (await fetch(`${dataUrl}/events.u16`)).arrayBuffer();
  return { n: meta.events, channels: meta.channels, a: new Uint16Array(buf) };
}
