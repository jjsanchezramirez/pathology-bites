import { caseName } from "./library";
import { withLineageColors } from "./palette";
import type { CaseDef, PopDef } from "./types";

/** How a combination was saved before Dec 10, 2026: "a not b", now "add a, subtract b". */
interface OldCombine {
  op: string;
  a: string;
  b: string;
}

function upgrade(p: PopDef): PopDef {
  const c = p.combine as PopDef["combine"] | OldCombine;
  if (!c || "add" in c) return p;
  if (c.op === "not") return { ...p, combine: { add: [c.a], subtract: [c.b] } };
  if (c.op === "or") return { ...p, combine: { add: [c.a, c.b], subtract: [] } };
  return { ...p, combine: { add: [], subtract: [] } }; // unknown: matches nothing
}

/** A case read from case.json or a local draft, brought up to the current format and colors. */
export const readSavedCase = (c: CaseDef): CaseDef =>
  withLineageColors({
    ...c,
    // Early saves took the raw id as the title.
    title: c.title.toLowerCase() === c.id ? caseName(c.id) : c.title,
    tubes: c.tubes.map((t) => ({ ...t, populations: t.populations.map(upgrade) })),
  });
