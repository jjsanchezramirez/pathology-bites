import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MarkerReview } from "@/features/public/knowledge/review/marker-review";
import { MARKER_PILOTS } from "@/features/public/knowledge/review/pilots";
import { markerPage } from "@/features/public/knowledge/lib/queries";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { sharePreview } from "@/shared/utils/seo";
import { markerHasContent } from "@/features/public/knowledge/lib/indexing";

/* Rendered on request and cached on Vercel's CDN and Cloudflare, not in Vercel's ISR cache, so
 * crawlers don't use up the free ISR writes (see the note on `dynamic` in e/[slug]/page.tsx). */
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

export default async function MarkerPage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { slug } = await params;
  const d = await markerPage(slug);
  // A marker with no verified finding has nothing to show: "not found", like the sitemap (see
  // lib/indexing.ts). Crawlers drop such addresses, where a noindex page kept them coming back.
  if (!d || !markerHasContent(d)) notFound();
  // The review layout of the diagnosis pages: a drafted review where there is one, else an
  // overview built from the data, with the counted table of diagnoses either way.
  return <MarkerReview d={d} pilot={MARKER_PILOTS[d.concept.slug] ?? null} />;
}
