import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent } from "@/shared/components/ui/card";
import { MarkerKindBadge } from "@/shared/components/ui/marker-kind-badge";
import { Separator } from "@/shared/components/ui/separator";
import { genePage } from "@/features/public/knowledge/lib/queries";
import { markerKindOf } from "@/features/public/knowledge/lib/format";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { geneHasContent } from "@/features/public/knowledge/lib/indexing";
import { sharePreview } from "@/shared/utils/seo";

/* Rendered on the first request, then served from Vercel's cache for a day (ISR). The
 * knowledge base changes only when it is re-shipped, and a deploy starts a fresh cache. */
export const revalidate = 86400;
export const dynamicParams = true;
/* A render takes 2 to 3 s, so 10 s is plenty. Kept short on purpose: with Fluid Compute off,
 * Vercel bills Function Duration (memory x wall time) for every second a render waits. When the
 * knowledge base is overloaded (a crawler pulling hundreds of cold pages at once) its reads hit
 * their 8 s statement timeout one after another and a render used to hang until 30 s; on Dec 8
 * and Dec 10 2026 those hangs used most of the free 100 GB-hours. A stuck render now gives up at
 * 10 s. tests/vercel-function-limits.test.ts keeps these three routes at 10 s or less. */
export const maxDuration = 10;

/** Empty on purpose: nothing is built ahead of time, but the route becomes ISR, not
 * render-on-every-request (see the note on generateStaticParams in e/[slug]/page.tsx). */
export function generateStaticParams(): { symbol: string }[] {
  return [];
}

type Params = { params: Promise<{ symbol: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if (!KNOWLEDGE_PAGES_ENABLED) return { title: "Not found" };
  // The segment arrives already decoded (in production even twice: /g/TP%25353 reaches TP53), so
  // the page must not decode it again; the canonical below folds such stray addresses into one.
  const { symbol } = await params;
  const d = await genePage(symbol);
  if (!d || !geneHasContent(d)) return { title: "Not found" };
  const title = `${d.gene.symbol} gene in pathology`;
  const description =
    d.full_name ?? `${d.gene.symbol}: the tests and alterations that reference it.`;
  // the address the app's links and the sitemap use (fact-table.tsx, sitemap-entries.ts)
  const path = `/g/${encodeURIComponent(d.gene.symbol)}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...sharePreview({ title, description, path }),
  };
}

const ROLE: Record<string, string> = { five_prime: "5′ partner", three_prime: "3′ partner" };

export default async function GenePage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { symbol } = await params;
  const d = await genePage(symbol);
  // No marker naming the gene has a verified finding: "not found", like the sitemap (see
  // lib/indexing.ts). Crawlers drop such addresses, where a noindex page kept them coming back.
  if (!d || !geneHasContent(d)) notFound();
  const { gene, full_name, hgnc, cytoband, markers } = d;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-24 pb-10 md:pt-28 md:pb-14">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="border-violet-300 bg-violet-50 text-violet-700">
            Gene
          </Badge>
          {cytoband && (
            <Badge
              variant="outline"
              className="border-slate-300 bg-slate-50 font-mono text-slate-700"
            >
              {cytoband}
            </Badge>
          )}
        </div>
        <h1 className="font-mono text-3xl font-semibold tracking-tight md:text-4xl">
          {gene.symbol}
        </h1>
        {full_name && <p className="max-w-2xl text-muted-foreground">{full_name}</p>}
        {hgnc && (
          <p className="text-xs text-muted-foreground">
            Symbol and name per HGNC ·{" "}
            <a
              href={`https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/${hgnc}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground hover:underline"
            >
              {hgnc}
            </a>
          </p>
        )}
      </header>

      <Separator className="my-8" />

      {markers.length > 0 ? (
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold">Tests and alterations referencing it</h2>
            <Badge variant="secondary" className="h-5 px-1.5 text-xs">
              {markers.length}
            </Badge>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {markers.map((m) => (
              <Card key={m.marker.id}>
                <CardContent className="flex flex-col gap-2 p-4">
                  {/* a marker with no verified finding has no page (it answers not found) */}
                  {m.n_diagnoses > 0 ? (
                    <Link href={`/m/${m.marker.slug}`} className="font-medium hover:underline">
                      {m.marker.name}
                    </Link>
                  ) : (
                    <span className="font-medium">{m.marker.name}</span>
                  )}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <MarkerKindBadge
                      kind={markerKindOf(m.marker)}
                      className="text-[10px] px-1.5 py-0"
                    />
                    {m.role && (
                      <span className="text-xs text-muted-foreground">{ROLE[m.role]}</span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {m.n_diagnoses > 0
                        ? `· ${m.n_diagnoses} ${m.n_diagnoses === 1 ? "diagnosis" : "diagnoses"}`
                        : "· no verified findings yet"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : (
        <p className="text-muted-foreground">
          No test or alteration in the knowledge base references this gene yet.
        </p>
      )}
    </div>
  );
}
