"use client";

import { useState } from "react";
import type { TreeRow } from "./gate-math";

/** Selecting "All events" gives every percentage out of all events. */
export const ALL = "";

interface Props {
  rows: TreeRow[];
  counts: Record<string, number>;
  total: number;
  /** Colored populations. */
  show: string[];
  /** A population, ALL, or nothing. */
  selected: string | null;
  author: boolean;
  onToggle: (id: string) => void;
  onSelect: (id: string | null) => void;
  onRename: (id: string, name: string) => void;
  onAll: (on: boolean) => void;
  onHover: (id: string | null) => void;
}

const share = (n: number, of: number) => (of ? `${((100 * n) / of).toFixed(1)}%` : "–");

/**
 * The gating tree. The dot colors a population. Its name selects it, and then everything inside it is
 * given as a % of it; otherwise each is a % of the population it lies in.
 */
export function PopulationTree(p: Props) {
  const [renaming, setRenaming] = useState<string | null>(null);
  const allOn = p.rows.length > 0 && p.rows.every((r) => p.show.includes(r.pop.id));
  // Only a population with others inside it has something to be a % of.
  const base = p.rows.find((r) => r.pop.id === p.selected && p.rows.some((q) => q.pop.parent === r.pop.id))?.pop;
  const pops = p.rows.map((r) => r.pop);
  const within = (id: string | undefined): boolean =>
    !!id && (id === base?.id || within(pops.find((q) => q.id === id)?.parent));
  const percent = (id: string, parent: string | undefined) => {
    const n = p.counts[id] ?? 0;
    if (p.selected === ALL) return share(n, p.total);
    if (!base || !within(id)) return base ? "" : share(n, parent ? (p.counts[parent] ?? 0) : p.total);
    return share(n, p.counts[base.id] ?? 0);
  };
  const row = "flex w-full items-baseline gap-2 py-1 pr-2 text-left text-sm";
  const numbers = (n: number, pct: string) => (
    <span className="ml-auto flex shrink-0 text-xs tabular-nums text-muted-foreground">
      {n.toLocaleString()}
      <span className="w-12 text-right">{pct}</span>
    </span>
  );
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 px-2 pb-1 text-xs text-muted-foreground">
        {p.rows.length > 0 && (
          <button className="shrink-0 hover:text-foreground" onClick={() => p.onAll(!allOn)}>
            {allOn ? "Clear colors" : "Color all"}
          </button>
        )}
        <span className="ml-auto truncate">% of {base?.name ?? (p.selected === ALL ? "all events" : "parent")}</span>
      </div>
      <button
        onClick={() => p.onSelect(p.selected === ALL ? null : ALL)}
        aria-pressed={p.selected === ALL}
        title="All events that pass the cleanup gates"
        className={`${row} rounded-lg pl-2 ${p.selected === ALL ? "bg-muted" : "hover:bg-muted"}`}
      >
        All events {numbers(p.total, p.selected === ALL ? "100%" : "")}
      </button>
      {p.rows.map(({ pop, depth }) => {
        const on = p.show.includes(pop.id);
        const sel = p.selected === pop.id;
        return (
          <div
            key={pop.id}
            onMouseEnter={() => p.onHover(pop.id)}
            onMouseLeave={() => p.onHover(null)}
            className={`flex items-start rounded-lg ${sel ? "" : "hover:bg-muted"}`}
            style={{ paddingLeft: depth * 12, background: sel ? `${pop.color}26` : undefined }}
          >
            <button
              onClick={() => p.onToggle(pop.id)}
              aria-pressed={on}
              aria-label={`Color ${pop.name}`}
              className="flex h-7 w-7 shrink-0 items-center justify-center"
            >
              <span
                className="block h-2.5 w-2.5 rounded-full ring-[1.5px] ring-inset"
                style={{ background: on ? pop.color : "transparent", ["--tw-ring-color" as string]: pop.color }}
              />
            </button>
            {renaming === pop.id ? (
              <input
                autoFocus
                defaultValue={pop.name}
                aria-label="Population name"
                maxLength={200}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === "Escape") e.currentTarget.value = pop.name;
                  if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
                }}
                onBlur={(e) => {
                  setRenaming(null);
                  const name = e.target.value.trim();
                  if (name && name !== pop.name) p.onRename(pop.id, name);
                }}
                className="my-0.5 mr-2 min-w-0 flex-1 rounded border bg-background px-1 text-sm"
              />
            ) : (
              <button
                onClick={(e) => e.detail < 2 && p.onSelect(sel ? null : pop.id)}
                onDoubleClick={() => {
                  if (!p.author) return;
                  p.onSelect(pop.id);
                  setRenaming(pop.id);
                }}
                aria-pressed={sel}
                title={p.author ? "Double-click to rename" : undefined}
                className={row}
              >
                <span className={`min-w-0 break-words ${sel ? "font-medium" : ""}`}>{pop.name}</span>
                {numbers(p.counts[pop.id] ?? 0, percent(pop.id, pop.parent))}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
