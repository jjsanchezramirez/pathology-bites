import { afterEach, describe, expect, it, vi } from "vitest";
import { cachedFlowCases, fetchFlowCases, rememberFlowCases, type FlowCase } from "./library";

const one: FlowCase = {
  id: "case-000000000001",
  tubes: [{ id: "tube1", channels: ["FSC-A"] }],
  title: "Test case",
  populations: 0,
  savedAt: null,
};

function stubStorage() {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  });
}

afterEach(() => vi.unstubAllGlobals());

describe("flow case list", () => {
  it("shares one request between callers and remembers the answer", async () => {
    stubStorage();
    const fetch = vi.fn(async () => new Response(JSON.stringify([one])));
    vi.stubGlobal("fetch", fetch);
    const [a, b] = await Promise.all([fetchFlowCases(), fetchFlowCases()]);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(a).toEqual([one]);
    expect(b).toEqual([one]);
    expect(cachedFlowCases()).toEqual([one]);
    await fetchFlowCases();
    expect(fetch).toHaveBeenCalledTimes(2); // a later call asks again
  });

  it("keeps no list when the request fails, and survives blocked storage", async () => {
    stubStorage();
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 500 })));
    await expect(fetchFlowCases()).rejects.toThrow("500");
    expect(cachedFlowCases()).toBeNull();
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    });
    expect(() => rememberFlowCases([one])).not.toThrow();
    expect(cachedFlowCases()).toBeNull();
  });
});
