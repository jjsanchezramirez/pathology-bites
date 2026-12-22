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
 * The one question a new gate asks. A new name makes a population inside the one the plot shows. For a
 * population already there, the gate either refines it (keeps only its cells inside the gate) or adds
 * to it (lets the gate's cells in too).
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
  /** Refine a population: keep only its cells inside the gate. */
  onTrim: (id: string) => void;
}) {
  const [typed, setTyped] = useState<string | null>(null);
  const [at, setAt] = useState(-1);
  const name = typed ?? ideas[0] ?? "";
  const query = (typed ?? "").trim().toLowerCase();
  const known = canWiden(pops, pending.source);

  const own = pops.find((p) => p.id === pending.source && !p.combo);
  const listed = [...(own ? [own] : []), ...known];
  const matches = (p: PopDef, q: string) => p.name.toLowerCase().includes(q.trim().toLowerCase());

  const create = (raw: string) => {
    const nm = raw.trim();
    if (!nm) return;
    const same = known.find((p) => p.name.trim().toLowerCase() === nm.toLowerCase());
    // A name already there: show its row, and let Refine or Add be the answer.
    if (same) {
      setTyped(same.name);
      const above = listed.slice(0, listed.indexOf(same)).filter((p) => matches(p, nm));
      return setAt(above.reduce((n, p) => n + (p === own ? 1 : 2), 0));
    }
    const color = colorFor(nm, pops.map((p) => p.color));
    onCreate({ id: newId(pops, nm), name: nm, color, parent: pending.source, gates: [pending.gate] });
  };
  const names = query ? [] : ideas.slice(1);
  const old = listed.filter((p) => matches(p, query));
  // What the arrow keys walk through: each name, then each population's choices.
  const picks = [
    ...names.map((n) => () => create(n)),
    ...old.flatMap((p) => [() => onTrim(p.id), ...(p === own ? [] : [() => onWiden(p.id)])]),
  ];
  const choice = (i: number, label: string, title: string) => (
    <button
      type="button"
      tabIndex={-1}
      title={title}
      onClick={picks[i]}
      onMouseEnter={() => setAt(i)}
      className={`shrink-0 rounded border px-1.5 py-0.5 text-xs ${i === at ? "border-primary bg-primary/10 text-primary" : "text-muted-foreground"}`}
    >
      {label}
    </button>
  );
  const dot = (color?: string) => (
    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color ?? "#a3a3a3" }} />
  );
  let next = names.length;

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setAt((i) => Math.max(-1, Math.min(picks.length - 1, i + (e.key === "ArrowDown" ? 1 : -1))));
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (picks[at]) picks[at]();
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
        {names.map((n, i) => (
          <button
            key={n}
            type="button"
            tabIndex={-1}
            onClick={picks[i]}
            onMouseEnter={() => setAt(i)}
            className={`flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm ${i === at ? "bg-muted" : ""}`}
          >
            {dot(lineageColor(n))}
            <span className="truncate">{n}</span>
          </button>
        ))}
        {old.length > 0 && (
          <p className="px-2 pt-1.5 pb-0.5 text-xs text-muted-foreground">or use it on</p>
        )}
        {old.map((p) => {
          const i = next;
          next += p === own ? 1 : 2;
          return (
            <div key={p.id} className="flex items-center gap-1.5 px-2 py-1 text-sm">
              {dot(p.color)}
              <span className="min-w-0 flex-1 truncate" title={p.name}>
                {p.name}
              </span>
              {choice(i, "Refine", `Keep only the ${p.name} inside this gate`)}
              {p !== own && choice(i + 1, "Add", `Also count the cells in this gate as ${p.name}`)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
