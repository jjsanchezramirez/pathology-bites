import { beforeEach, describe, expect, it, vi } from "vitest";

const deleteFlowCase = vi.fn(async (id: string) =>
  id === "case-0123456789ab" ? "deleted" : "unknown-case"
);
vi.mock("@/features/admin/flow/flow-store", () => ({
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

beforeEach(() => deleteFlowCase.mockClear());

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

  it("lets an admin delete a case, and only a whole case", async () => {
    expect(await call(["case-0123456789ab"], ADMIN)).toBe(200);
    expect(await call(["case-0123456789ab", "case.json"], ADMIN)).toBe(404);
  });
});
