import { describe, expect, it } from "vitest";

import { blocksFromMarkdown } from "./from-markdown";
import { numberRefs, parseBody } from "./markdown";

const MD = `## Overview
CD20 marks B cells.{12345} It is lost in plasma cells.{WHO-BL}{12345}

## Uses
### Lineage
- Confirms B-cell lineage.{678}
- Second item.

| Marker | Result |
|---|---|
| **Group** | |
| CD20 | positive{678} |

[[x-reported-in]]

Caption: Table 1. A caption.`;

describe("blocksFromMarkdown", () => {
  const blocks = blocksFromMarkdown(MD);

  it("keeps headings, kinds and order", () => {
    expect(blocks.map((b) => [b.kind, b.heading])).toEqual([
      ["paragraph", "Overview"],
      ["list_item", "Uses › Lineage"],
      ["list_item", "Uses › Lineage"],
      ["table", "Uses › Lineage"],
      ["table", "Uses › Lineage"],
      ["figure_caption", "Uses › Lineage"],
    ]);
    expect(blocks.map((b) => b.position)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("places citation markers where the renderer looks for them", () => {
    const { num, order } = numberRefs(blocks);
    expect(order).toEqual(["12345", "WHO-BL", "678"]);
    const nodes = parseBody(blocks[0], num);
    expect(nodes).toEqual([
      { t: "text", v: "CD20 marks B cells." },
      { t: "cite", n: [1] },
      { t: "text", v: " It is lost in plasma cells." },
      { t: "cite", n: [1, 2] },
    ]);
  });

  it("refuses text before the first section", () => {
    expect(() => blocksFromMarkdown("stray")).toThrow();
  });
});
