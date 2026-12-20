import { Logicle } from "./logicle";
import type { EventData } from "./types";

const logicle = new Logicle(262144, 1, 4.5, 0);
/** A fluorescence value's place (0..1) on the stored scale, and back. */
export const stored = logicle.fastForward();
export const intensity = (u: number) => logicle.inverse(u);
/** Where a marker turns positive when its events do not split into two clear groups. */
const POSITIVE = stored(1000);

/** The value with a `share` of the events below it: the median, unless told otherwise. */
export function median(d: EventData, channel: number, mask: Uint8Array | null, share = 0.5): number {
  const bins = new Uint32Array(1024);
  let n = 0;
  for (let e = 0; e < d.n; e++) {
    if (mask && !mask[e]) continue;
    bins[d.a[e * d.channels.length + channel] >> 6]++;
    n++;
  }
  let seen = 0;
  for (let b = 0; b < 1024; b++) if ((seen += bins[b]) >= n * share) return (b + 0.5) / 1024;
  return 0;
}

/** The value that best splits a channel's events into two groups (Otsu), kept near the usual cut-off. */
export function cutoff(d: EventData, channel: number, mask: Uint8Array | null): number {
  const bins = new Float64Array(256);
  let n = 0;
  let sum = 0;
  let squares = 0;
  for (let e = 0; e < d.n; e++) {
    if (mask && !mask[e]) continue;
    const b = d.a[e * d.channels.length + channel] >> 8;
    bins[b]++;
    n++;
    sum += b;
    squares += b * b;
  }
  const spread = squares / n - (sum / n) ** 2;
  let best = 0;
  let at = 0;
  let below = 0;
  let belowSum = 0;
  for (let b = 0; b < 255; b++) {
    below += bins[b];
    belowSum += b * bins[b];
    if (!below || below === n) continue;
    const gap = belowSum / below - (sum - belowSum) / (n - below);
    const between = (below / n) * (1 - below / n) * gap * gap;
    if (between > best) {
      best = between;
      at = (b + 1) / 256;
    }
  }
  if (!(best > 0.7 * spread)) return POSITIVE;
  return Math.min(POSITIVE + 0.1, Math.max(POSITIVE - 0.08, at));
}

/** Where a marker turns positive, 0..1 on the stored scale. */
export interface Cut {
  at: number;
  /** Read from cells that lack the marker, rather than guessed from the tube as a whole. */
  measured: boolean;
}

/** One marker in one population. */
export interface MarkerStat {
  id: string;
  cut: number;
  /** % of the population past that point. */
  pct: number;
  /** Median fluorescence of the whole population. */
  mfi: number;
  extent: "negative" | "partial" | "positive";
  strength: "dim" | "bright" | null;
}

/** % past the cutoff at which a marker stops being negative, and at which the population counts as positive. */
const SOME = 20;
const MOST = 80;
/** Half a decade, the usual step between dim, positive and bright. */
const STEP = Math.sqrt(10);
/** Cells needed to compare with. */
const ENOUGH = 50;
/** Spreads above the middle of cells without the marker at which it counts as present. */
const SPREADS = 3;

/** Nearly every cell has some CD45, so its cutoff lies below the dim ones: they are no background. */
const CD45 = stored(700);

/** The markers of a tube: every channel but scatter and time. */
export const markersOf = (d: EventData) =>
  d.channels.flatMap((c, i) => (c.scatter || c.id === "Time" ? [] : [{ id: c.id, i }]));

/** Events of `mask` (null = all) past a point of a channel, and how many events there are. */
function past(d: EventData, channel: number, mask: Uint8Array | null, at: number) {
  const which = new Uint8Array(d.n);
  let n = 0;
  let over = 0;
  for (let e = 0; e < d.n; e++) {
    if (mask && !mask[e]) continue;
    n++;
    if (d.a[e * d.channels.length + channel] > at * 65535) over += which[e] = 1;
  }
  return { which, n, over, pct: n ? (100 * over) / n : 0 };
}

/**
 * Where each marker turns positive. The background decides when there is one: the largest normal
 * population that lacks the marker, its spread read from its lower half, which strays with the
 * marker can't widen. Otherwise all the tube's events do.
 */
export const cutoffs = (d: EventData, clean: Uint8Array | null, background: Uint8Array[] = []): Record<string, Cut> =>
  Object.fromEntries(
    markersOf(d).map(({ id, i }) => {
      const usual = id === "CD45" ? Math.min(CD45, cutoff(d, i, clean)) : cutoff(d, i, clean);
      const [best] = background
        .map((mask) => ({ mask, ...past(d, i, mask, usual) }))
        .filter((b) => b.n >= ENOUGH && b.pct < SOME / 2)
        .sort((a, b) => b.n - a.n);
      if (!best) return [id, { at: usual, measured: false }];
      const middle = median(d, i, best.mask);
      return [id, { at: middle + SPREADS * (middle - median(d, i, best.mask, 0.16)), measured: true }];
    })
  );

