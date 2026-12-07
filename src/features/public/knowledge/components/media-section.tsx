"use client";

/**
 * The first section of a diagnosis page: library images and the best matching
 * virtual slide. The heading appears only when there is something under it —
 * images (known on the server) or a slide match (known only after the client
 * search) — so a page with neither never shows an empty "Images" heading.
 *
 * The slide corpus is large, so the search starts when the browser is idle,
 * not on first paint.
 */
import { useCallback, useEffect, useState } from "react";

import { ImageGallery } from "@/features/public/knowledge/components/image-gallery";
import type { EntityImage } from "@/features/public/knowledge/lib/types";
import { SlideMatch } from "@/features/public/tools/ihc/components/reference-media";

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
  const [ready, setReady] = useState(false);
  const [slideFound, setSlideFound] = useState(false);
  const onResult = useCallback((found: boolean) => setSlideFound(found), []);

  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => window.cancelIdleCallback(handle);
    }
    const t = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(t);
  }, []);

  const hasImages = images.length > 0;
  const show = hasImages || slideFound;

  // Hidden (not unmounted) until there is content, so the slide search keeps running.
  return (
    <section className={show ? "flex flex-col gap-4" : "hidden"}>
      {show && (
        <h2
          id={id}
          className="scroll-mt-32 font-sans text-2xl font-semibold tracking-tight text-slate-900 lg:scroll-mt-24"
        >
          {hasImages ? "Images & virtual slide" : "Virtual slide"}
        </h2>
      )}
      <div className="flex flex-col gap-6 font-sans">
        {hasImages && <ImageGallery images={images} />}
        {ready && (
          <SlideMatch
            name={name}
            aliases={aliases}
            onResult={onResult}
            quietWhilePending={!hasImages}
          />
        )}
      </div>
    </section>
  );
}
