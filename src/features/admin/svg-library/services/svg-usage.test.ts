import { describe, expect, it } from "vitest";
import { usageOf } from "./svg-usage";

const svg = (name: string) => ({ name, storage_path: `svg/2026-${name}.svg` });
const url = (name: string) => `https://img.example/svg/2026-${name}.svg`;

describe("usageOf", () => {
  it("finds an SVG by its URL anywhere in a lesson, with or without its id", () => {
    const places = [
      { title: "A", content: { slides: [{ elements: [{ kind: "svg", svgUrl: url("onion") }] }] } },
      { title: "B", content: { markdown: `![](${url("onion")})` } },
      { title: "C", content: null },
    ];
    expect(usageOf([svg("onion"), svg("analyzer")], places)).toEqual([
      { name: "onion", usedIn: ["A", "B"] },
      { name: "analyzer", usedIn: [] },
    ]);
  });
});
