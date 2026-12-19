import { describe, expect, it } from "vitest";
import { comboParent, comboText, pickFor, placeCombos } from "./combine";
import { computeMasks, subtree } from "./gate-math";
import type { Combo, EventData, Gate, PopDef } from "./types";

// Ten events along x; a gate from..to takes the events between.
const data: EventData = {
  n: 10,
  channels: ["X", "Y"].map((id) => ({ id, scatter: false, ticks: [] })),
  a: Uint16Array.from({ length: 20 }, (_, i) => (i % 2 ? 32768 : Math.round(((i / 2 + 0.5) / 10) * 65535))),
};
const span = (from: number, to: number): Gate => ({
  x: "X",
  y: "Y",
  poly: [[from / 10, 0], [to / 10, 0], [to / 10, 1], [from / 10, 1]],
});
const pop = (id: string, from: number, to: number, parent?: string): PopDef => ({
  id, name: id.toUpperCase(), color: "#000000", parent, gates: [span(from, to)],
});
const pops = [pop("p", 0, 8), pop("a", 0, 4, "p"), pop("b", 3, 6, "p"), pop("c", 3, 4, "a"), pop("d", 8, 10)];
const made = (combo: Combo, list = pops): PopDef => ({
  id: "new", name: "New", color: "#000000", gates: [], combo, parent: comboParent(list, combo),
});
const events = (combo: Combo) => {
  const m = computeMasks(data, [...pops, made(combo)]).new;
  return [...m].flatMap((v, i) => (v ? [i] : []));
};

describe("combined populations", () => {
  it("takes any, all, or none of others", () => {
    expect(events({ in: ["a", "b"], out: [] })).toEqual([0, 1, 2, 3, 4, 5]);
    expect(events({ in: ["a", "b"], out: [], all: true })).toEqual([3]);
    expect(events({ in: ["a"], out: ["b"] })).toEqual([0, 1, 2]);
    expect(events({ in: [], out: ["a", "b"] })).toEqual([6, 7]);
    expect(events({ in: [], out: ["d"] })).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
  });
  it("keeps to the clean events", () => {
    const clean = Uint8Array.from([0, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
    expect(computeMasks(data, [...pops, made({ in: ["a"], out: [] })], clean).new[0]).toBe(0);
  });
  it("lies in the nearest population holding all it is made of", () => {
    expect(comboParent(pops, { in: ["a", "b"], out: [] })).toBe("p");
    expect(comboParent(pops, { in: ["c", "b"], out: [] })).toBe("p");
    expect(comboParent(pops, { in: ["a"], out: ["c"] })).toBe("a");
    expect(comboParent(pops, { in: ["a", "d"], out: [] })).toBeUndefined();
    expect(comboParent(pops, { in: [], out: ["c"] })).toBe("a");
  });
  it("moves when what it is made of moves, so no events are lost", () => {
    const list = [...pops, made({ in: ["a", "b"], out: [] })];
    const moved = placeCombos(list.map((p) => (p.id === "a" ? { ...p, parent: undefined } : p)));
    expect(moved.find((p) => p.id === "new")!.parent).toBeUndefined();
  });
  it("goes when something it is made of goes", () => {
    expect([...subtree([...pops, made({ in: ["b"], out: ["d"] })], "d")].sort()).toEqual(["d", "new"]);
  });
  it("picks, switches sides and unpicks", () => {
    const one = pickFor({ in: [], out: [] }, "a", "in");
    expect(one).toMatchObject({ in: ["a"], out: [] });
    expect(pickFor(one, "a", "out")).toMatchObject({ in: [], out: ["a"] });
    expect(pickFor(one, "a", "in")).toMatchObject({ in: [], out: [] });
  });
  it("reads as a sentence", () => {
    expect(comboText(pops, { in: ["a", "b"], out: ["c"] })).toBe("A or B, not C");
    expect(comboText(pops, { in: ["a", "b"], out: [], all: true })).toBe("A and B");
    expect(comboText(pops, { in: [], out: ["a", "b"] })).toBe("Not A or B");
  });
});
