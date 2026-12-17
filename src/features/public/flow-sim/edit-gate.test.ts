import { describe, expect, it } from "vitest";
import { movePoly, nearestOnOutline, smallestAt } from "./edit-gate";
import { scaleFor } from "./scale";
import type { Pt } from "./types";

const box = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

describe("moving a gate", () => {
  it("shifts every point by the same amount", () => {
    movePoly(box(0.2, 0.2, 0.4, 0.4), [0.1, 0.2], [null, null]).forEach(([x, y], i) => {
      expect(x).toBeCloseTo([0.3, 0.5, 0.5, 0.3][i]);
      expect(y).toBeCloseTo([0.4, 0.4, 0.6, 0.6][i]);
    });
  });

  it("stops at the edge of the plot without squashing the gate", () => {
    const xs = movePoly(box(0.2, 0.2, 0.4, 0.4), [5, -5], [null, null]);
    expect(Math.max(...xs.map((p) => p[0]))).toBeCloseTo(1);
    expect(Math.min(...xs.map((p) => p[0]))).toBeCloseTo(0.8);
    expect(Math.min(...xs.map((p) => p[1]))).toBeCloseTo(0);
    expect(Math.max(...xs.map((p) => p[1]))).toBeCloseTo(0.2);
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
