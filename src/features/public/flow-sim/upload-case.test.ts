import { afterEach, describe, expect, it, vi } from "vitest";
import { CleanupNotSaved, uploadFlowCase } from "./library";

const tube = { events: 100, channels: [{ id: "FSC-A" }, { id: "SSC-A" }], data: "" };
const gate = { id: "cleanup-cells", name: "No debris", color: "#b45309", gates: [] };

afterEach(() => vi.unstubAllGlobals());

describe("uploading a case", () => {
  it("stores each tube, lists the case, then saves its cleanup gates", async () => {
    const calls: { url: string; method: string; body: any }[] = [];
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ url, method: init.method!, body: JSON.parse(init.body as string) });
      return new Response("{}", { status: 200 });
    });
    const id = await uploadFlowCase([tube, tube], undefined, [[gate], []]);
    expect(id).toMatch(/^case-[0-9a-f]{12}$/);
    expect(calls.map((c) => `${c.method} ${c.url}`)).toEqual([
      `POST /api/admin/flow/${id}/tube1`,
      `POST /api/admin/flow/${id}/tube2`,
      `POST /api/admin/flow/${id}`,
      `PUT /api/admin/flow/${id}/case.json`,
    ]);
    const saved = calls[3].body;
    expect(saved.base).toBeNull();
    expect(saved.case.tubes.map((t: any) => t.cleanup)).toEqual([[gate], undefined]);
    expect(saved.case.tubes[0].populations).toEqual([]);
  });

  it("says so when the case is in but its gates are not", async () => {
    vi.stubGlobal("fetch", async (_url: string, init: RequestInit) => new Response("{}", { status: init.method === "PUT" ? 500 : 200 }));
    await expect(uploadFlowCase([tube], undefined, [[gate]])).rejects.toBeInstanceOf(CleanupNotSaved);
  });
});
