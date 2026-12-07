"use client";

/**
 * The first section of a diagnosis page: library images and the best matching
 * virtual slide.
 *
 * Both load at once. The images are server-rendered and fetched eagerly; the
 * slide search (it downloads and ranks the slide corpus, a shared module-level
 * cache) starts on mount on every page, and the viewer appears as soon as it
 * finds a slide. Until then the search renders nothing, so a page whose search
 * comes up empty never shows a skeleton that collapses.
 *
 * The heading names what is under it: "Images" until a slide is found, then
 * "Images & virtual slide"; "Virtual slide" on a page with no images. It never
 * stands over nothing: a page with neither shows no section at all.
 */
import { useCallback, useState } from "react";

import { ImageGallery } from "@/features/public/knowledge/components/image-gallery";
import type { EntityImage } from "@/features/public/knowledge/lib/types";
import { SlideMatch } from "@/features/public/tools/ihc/components/reference-media";

const HEADING =
  "scroll-mt-32 font-sans text-2xl font-semibold tracking-tight text-slate-900 lg:scroll-mt-24";

export function MediaSection({
  id,
  name,
  aliases,
  images,
}: {
  id: string;
  name: string;
  aliases: string[];
  images: EntityImage[];
}) {
  const hasImages = images.length > 0;
  /** null while the search runs; then whether a slide is shown. */
  const [slideFound, setSlideFound] = useState<boolean | null>(null);
  const onResult = useCallback((found: boolean) => setSlideFound(found), []);
  const visible = hasImages || slideFound === true;

  const title = !hasImages
    ? "Virtual slide"
    : slideFound
      ? "Images & virtual slide"
      : "Images";

  return (
    <section className={visible ? "flex flex-col gap-4" : "hidden"}>
      {visible && (
        <h2 id={id} className={HEADING}>
          {title}
        </h2>
      )}
      <div className="flex flex-col gap-6 font-sans">
        {hasImages && <ImageGallery images={images} />}
        <SlideMatch
          name={name}
          aliases={aliases}
          onResult={onResult}
          quietWhilePending
          hideTitle={!hasImages}
        />
      </div>
    </section>
  );
}
