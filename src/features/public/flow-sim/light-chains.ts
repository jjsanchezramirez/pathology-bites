import type { PanelDef, PopDef } from "./types";

const B_OR_PLASMA = /\bb[\s-]?(cells?\b|lymph)|plasma ?cell/i;

/**
 * A kappa vs lambda plot for every B cell or plasma cell population that doesn't have one yet.
 * Derived from the gates each time, so a new population gets its plot at once.
 */
export function lightChainPanels(pops: PopDef[], panels: PanelDef[], channels: string[]): PanelDef[] {
  const kappa = channels.find((c) => /kappa/i.test(c));
  const lambda = channels.find((c) => /lambda/i.test(c));
  if (!kappa || !lambda) return [];
  // A plot of the population's own that shows kappa or lambda counts: once its automatic plot has
  // been changed (one axis switched), a fresh one must not appear and push the grid along.
  const has = (source: string) =>
    panels.some((p) => p.source === source && ([p.x, p.y].includes(kappa) || [p.x, p.y].includes(lambda)));
  return pops
    .filter((p) => B_OR_PLASMA.test(p.name) && !/kappa|lambda/i.test(p.name) && !has(p.id))
    .map((p) => ({ x: kappa, y: lambda, source: p.id }));
}
