import { describe, expect, it } from "vitest";

import { parseReadingPrefs } from "./reading-prefs";

describe("parseReadingPrefs", () => {
  it("reads a saved size and typeface", () => {
    expect(parseReadingPrefs("l.sans")).toEqual({ size: "l", face: "sans" });
    expect(parseReadingPrefs("xl.serif")).toEqual({ size: "xl", face: "serif" });
  });
  it("falls back to the defaults for anything else", () => {
    expect(parseReadingPrefs(null)).toEqual({ size: "m", face: "serif" });
    expect(parseReadingPrefs("huge.comic")).toEqual({ size: "m", face: "serif" });
  });
});
