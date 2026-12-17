"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Combine, Layers, Plus } from "lucide-react";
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
import { ColorField } from "./ColorField";
import { CombineDialog, formula } from "./CombineDialog";
import { flowDataUrl } from "./data-url";
import { lightChainPanels } from "./light-chains";
import { lineageColor, spareColor, withLineageColors } from "./palette";
import { FlowPlot, type PlotGate, type Ranges } from "./FlowPlot";
import { PopulationTree } from "./PopulationTree";
import { readSavedCase } from "./saved-case";
import { extent, SCALES, type ScaleMode } from "./scale";
import { computeMasks, count, loadEvents, ownerOf, subtree, treeOrder } from "./gate-math";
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
/** The saved case, next to its event data. */
const savedUrl = (id: string) => flowDataUrl(`/data/flow-sim/${id}/case.json`);
const perTube = (c: CaseDef, f: (t: TubeDef) => string[]) => Object.fromEntries(c.tubes.map((t) => [t.id, f(t)]));

export function FlowViewer({
  def,
  initialTube = 0,
  picker,
  back,
  onTitle,
}: {
  def: CaseDef;
  initialTube?: number;
  /** Case chooser shown in the header. */
  picker?: ReactNode;
  /** Link shown before the case chooser. */
  back?: ReactNode;
  /** Called with the title after a save. */
  onTitle?: (title: string) => void;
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
  const [hovered, setHovered] = useState<string | null>(null);
  // Redrawing every plot waits until the pointer rests, so sweeping across the list stays smooth.
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setPreview(hovered), 70);
    return () => clearTimeout(t);
  }, [hovered]);
  const [showGates, setShowGates] = useState(false);
  const [fit, setFit] = useState(true);
  const [author, setAuthor] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const [combining, setCombining] = useState(false);
  // Viewing choices, never saved with the case: axis scales, and channels a student has switched.
  const [scales, setScales] = useState<Record<string, ScaleMode>>({});
  const [axes, setAxes] = useState<Record<string, PanelDef>>({});
  const cycleScale = (ch: string) =>
    setScales((s) => ({ ...s, [ch]: SCALES[(SCALES.indexOf(s[ch] ?? "biex") + 1) % SCALES.length] }));

  const open = (c: CaseDef) => {
    setWork(c);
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
    };
  }, [def.id, reload]);
  useEffect(() => {
    if (dirty && version !== undefined)
      localStorage.setItem(draftKey(def.id), JSON.stringify({ base: version, case: work } satisfies Draft));
  }, [work, dirty, version, def.id]);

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
  const rows = useMemo(() => treeOrder(pops), [pops]);
  const masks = useMemo(() => (data ? computeMasks(data, pops) : null), [data, pops]);
  const counts = useMemo(
    () => Object.fromEntries(Object.entries(masks ?? {}).map(([k, m]) => [k, count(m)])),
    [masks]
  );
  // The case's own plots, then a kappa/lambda plot for each B cell or plasma cell population.
  const panels = useMemo(
    () => [...tube.panels, ...(data ? lightChainPanels(pops, tube.panels, data.channels.map((c) => c.id)) : [])],
    [tube.panels, pops, data]
  );
  // Zoom each plot's axes to the events it shows, plus the gates drawn on it.
  // Off while editing: gates need room, and axes must hold still.
  const ranges = useMemo<(Ranges | null)[]>(() => {
    if (!data || !masks || !fit || author) return [];
    return panels.map((saved, i) => {
      const pl = axes[`${tube.id}:${i}`] ?? saved;
      const own = pops.filter((p) => p.parent === pl.source).flatMap((p) => p.gates);
      return Object.fromEntries(
        [pl.x, pl.y].flatMap((id) => {
          const ci = data.channels.findIndex((c) => c.id === id);
          if (ci < 0) return [];
          const corners = own.flatMap((g) =>
            g.poly.flatMap(([u, v]) => [...(g.x === id ? [u] : []), ...(g.y === id ? [v] : [])])
          );
          const mask = pl.source ? (masks[pl.source] ?? null) : null;
          return [[id, extent(data.a, data.channels.length, ci, corners, mask)]];
        })
      );
    });
  }, [data, masks, fit, author, pops, tube.id, panels, axes]);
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
  const shown = useMemo(() => rows.map((r) => r.pop).filter((p) => tubeShow.includes(p.id)), [rows, tubeShow]);
  const owner = useMemo(() => (data && masks ? ownerOf(data.n, masks, shown) : null), [data, masks, shown]);
  const colours = useMemo(() => shown.map((p) => p.color), [shown]);
  // Hover previews one population (everything else fades).
  const focusPop = pops.find((p) => p.id === preview) ?? null;
  const focus = focusPop && masks ? masks[focusPop.id] : null;
  const selPop = pops.find((p) => p.id === selected) ?? null;

  const edit = (fn: (t: TubeDef) => TubeDef) => {
    setWork((w) => ({ ...w, tubes: w.tubes.map((t, i) => (i === ti ? fn(t) : t)) }));
    setDirty(true);
  };
  const editPop = (id: string, fn: (p: PopDef) => PopDef) =>
    edit((t) => ({ ...t, populations: t.populations.map((p) => (p.id === id ? fn(p) : p)) }));
  /** Colour on/off. The last population switched on is the one described under the tree. */
  const toggle = (id: string) => {
    const on = !tubeShow.includes(id);
    const next = on ? [...tubeShow, id] : tubeShow.filter((x) => x !== id);
    setShow((s) => ({ ...s, [tube.id]: next }));
    if (on) setSelected(id);
    else if (selected === id) setSelected(next[next.length - 1] ?? null);
  };
  const toggleBig = (id: string) =>
    setHighlight((h) => {
      const cur = h[tube.id] ?? [];
      return { ...h, [tube.id]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });
  const setAll = (on: boolean) => {
    setShow((s) => ({ ...s, [tube.id]: on ? pops.map((p) => p.id) : [] }));
    if (!on) setSelected(null);
  };

  const onGatePoly = (id: string, gi: number, poly: Pt[]) =>
    editPop(id, (q) => ({ ...q, gates: q.gates.map((g, k) => (k === gi ? { ...g, poly } : g)) }));

  const addPop = (pop: PopDef) => {
    edit((t) => ({ ...t, populations: [...t.populations, pop] }));
    setShow((s) => ({ ...s, [tube.id]: [...(s[tube.id] ?? []), pop.id] }));
    setSelected(pop.id);
  };

  const deletePop = (id: string) => {
    const gone = subtree(pops, id);
    edit((t) => ({
      ...t,
      populations: t.populations.filter((p) => !gone.has(p.id)),
      panels: t.panels.map((pl) => (pl.source && gone.has(pl.source) ? { ...pl, source: undefined } : pl)),
    }));
    if (selected && gone.has(selected)) setSelected(null);
  };

  const discard = () => {
    localStorage.removeItem(draftKey(def.id));
    open(base);
    setDirty(false);
    setSelected(null);
    // The draft may have started from an older version than the one saved now.
    setReload((n) => n + 1);
  };
  const latest = useRef(work);
  latest.current = work;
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
  const editCase = (patch: Partial<CaseDef>) => {
    setWork((w) => ({ ...w, ...patch }));
    setDirty(true);
  };

  const panelGates = (pl: PanelDef): PlotGate[] => {
    const out: PlotGate[] = [];
    for (const pop of pops) {
      // A gate belongs on the plot it was drawn from: same axes, showing its parent's events.
      if (!author && (pop.parent ?? undefined) !== pl.source) continue;
      if (!author && !tubeShow.includes(pop.id) && pop.id !== selected) continue;
      pop.gates.forEach((gate, gi) => {
        if ((gate.x === pl.x && gate.y === pl.y) || (gate.x === pl.y && gate.y === pl.x)) {
          const par = pop.parent ? counts[pop.parent] : data?.n;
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
              className="w-80 max-w-full rounded border bg-background px-2 py-0.5 text-2xl font-bold tracking-tight"
            />
          ) : (
            picker || <h1 className="text-2xl font-bold tracking-tight">{work.title}</h1>
          )}
        </div>
        {work.tubes.length > 1 && (
          <Tabs value={String(ti)} onValueChange={(v) => setTi(Number(v))}>
            <TabsList className="h-9">
              {work.tubes.map((t, i) => (
                <TabsTrigger key={t.id} value={String(i)} title={t.label} className="py-1">
                  Tube {i + 1}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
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
          {!author && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFit((v) => !v)}
              aria-pressed={fit}
              title="Zoom each axis to its events"
              className={fit ? "border-primary bg-primary/10 text-primary" : ""}
            >
              Fit
            </Button>
          )}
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
              total={data?.n ?? 0}
              show={tubeShow}
              highlight={tubeBig}
              author={author}
              onToggle={toggle}
              onHighlight={toggleBig}
              onAll={setAll}
              onHover={setHovered}
              onFocusName={setSelected}
              onEdit={(id, patch) => editPop(id, (p) => ({ ...p, ...patch }))}
              onDelete={deletePop}
            />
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
                {pct(counts[selPop.id], selPop.parent ? counts[selPop.parent] : data?.n)} of{" "}
                {pops.find((p) => p.id === selPop.parent)?.name ?? "all events"} (
                {(counts[selPop.id] ?? 0).toLocaleString()} events)
              </p>
              {author ? (
                <>
                  <p className="mt-1 text-xs text-muted-foreground">{describe(selPop, pops)}</p>
                  <textarea
                    value={selPop.note ?? ""}
                    onChange={(e) => editPop(selPop.id, (p) => ({ ...p, note: e.target.value || undefined }))}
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
              Press Auto and click a cluster, or press Gate and click to place points; Enter closes it. Select a gate to drag its points, click its
              line to add one, double-click a point to remove it.
            </p>
          )}
        </aside>

        <main className="min-w-0">
          {!data || !masks || !owner ? (
            <div className="p-6 text-sm text-muted-foreground">
              {failed ? "This tube's data could not be loaded. Reload the page to try again." : "Loading events…"}
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3">
              {panels.map((saved, i) => {
                const key = `${tube.id}:${i}`;
                const pl = author ? saved : (axes[key] ?? saved);
                return (
                <FlowPlot
                  key={key}
                  scales={scales}
                  ranges={ranges[i] ?? null}
                  onCycleScale={cycleScale}
                  data={data}
                  panel={pl}
                  pops={pops}
                  sourcePop={pops.find((p) => p.id === pl.source)}
                  sourceMask={pl.source ? (masks[pl.source] ?? null) : null}
                  sourceCount={pl.source ? (counts[pl.source] ?? 0) : data.n}
                  owner={owner}
                  colours={colours}
                  focus={focus}
                  focusColour={focusPop?.color ?? null}
                  big={big}
                  gates={panelGates(pl)}
                  showGates={showGates}
                  selected={selected}
                  hovered={hovered}
                  author={author}
                  onToggle={toggle}
                  onSelect={setSelected}
                  onHover={setHovered}
                  onGatePoly={onGatePoly}
                  onDrawn={(poly) => setPending({ poly, x: pl.x, y: pl.y, source: pl.source })}
                  onPanel={(np) => {
                        if (!author) return setAxes((a) => ({ ...a, [key]: np }));
                        setAxes({});
                        // Changing an automatic plot keeps it as one of the case's own.
                        edit((t) => ({
                          ...t,
                          panels: i < t.panels.length ? t.panels.map((q, k) => (k === i ? np : q)) : [...t.panels, np],
                        }));
                      }}
                      onRemove={
                        i < tube.panels.length
                          ? () => {
                              setAxes({});
                              edit((t) => ({ ...t, panels: t.panels.filter((_, k) => k !== i) }));
                            }
                          : undefined
                      }
                    />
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
          )}
        </main>
      </div>

      {combining && data && (
        <CombineDialog
          data={data}
          pops={pops}
          initial={selPop?.id}
          color={spareColor(pops.map((p) => p.color))}
          onClose={() => setCombining(false)}
          onCreate={(pop) => {
            addPop(pop);
            setCombining(false);
          }}
        />
      )}
      <Dialog open={conflict !== null} onOpenChange={(o) => !o && setConflict(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>This case was saved somewhere else</DialogTitle>
            <DialogDescription>
              Someone, or another tab, saved it after you started editing. Open that version and lose your changes here, or
              replace it with yours. A copy of the replaced version is kept.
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
        onClose={() => setPending(null)}
        onCreate={(pop) => {
          addPop(pop);
          setPending(null);
        }}
        onNarrow={(id, poly, x, y) => {
          editPop(id, (p) => ({ ...p, gates: [...p.gates, { x, y, poly }] }));
          setSelected(id);
          setPending(null);
        }}
      />
    </div>
  );
}

function pct(n: number | undefined, of: number | undefined) {
  return of ? `${((100 * (n ?? 0)) / of).toFixed(1)}%` : "–";
}

/** How a population is defined, in words. */
function describe(p: PopDef, pops: PopDef[]) {
  const name = (id: string) => pops.find((q) => q.id === id)?.name ?? "?";
  const gates = p.gates.map((g) => `${g.y} vs ${g.x}`).join(", then ");
  if (!p.combine) return gates ? `Gated on ${gates}` : "No gates (same as parent)";
  const combo = formula(p.combine, name);
  return gates ? `${combo}, then gated on ${gates}` : combo;
}

function NewGateDialog({
  pending,
  pops,
  onClose,
  onCreate,
  onNarrow,
}: {
  pending: Pending | null;
  pops: PopDef[];
  onClose: () => void;
  onCreate: (p: PopDef) => void;
  onNarrow: (id: string, poly: Pt[], x: string, y: string) => void;
}) {
  const [mode, setMode] = useState<"new" | "narrow">("new");
  const [name, setName] = useState("");
  const [parent, setParent] = useState<string>("");
  const [target, setTarget] = useState<string>("");
  const [picked, setPicked] = useState<string | null>(null);
  // Follows the name as it is typed, until a swatch is chosen.
  const color = picked ?? lineageColor(name) ?? spareColor(pops.map((p) => p.color));

  useEffect(() => {
    if (!pending) return;
    setMode("new");
    setName("");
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
          <DialogDescription>Make it a population, or use it to narrow one that already exists.</DialogDescription>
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submit()}
                  placeholder="e.g. Lambda B cells"
                  className="mt-0.5 w-full rounded border bg-background px-2 py-1.5"
                />
              </label>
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
