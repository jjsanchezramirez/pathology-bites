import { subtree } from "./gate-math";
import { caseName } from "./library";
import { withLineageColors } from "./palette";
import type { CaseDef, TubeDef } from "./types";

/**
 * Populations built by adding and subtracting others are no longer supported (Dec 2026). Without
 * that rule they would count everything in their parent, so they go, with whatever lies inside them.
 */
function dropCombined(t: TubeDef): TubeDef {
  const old = t.populations.filter((p) => "combine" in p && p.combine);
  if (!old.length) return t;
  const gone = new Set(old.flatMap((p) => [...subtree(t.populations, p.id)]));
  const kept = (id: string) => !gone.has(id);
  return {
    ...t,
    populations: t.populations.filter((p) => kept(p.id)),
    panels: t.panels.filter((p) => !p.source || kept(p.source)),
    show: t.show.filter(kept),
  };
}

/** A case read from case.json or a local draft, brought up to the current format and colors. */
export const readSavedCase = (c: CaseDef): CaseDef =>
  withLineageColors({
    ...c,
    // Early saves took the raw id as the title.
    title: c.title.toLowerCase() === c.id ? caseName(c.id) : c.title,
    tubes: c.tubes.map(dropCombined),
  });
