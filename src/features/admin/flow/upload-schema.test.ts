import { describe, expect, it } from "vitest";
import { checkPlanes, kindOf, uploadTubeSchema } from "./upload-schema";

const ok = {
  events: 100,
  channels: [
    { id: "SSC-A", scatter: true, ticks: [{ u: 0.5, label: "100K", major: true }] },
    { id: "CD45", scatter: false, ticks: [{ u: 0.2, label: "10³", major: true }] },
  ],
  data: Buffer.alloc(400).toString("base64"),
};
const refused = (over: object) => uploadTubeSchema.safeParse({ ...ok, ...over }).success === false;

describe("what an uploaded tube may hold", () => {
  it("accepts numbers and listed channel names", () => {
    expect(uploadTubeSchema.safeParse(ok).success).toBe(true);
    expect(
      ["CD45", "CD13+33", "CD16+CD57", "HLA-DR", "Kappa", "FSC-H", "Time"].map(kindOf)
    ).not.toContain(null);
  });

  it("refuses any other text", () => {
    expect(
      ["Smith", "John Smith", "S26-12345", "CD45 Smith", "MRN1234567", ""].map(kindOf)
    ).toEqual(Array(6).fill(null));
    expect(refused({ channels: [ok.channels[0], { ...ok.channels[1], id: "Smith" }] })).toBe(true);
    const label = (l: string) => [
      ok.channels[0],
      { ...ok.channels[1], ticks: [{ u: 0, label: l, major: true }] },
    ];
    for (const l of ["John", "12/12/2026", "S26-1", "10³ Smith"])
      expect(refused({ channels: label(l) })).toBe(true);
    expect(refused({ file: "patient.fcs" })).toBe(true);
    expect(refused({ channels: [{ ...ok.channels[0], note: "x" }, ok.channels[1]] })).toBe(true);
  });

  it("refuses more than 30,000 events, a marker marked as scatter, and a name used twice", () => {
    expect(refused({ events: 30001 })).toBe(true);
    expect(refused({ channels: [ok.channels[0], { ...ok.channels[1], scatter: true }] })).toBe(
      true
    );
    expect(refused({ channels: [ok.channels[1], ok.channels[1]] })).toBe(true);
  });

  it("checks the values themselves", () => {
    const bytes = new Uint8Array(400);
    expect(checkPlanes(bytes, 100, 2)).toBeNull();
    expect(checkPlanes(bytes, 101, 2)).not.toBeNull();
    bytes[5] = 16; // a high byte: value over 4095
    expect(checkPlanes(bytes, 100, 2)).not.toBeNull();
  });
});
