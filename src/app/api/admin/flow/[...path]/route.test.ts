import { beforeEach, describe, expect, it, vi } from "vitest";

const deleteFlowCase = vi.fn(async (id: string) =>
  id === "case-0123456789ab" ? "deleted" : "unknown-case"
);
const deleteFlowTube = vi.fn(async (_id: string, tube: string, base: string | null) =>
  tube === "tube2"
    ? { status: "deleted", version: `after ${base}` }
    : { status: tube === "tube1" ? "last-tube" : tube === "tube9" ? "conflict" : "unknown-tube" }
);
const putUploadedTube = vi.fn(async () => "stored");
const publishUploadedCase = vi.fn(async () => "published");
const putTubeMap = vi.fn(async (_id: string, tube: string) =>
  tube === "tube1" ? "stored" : "unknown-tube"
);
vi.mock("@/features/admin/flow/flow-store", () => ({
  putTubeMap: (id: string, tube: string) => putTubeMap(id, tube),
  putUploadedTube: () => putUploadedTube(),
  publishUploadedCase: () => publishUploadedCase(),
  deleteFlowTube: (id: string, tube: string, base: string | null) => deleteFlowTube(id, tube, base),
  deleteFlowCase: (id: string) => deleteFlowCase(id),
  readLibraryFile: vi.fn(),
  saveFlowCase: vi.fn(),
}));

import { DELETE, POST, PUT } from "./route";

const ADMIN = { "x-user-id": "u1", "x-user-role": "admin" };
const call = async (path: string[], headers: Record<string, string>) =>
  (
    await DELETE(new Request("http://x/api/admin/flow", { method: "DELETE", headers }), {
      params: Promise.resolve({ path }),
    })
  ).status;

beforeEach(() => {
  deleteFlowCase.mockClear();
  deleteFlowTube.mockClear();
});

describe("DELETE /api/admin/flow/{id}", () => {
  it.each([
    ["signed out", {}, 401],
    ["a plain user", { "x-user-id": "u1", "x-user-role": "user" }, 403],
    [
      "staff who are not admins",
      { "x-user-id": "u1", "x-user-role": "user", "x-user-permissions": "create_questions" },
      403,
    ],
  ])("refuses %s", async (_, headers, status) => {
    expect(await call(["case-0123456789ab"], headers)).toBe(status);
    expect(deleteFlowCase).not.toHaveBeenCalled();
  });

  it("lets an admin delete a case", async () => {
    expect(await call(["case-0123456789ab"], ADMIN)).toBe(200);
    expect(deleteFlowTube).not.toHaveBeenCalled();
  });

  it("deletes one tube, never the case around it", async () => {
    const id = "case-0123456789ab";
    const r = await DELETE(
      new Request("http://x/api/admin/flow?base=v1", { method: "DELETE", headers: ADMIN }),
      { params: Promise.resolve({ path: [id, "tube2"] }) }
    );
    expect(await r.json()).toEqual({ version: "after v1" });
    expect(await call([id, "tube1"], ADMIN)).toBe(400);
    expect(await call([id, "tube9"], ADMIN)).toBe(409);
    expect(await call([id, "case.json"], ADMIN)).toBe(404);
    expect(await call([id, "tube2"], { "x-user-id": "u1", "x-user-role": "user" })).toBe(403);
    expect(deleteFlowCase).not.toHaveBeenCalled();
  });
});

describe("POST /api/admin/flow (upload)", () => {
  const post = (path: string[], body: unknown, headers: Record<string, string>) =>
    POST(
      new Request("http://x/api/admin/flow", {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      }),
      {
        params: Promise.resolve({ path }),
      }
    );
  const tube = {
    events: 100,
    channels: [
      { id: "SSC-A", scatter: true, ticks: [] },
      { id: "CD45", scatter: false, ticks: [] },
    ],
    data: "AA==",
  };

  it("is for admins only", async () => {
    expect((await post(["case-0123456789ab", "tube1"], tube, {})).status).toBe(401);
    expect(
      (
        await post(["case-0123456789ab", "tube1"], tube, {
          "x-user-id": "u",
          "x-user-role": "user",
        })
      ).status
    ).toBe(403);
    expect(putUploadedTube).not.toHaveBeenCalled();
  });

  it("stores a valid tube, refuses text, and lists the case", async () => {
    expect((await post(["case-0123456789ab", "tube1"], tube, ADMIN)).status).toBe(200);
    const named = { ...tube, channels: [tube.channels[0], { ...tube.channels[1], id: "Smith" }] };
    expect((await post(["case-0123456789ab", "tube1"], named, ADMIN)).status).toBe(400);
    expect((await post(["case-0123456789ab"], { tubes: ["tube1"] }, ADMIN)).status).toBe(200);
    expect(putUploadedTube).toHaveBeenCalledTimes(1);
  });
});

describe("PUT /api/admin/flow/{case}/{tube}/umap.p12.br", () => {
  const put = async (tube: string, body: unknown, headers: Record<string, string>) =>
    (
      await PUT(
        new Request("http://x/api/admin/flow", {
          method: "PUT",
          headers,
          body: JSON.stringify(body),
        }),
        { params: Promise.resolve({ path: ["case-0123456789ab", tube, "umap.p12.br"] }) }
      )
    ).status;

  it("stores a map for admins only", async () => {
    expect(await put("tube1", { data: "AA==" }, { "x-user-id": "u1", "x-user-role": "user" })).toBe(
      403
    );
    expect(putTubeMap).not.toHaveBeenCalled();
    expect(await put("tube1", { data: "AA==" }, ADMIN)).toBe(200);
    expect(await put("tube9", { data: "AA==" }, ADMIN)).toBe(404);
    expect(await put("tube1", { data: "AA==", name: "x" }, ADMIN)).toBe(400);
  });
});
