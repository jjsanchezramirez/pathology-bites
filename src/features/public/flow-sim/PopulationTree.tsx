"use client";

import { useState } from "react";
import type { TreeRow } from "./gate-math";

interface Props {
  rows: TreeRow[];
  counts: Record<string, number>;
  total: number;
  /** Colored populations. */
  show: string[];
  selected: string | null;
  author: boolean;
  onToggle: (id: string) => void;
  onSelect: (id: string | null) => void;
  onRename: (id: string, name: string) => void;
  onAll: (on: boolean) => void;
  onHover: (id: string | null) => void;
}

const share = (n: number, of: number) => {
  if (!of) return "–";
  const pct = (100 * n) / of;
  return `${pct.toFixed(n && pct < 1 ? 2 : 1)}%`;
};

/** Width of one level, and the middle of the dot: the lines of the tree run from dot to dot. */
const STEP = 18;
const MID = 14;

/** The lines joining a row to its parent, and to the rows inside it. */
function Branches({ rows, at }: { rows: TreeRow[]; at: number }) {
  const { depth } = rows[at];
  /** Whether another row hangs from the same line further down. */
  const goesOn = (level: number) => {
    const next = rows.slice(at + 1).find((r) => r.depth <= level);
    return next?.depth === level;
  };
  const line = "pointer-events-none absolute border-muted-foreground/40";
  const x = (level: number) => level * STEP + MID;
  return (
    <>
      {Array.from({ length: depth }, (_, k) => k + 1).map((level) =>
        goesOn(level) ? (
          <span key={level} className={`${line} inset-y-0 border-l`} style={{ left: x(level - 1) }} />
        ) : null
      )}
      {depth > 0 && (
        <span
          className={`${line} top-0 rounded-bl border-b border-l`}
          style={{ left: x(depth - 1), height: MID, width: STEP - 7 }}
        />
      )}
      {rows[at + 1]?.depth > depth && (
        <span className={`${line} bottom-0 border-l`} style={{ left: x(depth), top: MID + 7 }} />
      )}
    </>
  );
}

/**
 * The gating tree: each population with its events and their % of all events. The dot colors a
 * population, its name selects it.
 */
export function PopulationTree(p: Props) {
  const [renaming, setRenaming] = useState<string | null>(null);
  const allOn = p.rows.length > 0 && p.rows.every((r) => p.show.includes(r.pop.id));
  const row = "flex w-full items-baseline gap-2 py-1 pr-2 text-left text-sm";
  const numbers = (n: number, pct: string) => (
    <span className="ml-auto flex shrink-0 text-xs tabular-nums text-muted-foreground">
      {n.toLocaleString()}
      <span className="w-12 text-right">{pct}</span>
    </span>
  );
  return (
    <div>
      {p.rows.length > 0 && (
        <button className="px-2 pb-1 text-xs text-muted-foreground hover:text-foreground" onClick={() => p.onAll(!allOn)}>
          {allOn ? "Clear colors" : "Color all"}
        </button>
      )}
      <div className={`${row} pl-2`} title="All events that pass the cleanup gates">
        All events {numbers(p.total, "100%")}
      </div>
      {p.rows.map(({ pop, depth }, at) => {
        const on = p.show.includes(pop.id);
        const sel = p.selected === pop.id;
        return (
          <div
            key={pop.id}
            onMouseEnter={() => p.onHover(pop.id)}
            onMouseLeave={() => p.onHover(null)}
            className={`relative flex items-start rounded-lg ${sel ? "" : "hover:bg-muted"}`}
            style={{ paddingLeft: depth * STEP, background: sel ? `${pop.color}26` : undefined }}
          >
            <Branches rows={p.rows} at={at} />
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
                {numbers(p.counts[pop.id] ?? 0, share(p.counts[pop.id] ?? 0, p.total))}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
