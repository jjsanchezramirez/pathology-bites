"use client";

import { useRef, useState } from "react";
import { ChevronDown, ChevronRight, Combine, Minus, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { comboText } from "./combine";
import type { Piece } from "./gate-words";
import { nextLabel } from "./dot-cycle";
import { subtree, type TreeRow } from "./gate-math";
import { LINEAGES } from "./palette";
import type { Combo, PopDef } from "./types";

interface Props {
  rows: TreeRow[];
  counts: Record<string, number>;
  total: number;
  /** Colored populations. */
  show: string[];
  /** Those drawn with big dots. */
  big: Set<string>;
  /** Highlighted by hand. */
  bright: string[];
  /** Drawn big as soon as shown, being too small to see. */
  tiny: Set<string>;
  selected: string | null;
  author: boolean;
  /** Populations whose rows inside them are folded away. */
  folded: Set<string>;
  /** A combination being put together: the rows become its choices. */
  combo: Combo | null;
  /** The population whose combination is being changed. */
  comboOf?: string;
  onPick: (id: string, side: "in" | "out") => void;
  onFold: (id: string) => void;
  /** A click on the dot: show, then highlight, then hide. */
  onCycle: (id: string) => void;
  onSelect: (id: string | null) => void;
  onRename: (id: string, name: string) => void;
  onColor: (id: string, color: string) => void;
  onCombo: (id: string) => void;
  onDelete: (id: string) => void;
  onAll: (on: boolean) => void;
  /** Each population's gates in words, for those with more than one. */
  logic: Record<string, Piece[]>;
  /** Switch a gate between "another way in" and "every cell must pass it". */
  onFlip: (id: string, gi: number) => void;
  onHover: (id: string | null) => void;
}

export const share = (n: number, of: number) => {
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
  const line = "absolute border-muted-foreground";
  const x = (level: number) => level * STEP + MID;
  // Faded as one, so that lines running over each other look no darker.
  return (
    <span className="pointer-events-none absolute inset-0 opacity-40">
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
    </span>
  );
}

/** Everything that can be done to one population. */
function RowMenu({ pop, p, onRename }: { pop: PopDef; p: Props; onRename: () => void }) {
  // The name field opens once the menu has gone, or the closing menu would take the cursor from it.
  const then = useRef<(() => void) | null>(null);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`Change ${pop.name}`}
        className="mr-1 flex h-7 w-5 shrink-0 items-center justify-center rounded text-muted-foreground hover:text-foreground"
      >
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-52"
        onCloseAutoFocus={(e) => {
          if (!then.current) return;
          e.preventDefault();
          then.current();
          then.current = null;
        }}
      >
        <div className="grid grid-cols-6 gap-1 p-1">
          {LINEAGES.map((l) => (
            <DropdownMenuItem
              key={l.name}
              title={l.name}
              aria-label={`Color: ${l.name}`}
              onSelect={() => p.onColor(pop.id, l.color)}
              className="justify-center p-1"
            >
              <span
                className={`h-5 w-5 rounded-full ${pop.color === l.color ? "ring-2 ring-foreground ring-offset-2 ring-offset-popover" : ""}`}
                style={{ background: l.color }}
              />
            </DropdownMenuItem>
          ))}
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => (then.current = onRename)}>
          <Pencil /> Rename
        </DropdownMenuItem>
        {pop.combo && (
          <DropdownMenuItem onSelect={() => p.onCombo(pop.id)}>
            <Combine /> Change combination
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onSelect={() => p.onDelete(pop.id)} className="text-destructive focus:text-destructive">
          <Trash2 /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Add to, or leave out of, the combination being put together. */
function PickButtons({ pop, p }: { pop: PopDef; p: Props }) {
  const button = (side: "in" | "out") => {
    const Icon = side === "in" ? Plus : Minus;
    const on = p.combo![side].includes(pop.id);
    const look = side === "in" ? "border-primary bg-primary text-primary-foreground" : "border-destructive bg-destructive text-white";
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          p.onPick(pop.id, side);
        }}
        aria-pressed={on}
        aria-label={`${side === "in" ? "Include" : "Leave out"} ${pop.name}`}
        title={side === "in" ? "Include" : "Leave out"}
        className={`flex h-5 w-6 items-center justify-center rounded border ${on ? look : "text-muted-foreground hover:bg-background hover:text-foreground"}`}
      >
        <Icon className="h-3 w-3" />
      </button>
    );
  };
  return (
    <span className="my-1 mr-2 flex shrink-0 gap-1">
      {button("in")}
      {button("out")}
    </span>
  );
}

/**
 * The gating tree: each population with its events and their % of all events. The dot colors a
 * population, its name selects it, the arrow folds what lies inside it.
 */
