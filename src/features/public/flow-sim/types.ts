export type Pt = [number, number];

/** A population: a polygon on two channels (plot space 0..1), applied inside its parent population. */
export interface PopDef {
  id: string;
  name: string;
  color: string;
  parent?: string;
  x: string;
  y: string;
  poly: Pt[];
  note?: string;
}

export interface CaseDef {
  id: string;
  title: string;
  dataUrl: string;
  /** Plots shown when the case opens. */
  plots: { x: string; y: string }[];
  populations: PopDef[];
  /** Populations ticked when the case opens. */
  show: string[];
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
