import { describe, expect, it } from "vitest";
import { nextLabel, nextLook } from "./dot-cycle";

describe("nextLook", () => {
  it("goes hidden, shown, highlighted, hidden", () => {
    let look = { shown: false, bright: false };
    const seen = [];
    for (let i = 0; i < 3; i++) seen.push((look = nextLook(look, false)));
    expect(seen).toEqual([
      { shown: true, bright: false },
      { shown: true, bright: true },
      { shown: false, bright: false },
    ]);
  });

  it("skips the highlight for a population already drawn big", () => {
    const shown = nextLook({ shown: false, bright: false }, true);
    expect(shown).toEqual({ shown: true, bright: false });
    expect(nextLook(shown, true)).toEqual({ shown: false, bright: false });
  });

  it("shows plainly a population that was highlighted before it was hidden", () => {
    expect(nextLook({ shown: false, bright: true }, false)).toEqual({ shown: true, bright: false });
  });

  it("names the next step", () => {
    expect(nextLabel({ shown: false, bright: false }, false)).toBe("Show");
    expect(nextLabel({ shown: true, bright: false }, false)).toBe("Highlight");
    expect(nextLabel({ shown: true, bright: true }, false)).toBe("Hide");
    expect(nextLabel({ shown: true, bright: false }, true)).toBe("Hide");
  });
});
