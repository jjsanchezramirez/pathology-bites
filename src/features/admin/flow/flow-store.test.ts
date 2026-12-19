import { beforeEach, describe, expect, it, vi } from "vitest";

// A tiny bucket with R2's conditional writes.
const files = new Map<string, { body: string; version: string }>();
let n = 0;
let failOn: string | null = null;
vi.mock("@/shared/services/r2-storage", () => ({
  getVersionedFile: async (_b: string, key: string) => {
    const f = files.get(key);
    return f
      ? {
          body: new TextEncoder().encode(f.body),
          version: f.version,
          lastModified: new Date("2026-12-16T12:00:00Z"),
        }
      : null;
  },
  putFileIfVersion: async (
    bucket: string,
    key: string,
    body: string | Uint8Array,
    _t: string,
    expected: string | null
  ) => {
    expect(bucket).toBe("pathology-bites-sources");
    if ((files.get(key)?.version ?? null) !== expected) return null;
    const version = `v${++n}`;
    files.set(key, {
      body: typeof body === "string" ? body : new TextDecoder().decode(body),
      version,
    });
    return version;
  },
  listR2Files: async ({ prefix }: { prefix: string }) => ({
    files: [...files.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })),
  }),
  copyR2Object: async (from: string, to: string, b1: string, b2: string) => {
    expect([b1, b2]).toEqual(["pathology-bites-sources", "pathology-bites-sources"]);
    files.set(to, { ...files.get(from)! });
  },
  deleteFromR2: async (key: string, bucket: string) => {
    expect(bucket).toBe("pathology-bites-sources");
    if (key === failOn) throw new Error("R2 is down");
    files.delete(key);
  },
}));

import { parseCase, saveCaseSchema } from "./case-schema";
import {
  deleteFlowCase,
  deleteFlowTube,
  listFlowCases,
  publishUploadedCase,
  putTubeMap,
  putUploadedTube,
  readLibraryFile,
  saveFlowCase,
} from "./flow-store";

const ID = "case-0123456789ab";
const LIB = "cases/flow/library/";
const raw = (over = {}) => ({
  id: ID,
  title: "Mantle cell lymphoma",
  tubes: [
    {
      id: "tube1",
      label: "Tube 1",
      dataUrl: "https://evil.example/x",
      panels: [{ x: "CD5", y: "CD20" }],
      show: ["b"],
      populations: [
        {
          id: "b",
          name: "B cells",
          color: "#dc2626",
          gates: [
            {
              x: "CD5",
              y: "CD20",
              poly: [
                [0, 0],
                [1, 0],
                [1, 1],
              ],
            },
          ],
        },
      ],
    },
  ],
  ...over,
});
const history = () => [...files.keys()].filter((k) => k.startsWith("cases/flow/history/"));

beforeEach(() => {
  files.clear();
  failOn = null;
  files.set(LIB + "index.json", {
    body: JSON.stringify([
      {
        id: ID,
        set: "S",
        tubes: [{ id: "tube1", events: 5, source: "x", channels: ["FSC-A", "CD5", "CD20"] }],
      },
    ]),
    version: "i",
  });
});

describe("saving a flow case", () => {
  it("saves a case for the first time, and lists it", async () => {
    expect((await listFlowCases())[0]).toMatchObject({
      title: "Case 012345",
      populations: 0,
      savedAt: null,
    });
    expect((await saveFlowCase(parseCase(raw()), null)).status).toBe("saved");
    expect((await listFlowCases())[0]).toMatchObject({
      title: "Mantle cell lymphoma",
      populations: 1,
      savedAt: "2026-12-16T12:00:00.000Z",
    });
    expect(history()).toHaveLength(0);
  });

  it("keeps the version a save replaces", async () => {
    const first = await saveFlowCase(parseCase(raw()), null);
    await saveFlowCase(
      parseCase(raw({ title: "Second" })),
      first.status === "saved" ? first.version : null
    );
    expect(history()).toHaveLength(1);
    expect(JSON.parse(files.get(history()[0])!.body).title).toBe("Mantle cell lymphoma");
  });

  it("refuses a save that started from an older version", async () => {
    const first = await saveFlowCase(parseCase(raw()), null);
    const second = await saveFlowCase(parseCase(raw({ title: "Mine" })), null);
    expect(second).toEqual({
      status: "conflict",
      version: first.status === "saved" ? first.version : "",
    });
    expect(JSON.parse(files.get(`${LIB}${ID}/case.json`)!.body).title).toBe("Mantle cell lymphoma");
  });

  it("refuses a case that does not exist or whose tubes differ", async () => {
    expect((await saveFlowCase(parseCase(raw({ id: "case-ffffffffffff" })), null)).status).toBe(
      "unknown-case"
    );
    const tube2 = { ...raw().tubes[0], id: "tube2" };
    expect((await saveFlowCase(parseCase(raw({ tubes: [tube2] })), null)).status).toBe(
      "unknown-case"
    );
  });
});

