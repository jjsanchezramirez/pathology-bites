"use client";

import { useEffect, useState } from "react";
import { Columns3, Maximize2, Minimize2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/shared/components/ui/select";

const CHOICES = [1, 2, 3, 4];
const USUAL = 3;
const KEY = "flow-sim:per-row";
/** Space between plots, and the narrowest a plot gets before a row holds fewer of them. */
const GAP = 12;
const LEAST = 160;
/** A large plot fits on the screen whole: what is above it takes 160 px, its own frame the rest. */
const WHOLE = "calc(100dvh - 212px)";

/** Plots in a row, remembered in this browser. */
export function usePerRow(): [number, (n: number) => void] {
  const [perRow, setPerRow] = useState(USUAL);
  useEffect(() => {
    try {
      const n = Number(localStorage.getItem(KEY));
      if (CHOICES.includes(n)) setPerRow(n);
    } catch {
      // Storage is blocked: the usual number.
    }
  }, []);
  return [
    perRow,
    (n) => {
      setPerRow(n);
      try {
        localStorage.setItem(KEY, String(n));
      } catch {
        // It holds until the page is left.
      }
    },
  ];
}

/** Grid columns: that many to a row, or as many as there is room for. */
export function gridOf(perRow: number): React.CSSProperties {
  if (perRow === 1) return { gridTemplateColumns: `minmax(0, max(${LEAST}px, ${WHOLE}))`, gap: GAP };
  // A pixel short of the exact share, so that rounding never costs a column.
  const share = `calc((100% - ${(perRow - 1) * GAP}px) / ${perRow} - 1px)`;
  return { gridTemplateColumns: `repeat(auto-fill, minmax(max(${LEAST}px, ${share}), 1fr))`, gap: GAP };
}

export function PerRow({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
      <SelectTrigger aria-label="Plots per row" title="Plots per row" className="h-8 w-auto gap-1.5 px-2.5 text-sm">
        <Columns3 className="h-4 w-4" /> {value}
      </SelectTrigger>
      <SelectContent align="end">
        {CHOICES.map((n) => (
          <SelectItem key={n} value={String(n)}>
            {n} per row
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Makes one plot fill the space of all of them, and puts it back. */
export function Enlarge({ on, onClick }: { on: boolean; onClick: () => void }) {
  const Icon = on ? Minimize2 : Maximize2;
  return (
    <button
      title={on ? "Back to all plots (Esc)" : "Enlarge"}
      aria-label={on ? "Back to all plots" : "Enlarge plot"}
      onClick={onClick}
      className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}
