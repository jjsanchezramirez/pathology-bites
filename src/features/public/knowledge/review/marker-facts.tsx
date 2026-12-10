"use client";
// The counted table on a marker page ([[x-reported-in]]): every diagnosis with a verified result
// for the marker, grouped by result, the best-counted first, in the review page's own table style.
// Long groups open on their first rows; the diagnosis page holds the sentences behind each row.
import Link from "next/link";
import { useState } from "react";

import { frequencyText } from "../lib/format";
import type { MarkerFact } from "../lib/types";

const GROUPS: { label: string; results: string[] }[] = [
  { label: "Positive", results: ["positive", "present"] },
  { label: "Aberrant expression", results: ["aberrant"] },
  { label: "Retained", results: ["retained"] },
  { label: "Negative or lost", results: ["negative", "loss", "absent"] },
  { label: "Wild-type", results: ["wildtype"] },
];

/** How many rows a group shows before "Show all". */
const FIRST = 12;

/**
 * "92%" or "11/12 cases" or "40–67%" where a source gave numbers; else blank, under the same
 * "numbers only" rule as the diagnosis page (the group heading already says the result).
 */
export function caseFigure(f: MarkerFact): { main: string; nn: string } {
  const nn = f.pooled_total ? `${f.pooled_positive}/${f.pooled_total}` : "";
  if (f.pooled_pct != null) return { main: `${Math.round(f.pooled_pct)}%`, nn };
  const t = frequencyText(f);
  return { main: t.figure ?? "", nn: t.figure?.includes("cases") ? "" : nn };
}

export function groupMarkerFacts(facts: MarkerFact[]) {
  const rank = (f: MarkerFact) => [f.pooled_total ?? 0, f.n_sources] as const;
  return GROUPS.map((g) => ({
    label: g.label,
    rows: facts
      .filter((f) => g.results.includes(f.result))
      .sort((a, b) => {
        const [at, as] = rank(a);
        const [bt, bs] = rank(b);
        return bt - at || bs - as || a.subject.name.localeCompare(b.subject.name);
      }),
  })).filter((g) => g.rows.length > 0);
}

export function MarkerFactsTable({ facts, markerId, id }: { facts: MarkerFact[]; markerId: string; id?: string }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const groups = groupMarkerFacts(facts);
  if (groups.length === 0) return null;
  return (
    <div className="ck-table-wrap">
      <table id={id} className="ck-small">
        <thead>
          <tr>
            <th>Diagnosis</th>
            <th className="n">Cases</th>
            <th className="n">Sources</th>
          </tr>
        </thead>
        {groups.map((g) => {
          const all = open.has(g.label);
          const rows = all ? g.rows : g.rows.slice(0, FIRST);
          return (
            <tbody key={g.label}>
              <tr className="ck-grp">
                <td colSpan={3}>
                  {g.label} <span className="ck-grey">({g.rows.length})</span>
                </td>
              </tr>
              {rows.map((f, i) => {
                const v = caseFigure(f);
                const others = f.alternative ? (f.objects ?? []).filter((o) => o.id !== markerId) : [];
                return (
                  <tr key={`${f.subject.id}-${i}`}>
                    <td>
                      <Link className="ck-link" href={`/e/${f.subject.slug}`}>
                        {f.subject.name}
                      </Link>
                      {others.length > 0 && <span className="ck-grey"> (or {others.map((o) => o.name).join(", ")})</span>}
                    </td>
                    <td className="n">
                      <span className="ck-pct">{v.main}</span>
                      {v.nn && <span className="ck-nn">{v.nn}</span>}
                    </td>
                    <td className="n ck-grey">{f.n_sources}</td>
                  </tr>
                );
              })}
              {g.rows.length > FIRST && (
                <tr className="ck-noprint">
                  <td colSpan={3}>
                    <button
                      className="ck-quiet"
                      onClick={() =>
                        setOpen((s) => {
                          const n = new Set(s);
                          if (all) n.delete(g.label);
                          else n.add(g.label);
                          return n;
                        })
                      }
                    >
                      {all ? "Show fewer" : `Show all ${g.rows.length}`}
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}
