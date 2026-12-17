import { describe, expect, it } from "vitest";
import { readSavedCase } from "./saved-case";
import type { CaseDef } from "./types";

const withCombine = (combine: unknown) =>
  ({
    id: "c",
    title: "c",
    tubes: [{ id: "t", label: "t", dataUrl: "", panels: [], populations: [{ id: "n", name: "n", color: "#000", gates: [], combine }] }],
  }) as unknown as CaseDef;
const combineOf = (c: CaseDef) => c.tubes[0].populations[0].combine;

describe("readSavedCase", () => {
  it("turns the old 'a not b' into add a, subtract b", () => {
    expect(combineOf(readSavedCase(withCombine({ op: "not", a: "pc", b: "abn" })))).toEqual({ add: ["pc"], subtract: ["abn"] });
  });
  it("leaves the current format and plain populations alone", () => {
    expect(combineOf(readSavedCase(withCombine({ add: ["a"], subtract: ["b"] })))).toEqual({ add: ["a"], subtract: ["b"] });
    expect(combineOf(readSavedCase(withCombine(undefined)))).toBeUndefined();
  });
});
