"use client";
// A review page's counted table ([[facts test_result]] / [[facts carries]]): the shown facts of the
// diagnosis, grouped and ordered as the review lists them, with today's pooled numbers. A row's
// number opens the sentences it was counted from.
import { Fragment, useState } from "react";
import Link from "next/link";

import { frequencyText, sourceFigure, sourceLabel } from "../lib/format";
import type { EntityFact } from "../lib/types";
import type { FactsSpec } from "./markdown";
import { InlineText } from "./inline";

const name = (f: EntityFact) => (f.objects ?? (f.object ? [f.object] : [])).map((o) => o.name).join(" or ");

const POSITIVE = new Set(["positive", "present", "retained"]);

/**
 * The figure as the standard page gives it (frequencyText: pooled cases, else the sources' range;
 * "numbers only"), led by the result when it is not a positive one: a negative fact's percentage is
 * the share of cases that are negative ("negative 98%"), never a positive rate.
 */
function value(f: EntityFact): { main: string; nn: string } {
  const pooled = f.pooled_total ? `${f.pooled_positive}/${f.pooled_total}` : "";
  const figure = f.pooled_pct != null ? `${Math.round(f.pooled_pct)}%` : pooled ? null : frequencyText(f).figure;
  if (POSITIVE.has(f.result)) return { main: figure ?? f.result, nn: pooled };
  return { main: [f.result, figure].filter(Boolean).join(" "), nn: pooled };
}

export function FactsTable({
  spec,
  facts,
  id,
}: {
  spec: FactsSpec;
  facts: EntityFact[];
  id: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const mine = facts.filter((f) => f.kind === spec.kind && !f.alternative && f.result !== "value");
  const used = new Set<EntityFact>();
  const groups = spec.groups.map((g) => ({
    label: g.label,
    rows: g.items.flatMap((it) =>
      mine
        .filter((f) => name(f).toLowerCase() === it.name.toLowerCase())
        .map((f) => (used.add(f), { f, label: it.label, col: it.col }))
    ),
    rest: g.rest,
  }));
  for (const g of groups)
    if (g.rest)
      g.rows = mine
        .filter((f) => !used.has(f))
        .sort((a, b) => (b.pooled_total ?? 0) - (a.pooled_total ?? 0) || name(a).localeCompare(name(b)))
        .map((f) => ({ f, label: name(f), col: null }));
  const shown = groups.filter((g) => g.rows.length > 0);
  if (shown.length === 0) return null;
  const hasCol = shown.some((g) => g.rows.some((r) => r.col));
  const span = hasCol ? 3 : 2;
  const italic = spec.kind === "carries";
  // No row with a number: the column holds results, not case counts (frequency words only beside
  // a number, owner 2026-12-05).
  const counted = shown.some((g) => g.rows.some((r) => r.f.pooled_total || r.f.pooled_pct != null));

  return (
    <div className="ck-table-wrap">
      <table id={id} className="ck-small">
        <thead>
          <tr>
            <th>{spec.kind === "carries" ? "Alteration" : "Marker"}</th>
            <th className="n">{counted ? "Cases" : "Result"}</th>
            {hasCol && <th className="n">LymphGen</th>}
          </tr>
        </thead>
        {shown.map((g) => (
          <tbody key={g.label}>
            <tr className="ck-grp">
              <td colSpan={span}>
                <InlineText text={g.label} />
              </td>
            </tr>
            {g.rows.map(({ f, label, col }) => {
              const key = `${g.label}|${label}|${f.result}`;
              const v = value(f);
              const isOpen = open === key;
              // "MYD88 mutation": the gene symbol in italics, the kind of change after it
              const [gene, ...kind] = label.split(" ");
              const isGene = /^[A-Z][A-Z0-9-]*$/.test(gene) && kind.length > 0;
              return (
                <Fragment key={key}>
                  <tr>
                    <td>
                      {italic && isGene ? (
                        <>
                          <i>{gene}</i> <span className="ck-grey">{kind.join(" ")}</span>
                        </>
                      ) : f.object && !f.objects?.length ? (
                        <Link className="ck-link" href={`/m/${f.object.slug}`}>
                          {label}
                        </Link>
                      ) : (
                        label
                      )}
                    </td>
                    <td className="n">
                      <button
                        className="ck-num"
                        onClick={() => setOpen(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        title="Show the sources"
                      >
                        <span className="ck-pct">{v.main}</span>
                        <span className="ck-nn">{v.nn}</span>
                      </button>
                    </td>
                    {hasCol && <td className="n ck-grey">{col ?? ""}</td>}
                  </tr>
                  {isOpen && (
                    <tr className="ck-src">
                      <td colSpan={span}>
                        <ul>
                          {f.sources.map((x, i) => {
                            const l = sourceLabel(x.source);
                            const fig = sourceFigure(x);
                            return (
                              <li key={i}>
                                {l.href ? (
                                  <a className="ck-quiet" href={l.href} target="_blank" rel="noopener noreferrer">
                                    {l.text}
                                  </a>
                                ) : (
                                  l.text
                                )}
                                {fig && ` (${x.result} ${fig})`}
                              </li>
                            );
                          })}
                        </ul>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        ))}
      </table>
      <p className="ck-small ck-grey ck-live">Live knowledge-base data: these numbers update as papers are added.</p>
    </div>
  );
}

