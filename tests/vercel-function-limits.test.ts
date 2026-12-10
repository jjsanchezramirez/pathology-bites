/**
 * Guard: Fluid Compute stays off, and every function fits the 60 s it gets
 * without it.
 *
 * Fluid Compute bills functions and middleware as Active CPU. The free plan
 * includes 4 hours of it in any 30 days and pauses the whole site when they
 * run out; a paused site stays paused. It was switched on in Nov 2026 for one
 * admin route that wanted 300 s, and used 91% of the allowance in 16 days.
 *
 * With it off a function may run 60 s at most (10 s unless it says otherwise),
 * and a longer `maxDuration` fails the Vercel build. A route that needs longer
 * has to be split into several requests, run locally, or move to a Cloudflare
 * Worker.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");
const LIMIT_SECONDS = 60;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

describe("Vercel function limits", () => {
  it("keeps Fluid Compute off in vercel.json", () => {
    const config = JSON.parse(readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
    expect(config.fluid).toBe(false);
  });

  it("gives no route more than 60 s", () => {
    const declared: string[] = [];
    const offenders: string[] = [];
    for (const file of sourceFiles(path.join(ROOT, "src", "app"))) {
      const source = readFileSync(file, "utf8");
      if (!/export const maxDuration\b/.test(source)) continue;
      const rel = path.relative(ROOT, file);
      declared.push(rel);
      // A literal number, so the limit can be read without running the file.
      const match = /export const maxDuration = (\d+);/.exec(source);
      if (!match || Number(match[1]) > LIMIT_SECONDS) offenders.push(rel);
    }
    expect(declared.length, "the scan found no maxDuration at all").toBeGreaterThan(0);
    expect(offenders, `maxDuration over ${LIMIT_SECONDS} s or not a plain number`).toEqual([]);
  });

  it("keeps the knowledge pages (/e, /m, /g) at 10 s or less", () => {
    // Without Fluid every second a page render waits is billed as Function Duration. A slow
    // knowledge base read must fail fast instead of holding a function for 30 s.
    const pages = ["e/[slug]", "m/[slug]", "g/[symbol]"].map((p) =>
      path.join(ROOT, "src", "app", "(public)", p, "page.tsx")
    );
    for (const file of pages) {
      const match = /export const maxDuration = (\d+);/.exec(readFileSync(file, "utf8"));
      expect(match, `${path.relative(ROOT, file)} declares no maxDuration`).not.toBeNull();
      expect(Number(match![1]), path.relative(ROOT, file)).toBeLessThanOrEqual(10);
    }
  });
});
