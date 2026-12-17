"use client";

import { Eye, EyeOff, Trash2 } from "lucide-react";
import type { PopDef } from "./types";

interface Props {
  gates: PopDef[];
  /** Events inside each gate. */
  counts: Record<string, number>;
  total: number;
  hidden: number;
  open: boolean;
  onOpen: (open: boolean) => void;
  author: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  onDelete: (id: string) => void;
}

/** "−2.5%"; a handful of events is not rounded down to nothing. */
function share(out: number, total: number) {
  if (!out || !total) return "0%";
  const pct = (100 * out) / total;
  return pct < 0.1 ? "<0.1%" : `−${pct.toFixed(1)}%`;
}

/** The cleanup gates, folded away: one line saying how many events they hide, and a switch to see them. */
export function CleanupList(p: Props) {
  const Icon = p.open ? EyeOff : Eye;
  return (
    <div className="mt-1 border-t pt-1 text-sm text-muted-foreground">
      <button
        onClick={() => p.onOpen(!p.open)}
        aria-pressed={p.open}
        title={p.open ? "Hide the cleanup gates" : "Show the cleanup gates and the events they remove"}
        className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-muted hover:text-foreground"
      >
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span className="flex-1 text-left">Cleanup</span>
        <span className="tabular-nums">
          {p.hidden.toLocaleString()} removed
        </span>
      </button>
      {p.open &&
        p.gates.map((g) => {
          const out = p.total - (p.counts[g.id] ?? 0);
          return (
            <div
              key={g.id}
              className="group flex items-center gap-1 rounded-lg pr-2 pl-8 hover:bg-muted"
              onMouseEnter={() => p.onHover(g.id)}
              onMouseLeave={() => p.onHover(null)}
            >
              <button onClick={() => p.onSelect(g.id)} className="min-w-0 flex-1 truncate py-1.5 text-left">
                {g.name}
              </button>
              <span title={`${out.toLocaleString()} events outside this gate`} className="tabular-nums">
                {share(out, p.total)}
              </span>
              {p.author && (
                <button
                  onClick={() => p.onDelete(g.id)}
                  aria-label={`Delete the ${g.name} gate`}
                  title="Delete this gate and keep its events"
                  className="hidden shrink-0 rounded p-0.5 group-hover:block hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        })}
    </div>
  );
}
