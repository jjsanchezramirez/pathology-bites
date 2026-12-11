import { describe, expect, it } from "vitest";

import { anchor, numberRefs, parseBody, parseCell, parseFactsSpec, parseInline, parseTable, reviewedLine } from "./markdown";

describe("review markdown", () => {
  it("parses bold, italic and links, nested", () => {
    expect(parseInline("a **b** *c* [d *e*](/e/x)")).toEqual([
      { t: "text", v: "a " },
      { t: "b", c: [{ t: "text", v: "b" }] },
      { t: "text", v: " " },
      { t: "i", c: [{ t: "text", v: "c" }] },
      { t: "text", v: " " },
      { t: "a", href: "/e/x", c: [{ t: "text", v: "d " }, { t: "i", c: [{ t: "text", v: "e" }] }] },
    ]);
  });

  it("numbers sources by first citation and merges adjacent markers", () => {
    const blocks = [
      { body: "A.{WHO}{123456}", refs: [{ at: 2, text: "{WHO}", source_id: "w" }, { at: 7, text: "{123456}", source_id: "p" }] },
      { body: "B.{123456} C.{WHO}", refs: [{ at: 2, text: "{123456}", source_id: "p" }, { at: 13, text: "{WHO}", source_id: "w" }] },
    ].map((b, i) => ({ ...b, position: i, kind: "paragraph" as const, topic: null, heading: "H" }));
    const { num, order } = numberRefs(blocks);
    expect(order).toEqual(["w", "p"]);
    expect(parseBody(blocks[0], num)).toEqual([{ t: "text", v: "A." }, { t: "cite", n: [1, 2] }]);
    expect(parseBody(blocks[1], num)).toEqual([
      { t: "text", v: "B." },
      { t: "cite", n: [2] },
      { t: "text", v: " C." },
      { t: "cite", n: [1] },
    ]);
  });

  it("leaves text alone where a stored position no longer matches", () => {
    const b = { body: "plain {X}", refs: [{ at: 0, text: "{X}", source_id: "x" }] };
    expect(parseBody(b, new Map([["x", 1]]))).toEqual([{ t: "text", v: "plain {X}" }]);
  });

  it("reads pipe tables and group rows", () => {
    const t = parseTable("| A | B |\n|---|---|\n| **Group** | |\n| [x](/e/x) | y |");
    expect(t.head).toEqual(["A", "B"]);
    expect(t.rows).toEqual([
      { group: "Group", cells: [], at: [] },
      { group: null, cells: ["[x](/e/x)", "y"], at: [38, 50] },
    ]);
  });

  it("numbers the citations inside a table cell", () => {
    const body = "| Gene | All |\n|---|---|\n| MYC | 11%{111} |";
    const t = parseTable(body);
    const [cell, at] = [t.rows[0].cells[1], t.rows[0].at[1]];
    expect(body.slice(at, at + cell.length)).toBe("11%{111}");
    const refs = [{ at: body.indexOf("{111}"), text: "{111}", source_id: "s1" }];
    expect(parseCell({ refs }, cell, at, new Map([["s1", 4]]))).toEqual([
      { t: "text", v: "11%" },
      { t: "cite", n: [4] },
    ]);
  });

  it("reads a facts spec with labels, columns and the rest marker", () => {
    const s = parseFactsSpec(
      "[[facts carries]]\nRearrangements (FISH): BCL2 rearrangement @EZB, MYC rearrangement\nSee [this](#a): IRF4=MUM1/IRF4\nOther: *"
    );
    expect(s?.kind).toBe("carries");
    expect(s?.groups[0]).toEqual({
      label: "Rearrangements (FISH)",
      rest: false,
      items: [
        { name: "BCL2 rearrangement", label: "BCL2 rearrangement", col: "EZB" },
        { name: "MYC rearrangement", label: "MYC rearrangement", col: null },
      ],
    });
    expect(s?.groups[1].items[0]).toEqual({ name: "IRF4", label: "MUM1/IRF4", col: null });
    expect(s?.groups[2]).toEqual({ label: "Other", rest: true, items: [] });
    expect(parseFactsSpec("[[slides]]")).toBeNull();
  });

  it("makes heading anchors and the byline", () => {
    expect(anchor("Staging and prognosis")).toBe("staging-and-prognosis");
    expect(anchor("Gross and histology › Virtual slides")).toBe("gross-and-histology-virtual-slides");
    expect(reviewedLine({ source: { id: "", title: "", authors: ["A B"], year: 2026 }, reviewed: "2026-12-08" })).toBe(
      "A B, Dec 2026"
    );
  });
});
