import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { entityPage, entityReview } from "@/features/public/knowledge/lib/queries";
import { EntityDefault } from "@/features/public/knowledge/review/entity-default";
import { ReviewEntity } from "@/features/public/knowledge/review/review-entity";
import { plainText } from "@/features/public/knowledge/lib/format";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { sharePreview } from "@/shared/utils/seo";
import { noindexUnless } from "@/features/public/knowledge/lib/indexing";

/* Rendered on request, never stored in Vercel's ISR cache. ISR wrote every page a crawler fetched
 * (HTML and RSC payload) and the free plan allows 200,000 ISR writes a month: crawlers walking
 * thousands of knowledge pages used 75% of that by Dec 10 2026. Repeat visits are served by Vercel's
 * CDN instead (Vercel-CDN-Cache-Control for /e, /m and /g in next.config.ts, which costs no ISR
 * writes) and by Cloudflare, which holds the HTML for a day (zone cache rule). Both caches are
 * emptied on every production deploy: Vercel's by the deploy, Cloudflare's by
 * .github/workflows/purge-kb-cache.yml. The page reads no cookies or request headers, so one
 * cached copy is right for every visitor. */
export const dynamic = "force-dynamic";
/* A render takes 2 to 3 s, so 10 s is plenty. Kept short on purpose: with Fluid Compute off,
 * Vercel bills Function Duration (memory x wall time) for every second a render waits. When the
 * knowledge base is overloaded (a crawler pulling hundreds of cold pages at once) its reads hit
 * their 8 s statement timeout one after another and a render used to hang until 30 s; on Dec 8
 * and Dec 10 2026 those hangs used most of the free 100 GB-hours. A stuck render now gives up at
 * 10 s. tests/vercel-function-limits.test.ts keeps these three routes at 10 s or less. */
export const maxDuration = 10;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if (!KNOWLEDGE_PAGES_ENABLED) return { title: "Not found" };
  const { slug } = await params;
  const [d, review] = await Promise.all([entityPage(slug), entityReview(slug)]);
  if (!d) return { title: "Not found" };
  const def =
    d.concept.definition ?? d.excerpts.find((x) => x.topic === "definition")?.excerpt ?? null;
  const description =
    (def ? plainText(def) : null)?.slice(0, 160) ??
    `${d.concept.name}: WHO classification, immunoprofile and molecular findings.`;
  // "<diagnosis> pathology" is how people search for a diagnosis; the bare name competes with
  // every clinical page that uses it.
  const title = `${d.concept.name} pathology`;
  const path = `/e/${d.concept.slug}`;
  return {
    title,
    description,
    // An old KB slug renders the page in place (no redirect); the canonical
    // address is the current slug, so search engines index one copy.
    alternates: { canonical: path },
    ...sharePreview({
      title,
      description,
      path,
      image: { path: `/api/public/share-card/e/${d.concept.slug}`, alt: d.concept.name },
    }),
    // Only a reviewed diagnosis is offered to search engines (lib/indexing.ts); the page renders
    // the same review below, and both calls are cached for the request.
    ...noindexUnless(review !== null),
  };
}

export default async function EntityPage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { slug } = await params;
  const d = await entityPage(slug);
  if (!d) notFound();

  // A diagnosis with a written review shows it; every other one gets the same layout, assembled
  // from its WHO sentences and knowledge-base data and marked not reviewed.
  const review = await entityReview(slug);
  if (review) return <ReviewEntity d={d} review={review} />;
  return <EntityDefault d={d} />;
}
