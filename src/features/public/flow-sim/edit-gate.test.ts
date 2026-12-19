import { describe, expect, it } from "vitest";
import { movePoly, nearestOnOutline, smallestAt } from "./edit-gate";
import { fitScale, scaleFor } from "./scale";
import type { Pt } from "./types";

const box = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

describe("moving a gate", () => {
  it("shifts every point by the same amount", () => {
    movePoly(box(0.2, 0.2, 0.4, 0.4), [0.1, 0.2], [null, null]).forEach(([x, y], i) => {
      expect(x).toBeCloseTo([0.3, 0.5, 0.5, 0.3][i]);
      expect(y).toBeCloseTo([0.4, 0.4, 0.6, 0.6][i]);
    });
  });

  it("goes past the edge of the plot, unsquashed, but never out of reach", () => {
    const at = (by: Pt) => movePoly(box(0.2, 0.2, 0.4, 0.4), by, [null, null]);
    expect(Math.min(...at([-0.3, 0]).map((p) => p[0]))).toBeCloseTo(-0.1);
    const far = at([5, -5]);
    expect(Math.min(...far.map((p) => p[0]))).toBeCloseTo(0.95);
    expect(Math.max(...far.map((p) => p[0]))).toBeCloseTo(1.15);
    expect(Math.min(...far.map((p) => p[1]))).toBeCloseTo(-0.15);
    expect(Math.max(...far.map((p) => p[1]))).toBeCloseTo(0.05);
  });

  it("keeps every point within what can be saved (-1 to 2), on a zoomed axis too", () => {
    const s = fitScale(null, [0, 1]);
    for (const by of [9, -9])
      for (const [x, y] of movePoly(box(0, 0, 1, 1), [by, by], [null, s]))
        for (const v of [x, y]) expect(v > -1 && v < 2).toBe(true);
  });

  it("comes back to where it was after going past the edge on another scale", () => {
    for (const s of [scaleFor("arcsinh")!, scaleFor("log")!, fitScale(scaleFor("log"), [0.3, 0.9])]) {
      const gate = box(0.5, 0.5, 0.7, 0.7);
      const out = movePoly(gate, [-0.6, 0.6], [s, s]);
      // How far it really went: less than asked where it would have left the plot.
      const went = (i: 0 | 1) => s.toShown(out[0][i]) - s.toShown(gate[0][i]);
      expect(Math.min(...out.map((p) => s.toShown(p[0])))).toBeLessThan(0);
      expect(Math.max(...out.map((p) => s.toShown(p[1])))).toBeGreaterThan(1);
      movePoly(out, [-went(0), -went(1)], [s, s]).forEach((p, i) => {
        expect(p[0]).toBeCloseTo(gate[i][0], 2);
        expect(p[1]).toBeCloseTo(gate[i][1], 2);
      });
    }
  });

  it("keeps its size on screen on another scale, and leaves the other axis exactly as it was", () => {
    const s = scaleFor("arcsinh")!;
    const gate = box(0.5, 0.31, 0.7, 0.57);
    const moved = movePoly(gate, [0.1, 0], [s, s]);
    const width = (p: Pt[]) => s.toShown(p[1][0]) - s.toShown(p[0][0]);
    expect(width(moved)).toBeCloseTo(width(gate), 3);
    expect(moved.map((p) => p[1])).toEqual(gate.map((p) => p[1]));
  });
});

describe("adding a point", () => {
  it("lands on the pressed edge, between its two ends", () => {
    const screen = ([x, y]: Pt): Pt => [x * 300, (1 - y) * 300];
    const { index, point } = nearestOnOutline(box(0.2, 0.2, 0.8, 0.8), [245, 150], screen);
    expect(index).toBe(2);
    expect(point[0]).toBeCloseTo(0.8);
    expect(point[1]).toBeCloseTo(0.5);
  });

  it("uses the last slot for the closing edge", () => {
    expect(nearestOnOutline(box(0, 0, 1, 1), [0, 0.5], (p) => p).index).toBe(4);
  });
});

it("finds the smallest gate under a point", () => {
  const big = { id: "big", poly: box(0, 0, 1, 1) };
  const small = { id: "small", poly: box(0.4, 0.4, 0.6, 0.6) };
  expect(smallestAt([big, small], [0.5, 0.5])?.id).toBe("small");
  expect(smallestAt([big, small], [0.1, 0.1])?.id).toBe("big");
  expect(smallestAt([small], [0.1, 0.1])).toBeUndefined();
});
