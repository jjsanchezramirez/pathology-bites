"use client";

import { useMemo } from "react";
import { BINS, profile } from "./marker-profile";
import type { EventData, PopDef } from "./types";

const H = 20;
const outline = (heights: number[]) =>
  `M0,${H} ${heights.map((v, i) => `L${i + 0.5},${(H - v * (H - 1)).toFixed(2)}`).join(" ")} L${BINS},${H} Z`;

/** Every marker of the tube at a glance: all events in gray, the population picked in the list over them. */
export function MarkerProfile({ data, clean, pop, mask }: {
  data: EventData;
  clean: Uint8Array | null;
  pop: PopDef | null;
  mask: Uint8Array | null;
}) {
  const markers = useMemo(
    () => data.channels.flatMap((c, i) => (c.scatter || c.id === "Time" ? [] : [{ id: c.id, i }])),
    [data]
  );
  const all = useMemo(() => markers.map(({ i }) => outline(profile(data, i, clean))), [data, markers, clean]);
  const own = useMemo(
    () => (mask ? markers.map(({ i }) => outline(profile(data, i, mask))) : null),
    [data, markers, mask]
  );
  return (
    <div className="px-2 pb-1">
      {markers.map(({ id }, k) => (
        <div key={id} className="flex items-end gap-2 pt-1 text-xs">
          <span className="w-16 shrink-0 truncate leading-tight" title={id}>
            {id}
          </span>
          <svg
            viewBox={`0 0 ${BINS} ${H}`}
            preserveAspectRatio="none"
            className="h-5 min-w-0 flex-1 border-b"
            role="img"
            aria-label={`${id}: ${pop && own ? `${pop.name} over all events` : "all events"}`}
          >
            <path d={all[k]} className="fill-muted-foreground/25" />
            {pop && own && (
              <path d={own[k]} fill={pop.color} fillOpacity={0.35} stroke={pop.color} vectorEffect="non-scaling-stroke" />
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}
