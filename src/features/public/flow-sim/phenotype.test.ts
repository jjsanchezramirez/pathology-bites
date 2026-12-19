import { describe, expect, it } from "vitest";
import { cutoffs, describe as words, markerStats, stored } from "./phenotype";
import { background, counterparts } from "./gate-names";
import type { EventData, PopDef } from "./types";

const MARKERS = ["CD3", "CD5", "CD7", "PE-Cy7"];
/** Groups of cells, each with one value per marker. */
const tube = (...groups: [number, number[]][]): EventData => {
  const cells = groups.flatMap(([n, values]) => Array.from({ length: n }, () => values));
  return {
    n: cells.length,
    channels: MARKERS.map((id) => ({ id, scatter: false, ticks: [] })),
    a: Uint16Array.from(cells.flatMap((c) => c.map((v) => Math.round(stored(v) * 65535)))),
  };
};
const from = (d: EventData, a: number, b: number) => Uint8Array.from({ length: d.n }, (_, e) => (e >= a && e < b ? 1 : 0));

// 200 normal T cells; 200 abnormal ones: CD3 lost, CD5 dim, CD7 in half.
const data = tube([200, [10000, 20000, 9000, 0]], [100, [50, 3000, 9000, 0]], [100, [50, 3000, 50, 0]]);
const everyone = from(data, 0, 400);
const stats = markerStats(data, from(data, 200, 400), cutoffs(data, null), everyone);
const of = (id: string) => stats.find((s) => s.id === id)!;

describe("marker statistics", () => {
  it("gives the median fluorescence and the % past the cutoff", () => {
    expect(of("CD5").mfi / 3000).toBeCloseTo(1, 1);
    expect(of("CD5").pct).toBe(100);
    expect(of("CD7").pct).toBe(50);
  });
  it("tells lost, dim and partial apart", () => {
    expect(of("CD3").extent).toBe("negative");
    expect(of("CD5")).toMatchObject({ extent: "positive", strength: "dim" });
    expect(of("CD7")).toMatchObject({ extent: "partial", strength: null });
  });
  it("calls nothing dim or bright without gated cells to compare with", () => {
    const alone = markerStats(data, from(data, 200, 400), cutoffs(data, null), from(data, 200, 400));
    expect(alone.every((s) => s.strength === null)).toBe(true);
  });
});

describe("background populations", () => {
  // 100 normal cells without CD3 (spread around 100), 100 abnormal ones barely above them, 100 normal CD3+.
  const d = tube(
    [40, [60, 0, 0, 0]],
    [60, [100, 0, 0, 0]], [100, [400, 0, 0, 0]], [100, [20000, 0, 0, 0]]
  );
  const abnormal = from(d, 100, 200);
  it("set the cutoff, so weak staining a fixed one would miss is seen, and called dim", () => {
    const blind = markerStats(d, abnormal, cutoffs(d, null), null)[0];
    expect(blind.extent).toBe("negative");
    const cuts = cutoffs(d, null, [from(d, 0, 100), from(d, 200, 300)]);
    expect(cuts.CD3.measured).toBe(true);
    expect(markerStats(d, abnormal, cuts, null)[0]).toMatchObject({ extent: "positive", strength: "dim" });
  });
  it("say what is brighter than normal", () => {
    const t = tube([100, [2000, 0, 0, 0]], [100, [30000, 0, 0, 0]], [100, [50, 0, 0, 0]]);
    const cuts = Object.fromEntries(MARKERS.map((id) => [id, { at: stored(1000), measured: false }]));
    const s = markerStats(t, from(t, 100, 200), cuts, null, from(t, 0, 100))[0];
    expect(s.strength).toBe("bright");
  });
  it("leave out what is named abnormal, and pair it with the normal cells of its kind", () => {
    const p = (id: string, name: string, parent?: string): PopDef => ({ id, name, parent, color: "#000000", gates: [] });
    const pops = [p("l", "Lymphocytes"), p("b", "B cells", "l"), p("a", "Abnormal B cells", "l"), p("t", "T cells", "l")];
    expect(background(pops).map((q) => q.id)).toEqual(["l", "b", "t"]);
    expect(counterparts(pops, pops[2]).map((q) => q.id)).toEqual(["b"]);
    expect(counterparts(pops, pops[1])).toEqual([]);
  });
});

describe("a description", () => {
  it("lists every named marker once and skips colors without an antibody", () => {
    expect(words(stats, 200)).toBe("Dim: CD5. Partial: CD7 (50%). Negative: CD3.");
  });
  it("says when there are too few events, and nothing for none", () => {
    expect(words(stats, 12)).toContain("Only 12 events");
    expect(words(stats, 0)).toBe("");
  });
  it("gives light chain and CD4:CD8 ratios only when the lists don't already say it", () => {
    const s = (id: string, pct: number, extent: "negative" | "partial" | "positive") => ({ id, pct, extent, cut: 0, mfi: 0, strength: null });
    expect(words([s("Kappa", 60, "partial"), s("Lambda", 30, "partial")], 200)).toContain("Kappa:Lambda 2.0:1.");
    expect(words([s("Kappa", 98, "positive"), s("Lambda", 1, "negative")], 200)).not.toContain(":L");
    expect(words([s("CD4", 60, "partial"), s("CD8", 30, "partial")], 200)).not.toContain("CD4:CD8");
  });
});
