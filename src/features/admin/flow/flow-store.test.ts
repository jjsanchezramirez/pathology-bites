import { beforeEach, describe, expect, it, vi } from "vitest";

// A tiny bucket with R2's conditional writes.
const files = new Map<string, { body: string; version: string }>();
let n = 0;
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
}));

import { parseCase, saveCaseSchema } from "./case-schema";
import { listFlowCases, readLibraryFile, saveFlowCase } from "./flow-store";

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

describe("what may be saved", () => {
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
