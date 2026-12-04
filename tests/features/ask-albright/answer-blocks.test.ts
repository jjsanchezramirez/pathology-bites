import { describe, it, expect } from "vitest";
import {
  capRows,
  citedNumbers,
  hasLongLines,
  inlineLinks,
  mergeLeadIns,
  parseAnswerBlocks,
  renumberCitations,
} from "@/features/user/ask-albright/lib/answer-blocks";

describe("parseAnswerBlocks", () => {
  it("parses a Markdown table and keeps the text around it in order", () => {
    // Shape of the real NLPHL answer that rendered as raw pipes.
    const text = [
      "| Marker | NLPHL | CHL |",
      "| --- | --- | --- |",
      "| **MEF2B** | Expressed in LP cells [1], [3] | Not expressed [1] |",
      "| **J chain** | Expressed [1] | Not expressed [1] |",
      "The sources do not cover NLPHL vs THRLBCL.",
    ].join("\n");
    expect(parseAnswerBlocks(text)).toEqual([
      {
        kind: "table",
        header: ["Marker", "NLPHL", "CHL"],
        rows: [
          ["**MEF2B**", "Expressed in LP cells [1], [3]", "Not expressed [1]"],
          ["**J chain**", "Expressed [1]", "Not expressed [1]"],
        ],
      },
      { kind: "p", text: "The sources do not cover NLPHL vs THRLBCL." },
    ]);
  });

  it("pads short rows to the header width", () => {
    const blocks = parseAnswerBlocks("| A | B | C |\n|---|---|---|\n| 1 | 2 |");
    expect(blocks[0]).toEqual({ kind: "table", header: ["A", "B", "C"], rows: [["1", "2", ""]] });
  });

  it("keeps a lone pipe line (no header + row) as text", () => {
    expect(parseAnswerBlocks("| just one line |")).toEqual([
      { kind: "p", text: "| just one line |" },
    ]);
  });

  it("splits run-together bullets and keeps paragraphs before and after in order", () => {
    expect(parseAnswerBlocks("Intro. - First [1]. - Second [2].\nAfter.")).toEqual([
      { kind: "p", text: "Intro." },
      { kind: "list", title: null, items: ["First [1].", "Second [2]."], inline: false },
      { kind: "p", text: "After." },
    ]);
  });

  it("leaves a dash inside a sentence alone", () => {
    expect(parseAnswerBlocks("CK7 - patchy in oncocytoma [1].")).toEqual([
      { kind: "p", text: "CK7 - patchy in oncocytoma [1]." },
    ]);
  });

  it("treats unbolded '- Essential:' / '- Desirable:' as group titles (criteria format)", () => {
    const text = [
      "- Essential:",
      " - Primary nodal or mediastinal presentation [2]",
      "- Desirable:",
      " - EBV positivity (~40% of cases) [2]",
    ].join("\n");
    const blocks = parseAnswerBlocks(text);
    expect(blocks.map((b) => (b.kind === "list" ? b.title : b.kind))).toEqual([
      "Essential",
      "Desirable",
    ]);
    // A criterion split across bullets with one lead-in is put back together.
    expect(
      mergeLeadIns([
        "Primary nodal presentation [2]",
        "Immunophenotype of HRS cells: CD30+ [2]",
        "Immunophenotype of HRS cells: PAX5+ (weak to moderate) [2]",
        "Immunophenotype of HRS cells: CD20−/weak [2, 3].",
        "Histology: subtyping (if possible) [2]",
      ])
    ).toEqual([
      "Primary nodal presentation [2]",
      "Immunophenotype of HRS cells: CD30+, PAX5+ (weak to moderate), CD20−/weak [2, 3]",
      "Histology: subtyping (if possible) [2]",
    ]);
    // Short criteria still read one per line.
    const short = parseAnswerBlocks("**Desirable:**\n- CD15+ [1]\n- CD45− [1]\n- EBV+ [1]");
    expect(short[0]).toMatchObject({ kind: "list", title: "Desirable", inline: false });
    // Any other unbolded bulleted "X:" stays an item.
    const other = parseAnswerBlocks("- Note:\n- CD30 [1]");
    expect(other.every((b) => b.kind !== "list" || b.title === null)).toBe(true);
  });

  it("turns labels into group titles and keeps indented bullets in their group (CCRCC shape)", () => {
    const text = [
      "- **Positive stains for CCRCC:**",
      "  - PAX8 [1, 3]",
      "  - CAIX (diffuse, membranous in 75 - 100% of cases) [1, 3]",
      "  - CD10 [1, 3]",
      "  - PAX2 [3]",
      "  - Vimentin [1, 3]",
      "- **Negative stains for CCRCC:**",
      "  - CK7 [1, 2]",
      "  - CK20 [3]",
      "  - Inhibin [3]",
    ].join("\n");
    expect(parseAnswerBlocks(text)).toEqual([
      {
        kind: "list",
        title: "Positive stains for CCRCC",
        items: [
          "PAX8 [1, 3]",
          "CAIX (diffuse, membranous in 75 - 100% of cases) [1, 3]",
          "CD10 [1, 3]",
          "PAX2 [3]",
          "Vimentin [1, 3]",
        ],
        inline: true,
      },
      {
        kind: "list",
        title: "Negative stains for CCRCC",
        items: ["CK7 [1, 2]", "CK20 [3]", "Inhibin [3]"],
        inline: true,
      },
    ]);
  });

  it("accepts plain and ### headings", () => {
    const blocks = parseAnswerBlocks("**Positive:**\n- A\n- B\n- C\n### Genetics\n- VHL loss [1]");
    expect(blocks.map((b) => (b.kind === "list" ? b.title : null))).toEqual([
      "Positive",
      "Genetics",
    ]);
  });

  it("keeps long items as bullets, short panels inline", () => {
    const long = "A".repeat(60);
    expect(parseAnswerBlocks(`- ${long}\n- ${long}\n- ${long}`)[0]).toMatchObject({
      inline: false,
    });
    expect(parseAnswerBlocks("- A\n- B")[0]).toMatchObject({ inline: false }); // fewer than 3
  });

  it("keeps a label with nothing under it as bold text", () => {
    expect(parseAnswerBlocks("**Genetic findings:**")).toEqual([
      { kind: "p", text: "**Genetic findings**" },
    ]);
  });

  it("drops groups whose only bullet is a placeholder like 'None'", () => {
    const text =
      "**Positive — normal tissue:**\n- None\n**Positive — tumors:**\n- Ewing sarcoma [1]\n- Synovial sarcoma [1]";
    expect(parseAnswerBlocks(text)).toEqual([
      {
        kind: "list",
        title: "Positive — tumors",
        items: ["Ewing sarcoma [1]", "Synovial sarcoma [1]"],
        inline: false,
      },
    ]);
  });
});

