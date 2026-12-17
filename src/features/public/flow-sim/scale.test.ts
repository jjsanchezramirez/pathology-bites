import { describe, expect, it } from "vitest";
import { extent, fitScale, fitTicks, declutter, markerTicks, nextView, scaleFor, scaleOf, type AxisView, type ScaleMode } from "./scale";

describe("flow-sim axis scales", () => {
  it("leaves the stored biexponential positions untouched", () => {
    expect(scaleFor("biex")).toBeNull();
  });

  it("round-trips between stored and displayed positions", () => {
    for (const mode of ["log", "arcsinh"] as ScaleMode[]) {
      const s = scaleFor(mode)!;
      for (const u of [0.45, 0.6, 0.75, 0.9]) expect(s.toStored(s.toShown(u))).toBeCloseTo(u, 3);
    }
  });

  it("keeps positions in order and on the axis", () => {
    for (const mode of ["log", "arcsinh"] as ScaleMode[]) {
      const lut = scaleFor(mode)!.lut;
      for (let i = 1; i < lut.length; i++) expect(lut[i]).toBeGreaterThanOrEqual(lut[i - 1]);
    }
  });

  it("puts no tick off the axis", () => {
    for (const mode of ["biex", "log", "arcsinh"] as ScaleMode[]) for (const t of markerTicks(mode)) expect(t.u >= 0 && t.u <= 1).toBe(true);
  });

  it("drops labels that would overlap, keeping zero and the decades", () => {
    const kept = declutter(markerTicks("biex"), 230, () => 14).filter((t) => t.label).map((t) => t.label);
    expect(kept).toContain("0");
    expect(kept).toContain("10³");
    expect(kept).not.toContain("100");
    expect(kept).not.toContain("−100");
  });
});

describe("fitting an axis to its events", () => {
  // 10,000 events between 0.3 and 0.6 of one channel, plus a single stray at the top.
  const a = Uint16Array.from({ length: 10001 }, (_, i) => Math.round((i === 10000 ? 1 : 0.3 + (0.3 * i) / 9999) * 65535));

  it("ignores strays but keeps gate corners", () => {
    const [from, to] = extent(a, 1, 0);
    expect(from).toBeCloseTo(0.3, 2);
    expect(to).toBeCloseTo(0.6, 2);
    expect(extent(a, 1, 0, [0.8])[1]).toBe(0.8);
  });

  it("fills the axis with a small margin and maps back", () => {
    const s = fitScale(null, [0.3, 0.6]);
    expect(s.toShown(0.3)).toBeCloseTo(0.02 / 0.34, 5);
    expect(s.toShown(0.6)).toBeCloseTo(0.32 / 0.34, 5);
    expect(s.toStored(s.toShown(0.45))).toBeCloseTo(0.45, 5);
    expect(s.lut[0]).toBe(0);
    expect(s.lut[65535]).toBe(65535);
  });

  it("drops ticks that fall outside", () => {
    const ticks = [0.1, 0.45, 0.9].map((u) => ({ u, label: "", major: true }));
    expect(fitTicks(ticks, null, fitScale(null, [0.3, 0.6]))).toHaveLength(1);
  });
});

describe("axis views", () => {
  it("starts at the full range and steps through fit, log and arcsinh", () => {
    let view: AxisView | undefined;
    const seen = [1, 2, 3, 4].map(() => (view = nextView(view, false)));
    expect(seen).toEqual(["fit", "log", "arcsinh", "full"]);
    expect([undefined, "full", "fit"].map((v) => scaleOf(v as AxisView))).toEqual(["biex", "biex", "biex"]);
  });
  it("only fits a scatter axis", () => {
    expect(nextView(undefined, true)).toBe("fit");
    expect(nextView("fit", true)).toBe("full");
  });
});
