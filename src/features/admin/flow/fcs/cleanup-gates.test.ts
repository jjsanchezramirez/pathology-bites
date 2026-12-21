import { describe, expect, it } from "vitest";
import { inPoly } from "@/features/public/flow-sim/gate-math";
import { cleanupGates } from "./cleanup-gates";

const seeded =
  (s = 5) =>
  () =>
    ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const rng = seeded();
const gauss = () => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());

/** Lymphocytes, debris and doublets; the first tenth of the run is unsteady. */
function tube(n = 20000) {
  const d = {
    "FSC-A": new Float64Array(n),
    "FSC-H": new Float64Array(n),
    "SSC-A": new Float64Array(n),
    CD45: new Float64Array(n),
    Time: new Float64Array(n),
  };
  const kind: string[] = [];
  for (let e = 0; e < n; e++) {
    const t = rng();
    const r = rng();
    const k = r < 0.15 ? "debris" : r < 0.2 ? "doublet" : "cell";
    // A doublet: about twice the area of a single cell, about the same height.
    const single = 0.35 + 0.03 * gauss();
    const a = k === "debris" ? 0.08 + 0.02 * gauss() : k === "doublet" ? 2 * single : single;
    d["FSC-A"][e] = a;
    d["FSC-H"][e] = (k === "debris" ? 0.85 * a : 0.85 * single) + 0.005 * gauss();
    d["SSC-A"][e] = k === "debris" ? 0.05 + 0.01 * gauss() : 0.1 + 0.02 * gauss();
    d.CD45[e] = (k === "debris" ? 0.3 : 0.8) + 0.03 * gauss() + (t < 0.1 ? 0.2 : 0);
    d.Time[e] = t;
    kind.push(k);
  }
  return { d, kind };
}

describe("cleanup gates for an uploaded tube", () => {
  const { d, kind } = tube();
  const gates = Object.fromEntries(cleanupGates(d).map((p) => [p.id, p.gates[0]]));
  const inside = (id: string, e: number) =>
    inPoly(gates[id].poly, d[gates[id].x as "FSC-A"][e], d[gates[id].y as "FSC-A"][e]);
  const share = (id: string, k: string) => {
    const of = kind.map((x, e) => (x === k ? e : -1)).filter((e) => e >= 0);
    return of.filter((e) => inside(id, e)).length / of.length;
  };

  it("drafts all three, hidden-cleanup style", () => {
    expect(Object.keys(gates)).toEqual(["cleanup-time", "cleanup-singlets", "cleanup-cells"]);
  });

  it("keeps single cells and drops doublets and debris", () => {
    expect(share("cleanup-singlets", "cell")).toBeGreaterThan(0.97);
    expect(share("cleanup-singlets", "doublet")).toBeLessThan(0.03);
    expect(share("cleanup-cells", "cell")).toBeGreaterThan(0.97);
    expect(share("cleanup-cells", "debris")).toBeLessThan(0.03);
  });

  it("starts the time gate after the unsteady start", () => {
    const start = gates["cleanup-time"].poly[0][0];
    expect(start).toBeGreaterThanOrEqual(0.08);
    expect(start).toBeLessThan(0.2);
  });

  it("leaves out a gate whose channels the tube lacks", () => {
    const { Time: _t, "FSC-H": _h, ...rest } = d;
    expect(cleanupGates(rest).map((p) => p.id)).toEqual(["cleanup-cells"]);
  });

  it("adds a live cells gate when the tube has a viability dye", () => {
    // A tenth of the cells are dead: bright for 7-AAD.
    const dye = Float64Array.from(
      kind,
      (k) => (k === "cell" && rng() < 0.1 ? 0.75 : 0.1) + 0.02 * gauss()
    );
    const all = cleanupGates({ ...d, "7-AAD": dye });
    expect(all.map((p) => p.id)).toEqual([
      "cleanup-time",
      "cleanup-singlets",
      "cleanup-cells",
      "cleanup-live",
    ]);
    const g = all[3].gates[0];
    expect([g.x, g.y]).toEqual(["7-AAD", "SSC-A"]);
    const kept = (e: number) => inPoly(g.poly, dye[e], d["SSC-A"][e]);
    const cells = kind.map((k, e) => (k === "cell" ? e : -1)).filter((e) => e >= 0);
    expect(cells.filter((e) => dye[e] > 0.5).every((e) => !kept(e))).toBe(true);
    expect(
      cells.filter((e) => dye[e] < 0.3 && kept(e)).length / cells.filter((e) => dye[e] < 0.3).length
    ).toBeGreaterThan(0.99);
  });

  it("adds no live cells gate without a viability dye", () => {
    expect(cleanupGates(d).map((p) => p.id)).not.toContain("cleanup-live");
  });
});
