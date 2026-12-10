import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent } from "@/shared/components/ui/card";
import { MarkerKindBadge } from "@/shared/components/ui/marker-kind-badge";
import { Separator } from "@/shared/components/ui/separator";
import { MarkerFactTable } from "@/features/public/knowledge/components/fact-table";
import { markerPage } from "@/features/public/knowledge/lib/queries";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { sharePreview } from "@/shared/utils/seo";
import { markerHasContent } from "@/features/public/knowledge/lib/indexing";
import type { ConceptRef } from "@/features/public/knowledge/lib/types";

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
export function generateStaticParams(): { slug: string }[] {
  return [];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if (!KNOWLEDGE_PAGES_ENABLED) return { title: "Not found" };
  const { slug } = await params;
  const d = await markerPage(slug);
  if (!d || !markerHasContent(d)) return { title: "Not found" };
  const title = `${d.concept.name} in pathology`;
  const description = `${d.concept.name}: the diagnoses it is reported in, and how.`;
  const path = `/m/${d.concept.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...sharePreview({ title, description, path }),
  };
}

function GeneLink({ g }: { g: ConceptRef }) {
  return (
    <Link href={`/g/${encodeURIComponent(g.name)}`} className="font-mono hover:underline">
      {g.name}
    </Link>
  );
}

export default async function MarkerPage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { slug } = await params;
  const d = await markerPage(slug);
  // A marker with no verified finding has nothing to show: "not found", like the sitemap (see
  // lib/indexing.ts). Crawlers drop such addresses, where a noindex page kept them coming back.
  if (!d || !markerHasContent(d)) notFound();
  const { concept, alteration, genes, names, facts } = d;

  const badgeKind = alteration ? alteration.kind : concept.kind;
  const seen = new Set<string>([concept.name.toLowerCase()]);
  const alsoWritten = names
    .filter((n) => n.name_type !== "code")
    .map((n) => n.name)
    .filter((n) => {
      const k = n.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-24 pb-10 md:pt-28 md:pb-14">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <MarkerKindBadge kind={badgeKind} />
          {alteration?.cytoband && (
            <Badge
              variant="outline"
              className="border-slate-300 bg-slate-50 font-mono text-slate-700"
            >
              {alteration.cytoband}
            </Badge>
          )}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{concept.name}</h1>
        {concept.definition && (
          <p className="max-w-2xl text-muted-foreground">{concept.definition}</p>
        )}

        {alteration?.gene && (
          <p className="max-w-2xl text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              {alteration.partner ? "Partners (5′ → 3′): " : "Gene: "}
            </span>
            <GeneLink g={alteration.gene} />
            {alteration.partner && (
              <>
                {" · "}
                <GeneLink g={alteration.partner} />
              </>
            )}
          </p>
        )}
        {genes.length > 0 && (
          <p className="max-w-2xl text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Encoded by: </span>
            {genes.map((g, i) => (
              <span key={g.id}>
                {i > 0 && " · "}
                <GeneLink g={g} />
              </span>
            ))}
          </p>
        )}

        {alsoWritten.length > 0 && (
          <p className="max-w-2xl text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Also written: </span>
            {alsoWritten.join(" · ")}
          </p>
        )}
      </header>

      <Separator className="my-8" />

      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Reported in</h2>
          <Badge variant="secondary" className="h-5 px-1.5 text-xs">
            {facts.length}
          </Badge>
        </div>
        <p className="-mt-1 text-sm text-muted-foreground">
          Verified findings only. Each diagnosis page lists the sentences behind its finding, with
          their sources. A frequency is given only where a source states a percentage or case
          counts.
        </p>
        <Card>
          <CardContent className="p-0">
            {facts.length > 0 ? (
              <MarkerFactTable facts={facts} markerId={concept.id} />
            ) : (
              <p className="p-4 text-sm text-muted-foreground">
                Structured facts about {concept.name} are not yet available.
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
