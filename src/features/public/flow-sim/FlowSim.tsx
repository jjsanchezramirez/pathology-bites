"use client";

import { useEffect, useMemo, useState } from "react";
import { SimPlot } from "./SimPlot";
import { computeMasks, count, loadEvents } from "./gate-math";
import type { CaseDef, EventData, PopDef, Pt } from "./types";

export function FlowSim({ def }: { def: CaseDef }) {
  const [data, setData] = useState<EventData | null>(null);
  const [pops, setPops] = useState<PopDef[]>(def.populations);
  const [show, setShow] = useState<string[]>(def.show);
  const [plots, setPlots] = useState(def.plots);

  useEffect(() => {
    loadEvents(def.dataUrl).then(setData);
  }, [def.dataUrl]);

  const masks = useMemo(() => (data ? computeMasks(data, pops) : null), [data, pops]);
  const shown = useMemo(() => pops.filter((p) => show.includes(p.id)), [pops, show]);
  const owner = useMemo(() => {
    const o = new Uint8Array(data?.n ?? 0);
    if (masks) shown.forEach((p, k) => {
      const m = masks[p.id];
      for (let e = 0; e < o.length; e++) if (m[e]) o[e] = k + 1;
    });
    return o;
  }, [data, masks, shown]);

  if (!data || !masks) return <div className="p-6 text-sm text-muted-foreground">Loading events…</div>;

  const editGate = (id: string, i: number, p: Pt) =>
    setPops((all) => all.map((q) => (q.id === id ? { ...q, poly: q.poly.map((v, k) => (k === i ? p : v)) } : q)));
  const resetGate = (id: string) =>
    setPops((all) => all.map((q) => (q.id === id ? def.populations.find((d) => d.id === id)! : q)));
  const toggle = (id: string) => setShow((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const showGateOn = (p: PopDef) =>
    setPlots((ps) => (ps.some((q) => q.x === p.x && q.y === p.y) ? ps : [...ps.slice(-3), { x: p.x, y: p.y }]));

  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex max-w-[780px] flex-wrap gap-3">
        {plots.map((pl, i) => (
          <SimPlot
            key={i}
            data={data}
            x={pl.x}
            y={pl.y}
            owner={owner}
            shown={shown}
            gates={shown.filter((p) => (p.x === pl.x && p.y === pl.y) || (p.x === pl.y && p.y === pl.x))}
            onAxes={(x, y) => setPlots((ps) => ps.map((q, k) => (k === i ? { x, y } : q)))}
            onGate={editGate}
            onRemove={plots.length > 1 ? () => setPlots((ps) => ps.filter((_, k) => k !== i)) : undefined}
          />
        ))}
      </div>
      <div className="w-[300px] space-y-2 text-sm">
        <div className="font-semibold">{def.title}</div>
        <div className="text-xs text-muted-foreground">
          {data.n.toLocaleString()} events. Tick populations to colour them; everything else stays grey.
        </div>
        {pops.map((p) => {
          const n = count(masks[p.id]);
          const par = p.parent ? count(masks[p.parent]) : data.n;
          const changed = JSON.stringify(p.poly) !== JSON.stringify(def.populations.find((d) => d.id === p.id)!.poly);
          return (
            <div key={p.id} className="rounded-md border p-2">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={show.includes(p.id)} onChange={() => toggle(p.id)} />
                <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                <span className="font-medium">{p.name}</span>
                <span className="ml-auto tabular-nums text-xs">
                  {n.toLocaleString()} · {((100 * n) / par).toFixed(1)}%
                </span>
              </label>
              <div className="mt-1 flex items-center gap-2 pl-6 text-xs text-muted-foreground">
                <button className="underline" onClick={() => showGateOn(p)}>
                  gate on {p.x} × {p.y}
                </button>
                {p.parent && <span>of {pops.find((q) => q.id === p.parent)?.name}</span>}
                {changed && (
                  <button className="ml-auto underline" onClick={() => resetGate(p.id)}>
                    reset
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
