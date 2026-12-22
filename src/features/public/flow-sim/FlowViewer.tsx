"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Combine, GripVertical, Layers, Plus, Trash2, WandSparkles } from "lucide-react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "@/shared/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { toast } from "@/shared/utils/ui/toast";
import { autoSteps, type AutoGating } from "./auto-groups";
import { CleanupList } from "./CleanupList";
import { flowDataUrl } from "./data-url";
import { keysTaken } from "./edit-gate";
import { History, undoKey } from "./history";
import { comboParent, newId, pickFor, placeCombos } from "./combine";
import { ComboForm, comboName, type ComboDraft } from "./ComboForm";
import { addTrim, ancestors, flipTrim, removeGate, widen } from "./gate-groups";
import { gateWords, logicLine } from "./gate-words";
import { cutoffs, median } from "./phenotype";
import { NameGate, type Pending } from "./NameGate";
import { suggestNames } from "./gate-names";
import { deleteFlowTube, FlowConflict, tubeNumber } from "./library";
import { lightChainPanels } from "./light-chains";
import { colorFor, recolored, spareColor, withLineageColors } from "./palette";
import { nextLook } from "./dot-cycle";
import { FlowPlot, type GateRef, type PlotGate, type Ranges } from "./FlowPlot";
import { MapPlot } from "./MapPlot";
import { MarkerProfile } from "./MarkerProfile";
import { Enlarge, gridOf, PerRow, usePerRow } from "./PlotSize";
import { PopulationTree } from "./PopulationTree";
import { moveKeyed, movePlot } from "./plot-order";
import { fitDraft, readSavedCase } from "./saved-case";
import { extent, nextView, type AxisView } from "./scale";
import { cleanMask, computeMasks, count, loadEvents, ownerOf, subtree, treeOrder } from "./gate-math";
import type { CaseDef, Combo, EventData, Gate, PanelDef, PopDef, Pt, TubeDef } from "./types";
import { isMap, MAP_PANEL, withMap } from "./map-file";
import { useMap } from "./use-map";

const draftKey = (id: string) => `flow-sim:draft:${id}`;
/** An unsaved edit, kept in this browser with the saved version it started from. */
interface Draft {
  base: string | null;
  case: CaseDef;
}
const readDraft = (id: string): Draft | CaseDef | null => {
  try {
    return JSON.parse(localStorage.getItem(draftKey(id)) ?? "null");
  } catch {
    return null;
  }
};
/** What an undo goes back to. */
interface Step {
  work: CaseDef;
  axes: Record<string, PanelDef>;
  tube: string;
}
/** The saved case, next to its event data. */
const savedUrl = (id: string) => flowDataUrl(`/data/flow-sim/${id}/case.json`);
/** Colors the events the cleanup gates remove, while those gates are shown. */
const REMOVED: PopDef = { id: "cleanup:removed", name: "Removed", color: "#e11d48", gates: [] };
const NO_GATES: PopDef[] = [];
const NO_FOLDS = new Set<string>();
/** Color of a combination while it is being made. */
const COMBINED = "#1a4dff";
const DRAFT = "combination being made";
/** Looks of the buttons that add a plot. */
const ADD = "flex flex-1 flex-col items-center justify-center gap-1 rounded-lg hover:bg-muted hover:text-foreground";
/** And of those over the list of populations. */
const HEAD =
  "flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-normal text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none";
/** Share of all events below which a population gets big dots. */
const SMALL = 0.01;
const perTube = (c: CaseDef, f: (t: TubeDef) => string[]) => Object.fromEntries(c.tubes.map((t) => [t.id, f(t)]));
/** Populations highlighted by hand, as saved. */
const brightOf = (t: TubeDef) => [...t.populations, ...(t.cleanup ?? [])].filter((p) => p.big === true).map((p) => p.id);

