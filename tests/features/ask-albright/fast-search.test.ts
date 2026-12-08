import { describe, expect, it, vi } from "vitest";

vi.mock("@/shared/services/kb-client", () => ({ createKbClient: vi.fn() }));

import { resultsWithin } from "@/features/user/ask-albright/lib/ask";
import { chapterTopics } from "@/features/user/ask-albright/lib/kb-entity";

const after = <T>(ms: number, value: T) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));
// Only the length of `candidates` matters to resultsWithin.
const found = (name: string, n = 1) => ({
  name,
  candidates: Array.from({ length: n }) as never[],
});

describe("resultsWithin", () => {
  it("goes with the searches that are in by the cap and leaves the slow one", async () => {
    const t0 = Date.now();
    const got = await resultsWithin([after(5, found("fast")), after(400, found("slow"))], 60, true);
    expect(got.map((r) => r.name)).toEqual(["fast"]);
    expect(Date.now() - t0).toBeLessThan(300);
  });

  it("returns as soon as every search is in, before the cap", async () => {
    const t0 = Date.now();
    const got = await resultsWithin([after(5, found("a")), after(10, found("b"))], 1000, true);
    expect(got.map((r) => r.name).sort()).toEqual(["a", "b"]);
    expect(Date.now() - t0).toBeLessThan(500);
  });

  it("waits for the slow search when nothing else has anything to answer from", async () => {
    const got = await resultsWithin(
      [after(5, found("empty", 0)), after(120, found("slow"))],
      30,
      false
    );
    expect(got.map((r) => r.name).sort()).toEqual(["empty", "slow"]);
  });
});

describe("chapterTopics", () => {
  it("reads the sections a question asks about", () => {
    expect(chapterTopics("WHO diagnostic criteria for chromophobe RCC")).toEqual(["criteria"]);
    expect(chapterTopics("Is CK7 positive in chromophobe RCC?")).toEqual(
      expect.arrayContaining(["histology", "criteria"])
    );
    expect(chapterTopics("What fusion defines synovial sarcoma?")).toEqual(
      expect.arrayContaining(["molecular"])
    );
    expect(chapterTopics("Prognosis of chromophobe RCC")).toEqual(["prognosis"]);
  });

  it("falls back to the chapter's core when the question names no section", () => {
    expect(chapterTopics("Chromophobe RCC")).toEqual(["definition", "histology", "criteria"]);
  });
});
