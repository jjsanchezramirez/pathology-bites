/**
 * Verified stain and alteration facts, one row per fact.
 *
 * A fact is the knowledge base's one answer for a diagnosis × test (or
 * alteration): its result, how often, and how many sources say so. Only facts
 * marked `shown` (verified) ever reach these tables. On the diagnosis page each
 * row also lists the sentences behind it, each with its own source, its own
 * result and its own figure as printed — so a reader can always see where the
 * answer came from and whether the sources differ. A verified fact limited to
 * a subgroup of the diagnosis is never a row of its own: it is nested under
 * its parent row (owner, 2026-12-06: verified scoped rows only).
 *
 * Frequency words follow the owner's rule: shown only when a source gave a
 * percentage or case counts; otherwise the fact is "reported".
 *
 * Server component. Expand/collapse is native <details>, so no client JS ships.
 */
import Link from "next/link";
import { Fragment } from "react";

import { Badge } from "@/shared/components/ui/badge";
import { EntityKindBadge } from "@/shared/components/ui/entity-kind-badge";
import { CallBadge, MarkerKindBadge } from "@/shared/components/ui/marker-kind-badge";
import { ProseText, PubMedLink } from "@/features/public/knowledge/components/attributed-excerpt";
import {
  frequencyText,
  markerKindOf,
  sourceFigure,
  sourceFrequency,
  sourceLabel,
} from "@/features/public/knowledge/lib/format";
import type {
  ConceptRef,
  EntityFact,
  FactCore,
  FactSource,
  MarkerFact,
  ScopedFact,
} from "@/features/public/knowledge/lib/types";

const TABLE_BADGE = "text-[10px] px-1.5 py-0";

function ConceptLink({ c }: { c: ConceptRef }) {
  const href = c.kind === "gene" ? `/g/${encodeURIComponent(c.name)}` : `/m/${c.slug}`;
  return (
    <Link href={href} className="font-medium hover:underline">
      {c.name}
    </Link>
  );
}

/** "IDH1 mutation", or for an either-or row "IDH1 mutation or IDH2 mutation". */
function ObjectCell({ f }: { f: FactCore & { object?: ConceptRef | null } }) {
  const objects = f.alternative ? (f.objects ?? []) : f.object ? [f.object] : (f.objects ?? []);
  const first = objects[0];
  return (
    <>
      {f.alternative && (
        <div className="text-xs text-muted-foreground">one or more of</div>
      )}
      <div>
        {objects.map((o, i) => (
          <span key={o.id}>
            {i > 0 && (
              <span className="text-muted-foreground">
                {i === objects.length - 1 ? " or " : ", "}
              </span>
            )}
            <ConceptLink c={o} />
          </span>
        ))}
      </div>
      {first && !f.alternative && (
        <div className="mt-1">
          <MarkerKindBadge kind={markerKindOf(first)} className={TABLE_BADGE} />
        </div>
      )}
    </>
  );
}

function ResultCell({ f }: { f: FactCore }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <CallBadge call={f.result} className={TABLE_BADGE} />
      {f.intensity && <span className="text-xs text-muted-foreground">{f.intensity}</span>}
    </div>
  );
}

function FrequencyCell({ f }: { f: FactCore }) {
  const { word, figure } = frequencyText(f);
  return (
    <div className="flex flex-col gap-0.5">
      <span className={word === "reported" ? "text-xs text-muted-foreground" : "text-sm"}>
        {word}
      </span>
      {figure && (
        <span
          className="font-mono text-xs"
          title="Percentages as the sources state them; case counts pooled across sources"
        >
          {figure}
        </span>
      )}
      {f.conflicting && (
        <Badge
          variant="outline"
          className={`w-fit border-amber-300 bg-amber-50 text-amber-700 ${TABLE_BADGE}`}
          title="The sources behind this fact give different frequencies"
        >
          Sources differ
        </Badge>
      )}
    </div>
  );
}