describe("deleting a flow case", () => {
  const TUBE = `${ID}/tube1/channels.json`;
  const OTHER = "case-ffffffffffff";
  const inLibrary = () => [...files.keys()].filter((k) => k.startsWith(LIB)).sort();
  beforeEach(async () => {
    files.set(LIB + TUBE, { body: "events", version: "t" });
    const index = JSON.parse(files.get(LIB + "index.json")!.body);
    files.set(LIB + "index.json", {
      body: JSON.stringify([...index, { ...index[0], id: OTHER }]),
      version: "i",
    });
    files.set(`${LIB}${OTHER}/tube1/channels.json`, { body: "other", version: "o" });
    await saveFlowCase(parseCase(raw()), null);
  });

  it("takes the case off the list and keeps all its files aside", async () => {
    expect(await deleteFlowCase(ID)).toBe("deleted");
    expect((await listFlowCases()).map((c) => c.id)).toEqual([OTHER]);
    expect(inLibrary()).toEqual([`${LIB}${OTHER}/tube1/channels.json`, `${LIB}index.json`]);
    expect(files.get(`cases/flow/deleted/${TUBE}`)!.body).toBe("events");
    const kept = files.get(`cases/flow/deleted/${ID}/case.json`)!.body;
    expect(JSON.parse(kept).title).toBe("Mantle cell lymphoma");
    expect(JSON.parse(files.get(`cases/flow/deleted/${ID}/entry.json`)!.body).id).toBe(ID);
  });

  it("can be repeated after it was interrupted", async () => {
    failOn = LIB + TUBE;
    await expect(deleteFlowCase(ID)).rejects.toThrow("R2 is down");
    expect((await listFlowCases()).map((c) => c.id)).toContain(ID);
    failOn = null;
    expect(await deleteFlowCase(ID)).toBe("deleted");
    expect((await listFlowCases()).map((c) => c.id)).toEqual([OTHER]);
    expect(files.get(`cases/flow/deleted/${TUBE}`)!.body).toBe("events");
  });

  it.each(["case-000000000000", "index.json", "..", "", "case-"])(
    "touches nothing for %j",
    async (id) => {
      const before = [...files.keys()];
      expect(await deleteFlowCase(id)).toBe("unknown-case");
      expect([...files.keys()]).toEqual(before);
    }
  );
});

