/**
 * The page of a diagnosis nobody has reviewed yet, in the review layout (owner, 2026-12-11: "change
 * the default format of the entity [pages] so that it's at least more similar to DLBCL"). The text
 * is the standard page's (./entity-text), the tables, images, slides and questions are the review's
 * computed blocks, and a note says the page is assembled, not reviewed. Called by /e/[slug] when
 * entityReview() finds no review.
 */
import { Inter, Source_Serif_4 } from "next/font/google";

import { PAGE_FIGURES } from "@/features/public/flow-sim/page-figures";

import { criteriaOf, orderSections } from "../lib/page-layout";
import { entityCriteria, entityImages } from "../lib/queries";
import type { EntityPageData } from "../lib/types";
import { entityDefaultReview } from "./entity-text";
import { NOT_REVIEWED } from "./marker-review";
import { entityQuestions } from "./questions";
import { ReviewPage } from "./review-page";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const ASSEMBLED_NOTICE = (
  <>
    <b>Not reviewed.</b> This page is put together automatically from the WHO classification and
    the knowledge base, and a pathologist has not checked it yet. Check the cited sources before
    relying on it.
  </>
);

export async function EntityDefault({ d }: { d: EntityPageData }) {
  const { concept, names, parents, children } = d;
  const criteriaChapters = [...new Set(d.excerpts.filter((x) => x.topic === "criteria").map((x) => x.chapter_id))];
  const [images, passages, questions] = await Promise.all([
    entityImages(
      concept.id,
      children.map((c) => c.id)
    ),
    entityCriteria(criteriaChapters),
    entityQuestions(concept.id),
  ]);
  const review = entityDefaultReview(d, criteriaOf(d.excerpts, passages), orderSections(d.excerpts));

  // The masthead's groups: WHO parents from the volume of the definition, else from any volume.
  const mainBook = d.definition_source?.book ?? d.excerpts.find((x) => x.topic === "definition")?.book ?? null;
  const who = parents.filter((p) => p.who);
  const fromMain = who.filter((p) => p.book === mainBook);
  const seen = new Set<string>();
  const crumbs = (fromMain.length ? fromMain : who.slice(0, 1))
    .filter((p) => (seen.has(p.parent.slug) ? false : (seen.add(p.parent.slug), true)))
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
        status={NOT_REVIEWED}
        notice={ASSEMBLED_NOTICE}
        review={review}
        facts={d.facts}
        images={images.filter((i) => i.kind !== "slide")}
        volumes={[]}
        questions={questions}
        slideQueries={[bare, ...abbreviations.slice(0, 1)]}
        flow={PAGE_FIGURES[concept.slug] ?? null}
      />
    </div>
  );
}