export function FlowViewer({
  def,
  initialTube = 0,
  picker,
  back,
  onTitle,
  onTubeDeleted,
  local = false,
}: {
  def: CaseDef;
  initialTube?: number;
  /** Case chooser shown in the header. */
  picker?: ReactNode;
  /** Link shown before the case chooser. */
  back?: ReactNode;
  /** Called with the title after a save. */
  onTitle?: (title: string) => void;
  onTubeDeleted?: (tube: string) => void;
  /**
   * The visitor's own files, read on their computer: always editable, and nothing is loaded from
   * or saved to the library, not even a draft.
   */
  local?: boolean;
}) {
  const [base, setBase] = useState<CaseDef>(() => withLineageColors(def));
  const [work, setWork] = useState<CaseDef>(() => withLineageColors(def));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  // The saved version these edits started from: null = never saved, undefined = not loaded, so no editing yet.
  const [version, setVersion] = useState<string | null | undefined>(undefined);
  /** Set when the case turns out to have been saved elsewhere: the version it is at now. */
  const [conflict, setConflict] = useState<{ version: string | null } | null>(null);
  const [reload, setReload] = useState(0);
  const [ti, setTi] = useState(() => Math.min(initialTube, def.tubes.length - 1));
  const [cache, setCache] = useState<Record<string, EventData>>({});
  const [show, setShow] = useState<Record<string, string[]>>(() => perTube(def, (t) => t.show));
  /** Highlighted by hand: kept, like the colors on, until the case is saved. */
  const [bright, setBright] = useState<Record<string, string[]>>(() => perTube(def, brightOf));
  const [selected, setSelected] = useState<string | null>(null);
  /** The one gate Delete removes, once it has been clicked. */
  const [gateSel, setGateSel] = useState<GateRef | null>(null);
  /** Populations folded in the list, by tube. A way of looking at it, not saved with the case. */
  const [folded, setFolded] = useState<Record<string, Set<string>>>({});
  /** A combined population being put together in the list. */
  const [combo, setCombo] = useState<ComboDraft | null>(null);
  const select = (id: string | null, gi?: number) => {
    setSelected(id);
    // Picked on a plot: its row may be folded away.
    const above = id ? ancestors(pops, id).map((p) => p.id) : [];
    if (above.some((a) => folds.has(a)))
      setFolded((f) => ({ ...f, [tube.id]: new Set([...folds].filter((x) => !above.includes(x))) }));
    setGateSel(id !== null && gi !== undefined ? { popId: id, gi } : null);
  };
  const [hovered, setHovered] = useState<string | null>(null);
  const undoToast = useRef<string | number | null>(null);
  // Redrawing every plot waits until the pointer rests, so sweeping across the list stays smooth.
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setPreview(hovered), 70);
    return () => clearTimeout(t);
  }, [hovered]);
  const [showGates, setShowGates] = useState(false);
  /** The cleanup gates are on view, with the events they remove. */
  const [showCleanup, setShowCleanup] = useState(false);
  const [author, setAuthor] = useState(local);
  const [perRow, setPerRow] = usePerRow();
  /** The plot that fills the space of all of them. */
  const [enlarged, setEnlarged] = useState<{ tube: string; at: number } | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  /** Asking whether to throw away every unsaved change. */
  const [discarding, setDiscarding] = useState(false);
  /** Asking whether to delete the tube on screen. */
  const [dropping, setDropping] = useState(false);
  const [deleting, setDeleting] = useState(false);
  // Viewing choices, never saved with the case: what each channel's axes show, and channels a student has switched.
  const [views, setViews] = useState<Record<string, AxisView>>({});
  const [axes, setAxes] = useState<Record<string, PanelDef>>({});
  /** The range each fitted axis was given. Kept, so that editing and the cleanup gates never move the events. */
  const held = useRef(new Map<string, [number, number]>());
  const toNextView = (id: string) => {
    for (const key of held.current.keys()) if (JSON.parse(key)[0] === id) held.current.delete(key);
    setViews((v) => ({ ...v, [id]: nextView(v[id], !!data?.channels.find((c) => c.id === id)?.scatter) }));
  };

  /** Ctrl/Cmd+Z: the case and its switched axes before each edit, and the tube it was made on. */
  const history = useRef(new History<Step>());
  const grabs = useRef(0);

  const open = (c: CaseDef) => {
    held.current.clear();
    history.current.clear();
    setWork(c);
    setTi((i) => Math.min(i, c.tubes.length - 1));
    setShow(perTube(c, (t) => t.show));
    setBright(perTube(c, brightOf));
  };

  // The saved case, then any unsaved draft (edits survive reloads until saved or discarded).
  useEffect(() => {
    if (local) return setVersion(null);
    let live = true;
    (async () => {
      const r = await fetch(savedUrl(def.id), { cache: "no-store" });
      if (!r.ok && r.status !== 404) throw new Error(String(r.status));
      const saved: CaseDef | null = r.ok ? await r.json() : null;
      if (!live) return;
      let from = saved ? r.headers.get("X-Flow-Version") : null;
      if (saved) {
        setBase(readSavedCase(saved));
        open(readSavedCase(saved));
      }
      const draft = readDraft(def.id);
      if (draft) {
        if ("case" in draft) from = draft.base;
        // Fitted to the case as saved (or as listed, if never saved): tubes deleted since go.
        open(fitDraft(readSavedCase("case" in draft ? draft.case : draft), saved ? readSavedCase(saved) : def));
        setDirty(true);
      }
      setVersion(from);
    })().catch(() => live && toast.error("The saved gates could not be loaded. Reload the page before editing."));
    return () => {
      live = false;
      // An Undo belongs to the edits it came from, not to another case or a discarded draft.
      if (undoToast.current !== null) toast.dismiss(undoToast.current);
      undoToast.current = null;
    };
    // Loaded once per case: a new def object for the same case must not reload it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def.id, reload]);
  useEffect(() => {
    if (dirty && version !== undefined && !local)
      localStorage.setItem(draftKey(def.id), JSON.stringify({ base: version, case: work } satisfies Draft));
  }, [work, dirty, version, def.id, local]);

  const latest = useRef(work);
  latest.current = work;
  const latestAxes = useRef(axes);
  latestAxes.current = axes;
  const tube = work.tubes[ti];
  const events = cache[tube.id];
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (cache[tube.id]) return;
    let live = true;
    setFailed(false);
    loadEvents(tube.dataUrl)
      .then((d) => live && setCache((c) => ({ ...c, [tube.id]: d })))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [tube.id, tube.dataUrl, cache]);

  const pops = tube.populations;
  const folds = folded[tube.id] ?? NO_FOLDS;
  const cleanup = tube.cleanup ?? NO_GATES;
  // The time gate works unseen: it has no row, plot or outline.
  const listed = useMemo(() => cleanup.filter((p) => !p.gates.some((g) => [g.x, g.y].includes("Time"))), [cleanup]);
  const allPops = useMemo(() => [...pops, ...cleanup], [pops, cleanup]);
  const rows = useMemo(() => treeOrder(pops), [pops]);
  const clean = useMemo(() => (events ? cleanMask(events, cleanup) : null), [events, cleanup]);
  const hasMap = tube.panels.some(isMap);
  const onMap = useMemo(() => pops.filter((p) => p.gates.some(isMap)), [pops]);
  /** The tube waiting for its map, to be gated automatically. */
  const [auto, setAuto] = useState<string | null>(null);
  /** How far Auto has got, while it gates the groups it found. */
  const [gating, setGating] = useState<{ done: number; of: number } | null>(null);
  const tubeNow = useRef(tube.id);
  tubeNow.current = tube.id;
  const map = useMap(tube, hasMap || onMap.length > 0 || auto === tube.id, events, clean, local);
  // The visitor's work is kept nowhere, so leaving the page asks first.
  const anyGates = work.tubes.some((t) => t.populations.length > 0);
  useEffect(() => {
    if (!local || !anyGates) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [local, anyGates]);
  const places = map.state.status === "ready" ? map.state.map : null;
  const data = useMemo(() => (events && places ? withMap(events, places) : events), [events, places]);
  const [masks, untrimmed] = useMemo(() => {
    if (!data) return [null, {} as Record<string, Uint8Array>];
    const before: Record<string, Uint8Array> = {};
    const all = {
      ...computeMasks(data, pops, clean, before),
      ...computeMasks(data, cleanup),
      ...(clean ? { [REMOVED.id]: clean.map((v) => 1 - v) } : {}),
    };
    return [all, before];
  }, [data, pops, cleanup, clean]);
  /** What a plot of a population shows: its cells before its trims, so they can be seen and moved. */
  const shownOf = (id: string) => untrimmed[id] ?? masks?.[id] ?? null;
  /** Events that count: those the cleanup gates leave. */
  const total = useMemo(() => (clean ? count(clean) : (data?.n ?? 0)), [clean, data]);
  const opened = showCleanup && listed.length > 0;
  /** No count yet for a population gated on a map that isn't there. */
  const counts = useMemo(() => {
    const unknown = new Set(places ? [] : onMap.flatMap((p) => [...subtree(pops, p.id)]));
    return Object.fromEntries(Object.entries(masks ?? {}).flatMap(([k, m]) => (unknown.has(k) ? [] : [[k, count(m)]])));
  }, [masks, places, onMap, pops]);
  // The case's own plots, then a kappa/lambda plot for each B cell or plasma cell population.
  // While the cleanup gates are shown, each of them has a plot to be seen and edited on.
  const panels = useMemo(() => {
    const own = [...tube.panels, ...(data ? lightChainPanels(pops, tube.panels, data.channels.map((c) => c.id)) : [])];
    const missing = opened
      ? listed.flatMap((p) => p.gates).filter((g) => !own.some((pl) => !pl.source && samePlot(g, pl)))
      : [];
    return [...own, ...missing.map(({ x, y }): PanelDef => ({ x, y }))];
  }, [tube.panels, pops, data, opened, listed]);
  const large = enlarged?.tube === tube.id && enlarged.at < panels.length ? enlarged.at : null;
  // Back among the others, a plot that was large is still the one on screen.
  const wasLarge = useRef<number | null>(null);
  useLayoutEffect(() => {
    const cell = document.getElementById(`flow-plot-${large ?? wasLarge.current}`);
    if (cell) cell.scrollIntoView({ block: large === null ? "center" : "start" });
    wasLarge.current = large;
  }, [large]);
  // An axis on view "fit" zooms to the events its plot shows, plus the gates drawn there.
  // The range is worked out once and then held, until the axis is fitted again.
  const ranges = useMemo<(Ranges | null)[]>(() => {
    if (!data || !masks) return [];
    return panels.map((saved, i) => {
      const pl = axes[`${tube.id}:${i}`] ?? saved;
      const fitted = [pl.x, pl.y].filter((id) => views[id] === "fit");
      if (!fitted.length) return null;
      const own = pops.flatMap((p) =>
        p.gates.filter((g) => (g.trim ? p.id === pl.source : p.parent === pl.source))
      );
      return Object.fromEntries(
        fitted.flatMap((id) => {
          const key = JSON.stringify([id, tube.id, pl.x, pl.y, pl.source]);
          const known = held.current.get(key);
          if (known) return [[id, known]];
          const ci = data.channels.findIndex((c) => c.id === id);
          if (ci < 0) return [];
          const corners = own.flatMap((g) =>
            g.poly.flatMap(([u, v]) => [...(g.x === id ? [u] : []), ...(g.y === id ? [v] : [])])
          );
          const mask = pl.source ? (untrimmed[pl.source] ?? masks[pl.source] ?? null) : null;
          const range = extent(data.a, data.channels.length, ci, corners, mask);
          held.current.set(key, range);
          return [[id, range]];
        })
      );
    });
  }, [data, masks, untrimmed, views, pops, tube.id, panels, axes]);
  /** Where each axis divides its events, for naming gates: a marker's cutoff, a scatter channel's middle. */
  const dividers = useMemo(() => {
    if (!data) return null;
    const cuts = cutoffs(data, clean);
    return Object.fromEntries(
      data.channels.map((c, i) => [c.id, c.scatter ? median(data, i, clean) : (cuts[c.id]?.at ?? null)])
    ) as Record<string, number | null>;
  }, [data, clean]);
  const logic = useMemo(() => {
    if (!dividers || !data) return {};
    const scatter = new Set(data.channels.filter((c) => c.scatter).map((c) => c.id));
    const words = (g: Gate) => gateWords(g, (id) => dividers[id] ?? null, (id) => scatter.has(id));
    return Object.fromEntries(
      pops.filter((p) => p.gates.length > 1).map((p) => [p.id, logicLine(p.gates, p.gates.map(words))])
    );
  }, [pops, dividers, data]);
  const tubeShow = useMemo(() => show[tube.id] ?? [], [show, tube.id]);
  const tubeBright = useMemo(() => bright[tube.id] ?? [], [bright, tube.id]);
  /** Too small to see among the rest, so drawn with big dots whenever shown (unless set not to be). */
  const tinyIds = useMemo(
    () => new Set(pops.filter((p) => p.big !== false && total > 0 && counts[p.id] < SMALL * total).map((p) => p.id)),
    [pops, counts, total]
  );
  /** Drawn with big dots: highlighted by hand, or too small to see. */
  const bigIds = useMemo(() => new Set([...tinyIds, ...tubeBright]), [tinyIds, tubeBright]);
  const big = useMemo(
    () =>
      masks
        ? rows
            .filter((r) => tubeShow.includes(r.pop.id) && bigIds.has(r.pop.id))
            .map((r) => ({ mask: masks[r.pop.id], colour: r.pop.color }))
        : [],
    [rows, masks, tubeShow, bigIds]
  );
  const shown = useMemo(
    () => [...(opened ? [REMOVED] : []), ...rows.map((r) => r.pop).filter((p) => tubeShow.includes(p.id))],
    [rows, tubeShow, opened]
  );
  const owner = useMemo(() => (data && masks ? ownerOf(data.n, masks, shown) : null), [data, masks, shown]);
  const colours = useMemo(() => shown.map((p) => p.color), [shown]);
  // Hover previews one population (everything else fades).
  // A combination being made shows what it takes in so far.
  const draft = useMemo<PopDef | null>(
    () =>
      combo && combo.in.length + combo.out.length
        ? { id: DRAFT, name: comboName(pops, combo), color: COMBINED, gates: [], combo, parent: comboParent(pops, combo) }
        : null,
    [combo, pops]
  );
  const draftMask = useMemo(
    () => (data && draft ? computeMasks(data, [...pops, draft], clean)[DRAFT] : null),
    [data, draft, pops, clean]
  );
  const focusPop = draft ?? allPops.find((p) => p.id === preview) ?? null;
  const focus = draft ? draftMask : focusPop && masks ? masks[focusPop.id] : null;
  /** The population the marker curves are about: the one pointed at, else the one selected. */
  const profiled = focusPop ?? allPops.find((p) => p.id === selected) ?? null;
  const profiledMask = draft ? draftMask : profiled && masks ? masks[profiled.id] : null;
  const selCleanup = cleanup.some((p) => p.id === selected);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  /** A plot dropped on another place: the case's own plots reorder; automatic plots stay at the end. */
  const onPlotDrop = ({ active, over }: DragEndEvent) => {
    if (!over) return;
    const own = tube.panels.length;
    const from = Number(String(active.id).slice(5));
    const to = Math.min(Number(String(over.id).slice(5)), own - 1);
    if (from === to || from >= own) return;
    setAxes((a) => moveKeyed(a, tube.id, from, to));
    edit((t) => ({ ...t, panels: movePlot(t.panels, from, to) }));
  };
  const removePlot = (i: number) => {
    setEnlarged(null);
    // Plots after this one move up a place, and their switched axes with them.
    setAxes((a) =>
      Object.fromEntries(
        Object.entries(a).flatMap(([k, v]) => {
          const [id, at] = [k.slice(0, k.lastIndexOf(":")), Number(k.slice(k.lastIndexOf(":") + 1))];
          if (id !== tube.id || at < i) return [[k, v]];
          return at === i ? [] : [[`${id}:${at - 1}`, v]];
        })
      )
    );
    edit((t) => ({ ...t, panels: t.panels.filter((_, k) => k !== i) }));
  };
  /** Remember the case as it is, before changing it. Changes under one key are undone together. */
  const remember = (key?: string) =>
    history.current.record({ work: latest.current, axes: latestAxes.current, tube: tube.id }, key);
  const edit = (fn: (t: TubeDef) => TubeDef, key?: string) => {
    remember(key);
    setWork((w) => ({ ...w, tubes: w.tubes.map((t, i) => (i === ti ? fn(t) : t)) }));
    setDirty(true);
  };
  const editPop = (id: string, fn: (p: PopDef) => PopDef, key?: string) =>
    edit((t) => {
      const each = (list: PopDef[]) => list.map((p) => (p.id === id ? fn(p) : p));
      return { ...t, populations: each(t.populations), ...(t.cleanup ? { cleanup: each(t.cleanup) } : {}) };
    }, key);
  /** One step back or forward, showing the tube it happened on. */
  const step = (way: "undo" | "redo") => {
    const to = history.current[way]({ work: latest.current, axes: latestAxes.current, tube: tube.id });
    if (!to) return;
    // Its Undo button would now put back something that is already there.
    if (undoToast.current !== null) toast.dismiss(undoToast.current);
    undoToast.current = null;
    setWork(to.work);
    setAxes(to.axes);
    setDirty(true);
    const at = to.work.tubes.findIndex((t) => t.id === to.tube);
    if (at >= 0) setTi(at);
    const t = to.work.tubes[at];
    const pop = [...(t?.populations ?? []), ...(t?.cleanup ?? [])].find((p) => p.id === selected);
    if (!pop) select(null);
    else if (gateSel && !pop.gates[gateSel.gi]) select(pop.id);
  };
  const toggle = (id: string) =>
    setShow((s) => ({ ...s, [tube.id]: tubeShow.includes(id) ? tubeShow.filter((x) => x !== id) : [...tubeShow, id] }));
  /** Picked by name. A reader sees it colored at once; while editing, colors stay as they were set. */
  const pick = (id: string | null) => {
    select(id);
    if (id && !author && !tubeShow.includes(id)) toggle(id);
  };
  const setAll = (on: boolean) => {
    setShow((s) => ({ ...s, [tube.id]: on ? pops.map((p) => p.id) : [] }));
    if (!on) setBright((b) => ({ ...b, [tube.id]: [] }));
  };
  /** One click on a population's dot: show it, then highlight it, then hide it. */
  const cycle = (id: string) => {
    const now = { shown: tubeShow.includes(id), bright: tubeBright.includes(id) };
    const next = nextLook(now, tinyIds.has(id));
    if (next.shown !== now.shown) toggle(id);
    if (next.bright !== now.bright)
      setBright((b) => {
        const list = (b[tube.id] ?? []).filter((x) => x !== id);
        return { ...b, [tube.id]: next.bright ? [...list, id] : list };
      });
  };

  const onGatePoly = (id: string, gi: number, poly: Pt[]) =>
    editPop(id, (q) => ({ ...q, gates: q.gates.map((g, k) => (k === gi ? { ...g, poly } : g)) }), `drag:${grabs.current}`);

  /** Refine a population: a gate every one of its cells must also pass. */
  const trim = (id: string, gate: Gate) => {
    const pop = pops.find((p) => p.id === id);
    if (!pop || pop.combo || !data) return;
    const next = { ...pop, gates: addTrim(pop.gates, gate) };
    const after = count(computeMasks(data, pops.map((p) => (p.id === id ? next : p)), clean)[id] ?? new Uint8Array());
    editPop(id, () => next);
    select(id, next.gates.length - 1);
    offerUndo(`Refined ${pop.name}: ${(counts[id] ?? 0).toLocaleString()} → ${after.toLocaleString()}`, () =>
      editPop(id, (p) => ({ ...p, gates: p.gates.slice(0, -1) }))
    );
  };

  const addPop = (pop: PopDef) => {
    edit((t) => ({ ...t, populations: [...t.populations, pop] }));
    setShow((s) => ({ ...s, [tube.id]: [...(s[tube.id] ?? []), pop.id] }));
    select(pop.id, pop.gates.length ? 0 : undefined);
  };

  /** Auto, group by group, letting the page draw in between: it takes a few seconds. */
  const runAuto = async () => {
    if (!data) return setAuto(null);
    const from = tube.id;
    const steps = autoSteps(data, clean, pops);
    let result: AutoGating;
    for (;;) {
      const r = steps.next();
      if (r.done) {
        result = r.value;
        break;
      }
      setGating(r.value as { done: number; of: number });
      await new Promise((go) => setTimeout(go, 0));
      if (tubeNow.current !== from) {
        setGating(null);
        return setAuto(null);
      }
    }
    setGating(null);
    setAuto(null);
    const { pops: made, match, missed } = result;
    const poor = missed.length
      ? ` Not added, as no ordinary plots find ${missed.length > 1 ? "them" : "it"}: ${missed.map((m) => `${m.name} (${Math.round(100 * m.match)}%)`).join(", ")}.`
      : "";
    if (!made.length)
      return void (missed.length ? toast.info(poor.trim()) : toast.info("Every group on the UMAP already has a population."));
    const ids = new Set(made.map((p) => p.id));
    // Each gate needs a plot with its two channels, of the events it is drawn on.
    const added: PanelDef[] = [];
    for (const p of made)
      for (const g of p.gates) {
        const source = home(p, g);
        if (![...panels, ...added].some((pl) => pl.source === source && samePlot(g, pl)))
          added.push({ x: g.x, y: g.y, ...(source ? { source } : {}) });
      }
    edit((t) => ({ ...t, populations: [...t.populations, ...made], panels: [...t.panels, ...added] }));
    setShow((s) => ({ ...s, [tube.id]: [...(s[tube.id] ?? []), ...ids] }));
    const worst = Math.min(...made.map((p) => match[p.id]));
    const what = made.length > 1 ? `Added ${made.length} populations` : "Added 1 population";
    offerUndo(`${what}, matching their UMAP groups ${Math.round(100 * worst)}% or better.${poor} Check before saving.`, () =>
      edit((t) => {
        const gone = new Set([...ids].flatMap((id) => [...subtree(t.populations, id)]));
        return {
          ...t,
          populations: t.populations.filter((p) => !gone.has(p.id)),
          panels: t.panels
            .filter((pl) => !added.includes(pl))
            .map((pl) => (pl.source && gone.has(pl.source) ? { ...pl, source: undefined } : pl)),
        };
      })
    );
  };
  const autoNow = auto === tube.id && author && places !== null;
  useEffect(() => {
    if (autoNow) runAuto();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the map is there
  }, [autoNow]);
  const mapFailed = map.state.status === "failed";
  useEffect(() => {
    if (!auto || !mapFailed) return;
    setAuto(null);
    toast.error("The UMAP could not be made, so nothing was gated. Try again.");
  }, [auto, mapFailed]);

  const finishCombo = () => {
    if (!combo) return;
    const { id, name: _, ...rest } = combo;
    const made: Combo = { in: rest.in, out: rest.out, ...(rest.all && rest.in.length > 1 ? { all: true } : {}) };
    const name = comboName(pops, combo).trim();
    const others = pops.filter((p) => p.id !== id).map((p) => p.color);
    // Next to the populations it is made of, it can't wear the color of one of them.
    const usual = colorFor(name, others);
    const color = others.includes(usual) ? spareColor(others) : usual;
    setCombo(null);
    if (!id)
      return addPop({ id: newId(pops, name), name, color, parent: comboParent(pops, made), gates: [], combo: made });
    edit((t) => ({
      ...t,
      populations: placeCombos(
        t.populations.map((p) => (p.id === id ? { ...p, name, color: recolored(p, name, others), combo: made } : p))
      ),
    }));
    select(id);
  };

  const offerUndo = (message: string, undo: () => void) => {
    if (undoToast.current !== null) toast.dismiss(undoToast.current);
    undoToast.current = toast.success(message, {
      id: `flow-undo-${Date.now()}`,
      duration: 10000,
      action: { label: "Undo", onClick: undo },
    });
  };
  const deleteCleanup = (id: string) => {
    const before = cleanup;
    edit((t) => ({ ...t, cleanup: t.cleanup?.filter((p) => p.id !== id) }));
    if (selected === id) select(null);
    offerUndo(`Deleted the ${before.find((p) => p.id === id)?.name ?? id} cleanup gate`, () =>
      edit((t) => ({ ...t, cleanup: before.flatMap((p) => t.cleanup?.find((q) => q.id === p.id) ?? (p.id === id ? p : [])) }))
    );
  };
  const deletePop = (id: string) => {
    if (cleanup.some((p) => p.id === id)) return deleteCleanup(id);
    const before = tube;
    const gone = subtree(pops, id);
    edit((t) => ({
      ...t,
      populations: t.populations.filter((p) => !gone.has(p.id)),
      panels: t.panels.map((pl) => (pl.source && gone.has(pl.source) ? { ...pl, source: undefined } : pl)),
    }));
    if (selected && gone.has(selected)) select(null);
    const name = pops.find((p) => p.id === id)?.name ?? id;
    const more = gone.size - 1;
    offerUndo(`Deleted ${name}${more ? ` and ${more} population${more > 1 ? "s" : ""} built from it` : ""}`, () =>
      edit((t) => restoreDeleted(t, before, gone))
    );
  };
  /** Remove one gate. A population with nothing else to define it goes with its last gate. */
  const deleteGate = ({ popId, gi }: GateRef) => {
    const pop = allPops.find((p) => p.id === popId);
    const gate = pop?.gates[gi];
    if (!pop || !gate) return;
    if (pop.gates.length === 1) return deletePop(popId);
    editPop(popId, (p) => ({ ...p, gates: removeGate(p.gates, gi) }));
    select(popId);
    offerUndo(`Removed the ${gate.y} vs ${gate.x} gate from ${pop.name}`, () =>
      editPop(popId, (p) => ({
        ...p,
        // The gate after it may have taken over, or lost, its "or".
        gates: [...p.gates.slice(0, gi), gate, ...p.gates.slice(gi).map((g, k) => (k ? g : { ...g, or: pop.gates[gi + 1]?.or }))],
      }))
    );
  };
  /**
   * Showing another population on the plot of the selected gate moves the gate there: same outline,
   * now counted inside that population. Returns false when there is nothing to move.
   */
  const reparent = (i: number, np: PanelDef): boolean => {
    const was = panels[i];
    const shownNow = axes[`${tube.id}:${i}`] ?? was;
    const pop = gateSel && pops.find((p) => p.id === gateSel.popId);
    if (!pop || shownNow.source === np.source || !samePlot(np, shownNow)) return false;
    if (!pop.gates[gateSel.gi] || !samePlot(pop.gates[gateSel.gi], np) || pop.parent === np.source) return false;
    // A trim belongs to its own population's plot.
    if (pop.gates[gateSel.gi].trim) return false;
    // Showing the population itself, or one inside it, is only looking.
    if (np.source && subtree(pops, pop.id).has(np.source)) return false;
    const before = { parent: pop.parent, panels: tube.panels };
    edit((t) => ({
      ...t,
      populations: placeCombos(t.populations.map((p) => (p.id === pop.id ? { ...p, parent: np.source } : p))),
    }));
    offerUndo(`${pop.name} is now inside ${pops.find((p) => p.id === np.source)?.name ?? "all events"}`, () =>
      edit((t) => ({
        ...t,
        populations: placeCombos(t.populations.map((p) => (p.id === pop.id ? { ...p, parent: before.parent } : p))),
        panels: before.panels,
      }))
    );
    return true;
  };
  /** Suggested names for the gate just drawn. */
  const namesFor = ({ gate, source: parent }: Pending): string[] => {
    if (!data) return [];
    const id = "new gate";
    const pop: PopDef = { id, name: "", color: "", parent, gates: [gate] };
    return suggestNames({
      data,
      x: gate.x,
      y: gate.y,
      inside: computeMasks(data, [...pops, pop], clean)[id],
      from: parent ? (masks?.[parent] ?? null) : clean,
      clean,
      parent: pops.find((p) => p.id === parent),
      used: pops.map((p) => p.name),
    });
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- asked once per gate
  const ideas = useMemo(() => (pending ? namesFor(pending) : []), [pending]);
  const dialogOpen = discarding || dropping || pending !== null || conflict !== null || combo !== null;
  useEffect(() => {
    if (!author || !selected || dialogOpen) return;
    const key = (e: KeyboardEvent) => {
      if ((e.key !== "Delete" && e.key !== "Backspace") || e.repeat || e.defaultPrevented || keysTaken(e)) return;
      e.preventDefault();
      // The gate that was clicked, or the whole population when its name was.
      if (gateSel) deleteGate(gateSel);
      else deletePop(selected);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => {
    if (!author || dialogOpen || deleting) return;
    const key = (e: KeyboardEvent) => {
      const way = undoKey(e);
      if (!way) return;
      e.preventDefault();
      step(way);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  useEffect(() => {
    if (large === null || dialogOpen) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && !e.defaultPrevented && !keysTaken(e) && setEnlarged(null);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [large, dialogOpen]);

  const combining = combo !== null;
  useEffect(() => {
    if (!combining) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setCombo(null);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [combining]);

  const discard = () => {
    setCombo(null);
    localStorage.removeItem(draftKey(def.id));
    open(base);
    setDirty(false);
    select(null);
    // The draft may have started from an older version than the one saved now.
    setReload((n) => n + 1);
  };
  /** Save the case as it will open next: title, gates, plots, and the colors now on. */
  const save = async (over: string | null | undefined = version) => {
    if (over === undefined) return;
    const snap: CaseDef = {
      ...work,
      title: work.title.trim() || def.title,
      tubes: work.tubes.map((t) => {
        const lit = new Set(bright[t.id] ?? []);
        // Highlighted by hand is saved as big; a population set never to be drawn big stays so.
        const big = (p: PopDef): PopDef => {
          const { big: was, ...rest } = p;
          return lit.has(p.id) ? { ...rest, big: true } : was === false ? { ...rest, big: false } : rest;
        };
        return {
          ...t,
          populations: t.populations.map(big),
          ...(t.cleanup ? { cleanup: t.cleanup.map(big) } : {}),
          show: show[t.id] ?? [],
        };
      }),
    };
    setSaving(true);
    try {
      for (const t of snap.tubes)
        if (t.populations.some((p) => p.gates.some(isMap)))
          await map.settle(t.id).catch(() => {
            throw new Error("the UMAP your gates are drawn on could not be stored");
          });
      const r = await fetch(savedUrl(def.id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base: over, case: snap }),
      });
      const reply = await r.json().catch(() => null);
      if (r.status === 409) return setConflict({ version: reply?.version ?? null });
      if (!r.ok) throw new Error(reply?.error ?? r.statusText);
      setVersion(reply.version);
      setBase(snap);
      onTitle?.(snap.title);
      // Anything changed while the save was on its way stays an unsaved edit.
      if (latest.current === work) {
        localStorage.removeItem(draftKey(def.id));
        setWork(snap);
        setDirty(false);
      }
      toast.success("Saved");
    } catch (e) {
      setDirty(true);
      toast.error(`Not saved: ${e instanceof Error ? e.message : e}. Your changes are kept in this browser.`);
    } finally {
      setSaving(false);
    }
  };
  /** Deletes at once, apart from Save: unsaved edits to the other tubes stay unsaved edits. */
  const deleteTube = async () => {
    if (version === undefined) return;
    const gone = tube.id;
    setDeleting(true);
    try {
      const next = await deleteFlowTube(def.id, gone, version);
      // An Undo finds its tube by position, which is about to change.
      if (undoToast.current !== null) toast.dismiss(undoToast.current);
      undoToast.current = null;
      history.current.clear();
      const without = (c: CaseDef) => ({ ...c, tubes: c.tubes.filter((t) => t.id !== gone) });
      setVersion(next);
      setBase(without);
      setWork(without);
      setTi((i) => Math.max(0, Math.min(i, work.tubes.length - 2)));
      select(null);
      setDropping(false);
      onTubeDeleted?.(gone);
      toast.success(`Deleted tube ${tubeNumber(gone)}`);
    } catch (e) {
      // Usually unsaved edits from an older version: open that version or save these, then delete again.
      if (e instanceof FlowConflict) {
        setDropping(false);
        return setConflict({ version: e.version });
      }
      toast.error(`Not deleted: ${e instanceof Error ? e.message : e}. Reload the page and try again.`);
    } finally {
      setDeleting(false);
    }
  };
  const editCase = (patch: Partial<CaseDef>) => {
    remember(Object.keys(patch).join());
    setWork((w) => ({ ...w, ...patch }));
    setDirty(true);
  };

  /** A plot shows this gate's axes with its parent's events. */
  const hasPlot = (pop: PopDef, gate: Gate) =>
    panels.some((p, i) => {
      const pl = axes[`${tube.id}:${i}`] ?? p;
      return pl.source === home(pop, gate) && samePlot(gate, pl);
    });
  const panelGates = (pl: PanelDef): PlotGate[] => {
    const out: PlotGate[] = [];
    if (opened && !pl.source)
      for (const pop of listed)
        pop.gates.forEach((gate, gi) => {
          if (samePlot(gate, pl)) out.push({ pop, gate, gi, pct: data ? (100 * (counts[pop.id] ?? 0)) / data.n : 0 });
        });
    if (!author && !showGates) return out;
    for (const pop of pops) {
      // A gate belongs on the plot it was drawn from: same axes, showing its parent's events.
      if (!author && !tubeShow.includes(pop.id) && pop.id !== selected) continue;
      pop.gates.forEach((gate, gi) => {
        if (samePlot(gate, pl)) {
          if (!author && home(pop, gate) !== pl.source && hasPlot(pop, gate)) return;
          // A trim's % is of the population before its trims; any other gate's, of its parent.
          const par = gate.trim
            ? count(untrimmed[pop.id] ?? new Uint8Array())
            : pop.parent
              ? counts[pop.parent]
              : total;
          // So it only belongs where those events are on view.
          const here = home(pop, gate) === pl.source;
          out.push({ pop, gate, gi, pct: !here ? null : par ? (100 * (counts[pop.id] ?? 0)) / par : 0 });
        }
      });
    }
    return out;
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className={`sticky ${local ? "top-14" : "top-0"} z-20 flex flex-wrap items-center gap-x-6 gap-y-2 border-b bg-background/95 px-4 py-3 backdrop-blur sm:px-6`}>
        <div className="flex min-w-0 items-center gap-2">
          {back}
          {author && !local ? (
            <input
              value={work.title}
              onChange={(e) => editCase({ title: e.target.value })}
              aria-label="Case title"
              maxLength={200}
              className="w-80 max-w-full rounded border bg-background px-2 text-2xl font-bold tracking-tight"
            />
          ) : (
            picker || <h1 className="text-2xl font-bold tracking-tight">{work.title}</h1>
          )}
        </div>
        {work.tubes.length > 1 && (
          <Tabs value={String(ti)} onValueChange={(v) => {
              setTi(Number(v));
              setCombo(null);
              select(null);
            }}>
            <TabsList className="h-9">
              {work.tubes.map((t, i) => (
                <TabsTrigger key={t.id} value={String(i)} title={tubeMarkers(t)} className="py-1">
                  Tube {tubeNumber(t.id)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        )}
        {author && !local && work.tubes.length > 1 && (
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Delete tube ${tubeNumber(tube.id)}`}
            title="Delete this tube"
            disabled={saving || version === undefined}
            onClick={() => setDropping(true)}
            className="-ml-4 h-8 w-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
        <div className="ml-auto flex items-center gap-2">
          {dirty && !local && (
            <Button variant="ghost" size="sm" onClick={() => setDiscarding(true)}>
              Discard changes
            </Button>
          )}
          <PerRow
            value={perRow}
            onChange={(n) => {
              setPerRow(n);
              setEnlarged(null);
            }}
          />
          {/* Gates are always on view while editing. */}
          {!author && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowGates((v) => !v)}
              aria-pressed={showGates}
              className={showGates ? "border-primary bg-primary/10 text-primary" : ""}
            >
              Gates
            </Button>
          )}
          {!local && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setAuthor((v) => !v);
              setCombo(null);
              setAuto(null);
            }}
            disabled={version === undefined}
            aria-pressed={author}
            className={author ? "border-primary bg-primary/10 text-primary" : ""}
          >
            Edit
          </Button>
          )}
          {(author || dirty) && !local && (
            <Button size="sm" onClick={() => save()} disabled={saving || version === undefined}>
              {saving ? "Saving…" : "Save"}
            </Button>
          )}
        </div>
      </header>

      <div className="grid flex-1 content-start gap-4 p-4 pb-10 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside
          className={`space-y-3 lg:sticky lg:self-start lg:overflow-y-auto ${local ? "lg:top-[132px] lg:max-h-[calc(100dvh-148px)]" : "lg:top-[76px] lg:max-h-[calc(100dvh-92px)]"}`}
        >
          <Card className="p-2">
            <h2 className="flex items-center gap-2 px-2 pt-1 pb-2 text-base font-semibold">
              <Layers className="h-4 w-4" /> Populations
              {author && data && !combo && (
                <span className="ml-auto flex">
                  {data.channels.filter((c) => !c.scatter).length > 2 && (
                    <button
                      onClick={() => {
                        if (mapFailed) map.retry();
                        setAuto(tube.id);
                      }}
                      disabled={auto === tube.id}
                      title="Find the groups on a UMAP, then name each and gate it on ordinary plots. Populations you have already stay as they are."
                      className={HEAD}
                    >
                      <WandSparkles className="h-3.5 w-3.5" />
                      {auto !== tube.id
                        ? "Auto"
                        : gating
                          ? `Gating ${gating.done} of ${gating.of}…`
                          : `Working${map.state.status === "working" && map.state.progress ? ` ${Math.round(map.state.progress * 100)}%` : ""}…`}
                    </button>
                  )}
                  {pops.length > 0 && (
                    <button
                      onClick={() => setCombo({ in: [], out: [] })}
                      title="Make a population out of others: any of them, all of them, or leaving some out"
                      className={HEAD}
                    >
                      <Combine className="h-3.5 w-3.5" /> Combine
                    </button>
                  )}
                </span>
              )}
            </h2>
            <PopulationTree
              rows={rows}
              counts={counts}
              total={total}
              show={tubeShow}
              selected={selected}
              author={author}
              big={bigIds}
              folded={folds}
              combo={combo}
              comboOf={combo?.id}
              onPick={(id, side) => setCombo((c) => c && { ...c, ...pickFor(c, id, side) })}
              onFold={(id) =>
                setFolded((f) => {
                  const next = new Set(folds);
                  if (!next.delete(id)) next.add(id);
                  return { ...f, [tube.id]: next };
                })
              }
              onCycle={cycle}
              logic={logic}
              onFlip={(id, gi) => editPop(id, (p) => ({ ...p, gates: flipTrim(p.gates, gi) }))}
              tiny={tinyIds}
              bright={tubeBright}
              onSelect={pick}
              onRename={(id, name) =>
                editPop(id, (p) => ({ ...p, name, color: recolored(p, name, pops.filter((q) => q.id !== id).map((q) => q.color)) }))
              }
              onColor={(id, color) => {
                editPop(id, (p) => ({ ...p, color }));
                if (!tubeShow.includes(id)) toggle(id);
              }}
              onCombo={(id) => {
                const p = pops.find((q) => q.id === id);
                // A name that only says what is in it goes on following the choices.
                if (p?.combo) setCombo({ ...p.combo, id, name: p.name === comboName(pops, p.combo) ? undefined : p.name });
              }}
              onDelete={deletePop}
              onAll={setAll}
              onHover={setHovered}
            />
            {combo && (
              <ComboForm
                draft={combo}
                pops={pops}
                events={draftMask ? count(draftMask) : 0}
                total={total}
                onChange={setCombo}
                onDone={finishCombo}
                onCancel={() => setCombo(null)}
              />
            )}
            {!combo && cleanup.length > 0 && data && (
              <CleanupList
                gates={listed}
                counts={counts}
                total={data.n}
                hidden={data.n - total}
                open={showCleanup}
                onOpen={(on) => {
                  setShowCleanup(on);
                  if (!on && selCleanup) select(null);
                }}
                selected={selected}
                onSelect={(id) => select(id === selected ? null : id, id === selected ? undefined : 0)}
                onHover={setHovered}
              />
            )}
          </Card>
          {data && masks && (
            <Card className="p-2">
              <h2 className="flex items-baseline gap-2 px-2 pt-1 pb-1 text-base font-semibold">
                Markers
                <span className="min-w-0 truncate text-xs font-normal text-muted-foreground">
                  {profiled?.name ?? "All events"}
                </span>
              </h2>
              <MarkerProfile
                data={data}
                clean={clean}
                pops={pops}
                masks={masks}
                pop={profiled}
                mask={profiledMask}
                events={profiledMask ? count(profiledMask) : total}
              />
            </Card>
          )}
          {author ? (
            <textarea
              value={work.summary ?? ""}
              onChange={(e) => editCase({ summary: e.target.value || undefined })}
              aria-label="Case notes"
              placeholder="Add case notes. No patient details."
              maxLength={5000}
              className="[field-sizing:content] w-full resize-none rounded-lg bg-transparent px-2 py-1 text-sm leading-relaxed hover:bg-muted focus:bg-background"
            />
          ) : (
            work.summary && <p className="px-2 text-sm leading-relaxed whitespace-pre-line">{work.summary}</p>
          )}
        </aside>

        <main className="min-w-0">
          {!data || !masks || !owner ? (
            <div className="p-6 text-sm text-muted-foreground">
              {failed ? "This tube's data could not be loaded. Reload the page to try again." : "Loading events…"}
            </div>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onPlotDrop}>
            <SortableContext items={panels.map((_, i) => `plot-${i}`)} strategy={rectSortingStrategy}>
            <div className="grid" style={gridOf(large === null ? perRow : 1)}>
              {panels.map((saved, i) => {
                const key = `${tube.id}:${i}`;
                const pl = axes[key] ?? saved;
                // Editing a plot whose axes were only switched for viewing makes it one of the case's own.
                const keep = (np: PanelDef) => {
                  setAxes(({ [key]: _, ...rest }) => rest);
                  edit((t) => ({
                    ...t,
                    panels: i < t.panels.length ? t.panels.map((q, k) => (k === i ? np : q)) : [...t.panels, np],
                  }));
                };
                const enlarge = (
                  <Enlarge on={large === i} onClick={() => setEnlarged(large === i ? null : { tube: tube.id, at: i })} />
                );
                return (
                <SortablePlot
                  key={key}
                  id={`plot-${i}`}
                  enabled={author && large === null && i < tube.panels.length}
                  hidden={large !== null && large !== i}
                >
                {(handle) => isMap(pl) && map.state.status !== "ready" ? (
                <MapPlot
                  state={map.state}
                  onRetry={map.retry}
                  handle={handle}
                  onRemove={author ? () => removePlot(i) : undefined}
                />
                ) : (
                <FlowPlot
                  handle={handle}
                  enlarge={enlarge}
                  views={views}
                  ranges={ranges[i] ?? null}
                  onNextView={toNextView}
                  data={data}
                  panel={pl}
                  pops={pops}
                  sourcePop={pops.find((p) => p.id === pl.source)}
                  sourceMask={pl.source ? shownOf(pl.source) : opened ? null : clean}
                  sourceCount={pl.source ? (counts[pl.source] ?? 0) : opened ? data.n : total}
                  owner={owner}
                  colours={colours}
                  focus={focus}
                  focusColour={focusPop?.color ?? null}
                  big={big}
                  gates={panelGates(pl)}
                  showGates={showGates || opened}
                  selected={selected}
                  selectedGate={gateSel}
                  hovered={hovered}
                  author={author}
                  onSelect={(id, gi) => (gi === undefined ? pick(id) : select(id, gi))}
                  onHover={setHovered}
                  onGatePoly={onGatePoly}
                  onGrab={() => grabs.current++}
                  onDrawn={(poly) => {
                    if (axes[key]) keep(pl);
                    setPending({ gate: { x: pl.x, y: pl.y, poly }, source: pl.source, plot: key });
                  }}
                  naming={
                    pending?.plot === key
                      ? {
                          poly: pending.gate.poly,
                          box: (
                            <NameGate
                              pending={pending}
                              pops={pops}
                              ideas={ideas}
                              onCreate={(pop) => {
                                addPop(pop);
                                setPending(null);
                              }}
                              onTrim={(id) => {
                                trim(id, pending.gate);
                                setPending(null);
                              }}
                              onWiden={(id) => {
                                const pop = pops.find((p) => p.id === id);
                                editPop(id, (p) => ({ ...p, gates: widen(p.gates, pending.gate) }));
                                select(id, pop?.gates.length);
                                setPending(null);
                              }}
                            />
                          ),
                          onCancel: () => setPending(null),
                        }
                      : null
                  }
                  onPanel={(np) => {
                        if (!author) return setAxes((a) => ({ ...a, [key]: np }));
                        reparent(i, np);
                        keep(np);
                      }}
                      onRemove={i < tube.panels.length ? () => removePlot(i) : undefined}
                    />
                )}
                </SortablePlot>
                );
              })}
              {author && large === null && (
                <div className="flex aspect-square flex-col gap-2 rounded-xl border border-dashed border-border p-2 text-sm text-muted-foreground">
                  <button
                    onClick={() =>
                      edit((t) => ({ ...t, panels: [...t.panels, { x: data.channels[0].id, y: data.channels[2]?.id ?? data.channels[1].id }] }))
                    }
                    className={ADD}
                  >
                    <Plus className="h-5 w-5" /> Add plot
                  </button>
                  {!hasMap && data.channels.filter((c) => !c.scatter).length > 2 && (
                    <button
                      onClick={() => edit((t) => ({ ...t, panels: [...t.panels, MAP_PANEL] }))}
                      title="A map of all the markers at once: cells with similar markers lie close together"
                      className={ADD}
                    >
                      <Plus className="h-5 w-5" /> Add UMAP
                    </button>
                  )}
                </div>
              )}
            </div>
            </SortableContext>
            </DndContext>
          )}
        </main>
      </div>

      <Dialog open={discarding} onOpenChange={setDiscarding}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Discard your changes?</DialogTitle>
            <DialogDescription>
              The case goes back to how it was last saved. Undo can&apos;t bring your changes back.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDiscarding(false)}>
              Keep editing
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setDiscarding(false);
                discard();
              }}
            >
              Discard changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={dropping} onOpenChange={(o) => !o && !deleting && setDropping(false)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete tube {tubeNumber(tube.id)}?</DialogTitle>
            <DialogDescription>
              {tubeMarkers(tube)}. Its {pops.length ? `${pops.length} population${pops.length > 1 ? "s" : ""} and ` : ""}plots
              go with it, right away. The files stay in private storage, but the site has no button to bring a tube back.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDropping(false)} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={deleteTube} disabled={deleting}>
              <Trash2 /> {deleting ? "Deleting…" : "Delete tube"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={conflict !== null} onOpenChange={(o) => !o && setConflict(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>This case was saved somewhere else</DialogTitle>
            <DialogDescription>
              It was saved after your unsaved changes here began (by someone, another tab, or an earlier visit).
              Open that version and lose your changes here, or replace it with yours. A copy of the replaced version is
              kept. Then delete the tube again if that is what you were doing.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setConflict(null);
                discard();
              }}
            >
              Open that version
            </Button>
            <Button
              onClick={() => {
                const now = conflict?.version ?? null;
                setConflict(null);
                save(now);
              }}
            >
              Replace it with mine
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** A tube's label without its number: "Tube 2 · CD3, CD4" -> "CD3, CD4". */
const tubeMarkers = (t: TubeDef) => t.label.replace(/^Tube \d+\s*·\s*/, "");

/** A gate and a plot on the same two channels, either way round. */
/** The plot a gate is drawn on shows these events: its population's own for a trim, else its parent's. */
const home = (pop: PopDef, gate: Gate) => (gate.trim ? pop.id : (pop.parent ?? undefined));

const samePlot = (g: { x: string; y: string }, pl: PanelDef) =>
  (g.x === pl.x && g.y === pl.y) || (g.x === pl.y && g.y === pl.x);

/** A grid cell that, while editing, can be dragged by its grip to another place. */
function SortablePlot({
  id,
  enabled,
  hidden,
  children,
}: {
  id: string;
  enabled: boolean;
  /** Out of sight while another plot is large, but kept as it is. */
  hidden: boolean;
  children: (handle: ReactNode) => ReactNode;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !enabled,
  });
  const handle = enabled ? (
    <button
      ref={setActivatorNodeRef}
      {...attributes}
      {...listeners}
      title="Drag to move this plot"
      aria-label="Move plot"
      className="-ml-1.5 cursor-grab touch-none rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground active:cursor-grabbing"
    >
      <GripVertical className="h-3.5 w-3.5" />
    </button>
  ) : null;
  return (
    <div
      ref={setNodeRef}
      id={`flow-${id}`}
      hidden={hidden}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`scroll-mt-24 ${isDragging ? "relative z-10 opacity-80 shadow-lg" : ""}`}
    >
      {children(handle)}
    </div>
  );
}

/** Put deleted populations back where they were, keeping anything changed since. */
function restoreDeleted(t: TubeDef, before: TubeDef, gone: Set<string>): TubeDef {
  const now = new Map(t.populations.map((p) => [p.id, p]));
  const old = new Set(before.populations.map((p) => p.id));
  return {
    ...t,
    populations: [
      ...before.populations.flatMap((p) => now.get(p.id) ?? (gone.has(p.id) ? p : [])),
      ...t.populations.filter((p) => !old.has(p.id)),
    ],
    panels: t.panels.map((pl, i) => {
      const was = before.panels[i];
      return !pl.source && was?.source && gone.has(was.source) && was.x === pl.x && was.y === pl.y ? was : pl;
    }),
  };
}
