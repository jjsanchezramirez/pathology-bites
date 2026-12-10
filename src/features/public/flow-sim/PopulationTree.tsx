"use client";

import { Palette, Trash2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { ColorField } from "./ColorField";
import type { TreeRow } from "./gate-math";
import type { PopDef } from "./types";

interface Props {
  rows: TreeRow[];
  counts: Record<string, number>;
  total: number;
  /** Coloured populations. */
  show: string[];
  /** Populations drawn with big dots. */
  highlight: string[];
  author: boolean;
  onToggle: (id: string) => void;
  onHighlight: (id: string) => void;
  onAll: (on: boolean) => void;
  onHover: (id: string | null) => void;
  onFocusName: (id: string) => void;
  onEdit: (id: string, patch: Partial<PopDef>) => void;
  onDelete: (id: string) => void;
}

export function PopulationTree(p: Props) {
  const allOn = p.rows.length > 0 && p.rows.every((r) => p.show.includes(r.pop.id));
  return (
    <div>
      {p.rows.length > 0 && (
        <div className="flex px-2">
          <button className="ml-auto text-xs font-medium text-primary hover:underline" onClick={() => p.onAll(!allOn)}>
            {allOn ? "Clear colors" : "Color all"}
          </button>
        </div>
      )}
      <div className="flex items-center gap-2.5 py-1.5 pr-2 pl-2 text-sm">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-400" />
        <span className="flex-1">All events</span>
        <span className="tabular-nums text-muted-foreground">{p.total.toLocaleString()}</span>
      </div>
      {p.rows.length === 0 && <p className="px-2 py-1 text-sm text-muted-foreground">No gates on this tube yet.</p>}
      {p.rows.map(({ pop, depth }) => {
        const n = p.counts[pop.id] ?? 0;
        const par = pop.parent ? (p.counts[pop.parent] ?? 0) : p.total;
        const on = p.show.includes(pop.id);
        const big = p.highlight.includes(pop.id);
        const stats = `${n.toLocaleString()} events, ${((100 * n) / Math.max(1, p.total)).toFixed(2)}% of all`;
        const dot = (
          <span
            className="block h-2.5 w-2.5 shrink-0 rounded-full ring-[1.5px] ring-inset"
            style={{ background: on ? pop.color : "transparent", ["--tw-ring-color" as string]: pop.color }}
          />
        );
        const percent = (
          <span className="w-12 shrink-0 text-right text-sm tabular-nums text-muted-foreground">
            {par ? ((100 * n) / par).toFixed(1) : "0.0"}%
          </span>
        );
        return (
          <div
            key={pop.id}
            title={stats}
            onMouseEnter={() => p.onHover(pop.id)}
            onMouseLeave={() => p.onHover(null)}
            className="group flex items-center gap-1 rounded-lg pr-2 hover:bg-muted"
            style={{ paddingLeft: 8 + (depth + 1) * 14 }}
          >
            {p.author ? (
              <>
                <button onClick={() => p.onToggle(pop.id)} aria-pressed={on} aria-label={`Color ${pop.name}`} className="py-2">
                  {dot}
                </button>
                <input
                  value={pop.name}
                  onChange={(e) => p.onEdit(pop.id, { name: e.target.value })}
                  onFocus={() => p.onFocusName(pop.id)}
                  className="ml-1 min-w-0 flex-1 rounded bg-transparent px-1 text-sm focus:bg-background focus:outline focus:outline-1"
                />
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      aria-label={`Color of ${pop.name}`}
                      title="Change color"
                      className="hidden shrink-0 rounded p-0.5 text-muted-foreground group-hover:block hover:text-foreground data-[state=open]:block"
                    >
                      <Palette className="h-3.5 w-3.5" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-3">
                    <ColorField value={pop.color} onChange={(color) => p.onEdit(pop.id, { color })} />
                  </PopoverContent>
                </Popover>
              </>
            ) : (
              <button
                onClick={() => p.onToggle(pop.id)}
                aria-pressed={on}
                className="flex min-w-0 flex-1 items-center gap-2.5 py-1.5 text-left text-sm"
              >
                {dot}
                <span className={`min-w-0 flex-1 truncate ${on ? "text-foreground" : "text-muted-foreground"}`}>
                  {pop.name}
                </span>
              </button>
            )}
            <button
              onClick={() => p.onHighlight(pop.id)}
              aria-pressed={big}
              aria-label={`Big dots for ${pop.name}`}
              title="Big dots"
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded ${
                big ? "" : p.author ? "hidden opacity-40 group-hover:flex" : "opacity-0 focus-visible:opacity-100 group-hover:opacity-40"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: pop.color }} />
            </button>
            {percent}
            {p.author && (
              <button
                onClick={() => p.onDelete(pop.id)}
                title="Delete population (and anything built from it)"
                className="hidden shrink-0 rounded p-0.5 text-muted-foreground group-hover:block hover:text-destructive"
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
