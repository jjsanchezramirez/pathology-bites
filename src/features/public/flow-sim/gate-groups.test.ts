import { describe, expect, it } from "vitest";
import { ancestors, canWiden, removeGate, waysIn, widen } from "./gate-groups";
import type { Gate, PopDef } from "./types";

const g = (x: string, or?: boolean): Gate => ({ x, y: "SSC-A", poly: [], ...(or ? { or } : {}) });
const read = (gates: Gate[]) => waysIn(gates).map((w) => w.map((q) => q.x).join(" & ")).join(" | ");

describe("a population with several gates", () => {
  it("widens with every gate added", () => {
    const gates = ["CD2", "CD7", "CD56"].reduce<Gate[]>((all, x) => widen(all, g(x)), []);
    expect(read(gates)).toBe("CD2 | CD7 | CD56");
    expect(gates[0]).not.toHaveProperty("or");
  });
  it("widens an older population that needs all of its gates", () => {
    expect(read(widen([g("CD45"), g("FSC-A")], g("CD3")))).toBe("CD45 & FSC-A | CD3");
  });
  it("keeps the rest as it was when a gate goes", () => {
    const gates = [g("A"), g("B"), g("C", true), g("D"), g("E", true)];
    expect(read(gates)).toBe("A & B | C & D | E");
    expect([0, 1, 2, 3, 4].map((i) => read(removeGate(gates, i)))).toEqual([
      "B | C & D | E",
      "A | C & D | E",
      "A & B | D | E",
      "A & B | C | E",
      "A & B | C & D",
    ]);
    expect(removeGate([g("A"), g("B", true)], 0)).toEqual([g("B")]);
  });
});

describe("where a drawn gate can go", () => {
  const p = (id: string, parent?: string): PopDef => ({ id, name: id, color: "#000", parent, gates: [] });
  const pops = [p("lymph"), p("b", "lymph"), p("kappa", "b"), p("abnormal")];
  const ids = (l: PopDef[]) => l.map((x) => x.id);
  it("lists what a population lies inside, nearest first, and survives a loop", () => {
    expect(ids(ancestors(pops, "kappa"))).toEqual(["b", "lymph"]);
    expect(ids(ancestors([p("a", "b"), p("b", "a")], "a"))).toEqual(["b"]);
  });
  it("offers only populations inside what the plot showed", () => {
    expect(ids(canWiden(pops, undefined))).toEqual(["lymph", "b", "kappa", "abnormal"]);
    expect(ids(canWiden(pops, "lymph"))).toEqual(["b", "kappa"]);
    expect(ids(canWiden(pops, "abnormal"))).toEqual([]);
  });
});
