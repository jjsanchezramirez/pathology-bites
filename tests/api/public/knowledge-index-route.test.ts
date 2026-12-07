import { beforeEach, describe, expect, it, vi } from "vitest";

import type { KnowledgeIndex } from "@/features/public/knowledge/lib/search";

let index: KnowledgeIndex | null = null;
vi.mock("@/features/public/knowledge/lib/search-index", () => ({
  buildKnowledgeSearchIndex: async () => {
    if (!index) throw new Error("knowledge base down");
    return index;
  },
}));

let logged = 0;
vi.mock("@/shared/utils/logging", () => ({
  log: {
    error: () => {
      logged += 1;
    },
  },
}));

import { GET } from "@/app/api/public/knowledge-index/route";

describe("GET /api/public/knowledge-index", () => {
  beforeEach(() => {
    index = null;
    logged = 0;
  });

  it("serves the index cached at the CDN for a day", async () => {
    index = { entities: [["a", "A"]], markers: [], genes: ["ALK"] };
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe(
      "public, s-maxage=86400, stale-while-revalidate=604800"
    );
    expect(await res.json()).toEqual(index);
  });

  it("answers 503 uncached when the knowledge base can't be read", async () => {
    const res = await GET();
    expect(res.status).toBe(503);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    expect(logged).toBe(1);
  });
});
