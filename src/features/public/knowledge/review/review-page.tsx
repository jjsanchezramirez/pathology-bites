"use client";
// A page written by hand: a diagnosis (/e/<slug> when the diagnosis has a review in the knowledge
// base), and the marker and gene pages (/m, /g) in the same layout. The text, tables and diagrams
// are the review's own blocks (kb_pages_review, or a drafted review); the counted tables, slides,
// images, WHO volume links and practice questions are filled from the data at render time, so the
// numbers follow the knowledge base. One reading column, contents on the left.
import { MicroscopeIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, isValidElement, useRef, useState, type ReactElement, type ReactNode } from "react";

import type { FigureConfig } from "@/features/public/flow-sim/page-figures";
import { useAskAlbrightTopic } from "@/features/user/ask-albright/lib/page-topic";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import type { Question } from "@/shared/hooks/use-demo-questions";

import type { EntityFact, EntityImage, ReviewBlock, ReviewData, SourceRef } from "../lib/types";
import { FactsTable } from "./facts-table";
import { Images } from "./images";
import { InlineNodes, InlineText, RefLabels } from "./inline";
import { anchor, headingParts, numberRefs, parseBody, parseCell, parseFactsSpec, parseTable, reviewedLine, type Table } from "./markdown";
import { Mermaid } from "./mermaid";
import { READING_PREFS_SCRIPT } from "./reading-prefs";
import { ReadingTools } from "./reading-tools";
import { SlidesSection, useDxSlides } from "./slides";
import { Toc, type TocItem } from "./toc";
import "./review.css";

// Client-only, and only fetched by the few pages that have a case.
const FlowFigure = dynamic(() => import("@/features/public/flow-sim/FlowFigure").then((m) => m.FlowFigure), {
  ssr: false,
  loading: () => <div className="min-h-[420px]" aria-hidden />,
});

// The front page's question card, client-only as it is there (its images render differently on the server).
const QuestionCard = dynamic(() => import("@/shared/components/common/question-card").then((m) => m.QuestionCard), {
  ssr: false,
  loading: () => <div className="min-h-[400px]" aria-hidden />,
});

export interface ReviewPageProps {
  name: string;
  /** The WHO groups the diagnosis sits in, e.g. Large B-cell lymphomas; `href` defaults to /e/<slug>. */
  crumbs: { name: string; slug: string; href?: string }[];
  /** "DLBCL · ICD-O 9680/3". */
  meta: string | null;
  review: ReviewData;
  facts: EntityFact[];
  images: EntityImage[];
  /** Other WHO volumes with a chapter on this diagnosis. */
  volumes: { book: string; url: string | null }[];
  questions: Question[];
  /** What to search the slide index for. */
  slideQueries: string[];
  /** The flow cytometry figure a [[flow]] block draws. */
  flow?: FigureConfig | null;
  /** The printed masthead's journal line; "Diagnosis review" by default. */
  journal?: string;
  /** Shown in place of "Reviewed by …" when the review has no reviewed date, e.g. "Not reviewed". */
  status?: string | null;
  /** A boxed note under the masthead, e.g. that the page is AI-assisted and not reviewed. */
  notice?: ReactNode;
  /**
   * What an [[x-<name>]] block draws, rendered by the server half of the page (a marker's
   * diagnoses, a gene's markers). A block whose name has no entry drops out, like an empty one.
   */
  extra?: Record<string, ReactNode>;
}

interface Section {
  h2: string;
  id: string;
  blocks: ReviewBlock[];
}

function sectionsOf(blocks: ReviewBlock[]): Section[] {
  const out: Section[] = [];
  for (const b of blocks) {
    const { h2 } = headingParts(b.heading);
    if (out.at(-1)?.h2 !== h2) out.push({ h2, id: anchor(h2), blocks: [] });
    out.at(-1)!.blocks.push(b);
  }
  return out;
}

function refLabel(s: SourceRef) {
  if (s.kind === "classification_chapter")
    return (
      <>
        WHO Classification of Tumours Editorial Board. <i>{s.book}</i>. Chapter: {s.title}.
      </>
    );
  if (s.kind === "web_page") return <>{[s.publisher, s.title].filter(Boolean).join(": ")}.</>;
  return (
    <>
      {s.title.replace(/\.$/, "")}. {s.journal && <i>{s.journal}</i>}
      {s.journal && s.year ? " " : ""}
      {s.year}
      {s.journal || s.year ? "." : ""}
    </>
  );
}

