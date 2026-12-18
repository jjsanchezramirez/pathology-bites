/** Moving a plot in the grid: the plots between shift one place, and so does anything keyed by position. */

/** Where each old position ends up when the item at `from` moves to `to`. */
export function newPlace(at: number, from: number, to: number): number {
  if (at === from) return to;
  if (from < to && at > from && at <= to) return at - 1;
  if (to < from && at >= to && at < from) return at + 1;
  return at;
}

export function movePlot<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

/** Re-key "<tube>:<position>" entries of one tube after a move; other tubes are left alone. */
export function moveKeyed<V>(byKey: Record<string, V>, tube: string, from: number, to: number): Record<string, V> {
  return Object.fromEntries(
    Object.entries(byKey).map(([k, v]) => {
      const cut = k.lastIndexOf(":");
      if (k.slice(0, cut) !== tube) return [k, v];
      return [`${tube}:${newPlace(Number(k.slice(cut + 1)), from, to)}`, v];
    })
  );
}
