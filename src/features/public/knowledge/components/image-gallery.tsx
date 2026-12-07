"use client";

import { useState } from "react";

import { ImageViewerModal } from "@/shared/components/ui/image-viewer-modal";

import type { EntityImage } from "../lib/types";

const FIRST = 8;

/**
 * Thumbnails of the library images filed under a diagnosis (and its subtypes). A thumbnail opens
 * the image in the same lightbox the image library uses; the caption below credits the source.
 */
export function ImageGallery({ images }: { images: EntityImage[] }) {
  const [open, setOpen] = useState<EntityImage | null>(null);
  const [all, setAll] = useState(false);
  const shown = all ? images : images.slice(0, FIRST);

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {shown.map((im, i) => (
          <button
            key={im.id}
            type="button"
            onClick={() => setOpen(im)}
            className="group flex flex-col overflow-hidden rounded-lg border text-left transition-colors hover:border-primary/50"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element -- R2 image, optimisation is off app-wide */}
              <img
                src={im.url}
                alt={im.caption ?? ""}
                // The gallery opens the page: the first screenful loads at once.
                loading={i < FIRST ? "eager" : "lazy"}
                fetchPriority={i < 4 ? "high" : "auto"}
                decoding="async"
                className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col gap-0.5 p-2">
              <span className="line-clamp-2 text-xs font-medium">{im.caption}</span>
              {(im.stain || im.credit) && (
                <span className="line-clamp-1 text-[11px] text-muted-foreground">
                  {[im.stain?.name, im.credit].filter(Boolean).join(" · ")}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
      {images.length > FIRST && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="min-h-10 self-start text-sm text-primary hover:underline"
        >
          {all ? "Show fewer" : `Show all ${images.length} images`}
        </button>
      )}
      {open && (
        <ImageViewerModal
          src={open.url}
          alt={open.caption ?? ""}
          description={
            [open.description, open.credit && `Image: ${open.credit}`].filter(Boolean).join(" — ") ||
            undefined
          }
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
