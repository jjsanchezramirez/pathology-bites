/**
 * Guard: the knowledge base pages (/e, /m, /g) stay out of Vercel's ISR cache, and Vercel's CDN
 * caches them instead.
 *
 * The free plan allows 200,000 ISR writes a month and pauses the site when they run out. As ISR
 * pages, every knowledge page a crawler fetched was one or more writes: crawlers walking thousands
 * of them used 75% of the month's writes in four days (Dec 6 to 10 2026). Rendered on request
 * with Vercel-CDN-Cache-Control, a repeat request is still served from cache but writes nothing
 * to ISR.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import nextConfig from "../next.config";

const ROOT = path.resolve(__dirname, "..");
const PAGES = ["e/[slug]", "m/[slug]", "g/[symbol]"];

describe("knowledge base pages", () => {
  it.each(PAGES)("%s renders on request, not as ISR", (page) => {
    const source = readFileSync(
      path.join(ROOT, "src", "app", "(public)", page, "page.tsx"),
      "utf8"
    );
    expect(source).toMatch(/export const dynamic = "force-dynamic";/);
    expect(source).not.toMatch(/export const revalidate\b/);
    expect(source).not.toMatch(/export function generateStaticParams\b/);
  });

  it("are cached for a day on Vercel's CDN and Cloudflare", async () => {
    const rules = (await nextConfig.headers?.()) ?? [];
    for (const source of ["/e/:slug", "/m/:slug", "/g/:symbol"]) {
      const rule = rules.find((r) => r.source === source);
      expect(rule, `no header rule for ${source}`).toBeDefined();
      const value = (key: string) => rule!.headers.find((h) => h.key === key)?.value;
      expect(value("Vercel-CDN-Cache-Control")).toBe("public, max-age=86400");
      expect(value("CDN-Cache-Control")).toBe("public, max-age=86400");
    }
  });
});
