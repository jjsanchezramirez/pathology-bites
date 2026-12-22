export type Pt = [number, number];

/** A polygon drawn on one plot, in baked plot space (0..1 on both axes). */
export interface Gate {
  x: string;
  y: string;
  poly: Pt[];
  /** Another way into the population, rather than a further condition (gate-groups.ts). */
  or?: boolean;
  /**
   * A trim: every cell of the population must also pass it, whichever way it came in. It can be
   * drawn on any plot; one of the population's own cells shows them as they are before their trims.
   */
  trim?: boolean;
}

/** A population made of others: events in any (or all) of `in`, and in none of `out`. */
export interface Combo {
  in: string[];
  out: string[];
  /** Must be in all of `in`, rather than any of them. */
  all?: boolean;
}

/**
 * A population: an optional parent plus its own gates, each drawn on its own plot.
 * Membership = inside the parent AND inside its gates (any one of them, once a gate is marked "or").
 * Top level starts from all events.
 */
export interface PopDef {
  id: string;
  name: string;
  color: string;
  parent?: string;
  /** Empty for a combined population. */
  gates: Gate[];
  combo?: Combo;
  /** Drawn with big dots, or not; omitted = when it is small (see FlowViewer). */
  big?: boolean;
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
