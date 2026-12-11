/**
 * The server half of the marker and gene pages (/m, /g) in the review layout. A page with a
 * drafted review (./pilots) shows its text; every other page gets a short overview built from the
 * data, and both get the counted tables: a marker's diagnoses ([[x-reported-in]]), its other
 * names ([[x-names]]) and a gene's tests and alterations ([[x-markers]]).
 */
import { Inter, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";

import { markerKindOf } from "../lib/format";
import type { GenePageData, MarkerPageData, ReviewData, SourceRef } from "../lib/types";
import { blocksFromMarkdown } from "./from-markdown";
import { MarkerFactsTable } from "./marker-facts";
import { alsoWritten, geneMarkdown, kindLabel, markerMarkdown } from "./marker-text";
import type { Pilot } from "./pilots";
import { ReviewPage } from "./review-page";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/* Every marker and gene page carries this until a pathologist has reviewed it (owner, 2026-12-11:
 * "IHC pages and molecular pages, be clear it's not-reviewed / AI-assisted writing"). */
export const NOT_REVIEWED = "Not reviewed";
export const AI_NOTICE = (
  <>
    <b>Not reviewed.</b> This page was written with AI assistance and has not been checked by a
    pathologist yet. Check the cited sources before relying on it.
  </>
);

function reviewOf(name: string, markdown: string, sources: Record<string, SourceRef>, id: string): ReviewData {
  return {
    source: { id, title: name, authors: [], year: null },
    reviewed: "",
    blocks: blocksFromMarkdown(markdown),
    sources,
  };
}

function Fonts({ children }: { children: ReactNode }) {
  return <div className={`${serif.variable} ${inter.variable} bg-white pt-14 md:pt-16`}>{children}</div>;
}

/** A drafted review's Synonyms section has nothing to show when the KB lists no other names. */
export function withoutEmptySynonyms(markdown: string, names: string[]): string {
  return names.length ? markdown : markdown.replace(/\n*## Synonyms\n+\[\[x-names\]\]\n*/, "\n");
}

const geneHref = (symbol: string) => `/g/${encodeURIComponent(symbol)}`;

export function MarkerReview({ d, pilot }: { d: MarkerPageData; pilot: Pilot | null }) {
  const { concept, alteration, genes } = d;
  const names = alsoWritten(d);
  const review = pilot
    ? reviewOf(concept.name, withoutEmptySynonyms(pilot.markdown, names), pilot.sources, `pilot:${pilot.slug}`)
    : reviewOf(concept.name, markerMarkdown(d), {}, `data:${concept.slug}`);

  // The gene(s) behind it lead the masthead, as a diagnosis's WHO groups do.
  const linked = [alteration?.gene, alteration?.partner, ...genes].filter((g): g is NonNullable<typeof g> => !!g);
  const crumbs = linked.map((g) => ({ name: g.name, slug: g.slug, href: geneHref(g.name) }));
  const kind = alteration ? markerKindOf({ kind: "alteration", alteration_kind: alteration.kind }) : concept.kind;
  const meta = [
    kindLabel(kind),
    alteration?.cytoband,
    !linked.length && pilot?.gene ? `Made by ${pilot.gene}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Fonts>
      <ReviewPage
        name={concept.name}
        crumbs={crumbs}
        meta={meta || null}
        status={NOT_REVIEWED}
        notice={AI_NOTICE}
        journal="Marker review"
        review={review}
        facts={[]}
        images={[]}
        volumes={[]}
        questions={[]}
        slideQueries={[]}
        extra={{
          "x-reported-in": d.facts.length ? <MarkerFactsTable facts={d.facts} markerId={concept.id} /> : null,
          "x-names": names.length ? (
            <p>
              {names.join(", ")}
            </p>
          ) : null,
        }}
      />
    </Fonts>
  );
}

const ROLE: Record<string, string> = { five_prime: "5′ partner", three_prime: "3′ partner" };

function GeneMarkers({ d }: { d: GenePageData }) {
  const rows = [...d.markers].sort((a, b) => b.n_diagnoses - a.n_diagnoses || a.marker.name.localeCompare(b.marker.name));
  return (
    <div className="ck-table-wrap">
      <table className="ck-small">
        <thead>
          <tr>
            <th>Test or alteration</th>
            <th>Kind</th>
            <th className="n">Diagnoses</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((m) => (
            <tr key={m.marker.id}>
              <td>
                {/* a marker with no verified finding has no page (it answers not found) */}
                {m.n_diagnoses > 0 ? (
                  <Link className="ck-link" href={`/m/${m.marker.slug}`}>
                    {m.marker.name}
                  </Link>
                ) : (
                  m.marker.name
                )}
              </td>
              <td className="ck-grey">
                {kindLabel(markerKindOf(m.marker))}
                {m.role ? `, ${ROLE[m.role]}` : ""}
              </td>
              <td className="n">{m.n_diagnoses || <span className="ck-grey">none yet</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GeneReview({ d, pilot }: { d: GenePageData; pilot: Pilot | null }) {
  const review = pilot
    ? reviewOf(d.gene.symbol, pilot.markdown, pilot.sources, `pilot:${pilot.slug}`)
    : reviewOf(d.gene.symbol, geneMarkdown(d), {}, `data:${d.gene.slug}`);
  const hgnc = d.hgnc ? (
    <a
      className="ck-quiet"
      href={`https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/${d.hgnc}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {d.hgnc}
    </a>
  ) : null;
  return (
    <Fonts>
      <ReviewPage
        name={d.gene.symbol}
        crumbs={[]}
        meta={["Gene", d.full_name, d.cytoband].filter(Boolean).join(" · ") || null}
        status={NOT_REVIEWED}
        notice={AI_NOTICE}
        journal="Gene review"
        review={review}
        facts={[]}
        images={[]}
        volumes={[]}
        questions={[]}
        slideQueries={[]}
        extra={{
          "x-markers": d.markers.length ? (
            <>
              <GeneMarkers d={d} />
              {hgnc && <p className="ck-small ck-grey ck-cap">Symbol and name per HGNC, {hgnc}.</p>}
            </>
          ) : null,
        }}
      />
    </Fonts>
  );
}
