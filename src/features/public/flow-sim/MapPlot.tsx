import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { drawPlot, type PlotInput } from "./render";
import { MAP_AXES } from "./map-file";
import type { MapState } from "./use-map";

const axis = (title: string) => ({ title, ticks: [], scale: null });
const [X_AXIS, Y_AXIS] = MAP_AXES.map(axis);

interface Props extends Pick<PlotInput, "source" | "owner" | "colours" | "focus" | "focusColour" | "big"> {
  state: MapState;
  onRetry: () => void;
  /** While editing: the grip that moves this plot, and how to take it away. */
  handle: ReactNode;
  onRemove?: () => void;
}

/** A tube's events laid out by similarity across all markers. For looking only: no gates, no axes to change. */
export function MapPlot({ state, onRetry, handle, onRemove, source, owner, colours, focus, focusColour, big }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize(Math.floor(e.contentRect.width)));
    ro.observe(wrap.current!);
    return () => ro.disconnect();
  }, []);
  const map = state.status === "ready" ? state.map : null;
  useEffect(() => {
    if (!map || !cv.current || size < 80) return;
    drawPlot(cv.current, { x: X_AXIS, y: Y_AXIS, data: map, xi: 0, yi: 1, source, owner, colours, focus, focusColour, big, size });
  }, [map, size, source, owner, colours, focus, focusColour, big]);

  const done = state.status === "working" ? Math.round(state.progress * 100) : 0;
  return (
    <div className="overflow-hidden rounded-lg border bg-card text-card-foreground shadow-xs">
      <div className="flex h-9 items-center gap-1.5 border-b bg-muted/60 px-3 text-xs">
        {handle ?? <span className="h-2 w-2 shrink-0 rounded-full bg-neutral-400" />}
        <span className="flex-1 font-semibold" title="Cells with similar markers lie close together. Distances between groups mean little.">
          UMAP
        </span>
        {onRemove && (
          <button
            title="Remove plot"
            aria-label="Remove plot"
            onClick={onRemove}
            className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <div className="p-2">
        <div ref={wrap} className="relative aspect-square w-full rounded-md bg-white">
          {map ? (
            <canvas ref={cv} style={{ width: size, height: size }} className="absolute top-0 left-0 rounded-md" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-slate-500">
              {state.status === "loading" && "Loading…"}
              {state.status === "working" && (
                <>
                  <span>{done ? `Calculating the map… ${done}%` : "Comparing cells…"}</span>
                  <progress value={done} max={100} aria-label="Calculating the map" className="h-1.5 w-40 accent-primary" />
                </>
              )}
              {state.status === "failed" && (
                <>
                  <span>The map could not be made.</span>
                  <button onClick={onRetry} className="font-medium text-primary underline">
                    Try again
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
