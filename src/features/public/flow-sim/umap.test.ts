import { describe, expect, it } from "vitest";
import { packEvents, unpackEvents } from "./packed-events";
import { makeMap } from "./umap";
import type { EventData } from "./types";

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
