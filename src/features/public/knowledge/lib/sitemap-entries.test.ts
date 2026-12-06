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

  it("leaves them out when the knowledge base call fails", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const fail = async () => {
      throw new Error("knowledge base unreachable");
    };
    expect(await knowledgeSitemap(BASE, fail, true)).toEqual([]);
    expect(logged).toHaveBeenCalledOnce();
    logged.mockRestore();
  });

  it("treats a missing list as empty", async () => {
    const one = await knowledgeSitemap(BASE, async () => ({ entities: ["example-tumour"] }), true);
    expect(one.map((e) => e.url)).toEqual(["https://example.org/e/example-tumour"]);
    expect(await knowledgeSitemap(BASE, async () => null, true)).toEqual([]);
  });
});
