import { describe, expect, it, vi } from "vitest";

import { knowledgeSitemap } from "./sitemap-entries";

// made-up slugs; the real lists come from kb_pages_sitemap()
const BASE = "https://example.org";
const lists = { entities: ["example-tumour"], markers: ["example-stain"], genes: ["EX1"] };

describe("knowledgeSitemap", () => {
  it("lists each page under its route", async () => {
    const out = await knowledgeSitemap(BASE, async () => lists, true);
    expect(out.map((e) => e.url)).toEqual([
      "https://example.org/e/example-tumour",
      "https://example.org/m/example-stain",
      "https://example.org/g/EX1",
    ]);
  });

  it("ranks diagnoses, then tests, then genes, below the tool pages", async () => {
    const out = await knowledgeSitemap(BASE, async () => lists, true);
    expect(out.map((e) => e.priority)).toEqual([0.6, 0.5, 0.4]);
    expect(out.every((e) => e.changeFrequency === "weekly")).toBe(true);
    expect(out.some((e) => "lastModified" in e)).toBe(false);
  });

  it("encodes gene symbols like the app's links", async () => {
    const out = await knowledgeSitemap(BASE, async () => ({ genes: ["EX#1"] }), true);
    expect(out.map((e) => e.url)).toEqual(["https://example.org/g/EX%231"]);
  });

  it("leaves them out when the pages are off", async () => {
    const load = vi.fn(async () => lists);
    expect(await knowledgeSitemap(BASE, load, false)).toEqual([]);
    expect(load).not.toHaveBeenCalled();
  });

  it("throws when the knowledge base call fails at runtime, so Next keeps the last good sitemap", async () => {
    const fail = async () => {
      throw new Error("knowledge base unreachable");
    };
    await expect(knowledgeSitemap(BASE, fail, true)).rejects.toThrow("knowledge base unreachable");
  });

  it("leaves them out of a build when the knowledge base call fails, and logs why", async () => {
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    // made-up message; the words "KEY" / "JWT" are what the log sanitizer redacts in plain strings
    const fail = async () => {
      throw new Error("EXAMPLE_SERVICE_ROLE_KEY is not set");
    };
    expect(await knowledgeSitemap(BASE, fail, true)).toEqual([]);
    expect(logged).toHaveBeenCalledOnce();
    expect(JSON.stringify(logged.mock.calls[0])).toContain("EXAMPLE_SERVICE_ROLE_KEY is not set");
    logged.mockRestore();
    vi.unstubAllEnvs();
  });

  it("gives up on the knowledge base in a build that waits too long, and logs why", async () => {
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const hang = () => new Promise<typeof lists>(() => {});
    expect(await knowledgeSitemap(BASE, hang, true, 20)).toEqual([]);
    expect(logged).toHaveBeenCalledOnce();
    expect(JSON.stringify(logged.mock.calls[0])).toContain("did not answer within 20 ms");
    logged.mockRestore();
    vi.unstubAllEnvs();
  });

  it("keeps a slow but answering knowledge base in a build", async () => {
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    const slow = () => new Promise<typeof lists>((resolve) => setTimeout(() => resolve(lists), 10));
    const out = await knowledgeSitemap(BASE, slow, true, 1_000);
    expect(out).toHaveLength(3);
    vi.unstubAllEnvs();
  });

  it("does not time out at runtime, so a slow call never empties the cached sitemap", async () => {
    const slow = () => new Promise<typeof lists>((resolve) => setTimeout(() => resolve(lists), 40));
    const out = await knowledgeSitemap(BASE, slow, true, 5);
    expect(out).toHaveLength(3);
  });

  it("treats a missing list as empty", async () => {
    const one = await knowledgeSitemap(BASE, async () => ({ entities: ["example-tumour"] }), true);
    expect(one.map((e) => e.url)).toEqual(["https://example.org/e/example-tumour"]);
    expect(await knowledgeSitemap(BASE, async () => null, true)).toEqual([]);
  });
});
