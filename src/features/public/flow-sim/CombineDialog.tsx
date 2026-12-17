"use client";

import { Minus, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/shared/components/ui/dialog";
import { computeMasks, count, treeOrder } from "./gate-math";
import { lineageColor } from "./palette";
import type { Combine, EventData, PopDef } from "./types";

/** "Lymphocytes + Monocytes − B cells" */
export function formula(c: Combine, name: (id: string) => string): string {
  return c.add.map(name).join(" + ") + c.subtract.map((id) => ` − ${name(id)}`).join("");
}

/** Make a population by adding and subtracting others: tap + or − next to each one. */
export function CombineDialog({
  data,
  pops,
  clean,
  initial,
  color,
  onClose,
  onCreate,
}: {
  data: EventData;
  pops: PopDef[];
  /** Events that pass the cleanup gates; null = all. */
  clean: Uint8Array | null;
  /** Population that starts out added. */
  initial?: string;
  /** Used when the name does not suggest a lineage color. */
  color: string;
  onClose: () => void;
  onCreate: (p: PopDef) => void;
}) {
  const [terms, setTerms] = useState<Combine>({ add: initial ? [initial] : [], subtract: [] });
  const [name, setName] = useState("");
  const nameOf = (id: string) => pops.find((p) => p.id === id)?.name ?? "?";

  /** Tapping the active sign again takes the population back out. */
  const toggle = (id: string, sign: keyof Combine) =>
    setTerms((t) => {
      const without = { add: t.add.filter((x) => x !== id), subtract: t.subtract.filter((x) => x !== id) };
      return t[sign].includes(id) ? without : { ...without, [sign]: [...without[sign], id] };
    });

  const draft: PopDef = useMemo(() => {
    let id = "combo";
    for (let k = 2; pops.some((p) => p.id === id); k++) id = `combo-${k}`;
    // It sits under the one population it is carved from, or beside the ones it joins.
    const added = pops.filter((p) => terms.add.includes(p.id));
    const parent =
      added.length === 1 ? added[0].id : added.every((p) => p.parent === added[0]?.parent) ? added[0]?.parent : undefined;
    return { id, name: "", color, parent, gates: [], combine: terms };
  }, [pops, color, terms]);
  const ready = terms.add.length > 0 && terms.add.length + terms.subtract.length > 1;
  const n = useMemo(
    () => (ready ? count(computeMasks(data, [...pops, draft], clean)[draft.id]) : 0),
    [ready, data, pops, draft, clean]
  );
  const text = formula(terms, nameOf);
  const create = () => {
    const finalName = name.trim() || text;
    onCreate({ ...draft, name: finalName, color: lineageColor(name.trim()) ?? color });
  };

  const sign = (p: PopDef, key: keyof Combine) => {
    const Icon = key === "add" ? Plus : Minus;
    return (
      <Button
        variant={terms[key].includes(p.id) ? "default" : "outline"}
        size="icon"
        className="h-7 w-7"
        aria-pressed={terms[key].includes(p.id)}
        aria-label={`${key === "add" ? "Add" : "Subtract"} ${p.name}`}
        onClick={() => toggle(p.id, key)}
      >
        <Icon className="h-3.5 w-3.5" />
      </Button>
    );
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Combine populations</DialogTitle>
        </DialogHeader>
        <div className="max-h-[45vh] space-y-1 overflow-y-auto text-sm">
          {treeOrder(pops).map(({ pop }) => (
            <div key={pop.id} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: pop.color }} />
              <span className="min-w-0 flex-1 truncate">{pop.name}</span>
              {sign(pop, "add")}
              {sign(pop, "subtract")}
            </div>
          ))}
        </div>
        <p className="min-h-10 rounded-md bg-muted px-3 py-2 text-sm">
          {ready ? (
            <>
              {text} <span className="text-muted-foreground">= {n.toLocaleString()} events</span>
            </>
          ) : (
            <span className="text-muted-foreground">Tap + or − on at least two populations</span>
          )}
        </p>
        <input
          aria-label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ready && create()}
          placeholder="Name (optional)"
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
        />
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={create} disabled={!ready}>
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
