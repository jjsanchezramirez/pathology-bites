import { computeMasks } from "./gate-math";
import { MAP_PANEL, withMap } from "./map-file";
import { markersOf } from "./phenotype";
import { describe, expect, it } from "vitest";
import { packEvents, unpackEvents } from "./packed-events";
import { makeMap } from "./umap";
import type { EventData, Gate } from "./types";

const ch = (id: string, scatter = false) => ({ id, scatter, ticks: [] });
/** 300 events in two clear groups by CD3 and CD19; scatter and time are noise. */
const N = 300;
const group = (e: number) => e % 2;
const data: EventData = {
  n: N,
  channels: [ch("FSC-A", true), ch("CD3"), ch("CD19"), ch("CD45"), ch("Time", true)],
  a: Uint16Array.from({ length: N * 5 }, (_, i) => {
    const [e, c] = [Math.floor(i / 5), i % 5];
    const noise = (i * 7919) % 3000;
    if (c === 1) return (group(e) ? 50000 : 8000) + noise;
    if (c === 2) return (group(e) ? 8000 : 50000) + noise;
    return c === 3 ? 40000 + noise : (i * 104729) % 65536;
  }),
};
const at = (map: Uint16Array, e: number) => [map[e * 2], map[e * 2 + 1]];

describe("makeMap", () => {
  const clean = Uint8Array.from({ length: N }, (_, e) => (e < 280 ? 1 : 0));
  const progress: number[] = [];
  const map = makeMap(data, clean, (p) => progress.push(p));

  it("keeps like events together and unlike ones apart", () => {
    // An event's nearest neighbor on the map is of its own group.
    for (let e = 0; e < 280; e++) {
      const far = (o: number) => Math.hypot(at(map, e)[0] - at(map, o)[0], at(map, e)[1] - at(map, o)[1]);
      let best = e ? 0 : 1;
      for (let o = 0; o < 280; o++) if (o !== e && far(o) < far(best)) best = o;
      expect(group(best)).toBe(group(e));
    }
  });

  it("gives events the cleanup gates removed the place of one like them", () => {
    for (let e = 280; e < N; e++) {
      const twin = Array.from({ length: 280 }, (_, o) => o).find((o) => String(at(map, o)) === String(at(map, e)));
      expect(twin).toBeDefined();
      expect(group(twin!)).toBe(group(e));
    }
  });

  it("gives the same map every time, and reports how far along it is", () => {
    expect(makeMap(data, clean, () => {})).toEqual(map);
    expect(progress.at(-1)).toBeGreaterThan(0.9);
  });

  it("is stored and read back to within a hair", () => {
    const back = unpackEvents(packEvents(map, N, 2), N, 2);
    back.forEach((v, i) => expect(Math.abs(v - map[i])).toBeLessThan(9));
  });
});

describe("gating on the map", () => {
  it("adds each event's place as two channels a gate can use, which are no markers", () => {
    const d: EventData = { n: 2, channels: [{ id: "CD3", scatter: false, ticks: [] }], a: Uint16Array.from([7, 9]) };
    const m = withMap(d, Uint16Array.from([10000, 10000, 60000, 60000]));
    expect([...m.a]).toEqual([7, 10000, 10000, 9, 60000, 60000]);
    expect(markersOf(m).map((c) => c.id)).toEqual(["CD3"]);
    const gate: Gate = { ...MAP_PANEL, poly: [[0.8, 0.8], [1, 0.8], [1, 1], [0.8, 1]] };
    const pop = { id: "g", name: "G", color: "#000000", gates: [gate] };
    expect([...computeMasks(m, [pop]).g]).toEqual([0, 1]);
    // Without its map a gate takes in nothing, rather than everything.
    expect([...computeMasks(d, [pop]).g]).toEqual([0, 0]);
  });
});