describe("deleting a tube", () => {
  const two = () => raw({ tubes: ["tube1", "tube2"].map((id) => ({ ...raw().tubes[0], id })) });
  const tubes = async () => (await listFlowCases())[0].tubes.map((t) => t.id);
  const saved = () => JSON.parse(files.get(`${LIB}${ID}/case.json`)!.body);
  let version: string;
  beforeEach(async () => {
    const [entry] = JSON.parse(files.get(LIB + "index.json")!.body);
    const body = JSON.stringify([
      { ...entry, tubes: ["tube1", "tube2"].map((id) => ({ ...entry.tubes[0], id })) },
    ]);
    files.set(LIB + "index.json", { body, version: "i" });
    for (const t of ["tube1", "tube2"])
      files.set(`${LIB}${ID}/${t}/channels.json`, { body: t, version: t });
    const first = await saveFlowCase(parseCase(two()), null);
    version = first.status === "saved" ? first.version : "";
  });

  it("removes only that tube, and keeps its files, gates and the replaced version", async () => {
    const r = await deleteFlowTube(ID, "tube1", version);
    expect(r).toEqual({ status: "deleted", version: files.get(`${LIB}${ID}/case.json`)!.version });
    expect(await tubes()).toEqual(["tube2"]);
    expect(saved().tubes.map((t: { id: string }) => t.id)).toEqual(["tube2"]);
    expect(files.has(`${LIB}${ID}/tube1/channels.json`)).toBe(false);
    expect(files.has(`${LIB}${ID}/tube2/channels.json`)).toBe(true);
    expect(files.get(`cases/flow/deleted/${ID}/tube1/channels.json`)!.body).toBe("tube1");
    const entry = JSON.parse(files.get(`cases/flow/deleted/${ID}/tube1/entry.json`)!.body);
    expect(entry.saved.populations[0].name).toBe("B cells");
    expect(entry.listed.channels).toContain("CD5");
    expect(history()).toHaveLength(1);
  });

  it("lets the case be saved afterwards", async () => {
    const r = await deleteFlowTube(ID, "tube1", version);
    const rest = parseCase(raw({ tubes: [{ ...raw().tubes[0], id: "tube2" }] }));
    expect((await saveFlowCase(rest, r.status === "deleted" ? r.version : null)).status).toBe(
      "saved"
    );
  });

  it("works on a case never saved", async () => {
    files.delete(`${LIB}${ID}/case.json`);
    expect(await deleteFlowTube(ID, "tube2", null)).toEqual({ status: "deleted", version: null });
    expect(await tubes()).toEqual(["tube1"]);
  });

  it("refuses the last tube, an older version, and what is not a tube", async () => {
    const before = [...files.keys()];
    expect(await deleteFlowTube(ID, "tube1", "older")).toEqual({ status: "conflict", version });
    for (const t of ["tube3", "case.json", "..", ""])
      expect((await deleteFlowTube(ID, t, version)).status).toBe("unknown-tube");
    expect([...files.keys()]).toEqual(before);
    const r = await deleteFlowTube(ID, "tube1", version);
    const now = r.status === "deleted" ? r.version : null;
    expect((await deleteFlowTube(ID, "tube2", now)).status).toBe("last-tube");
    expect(await tubes()).toEqual(["tube2"]);
  });
});

describe("uploading a case", () => {
  const NEW = "case-00000000beef";
  const tube = {
    events: 100,
    channels: [
      { id: "SSC-A", scatter: true, ticks: [] },
      { id: "CD45", scatter: false, ticks: [] },
    ],
    data: Buffer.alloc(400).toString("base64"),
  };

  it("stores tubes, then lists the case", async () => {
    expect(await putUploadedTube(NEW, "tube1", tube)).toBe("stored");
    expect(files.has(`${LIB}${NEW}/tube1/events.p12.br`)).toBe(true);
    expect(JSON.parse(files.get(`${LIB}${NEW}/tube1/channels.json`)!.body)).toEqual({
      format: "p12",
      ...tube,
      data: undefined,
    });
    expect(await putUploadedTube(NEW, "tube1", tube)).toBe("stored"); // a retry
    expect(await publishUploadedCase(NEW, ["tube1", "tube2"])).toBe("missing-tube");
    expect(await publishUploadedCase(NEW, ["tube1"])).toBe("published");
    const listed = (await listFlowCases()).find((c) => c.id === NEW);
    expect(listed?.tubes).toEqual([{ id: "tube1", channels: ["SSC-A", "CD45"] }]);
  });

  it("never touches a case that exists, was deleted, or is the demo", async () => {
    const before = [...files.keys()];
    expect(await putUploadedTube(ID, "tube9", tube)).toBe("taken");
    expect(await publishUploadedCase(ID, ["tube1"])).toBe("taken");
    expect(await putUploadedTube("lbcl", "tube1", tube)).toBe("taken");
    files.set(`cases/flow/deleted/${NEW}/entry.json`, { body: "{}", version: "d" });
    expect(await putUploadedTube(NEW, "tube1", tube)).toBe("taken");
    files.delete(`cases/flow/deleted/${NEW}/entry.json`);
    expect([...files.keys()]).toEqual(before);
  });

  it("refuses values out of range or a wrong count", async () => {
    const bad = Buffer.alloc(400);
    bad[0] = 16;
    expect(await putUploadedTube(NEW, "tube1", { ...tube, data: bad.toString("base64") })).toBe(
      "bad-data"
    );
    expect(await putUploadedTube(NEW, "tube1", { ...tube, events: 101 })).toBe("bad-data");
    expect(await putUploadedTube(NEW, "../x", tube)).toBe("bad-data");
    expect([...files.keys()].some((k) => k.includes(NEW))).toBe(false);
  });
});

