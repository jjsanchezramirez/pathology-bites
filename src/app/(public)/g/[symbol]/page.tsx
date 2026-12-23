import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GeneReview } from "@/features/public/knowledge/review/marker-review";
import { GENE_PILOTS } from "@/features/public/knowledge/review/pilots";
import { genePage, sitemapSlugs } from "@/features/public/knowledge/lib/queries";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { geneHasContent } from "@/features/public/knowledge/lib/indexing";
import { sharePreview } from "@/shared/utils/seo";

/* Built once per deploy as static HTML, for the gene pages the sitemap lists. A crawler then reads
 * a file from Vercel's CDN and runs no function, so it costs no Fluid Active CPU. Any other symbol
 * is a 404 (dynamicParams = false): nothing is rendered or written on demand, so the ISR allowance
 * is untouched. Content reaches the site with the next deploy, which is why deploys are batched.
 * Cloudflare's copy is purged after each production deploy by purge-kb-cache.yml. */
export async function generateStaticParams() {
  if (!KNOWLEDGE_PAGES_ENABLED) return [];
  // Fail closed: if the list cannot be read, the build fails and the previous deployment stays live.
  const lists = await sitemapSlugs();
  const slugs = lists?.genes ?? [];
  if (slugs.length === 0) throw new Error("g: no listed pages from the knowledge base; not building");
  return slugs.map((symbol) => ({ symbol }));
}
export const dynamicParams = false;
/* A render takes 2 to 3 s, so 10 s is plenty. Kept short on purpose: with Fluid Compute off,
 * Vercel bills Function Duration (memory x wall time) for every second a render waits. When the
 * knowledge base is overloaded (a crawler pulling hundreds of cold pages at once) its reads hit
 * their 8 s statement timeout one after another and a render used to hang until 30 s; on Dec 8
 * and Dec 10 2026 those hangs used most of the free 100 GB-hours. A stuck render now gives up at
 * 10 s. tests/vercel-function-limits.test.ts keeps these three routes at 10 s or less. */
export const maxDuration = 10;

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

export default async function GenePage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { symbol } = await params;
  const d = await genePage(symbol);
  // No marker naming the gene has a verified finding: "not found", like the sitemap (see
  // lib/indexing.ts). Crawlers drop such addresses, where a noindex page kept them coming back.
  if (!d || !geneHasContent(d)) notFound();
  // The review layout of the diagnosis pages: a drafted review where there is one, else an
  // overview built from the data, with the table of the gene's tests and alterations either way.
  return <GeneReview d={d} pilot={GENE_PILOTS[d.gene.symbol] ?? null} />;
}
