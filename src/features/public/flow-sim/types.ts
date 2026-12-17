export type Pt = [number, number];

/** A polygon drawn on one plot, in baked plot space (0..1 on both axes). */
export interface Gate {
  x: string;
  y: string;
  poly: Pt[];
}

/** Population ids: everything in any of `add`, minus everything in any of `subtract`. */
export interface Combine {
  add: string[];
  subtract: string[];
}

/**
 * A population: an optional parent plus its own gates, each drawn on its own plot.
 * Membership = inside the parent AND inside every own gate (top level starts from all events).
 */
export interface PopDef {
  id: string;
  name: string;
  color: string;
  parent?: string;
  gates: Gate[];
  /** Boolean population, built from others instead of (or before) gates, e.g. lymphocytes - B cells + monocytes. */
  combine?: Combine;
  /** Teaching note shown when the population is selected (phenotype, why it matters). */
  note?: string;
}

/** A fixed plot in a tube's grid: two channels, showing only the events of `source`. */
export interface PanelDef {
  x: string;
  y: string;
  /** Population whose events are displayed; omitted = all events. */
  source?: string;
}

export interface TubeDef {
  id: string;
  label: string;
  dataUrl: string;
  populations: PopDef[];
  /** Hidden gates (time, singlets, debris). An event outside any of them is left out of every plot and count. */
  cleanup?: PopDef[];
  panels: PanelDef[];
  /** Populations coloured when the tube opens. */
  show: string[];
  /** Populations drawn with big dots when the tube opens. */
  highlight?: string[];
}

export interface CaseDef {
  id: string;
  title: string;
  summary?: string;
  /** Gates were not drawn by the owner yet; the viewer says so. */
  placeholder?: boolean;
  tubes: TubeDef[];
  /** Set once populations carry the lineage colors (palette.ts). */
  palette?: number;
}

export interface Tick {
  u: number;
  label: string;
  major: boolean;
}
export interface Channel {
  id: string;
  scatter: boolean;
  ticks: Tick[];
}
export interface EventData {
  n: number;
  channels: Channel[];
  /** Event-major uint16, channels.length values per event. */
  a: Uint16Array;
}