describe("parseAnswerBlocks while streaming", () => {
  const head = "| Marker | CHL | NLPHL |\n|---|---|---|\n";

  it("shows a table from its header on, pending, without the row being written", () => {
    const blocks = parseAnswerBlocks(`Intro.\n${head}| CD30 | Posi`, { streaming: true });
    expect(blocks).toEqual([
      { kind: "p", text: "Intro." },
      { kind: "table", header: ["Marker", "CHL", "NLPHL"], rows: [], pending: true },
    ]);
  });

  it("adds rows as they complete and stops pending once text follows the table", () => {
    const mid = parseAnswerBlocks(`${head}| CD30 | + | - |\n| CD20 |`, { streaming: true });
    expect(mid).toEqual([
      {
        kind: "table",
        header: ["Marker", "CHL", "NLPHL"],
        rows: [["CD30", "+", "-"]],
        pending: true,
      },
    ]);
    const after = parseAnswerBlocks(`${head}| CD30 | + | - |\nCHL is CD30+ [1].`, {
      streaming: true,
    });
    expect(after[0]).toMatchObject({ kind: "table" });
    expect(after[0]).not.toHaveProperty("pending");
  });

  it("never shows raw pipes for a half-written header or separator", () => {
    for (const partial of ["| Mar", "| Marker | CHL |\n|--", "| Marker | CHL |\n|---|---|\n| C"]) {
      const text = parseAnswerBlocks(partial, { streaming: true })
        .filter((b) => b.kind === "p")
        .map((b) => (b as { text: string }).text)
        .join(" ");
      expect(text).not.toContain("|");
    }
  });

  it("leaves finished answers unchanged (a lone header line is still plain text)", () => {
    expect(parseAnswerBlocks("| Marker | CHL |")).toEqual([
      { kind: "p", text: "| Marker | CHL |" },
    ]);
  });
});

