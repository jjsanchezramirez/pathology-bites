import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EntityKindBadge } from "@/shared/components/ui/entity-kind-badge";
import {
  entityCriteria,
  entityImages,
  entityPage,
  entityReview,
} from "@/features/public/knowledge/lib/queries";
import { ReviewEntity } from "@/features/public/knowledge/review/review-entity";
import { bookTitle, clampText, plainText } from "@/features/public/knowledge/lib/format";
import {
  SECTION_ORDER,
  criteriaOf,
  glanceOf,
  nameLine,
  orderSections,
  shortBook,
  type PageSection,
} from "@/features/public/knowledge/lib/page-layout";
import type { EntityFact } from "@/features/public/knowledge/lib/types";
import { AtAGlance } from "@/features/public/knowledge/components/at-a-glance";
import { EntityFactTable } from "@/features/public/knowledge/components/fact-table";
import { MediaSection } from "@/features/public/knowledge/components/media-section";
import { PageToc, type PageTocItem } from "@/features/public/knowledge/components/page-toc";
import { WhoBookChip, WhoSentences } from "@/features/public/knowledge/components/who-sentences";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { sharePreview } from "@/shared/utils/seo";
import { entityHasContent, noindexUnless } from "@/features/public/knowledge/lib/indexing";

/* The reading column and the hero are set in Source Serif 4; UI chrome stays sans. The variable
 * feeds Tailwind's `font-serif` (globals.css maps it to --font-serif) inside this page only. */
const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-serif",
  display: "swap",
});

/* Rendered on the first request and then served from Vercel's cache for a day
 * (ISR), like /m and /g. The knowledge base changes only when it is re-shipped, and a
 * deploy starts a fresh cache. Cloudflare also holds the HTML of /e, /m and /g for a day
 * (zone cache rule), so a re-shipped KB shows after a Cloudflare purge of those prefixes;
 * .github/workflows/purge-kb-cache.yml does that after every production deploy. */
export const revalidate = 86400;
export const dynamicParams = true;
/* A render takes 2 to 3 s, so 10 s is plenty. Kept short on purpose: with Fluid Compute off,
 * Vercel bills Function Duration (memory x wall time) for every second a render waits. When the
 * knowledge base is overloaded (a crawler pulling hundreds of cold pages at once) its reads hit
 * their 8 s statement timeout one after another and a render used to hang until 30 s; on Dec 8
 * and Dec 10 2026 those hangs used most of the free 100 GB-hours. A stuck render now gives up at
 * 10 s. tests/vercel-function-limits.test.ts keeps these three routes at 10 s or less. */
export const maxDuration = 10;

/**
 * No page is built ahead of time: pre-rendering every diagnosis would add
 * thousands of queries to every deploy for pages most of which nobody asks for
 * that day. Returning an empty list still matters. Without generateStaticParams
 * Next treats a dynamic route as fully dynamic and renders it on every request,
 * which `revalidate` alone does not change (the build listed /e, /m and /g as
 * "ƒ Dynamic"); with it, each page is rendered once and then cached.
 */
export function generateStaticParams(): { slug: string }[] {
  return [];
}

type Params = { params: Promise<{ slug: string }> };

/** The lede is one sentence, clamped at a word boundary. */
const LEDE_MAX = 240;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if (!KNOWLEDGE_PAGES_ENABLED) return { title: "Not found" };
  const { slug } = await params;
  const d = await entityPage(slug);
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
    ...noindexUnless(entityHasContent(d)),
  };
}

/** A main-column section heading. It clears the navbar, and below lg the contents bar too. */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2
        id={id}
        className="scroll-mt-32 font-sans text-2xl font-semibold tracking-tight text-slate-900 lg:scroll-mt-24"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Verified rows (either-or rows included, with their sources), then WHO's own sentences. */
