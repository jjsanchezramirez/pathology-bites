// Copied from the FCS viewer repo (pathology-bites-fcs-viewer/lib/fcs/types.ts). Runs in the browser only.
// Core FCS domain types. Kept dependency-free so they can be shared between
// the main thread, the Web Worker, and Node test harnesses.

/** One acquisition parameter (a "channel"), 0-indexed by position in the event vector. */
export interface FcsParameter {
  /** 0-based position of this parameter within each event's value vector. */
  index: number;
  /** $PnN — the detector / fluorochrome channel, e.g. "BV711-A", "FSC-A", "Time". */
  name: string;
  /** $PnS — the marker / stain, e.g. "CD25". Often empty for scatter/Time. */
  stain: string;
  /** $PnR — instrument range (ADC full scale) for this parameter. */
  range: number;
  /** $PnB — number of bits used to store each value of this parameter. */
  bits: number;
  /** $PnE — log amplification: [decades, offset]. [0,0] means linear (modern digital). */
  amp: [number, number];
  /** $PnG — linear gain applied on acquisition (1 if absent). */
  gain: number;
  /** $PnV — detector voltage, if recorded. */
  voltage: number | null;
  /** Effective maximum of the (decoded) linear value, used for display ranges. */
  displayMax: number;
  /** PnDISPLAY hint (LIN/LOG) if the vendor recorded one. */
  displayHint: "LIN" | "LOG" | "";
}

export type FcsDataType = "I" | "F" | "D" | "A";

/** A fully parsed FCS dataset (one $NEXTDATA segment). */
export interface FcsFile {
  /** e.g. "FCS3.1". */
  version: string;
  /** Raw TEXT keywords, keys upper-cased. Delimiter-unescaped values. */
  text: Record<string, string>;
  params: FcsParameter[];
  /** $PAR — number of parameters. */
  par: number;
  /** $TOT — number of events. */
  tot: number;
  /**
   * Event matrix as Float32, laid out event-major: value(event i, param p) = data[i*par + p].
   * Integer/log-amp/gain decoding has already been applied, so these are true linear intensities.
   */
  data: Float32Array;
  datatype: FcsDataType;
  bigEndian: boolean;
  /** $TIMESTEP — seconds per unit of the Time parameter (0 if unknown). */
  timestep: number;
  /** $CYT — cytometer model. */
  cyt: string;
  /** Index of this dataset within the file (0 for the first / usually only one). */
  datasetIndex: number;
  /** Total number of datasets discovered in the file via $NEXTDATA chaining. */
  datasetCount: number;
  /** Non-fatal issues encountered while parsing (surfaced to the user, never silent). */
  warnings: string[];
}
