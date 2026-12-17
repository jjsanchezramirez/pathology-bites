import { describe, expect, it } from "vitest";
import { flowDataUrl } from "./data-url";

describe("flowDataUrl", () => {
  it("reads case files through the admin route", () => {
    expect(flowDataUrl("/data/flow-sim/lbcl/tube1/events.u16")).toBe("/api/admin/flow/lbcl/tube1/events.u16");
  });
});
