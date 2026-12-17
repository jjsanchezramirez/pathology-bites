"use client";

import { Fragment, useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronRight, PenLine, Wand2, X } from "lucide-react";
import { toast } from "@/shared/utils/ui/toast";
import { gateAround } from "./autogate";
import { keysTaken, movePoly, nearestOnOutline, smallestAt } from "./edit-gate";
import { drawPlot, M } from "./render";
import { AxisPicker } from "./AxisPicker";
import { fitScale, fitTicks, markerTicks, SCALE_NAME, scaleFor, type ScaleMode } from "./scale";
import type { EventData, Gate, PanelDef, PopDef, Pt } from "./types";

/** One axis of a plot: scatter and time are always linear, markers use one of the log scales. */
function axisFor(data: EventData, i: number, scales: Record<string, ScaleMode>, ranges: Ranges | null) {
  const ch = data.channels[i];
  if (!ch) return { title: "", ticks: [], scale: null, marker: false, mode: null };
  const mode = ch.scatter ? null : (scales[ch.id] ?? "biex");
  const base = mode ? scaleFor(mode) : null;
  const range = ranges?.[ch.id];
  const scale = range ? fitScale(base, range) : base;
  const ticks = mode ? markerTicks(mode) : ch.ticks;
  return {
    title: ch.id,
    ticks: range ? fitTicks(ticks, base, scale!) : ticks,
    scale,
    marker: !!mode,
    mode: mode && SCALE_NAME[mode],
  };
}

/** Points along each edge: a gate's straight edges curve when an axis is remapped. */
function densify(pts: Pt[], closed: boolean): Pt[] {
  const out: Pt[] = [];
  const edges = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < edges; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    for (let k = 0; k < 24; k++) out.push([a[0] + ((b[0] - a[0]) * k) / 24, a[1] + ((b[1] - a[1]) * k) / 24]);
  }
  if (!closed && pts.length) out.push(pts[pts.length - 1]);
  return out;
}

/** Parents of a population, outermost first. */
function ancestors(pops: PopDef[], pop?: PopDef): PopDef[] {
  const out: PopDef[] = [];
  let id = pop?.parent;
  while (id) {
    const p = pops.find((q) => q.id === id);
    if (!p || out.includes(p)) break;
    out.unshift(p);
    id = p.parent;
  }
  return out;
}

/** Stored range (0..1) of each channel that its axis is zoomed to. */
export type Ranges = Record<string, [number, number]>;

export interface GateRef {
  popId: string;
  gi: number;
}

export interface PlotGate {
  pop: PopDef;
  gate: Gate;
  gi: number;
  /** % of parent, for the label. */
  pct: number;
}

interface Props {
  data: EventData;
  panel: PanelDef;
  pops: PopDef[];
  sourcePop?: PopDef;
  sourceMask: Uint8Array | null;
  sourceCount: number;
  owner: Uint8Array;
  colours: string[];
  focus: Uint8Array | null;
  focusColour: string | null;
  big: { mask: Uint8Array; colour: string }[];
  gates: PlotGate[];
  showGates: boolean;
  selected: string | null;
  hovered: string | null;
  author: boolean;
  onToggle: (popId: string) => void;
  /** The one gate Delete removes; its population is `selected`. */
  selectedGate: GateRef | null;
  onSelect: (popId: string | null, gi?: number) => void;
  onHover: (popId: string | null) => void;
  /** Replace one gate's polygon (in the gate's own x/y orientation). */
  onGatePoly: (popId: string, gi: number, poly: Pt[]) => void;
  onDrawn: (poly: Pt[]) => void;
  onPanel: (p: PanelDef) => void;
  /** Absent for automatic plots, which stay as long as their population does. */
  onRemove?: () => void;
  /** Scale of each marker channel; absent = biexponential. */
  scales: Record<string, ScaleMode>;
  /** null = every axis shows its full range. */
  ranges: Ranges | null;
  /** Move a marker channel to its next log scale. */
  onCycleScale: (channel: string) => void;
}

/** A press on a gate that may turn into a drag. */
interface Drag extends GateRef {
  /** The gate's x is this plot's y. */
  swap: boolean;
  /** Points when pressed, as this plot shows them. */
  poly: Pt[];
  /** Point being dragged; null = the whole gate. */
  vi: number | null;
  /** Where it was pressed, on the page. */
  from: Pt;
  moved: boolean;
  /** It was already the selected gate, so a plain click reaches for one lying inside it. */
  again: boolean;
}

/** Pixels the pointer may wobble before a click becomes a drag. */
const SLOP = 3;
const flip = (pts: Pt[], swap: boolean) => (swap ? pts.map(([u, v]) => [v, u] as Pt) : pts);