export function PopulationTree(p: Props) {
  const [renaming, setRenaming] = useState<string | null>(null);
  const allOn = p.rows.length > 0 && p.rows.every((r) => p.show.includes(r.pop.id));
  const pops = p.rows.map((r) => r.pop);
  // A combination can't be made of itself, or of anything built on it.
  const barred = p.combo && p.comboOf ? subtree(pops, p.comboOf) : null;
  const numbers = (n: number | null, pct: string) => (
    <span className="ml-auto flex shrink-0 py-1.5 pl-1 text-xs tabular-nums text-muted-foreground">
      {n?.toLocaleString()}
      <span className="w-11 text-right">{pct}</span>
    </span>
  );

  const visible: TreeRow[] = [];
  let hiddenBelow = Infinity;
  for (const r of p.rows) {
    if (r.depth > hiddenBelow) continue;
    hiddenBelow = p.folded.has(r.pop.id) ? r.depth : Infinity;
    visible.push(r);
  }
  const parents = new Set(pops.map((q) => q.parent));

  return (
    <div>
      {p.rows.length > 0 && !p.combo && (
        <button className="px-2 pb-1 text-xs text-muted-foreground hover:text-foreground" onClick={() => p.onAll(!allOn)}>
          {allOn ? "Clear colors" : "Color all"}
        </button>
      )}
      {!p.combo && (
        <div className={`flex pl-2 text-sm ${p.author && p.rows.length ? "pr-7" : "pr-2"}`} title="All events that pass the cleanup gates">
          <span className="py-1">All events</span> {numbers(p.total, "100%")}
        </div>
      )}
      {visible.map(({ pop, depth }, at) => {
        const on = p.show.includes(pop.id);
        const sel = p.selected === pop.id && !p.combo;
        const line = !p.combo && p.logic[pop.id];
        const closed = p.folded.has(pop.id);
        const off = barred?.has(pop.id);
        const Arrow = closed ? ChevronRight : ChevronDown;
        return (
          <div
            key={pop.id}
            onMouseEnter={() => p.onHover(pop.id)}
            onMouseLeave={() => p.onHover(null)}
            onClick={(e) => {
              if (off || renaming === pop.id || e.detail > 1) return;
              if (p.combo) p.onPick(pop.id, "in");
              else p.onSelect(sel ? null : pop.id);
            }}
            className={`relative flex cursor-pointer items-start rounded-lg ${sel ? "" : "hover:bg-muted"} ${off ? "pointer-events-none opacity-40" : ""}`}
            style={{ paddingLeft: depth * STEP, background: sel ? `${pop.color}26` : undefined }}
          >
            <Branches rows={visible} at={at} />
            <button
              onClick={(e) => {
                e.stopPropagation();
                p.onCycle(pop.id);
              }}
              aria-pressed={on}
              aria-label={`${nextLabel({ shown: on, bright: p.bright.includes(pop.id) }, p.tiny.has(pop.id))} ${pop.name}`}
              title={nextLabel({ shown: on, bright: p.bright.includes(pop.id) }, p.tiny.has(pop.id))}
              className="relative flex h-7 w-7 shrink-0 items-center justify-center"
            >
              <span
                className={`block rounded-full ring-[1.5px] ring-inset ${p.big.has(pop.id) ? "h-3.5 w-3.5" : "h-2.5 w-2.5"}`}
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
              <>
                <span className="min-w-0">
                  <button
                    onDoubleClick={() => {
                      if (!p.author || p.combo) return;
                      p.onSelect(pop.id);
                      setRenaming(pop.id);
                    }}
                    aria-pressed={sel}
                    title={pop.combo ? comboText(pops, pop.combo) : p.author && !p.combo ? "Double-click to rename" : undefined}
                    className={`block py-1 text-left text-sm break-words ${sel ? "font-medium" : ""}`}
                  >
                    {pop.name}
                  </button>
                  {line && (
                    <span className="-mt-1 block pb-1 text-xs text-muted-foreground">
                      {line.map((piece, k) =>
                        piece.flip !== undefined && p.author ? (
                          <button
                            key={k}
                            onClick={(e) => {
                              e.stopPropagation();
                              p.onFlip(pop.id, piece.flip!);
                            }}
                            title={piece.text.trim() === "or" ? "Make every cell pass this gate" : "Make this gate another way in"}
                            className="whitespace-pre underline decoration-dotted underline-offset-2 hover:text-foreground"
                          >
                            {piece.text}
                          </button>
                        ) : (
                          <span key={k} className="whitespace-pre-wrap">
                            {piece.text}
                          </span>
                        )
                      )}
                    </span>
                  )}
                </span>
                {parents.has(pop.id) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      p.onFold(pop.id);
                    }}
                    aria-expanded={!closed}
                    aria-label={`${closed ? "Show" : "Hide"} the populations inside ${pop.name}`}
                    className="flex h-7 w-5 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"
                  >
                    <Arrow className="h-3.5 w-3.5" />
                  </button>
                )}
                {p.combo ? (
                  <span className="ml-auto">{!off && <PickButtons pop={pop} p={p} />}</span>
                ) : (
                  <>
                    {pop.id in p.counts ? numbers(p.counts[pop.id], share(p.counts[pop.id], p.total)) : numbers(null, "…")}
                    {p.author ? (
                      <span onClick={(e) => e.stopPropagation()} className="flex">
                        <RowMenu pop={pop} p={p} onRename={() => setRenaming(pop.id)} />
                      </span>
                    ) : (
                      <span className="w-2 shrink-0" />
                    )}
                  </>
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
