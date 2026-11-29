import { describe, expect, it } from "vitest";
import { mergeAliasRows, tableLabels } from "@/features/user/ask-albright/lib/table-merge";
import { streamingText } from "@/features/user/ask-albright/lib/answer-blocks";
import type { AliasGroup } from "@/features/user/ask-albright/lib/synonyms";

const KIT: AliasGroup = { name: "KIT", aliases: ["KIT", "CD117", "c-KIT"] };
const EMA: AliasGroup = { name: "EMA", aliases: ["EMA", "MUC1"] };

const table = (rows: string[]) =>
  ["| Marker | Chromophobe RCC | Oncocytoma |", "| --- | --- | --- |", ...rows].join("\n");

describe("mergeAliasRows", () => {
  it("merges rows that are one marker, keeping every cited call", () => {
    const out = mergeAliasRows(
      table([
        "| CK7 | + [1] | - [2] |",
        "| KIT | not stated | + [2] |",
        "| EMA | + [3] | not stated |",
        "| CD117 | + [1], [4] | + [5] |",
        "| MUC1 | + [3] | not stated |",
      ]),
      [KIT, EMA]
    );
    expect(out.split("\n").slice(2)).toEqual([
      "| CK7 | + [1] | - [2] |",
      "| KIT / CD117 | + [1], [4] | + [2], [5] |",
      "| EMA / MUC1 | + [3] | not stated |",
    ]);
  });

  it("merges a label repeated verbatim with no synonym data", () => {
    const out = mergeAliasRows(
      table(["| EMA | + [3] | not stated |", "| EMA | + [3] | - [1] |"]),
      []
    );
    expect(out.split("\n").slice(2)).toEqual(["| EMA | + [3] | - [1] |"]);
  });

  it("keeps a bare '-' as a negative call, not a gap", () => {
    const out = mergeAliasRows(table(["| KIT | - | not stated |", "| CD117 | + [1] | + [2] |"]), [
      KIT,
    ]);
    expect(out.split("\n")[2]).toBe("| KIT / CD117 | - / + [1] | + [2] |");
  });

  it("merges same-marker columns when markers are the columns", () => {
    const out = mergeAliasRows(
      [
        "| Tumour | CD117 | KIT | DOG1 |",
        "| --- | --- | --- | --- |",
        "| GIST | + [1] | not stated | + [2] |",
      ].join("\n"),
      [KIT]
    );
    expect(out.split("\n")).toEqual([
      "| Tumour | CD117 / KIT | DOG1 |",
      "| --- | --- | --- |",
      "| GIST | + [1] | + [2] |",
    ]);
  });

  it("leaves tables with nothing to merge, and prose, untouched", () => {
    const t = `Intro\n\n${table(["| CK7 | + [1] | - [2] |"])}\n\nOne sentence [1].`;
    expect(mergeAliasRows(t, [KIT])).toBe(t);
    expect(tableLabels(t)).toEqual(["Chromophobe RCC", "Oncocytoma", "CK7"]);
  });

  it("joins groups that share a name (EMA lists MUC1; MUC1 is its own marker)", () => {
    const MUC1: AliasGroup = { name: "MUC1", aliases: ["MUC1"] };
    const out = mergeAliasRows(
      table(["| MUC1 | + [3] | not stated |", "| EMA | + [4] | - [5] |"]),
      [MUC1, EMA]
    );
    expect(out.split("\n").slice(2)).toEqual(["| MUC1 / EMA | + [3], [4] | - [5] |"]);
  });
});

describe("streamingText", () => {
  it("never shows an unasked gap tail, finished or half-written", () => {
    expect(streamingText("Grade 2 [1]. The sources do not give the rest.")).toBe("Grade 2 [1].");
    expect(streamingText("Grade 2 [1]. The sources do not gi")).toBe("Grade 2 [1].");
    // A whole "not covered" answer has no citation and stays.
    expect(streamingText("The sources do not cover CD487.")).toBe(
      "The sources do not cover CD487."
    );
    // A gap followed by more cited text is part of the answer.
    expect(streamingText("The sources do not say X. Y is positive [2].")).toBe(
      "The sources do not say X. Y is positive [2]."
    );
  });

  it("merges a repeated row but leaves the half-written last line alone", () => {
    const raw = [
      "| Marker | CHL | NLPHL |",
      "| --- | --- | --- |",
      "| CD30 | Positive [1] | 27% [4] |",
      "| CD30 | Positive [1] [5] | 27% [4] |",
      "| CD15 | 75",
    ].join("\n");
    expect(streamingText(raw).split("\n").slice(2)).toEqual([
      "| CD30 | Positive [1], [5] | 27% [4] |",
      "| CD15 | 75",
    ]);
  });

  it("drops the follow-ups line and the diagram fence", () => {
    expect(streamingText("A [1].\nFollow-ups: x | y")).toBe("A [1].");
    expect(streamingText("A [1].\n```mermaid\nflowchart")).toBe("A [1].\n");
  });
});
