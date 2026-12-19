import { ancestors } from "./gate-groups";
import type { Combo, PopDef } from "./types";

/**
 * Where a combined population belongs in the tree: inside the nearest population that holds all it
 * is made of. One that only leaves others out is the rest of the population around them.
 */
export function comboParent(pops: PopDef[], combo: Combo): string | undefined {
  const chains = combo.in.length
    ? combo.in.map((id) => [id, ...ancestors(pops, id).map((p) => p.id)])
    : combo.out.map((id) => ancestors(pops, id).map((p) => p.id));
  return chains[0]?.find((id) => chains.every((c) => c.includes(id)));
}

/** Combined populations follow what they are made of when that moves to another place in the tree. */
export function placeCombos(pops: PopDef[]): PopDef[] {
  let now = pops;
  // One may be made of another, so each is placed with those before it already in place.
  for (const p of pops)
    if (p.combo) {
      const parent = comboParent(now, p.combo);
      if (parent !== p.parent) now = now.map((q) => (q.id === p.id ? { ...q, parent } : q));
    }
  return now;
}

/** "T cells or NK cells, not B cells" */
export function comboText(pops: PopDef[], combo: Combo): string {
  const names = (ids: string[]) => ids.flatMap((id) => pops.find((p) => p.id === id)?.name ?? []);
  const ins = names(combo.in).join(combo.all ? " and " : " or ");
  const outs = names(combo.out).join(" or ");
  if (!outs) return ins;
  return ins ? `${ins}, not ${outs}` : `Not ${outs}`;
}

/** Add a population to one side of a combination, move it there, or take it out again. */
export function pickFor(combo: Combo, id: string, side: "in" | "out"): Combo {
  const was = combo[side].includes(id);
  const without = { ...combo, in: combo.in.filter((x) => x !== id), out: combo.out.filter((x) => x !== id) };
  return was ? without : { ...without, [side]: [...without[side], id] };
}

export const newId = (pops: PopDef[], name: string): string => {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90) || "pop";
  let id = base;
  for (let k = 2; pops.some((p) => p.id === id); k++) id = `${base}-${k}`;
  return id;
};
