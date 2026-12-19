import type { ReactNode } from "react";
import { X } from "lucide-react";
import type { MapState } from "./use-map";

/** The place of the UMAP plot until its map is there. */
export function MapPlot({ state, onRetry, handle, onRemove }: {
  state: Exclude<MapState, { status: "ready" }>;
  onRetry: () => void;
  /** While editing: the grip that moves this plot, and how to take it away. */
  handle: ReactNode;
  onRemove?: () => void;
}) {
  const done = state.status === "working" ? Math.round(state.progress * 100) : 0;
  return (
    <div className="overflow-hidden rounded-lg border bg-card text-card-foreground shadow-xs">
      <div className="flex h-9 items-center gap-1.5 border-b bg-muted/60 px-3 text-xs">
        {handle ?? <span className="h-2 w-2 shrink-0 rounded-full bg-neutral-400" />}
        <span className="flex-1 font-semibold">UMAP</span>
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
        <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-md bg-white text-xs text-slate-500">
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
      </div>
    </div>
  );
}
