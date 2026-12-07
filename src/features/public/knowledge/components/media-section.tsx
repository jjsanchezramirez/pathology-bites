"use client";

/**
 * The first section of a diagnosis page: library images and the best matching
 * virtual slide.
 *
 * The slide search downloads and ranks the whole slide corpus (~2 MB), so it
 * runs on its own only on pages with images, and then only once the browser is
 * idle. A page without images shows a compact "Find a virtual slide" button and
 * mounts the search when it is tapped.
 *
 * The heading names what is under it: "Images" until a slide is found, then
 * "Images & virtual slide"; "Virtual slide" on a page with no images. It never
 * stands over nothing.
 */
import { useCallback, useEffect, useState } from "react";
import { Microscope } from "lucide-react";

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
  // With images: start when idle. Without: start when the reader asks.
  const [search, setSearch] = useState(false);
  /** null while the search runs (or has not started); then whether a slide is shown. */
  const [slideFound, setSlideFound] = useState<boolean | null>(null);
  const onResult = useCallback((found: boolean) => setSlideFound(found), []);

  useEffect(() => {
    if (!hasImages) return;
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(() => setSearch(true), { timeout: 2000 });
      return () => window.cancelIdleCallback(handle);
    }
    const t = window.setTimeout(() => setSearch(true), 300);
    return () => window.clearTimeout(t);
  }, [hasImages]);

  if (!hasImages && !search) {
    return (
      <section className="font-sans">
        <button
          type="button"
          onClick={() => setSearch(true)}
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Microscope className="h-4 w-4" aria-hidden />
          Find a virtual slide
        </button>
      </section>
    );
  }

  const title = !hasImages
    ? "Virtual slide"
    : slideFound
      ? "Images & virtual slide"
      : "Images";

  return (
    <section className="flex flex-col gap-4">
      <h2 id={id} className={HEADING}>
        {title}
      </h2>
      <div className="flex flex-col gap-6 font-sans">
        {hasImages && <ImageGallery images={images} />}
        {search && (
          <SlideMatch
            name={name}
            aliases={aliases}
            onResult={onResult}
            // Under images the search runs unasked, so it stays invisible until it finds one.
            quietWhilePending={hasImages}
            hideTitle={!hasImages}
          />
        )}
        {!hasImages && slideFound === false && (
          <p className="text-sm text-slate-500">No matching slide.</p>
        )}
      </div>
    </section>
  );
}