function SourceLine({ s }: { s: FactSource }) {
  const label = sourceLabel(s.source);
  const figure = sourceFigure(s);
  const word = sourceFrequency(s);
  return (
    <li className="flex flex-col gap-1 py-1.5 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
        <CallBadge call={s.result} className={TABLE_BADGE} />
        {word && <span className="text-muted-foreground">{word}</span>}
        {figure && <span className="font-mono">{figure}</span>}
        {s.pattern && <span className="text-muted-foreground">({s.pattern})</span>}
        <span className="text-muted-foreground/60" aria-hidden="true">
          ·
        </span>
        {label.href ? (
          <a
            href={label.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/80 hover:text-foreground hover:underline"
          >
            {label.text}
          </a>
        ) : (
          <span className="text-foreground/80">{label.text}</span>
        )}
      </div>
      {s.quote && (
        <blockquote className="border-l-2 border-muted-foreground/30 pl-2 text-xs italic leading-relaxed text-foreground/90">
          <ProseText body={s.quote} />
        </blockquote>
      )}
      {s.pmids.length > 0 && (
        <p className="pl-2 text-xs text-muted-foreground">
          Cites{" "}
          {s.pmids.map((id, i) => (
            <span key={id}>
              {i > 0 && ", "}
              <PubMedLink id={id} />
            </span>
          ))}
        </p>
      )}
    </li>
  );
}

function SourcesCell({ f }: { f: EntityFact }) {
  const n = Math.max(f.n_sources, f.sources.length);
  return (
    <div className="flex flex-col gap-1">
      {f.rolled_up && f.variants && f.variants.length > 0 && (
        <p className="text-xs text-muted-foreground">
          From its variants:{" "}
          {f.variants.map((v, i) => (
            <span key={v.id}>
              {i > 0 && ", "}
              <ConceptLink c={v} />
            </span>
          ))}
        </p>
      )}
      {f.sources.length > 0 ? (
        <details className="text-xs">
          <summary className="cursor-pointer select-none text-muted-foreground hover:text-foreground">
            {n} {n === 1 ? "source" : "sources"}
            {f.sources.length < n ? ` (${f.sources.length} shown)` : ""}
          </summary>
          <ul className="mt-1.5 divide-y divide-border/60">
            {f.sources.map((s, i) => (
              <SourceLine key={`${s.source.id}-${i}`} s={s} />
            ))}
          </ul>
        </details>
      ) : (
        <span className="text-xs text-muted-foreground">
          {n} {n === 1 ? "source" : "sources"}
        </span>
      )}
    </div>
  );
}

function factKey(f: FactCore, i: number): string {
  return `${f.kind}-${(f.objects ?? []).map((o) => o.id).join("+")}-${i}`;
}

/**
 * A verified fact limited to a subgroup of the diagnosis, nested under its
 * parent row: the same test in a subgroup, or a variant's share of its
 * gene-level alteration (PDGFRA p.D842V, 55% "among PDGFRA mutations").
 */
function ScopedRow({ f, parent }: { f: ScopedFact; parent: EntityFact }) {
  const sameObject = f.object?.id === parent.object?.id;
  const subgroup = f.scope?.name ?? f.scope_note;
  return (
    <tr className="border-b bg-muted/20 align-top last:border-0">
      <td className="py-2 pl-8 pr-4">
        <div className="border-l-2 border-muted-foreground/30 pl-3">
          {!sameObject && f.object && (
            <div>
              <ConceptLink c={f.object} />
              <div className="mt-1">
                <MarkerKindBadge kind={markerKindOf(f.object)} className={TABLE_BADGE} />
              </div>
            </div>
          )}
          {subgroup && (
            <p className={`text-xs ${sameObject ? "" : "mt-1"}`}>
              <span className="text-muted-foreground">Subgroup: </span>
              {subgroup}
            </p>
          )}
        </div>
      </td>
      <td className="whitespace-nowrap px-4 py-2">
        <ResultCell f={f} />
      </td>
      <td className="whitespace-nowrap px-4 py-2">
        <FrequencyCell f={f} />
      </td>
      <td className="min-w-[20rem] px-4 py-2">
        <SourcesCell f={f} />
      </td>
    </tr>
  );
}

/** The diagnosis page: one row per verified fact, with the sentences behind it. */
export function EntityFactTable({ facts, testLabel }: { facts: EntityFact[]; testLabel: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-2 font-medium">{testLabel}</th>
            <th className="px-4 py-2 font-medium">Result</th>
            <th className="px-4 py-2 font-medium">How often</th>
            <th className="px-4 py-2 font-medium">Sources</th>
          </tr>
        </thead>
        <tbody>
          {facts.map((f, i) => (
            <Fragment key={factKey(f, i)}>
              <tr className="border-b align-top last:border-0">
                <td className="px-4 py-2">
                  <ObjectCell f={f} />
                </td>
                <td className="whitespace-nowrap px-4 py-2">
                  <ResultCell f={f} />
                </td>
                <td className="whitespace-nowrap px-4 py-2">
                  <FrequencyCell f={f} />
                </td>
                <td className="min-w-[20rem] px-4 py-2">
                  <SourcesCell f={f} />
                </td>
              </tr>
              {(f.scoped ?? []).map((s, j) => (
                <ScopedRow key={`${factKey(f, i)}-scoped-${j}`} f={s} parent={f} />
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The marker page: one row per diagnosis with a verified fact about this test
 * or alteration. Compact — the sentences live on each diagnosis's own page.
 */
export function MarkerFactTable({ facts, markerId }: { facts: MarkerFact[]; markerId: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-2 font-medium">Diagnosis</th>
            <th className="px-4 py-2 font-medium">Result</th>
            <th className="px-4 py-2 font-medium">How often</th>
            <th className="px-4 py-2 font-medium">Sources</th>
          </tr>
        </thead>
        <tbody>
          {facts.map((f, i) => {
            const others = f.alternative
              ? (f.objects ?? []).filter((o) => o.id !== markerId)
              : [];
            return (
              <tr key={`${f.subject.id}-${i}`} className="border-b align-top last:border-0">
                <td className="px-4 py-2">
                  <Link href={`/e/${f.subject.slug}`} className="font-medium hover:underline">
                    {f.subject.name}
                  </Link>
                  <div className="mt-1">
                    <EntityKindBadge kind={f.subject.kind} className={TABLE_BADGE} />
                  </div>
                  {others.length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      as one of: {others.map((o) => o.name).join(", ")}
                    </p>
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-2">
                  <ResultCell f={f} />
                </td>
                <td className="whitespace-nowrap px-4 py-2">
                  <FrequencyCell f={f} />
                </td>
                <td className="whitespace-nowrap px-4 py-2 text-xs text-muted-foreground">
                  {f.n_sources} {f.n_sources === 1 ? "source" : "sources"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
