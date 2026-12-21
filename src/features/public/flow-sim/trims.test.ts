import { describe, expect, it } from "vitest";
import { addTrim, flipTrim, waysIn } from "./gate-groups";
import { computeMasks } from "./gate-math";
import { gateWords, logicLine } from "./gate-words";
import type { EventData, Gate, PopDef } from "./types";

// Events at (0.1,0.1) (0.9,0.1) (0.9,0.9) (0.1,0.9) on channels A and B.
const U = (v: number) => Math.round(v * 65535);
const data: EventData = {
  n: 4,
  channels: [
    { id: "A", scatter: false, ticks: [] },
    { id: "B", scatter: false, ticks: [] },
  ],
  a: new Uint16Array([0.1, 0.1, 0.9, 0.1, 0.9, 0.9, 0.1, 0.9].map(U)),
};
const right: Gate = { x: "A", y: "B", poly: [[0.5, 0], [1, 0], [1, 1], [0.5, 1]] };
const top: Gate = { x: "A", y: "B", poly: [[0, 0.5], [1, 0.5], [1, 1], [0, 1]] };
const left: Gate = { x: "A", y: "B", poly: [[0, 0], [0.5, 0], [0.5, 1], [0, 1]] };
const pop = (gates: Gate[]): PopDef => ({ id: "p", name: "P", color: "#000", gates });
const members = (gates: Gate[], untrimmed?: Record<string, Uint8Array>) =>
  Array.from(computeMasks(data, [pop(gates)], null, untrimmed).p);

describe("trims", () => {
  it("keeps only cells that also pass every trim, whichever way they came in", () => {
    // (right or left) and top
    expect(members([right, { ...left, or: true }, { ...top, trim: true }])).toEqual([0, 0, 1, 1]);
  });

  it("gives the population before its trims, for its own plot", () => {
    const before: Record<string, Uint8Array> = {};
    expect(members([right, { ...top, trim: true }], before)).toEqual([0, 0, 1, 0]);
    expect(Array.from(before.p)).toEqual([0, 1, 1, 0]);
  });

  it("with trims only, trims the whole parent", () => {
    expect(members([{ ...top, trim: true }])).toEqual([0, 0, 1, 1]);
  });

  it("leaves trims out of the ways in", () => {
    expect(waysIn([right, { ...top, trim: true }, { ...left, or: true }])).toEqual([[right], [{ ...left, or: true }]]);
  });

  it("adds a trim and switches it back to another way in", () => {
    const gates = addTrim([right], { ...top, or: true });
    expect(gates[1]).toEqual({ ...top, trim: true });
    expect(flipTrim(gates, 1)[1]).toEqual({ ...top, or: true });
    expect(flipTrim(flipTrim(gates, 1), 1)[1]).toEqual({ ...top, trim: true });
  });
});

describe("gates in words", () => {
  const mid = (id: string) => ({ CD2: 0.5, CD3: 0.5, "SSC-A": 0.3, CD45: 0.5 })[id] ?? null;
  const scatter = (id: string) => id.startsWith("SSC");
  const corner = (x: string, y: string, [x0, x1]: number[], [y0, y1]: number[]): Gate => ({
    x,
    y,
    poly: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]],
  });

  it("names a gate by the side of each axis it lies on", () => {
    expect(gateWords(corner("CD2", "CD3", [0.6, 1], [0, 0.4]), mid, scatter)).toBe("CD2+ CD3−");
    expect(gateWords(corner("CD45", "SSC-A", [0.6, 1], [0, 0.2]), mid, scatter)).toBe("SSC low CD45+");
    expect(gateWords(corner("CD2", "CD3", [0.2, 1], [0.2, 1]), mid, scatter)).toBe("CD3 vs CD2");
    expect(gateWords(corner("UMAP 1", "UMAP 2", [0, 1], [0, 1]), mid, scatter)).toBe("UMAP");
  });

  it("joins ways with or and trims with and, and says which word switches which gate", () => {
    const line = logicLine([right, { ...left, or: true }, { ...top, trim: true }], ["A", "B", "C"]);
    expect(line.map((p) => p.text).join("")).toBe("(A or B) and C");
    expect(line.filter((p) => p.flip !== undefined).map((p) => [p.text.trim(), p.flip])).toEqual([
      ["or", 1],
      ["and", 2],
    ]);
  });

  it("reads an older narrowed way in brackets, its and fixed", () => {
    const line = logicLine([right, left, { ...top, trim: true }], ["A", "B", "C"]);
    expect(line.map((p) => p.text).join("")).toBe("(A and B) and C");
    expect(line.filter((p) => p.flip !== undefined).map((p) => p.flip)).toEqual([2]);
  });
});
