import { describe, expect, it } from "vitest";
import { autoGating, autoPopulations, liveGate } from "./auto-groups";
import { computeMasks, count } from "./gate-math";
import { freeName, groupName, tellApart, type GroupLook } from "./group-names";
import { MAP_AXES, withMap } from "./map-file";
import { stored, type MarkerStat } from "./phenotype";
import type { EventData } from "./types";

let seed = 1;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const normal = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());

const IDS = ["FSC-A", "SSC-A", "CD3", "CD4", "CD8", "CD19", "CD45", "7-AAD"];
const ON = stored(8000);
const OFF = stored(50);
interface Kind {
  n: number;
  at: [number, number];
  ssc: number;
  on: string[];
}
/** A tube made of these kinds of cells, each with its own place on the map. */
function tube(kinds: Kind[]): EventData {
  seed = 1;
  const n = kinds.reduce((s, k) => s + k.n, 0);
  const a: number[] = [];
  const map: number[] = [];
  const put = (list: number[], mid: number, sd: number) =>
    list.push(Math.round(Math.min(1, Math.max(0, mid + sd * normal())) * 65535));
  for (const k of kinds)
    for (let e = 0; e < k.n; e++) {
      put(a, 0.4, 0.02);
      put(a, k.ssc, 0.015);
      for (const id of IDS.slice(2)) put(a, k.on.includes(id) ? ON : OFF, 0.015);
      put(map, k.at[0], 0.02);
      put(map, k.at[1], 0.02);
    }
  const channels = IDS.map((id) => ({ id, scatter: /SC/.test(id), ticks: [] }));
  return withMap({ n, channels, a: Uint16Array.from(a) }, Uint16Array.from(map));
}
const CD4: Kind = { n: 800, at: [0.2, 0.2], ssc: 0.07, on: ["CD3", "CD4", "CD45"] };
const CD8: Kind = { n: 500, at: [0.2, 0.7], ssc: 0.07, on: ["CD3", "CD8", "CD45"] };
const B: Kind = { n: 400, at: [0.6, 0.2], ssc: 0.07, on: ["CD19", "CD45"] };
const GRANS: Kind = { n: 2000, at: [0.7, 0.7], ssc: 0.4, on: ["CD45"] };
const DEAD: Kind = { n: 600, at: [0.45, 0.45], ssc: 0.2, on: IDS.slice(2) };

describe("autoPopulations", () => {
  const d = tube([CD4, CD8, B, GRANS]);

  it("gates and names each group, with its own events", () => {
    const made = autoPopulations(d, null, []);
    const n = Object.fromEntries(made.map((p) => [p.name, count(computeMasks(d, made)[p.id])]));
    expect(Object.keys(n).sort()).toEqual(["B cells", "CD4+ T cells", "CD8+ T cells", "Granulocytes"]);
    expect(n["CD4+ T cells"]).toBeGreaterThan(790);
    expect(n["B cells"]).toBeGreaterThan(395);
    expect(made.every((p) => p.gates.every((g) => g.poly.length < 60))).toBe(true);
  });

  it("leaves out groups that have a population already", () => {
    const [first, ...rest] = autoPopulations(d, null, []);
    expect(autoPopulations(d, null, [first]).map((p) => p.name)).toEqual(rest.map((p) => p.name));
    expect(autoPopulations(d, null, [first, ...rest])).toEqual([]);
  });

  it("leaves low side scatter strays out of the granulocytes", () => {
    const mixed = tube([CD4, GRANS, { n: 60, at: GRANS.at, ssc: 0.07, on: ["CD45"] }]);
    const made = autoPopulations(mixed, null, []);
    const grans = made.find((p) => p.name === "Granulocytes")!;
    const n = count(computeMasks(mixed, made)[grans.id]);
    expect(n).toBeGreaterThan(1980);
    expect(n).toBeLessThanOrEqual(2000);
  });

  it("finds the dead cells a viability dye stains", () => {
    const some = tube([CD4, CD8, B, GRANS, DEAD]);
    const gate = liveGate(some, null)!;
    expect(count(computeMasks(some, [{ id: "live", name: "", color: "", gates: [gate] }]).live)).toBe(3700);
    expect(liveGate(d, null)).toBeNull();
  });

  it("makes no Live cells population: dead cells are the cleanup's", () => {
    const made = autoPopulations(tube([CD4, CD8, B, GRANS, DEAD]), null, []);
    expect(made.map((p) => p.name)).not.toContain("Live cells");
    expect(made.every((p) => !p.parent)).toBe(true);
  });

  it("makes one population of islands that look the same", () => {
    const two = tube([CD4, { ...CD4, at: [0.6, 0.7] }, B]);
    const made = autoPopulations(two, null, []);
    expect(made.map((p) => p.name)).toEqual(["CD4+ T cells", "B cells"]);
    expect(count(computeMasks(two, made)[made[0].id])).toBeGreaterThan(1580);
  });

  it("counts only what the cleanup gates leave", () => {
    const clean = new Uint8Array(d.n).map((_, e) => (e < 800 ? 0 : 1));
    expect(autoPopulations(d, clean, []).map((p) => p.name)).not.toContain("CD4+ T cells");
  });

  it("gates every group on ordinary plots, never on the map", () => {
    const { pops, match } = autoGating(d, null, []);
    for (const p of pops) {
      expect(p.gates.length).toBeGreaterThan(0);
      expect(p.gates.every((g) => !MAP_AXES.includes(g.x as never) && !MAP_AXES.includes(g.y as never))).toBe(true);
      expect(match[p.id]).toBeGreaterThan(0.9);
    }
  });
});

