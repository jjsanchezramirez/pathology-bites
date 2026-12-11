import { describe, expect, it } from "vitest";
import { gateAround } from "./autogate";
import { computeMasks, count } from "./gate-math";
import type { EventData, Pt } from "./types";

/** Two round clusters of 2,000 events each, from a fixed pseudo-random sequence. */
function twoClusters(x2 = 0.65, y2 = 0.6): EventData {
  let s = 1;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const normal = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
  const a = new Uint16Array(8000);
  for (let e = 0; e < 4000; e++) {
    const [cx, cy] = e < 2000 ? [0.3, 0.3] : [x2, y2];
    a[e * 2] = Math.round((cx + 0.04 * normal()) * 65535);
    a[e * 2 + 1] = Math.round((cy + 0.04 * normal()) * 65535);
  }
  const channel = (id: string) => ({ id, scatter: false, ticks: [] });
  return { n: 4000, channels: [channel("x"), channel("y")], a };
}

const inside = (data: EventData, poly: Pt[]) =>
  computeMasks(data, [{ id: "p", name: "p", color: "", gates: [{ x: "x", y: "y", poly }] }]).p;

describe("gateAround", () => {
  const data = twoClusters();

  it("wraps the clicked cluster and not its neighbor", () => {
    // Clicked off center: it still finds the middle.
    const mask = inside(data, gateAround(data, 0, 1, null, [0.34, 0.33])!);
    expect(count(mask.slice(0, 2000))).toBeGreaterThan(1700);
    expect(count(mask.slice(2000))).toBeLessThan(20);
  });

  it("splits two clusters that touch", () => {
    const close = twoClusters(0.42, 0.42);
    const mask = inside(close, gateAround(close, 0, 1, null, [0.3, 0.3])!);
    expect(count(mask.slice(0, 2000))).toBeGreaterThan(1600);
    expect(count(mask.slice(2000))).toBeLessThan(150);
  });

  it("has 4 or 5 corners, so it is easy to adjust", () => {
    const { length } = gateAround(data, 0, 1, null, [0.65, 0.6])!;
    expect(length).toBeGreaterThanOrEqual(4);
    expect(length).toBeLessThanOrEqual(5);
  });

  it("finds nothing in empty space", () => {
    expect(gateAround(data, 0, 1, null, [0.95, 0.05])).toBeNull();
  });
});
