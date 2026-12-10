/**
 * The server half of a review page: gathers what the review's computed blocks need (images,
 * questions, the other WHO volumes, the header line) next to the page data already loaded, and
 * renders the client page in the review's fonts. Called by /e/[slug] when entityReview() finds one.
 */
import { existsSync } from "node:fs";
import path from "node:path";

import { Inter, Source_Serif_4 } from "next/font/google";

import { PAGE_FIGURES } from "@/features/public/flow-sim/page-figures";

import { entityImages } from "../lib/queries";
import type { EntityPageData, ReviewData } from "../lib/types";
import { numberRefs } from "./markdown";
import { entityQuestions } from "./questions";
import { ReviewPage } from "./review-page";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/** The page's flow figure, only where its case data exists (it is not in the repository). */
function flowFigure(slug: string) {
  const figure = PAGE_FIGURES[slug];
  if (!figure) return null;
  const file = path.join(process.cwd(), "public", "data", "flow-sim", figure.caseId, "case.json");
  return existsSync(file) ? figure : null;
}

export async function ReviewEntity({ d, review }: { d: EntityPageData; review: ReviewData }) {
  const { concept, names, parents, children } = d;
  const [images, questions] = await Promise.all([
    entityImages(
      concept.id,
      children.map((c) => c.id)
    ),
    entityQuestions(concept.id),
  ]);

  // The volume the review is written from: the book of the first WHO chapter it cites.
  const { order } = numberRefs(review.blocks);
  const mainBook =
    order.map((id) => review.sources[id]).find((s) => s?.kind === "classification_chapter")?.book ?? null;
  // Other volumes with a chapter on it: the newest edition of each, none marked outdated.
  const family = (book: string) => book.replace(/\s*\(.*\)$/, "");
  const edition = (book: string) => Number(/\((\d+)/.exec(book)?.[1] ?? 0);
  const newest = new Map<string, { book: string; url: string | null }>();
  for (const x of d.excerpts) {
    if (/outdated/i.test(x.book) || (mainBook && family(x.book) === family(mainBook))) continue;
    const had = newest.get(family(x.book));
    if (!had || edition(x.book) > edition(had.book)) newest.set(family(x.book), { book: x.book, url: x.url });
  }
  const volumes = [...newest.values()]
    .map((v) => ({ book: family(v.book), url: v.url }))
    .sort((a, b) => a.book.localeCompare(b.book));

  const crumbs = parents
    .filter((p) => p.who && (!mainBook || p.book === mainBook))
    .map((p) => ({ name: p.parent.name, slug: p.parent.slug }));
  const abbreviations = names.filter((n) => n.name_type === "abbreviation").map((n) => n.name);
  const icdo = names.find((n) => /^ICD-?O/i.test(n.code_system ?? "") || /^\d{4}\/\d$/.test(n.name))?.name;
  const meta = [abbreviations[0], icdo && `ICD-O ${icdo}`].filter(Boolean).join(" · ") || null;
  const bare = concept.name.replace(/,?\s+NOS$/i, "");

  return (
    <div className={`${serif.variable} ${inter.variable} bg-white pt-14 md:pt-16`}>
      <ReviewPage
        name={concept.name}
        crumbs={crumbs}
        meta={meta}
        review={review}
        facts={d.facts}
        images={images.filter((i) => i.kind !== "slide")}
        volumes={volumes}
        questions={questions}
        slideQueries={[bare, ...abbreviations.slice(0, 1)]}
        flow={flowFigure(concept.slug)}
      />
    </div>
  );
}
