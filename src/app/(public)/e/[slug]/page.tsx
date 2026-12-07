import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent } from "@/shared/components/ui/card";
import { EntityKindBadge } from "@/shared/components/ui/entity-kind-badge";
import { Separator } from "@/shared/components/ui/separator";
import { entityImages, entityPage } from "@/features/public/knowledge/lib/queries";
import { bookTitle, clampText, plainText } from "@/features/public/knowledge/lib/format";
import type { Excerpt, NameRow } from "@/features/public/knowledge/lib/types";
import { AttributedExcerpt } from "@/features/public/knowledge/components/attributed-excerpt";
import { EntityFactTable } from "@/features/public/knowledge/components/fact-table";
import { ImageGallery } from "@/features/public/knowledge/components/image-gallery";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { entityHasContent, noindexUnless } from "@/features/public/knowledge/lib/indexing";

/* Rendered on the first request and then served from Vercel's cache for a day
 * (ISR), like /m and /g. The knowledge base changes only when it is re-shipped, and a
 * deploy starts a fresh cache. */
export const revalidate = 86400;
export const dynamicParams = true;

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
  return {
    title: d.concept.name,
    description:
      (def ? plainText(def) : null)?.slice(0, 160) ??
      `${d.concept.name}: WHO classification, immunoprofile and molecular findings.`,
    // An old KB slug renders the page in place (no redirect); the canonical
    // address is the current slug, so search engines index one copy.
    alternates: { canonical: `/e/${d.concept.slug}` },
    ...noindexUnless(entityHasContent(d)),
  };
}

function Section({
  title,
  count,
  children,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        {count !== undefined && (
          <Badge variant="secondary" className="h-5 px-1.5 text-xs">
            {count}
          </Badge>
        )}
      </div>
      {children}
    </section>
  );
}

/** Distinct names, case-insensitively, in the order given. */
function distinctNames(rows: NameRow[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const r of rows) {
    const k = r.name.toLowerCase().replace(/\s+/g, " ").trim();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(r.name);
  }
  return out;
}

function NameLine({ label, names }: { label: string; names: string[] }) {
  if (names.length === 0) return null;
  return (
    <p className="max-w-2xl text-sm text-muted-foreground">
      <span className="font-medium text-foreground">{label}: </span>
      {names.join(" · ")}
    </p>
  );
}

/** Excerpts grouped by section, in the order the reader returned them (topic position). */
function bySection(excerpts: Excerpt[]): { topic: string; label: string; items: Excerpt[] }[] {
  const out: { topic: string; label: string; items: Excerpt[] }[] = [];
  for (const x of excerpts) {
    const last = out[out.length - 1];
    if (last && last.topic === x.topic) last.items.push(x);
    else out.push({ topic: x.topic, label: x.label, items: [x] });
  }
  return out;
}