export function FlowPlot(props: Props) {
  const { data, panel, sourcePop, gates, author } = props;
  const box = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<Drag | null>(null);
  /** This press was on a gate, so the click that ends it is not a click on empty space. */
  const onGate = useRef(false);
  /** Last point pressed, to tell a double-click. */
  const lastPoint = useRef({ key: "", at: 0 });
  const [size, setSize] = useState(0);
  /** On or near the screen. Plots further away are not redrawn until they are. */
  const [visible, setVisible] = useState(false);
  const frame = useRef(0);
  const [draft, setDraft] = useState<Pt[] | null>(null);
  const [cursor, setCursor] = useState<Pt | null>(null);
  /** Waiting for a click on a cluster to gate it automatically. */
  const [picking, setPicking] = useState(false);
  const xi = data.channels.findIndex((c) => c.id === panel.x);
  const yi = data.channels.findIndex((c) => c.id === panel.y);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize(Math.floor(e.contentRect.width)));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "300px" });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const xAxis = useMemo(() => axisFor(data, xi, props.scales, props.ranges), [data, xi, props.scales, props.ranges]);
  const yAxis = useMemo(() => axisFor(data, yi, props.scales, props.ranges), [data, yi, props.scales, props.ranges]);

  useEffect(() => {
    if (!visible || !cv.current || size < 80 || xi < 0 || yi < 0) return;
    drawPlot(cv.current, {
      x: xAxis,
      y: yAxis,
      data,
      xi,
      yi,
      source: props.sourceMask,
      owner: props.owner,
      colours: props.colours,
      focus: props.focus,
      focusColour: props.focusColour,
      big: props.big,
      size,
    });
  }, [
    data,
    xi,
    yi,
    size,
    props.sourceMask,
    props.owner,
    props.colours,
    props.focus,
    props.focusColour,
    props.big,
    xAxis,
    yAxis,
    visible,
  ]);

  const pw = size - M.l - M.r;
  const ph = size - M.t - M.b;
  // Gates are stored in the stored (biexponential) space; these convert to and from the screen.
  const sx = (u: number) => M.l + (xAxis.scale?.toShown(u) ?? u) * pw;
  const sy = (v: number) => M.t + (1 - (yAxis.scale?.toShown(v) ?? v)) * ph;
  const curved = !!(xAxis.scale || yAxis.scale);
  const path = (pts: Pt[], closed: boolean) =>
    (curved ? densify(pts, closed) : pts).map(([u, v]) => `${sx(u)},${sy(v)}`).join(" ");
  const toU = (e: { clientX: number; clientY: number }): Pt => {
    const r = svgRef.current!.getBoundingClientRect();
    const u = Math.min(1, Math.max(0, (e.clientX - r.left - M.l) / pw));
    const v = Math.min(1, Math.max(0, 1 - (e.clientY - r.top - M.t) / ph));
    return [xAxis.scale?.toStored(u) ?? u, yAxis.scale?.toStored(v) ?? v];
  };

  // Drawing: click adds a point; Finish / Enter / clicking the first point closes; Backspace undoes; Esc cancels.
  const finish = () => {
    if (draft && draft.length >= 3) props.onDrawn(draft);
    setDraft(null);
  };
  const undo = () => setDraft((d) => (d ? d.slice(0, -1) : d));
  useEffect(() => {
    if (!draft) return;
    const key = (e: KeyboardEvent) => {
      if (keysTaken(e)) return;
      if (e.key === "Escape") setDraft(null);
      else if (e.key === "Enter") finish();
      else if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        undo();
      }
    };
    // Capture: undoing a point comes before the viewer's own Delete.
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  });
  const onSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (picking) {
      const poly = gateAround(data, xi, yi, props.sourceMask, toU(e));
      if (!poly) return toast.warning("No cluster there. Click in the middle of one.");
      setPicking(false);
      return props.onDrawn(poly);
    }
    if (!draft) {
      if (author && !onGate.current) props.onSelect(null);
      return;
    }
    const p = toU(e);
    if (draft.length >= 3) {
      const [u0, v0] = draft[0];
      if (Math.hypot(sx(u0) - sx(p[0]), sy(v0) - sy(p[1])) < 10) return finish();
    }
    setDraft([...draft, p]);
  };

  // Editing: drag a gate to move it, a point to reshape it, or its line to pull out a new point.
  const startDrag = (e: React.PointerEvent, g: PlotGate, vi: number | null, poly: Pt[]) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    // Leave any name being typed, so Delete means the gate.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    svgRef.current?.setPointerCapture(e.pointerId);
    onGate.current = true;
    const again = props.selectedGate?.popId === g.pop.id && props.selectedGate.gi === g.gi;
    const swap = g.gate.x !== panel.x;
    drag.current = { popId: g.pop.id, gi: g.gi, swap, poly, vi, from: [e.clientX, e.clientY], moved: false, again };
    props.onSelect(g.pop.id, g.gi);
  };
  const pressPoint = (e: React.PointerEvent, g: PlotGate, vi: number, pts: Pt[]) => {
    const key = `${g.pop.id}:${g.gi}:${vi}`;
    const twice = lastPoint.current.key === key && e.timeStamp - lastPoint.current.at < 350;
    lastPoint.current = { key, at: e.timeStamp };
    startDrag(e, g, vi, pts);
    if ((twice || e.shiftKey || e.altKey) && pts.length > 3) {
      drag.current = null;
      lastPoint.current.key = "";
      props.onGatePoly(g.pop.id, g.gi, g.gate.poly.filter((_, j) => j !== vi));
    }
  };
  const pressLine = (e: React.PointerEvent, g: PlotGate, pts: Pt[]) => {
    const r = svgRef.current!.getBoundingClientRect();
    const { index, point } = nearestOnOutline(pts, [e.clientX - r.left, e.clientY - r.top], ([u, v]) => [sx(u), sy(v)]);
    const poly = [...pts.slice(0, index), point, ...pts.slice(index)];
    startDrag(e, g, index, poly);
    if (drag.current) props.onGatePoly(g.pop.id, g.gi, flip(poly, drag.current.swap));
  };
  const onSvgMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draft) return setCursor(toU(e));
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.from[0];
    const dy = e.clientY - d.from[1];
    if (!d.moved && Math.hypot(dx, dy) < SLOP) return;
    d.moved = true;
    lastPoint.current.key = "";
    const at = toU(e);
    const poly =
      d.vi === null
        ? movePoly(d.poly, [dx / pw, -dy / ph], [xAxis.scale, yAxis.scale])
        : d.poly.map((v, j) => (j === d.vi ? at : v));
    // The pointer reports faster than the screen refreshes; recount once per frame, at the latest place.
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => props.onGatePoly(d.popId, d.gi, flip(poly, d.swap)));
  };
  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.moved || d.vi !== null || !d.again || e.type !== "pointerup") return;
    const under = smallestAt(
      gates.map((g) => ({ ref: g, poly: flip(g.gate.poly, g.gate.x !== panel.x) })),
      toU(e)
    );
    if (under) props.onSelect(under.ref.pop.id, under.ref.gi);
  };

  const missing = xi < 0 || yi < 0;

  return (
    <div
      className="overflow-hidden rounded-lg border bg-card text-card-foreground shadow-xs"
      style={sourcePop ? { borderColor: `${sourcePop.color}66` } : undefined}
    >
      {/* Which events this plot shows, tinted with that population's color. */}
      <div
        className="flex h-9 items-center gap-1.5 border-b bg-muted/60 px-3 text-xs"
        style={sourcePop ? { background: `${sourcePop.color}1a` } : undefined}
      >
        {author ? (
          <>
            <select
              aria-label="Events shown"
              value={panel.source ?? ""}
              onChange={(e) => props.onPanel({ ...panel, source: e.target.value || undefined })}
              className="min-w-0 flex-1 truncate rounded bg-transparent text-muted-foreground hover:text-foreground"
            >
              <option value="">All events</option>
              {props.pops.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <button
              title={picking ? "Cancel" : "Click a cluster to gate it automatically"}
              aria-pressed={picking}
              onClick={() => {
                setDraft(null);
                setPicking(!picking);
                props.onSelect(null);
              }}
              className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${picking ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <Wand2 className="h-3 w-3" /> Auto
            </button>
            <button
              title={draft ? "Cancel drawing (Esc)" : "Draw a gate on this plot"}
              onClick={() => {
                setPicking(false);
                setDraft(draft ? null : []);
                props.onSelect(null);
              }}
              className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${draft ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <PenLine className="h-3 w-3" /> Gate
            </button>
            {props.onRemove && (
<button
              title="Remove plot"
              aria-label="Remove plot"
              onClick={props.onRemove}
              className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
)}
          </>
        ) : (
          <>
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: sourcePop?.color ?? "#a3a3a3" }} />
            {/* The gating path, ending in the population shown. */}
            <span className="flex min-w-0 items-center gap-1">
              {sourcePop && (
                <>
                  <span className="shrink-0 text-muted-foreground">All events</span>
                  <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />
                </>
              )}
              {ancestors(props.pops, sourcePop).map((a) => (
                <Fragment key={a.id}>
                  <button
                    className="truncate text-muted-foreground hover:text-foreground"
                    onClick={() => props.onToggle(a.id)}
                    onMouseEnter={() => props.onHover(a.id)}
                    onMouseLeave={() => props.onHover(null)}
                  >
                    {a.name}
                  </button>
                  <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />
                </Fragment>
              ))}
              <button
                className="shrink-0 font-semibold"
                disabled={!sourcePop}
                title={`${props.sourceCount.toLocaleString()} events`}
                onClick={() => sourcePop && props.onToggle(sourcePop.id)}
                onMouseEnter={() => sourcePop && props.onHover(sourcePop.id)}
                onMouseLeave={() => props.onHover(null)}
              >
                {sourcePop?.name ?? "All events"}
              </button>
            </span>
          </>
        )}
      </div>
      <div className="p-2">
      <div ref={wrap} className="relative aspect-square w-full overflow-hidden rounded-md bg-white">
        {missing ? (
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            This tube has no {xi < 0 ? panel.x : panel.y} channel
          </div>
        ) : (
          size > 0 && (
            <>
              <canvas
                ref={cv}
                style={{ width: size, height: size }}
                className="absolute top-0 left-0"
              />
              <svg
                ref={svgRef}
                width={size}
                height={size}
                className={`absolute top-0 left-0 touch-none ${draft || picking ? "cursor-crosshair" : ""}`}
                onPointerDownCapture={() => {
                  onGate.current = false;
                }}
                onClick={onSvgClick}
                onPointerMove={onSvgMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onPointerLeave={() => setCursor(null)}
              >
                {/* A gate may reach past a zoomed axis; its outline stops at the plot's edge. */}
                <clipPath id={box}>
                  <rect x={M.l - 2} y={M.t - 2} width={Math.max(0, pw + 4)} height={Math.max(0, ph + 4)} />
                </clipPath>
                {(props.showGates || author) &&
                  (() => {
                    const active = gates.some((g) => g.pop.id === props.selected || g.pop.id === props.hovered)
                      ? (props.selected ?? props.hovered)
                      : null;
                    const ordered = active
                      ? [...gates.filter((g) => g.pop.id !== active), ...gates.filter((g) => g.pop.id === active)]
                      : gates;
                    return ordered.map((g) => {
                      const { pop, gate, gi, pct } = g;
                      const swap = gate.x !== panel.x;
                      const pts = flip(gate.poly, swap);
                      const top = pts.reduce((b, p) => (p[1] > b[1] ? p : b), pts[0]);
                      const right = sx(top[0]) > M.l + pw * 0.55;
                      const sel = props.selected === pop.id;
                      const hot = sel || props.hovered === pop.id;
                      const dim = !!active && !hot;
                      const canEdit = author && !draft && !picking;
                      const one = props.selectedGate;
                      const picked = one?.popId === pop.id && one.gi === gi;
                      // Points show on the selected gate, or on every gate of a population picked from the list.
                      const editable = canEdit && (one ? picked : sel);
                      return (
                        <g key={`${pop.id}:${gi}`} opacity={dim ? 0.35 : 1}>
                          <polygon
                            clipPath={`url(#${box})`}
                            points={path(pts, true)}
                            fill={pop.color}
                            fillOpacity={sel ? 0.12 : hot ? 0.08 : 0.03}
                            stroke={pop.color}
                            strokeOpacity={dim ? 0.45 : 0.95}
                            strokeWidth={picked ? 3 : sel ? 2.25 : 1.5}
                            className={draft || picking ? "pointer-events-none" : author ? "cursor-move" : "cursor-pointer"}
                            onPointerDown={canEdit ? (e) => startDrag(e, g, null, pts) : undefined}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!author) props.onSelect(pop.id);
                            }}
                            onMouseEnter={() => props.onHover(pop.id)}
                            onMouseLeave={() => props.onHover(null)}
                          />
                          <text
                            x={right ? Math.min(sx(top[0]), M.l + pw - 2) : sx(top[0]) + 4}
                            y={Math.max(sy(top[1]) - 4, M.t + 10)}
                            textAnchor={right ? "end" : "start"}
                            fontSize={10.5}
                            fontWeight={600}
                            fill={pop.color}
                            fillOpacity={dim ? 0.45 : 1}
                            stroke="#fff"
                            strokeOpacity={dim ? 0.5 : 1}
                            strokeWidth={3}
                            paintOrder="stroke"
                            className="pointer-events-none select-none"
                          >
                            {pop.name} {pct.toFixed(1)}%
                          </text>

                          {editable && (
                            <polygon
                              clipPath={`url(#${box})`}
                              points={path(pts, true)}
                              fill="none"
                              stroke="transparent"
                              strokeWidth={12}
                              pointerEvents="stroke"
                              className="cursor-copy"
                              onPointerDown={(e) => pressLine(e, g, pts)}
                            >
                              <title>Press and drag to add a point</title>
                            </polygon>
                          )}
                          {editable &&
                            pts.map(([u, v], vi) => (
                              <circle
                                key={`v${vi}`}
                                cx={sx(u)}
                                cy={sy(v)}
                                r={5}
                                fill={pop.color}
                                stroke="#fff"
                                strokeWidth={1.5}
                                className="cursor-grab"
                                onPointerDown={(e) => pressPoint(e, g, vi, pts)}
                              >
                                <title>{pts.length > 3 ? "Drag to move · double-click to remove" : "Drag to move"}</title>
                              </circle>
                            ))}
                        </g>
                      );
                    });
                  })()}
                {draft && (
                  <g className="pointer-events-none">
                    <polyline
                      points={path([...draft, ...(cursor ? [cursor] : [])], false)}
                      fill="rgba(15,23,42,0.05)"
                      stroke="#0f172a"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                    />
                    {draft.map(([u, v], i) => (
                      <circle
                        key={i}
                        cx={sx(u)}
                        cy={sy(v)}
                        r={i === 0 && draft.length >= 3 ? 6 : 3.5}
                        fill={i === 0 && draft.length >= 3 ? "#fff" : "#0f172a"}
                        stroke="#0f172a"
                        strokeWidth={2}
                      />
                    ))}
                  </g>
                )}
              </svg>
              {!draft && !picking && (
                <>
                  <AxisPicker
                    side="right"
                    label="Y axis"
                    data={data}
                    value={panel.y}
                    onChange={(y) => props.onPanel({ ...panel, y })}
                    style={{ left: 0, top: M.t, width: 18, height: ph }}
                  />
                  <AxisPicker
                    side="top"
                    label="X axis"
                    data={data}
                    value={panel.x}
                    onChange={(x) => props.onPanel({ ...panel, x })}
                    style={{ left: M.l, top: size - 18, width: pw, height: 18 }}
                  />
                  {yAxis.marker && (
                    <AxisScale
                      channel={panel.y}
                      mode={yAxis.mode}
                      onClick={() => props.onCycleScale(panel.y)}
                      style={{ left: 18, top: M.t, width: M.l - 18, height: ph }}
                    />
                  )}
                  {xAxis.marker && (
                    <AxisScale
                      channel={panel.x}
                      mode={xAxis.mode}
                      onClick={() => props.onCycleScale(panel.x)}
                      style={{ left: M.l, top: M.t + ph, width: pw, height: M.b - 18 }}
                    />
                  )}
                </>
              )}
            </>
          )
        )}
      </div>
      {draft && (
        <div className="mt-1 flex items-center gap-1 rounded-md border bg-muted/40 p-1 text-[11px]">
          <span className="flex-1 px-1 text-muted-foreground">
            {draft.length === 0
              ? "Click to place points"
              : draft.length < 3
                ? `${draft.length} point${draft.length > 1 ? "s" : ""}, keep clicking`
                : `${draft.length} points`}
          </span>
          <button
            onClick={undo}
            disabled={!draft.length}
            className="rounded px-1.5 py-0.5 hover:bg-muted disabled:opacity-40"
            title="Remove the last point (Backspace)"
          >
            Undo
          </button>
          <button
            onClick={() => setDraft(null)}
            className="rounded px-1.5 py-0.5 hover:bg-muted"
            title="Cancel (Esc)"
          >
            Cancel
          </button>
          <button
            onClick={finish}
            disabled={draft.length < 3}
            className="rounded bg-primary px-2 py-0.5 font-medium text-primary-foreground disabled:opacity-40"
            title="Close the gate (Enter, or click the first point)"
          >
            Done
          </button>
        </div>
      )}
      </div>
    </div>
  );
}

/** The tick numbers of a marker axis: tap to change scale. */
function AxisScale({
  channel,
  mode,
  onClick,
  style,
}: {
  channel: string;
  mode: string | null;
  onClick: () => void;
  style: React.CSSProperties;
}) {
  return (
    <button
      aria-label={`Change ${channel} scale (now ${mode})`}
      title={`Scale: ${mode}. Tap to change.`}
      onClick={onClick}
      className="absolute cursor-pointer rounded-md hover:bg-slate-900/5"
      style={style}
    />
  );
}
