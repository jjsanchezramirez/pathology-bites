import { beforeEach, describe, expect, it, vi } from "vitest";

const erase = vi.fn(async (id: string, _tube: string | null) =>
  id === "case-0123456789ab" ? "erased" : id === "lbcl" ? "in-library" : "unknown"
);
vi.mock("@/features/admin/flow/deleted-store", () => ({
  eraseDeletedFlow: (id: string, tube: string | null) => erase(id, tube),
  listDeletedFlow: async () => [],
}));

import { DELETE, GET } from "./route";

const ADMIN = { "x-user-id": "u1", "x-user-role": "admin" };
const request = (query: string, headers: Record<string, string>) =>
  new Request(`http://x/api/admin/flow/deleted${query}`, { method: "DELETE", headers });

beforeEach(() => erase.mockClear());

describe("/api/admin/flow/deleted", () => {
  it.each([
    ["signed out", {}, 401],
    ["a plain user", { "x-user-id": "u1", "x-user-role": "user" }, 403],
  ])("refuses %s", async (_, headers, status) => {
    expect((await DELETE(request("?case=case-0123456789ab", headers))).status).toBe(status);
    expect((await GET(request("", headers))).status).toBe(status);
    expect(erase).not.toHaveBeenCalled();
  });

  it.each([
    ["?case=case-0123456789ab", 200, ["case-0123456789ab", null]],
    ["?case=case-0123456789ab&tube=tube2", 200, ["case-0123456789ab", "tube2"]],
    ["?case=lbcl", 409, ["lbcl", null]],
    ["", 404, ["", null]],
  ])("erases what %j names", async (query, status, args) => {
    expect((await DELETE(request(query, ADMIN))).status).toBe(status);
    expect(erase).toHaveBeenCalledWith(...args);
  });
});