function TestYourself({ questions }: { questions: Question[] }) {
  const [n, setN] = useState(0);
  const q = questions[n];
  if (!q) return null;
  return (
    <div className="ck-noprint">
      <h2 id="test-yourself">Test yourself</h2>
      <div className="ck-small not-prose">
        <QuestionCard
          question={q}
          onNext={questions.length > 1 ? () => setN((n + 1) % questions.length) : undefined}
          nextLabel="Next question"
        />
      </div>
    </div>
  );
}

const COMPUTED = /^\[\[([a-z-]+)/;

export function ReviewPage(p: ReviewPageProps) {
  useAskAlbrightTopic(p.name);
  const { review } = p;
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const { num, order } = numberRefs(review.blocks);
  const refLabels = order.map((id) => (review.sources[id] ? refLabel(review.sources[id]) : null));
  const dx = useDxSlides(p.slideQueries);
  const sections = sectionsOf(review.blocks);
  const [overview, ...rest] = sections;
  // Computed blocks that have nothing to show drop out, with their subsection heading.
  const empty = (b: ReviewBlock) => {
    const c = COMPUTED.exec(b.body)?.[1];
    if (c === "slides") return dx !== null && dx.cases.length === 0;
    if (c === "images") return p.images.length === 0;
    if (c === "flow") return !p.flow;
    if (c === "who-volumes") return p.volumes.length === 0;
    if (c?.startsWith("x-")) return !p.extra?.[c];
    if (c === "facts") {
      const spec = parseFactsSpec(b.body);
      return !spec || !p.facts.some((f) => f.kind === spec.kind);
    }
    return false;
  };

  // Contents: each section, its subsections, the questions and the references.
  const toc: TocItem[] = [{ id: overview.id, label: overview.h2 }];
  for (const s of rest) {
    if (s.h2 === "Related pages" && p.questions.length) toc.push({ id: "test-yourself", label: "Test yourself" });
    toc.push({ id: s.id, label: s.h2 });
    const subs = [...new Set(s.blocks.map((b) => headingParts(b.heading).h3).filter(Boolean))] as string[];
    for (const h3 of subs) {
      const own = s.blocks.filter((b) => headingParts(b.heading).h3 === h3);
      if (own.every(empty)) continue;
      toc.push({ id: anchor(h3), label: h3, sub: true });
    }
  }
  if (!rest.some((s) => s.h2 === "Related pages") && p.questions.length)
    toc.push({ id: "test-yourself", label: "Test yourself" });
  if (order.length) toc.push({ id: "references", label: "References" });

  let tableN = 0;
  let figureN = 0;
  const renderBlocks = (blocks: ReviewBlock[], lede: boolean) => {
    const out: React.ReactNode[] = [];
    let h3: string | null = null;
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const sub = headingParts(b.heading).h3;
      if (sub !== h3) {
        h3 = sub;
        const own = blocks.filter((x) => headingParts(x.heading).h3 === sub);
        if (sub && !own.every(empty))
          out.push(
            <h3 key={`h3-${b.position}`} id={anchor(sub)} className="ck-h3">
              {sub}
            </h3>
          );
      }
      if (b.kind === "list_item") {
        const items = [b];
        while (blocks[i + 1]?.kind === "list_item" && blocks[i + 1].heading === b.heading) items.push(blocks[++i]);
        out.push(
          <ul key={b.position} className="ck-list">
            {items.map((x) => (
              <li key={x.position}>
                <InlineNodes nodes={parseBody(x, num)} />
              </li>
            ))}
          </ul>
        );
        continue;
      }
      if (b.kind === "figure_caption") {
        out.push(
          <p key={b.position} className="ck-small ck-grey ck-cap">
            <InlineNodes nodes={parseBody(b, num)} />
          </p>
        );
        continue;
      }
      if (b.kind === "table") {
        const computed = COMPUTED.exec(b.body)?.[1];
        if (b.body.startsWith("```mermaid")) {
          figureN++;
          const code = b.body.replace(/^```mermaid\n/, "").replace(/\n```$/, "");
          out.push(
            <figure key={b.position} id={`figure-${figureN}`} className="ck-fig">
              <Mermaid code={code} />
            </figure>
          );
        } else if (computed === "slides") {
          out.push(
            dx ? (
              dx.cases.length > 0 && (
                <div key={b.position} className="ck-noprint">
                  <SlidesSection cases={dx.cases} />
                </div>
              )
            ) : (
              <div key={b.position} className="mk-stage animate-pulse" />
            )
          );
        } else if (computed === "images") {
          out.push(
            <div key={b.position} className="ck-noprint">
              <Images images={p.images} diagnosis={p.name} />
            </div>
          );
        } else if (computed === "flow") {
          if (p.flow) {
            figureN++;
            out.push(
              <figure key={b.position} id={`figure-${figureN}`} className="ck-fig">
                <FlowFigure config={p.flow} />
              </figure>
            );
          }
        } else if (computed === "who-volumes") {
          if (p.volumes.length)
            out.push(
              <p key={b.position} className="ck-aside">
                WHO also covers it in {p.volumes.length === 1 ? "one other volume" : `${p.volumes.length} other volumes`}, each with site-specific features and shorter criteria:{" "}
                {p.volumes.map((v, k) => (
                  <Fragment key={v.book}>
                    {v.url ? (
                      <a className="ck-link" href={v.url} target="_blank" rel="noopener noreferrer">
                        {v.book}
                      </a>
                    ) : (
                      v.book
                    )}
                    {k < p.volumes.length - 1 ? ", " : "."}
                  </Fragment>
                ))}
              </p>
            );
        } else if (computed?.startsWith("x-")) {
          const node = p.extra?.[computed];
          if (node) out.push(<Fragment key={b.position}>{node}</Fragment>);
        } else if (computed === "facts") {
          const spec = parseFactsSpec(b.body);
          if (spec) {
            tableN++;
            out.push(
              <FactsTable
                key={b.position}
                id={`table-${tableN}`}
                spec={spec}
                facts={p.facts}
              />
            );
          }
        } else if (b.body.trim().startsWith("|")) {
          tableN++;
          const t = parseTable(b.body);
          out.push(
            <div key={b.position} className="ck-table-wrap">
              <table id={`table-${tableN}`} className="ck-small">
                {t.head.some(Boolean) && (
                  <thead>
                    <tr>
                      {t.head.map((h, k) => (
                        <th key={k}>
                          <InlineText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                {splitGroups(t.rows).map((g, k) => (
                  <tbody key={k}>
                    {g.group && (
                      <tr className="ck-grp">
                        <td colSpan={t.head.length}>
                          <InlineText text={g.group} />
                        </td>
                      </tr>
                    )}
                    {g.rows.map((r, j) => (
                      <tr key={j}>
                        {r.cells.map((c, m) => (
                          <td key={m}>
                            <InlineNodes nodes={parseCell(b, c, r.at[m], num)} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          );
        }
        continue;
      }
      // paragraphs
      const aside = b.body.startsWith("> ");
      const nodes = parseBody(aside ? { ...b, body: b.body.slice(2), refs: b.refs.map((r) => ({ ...r, at: r.at - 2 })) } : b, num);
      if (lede && i === 0) {
        out.push(
          <p key={b.position} className="ck-lede mt-5">
            <InlineNodes nodes={nodes} />
          </p>
        );
      } else {
        out.push(
          <p key={b.position} className={aside ? "ck-aside" : undefined}>
            <InlineNodes nodes={nodes} />
          </p>
        );
      }
    }
    return keepTogether(out);
  };

  return (
    <div ref={root} className="ck ck-wrap" suppressHydrationWarning>
      {/* Applies the saved text size and typeface before the first paint (reading-prefs.ts); the
          data attributes it sets are why this element suppresses the hydration warning. */}
      <script dangerouslySetInnerHTML={{ __html: READING_PREFS_SCRIPT }} />
      <Toc items={toc} />
      <RefLabels.Provider value={refLabels}>
      <TooltipProvider delayDuration={150}>
      <article className="min-w-0">
        {/* Printed only: the reprint masthead's journal line (review.css, @media print). */}
        <div className="ck-printonly ck-journal">
          <span className="ck-brand">
            <MicroscopeIcon aria-hidden />
            <b>Pathology Bites</b>
            <i>{p.journal ?? "Diagnosis review"}</i>
          </span>
          <span>pathologybites.com{path}</span>
        </div>
        <header className="ck-masthead">
        <div id={overview.id} style={{ scrollMarginTop: "5rem" }} className="ck-small ck-grey ck-crumbs">
          {p.crumbs.map((c, k) => (
            <Fragment key={c.slug}>
              {k > 0 && " · "}
              <Link className="ck-quiet" href={c.href ?? `/e/${c.slug}`}>
                {c.name}
              </Link>
            </Fragment>
          ))}
        </div>
        <h1 className="mt-1">{p.name}</h1>
        <div className="ck-head">
          <div className="ck-small ck-grey ck-meta">
            {[p.meta, review.reviewed ? `Reviewed by ${reviewedLine(review)}` : p.status].filter(Boolean).join(" · ")}
          </div>
          <ReadingTools
            root={root}
            title={p.name}
            authors={review.source.authors ?? []}
            citeTitle={review.source.title || p.name}
            reviewed={review.reviewed}
          />
        </div>
        </header>
        {p.notice && (
          <p role="note" className="ck-notice">
            {p.notice}
          </p>
        )}
        <div className="ck-overview">{renderBlocks(overview.blocks, true)}</div>

        <div className="ck-body">
        {rest.map((s) => (
          <Fragment key={s.id}>
            {s.h2 === "Related pages" && <TestYourself questions={p.questions} />}
            <h2 id={s.id}>{s.h2}</h2>
            {renderBlocks(s.blocks, false)}
          </Fragment>
        ))}
        {!rest.some((s) => s.h2 === "Related pages") && <TestYourself questions={p.questions} />}

        </div>

        {order.length > 0 && (
        <section className="ck-refsec">
        <h2 id="references">References</h2>
        <ol className="ck-refs ck-small">
          {order.map((id, i) => {
            const s = review.sources[id];
            if (!s) return <li key={id} id={`ref-${i + 1}`} />;
            const url = s.url ?? (s.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${s.pmid}/` : null);
            return (
              <li key={id} id={`ref-${i + 1}`}>
                {refLabel(s)}{" "}
                {url && (
                  <a className="ck-quiet whitespace-nowrap" href={url} target="_blank" rel="noopener noreferrer">
                    {s.pmid ? `PMID ${s.pmid}` : new URL(url).hostname.replace(/^www\./, "")}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
        </section>
        )}
      </article>
      </TooltipProvider>
      </RefLabels.Provider>
    </div>
  );
}

/** className of a rendered block, or "" (FactsTable reads as a table). */
function cls(n: ReactNode): string {
  if (!isValidElement(n)) return "";
  if (n.type === FactsTable) return "ck-table-wrap";
  return ((n as ReactElement<{ className?: string }>).props.className ?? "") as string;
}

/**
 * Binds blocks that must not be parted when the page is printed in two columns (review.css):
 * a table or diagram with the caption under it (one "exhibit", which spans both columns when
 * wide), and a subheading with the paragraph or list that opens its section.
 */
function keepTogether(out: ReactNode[]): ReactNode[] {
  const res: ReactNode[] = [];
  for (let i = 0; i < out.length; i++) {
    const n = out[i];
    const c = cls(n);
    const next = cls(out[i + 1]);
    const key = isValidElement(n) ? n.key : i;
    if ((c.includes("ck-table-wrap") || c.includes("ck-fig")) && next.includes("ck-cap")) {
      res.push(
        <div key={`x-${key}`} className="ck-exhibit">
          {n}
          {out[++i]}
        </div>
      );
    } else if (
      // a bold "**Label**" line, or any short lead-in, stays with the list it introduces
      isValidElement(n) &&
      n.type === "p" &&
      next.includes("ck-list")
    ) {
      res.push(
        <div key={`k-${key}`} className="ck-keep">
          {n}
          {out[++i]}
        </div>
      );
    } else if (c.includes("ck-h3") && isValidElement(out[i + 1]) && (out[i + 1] as ReactElement).type !== "div" && !next.includes("ck-table-wrap") && !next.includes("ck-fig")) {
      res.push(
        <div key={`k-${key}`} className="ck-keep">
          {n}
          {out[++i]}
        </div>
      );
    } else res.push(n);
  }
  return res;
}

/** Table rows split at group rows, so each group is its own tbody. */
function splitGroups(rows: Table["rows"]) {
  const out: { group: string | null; rows: { cells: string[]; at: number[] }[] }[] = [];
  for (const r of rows) {
    if (r.group !== null || out.length === 0) out.push({ group: r.group, rows: [] });
    if (r.group === null) out.at(-1)!.rows.push(r);
  }
  return out;
}

