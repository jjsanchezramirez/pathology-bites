import { describe, expect, it } from "vitest";
import { Logicle } from "@/features/public/flow-sim/logicle";
import { checkPlanes, uploadTubeSchema } from "../upload-schema";
import { channelChoices, JITTER, makeTube, markerName } from "./make-tube";
import type { FcsFile, FcsParameter } from "./types";

/** A seeded random source, so a failure can be repeated. */
const seeded =
  (s = 1) =>
  () =>
    ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

const param = (index: number, name: string, stain = ""): FcsParameter => ({
  index,
  name,
  stain,
  range: 262144,
  bits: 32,
  amp: [0, 0],
  gain: 1,
  voltage: null,
  displayMax: 262144,
  displayHint: "",
});

function file(events: number): FcsFile {
  const params = [
    param(0, "FSC-A"),
    param(1, "SSC-A"),
    param(2, "FITC-A", "CD45 clone 2D1"),
    param(3, "PE-A"),
    param(4, "APC-A", "TCR a/b"),
    param(5, "Time"),
  ];
  const rng = seeded(7);
  const data = new Float32Array(events * params.length);
  for (let e = 0; e < events; e++) {
    const row = [
      rng() * 200000,
      rng() * 150000,
      10 ** (2 + 3 * rng()),
      rng() * 1000,
      rng() * 5000,
      5000 + e * 3,
    ];
    data.set(row, e * params.length);
  }
  return {
    version: "FCS3.1",
    // What a real header carries; none of it may reach the upload.
    text: { $SRC: "SMITH, JOHN", $DATE: "12-DEC-2026", $FIL: "S26-12345 tube1.fcs", $OP: "Dr Who" },
    params,
    par: params.length,
    tot: events,
    data,
    datatype: "F",
    bigEndian: false,
    timestep: 0.01,
    cyt: "FACSCanto",
    datasetIndex: 0,
    datasetCount: 1,
    warnings: [],
  };
}

describe("making an upload from an FCS file", () => {
  const f = file(50000);
  const choices = channelChoices(f);
  const tube = makeTube(f, choices, seeded());
  const bytes = new Uint8Array(Buffer.from(tube.data, "base64"));

  it("names channels from the fixed list and leaves out unstained ones", () => {
    expect(choices.map((c) => c.id)).toEqual(["FSC-A", "SSC-A", "CD45", null, "TCR-αβ", "Time"]);
    expect(tube.channels.map((c) => c.id)).toEqual(["FSC-A", "SSC-A", "CD45", "TCR-αβ", "Time"]);
  });

  it("keeps at most 30,000 events and passes the server's checks", () => {
    expect(tube.events).toBe(30000);
    expect(uploadTubeSchema.safeParse(tube).success).toBe(true);
    expect(checkPlanes(bytes, tube.events, tube.channels.length)).toBeNull();
  });

  it("carries nothing from the header", () => {
    const json = JSON.stringify({ ...tube, data: "" });
    for (const v of Object.values(f.text)) expect(json).not.toContain(v);
    expect(json).not.toMatch(/SMITH|S26|FACSCanto|2026/);
  });

  it("moves every event a little, and only a little", () => {
    // Every event has the same CD45; what comes out is spread around it by the jitter alone.
    const same = file(1000);
    for (let e = 0; e < same.tot; e++) same.data[e * same.par + 2] = 1000;
    const t = makeTube(same, channelChoices(same), seeded(3));
    const b = new Uint8Array(Buffer.from(t.data, "base64"));
    const n = t.events;
    const truth = new Logicle(262144, 1, 4.5, 0).fastForward()(1000);
    const off = Array.from(
      { length: n },
      (_, e) => ((b[2 * n * 2 + e] << 8) | b[2 * n * 2 + n + e]) / 4095 - truth
    );
    const sd = Math.sqrt(off.reduce((a, d) => a + d * d, 0) / n);
    expect(n).toBe(1000);
    expect(off.filter((d) => Math.abs(d) > 0.5 / 4095).length).toBeGreaterThan(800);
    expect(sd).toBeGreaterThan(0.7 * JITTER);
    expect(sd).toBeLessThan(1.3 * JITTER);
    expect(Math.max(...off.map(Math.abs))).toBeLessThan(6 * JITTER);
  });

  it("does not keep the acquisition order, and starts time at zero", () => {
    const n = tube.events;
    const time = Array.from({ length: 50 }, (_, e) => bytes[4 * n * 2 + e]);
    expect(time).not.toEqual([...time].sort((a, b) => a - b));
    const ticks = tube.channels[4].ticks;
    expect(ticks[0]).toMatchObject({ u: 0, label: "0s" });
  });
});

describe("marker names", () => {
  it.each([
    ["CD45 clone 2D1", "FITC-A", "CD45"],
    ["cd11b", "PE-A", "CD11b"],
    ["CD13+33", "PE-A", "CD13+33"],
    ["Kappa", "FITC-A", "Kappa"],
    ["TCR g/d", "PE-A", "TCR-γδ"],
    ["7AAD", "PerCP-A", "7-AAD"],
    ["MIG", "PE-A", null],
    ["Smith", "PE-A", null],
  ])("%s on %s -> %s", (stain, detector, id) => expect(markerName(stain, detector)).toBe(id));
});
