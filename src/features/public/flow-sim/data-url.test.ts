import { describe, expect, it } from "vitest";
import { flowDataUrl } from "./data-url";

describe("flowDataUrl", () => {
  it("reads the local folder in development", () => {
    expect(flowDataUrl("/data/flow-sim/lbcl/tube1/events.u16", false)).toBe("/data/flow-sim/lbcl/tube1/events.u16");
  });
  it("reads through the admin route in production", () => {
    expect(flowDataUrl("/data/flow-sim/lbcl/tube1/events.u16", true)).toBe("/api/admin/flow/lbcl/tube1/events.u16");
    expect(flowDataUrl("/data/flow-sim/index.json", true)).toBe("/api/admin/flow/index.json");
  });
});
