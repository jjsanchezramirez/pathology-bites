import { describe, expect, it } from "vitest";
import { gridOf } from "./PlotSize";

/** Columns a browser makes of the rule, in a space this wide. */
const columns = (perRow: number, wide: number) => {
  const least = Math.max(160, (wide - (perRow - 1) * 12) / perRow - 1);
  return Math.floor((wide + 12) / (least + 12));
};

describe("gridOf", () => {
  it("gives the chosen number of plots a row, and fewer where they would get too small", () => {
    for (const n of [2, 3, 4]) {
      expect(gridOf(n).gridTemplateColumns).toContain(`(100% - ${(n - 1) * 12}px) / ${n} - 1px`);
      for (const wide of [740, 863, 1100, 2400]) expect(columns(n, wide)).toBe(n);
      expect(columns(n, 326)).toBe(1);
    }
  });

  it("keeps a single plot no larger than the screen", () => {
    expect(gridOf(1).gridTemplateColumns).toContain("100dvh");
  });
});