export default async function EntityPage({ params }: Params) {
  if (!KNOWLEDGE_PAGES_ENABLED) notFound();
  const { slug } = await params;
  const d = await entityPage(slug);
  if (!d) notFound();

  const { concept, names, parents, children, facts } = d;
  const images = await entityImages(
    concept.id,
    children.map((c) => c.id)
  );

  // The curated definition is WHO's own Definition section; when it is missing
  // the lede is the first sentence of that section, attributed.
  const defExcerpt = d.excerpts.find((x) => x.topic === "definition") ?? null;
  const ledeText = concept.definition ?? (defExcerpt ? plainText(defExcerpt.excerpt) : null);
  const lede = ledeText ? clampText(ledeText, LEDE_MAX) : null;
  const ledeSource = concept.definition
    ? d.definition_source
      ? { book: bookTitle(d.definition_source.book), url: d.definition_source.url }
      : null
    : defExcerpt
      ? { book: defExcerpt.book, url: defExcerpt.url }
      : null;
  const sections = bySection(d.excerpts.filter((x) => !(lede && x.topic === "definition")));

  const icdo = distinctNames(names.filter((n) => n.code_system === "ICD-O"));
  const alsoCalled = distinctNames(
    names.filter((n) => n.name_type === "acceptable" || n.name_type === "common")
  );
  const formerNames = distinctNames(
    names.filter((n) => n.name_type === "not_recommended" || n.name_type === "obsolete")
  );
  const abbreviations = distinctNames(names.filter((n) => n.name_type === "abbreviation"));

  const stains = facts.filter((f) => f.kind === "test_result");
  const alterations = facts.filter((f) => f.kind === "carries");

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-24 pb-10 md:pt-28 md:pb-14">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <EntityKindBadge kind={concept.kind} />
          {icdo.slice(0, 3).map((code) => (
            <Badge
              key={code}
              variant="outline"
              className="border-slate-300 bg-slate-50 font-mono text-slate-700"
            >
              ICD-O {code}
            </Badge>
          ))}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{concept.name}</h1>
        {lede && <p className="max-w-2xl text-muted-foreground">{lede}</p>}
        {lede && ledeSource?.book && (
          <p className="max-w-2xl text-xs text-muted-foreground/80">
            Definition after WHO {ledeSource.book}
            {ledeSource.url && (
              <>
                {" · "}
                <a
                  href={ledeSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  full section
                </a>
              </>
            )}
          </p>
        )}
        <NameLine label="Also called" names={alsoCalled} />
        <NameLine label="Not recommended or obsolete" names={formerNames} />
        <NameLine label="Abbreviations" names={abbreviations} />
      </header>

      <Separator className="my-8" />

      <div className="flex flex-col gap-10">
        {images.length > 0 && (
          <Section title="Images" count={images.length}>
            <ImageGallery images={images} />
          </Section>
        )}

        {facts.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Structured facts are not yet available for this{" "}
            {concept.kind === "category" ? "grouping" : concept.kind}.
          </p>
        ) : (
          <>
            {stains.length > 0 && (
              <Section title="Immunohistochemistry and stains" count={stains.length}>
                <p className="-mt-1 text-sm text-muted-foreground">
                  Verified findings only. Open a row&rsquo;s sources to read each sentence behind
                  it, with the result and figure that source printed. A frequency is given only
                  where a source states a percentage or case counts.
                </p>
                <Card>
                  <CardContent className="p-0">
                    <EntityFactTable facts={stains} testLabel="Test" />
                  </CardContent>
                </Card>
              </Section>
            )}
            {alterations.length > 0 && (
              <Section title="Molecular findings" count={alterations.length}>
                <Card>
                  <CardContent className="p-0">
                    <EntityFactTable facts={alterations} testLabel="Alteration" />
                  </CardContent>
                </Card>
              </Section>
            )}
          </>
        )}

        {sections.map((s) => (
          <Section key={s.topic} title={s.label}>
            <div className="flex flex-col gap-4">
              {s.items.map((x) => (
                <AttributedExcerpt key={`${x.chapter_id}-${x.topic}`} excerpt={x} />
              ))}
            </div>
          </Section>
        ))}

        {parents.length > 0 && (
          <Section title="Where it is classified" count={parents.length}>
            <p className="-mt-1 text-sm text-muted-foreground">
              One row per volume. A tumour described in several books has several parents, and none
              of them is more correct than the others.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {parents.map((p) => (
                <Card key={`${p.book}-${p.parent.id}`}>
                  <CardContent className="flex flex-col gap-1.5 p-4">
                    <div className="text-sm font-medium">
                      {p.who ? `WHO ${bookTitle(p.book)}` : p.book}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      under{" "}
                      <Link
                        href={`/e/${p.parent.slug}`}
                        className="text-foreground hover:underline"
                      >
                        {p.parent.name}
                      </Link>
                    </div>
                    {p.chapter_url && (
                      <a
                        href={p.chapter_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary/80 hover:text-primary hover:underline"
                      >
                        WHO chapter
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>
        )}

        {children.length > 0 && (
          <Section title="Subtypes and members" count={children.length}>
            <div className="flex flex-wrap gap-2">
              {children.map((c) => (
                <Link
                  key={c.id}
                  href={`/e/${c.slug}`}
                  className="rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-muted"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </Section>
        )}
      </div>

      <Separator className="my-10" />
      <p className="text-xs text-muted-foreground">
        Derived from the WHO Classification of Tumours, PathologyOutlines and the literature they
        cite. Every finding lists the sentences behind it, attributed to the source that printed
        them.
      </p>
    </div>
  );
}
