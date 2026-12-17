import { describe, expect, it } from "vitest";
import { unpackEvents } from "./packed-events";

describe("unpackEvents", () => {
  it("puts each channel's high and low bytes back into event order", () => {
    // Two events, two channels: (0, 4095) and (256, 1).
    const bytes = Uint8Array.from([0, 1, 0, 0, 15, 0, 255, 1]);
    expect([...unpackEvents(bytes, 2, 2)]).toEqual([0, 65535, 4097, 16]);
  });

  it("refuses data of the wrong size", () => {
    expect(() => unpackEvents(new Uint8Array(7), 2, 2)).toThrow();
  });
});