const PANEL = ["CD2", "CD3", "CD4", "CD5", "CD7", "CD8", "CD16+57", "CD45", "CD56"];
const look = (on: string, ssc = 0.07, panel = PANEL, mfi = 6000): GroupLook => {
  const seen = on.split(" ");
  const stats = panel.map((id): MarkerStat => {
    const yes = seen.includes(id);
    return { id, cut: 0.4, pct: yes ? 97 : 2, mfi: yes ? mfi : 50, extent: yes ? "positive" : "negative", strength: null };
  });
  return { stats, ssc: [ssc - 0.02, ssc, ssc + 0.02] };
};

describe("groupName", () => {
  it.each([
    ["CD2 CD3 CD4 CD5 CD7 CD45", 0.07, "CD4+ T cells"],
    ["CD2 CD7 CD45 CD56", 0.07, "CD56+ NK cells"],
    ["CD2 CD7 CD8 CD16+57 CD45", 0.07, "CD16/57+ NK cells"],
    ["CD4 CD45", 0.15, "Monocytes"],
    ["CD16+57 CD45", 0.35, "Granulocytes"],
    ["CD45", 0.07, "Likely B cells"],
    ["", 0.07, "CD45− cells"],
    ["CD2 CD45", 0.07, "Unclear"],
    [PANEL.join(" "), 0.07, "Unclear"],
  ])("%s at side scatter %s: %s", (on, ssc, name) => expect(groupName(look(on, ssc))).toBe(name));

  it("has no name for both light chains, or for side scatter all over the place", () => {
    const b = ["CD19", "CD20", "Kappa", "Lambda", "CD5", "CD10", "CD45"];
    expect(groupName(look("CD19 CD20 Kappa CD45", 0.07, b))).toBe("Kappa B cells");
    expect(groupName(look("CD19 Kappa Lambda CD45", 0.07, b))).toBe("Unclear");
    expect(groupName({ ...look("CD16+57 CD45"), ssc: [0.1, 0.4, 0.6] })).toBe("Unclear");
    expect(groupName({ ...look("CD16+57 CD45"), ssc: [0.3, 0.45, 0.6] })).toBe("Granulocytes");
  });

  it("calls cells with little CD45 and no lineage dim, not blasts", () => {
    expect(groupName(look("CD45", 0.07, PANEL, 1800))).toBe("CD45-dim cells");
  });
});

describe("tellApart", () => {
  const nk = (on: string) => ({ name: "NK cells", stats: look(on).stats });
  it("adds the markers that differ, and leaves groups alike with one name", () => {
    expect(tellApart([nk("CD2 CD7"), nk("CD2")])).toEqual(["NK cells, CD7+", "NK cells, CD7−"]);
    expect(tellApart([nk("CD2"), nk("CD2")])).toEqual(["NK cells", "NK cells"]);
    expect(new Set(tellApart([nk("CD2 CD7"), nk("CD2"), nk("CD7")])).size).toBe(3);
  });

  it("ignores a marker that only straddles its cutoff", () => {
    const at = (pct: number, mfi: number) => ({
      name: "T cells",
      stats: [{ id: "CD8", cut: 0.3, pct, mfi, extent: "negative", strength: null } as MarkerStat],
    });
    expect(tellApart([at(20, 20), at(60, 60)])).toEqual(["T cells", "T cells"]);
  });

  it("numbers a name that is taken", () => {
    expect(freeName("NK cells", ["nk cells", "T cells"])).toBe("NK cells 2");
  });
});
