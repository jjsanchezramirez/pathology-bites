import type { EventData, PanelDef } from "./types";

/** The two axes of the map. They have no units; only which events lie together means something. */
export const MAP_AXES = ["UMAP 1", "UMAP 2"] as const;
/** The map as a plot in a tube's grid. */
export const MAP_PANEL: PanelDef = { x: MAP_AXES[0], y: MAP_AXES[1] };
export const isMap = (pl: PanelDef) => pl.x === MAP_AXES[0];
/** The map's file, next to the tube's events: their two positions, packed as events are. */
export const MAP_FILE = "umap.p12.br";

/** Positions as event data of their own, so the map is drawn like any other plot. */
export const mapData = (n: number, a: Uint16Array): EventData => ({
  n,
  channels: MAP_AXES.map((id) => ({ id, scatter: true, ticks: [] })),
  a,
});
