import { z } from "zod";

/**
 * What an uploaded tube may contain, checked in the browser before it is sent and again on the
 * server before it is stored: event numbers and channel names from a fixed list, nothing else.
 */
export const MAX_EVENTS = 30000;
export const MIN_EVENTS = 100;
export const MAX_CHANNELS = 40;

const SCATTER = /^(FSC|SSC)-[AHW]$/;
/** CD markers, also combined ones such as CD13+33 or CD16+CD57. */
const CD = /^CD\d{1,3}[a-zA-Z]?(\+(CD)?\d{1,3}[a-zA-Z]?)*$/;
/** Every other name a channel may have. A name that is not here cannot be stored. */
export const OTHER_MARKERS = [
  "HLA-DR",
  "Kappa",
  "Lambda",
  "IgM",
  "IgD",
  "IgG",
  "IgA",
  "IgE",
  "TCR-αβ",
  "TCR-γδ",
  "TRBC1",
  "FMC7",
  "FLAER",
  "MPO",
  "TdT",
  "Ki-67",
  "FoxP3",
  "cyCD3",
  "cyCD22",
  "cyCD79a",
  "cyMPO",
  "7-AAD",
  "DAPI",
  "Syto16",
  "Viability",
];

export type ChannelKind = "scatter" | "time" | "marker";
export function kindOf(id: string): ChannelKind | null {
  if (SCATTER.test(id)) return "scatter";
  if (id === "Time") return "time";
  if (CD.test(id) || OTHER_MARKERS.includes(id)) return "marker";
  return null;
}

/** Axis labels: numbers, powers of ten, seconds. */
const TICK_LABEL = /^(|0|−?\d{1,3}(\.\d)?[KM]?|−?10[⁰¹²³⁴⁵⁶⁷⁸⁹]{1,2}|\d{1,4}(\.\d{1,2})?s)$/;
const tick = z
  .object({ u: z.number().min(0).max(1), label: z.string().regex(TICK_LABEL), major: z.boolean() })
  .strict();
const channel = z
  .object({ id: z.string().max(20), scatter: z.boolean(), ticks: z.array(tick).max(100) })
  .strict()
  .refine(
    (c) => kindOf(c.id) !== null && c.scatter === (kindOf(c.id) !== "marker"),
    "unknown channel"
  );

export const uploadTubeSchema = z
  .object({
    events: z.number().int().min(MIN_EVENTS).max(MAX_EVENTS),
    channels: z
      .array(channel)
      .min(2)
      .max(MAX_CHANNELS)
      .refine(
        (cs) => new Set(cs.map((c) => c.id)).size === cs.length,
        "a channel name is used twice"
      ),
    /** Base64 of the 12-bit values: per channel, all high bytes, then all low bytes. */
    data: z.string().max(Math.ceil((MAX_EVENTS * MAX_CHANNELS * 2 * 4) / 3) + 4),
  })
  .strict();
/** A tube's UMAP: base64 of two 12-bit positions per event. */
export const tubeMapSchema = z
  .object({ data: z.string().max(Math.ceil((MAX_EVENTS * 2 * 2 * 4) / 3) + 4) })
  .strict();
/** Written out, since this project's zod types leave every field optional. */
export interface UploadTube {
  events: number;
  channels: {
    id: string;
    scatter: boolean;
    ticks: { u: number; label: string; major: boolean }[];
  }[];
  data: string;
}

export const publishCaseSchema = z
  .object({
    tubes: z
      .array(z.string().regex(/^tube\d{1,2}$/))
      .min(1)
      .max(20),
  })
  .strict();

/** The stored values: as many as events x channels, each under 4096. null = fine. */
export function checkPlanes(bytes: Uint8Array, events: number, channels: number): string | null {
  if (bytes.length !== events * channels * 2) return "the data does not match the event count";
  for (let c = 0; c < channels; c++)
    for (let e = 0, high = c * events * 2; e < events; e++)
      if (bytes[high + e] > 15) return "a value is out of range";
  return null;
}
