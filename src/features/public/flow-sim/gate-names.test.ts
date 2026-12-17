import { describe, expect, it } from "vitest";
import { suggestNames } from "./gate-names";
import { Logicle } from "./logicle";
import type { EventData, PopDef } from "./types";

const at = new Logicle(262144, 1, 4.5, 0).fastForward();
const LOW = at(0);
const HIGH = at(20000);

/** Two groups of 50 events; the first is the gated one. Values are 0..1 positions. */
function tube(markers: Record<string, [number, number]>): EventData {
  const ids = Object.keys(markers);
  const a = new Uint16Array(100 * ids.length);
  for (let e = 0; e < 100; e++)
    ids.forEach((id, i) => (a[e * ids.length + i] = Math.round(65535 * markers[id][e < 50 ? 0 : 1])));
  return { n: 100, a, channels: ids.map((id) => ({ id, scatter: /SC/.test(id), ticks: [] })) };
}
const first = Uint8Array.from({ length: 100 }, (_, e) => (e < 50 ? 1 : 0));
const pop = (name: string): PopDef => ({ id: "p", name, color: "#000000", gates: [] });
const names = (markers: Record<string, [number, number]>, x: string, y: string, parent?: PopDef, used?: string[]) =>
  suggestNames({ data: tube(markers), x, y, inside: first, from: null, parent, used });

describe("suggestNames", () => {
  it("names a lineage by its markers", () => {
    expect(names({ CD19: [HIGH, LOW], CD20: [HIGH, LOW], CD3: [LOW, HIGH] }, "CD19", "CD20")[0]).toBe("B cells");
    expect(names({ CD3: [HIGH, LOW], CD56: [LOW, HIGH] }, "CD3", "CD56")[0]).toBe("T cells");
    expect(names({ CD3: [LOW, HIGH], CD56: [HIGH, LOW] }, "CD3", "CD56")[0]).toBe("NK cells");
  });

  it("uses the parent for what the plot leaves out", () => {
    const light = { Kappa: [HIGH, LOW], Lambda: [LOW, HIGH] } satisfies Record<string, [number, number]>;
    expect(names(light, "Kappa", "Lambda")[0]).toBe("Kappa B cells");
    expect(names(light, "Kappa", "Lambda", pop("Plasma cells"))[0]).toBe("Kappa plasma cells");
    expect(names({ CD4: [LOW, HIGH], CD8: [HIGH, LOW] }, "CD8", "CD4", pop("T cells"))[0]).toBe("CD8+ T cells");
  });

  it("judges dim light chains against the cells around them", () => {
    const dim = { Kappa: [at(500), at(0)], Lambda: [at(0), at(500)] } satisfies Record<string, [number, number]>;
    expect(names(dim, "Kappa", "Lambda", pop("B cells"))[0]).toBe("Kappa B cells");
  });

  it("reads SSC vs CD45", () => {
    expect(names({ CD45: [HIGH, HIGH], "SSC-A": [0.08, 0.6] }, "CD45", "SSC-A")[0]).toBe("Lymphocytes");
    expect(names({ CD45: [at(3000), HIGH], "SSC-A": [0.6, 0.08] }, "CD45", "SSC-A")[0]).toBe("Granulocytes");
  });

  it("always offers the plain phenotype, and never a name already in use", () => {
    const cd5 = { CD5: [HIGH, LOW], CD20: [HIGH, LOW] } satisfies Record<string, [number, number]>;
    expect(names(cd5, "CD5", "CD20")).toContain("CD5+ CD20+");
    expect(names(cd5, "CD5", "CD20", undefined, ["b cells"])).not.toContain("B cells");
  });

  it("has nothing to say about an empty gate", () => {
    const data = tube({ CD3: [HIGH, LOW], CD4: [HIGH, LOW] });
    expect(suggestNames({ data, x: "CD3", y: "CD4", inside: new Uint8Array(100), from: null })).toEqual([]);
  });
});
