import { describe, expect, it } from "vitest";

import { blocksFromMarkdown } from "../from-markdown";
import { numberRefs } from "../markdown";
import { GENE_PILOTS, MARKER_PILOTS } from ".";

const ALL = [...Object.values(MARKER_PILOTS), ...Object.values(GENE_PILOTS)];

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

      it("has no dashes in its prose", () => {
        // house style: no em or en dashes in text written for the site
        expect(p.markdown).not.toMatch(/[—–]/);
      });
    });
  }
});
