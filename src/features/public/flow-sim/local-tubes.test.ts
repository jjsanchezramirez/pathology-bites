import { describe, expect, it } from "vitest";
import { loadEvents } from "./gate-math";
import { holdLocal, isLocal, releaseLocal } from "./local-tubes";
import type { EventData } from "./types";

const d: EventData = { n: 1, channels: [{ id: "CD3", scatter: false, ticks: [] }], a: new Uint16Array([5]) };

describe("local tubes", () => {
  it("are loaded from the page, without a request", async () => {
    const url = holdLocal("c/tube1", d);
    expect(isLocal(url)).toBe(true);
    expect(await loadEvents(url)).toBe(d);
  });

  it("are gone once released", async () => {
    const url = holdLocal("c/tube1", d);
    releaseLocal();
    await expect(loadEvents(url)).rejects.toThrow();
  });
});
