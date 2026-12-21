"use client";

import { useState } from "react";
import { newId } from "./combine";
import { canWiden } from "./gate-groups";
import { colorFor, lineageColor } from "./palette";
import type { Gate, PopDef } from "./types";

/** A gate just drawn, waiting for its name. */
export interface Pending {
  gate: Gate;
  /** The population whose events its plot showed. */
  source?: string;
  /** The plot it was drawn on. */
  plot: string;
}

/**
 * The one question a new gate asks. A new name makes a population inside the one the plot shows; the
 * name of a population already there gives that population another gate; on a plot of a population's
 * own cells, it can instead clean that population: keep only its cells inside the gate.
 */
export function NameGate({
  pending,
  pops,
  ideas,
  onCreate,
  onWiden,
  onTrim,
}: {
  pending: Pending;
  pops: PopDef[];
  ideas: string[];
  onCreate: (p: PopDef) => void;
  onWiden: (id: string) => void;
  /** Clean the population whose plot this is: keep only its cells inside the gate. */
  onTrim: (id: string) => void;
}) {
  const [typed, setTyped] = useState<string | null>(null);
  const [at, setAt] = useState(-1);
  const name = typed ?? ideas[0] ?? "";
  const query = (typed ?? "").trim().toLowerCase();
  const known = canWiden(pops, pending.source);

  const create = (raw: string) => {
    const nm = raw.trim();
    if (!nm) return;
    const same = known.find((p) => p.name.trim().toLowerCase() === nm.toLowerCase());
    if (same) return onWiden(same.id);
    const color = colorFor(nm, pops.map((p) => p.color));
    onCreate({ id: newId(pops, nm), name: nm, color, parent: pending.source, gates: [pending.gate] });
  };
  const own = pops.find((p) => p.id === pending.source && !p.combo);
  const rows = [
    ...(own && !query
      ? [{ key: "trim", name: `Clean ${own.name}: keep only these`, color: own.color as string | undefined, old: false, pick: () => onTrim(own.id) }]
      : []),
    ...(query ? [] : ideas.slice(1)).map((n) => ({ key: `new:${n}`, name: n, color: lineageColor(n), old: false, pick: () => create(n) })),
    ...known
      .filter((p) => p.name.toLowerCase().includes(query))
      .map((p) => ({ key: p.id, name: p.name, color: p.color as string | undefined, old: true, pick: () => onWiden(p.id) })),
  ];
  const firstOld = rows.findIndex((r) => r.old);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setAt((i) => Math.max(-1, Math.min(rows.length - 1, i + (e.key === "ArrowDown" ? 1 : -1))));
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (rows[at]) rows[at].pick();
          else create(name);
        }
      }}
    >
      <input
        autoFocus
        onFocus={(e) => typed === null && e.target.select()}
        value={name}
        onChange={(e) => {
          setTyped(e.target.value);
          setAt(-1);
        }}
        aria-label="Name this gate"
        placeholder="Name this gate"
        maxLength={200}
        className="w-full rounded-md border bg-background px-2 py-1.5 text-sm"
      />
      <div className="mt-1 max-h-52 overflow-y-auto">
        {rows.map((r, i) => (
          <div key={r.key}>
            {i === firstOld && <p className="px-2 pt-1.5 pb-0.5 text-xs text-muted-foreground">or add it to</p>}
            <button
              type="button"
              tabIndex={-1}
              onClick={r.pick}
              onMouseEnter={() => setAt(i)}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm ${i === at ? "bg-muted" : ""}`}
            >
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: r.color ?? "#a3a3a3" }} />
              <span className="truncate">{r.name}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