function FactSection({
  id,
  title,
  facts,
  testLabel,
  who,
  intro,
}: {
  id: string;
  title: string;
  facts: EntityFact[];
  testLabel: string;
  who: PageSection | undefined;
  intro?: string;
}) {
  return (
    <Section id={id} title={title}>
      {intro && facts.length > 0 && (
        <p className="font-sans text-sm leading-relaxed text-muted-foreground">{intro}</p>
      )}
      {facts.length > 0 && (
        <div className="overflow-x-auto rounded-lg border font-sans">
          <EntityFactTable facts={facts} testLabel={testLabel} />
        </div>
      )}
      {who && <WhoSentences sentences={who.sentences} />}
    </Section>
  );
}

/** Topics printed before the immunohistochemistry section (Epidemiology … Cytology). */
const BEFORE_IHC = new Set(SECTION_ORDER.slice(0, SECTION_ORDER.indexOf("ihc")));

export default async function EntityPage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { slug } = await params;
  const d = await entityPage(slug);
  if (!d) notFound();

  // A diagnosis with a hand-written review gets the review layout; every other page this one.
  const review = await entityReview(slug);
  if (review) return <ReviewEntity d={d} review={review} />;

  const { concept, names, parents, children, facts } = d;
  const criteriaChapters = [
    ...new Set(d.excerpts.filter((x) => x.topic === "criteria").map((x) => x.chapter_id)),
  ];
  const [images, passages] = await Promise.all([
    entityImages(
      concept.id,
      children.map((c) => c.id)
    ),
    entityCriteria(criteriaChapters),
  ]);

  // The curated definition is WHO's own Definition section; when it is missing
  // the lede is the first sentence of that section, attributed.
  const defExcerpt = d.excerpts.find((x) => x.topic === "definition") ?? null;
  const ledeText = concept.definition ?? (defExcerpt ? plainText(defExcerpt.excerpt) : null);
  const lede = ledeText ? clampText(ledeText, LEDE_MAX) : null;
  const ledeSource = concept.definition
    ? d.definition_source
      ? { label: shortBook(bookTitle(d.definition_source.book)), url: d.definition_source.url }
      : null
    : defExcerpt
      ? { label: shortBook(defExcerpt.book), url: defExcerpt.url }
      : null;

  const { abbreviations, also, former } = nameLine(names);

  const sections = orderSections(d.excerpts);
  const whoIhc = sections.find((s) => s.id === "ihc");
  const whoMolecular = sections.find((s) => s.id === "molecular");
  const rest = sections.filter((s) => s.id !== "ihc" && s.id !== "molecular");
  const before = rest.filter((s) => BEFORE_IHC.has(s.id));
  const after = rest.filter((s) => !BEFORE_IHC.has(s.id));

  const stains = facts.filter((f) => f.kind === "test_result");
  const alterations = facts.filter((f) => f.kind === "carries");
  const hasIhc = stains.length > 0 || whoIhc !== undefined;
  const hasMolecular = alterations.length > 0 || whoMolecular !== undefined;

  const factCount = (list: EntityFact[]) => (list.length > 0 ? list.length : undefined);
  const toc: PageTocItem[] = [
    ...(images.length > 0 ? [{ id: "media", label: "Images", count: images.length }] : []),
    ...before.map((s) => ({ id: s.id, label: s.label })),
    ...(hasIhc ? [{ id: "kb-ihc", label: "Immunohistochemistry", count: factCount(stains) }] : []),
    ...(hasMolecular
      ? [{ id: "kb-molecular", label: "Molecular", count: factCount(alterations) }]
      : []),
    ...after.map((s) => ({ id: s.id, label: s.label })),
    ...(parents.length > 0 ? [{ id: "classification", label: "Classification" }] : []),
    ...(children.length > 0 ? [{ id: "subtypes", label: "Subtypes", count: children.length }] : []),
  ];

  // Called as a function so an empty panel (null) drops its grid column too.
  const panel = AtAGlance({ glance: glanceOf(d, criteriaOf(d.excerpts, passages)) });

  const whoSection = (s: PageSection) => (
    <Section key={s.id} id={s.id} title={s.label}>
      <WhoSentences sentences={s.sentences} />
    </Section>
  );

  return (
    <div
      id="top"
      className={`${serif.variable} mx-auto w-full max-w-7xl px-4 pt-24 pb-16 md:pt-28 md:pb-20`}
    >
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-8">
        <div className="font-sans">
          <EntityKindBadge kind={concept.kind} />
        </div>
        <h1 className="font-sans text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
          {concept.name}
        </h1>
        {lede && (
          <p className="max-w-3xl font-serif text-lg leading-relaxed text-slate-700 md:text-xl">
            {lede}
            {ledeSource && (
              <span className="ml-2 inline-flex align-middle">
                <WhoBookChip book={ledeSource} />
              </span>
            )}
          </p>
        )}
        {(abbreviations.length > 0 || also.length > 0 || former.length > 0) && (
          <p className="max-w-3xl font-sans text-sm text-slate-500">
            {abbreviations.length > 0 && <>Abbreviated {abbreviations.join(", ")}. </>}
            {also.length > 0 && <>Also called {also.join(", ")}. </>}
            {former.length > 0 && <>Formerly {former.join(", ")}.</>}
          </p>
        )}
      </header>

      <div
        className={
          "mt-8 lg:grid lg:gap-10 " +
          (panel
            ? "lg:grid-cols-[13rem_minmax(0,1fr)_18rem]"
            : "lg:grid-cols-[13rem_minmax(0,1fr)]")
        }
      >
        {panel && (
          <div className="mb-8 lg:sticky lg:top-20 lg:col-start-3 lg:row-start-1 lg:mb-0 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto">
            {panel}
          </div>
        )}

        <PageToc items={toc} />

        <article className="mt-6 flex min-w-0 flex-col gap-12 lg:col-start-2 lg:row-start-1 lg:mt-0">
          <MediaSection id="media" name={concept.name} aliases={also} images={images} />

          {before.map(whoSection)}

          {hasIhc && (
            <FactSection
              id="kb-ihc"
              title="Immunohistochemistry"
              facts={stains}
              testLabel="Test"
              who={whoIhc}
              intro="Verified findings only. Open a row's sources to read each sentence behind it. A frequency is given only where a source states a percentage or case counts."
            />
          )}

          {hasMolecular && (
            <FactSection
              id="kb-molecular"
              title="Molecular"
              facts={alterations}
              testLabel="Alteration"
              who={whoMolecular}
            />
          )}

          {after.map(whoSection)}

          {parents.length > 0 && (
            <Section id="classification" title="Classification">
              <ul className="divide-y divide-slate-100 border-y border-slate-100 font-sans text-sm">
                {parents.map((p) => {
                  const where = p.who ? `WHO ${shortBook(p.book)}` : p.book;
                  return (
                    <li
                      key={`${p.book}-${p.parent.id}`}
                      className="flex items-center justify-between gap-4 py-1"
                    >
                      {p.chapter_url ? (
                        <a
                          href={p.chapter_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center text-slate-500 hover:text-slate-900 hover:underline"
                        >
                          {where}
                        </a>
                      ) : (
                        <span className="text-slate-500">{where}</span>
                      )}
                      <Link
                        href={`/e/${p.parent.slug}`}
                        className="inline-flex min-h-10 items-center text-right text-slate-900 hover:underline"
                      >
                        {p.parent.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}

          {children.length > 0 && (
            <Section id="subtypes" title="Subtypes">
              <p className="flex flex-wrap items-center font-sans text-sm leading-7">
                {children.map((c, i) => (
                  <span key={c.id} className="inline-flex items-center">
                    {i > 0 && <span className="px-1.5 text-slate-300">·</span>}
                    <Link
                      href={`/e/${c.slug}`}
                      className="inline-flex min-h-10 items-center text-primary hover:underline lg:min-h-0"
                    >
                      {c.name}
                    </Link>
                  </span>
                ))}
              </p>
            </Section>
          )}

          <p className="border-t border-slate-200 pt-6 font-sans text-xs text-muted-foreground">
            Derived from the WHO Classification of Tumours, PathologyOutlines and the literature
            they cite. Every finding lists the sentences behind it, attributed to the source that
            printed them.
          </p>
        </article>
      </div>
    </div>
  );
}
