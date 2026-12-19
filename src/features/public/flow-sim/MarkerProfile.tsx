"use client";

import { useMemo } from "react";
import { BINS, profile } from "./marker-profile";
import { background, counterparts } from "./gate-names";
import { union } from "./gate-math";
import { cutoffs, describe, markerLabel, markersOf, markerStats } from "./phenotype";
import type { EventData, PopDef } from "./types";

const H = 14;
const outline = (heights: number[]) =>
  `M0,${H} ${heights.map((v, i) => `L${i + 0.5},${(H - v * (H - 1)).toFixed(2)}`).join(" ")} L${BINS},${H} Z`;

/** "15.8k", "738", "−74" */
const short = (v: number) => {
  const size = Math.abs(v);
  const text = size >= 99_950 ? `${Math.round(size / 1000)}k` : size >= 1000 ? `${(size / 1000).toFixed(1)}k` : size.toFixed(0);
  return v <= -0.5 ? `−${text}` : text;
};

const ROW = "grid grid-cols-[3.5rem_minmax(0,1fr)_2.25rem_2.5rem] items-end gap-x-2 text-right text-xs tabular-nums";

/**
 * Every marker of the tube at a glance: its curve (all events in gray, the population over them),
 * the % past the cutoff and the median fluorescence; then the same in words.
 */
export function MarkerProfile({ data, clean, pops, masks, pop, mask, events }: {
  data: EventData;
  clean: Uint8Array | null;
  /** The tube's populations, to judge this one by. */
  pops: PopDef[];
  masks: Record<string, Uint8Array>;
  pop: PopDef | null;
  mask: Uint8Array | null;
  /** How many the population has. */
  events: number;
}) {
  const markers = useMemo(() => markersOf(data), [data]);
  const cuts = useMemo(
    () => cutoffs(data, clean, background(pops).map((p) => masks[p.id])),
    [data, clean, pops, masks]
  );
  const gated = useMemo(() => union(data.n, pops.map((p) => masks[p.id])), [data, pops, masks]);
  const all = useMemo(() => markers.map(({ i }) => outline(profile(data, i, clean))), [data, markers, clean]);
  const own = useMemo(
    () => (mask ? markers.map(({ i }) => outline(profile(data, i, mask))) : null),
    [data, markers, mask]
  );
  const stats = useMemo(() => {
    const normal = pop ? counterparts(pops, pop).map((p) => masks[p.id]) : [];
    return markerStats(data, mask ?? clean, cuts, gated, normal.length ? union(data.n, normal) : null);
  }, [data, mask, clean, cuts, gated, pop, pops, masks]);
  const words = pop && mask ? describe(stats, events) : "";
  return (
    <div className="px-2 pb-1">
      <div className={`${ROW} text-muted-foreground`}>
        <span className="col-start-3" title="Events past the dotted line, which is placed from the normal cells that lack the marker">
          % +
        </span>
        <span title="Median fluorescence intensity">MFI</span>
      </div>
      {stats.map(({ id, cut, pct, mfi }, k) => (
        <div key={id} className={`${ROW} h-[18px]`}>
          <span className="truncate text-left" title={id}>
            {markerLabel(id)}
          </span>
          <svg
            viewBox={`0 0 ${BINS} ${H}`}
            preserveAspectRatio="none"
            className="h-3.5 w-full border-b"
            role="img"
            aria-label={`${id}: ${pop && own ? `${pop.name} over all events` : "all events"}`}
          >
            <path d={all[k]} className="fill-muted-foreground/25" />
            {pop && own && (
              <path d={own[k]} fill={pop.color} fillOpacity={0.35} stroke={pop.color} vectorEffect="non-scaling-stroke" />
            )}
            <line
              x1={cut * BINS}
              x2={cut * BINS}
              y1={0}
              y2={H}
              strokeDasharray="1 2"
              vectorEffect="non-scaling-stroke"
              className="stroke-foreground/60"
            />
          </svg>
          <span>{pct > 0 && pct < 1 ? "<1" : pct.toFixed(0)}</span>
          <span>{short(mfi)}</span>
        </div>
      ))}
      {words && <p className="mt-2 border-t pt-2 text-xs leading-relaxed">{words}</p>}
    </div>
  );
}