describe("inlineLinks", () => {
  it("links in-site Markdown links and the About page", () => {
    expect(inlineLinks("Open [My Quizzes](/dashboard/quizzes) or see our About page.")).toEqual([
      { text: "Open " },
      { text: "My Quizzes", href: "/dashboard/quizzes" },
      { text: " or see our " },
      { text: "About page", href: "/about" },
      { text: "." },
    ]);
  });

  it("never links off-site or protocol-relative URLs", () => {
    for (const t of [
      "[x](https://evil.example)",
      "[x](//evil.example)",
      "[x](javascript:alert(1))",
    ]) {
      expect(inlineLinks(t).every((p) => !p.href)).toBe(true);
    }
  });

  it("leaves plain text and citation markers alone", () => {
    expect(inlineLinks("CD30 is positive [1].")).toEqual([{ text: "CD30 is positive [1]." }]);
  });
});

describe("comparison tables", () => {
  it("drops rows where no item has a value, keeps rows with one", () => {
    const text = [
      "| Feature | CHL | NLPHL | PMBL |",
      "| --- | --- | --- | --- |",
      "| CD30 | Positive [1] | 27% [4] | 90-100% [3] |",
      "| CD23 | not stated | not stated | Positive [3] |",
      "| CD274 | not stated | Not stated | not stated [2] |",
      "| CD8 | — | N/A | not stated. |",
    ].join("\n");
    const [t] = parseAnswerBlocks(text);
    expect(t).toMatchObject({ kind: "table" });
    expect((t as { rows: string[][] }).rows.map((r) => r[0])).toEqual(["CD30", "CD23"]);
  });

  it("drops a table whose every row was empty, without leaving raw pipes", () => {
    const text =
      "Intro.\n| Feature | A | B |\n| --- | --- | --- |\n| X | not stated | not stated |";
    expect(parseAnswerBlocks(text)).toEqual([{ kind: "p", text: "Intro." }]);
  });
});

describe("two-digit citations", () => {
  it("keeps [10] out of the plain text of a list item", () => {
    const [b] = parseAnswerBlocks(
      "**Cut-offs:**\n- CPS ≥ 5 [10]\n- TPS ≥ 50% [1]\n- CPS ≥ 10 [6, 7]"
    );
    expect(b).toMatchObject({ kind: "list", inline: true });
  });
});

describe("hasLongLines", () => {
  it("widens for a long bullet or a long answer, not for short ones", () => {
    const long = parseAnswerBlocks(
      "**Essential:**\n- HRS cells and variants in a reactive microenvironment composed of varying proportions of small lymphocytes [1]"
    );
    expect(hasLongLines(long)).toBe(true);
    expect(hasLongLines(parseAnswerBlocks("- CD30 [1]\n- CD15 [1]\n- PAX5 weak [1]"))).toBe(false);
    expect(hasLongLines(parseAnswerBlocks("CHL is CD30 positive [1]."))).toBe(false);
    expect(hasLongLines(parseAnswerBlocks("word ".repeat(100)))).toBe(true);
  });
});

