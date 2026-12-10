"use client";

import { LINEAGES } from "./palette";

/** One swatch per population color, with the chosen one named. */
export function ColorField({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  const chosen = LINEAGES.find((l) => l.color === value);
  return (
    <div>
      <span className="text-xs text-muted-foreground">Color{chosen && `: ${chosen.name}`}</span>
      <div className="mt-1 grid w-fit grid-cols-9 gap-2">
        {LINEAGES.map((l) => (
          <button
            key={l.name}
            type="button"
            title={l.name}
            aria-label={l.name}
            aria-pressed={value === l.color}
            onClick={() => onChange(l.color)}
            className="h-5 w-5 rounded-full ring-offset-2 ring-offset-background aria-pressed:ring-2 aria-pressed:ring-ring"
            style={{ background: l.color }}
          />
        ))}
      </div>
    </div>
  );
}
