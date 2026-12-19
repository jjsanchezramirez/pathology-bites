"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Combine, GripVertical, Layers, Plus, Trash2, X } from "lucide-react";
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
import { CleanupList } from "./CleanupList";
import { ColorField } from "./ColorField";
import { CombineDialog, formula } from "./CombineDialog";
import { flowDataUrl } from "./data-url";
import { keysTaken } from "./edit-gate";
import { History, undoKey } from "./history";
import { suggestNames } from "./gate-names";
import { deleteFlowTube, FlowConflict, tubeNumber } from "./library";
import { lightChainPanels } from "./light-chains";
import { lineageColor, spareColor, withLineageColors } from "./palette";
import { FlowPlot, type GateRef, type PlotGate, type Ranges } from "./FlowPlot";
import { PopulationTree } from "./PopulationTree";
import { moveKeyed, movePlot } from "./plot-order";
import { readSavedCase } from "./saved-case";
import { extent, nextView, type AxisView } from "./scale";
import { cleanMask, computeMasks, count, loadEvents, ownerOf, subtree, treeOrder } from "./gate-math";
import type { CaseDef, EventData, PanelDef, PopDef, Pt, TubeDef } from "./types";

interface Pending {
  poly: Pt[];
  x: string;
  y: string;
  source?: string;
}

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
const perTube = (c: CaseDef, f: (t: TubeDef) => string[]) => Object.fromEntries(c.tubes.map((t) => [t.id, f(t)]));

