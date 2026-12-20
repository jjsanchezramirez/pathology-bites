"use client";

import { Fragment, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronRight, PenLine, Wand2, X } from "lucide-react";
import { Popover, PopoverAnchor, PopoverContent } from "@/shared/components/ui/popover";
import { toast } from "@/shared/utils/ui/toast";
import { gateAround } from "./autogate";
import { ancestors } from "./gate-groups";
import { undoKey } from "./history";
import { keysTaken, movePoly, nearestOnOutline, smallestAt } from "./edit-gate";
import { drawPlot, M } from "./render";
import { AxisPicker } from "./AxisPicker";
import { isMap } from "./map-file";
import { fitScale, fitTicks, markerTicks, scaleFor, scaleOf, viewName, type AxisView } from "./scale";
import type { EventData, Gate, PanelDef, PopDef, Pt } from "./types";

/** One axis of a plot: scatter and time are always linear, markers use one of the log scales. */
function axisFor(data: EventData, i: number, views: Record<string, AxisView>, ranges: Ranges | null) {
  const ch = data.channels[i];
  if (!ch) return { title: "", ticks: [], scale: null, view: "" };
  const mode = ch.scatter ? null : scaleOf(views[ch.id]);
  const base = mode ? scaleFor(mode) : null;
  const range = ranges?.[ch.id];
  const scale = range ? fitScale(base, range) : base;
  const ticks = mode ? markerTicks(mode) : ch.ticks;
  return {
    title: ch.id,
    ticks: range ? fitTicks(ticks, base, scale!) : ticks,
    scale,
    view: viewName(views[ch.id], ch.scatter),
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

/** The box around some points. */
function around(pts: Pt[]) {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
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
  /** % of parent, for the label; null on a plot that does not show the parent. */
  pct: number | null;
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
  /** The one gate Delete removes; its population is `selected`. */
  selectedGate: GateRef | null;
  onSelect: (popId: string | null, gi?: number) => void;
  onHover: (popId: string | null) => void;
  /** Replace one gate's polygon (in the gate's own x/y orientation). */
  onGatePoly: (popId: string, gi: number, poly: Pt[]) => void;
  /** A press on a gate: the changes until the next one are one step to undo. */
  onGrab: () => void;
  onDrawn: (poly: Pt[]) => void;
  /** The gate just drawn here, while its name is being asked for. */
  naming: { poly: Pt[]; box: ReactNode; onCancel: () => void } | null;
  onPanel: (p: PanelDef) => void;
  /** The button that enlarges this plot. */
  enlarge: ReactNode;
  /** Absent for automatic plots, which stay as long as their population does. */
  onRemove?: () => void;
  /** What each channel's axes show; absent = the full range. */
  views: Record<string, AxisView>;
  /** Zoomed range of each channel on view "fit". */
  ranges: Ranges | null;
  /** Move a channel to its next view. */
  onNextView: (channel: string) => void;
  /** While editing: the grip that drags this plot to another place in the grid. */
  handle?: ReactNode;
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
/** Radius of a gate's point, and of the area around it that grabs it. */
const POINT = 5;
const GRAB = 10;
/** Text size of a gate's label. */
const LABEL = 10.5;
/**
 * The gates whose labels fit next to each other, largest population first. The others show theirs
 * when pointed at or selected.
 */
function roomFor(gates: PlotGate[], labels: Map<PlotGate, { text: string; x: number; y: number; right: boolean }>) {
  const out = new Set<PlotGate>();
  const taken: { from: number; to: number; y: number }[] = [];
  for (const g of [...gates].sort((a, b) => (b.pct ?? 0) - (a.pct ?? 0))) {
    const { text, x, y, right } = labels.get(g)!;
    const wide = text.length * LABEL * 0.55;
    const [from, to] = right ? [x - wide, x] : [x, x + wide];
    if (taken.some((t) => from < t.to && to > t.from && Math.abs(y - t.y) < LABEL)) continue;
    taken.push({ from, to, y });
    out.add(g);
  }
  return out;
}

/** The plot's padding, which gates past its edge may also use. */
const PAD = 8;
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

  const xAxis = useMemo(() => axisFor(data, xi, props.views, props.ranges), [data, xi, props.views, props.ranges]);
  const yAxis = useMemo(() => axisFor(data, yi, props.views, props.ranges), [data, yi, props.views, props.ranges]);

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
  /** The place under the pointer: inside the axes, or with `past` as far out as a point can be seen. */
  const toU = (e: { clientX: number; clientY: number }, past = false): Pt => {
    const r = svgRef.current!.getBoundingClientRect();
    const lo = past ? POINT - PAD : M.l;
    const px = Math.min(past ? size + PAD - POINT : M.l + pw, Math.max(lo, e.clientX - r.left));
    const py = Math.min(past ? size + PAD - POINT : M.t + ph, Math.max(past ? lo : M.t, e.clientY - r.top));
    const u = (px - M.l) / pw;
    const v = 1 - (py - M.t) / ph;
    return [xAxis.scale?.toStored(u) ?? u, yAxis.scale?.toStored(v) ?? v];
  };

  // Drawing: click adds a point; Enter or clicking the first point closes; Backspace undoes; Esc cancels.
  const finish = () => {
    if (draft && draft.length >= 3) props.onDrawn(draft);
    setDraft(null);
  };
  const undo = () => setDraft((d) => (d ? d.slice(0, -1) : d));
  useEffect(() => {
    if (!draft) return;
    const key = (e: KeyboardEvent) => {
      if (keysTaken(e)) return;
      if (undoKey(e) === "undo" && draft.length) {
        e.preventDefault();
        undo();
      } else if (e.key === "Escape") {
        // Taken: an enlarged plot stays large.
        e.preventDefault();
        setDraft(null);
      }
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
    const p = toU(e, true);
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
    props.onGrab();
    const again = props.selectedGate?.popId === g.pop.id && props.selectedGate.gi === g.gi;
    const swap = g.gate.x !== panel.x;
    drag.current = { popId: g.pop.id, gi: g.gi, swap, poly, vi, from: [e.clientX, e.clientY], moved: false, again };
    props.onSelect(g.pop.id, g.gi);
  };
  const pressPoint = (e: React.PointerEvent, g: PlotGate, pts: Pt[]) => {
    // The areas that grab points overlap when points are close: take the nearest.
    const r = svgRef.current!.getBoundingClientRect();
    const away = pts.map(([u, v]) => Math.hypot(sx(u) - (e.clientX - r.left), sy(v) - (e.clientY - r.top)));
    const vi = away.indexOf(Math.min(...away));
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
    if (draft) return setCursor(toU(e, true));
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.from[0];
    const dy = e.clientY - d.from[1];
    if (!d.moved && Math.hypot(dx, dy) < SLOP) return;
    d.moved = true;
    lastPoint.current.key = "";
    const at = toU(e, true);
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
  /** Wide enough for words on its buttons. */
  const roomy = size >= 230;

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
            {props.handle}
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
              aria-label="Auto"
              title={picking ? "Cancel" : "Click a cluster to gate it automatically"}
              aria-pressed={picking}
              onClick={() => {
                setDraft(null);
                setPicking(!picking);
                props.onSelect(null);
              }}
              className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${picking ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <Wand2 className="h-3 w-3" /> {roomy && "Auto"}
            </button>
            <button
              aria-label="Gate"
              title={draft ? "Cancel (Esc)" : "Draw a gate: click around the cells, then click the first point or press Enter to close it. Backspace takes back a point."}
              onClick={() => {
                setPicking(false);
                setDraft(draft ? null : []);
                props.onSelect(null);
              }}
              className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${draft ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <PenLine className="h-3 w-3" /> {roomy && "Gate"}
            </button>
            {props.enlarge}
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
              {ancestors(props.pops, sourcePop?.id).reverse().map((a) => (
                <Fragment key={a.id}>
                  <button
                    className="truncate text-muted-foreground hover:text-foreground"
                    onClick={() => props.onSelect(a.id)}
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
                onClick={() => sourcePop && props.onSelect(sourcePop.id)}
                onMouseEnter={() => sourcePop && props.onHover(sourcePop.id)}
                onMouseLeave={() => props.onHover(null)}
              >
                {sourcePop?.name ?? "All events"}
              </button>
            </span>
            <span className="-mr-1.5 ml-auto flex">{props.enlarge}</span>
          </>
        )}
      </div>
      <div className="p-2">
      <div ref={wrap} className="relative aspect-square w-full rounded-md bg-white">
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
                className="absolute top-0 left-0 rounded-md"
              />
              {/* Under the gates, so a gate's points near an axis can still be grabbed. */}
              {!draft && !picking && !isMap(panel) && (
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
                  <AxisScale
                    channel={panel.y}
                    view={yAxis.view}
                    onClick={() => props.onNextView(panel.y)}
                    style={{ left: 18, top: M.t, width: M.l - 18, height: ph }}
                  />
                  <AxisScale
                    channel={panel.x}
                    view={xAxis.view}
                    onClick={() => props.onNextView(panel.x)}
                    style={{ left: M.l, top: M.t + ph, width: pw, height: M.b - 18 }}
                  />
                </>
              )}
              <svg
                ref={svgRef}
                width={size}
                height={size}
                // Only the plot area and the gates take the pointer; the rest of it reaches the axes underneath.
                className={`absolute top-0 left-0 touch-none overflow-visible ${draft || picking ? "cursor-crosshair" : "pointer-events-none"}`}
                onPointerDownCapture={() => {
                  onGate.current = false;
                }}
                onClick={onSvgClick}
                onPointerMove={onSvgMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onPointerLeave={() => setCursor(null)}
              >
                <rect x={M.l} y={M.t} width={Math.max(0, pw)} height={Math.max(0, ph)} fill="none" pointerEvents="all" />
                {/* A gate may reach past the axes; its outline stops there, unless it is being edited. */}
                <clipPath id={box}>
                  <rect x={M.l - 2} y={M.t - 2} width={Math.max(0, pw + 4)} height={Math.max(0, ph + 4)} />
                </clipPath>
                <clipPath id={`${box}-past`}>
                  <rect x={-PAD} y={-PAD} width={size + 2 * PAD} height={size + 2 * PAD} />
                </clipPath>
                {(props.showGates || author) &&
                  (() => {
                    const active = gates.some((g) => g.pop.id === props.selected || g.pop.id === props.hovered)
                      ? (props.selected ?? props.hovered)
                      : null;
                    const ordered = active
                      ? [...gates.filter((g) => g.pop.id !== active), ...gates.filter((g) => g.pop.id === active)]
                      : gates;
                    const labelOf = ({ pop, gate, pct }: PlotGate) => {
                      const top = flip(gate.poly, gate.x !== panel.x).reduce((b, p) => (p[1] > b[1] ? p : b));
                      const right = sx(top[0]) > M.l + pw * 0.55;
                      return {
                        text: pop.name + (pct !== null ? ` ${pct.toFixed(1)}%` : ""),
                        x: right ? Math.min(sx(top[0]), M.l + pw - 2) : Math.max(sx(top[0]), M.l) + 4,
                        y: Math.min(Math.max(sy(top[1]) - 4, M.t + 10), M.t + ph - 4),
                        right,
                      };
                    };
                    const labels = new Map(gates.map((g) => [g, labelOf(g)]));
                    const readable = roomFor(gates, labels);
                    return ordered.map((g) => {
                      const { pop, gate, gi } = g;
                      const swap = gate.x !== panel.x;
                      const pts = flip(gate.poly, swap);
                      const label = labels.get(g)!;
                      const inView = ([u, v]: Pt) =>
                        [sx(u), sy(v)].every((p) => p >= -PAD && p <= size + PAD);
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
                            className={draft || picking ? "pointer-events-none" : `pointer-events-auto ${author ? "cursor-move" : "cursor-pointer"}`}
                            onPointerDown={canEdit ? (e) => startDrag(e, g, null, pts) : undefined}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!author) props.onSelect(pop.id);
                            }}
                            onMouseEnter={() => props.onHover(pop.id)}
                            onMouseLeave={() => props.onHover(null)}
                          />
                          {(hot || readable.has(g)) && (
                            <text
                              x={label.x}
                              y={label.y}
                              textAnchor={label.right ? "end" : "start"}
                              fontSize={LABEL}
                              fontWeight={600}
                              fill={pop.color}
                              fillOpacity={dim ? 0.45 : 1}
                              stroke="#fff"
                              strokeOpacity={dim ? 0.5 : 1}
                              strokeWidth={3}
                              paintOrder="stroke"
                              className="pointer-events-none select-none"
                            >
                              {label.text}
                            </text>
                          )}

                          {editable && (
                            <polygon
                              clipPath={`url(#${box}-past)`}
                              points={path(pts, true)}
                              fill="none"
                              stroke={pop.color}
                              strokeOpacity={0.6}
                              strokeWidth={1.5}
                              className="pointer-events-none"
                            />
                          )}
                          {editable && (
                            <polygon
                              clipPath={`url(#${box}-past)`}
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
                            pts.map(([u, v], vi) => inView([u, v]) && (
                              <g key={`v${vi}`} className="pointer-events-auto cursor-grab" onPointerDown={(e) => pressPoint(e, g, pts)}>
                                <circle cx={sx(u)} cy={sy(v)} r={GRAB} fill="transparent" />
                                <circle cx={sx(u)} cy={sy(v)} r={POINT} fill={pop.color} stroke="#fff" strokeWidth={1.5} />
                                <title>{pts.length > 3 ? "Drag to move · double-click to remove" : "Drag to move"}</title>
                              </g>
                            ))}
                        </g>
                      );
                    });
                  })()}
                {props.naming && (
                  <polygon
                    points={path(props.naming.poly, true)}
                    fill="rgba(15,23,42,0.05)"
                    stroke="#0f172a"
                    strokeWidth={1.5}
                    className="pointer-events-none"
                  />
                )}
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
              {props.naming && (
                <Popover open onOpenChange={(o) => !o && props.naming?.onCancel()}>
                  <PopoverAnchor
                    className="pointer-events-none absolute"
                    style={around(props.naming.poly.map(([u, v]) => [sx(u), sy(v)]))}
                  />
                  {/* A click elsewhere must not lose the gate; Escape drops it. */}
                  <PopoverContent side="right" align="start" className="w-60 p-2" onInteractOutside={(e) => e.preventDefault()}>
                    {props.naming.box}
                  </PopoverContent>
                </Popover>
              )}
            </>
          )
        )}
      </div>
      </div>
    </div>
  );
}

/** The tick numbers of an axis: click for its next view. */
function AxisScale({
  channel,
  view,
  onClick,
  style,
}: {
  channel: string;
  view: string;
  onClick: () => void;
  style: React.CSSProperties;
}) {
  return (
    <button
      aria-label={`Change ${channel} view (now ${view})`}
      title={`${channel}: ${view}. Click to change.`}
      onClick={onClick}
      className="absolute cursor-pointer rounded-md hover:bg-slate-900/5"
      style={style}
    />
  );
}
