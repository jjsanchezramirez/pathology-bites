import type { EventData, PanelDef } from "./types";

/** The two axes of the map. They have no units; only which events lie together means something. */
export const MAP_AXES = ["UMAP 1", "UMAP 2"] as const;
/** The map as a plot in a tube's grid. */
export const MAP_PANEL: PanelDef = { x: MAP_AXES[0], y: MAP_AXES[1] };
const ON_MAP = new Set<string>(MAP_AXES);
/** For a plot, or a gate drawn on one. */
export const isMap = (pl: { x: string }) => ON_MAP.has(pl.x);
export const isMapChannel = (id: string) => ON_MAP.has(id);
/** The map's file, next to the tube's events: their two positions, packed as events are. */
export const MAP_FILE = "umap.p12.br";

/**
 * The events with their place on the map as two more channels, so it is drawn and gated like any
 * other plot. Marked as scatter: they are no markers.
 */
export function withMap(d: EventData, map: Uint16Array): EventData {
  const P = d.channels.length;
  const a = new Uint16Array(d.n * (P + 2));
  for (let e = 0; e < d.n; e++) {
    a.set(d.a.subarray(e * P, (e + 1) * P), e * (P + 2));
    a[e * (P + 2) + P] = map[e * 2];
    a[e * (P + 2) + P + 1] = map[e * 2 + 1];
  }
  return { n: d.n, channels: [...d.channels, ...MAP_AXES.map((id) => ({ id, scatter: true, ticks: [] }))], a };
}
