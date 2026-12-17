import { beforeEach, describe, expect, it, vi } from "vitest";

const deleteFlowCase = vi.fn(async (id: string) =>
  id === "case-0123456789ab" ? "deleted" : "unknown-case"
);
const deleteFlowTube = vi.fn(async (_id: string, tube: string, base: string | null) =>
  tube === "tube2"
    ? { status: "deleted", version: `after ${base}` }
    : { status: tube === "tube1" ? "last-tube" : tube === "tube9" ? "conflict" : "unknown-tube" }
);
vi.mock("@/features/admin/flow/flow-store", () => ({
  deleteFlowTube: (id: string, tube: string, base: string | null) => deleteFlowTube(id, tube, base),
  deleteFlowCase: (id: string) => deleteFlowCase(id),
  readLibraryFile: vi.fn(),
  saveFlowCase: vi.fn(),
}));

import { DELETE } from "./route";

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