describe("storing a tube's UMAP", () => {
  const map = Buffer.alloc(5 * 2 * 2).toString("base64");
  const key = `${LIB}${ID}/tube1/umap.p12.br`;
  beforeEach(() => {
    files.set(`${LIB}${ID}/tube1/channels.json`, {
      body: JSON.stringify({ events: 5, channels: [] }),
      version: "c",
    });
  });

  it("stores it next to the events, never replaces it, and lets it be read", async () => {
    expect(await readLibraryFile(`${ID}/tube1/umap.p12.br`)).toBeNull();
    expect(await putTubeMap(ID, "tube1", map)).toBe("stored");
    const first = files.get(key)!.version;
    expect(await putTubeMap(ID, "tube1", map)).toBe("stored");
    // Gates may be drawn on it.
    expect(files.get(key)!.version).toBe(first);
    expect(await readLibraryFile(`${ID}/tube1/umap.p12.br`)).not.toBeNull();
  });

  it("refuses one for another number of events, an unknown tube, or a path trick", async () => {
    expect(await putTubeMap(ID, "tube1", "AAAA")).toBe("bad-data");
    expect(await putTubeMap(ID, "tube2", map)).toBe("unknown-tube");
    expect(await putTubeMap("..", "tube1", map)).toBe("unknown-tube");
    expect(files.has(key)).toBe(false);
  });
});

describe("what may be saved", () => {
  it("keeps a tube's cleanup gates", () => {
    const cleanup = [
      {
        id: "cleanup-cells",
        name: "No debris",
        color: "#b45309",
        gates: [
          {
            x: "FSC-A",
            y: "SSC-A",
            poly: [
              [0.2, -0.02],
              [1.02, -0.02],
              [1.02, 1.02],
            ],
          },
        ],
      },
    ];
    const tubes = (raw() as { tubes: object[] }).tubes.map((t) => ({ ...t, cleanup }));
    expect(parseCase(raw({ tubes })).tubes[0].cleanup).toEqual(cleanup);
  });

  it("keeps gates joined by or, and refuses a population without a gate", () => {
    const poly = [
      [0, 0],
      [1, 0],
      [1, 1],
    ];
    const withGates = (gates: object[]) =>
      raw({
        tubes: (raw() as { tubes: object[] }).tubes.map((t) => ({
          ...t,
          populations: [{ id: "nk", name: "NK cells", color: "#000000", gates }],
        })),
      });
    const gates = [
      { x: "CD3", y: "SSC-A", poly },
      { x: "CD2", y: "SSC-A", poly, or: true },
    ];
    expect(parseCase(withGates(gates)).tubes[0].populations[0].gates).toEqual(gates);
    expect(saveCaseSchema.safeParse({ base: null, case: withGates([]) }).success).toBe(false);
  });

  it("keeps a combined population, which has no gates of its own, and what was set by hand", () => {
    const made = (combo: object) => {
      const t = raw().tubes[0];
      const pop = { id: "mix", name: "Mix", color: "#112233", gates: [], combo, big: true };
      return raw({ tubes: [{ ...t, populations: [pop] }] });
    };
    const combo = { in: ["a", "b"], out: ["c"], all: true };
    expect(parseCase(made(combo)).tubes[0].populations[0]).toMatchObject({ combo, big: true });
    expect(saveCaseSchema.safeParse({ base: null, case: made({ in: [], out: [] }) }).success).toBe(
      false
    );
  });

  it("drops unknown fields and sets the data address itself", () => {
    const c = parseCase(raw({ mrn: "x" }));
    expect(c).not.toHaveProperty("mrn");
    expect(c.tubes[0].dataUrl).toBe(`/data/flow-sim/${ID}/tube1`);
  });
  it.each([
    ["another path", { id: "../index" }],
    ["no title", { title: "  " }],
    ["no tubes", { tubes: [] }],
  ])("rejects %s", (_, over) => {
    expect(saveCaseSchema.safeParse({ base: null, case: raw(over) }).success).toBe(false);
  });
  it("reads only library files", async () => {
    files.set(LIB + "../secret.json", { body: "{}", version: "s" });
    expect(await readLibraryFile("../secret.json")).toBeNull();
    expect(await readLibraryFile("index.json")).not.toBeNull();
  });
});