describe("capRows", () => {
  const row = (name: string, a: string, b: string) => [name, a, b];
  const full = Array.from({ length: 10 }, (_, i) => row(`F${i}`, "yes [1]", "no [2]"));
  const half = Array.from({ length: 10 }, (_, i) => row(`H${i}`, "yes [1]", "not stated"));

  it("keeps the first eight well-filled rows, in their own order", () => {
    const rows = [half[0], full[0], half[1], ...full.slice(1)];
    expect(capRows(rows).map((r) => r[0])).toEqual(full.slice(0, 8).map((r) => r[0]));
  });

  it("fills spare places with half-empty rows once the table is complete", () => {
    const rows = [half[0], full[0], half[1], full[1]];
    expect(capRows(rows).map((r) => r[0])).toEqual(["H0", "F0", "H1", "F1"]);
    // While it streams, half-empty rows wait: rows are only ever added.
    expect(capRows(rows, { streaming: true }).map((r) => r[0])).toEqual(["F0", "F1"]);
  });

  it("caps the 25-row chromophobe-vs-oncocytoma shape at eight", () => {
    const rows = [...half.slice(0, 5), full[0], full[1], ...half.slice(5), ...full.slice(2, 10)];
    const kept = capRows(rows);
    expect(kept).toHaveLength(8);
    expect(kept.every((r) => r[0].startsWith("F"))).toBe(true);
  });

  it("caps a rendered table and lets streaming show only full rows", () => {
    const table = [
      "| Feature | A | B |",
      "| --- | --- | --- |",
      ...[...half.slice(0, 3), ...full].map((r) => `| ${r.join(" | ")} |`),
      "",
    ].join("\n");
    const t = parseAnswerBlocks(table)[0];
    expect(t.kind === "table" && t.rows.length).toBe(8);
    const streamed = parseAnswerBlocks(table, { streaming: true })[0];
    expect(streamed.kind === "table" && streamed.rows.map((r) => r[0])).toEqual(
      full.slice(0, 8).map((r) => r[0])
    );
  });
});

describe("citedNumbers", () => {
  it("reads single, comma and run-together citations", () => {
    expect([...citedNumbers("A [1]. B [2, 4][5]. C [12]")].sort((a, b) => a - b)).toEqual([
      1, 2, 4, 5, 12,
    ]);
    expect(citedNumbers("No sources cover this.").size).toBe(0);
  });
});

describe("renumberCitations", () => {
  const cite = (n: number) => ({ n, title: `page ${n}`, href: `https://x/${n}` });

  it("lists only the cited sources, numbered 1..k, and rewrites the answer to match", () => {
    // The DFSP answer: five passages in the prompt, only the third cited.
    const out = renumberCitations(
      "CD34 is diffusely positive [3]. Fontana-Masson marks the Bednar variant [3].",
      [1, 2, 3, 4, 5].map(cite),
      []
    );
    expect(out.answer).toBe(
      "CD34 is diffusely positive [1]. Fontana-Masson marks the Bednar variant [1]."
    );
    expect(out.citations).toEqual([{ ...cite(3), n: 1 }]);
  });

  it("drops a number with no source, keeping the ones that resolve", () => {
    const out = renumberCitations(
      "SOX10 is negative [2], [7]. MDM2 is amplified [9].\n- CD34 [4]",
      [1, 2, 3, 4].map(cite),
      []
    );
    expect(out.answer).toBe("SOX10 is negative [1]. MDM2 is amplified.\n- CD34 [2]");
    expect(out.citations.map((c) => [c.n, c.title])).toEqual([
      [1, "page 2"],
      [2, "page 4"],
    ]);
  });

  it("every [n] left in the answer resolves to a listed source", () => {
    const out = renumberCitations(
      "| Marker | A | B |\n|---|---|---|\n| CD34 | + [5] | - [2][6] |\nSee [1, 5].",
      [1, 2, 3, 4, 5].map(cite),
      []
    );
    const listed = new Set(out.citations.map((c) => c.n));
    for (const n of citedNumbers(out.answer)) expect(listed.has(n)).toBe(true);
    expect([...listed]).toEqual([1, 2, 3]);
    expect(out.answer).toContain("| CD34 | + [3] | - [2] |");
  });

  it("keeps a shown table's source and renumbers the table", () => {
    const out = renumberCitations("CD30 is positive [4].", [1, 2, 3, 4].map(cite), [
      { n: 2, headers: ["x"] },
    ]);
    expect(out.citations.map((c) => c.title)).toEqual(["page 2", "page 4"]);
    expect(out.tables).toEqual([{ n: 1, headers: ["x"] }]);
    expect(out.answer).toBe("CD30 is positive [2].");
  });

  it("an answer that cites nothing keeps every source as numbered", () => {
    const out = renumberCitations("The sources do not cover this.", [1, 2].map(cite), []);
    expect(out.citations).toEqual([1, 2].map(cite));
    expect(out.answer).toBe("The sources do not cover this.");
  });
});
