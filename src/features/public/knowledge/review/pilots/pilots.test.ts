/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";

import { blocksFromMarkdown } from "../from-markdown";
import { numberRefs } from "../markdown";
import { GENE_PILOTS, MARKER_PILOTS } from ".";
import type { Pilot } from "./types";

// every drafted review in this folder, wired into index.ts or not yet
const FILES = import.meta.glob<Record<string, unknown>>("./*.ts", { eager: true });
const isPilot = (v: unknown): v is Pilot =>
  typeof v === "object" && v !== null && "markdown" in v && "sources" in v && "slug" in v;
const ALL: Pilot[] = Object.values(FILES).flatMap((m) => Object.values(m).filter(isPilot));

/**
 * Phrasing the owner reads as machine-written (2026-12-10: "avoid AI wording like what it's
 * negative in"). Pages read like a pathology reference: plain declarative sentences.
 */
const BANNED = [
  /where it is (negative|positive)/i,
  /\bbuilt-in\b/i,
  /\bsettles?\b/i,
  /pathologists (meet|reach for|order)/i,
  /answers two questions/i,
  /\b(crucial|notably|importantly|in summary|delve|landscape|it is worth|worth noting)\b/i,
  /\bplays? a (key|central|pivotal) role\b/i,
  /\bnot (just|only) .{1,40}but\b/i,
];

it("finds every drafted review", () => {
  const wired = [...Object.values(MARKER_PILOTS), ...Object.values(GENE_PILOTS)];
  expect(ALL.length).toBeGreaterThanOrEqual(wired.length);
  // a file dropped into the folder must also be wired into index.ts
  for (const p of ALL) expect(wired).toContain(p);
});

describe("drafted reviews", () => {
  for (const p of ALL) {
    describe(p.slug, () => {
      const blocks = blocksFromMarkdown(p.markdown);

      it("opens with an overview and has the counted table", () => {
        expect(blocks[0].heading).toBe("Overview");
        expect(blocks.some((b) => /^\[\[x-(reported-in|markers)\]\]/.test(b.body))).toBe(true);
      });

      it("cites only sources it lists, and lists only sources it cites", () => {
        const { order } = numberRefs(blocks);
        expect(order.filter((k) => !p.sources[k])).toEqual([]);
        expect(Object.keys(p.sources).filter((k) => !order.includes(k))).toEqual([]);
      });

      it("keys each article by its own PMID", () => {
        for (const [k, s] of Object.entries(p.sources)) if (s.pmid) expect(k).toBe(s.pmid);
      });

      it("reads like a reference text, not a chatbot", () => {
        for (const re of BANNED) expect(p.markdown).not.toMatch(re);
      });

      it("has no dashes in its prose", () => {
        // house style: no em or en dashes in text written for the site
        expect(p.markdown).not.toMatch(/[—–]/);
      });
    });
  }
});
