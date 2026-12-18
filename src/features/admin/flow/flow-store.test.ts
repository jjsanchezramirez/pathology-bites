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
    files: [...files.keys()]
      .filter((k) => k.startsWith(prefix))
      .map((key) => ({ key, lastModified: new Date("2026-12-17T12:00:00Z") })),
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
import { eraseDeletedFlow, listDeletedFlow } from "./deleted-store";
import {
  deleteFlowCase,
  deleteFlowTube,
  listFlowCases,
  publishUploadedCase,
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

describe("erasing what was deleted", () => {
  const OTHER = "case-ffffffffffff";
  const under = (prefix: string) => [...files.keys()].filter((k) => k.startsWith(prefix)).sort();
  const save = async (def: object, base: string | null) => {
    const r = await saveFlowCase(parseCase(def), base);
    return r.status === "saved" ? r.version : null;
  };
  const two = (over = {}) =>
    raw({ tubes: ["tube1", "tube2"].map((id) => ({ ...raw().tubes[0], id })), ...over });
  let version: string | null;
  beforeEach(async () => {
    const [entry] = JSON.parse(files.get(LIB + "index.json")!.body);
    const tubes = ["tube1", "tube2"].map((id) => ({ ...entry.tubes[0], id }));
    files.set(LIB + "index.json", {
      body: JSON.stringify([ID, OTHER].map((id) => ({ id, tubes }))),
      version: "i",
    });
    for (const id of [ID, OTHER])
      for (const t of ["tube1", "tube2"])
        files.set(`${LIB}${id}/${t}/channels.json`, { body: t, version: t });
    version = await save(two(), await save(two({ title: "Old" }), null));
    await save(two({ id: OTHER }), await save(two({ id: OTHER, title: "Old" }), null));
  });

  it("erases a deleted case and its history, and nothing of other cases", async () => {
    await deleteFlowCase(ID);
    expect(await listDeletedFlow()).toEqual([
      { id: ID, tube: null, title: "Mantle cell lymphoma", deletedAt: "2026-12-17T12:00:00.000Z" },
    ]);
    const others = () => [...files].filter(([k]) => k.includes(OTHER));
    const before = others();
    expect(await eraseDeletedFlow(ID, null)).toBe("erased");
    expect([...files.keys()].filter((k) => k.includes(ID))).toEqual([]);
    expect(others()).toEqual(before);
    expect(await listDeletedFlow()).toEqual([]);
    expect(await eraseDeletedFlow(ID, null)).toBe("unknown");
  });

  it("erases a deleted tube, also from old versions, and keeps the other tube's history", async () => {
    await deleteFlowTube(ID, "tube2", version);
    expect((await listDeletedFlow()).map((d) => [d.tube, d.title])).toEqual([
      ["tube2", "Mantle cell lymphoma, tube 2"],
    ]);
    const library = under(`${LIB}${ID}/`);
    expect(await eraseDeletedFlow(ID, "tube2")).toBe("erased");
    expect(under(`cases/flow/deleted/`)).toEqual([]);
    expect(under(`${LIB}${ID}/`)).toEqual(library);
    const old = under(`cases/flow/history/${ID}/`).map((k) => JSON.parse(files.get(k)!.body));
    expect(old).toHaveLength(2);
    for (const c of old) expect(c.tubes.map((t: { id: string }) => t.id)).toEqual(["tube1"]);
  });

  it("drops an old version that held only the erased tube", async () => {
    const key = `cases/flow/history/${ID}/old.json`;
    files.set(key, { body: JSON.stringify({ tubes: [{ id: "tube2" }] }), version: "h" });
    await deleteFlowTube(ID, "tube2", version);
    await eraseDeletedFlow(ID, "tube2");
    expect(files.has(key)).toBe(false);
  });

  it("never touches what is still in the library", async () => {
    // Copies a half-finished delete left behind.
    files.set(`cases/flow/deleted/${ID}/tube1/channels.json`, { body: "x", version: "x" });
    const before = [...files];
    expect(await listDeletedFlow()).toEqual([]);
    expect(await eraseDeletedFlow(ID, null)).toBe("in-library");
    expect(await eraseDeletedFlow(ID, "tube1")).toBe("in-library");
    for (const [id, tube] of [
      [OTHER, null],
      ["", null],
      ["..", null],
      [ID, ""],
      [ID, ".."],
    ] as const)
      expect(await eraseDeletedFlow(id, tube)).toBe("unknown");
    expect([...files]).toEqual(before);
  });

  it("can be repeated after it was interrupted", async () => {
    await deleteFlowCase(ID);
    failOn = `cases/flow/history/${ID}/` + under(`cases/flow/history/${ID}/`)[0].split("/").pop();
    await expect(eraseDeletedFlow(ID, null)).rejects.toThrow("R2 is down");
    expect(await listDeletedFlow()).toHaveLength(1);
    failOn = null;
    expect(await eraseDeletedFlow(ID, null)).toBe("erased");
    expect([...files.keys()].filter((k) => k.includes(ID))).toEqual([]);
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
