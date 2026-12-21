import type { Gate, PopDef } from "./types";

/**
 * A population with several gates: every gate marked "or" starts another way in, and the gates after
 * it up to the next "or" narrow that way. New gates are always "or"; narrowing is done by drawing
 * inside the population instead. Gates without "or" come from cases saved before Dec 18, 2026.
 */
export function waysIn(gates: Gate[]): Gate[][] {
  const out: Gate[][] = [];
  for (const g of gates.filter((q) => !q.trim))
    if (g.or || !out.length) out.push([g]);
    else out[out.length - 1].push(g);
  return out;
}

const mark = ({ or: _, ...g }: Gate, or: boolean): Gate => (or ? { ...g, or } : g);

/** The gates every cell of a population must pass, whichever way it came in. */
export const trimsOf = (gates: Gate[]): Gate[] => gates.filter((g) => g.trim);

/** A gate made a trim, or a trim made another way in. */
export function flipTrim(gates: Gate[], at: number): Gate[] {
  return gates.map((g, i) => {
    if (i !== at) return g;
    const { or: _, trim, ...rest } = g;
    return trim ? { ...rest, or: true } : { ...rest, trim: true };
  });
}

export const addTrim = (gates: Gate[], gate: Gate): Gate[] => {
  const { or: _, ...g } = gate;
  return [...gates, { ...g, trim: true }];
};

export const widen = (gates: Gate[], gate: Gate): Gate[] => [...gates, mark(gate, gates.length > 0)];

/** Take a gate out; what is left of its way in stays a way in of its own. */
export function removeGate(gates: Gate[], at: number): Gate[] {
  const rest = gates.filter((_, i) => i !== at);
  const next = rest[at];
  if (!next) return rest;
  return rest.map((g) => (g === next ? mark(g, at > 0 && !!(g.or || gates[at].or)) : g));
}

/** The populations a population lies inside, nearest first. */
export function ancestors(pops: PopDef[], id: string | undefined): PopDef[] {
  const out: PopDef[] = [];
  for (let p = pops.find((q) => q.id === id); p; ) {
    const up = pops.find((q) => q.id === p!.parent);
    if (!up || up.id === id || out.includes(up)) break;
    out.push(up);
    p = up;
  }
  return out;
}

/**
 * Populations a gate drawn on a plot of `source` can widen: those inside it. For any other, the gate
 * would let in events the plot did not show.
 */
export const canWiden = (pops: PopDef[], source: string | undefined): PopDef[] =>
  pops.filter((p) => !p.combo && (!source || ancestors(pops, p.id).some((a) => a.id === source)));
