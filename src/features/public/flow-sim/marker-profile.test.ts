import { describe, expect, it } from "vitest";
import { BINS, profile } from "./marker-profile";
import type { EventData } from "./types";

const data = (values: number[]): EventData => ({
  n: values.length,
  channels: [{ id: "CD3", scatter: false, ticks: [] }],
  a: Uint16Array.from(values),
});
const mid = (bin: number) => Math.round(((bin + 0.5) / BINS) * 65536);

describe("profile", () => {
  it("peaks where the events are, at height 1", () => {
    const p = profile(data([mid(20), mid(20), mid(40)]), 0, null);
    expect(p).toHaveLength(BINS);
    expect(p[20]).toBe(1);
    expect(p[40]).toBeCloseTo(0.5);
  });
  it("counts only the population", () => {
    const p = profile(data([mid(20), mid(20), mid(40)]), 0, Uint8Array.from([0, 0, 1]));
    expect(p[20]).toBe(0);
    expect(p[40]).toBe(1);
  });
  it("is not flattened by events piled up at the end of the scale", () => {
    const p = profile(data([...Array(50).fill(65535), mid(20)]), 0, null);
    expect(p[20]).toBe(1);
    expect(p[BINS - 1]).toBe(1);
  });
  it("is flat for an empty population", () => {
    expect(profile(data([mid(20)]), 0, Uint8Array.from([0])).every((v) => v === 0)).toBe(true);
  });
});
