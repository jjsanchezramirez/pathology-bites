import { describe, expect, it } from "vitest";
import { moveKeyed, movePlot, newPlace } from "./plot-order";

describe("moving a plot", () => {
  it("shifts the plots in between", () => {
    expect(movePlot(["a", "b", "c", "d"], 0, 2)).toEqual(["b", "c", "a", "d"]);
    expect(movePlot(["a", "b", "c", "d"], 3, 1)).toEqual(["a", "d", "b", "c"]);
    expect(movePlot(["a", "b"], 1, 1)).toEqual(["a", "b"]);
  });

  it("agrees with the list for every position", () => {
    const list = ["a", "b", "c", "d", "e"];
    for (let from = 0; from < 5; from++)
      for (let to = 0; to < 5; to++) {
        const moved = movePlot(list, from, to);
        list.forEach((x, at) => expect(moved[newPlace(at, from, to)]).toBe(x));
      }
  });

  it("re-keys only the tube's own entries", () => {
    const keyed = { "tube1:0": "x0", "tube1:2": "x2", "tube2:0": "y0" };
    expect(moveKeyed(keyed, "tube1", 0, 2)).toEqual({ "tube1:2": "x0", "tube1:1": "x2", "tube2:0": "y0" });
  });
});
