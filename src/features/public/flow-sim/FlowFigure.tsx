"use client";
// The flow cytometry figure on a knowledge base page: a grid of dot plots, a legend and
// a switch that outlines the case's gates. The page captions it. Read-only; gating is done in the viewer.

import { useEffect, useMemo, useRef, useState } from "react";

import { createManifestResolver } from "@/shared/config/r2-manifest";
import { R2_DATA_PUBLIC_URL } from "@/shared/config/r2-public-urls";
import { Switch } from "@/shared/components/ui/switch";

import { computeMasks, ownerOf, treeOrder } from "./gate-math";
import type { FigureConfig, FigureView } from "./page-figures";
import { drawPlot, M } from "./render";
import { extent, fitScale, fitTicks, markerTicks, scaleFor, type Scale } from "./scale";
import type { EventData, PopDef, Pt } from "./types";

// Canvas room kept around the plot box for tick labels, in CSS px.
const TICK_L = 28;
const TICK_B = 18;
const PAD_R = 8;

interface Model {
  data: EventData;
  pops: PopDef[];
  masks: Record<string, Uint8Array>;
  owner: Uint8Array;
  colours: string[];
}

/** A case as published for its figure (dev/resources/flow-sim/publish_flow_figure.mjs). */
async function loadFigure(caseId: string): Promise<{ pops: PopDef[]; data: EventData }> {
  const base = `${R2_DATA_PUBLIC_URL}/data/flow-sim/${caseId}`;
  const { urls } = await createManifestResolver(`${base}/manifest.json`, {
    figure: `${base}/figure.json.br`,
    events: `${base}/events.u16.br`,
  })();
  const get = async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} ${res.status}`);
    return res;
  };
  const [figure, events] = await Promise.all([
    get(urls.figure).then((r) => r.json()),
    get(urls.events).then((r) => r.arrayBuffer()),
  ]);
  return {
    pops: figure.populations,
    data: { n: figure.n, channels: figure.channels, a: new Uint16Array(events) },
  };
}

/** The case, gated. null while loading, "failed" if it can't be read. */
function useModel(config: FigureConfig): Model | null | "failed" {
  const [loaded, setLoaded] = useState<{ pops: PopDef[]; data: EventData } | "failed" | null>(null);
  useEffect(() => {
    let live = true;
    loadFigure(config.caseId).then(
      (figure) => live && setLoaded(figure),
      // The figure says so on the page; there is nothing to retry.
      () => live && setLoaded("failed")
    );
    return () => {
      live = false;
    };
  }, [config.caseId]);

  return useMemo((): Model | null | "failed" => {
    if (loaded === null) return null;
    if (loaded === "failed") return "failed";
    const { pops, data } = loaded;
    const masks = computeMasks(data, pops);
    const shown = treeOrder(pops)
      .map((r) => r.pop)
      .filter((p) => config.legend.some((l) => l.id === p.id));
    return {
      data,
      pops,
      masks,
      owner: ownerOf(data.n, masks, shown),
      colours: shown.map((p) => p.color),
    };
  }, [loaded, config.legend]);
}

function axisOf(data: EventData, id: string, bare: boolean) {
  const i = data.channels.findIndex((c) => c.id === id);
  const channel = data.channels[i];
  const base = channel.scatter ? null : scaleFor("biex");
  const scale = fitScale(base, extent(data.a, data.channels.length, i, [], null));
  const ticks = fitTicks(channel.scatter ? channel.ticks : markerTicks("biex"), base, scale);
  return { i, def: { title: "", ticks: bare ? [] : ticks, scale } };
}

/** Everything in any of the named populations; null (all events) when none are named. */
function union(model: Model, ids: string[] | undefined): Uint8Array | null {
  if (!ids) return null;
  const out = new Uint8Array(model.data.n);
  for (const id of ids) model.masks[id]?.forEach((v, e) => v && (out[e] = 1));
  return out;
}

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Outlines every gate that was drawn on this pair of channels. */
function drawGates(
  g: CanvasRenderingContext2D,
  box: Box,
  view: FigureView,
  scales: { x: Scale; y: Scale },
  pops: PopDef[],
  names: FigureConfig["gates"]
) {
  const at = (v: number, s: Scale) => s.lut[Math.max(0, Math.min(65535, Math.round(v * 65535)))] / 65536;
  g.textBaseline = "bottom";
  g.lineJoin = "round";
  for (const pop of pops) {
    for (const gate of pop.gates) {
      const swapped = gate.x === view.y && gate.y === view.x;
      if (!swapped && !(gate.x === view.x && gate.y === view.y)) continue;
      const poly = gate.poly.map(([u, v]): Pt => (swapped ? [v, u] : [u, v]));
      // Straight edges curve on a remapped axis, so follow each one in small steps.
      const pts = poly.flatMap((a, i) => {
        const b = poly[(i + 1) % poly.length];
        return Array.from({ length: 24 }, (_, j): Pt => {
          const u = a[0] + ((b[0] - a[0]) * j) / 24;
          const v = a[1] + ((b[1] - a[1]) * j) / 24;
          return [box.left + at(u, scales.x) * box.width, box.top + (1 - at(v, scales.y)) * box.height];
        });
      });

      g.save();
      g.beginPath();
      g.rect(box.left, box.top, box.width, box.height);
      g.clip();
      g.beginPath();
      pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py)));
      g.closePath();
      g.strokeStyle = "#0f172a";
      g.lineWidth = 1.25;
      g.stroke();

      const { label = pop.name, corner } = names[pop.id] ?? {};
      const w = g.measureText(label).width;
      const top = pts.reduce((best, p) => (p[1] < best[1] ? p : best));
      let x = Math.max(box.left + 2, Math.min(top[0] - w / 2, box.left + box.width - w - 2));
      let y = Math.max(box.top + 12, top[1] - 2);
      if (corner === "top-left") [x, y] = [box.left + 4, box.top + 14];
      if (corner === "bottom-right")
        [x, y] = [Math.max(...pts.map((p) => p[0])) - w - 5, box.top + box.height - 5];
      g.strokeStyle = "#fff";
      g.lineWidth = 3;
      g.strokeText(label, x, y);
      g.fillStyle = "#0f172a";
      g.fillText(label, x, y);
      g.restore();
    }
  }
}

/** A boxed dot plot; tick numbers and axis names sit outside the box. */
function Plot({
  model,
  view,
  gates,
  picked,
  gating,
  bare,
}: {
  model: Model;
  view: FigureView;
  gates: FigureConfig["gates"];
  picked: string | null;
  gating: boolean;
  /** No tick marks, so the dots get the whole width (phones). */
  bare: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);
  const left = bare ? 2 : TICK_L;
  const below = bare ? 3 : TICK_B;
  const right = bare ? 2 : PAD_R;

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(wrap.current!);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const out = cv.current;
    if (!out || width < 60) return;
    const { data, masks } = model;
    const x = axisOf(data, view.x, bare);
    const y = axisOf(data, view.y, bare);
    const focus = model.pops.find((p) => p.id === picked);

    // drawPlot keeps room for axis names; draw off screen and crop that away.
    const pw = width - left - right;
    const size = pw + M.l + M.r;
    const ph = size - M.t - M.b;
    const full = document.createElement("canvas");
    drawPlot(full, {
      data,
      xi: x.i,
      yi: y.i,
      x: x.def,
      y: y.def,
      source: union(model, view.only),
      owner: model.owner,
      colours: model.colours,
      focus: focus ? masks[focus.id] : null,
      focusColour: focus?.color ?? null,
      big: (view.big ?? []).map((id) => ({
        mask: masks[id],
        colour: model.pops.find((p) => p.id === id)!.color,
      })),
      size,
    });

    const k = full.width / size;
    const height = M.t + ph + below;
    out.width = Math.round(width * k);
    out.height = Math.round(height * k);
    out.style.height = `${height}px`;
    const g = out.getContext("2d")!;
    g.drawImage(full, (M.l - left) * k, 0, width * k, height * k, 0, 0, out.width, out.height);
    g.scale(k, k);
    g.strokeStyle = "#475569";
    g.lineWidth = 1;
    g.strokeRect(left - 0.5, M.t - 0.5, pw + 1, ph + 1);
    if (!gating) return;
    g.font = `600 10px ${getComputedStyle(out).fontFamily}`;
    drawGates(
      g,
      { left, top: M.t, width: pw, height: ph },
      view,
      { x: x.def.scale, y: y.def.scale },
      model.pops,
      gates
    );
  }, [model, view, gates, picked, gating, bare, width, left, below, right]);

  return (
    <div className="flex min-w-0 font-sans text-xs font-medium text-slate-700">
      <span
        className="flex items-center justify-center"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", paddingTop: below }}
      >
        {view.y}
      </span>
      <div className="min-w-0 flex-1">
        <div ref={wrap}>
          <canvas
            ref={cv}
            role="img"
            aria-label={`Flow cytometry dot plot, ${view.x} against ${view.y}`}
            className="block w-full"
          />
        </div>
        <div className="text-center leading-tight" style={{ paddingLeft: left - right }}>
          {view.x}
        </div>
      </div>
    </div>
  );
}

function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return narrow;
}

export function FlowFigure({ config }: { config: FigureConfig }) {
  const model = useModel(config);
  const narrow = useNarrow();
  const [picked, setPicked] = useState<string | null>(null);
  const [gating, setGating] = useState(false);
  // Resting a mouse on a key button previews its highlight; a click keeps it.
  const [hovered, setHovered] = useState<string | null>(null);

  if (model === "failed") return <p>The flow cytometry plots could not be loaded.</p>;
  if (!model) return <div className="min-h-[420px] animate-pulse rounded-md bg-slate-50" aria-hidden />;

  return (
    <div className="not-prose">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {config.views.map((view) => (
          <Plot
            key={`${view.x}-${view.y}`}
            model={model}
            view={view}
            gates={config.gates}
            picked={hovered ?? picked}
            gating={gating}
            bare={narrow}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 font-sans text-xs">
        <span className="text-slate-600 print:hidden">Highlight:</span>
        {config.legend.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setPicked(picked === id ? null : id);
              setHovered(null);
            }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(id)}
            onPointerLeave={() => setHovered(null)}
            aria-pressed={picked === id}
            className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 shadow-sm transition-colors print:border-0 print:bg-transparent print:p-0 print:font-normal print:shadow-none ${
              picked === id
                ? "border-slate-800 bg-slate-100 font-semibold"
                : "border-slate-300 bg-white hover:border-slate-500 hover:bg-slate-50"
            }`}
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: model.pops.find((p) => p.id === id)?.color }}
            />
            {label}
          </button>
        ))}
        <span className="ml-1 flex items-center gap-1.5 text-slate-600">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-400" />
          Other cells
        </span>
        <label className="ml-auto flex cursor-pointer items-center gap-2 print:hidden">
          Show gating
          <Switch checked={gating} onCheckedChange={setGating} />
        </label>
      </div>
    </div>
  );
}