/**
 * Every marker of a population (`mask`; null = all events). Its positive cells are called dim or
 * bright next to its normal counterpart, when the tube has one gated. Without one they can only be
 * dim, next to the brighter positive cells of the other populations (`gated`). Cells nobody gated
 * are left out of it: they may be dead, and dead cells stain for everything.
 */
export function markerStats(
  d: EventData,
  mask: Uint8Array | null,
  cuts: Record<string, Cut>,
  gated: Uint8Array | null,
  normal: Uint8Array | null = null
): MarkerStat[] {
  const elsewhere = gated && mask ? gated.map((v, e) => (v && !mask[e] ? 1 : 0)) : null;
  return markersOf(d).map(({ id, i }) => {
    const { at: cut, measured } = cuts[id];
    const own = past(d, i, mask, cut);
    const extent = own.pct < SOME ? "negative" : own.pct < MOST ? "partial" : "positive";
    let strength: MarkerStat["strength"] = null;
    if (extent !== "negative") {
      const at = intensity(median(d, i, own.which));
      const twin = normal && past(d, i, normal, cut);
      const others = elsewhere && past(d, i, elsewhere, cut);
      const level = (m: Uint8Array, share = 0.5) => intensity(median(d, i, m, share));
      if (measured && at < intensity(cut) * STEP) strength = "dim";
      else if (twin && twin.n >= ENOUGH && twin.pct >= MOST) {
        if (at * STEP < level(twin.which)) strength = "dim";
        else if (at > level(twin.which) * STEP) strength = "bright";
      } else if (others && others.over >= ENOUGH && at * STEP < level(others.which, 0.75)) strength = "dim";
    }
    return { id, cut, pct: own.pct, mfi: own.n ? intensity(median(d, i, mask)) : 0, extent, strength };
  });
}

/** Channels that say nothing about the cell's phenotype: a viability dye, or a color with no antibody named. */
export const NOT_A_MARKER = /^(7-?AAD|DAPI|PI|Live.*|Viability.*|FITC|PE|PerCP|APC|AF\d+|BU?V\d+|V\d{3})([- ].*)?$/i;

/** "CD16+57" is one marker for two antigens; its own plus would read as a result. */
export const markerLabel = (id: string) => id.replace("+", "/");

/** "3.2:1" */
const ratio = (a: number, b: number) => {
  const r = b ? a / b : Infinity;
  if (r > 99) return ">99:1";
  if (r < 1 / 99) return "<1:99";
  return r >= 1 ? `${r.toFixed(r < 10 ? 1 : 0)}:1` : `1:${(1 / r).toFixed(1 / r < 10 ? 1 : 0)}`;
};

/** Fewer events than this can't carry a description. */
const FEW = 50;

/** A population's phenotype in words. It says what the markers show, not what the cells are. */
export function describe(stats: MarkerStat[], events: number): string {
  if (!events) return "";
  const said = stats.filter((s) => !NOT_A_MARKER.test(s.id));
  const names = (list: MarkerStat[]) => list.map((s) => markerLabel(s.id)).join(", ");
  const full = (strength: MarkerStat["strength"]) =>
    names(said.filter((s) => s.extent === "positive" && s.strength === strength));
  const partial = said
    .filter((s) => s.extent === "partial")
    .map((s) => `${markerLabel(s.id)} (${s.pct.toFixed(0)}%${s.strength ? `, ${s.strength}` : ""})`)
    .join(", ");
  const none = names(said.filter((s) => s.extent === "negative"));
  const of = (id: string) => said.find((s) => s.id === id);
  // With one side positive and the other negative, the lists have said it already.
  const versus = (a?: MarkerStat, b?: MarkerStat) =>
    a && b && [a.extent, b.extent].sort().join() !== "negative,positive" && (a.extent !== "negative" || b.extent !== "negative")
      ? `${a.id}:${b.id} ${ratio(a.pct, b.pct)}` : "";
  // CD4:CD8 means something in T cells only.
  const pairs = [versus(of("Kappa"), of("Lambda")), of("CD3")?.extent === "positive" ? versus(of("CD4"), of("CD8")) : ""];
  return [
    full(null) && `Positive: ${full(null)}`,
    full("bright") && `Bright: ${full("bright")}`,
    full("dim") && `Dim: ${full("dim")}`,
    partial && `Partial: ${partial}`,
    none && `Negative: ${none}`,
    ...pairs,
    events < FEW && `Only ${events} event${events > 1 ? "s" : ""}, so this is uncertain`,
  ]
    .filter(Boolean)
    .map((line) => `${line}.`)
    .join(" ");
}