export function FlowViewer({
  def,
  initialTube = 0,
  picker,
  back,
  onTitle,
  onTubeDeleted,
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
  const [highlight, setHighlight] = useState<Record<string, string[]>>(() => perTube(def, (t) => t.highlight ?? []));
  const [selected, setSelected] = useState<string | null>(null);
  /** The one gate Delete removes, once it has been clicked. */
  const [gateSel, setGateSel] = useState<GateRef | null>(null);
  const select = (id: string | null, gi?: number) => {
    setSelected(id);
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
  const [author, setAuthor] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const [combining, setCombining] = useState(false);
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
    setHighlight(perTube(c, (t) => t.highlight ?? []));
  };

  // The saved case, then any unsaved draft (edits survive reloads until saved or discarded).
  useEffect(() => {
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
        open(readSavedCase("case" in draft ? draft.case : draft));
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
  }, [def.id, reload]);
  useEffect(() => {
    if (dirty && version !== undefined)
      localStorage.setItem(draftKey(def.id), JSON.stringify({ base: version, case: work } satisfies Draft));
  }, [work, dirty, version, def.id]);

  const latest = useRef(work);
  latest.current = work;
  const latestAxes = useRef(axes);
  latestAxes.current = axes;
  const tube = work.tubes[ti];
  const data = cache[tube.id];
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
  const cleanup = tube.cleanup ?? NO_GATES;
  // The time gate works unseen: it has no row, plot or outline.
  const listed = useMemo(() => cleanup.filter((p) => !p.gates.some((g) => [g.x, g.y].includes("Time"))), [cleanup]);
  const allPops = useMemo(() => [...pops, ...cleanup], [pops, cleanup]);
  const rows = useMemo(() => treeOrder(pops), [pops]);
  const clean = useMemo(() => (data ? cleanMask(data, cleanup) : null), [data, cleanup]);
  const masks = useMemo(
    () =>
      data
        ? {
            ...computeMasks(data, pops, clean),
            ...computeMasks(data, cleanup),
            ...(clean ? { [REMOVED.id]: clean.map((v) => 1 - v) } : {}),
          }
        : null,
    [data, pops, cleanup, clean]
  );
  /** Events that count: those the cleanup gates leave. */
  const total = useMemo(() => (clean ? count(clean) : (data?.n ?? 0)), [clean, data]);
  const opened = showCleanup && listed.length > 0;
  const counts = useMemo(
    () => Object.fromEntries(Object.entries(masks ?? {}).map(([k, m]) => [k, count(m)])),
    [masks]
  );
  // The case's own plots, then a kappa/lambda plot for each B cell or plasma cell population.
  // While the cleanup gates are shown, each of them has a plot to be seen and edited on.
  const panels = useMemo(() => {
    const own = [...tube.panels, ...(data ? lightChainPanels(pops, tube.panels, data.channels.map((c) => c.id)) : [])];
    const missing = opened
      ? listed.flatMap((p) => p.gates).filter((g) => !own.some((pl) => !pl.source && samePlot(g, pl)))
      : [];
    return [...own, ...missing.map(({ x, y }): PanelDef => ({ x, y }))];
  }, [tube.panels, pops, data, opened, listed]);
  // An axis on view "fit" zooms to the events its plot shows, plus the gates drawn there.
  // The range is worked out once and then held, until the axis is fitted again.
  const ranges = useMemo<(Ranges | null)[]>(() => {
    if (!data || !masks) return [];
    return panels.map((saved, i) => {
      const pl = axes[`${tube.id}:${i}`] ?? saved;
      const fitted = [pl.x, pl.y].filter((id) => views[id] === "fit");
      if (!fitted.length) return null;
      const own = pops.filter((p) => p.parent === pl.source).flatMap((p) => p.gates);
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
          const mask = pl.source ? (masks[pl.source] ?? null) : null;
          const range = extent(data.a, data.channels.length, ci, corners, mask);
          held.current.set(key, range);
          return [[id, range]];
        })
      );
    });
  }, [data, masks, views, pops, tube.id, panels, axes]);
  const tubeShow = useMemo(() => show[tube.id] ?? [], [show, tube.id]);
  const tubeBig = useMemo(() => highlight[tube.id] ?? [], [highlight, tube.id]);
  const big = useMemo(
    () =>
      masks
        ? rows
            .filter((r) => tubeBig.includes(r.pop.id))
            .map((r) => ({ mask: masks[r.pop.id], colour: r.pop.color }))
        : [],
    [rows, masks, tubeBig]
  );
  const shown = useMemo(
    () => [...(opened ? [REMOVED] : []), ...rows.map((r) => r.pop).filter((p) => tubeShow.includes(p.id))],
    [rows, tubeShow, opened]
  );
  const owner = useMemo(() => (data && masks ? ownerOf(data.n, masks, shown) : null), [data, masks, shown]);
  const colours = useMemo(() => shown.map((p) => p.color), [shown]);
  // Hover previews one population (everything else fades).
  const focusPop = allPops.find((p) => p.id === preview) ?? null;
  const focus = focusPop && masks ? masks[focusPop.id] : null;
  const selPop = allPops.find((p) => p.id === selected) ?? null;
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
  /** Colour on/off. The last population switched on is the one described under the tree. */
  const toggle = (id: string) => {
    const on = !tubeShow.includes(id);
    const next = on ? [...tubeShow, id] : tubeShow.filter((x) => x !== id);
    setShow((s) => ({ ...s, [tube.id]: next }));
    if (on) select(id);
    else if (selected === id) select(next[next.length - 1] ?? null);
  };
  const toggleBig = (id: string) =>
    setHighlight((h) => {
      const cur = h[tube.id] ?? [];
      return { ...h, [tube.id]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });
  const setAll = (on: boolean) => {
    setShow((s) => ({ ...s, [tube.id]: on ? pops.map((p) => p.id) : [] }));
    if (!on) select(null);
  };

  const onGatePoly = (id: string, gi: number, poly: Pt[]) =>
    editPop(id, (q) => ({ ...q, gates: q.gates.map((g, k) => (k === gi ? { ...g, poly } : g)) }), `drag:${grabs.current}`);

  const addPop = (pop: PopDef) => {
    edit((t) => ({ ...t, populations: [...t.populations, pop] }));
    setShow((s) => ({ ...s, [tube.id]: [...(s[tube.id] ?? []), pop.id] }));
    select(pop.id, pop.gates.length ? 0 : undefined);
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
    if (pop.gates.length === 1 && !pop.combine) return deletePop(popId);
    editPop(popId, (p) => ({ ...p, gates: p.gates.filter((_, k) => k !== gi) }));
    select(popId);
    offerUndo(`Removed the ${gate.y} vs ${gate.x} gate from ${pop.name}`, () =>
      editPop(popId, (p) => ({ ...p, gates: [...p.gates.slice(0, gi), gate, ...p.gates.slice(gi)] }))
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
    if (!pop || pop.combine || shownNow.source === np.source || !samePlot(np, shownNow)) return false;
    if (!pop.gates[gateSel.gi] || !samePlot(pop.gates[gateSel.gi], np) || pop.parent === np.source) return false;
    if (np.source && subtree(pops, pop.id).has(np.source)) {
      toast.warning(`${pops.find((p) => p.id === np.source)?.name} is built from ${pop.name}, so ${pop.name} can't go inside it.`);
      return false;
    }
    const before = { parent: pop.parent, panels: tube.panels };
    editPop(pop.id, (p) => ({ ...p, parent: np.source }));
    offerUndo(`${pop.name} is now inside ${pops.find((p) => p.id === np.source)?.name ?? "all events"}`, () =>
      edit((t) => ({
        ...t,
        populations: t.populations.map((p) => (p.id === pop.id ? { ...p, parent: before.parent } : p)),
        panels: before.panels,
      }))
    );
    return true;
  };
  /** Suggested names for the gate just drawn, as if it lay inside `parent`. */
  const namesFor = (g: Pending, parent: string | undefined): string[] => {
    if (!data) return [];
    const id = "new gate";
    const pop: PopDef = { id, name: "", color: "", parent, gates: [{ x: g.x, y: g.y, poly: g.poly }] };
    return suggestNames({
      data,
      x: g.x,
      y: g.y,
      inside: computeMasks(data, [...pops, pop], clean)[id],
      from: parent ? (masks?.[parent] ?? null) : clean,
      clean,
      parent: pops.find((p) => p.id === parent),
      used: pops.map((p) => p.name),
    });
  };
  const dialogOpen = combining || dropping || pending !== null || conflict !== null;
  useEffect(() => {
    if (!author || !gateSel || dialogOpen) return;
    const key = (e: KeyboardEvent) => {
      if ((e.key !== "Delete" && e.key !== "Backspace") || e.repeat || e.defaultPrevented || keysTaken(e)) return;
      e.preventDefault();
      deleteGate(gateSel);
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

  const discard = () => {
    localStorage.removeItem(draftKey(def.id));
    open(base);
    setDirty(false);
    select(null);
    // The draft may have started from an older version than the one saved now.
    setReload((n) => n + 1);
  };
  /** Save the case as it will open next: title, gates, plots, and the current color/highlight choices. */
  const save = async (over: string | null | undefined = version) => {
    if (over === undefined) return;
    const snap: CaseDef = {
      ...work,
      title: work.title.trim() || def.title,
      tubes: work.tubes.map((t) => ({
        ...t,
        show: show[t.id] ?? [],
        highlight: highlight[t.id]?.length ? highlight[t.id] : undefined,
      })),
    };
    setSaving(true);
    try {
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
  const hasPlot = (pop: PopDef, gate: { x: string; y: string }) =>
    panels.some((p, i) => {
      const pl = axes[`${tube.id}:${i}`] ?? p;
      return pl.source === (pop.parent ?? undefined) && samePlot(gate, pl);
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
          if (!author && (pop.parent ?? undefined) !== pl.source && hasPlot(pop, gate)) return;
          const par = pop.parent ? counts[pop.parent] : total;
          out.push({ pop, gate, gi, pct: par ? (100 * (counts[pop.id] ?? 0)) / par : 0 });
        }
      });
    }
    return out;
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-x-6 gap-y-2 border-b bg-background/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          {back}
          {author ? (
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
        {author && work.tubes.length > 1 && (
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
          {dirty && (
            <Button variant="ghost" size="sm" onClick={discard}>
              Discard changes
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowGates((v) => !v)}
            aria-pressed={showGates}
            className={showGates ? "border-primary bg-primary/10 text-primary" : ""}
          >
            Gates
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAuthor((v) => !v)}
            disabled={version === undefined}
            aria-pressed={author}
            className={author ? "border-primary bg-primary/10 text-primary" : ""}
          >
            Edit
          </Button>
          {(author || dirty) && (
            <Button size="sm" onClick={() => save()} disabled={saving || version === undefined}>
              {saving ? "Saving…" : "Save"}
            </Button>
          )}
        </div>
      </header>

      <div className="grid flex-1 content-start gap-4 p-4 pb-10 sm:px-6 lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="space-y-3 lg:sticky lg:top-[76px] lg:self-start">
          {author ? (
            <textarea
              value={work.summary ?? ""}
              onChange={(e) => editCase({ summary: e.target.value || undefined })}
              aria-label="Case notes"
              placeholder="Case notes: history, diagnosis, teaching points. No patient details."
              maxLength={5000}
              rows={4}
              className="w-full rounded-lg border bg-background p-3 text-sm"
            />
          ) : (
            work.summary && <p className="px-2 text-sm leading-relaxed whitespace-pre-line">{work.summary}</p>
          )}
          <Card className="p-2">
            <h2 className="flex items-center gap-2 px-2 pt-1 pb-2 text-base font-semibold">
              <Layers className="h-4 w-4" /> Populations
            </h2>
            <PopulationTree
              rows={rows}
              counts={counts}
              total={total}
              show={tubeShow}
              highlight={tubeBig}
              author={author}
              onToggle={toggle}
              onHighlight={toggleBig}
              onAll={setAll}
              onHover={setHovered}
              onFocusName={(id) => select(id)}
              onEdit={(id, patch) => editPop(id, (p) => ({ ...p, ...patch }), "name" in patch ? `name:${id}` : undefined)}
              onDelete={deletePop}
            />
            {cleanup.length > 0 && data && (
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
                author={author}
                onSelect={(id) => select(id, 0)}
                onHover={setHovered}
                onDelete={deleteCleanup}
              />
            )}
            {author && pops.length > 1 && (
              <button
                onClick={() => setCombining(true)}
                disabled={!data}
                className="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Combine className="h-3.5 w-3.5" /> Combine
              </button>
            )}
          </Card>
          {selPop && (
            <Card className="p-4 text-sm">
              <p className="font-medium">{selPop.name}</p>
              <p className="mt-1 text-muted-foreground">
                {pct(counts[selPop.id], selPop.parent ? counts[selPop.parent] : selCleanup ? data?.n : total)} of{" "}
                {pops.find((p) => p.id === selPop.parent)?.name ?? "all events"} (
                {(counts[selPop.id] ?? 0).toLocaleString()} events)
              </p>
              {author ? (
                <>
                  <GateList pop={selPop} pops={pops} selected={gateSel?.gi ?? null} onSelect={(gi) => select(selPop.id, gi)} onRemove={(gi) => deleteGate({ popId: selPop.id, gi })} />
                  <textarea
                    value={selPop.note ?? ""}
                    onChange={(e) => editPop(selPop.id, (p) => ({ ...p, note: e.target.value || undefined }), `note:${selPop.id}`)}
                    placeholder="Teaching note"
                    rows={3}
                    className="mt-2 w-full rounded-lg bg-muted p-2 text-sm"
                  />
                </>
              ) : (
                selPop.note && <p className="mt-2 leading-relaxed">{selPop.note}</p>
              )}
            </Card>
          )}
          {author && (
            <p className="px-2 text-xs leading-relaxed text-muted-foreground">
              Press Auto and click a cluster, or press Gate and click to place points; Enter closes it. Drag a gate to
              move it. Click it once to show its points: drag a point, or drag the line to pull out a new one. Double-click
              a point to remove it. Delete removes the selected gate. Ctrl or ⌘ Z undoes, and Shift with it redoes.
            </p>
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
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3">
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
                return (
                <SortablePlot key={key} id={`plot-${i}`} enabled={author && i < tube.panels.length}>
                {(handle) => (
                <FlowPlot
                  handle={handle}
                  views={views}
                  ranges={ranges[i] ?? null}
                  onNextView={toNextView}
                  data={data}
                  panel={pl}
                  pops={pops}
                  sourcePop={pops.find((p) => p.id === pl.source)}
                  sourceMask={pl.source ? (masks[pl.source] ?? null) : opened ? null : clean}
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
                  onToggle={toggle}
                  onSelect={select}
                  onHover={setHovered}
                  onGatePoly={onGatePoly}
                  onGrab={() => grabs.current++}
                  onDrawn={(poly) => {
                    if (axes[key]) keep(pl);
                    setPending({ poly, x: pl.x, y: pl.y, source: pl.source });
                  }}
                  onPanel={(np) => {
                        if (!author) return setAxes((a) => ({ ...a, [key]: np }));
                        reparent(i, np);
                        keep(np);
                      }}
                      onRemove={
                        i < tube.panels.length
                          ? () => {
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
                            }
                          : undefined
                      }
                    />
                )}
                </SortablePlot>
                );
              })}
              {author && (
                <button
                  onClick={() =>
                    edit((t) => ({ ...t, panels: [...t.panels, { x: data.channels[0].id, y: data.channels[2]?.id ?? data.channels[1].id }] }))
                  }
                  className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Plus className="h-5 w-5" /> Add plot
                </button>
              )}
            </div>
            </SortableContext>
            </DndContext>
          )}
        </main>
      </div>

      {combining && data && (
        <CombineDialog
          data={data}
          pops={pops}
          clean={clean}
          initial={selCleanup ? undefined : selPop?.id}
          color={spareColor(pops.map((p) => p.color))}
          onClose={() => setCombining(false)}
          onCreate={(pop) => {
            addPop(pop);
            setCombining(false);
          }}
        />
      )}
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
      <NewGateDialog
        pending={pending}
        pops={pops}
        namesFor={namesFor}
        onClose={() => setPending(null)}
        onCreate={(pop) => {
          addPop(pop);
          setPending(null);
        }}
        onNarrow={(id, poly, x, y) => {
          editPop(id, (p) => ({ ...p, gates: [...p.gates, { x, y, poly }] }));
          select(id, pops.find((p) => p.id === id)?.gates.length);
          setPending(null);
        }}
      />
    </div>
  );
}

/** A tube's label without its number: "Tube 2 · CD3, CD4" -> "CD3, CD4". */
const tubeMarkers = (t: TubeDef) => t.label.replace(/^Tube \d+\s*·\s*/, "");

/** A gate and a plot on the same two channels, either way round. */
const samePlot = (g: { x: string; y: string }, pl: PanelDef) =>
  (g.x === pl.x && g.y === pl.y) || (g.x === pl.y && g.y === pl.x);

/** A grid cell that, while editing, can be dragged by its grip to another place. */
function SortablePlot({
  id,
  enabled,
  children,
}: {
  id: string;
  enabled: boolean;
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
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={isDragging ? "relative z-10 opacity-80 shadow-lg" : undefined}
    >
      {children(handle)}
    </div>
  );
}

function pct(n: number | undefined, of: number | undefined) {
  return of ? `${((100 * (n ?? 0)) / of).toFixed(1)}%` : "–";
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

/** What defines a population: where it starts, and the gates an event must all be inside. */
function GateList({
  pop,
  pops,
  selected,
  onSelect,
  onRemove,
}: {
  pop: PopDef;
  pops: PopDef[];
  selected: number | null;
  onSelect: (gi: number) => void;
  onRemove: (gi: number) => void;
}) {
  const name = (id: string) => pops.find((p) => p.id === id)?.name ?? "?";
  const start = pop.combine ? formula(pop.combine, name) : pop.parent ? name(pop.parent) : "All events";
  return (
    <div className="mt-2 text-xs">
      <p className="text-muted-foreground">
        {start}
        {pop.gates.length > 1 ? `, inside ${pop.gates.length === 2 ? "both" : `all ${pop.gates.length}`} gates:` : pop.gates.length ? ", inside:" : ""}
      </p>
      {pop.gates.map((g, gi) => (
        <div key={gi} className={`mt-1 flex items-center rounded ${selected === gi ? "bg-muted" : "hover:bg-muted"}`}>
          <button onClick={() => onSelect(gi)} aria-pressed={selected === gi} className="min-w-0 flex-1 truncate px-2 py-1 text-left">
            {gi > 0 && <span className="font-semibold">and </span>}
            {g.y} vs {g.x}
          </button>
          {(pop.gates.length > 1 || pop.combine) && (
            <button
              onClick={() => onRemove(gi)}
              aria-label={`Remove the ${g.y} vs ${g.x} gate`}
              title="Remove this gate"
              className="p-1 text-muted-foreground hover:text-destructive"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ))}
      {pop.gates.length > 1 && (
        <p className="mt-1 text-muted-foreground">For “either gate”, make two populations and use Combine.</p>
      )}
    </div>
  );
}

function NewGateDialog({
  pending,
  pops,
  namesFor,
  onClose,
  onCreate,
  onNarrow,
}: {
  pending: Pending | null;
  pops: PopDef[];
  namesFor: (g: Pending, parent: string | undefined) => string[];
  onClose: () => void;
  onCreate: (p: PopDef) => void;
  onNarrow: (id: string, poly: Pt[], x: string, y: string) => void;
}) {
  const [mode, setMode] = useState<"new" | "narrow">("new");
  const [typed, setName] = useState<string | null>(null);
  const [parent, setParent] = useState<string>("");
  const [target, setTarget] = useState<string>("");
  const [picked, setPicked] = useState<string | null>(null);
  const ideas = useMemo(
    () => (pending ? namesFor(pending, parent || undefined) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pending, parent]
  );
  // The likeliest name stands in the box, selected, until one is typed or picked.
  const name = typed ?? ideas[0] ?? "";
  // Follows the name as it is typed, until a swatch is chosen.
  const color = picked ?? lineageColor(name) ?? spareColor(pops.map((p) => p.color));

  useEffect(() => {
    if (!pending) return;
    setMode("new");
    setName(null);
    setParent(pending.source ?? "");
    setTarget(pops[0]?.id ?? "");
    setPicked(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending]);

  if (!pending) return null;
  const submit = () => {
    if (mode === "narrow") {
      if (target) onNarrow(target, pending.poly, pending.x, pending.y);
      return;
    }
    const nm = name.trim();
    if (!nm) return;
    const base = nm.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "pop";
    let id = base;
    for (let k = 2; pops.some((p) => p.id === id); k++) id = `${base}-${k}`;
    onCreate({ id, name: nm, color, parent: parent || undefined, gates: [{ x: pending.x, y: pending.y, poly: pending.poly }] });
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New gate on {pending.y} vs {pending.x}</DialogTitle>
          <DialogDescription>Make it a population, or narrow one that already exists: events must then be inside all of its gates.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <div className="flex rounded-md border p-0.5">
            {(["new", "narrow"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                disabled={m === "narrow" && !pops.length}
                className={`flex-1 rounded px-2 py-1 ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
              >
                {m === "new" ? "New population" : "Add to a population"}
              </button>
            ))}
          </div>
          {mode === "new" ? (
            <>
              <label className="block">
                <span className="text-xs text-muted-foreground">Name</span>
                <input
                  autoFocus
                  onFocus={(e) => typed === null && e.target.select()}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submit()}
                  placeholder="e.g. Lambda B cells"
                  className="mt-0.5 w-full rounded border bg-background px-2 py-1.5"
                />
              </label>
              {ideas.length > 1 && (
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Suggested names">
                  {ideas.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setName(n)}
                      aria-pressed={n === name}
                      className={`rounded-full border px-2 py-0.5 text-xs ${n === name ? "border-primary bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
              <label className="block">
                <span className="text-xs text-muted-foreground">Inside</span>
                <select value={parent} onChange={(e) => setParent(e.target.value)} className="mt-0.5 w-full rounded-md border bg-background px-2 py-1.5">
                  <option value="">All events</option>
                  {pops.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
              <ColorField value={color} onChange={setPicked} />
            </>
          ) : (
            <label className="block">
              <span className="text-xs text-muted-foreground">Population (events must also fall inside this gate)</span>
              <select value={target} onChange={(e) => setTarget(e.target.value)} className="mt-0.5 w-full rounded border bg-background px-2 py-1.5">
                {pops.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={mode === "new" ? !name.trim() : !target}>
            {mode === "new" ? "Create population" : "Add gate"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
