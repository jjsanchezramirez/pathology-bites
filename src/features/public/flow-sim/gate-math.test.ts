import { describe, expect, it } from "vitest";
import { cleanMask, computeMasks, count, ownerOf, subtree, treeOrder } from "./gate-math";
import type { EventData, PopDef } from "./types";

// Four events on two channels, in plot space: (0.1,0.1) (0.9,0.1) (0.9,0.9) (0.1,0.9)
const U = (v: number) => Math.round(v * 65535);
const data: EventData = {
  n: 4,
  channels: [
    { id: "A", scatter: false, ticks: [] },
    { id: "B", scatter: false, ticks: [] },
  ],
  a: new Uint16Array([0.1, 0.1, 0.9, 0.1, 0.9, 0.9, 0.1, 0.9].map(U)),
};
const right = [[0.5, 0], [1, 0], [1, 1], [0.5, 1]] as [number, number][];
const top = [[0, 0.5], [1, 0.5], [1, 1], [0, 1]] as [number, number][];

const pops: PopDef[] = [
  { id: "child", name: "c", color: "#000", parent: "r", gates: [{ x: "A", y: "B", poly: top }] },
  { id: "r", name: "r", color: "#111", gates: [{ x: "A", y: "B", poly: right }] },
  { id: "both", name: "b", color: "#222", gates: [{ x: "A", y: "B", poly: right }, { x: "B", y: "A", poly: right }] },
  { id: "bad", name: "x", color: "#333", gates: [{ x: "A", y: "Missing", poly: right }] },
];

describe("flow-sim gate math", () => {
  it("orders the tree parent-first regardless of definition order", () => {
    expect(treeOrder(pops).map((r) => [r.pop.id, r.depth])).toEqual([
      ["r", 0],
      ["child", 1],
      ["both", 0],
      ["bad", 0],
    ]);
  });

  it("intersects the parent with every own gate", () => {
    const m = computeMasks(data, pops);
    expect(Array.from(m.r)).toEqual([0, 1, 1, 0]);
    expect(Array.from(m.child)).toEqual([0, 0, 1, 0]);
    // A > 0.5 and (gate drawn with swapped axes) B > 0.5
    expect(Array.from(m.both)).toEqual([0, 0, 1, 0]);
    expect(count(m.bad)).toBe(0);
  });

  it("colours each event by its deepest shown population", () => {
    const m = computeMasks(data, pops);
    const shown = treeOrder(pops).map((r) => r.pop).filter((p) => p.id === "r" || p.id === "child");
    expect(Array.from(ownerOf(4, m, shown))).toEqual([0, 1, 2, 0]);
  });

  it("collects a subtree", () => {
    expect([...subtree(pops, "r")].sort()).toEqual(["child", "r"]);
  });

  it("lets an event in by any one way", () => {
    // Events: 0 bottom left, 1 bottom right, 2 top right, 3 top left.
    const gate = (poly: [number, number][], or?: boolean) => ({ x: "A", y: "B", poly, or });
    const left = [[0, 0], [0.5, 0], [0.5, 1], [0, 1]] as [number, number][];
    const of = (...gates: PopDef["gates"]) =>
      Array.from(computeMasks(data, [{ id: "p", name: "p", color: "#000", gates }]).p);
    expect(of(gate(right), gate(top, true))).toEqual([0, 1, 1, 1]);
    expect(of(gate(top), gate(left), gate(right, true))).toEqual([0, 1, 1, 1]);
    expect(of(gate(right), gate(top))).toEqual([0, 0, 1, 0]);
    // A gate on a channel this tube lacks is no way in; the others still count.
    expect(of(gate(right), { x: "A", y: "Missing", poly: right, or: true })).toEqual([0, 1, 1, 0]);
  });

  it("leaves events outside the cleanup gates out of every population", () => {
    const gate = (id: string, x: string, y: string, poly = top): PopDef => ({ id, name: id, color: "#000", gates: [{ x, y, poly }] });
    expect(cleanMask(data)).toBeNull();
    const clean = cleanMask(data, [gate("cells", "A", "B")]);
    expect(Array.from(clean!)).toEqual([0, 0, 1, 1]);
    const m = computeMasks(data, pops, clean);
    expect(Array.from(m.r)).toEqual([0, 0, 1, 0]);
    expect(Array.from(m.child)).toEqual([0, 0, 1, 0]);
    // An event must be inside all of them, and a gate on a missing channel hides nothing.
    expect(Array.from(cleanMask(data, [gate("cells", "A", "B"), gate("right", "A", "B", right)])!)).toEqual([0, 0, 1, 0]);
    expect(cleanMask(data, [gate("time", "Time", "A")])).toBeNull();
  });
});
