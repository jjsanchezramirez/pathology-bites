"use client";
// The image gallery of a review page, with a full-screen lightbox. Library images filed under the diagnosis.
import { useEffect, useState } from "react";

import type { EntityImage } from "../lib/types";

const isHE = (i: EntityImage) => !i.stain || /h\s*&\s*e|haematoxylin|hematoxylin/i.test(i.stain.name);

/** H&E photos, then other stains, then figures, then diagrams. */
function imageGroups(images: EntityImage[]) {
  const groups = [
    { label: "H&E", items: images.filter((i) => (i.kind === "photo" || i.kind === "slide") && isHE(i)) },
    { label: "Stains", items: images.filter((i) => (i.kind === "photo" || i.kind === "slide") && !isHE(i)) },
    { label: "Figures & diagrams", items: images.filter((i) => i.kind === "figure" || i.kind === "diagram") },
  ];
  return groups.filter((g) => g.items.length > 0);
}

function Lightbox({ list, at, onMove, onClose }: { list: EntityImage[]; at: number; onMove: (i: number) => void; onClose: () => void }) {
  const im = list[at];
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onMove((at + 1) % list.length);
      else if (e.key === "ArrowLeft") onMove((at - 1 + list.length) % list.length);
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [at, list.length, onMove, onClose]);
  return (
    <div className="mk-lb mk-sans" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="mk-lbtop" onClick={(e) => e.stopPropagation()}>
        <span>
          {at + 1} / {list.length} · {im.stain?.name && !isHE(im) ? <b>{im.stain.name} · </b> : null}
          {im.caption}
          {im.credit ? <span className="mk-lbcredit"> — {im.credit}</span> : null}
        </span>
        <button onClick={onClose} aria-label="Close" className="mk-lbbtn">✕</button>
      </div>
      <div className="mk-lbmain" onClick={(e) => e.stopPropagation()}>
        {list.length > 1 && <button className="mk-lbarrow" aria-label="Previous" onClick={() => onMove((at - 1 + list.length) % list.length)}>‹</button>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={im.url} alt={im.caption ?? ""} className="mk-lbimg" />
        {list.length > 1 && <button className="mk-lbarrow" aria-label="Next" onClick={() => onMove((at + 1) % list.length)}>›</button>}
      </div>
      {im.description && (
        <p className="mk-lbcap" onClick={(e) => e.stopPropagation()}>
          {im.description}
        </p>
      )}
      <div className={list.length > 1 ? "mk-lbstrip" : "hidden"} onClick={(e) => e.stopPropagation()}>
        {list.map((x, i) => (
          <button key={x.id} onClick={() => onMove(i)} className={"mk-lbthumb" + (i === at ? " mk-on" : "")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.url} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** The caption minus the diagnosis name it usually repeats; the description when that leaves nothing. */
function captionOf(im: EntityImage, dx: string): string {
  const esc = dx.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const c = (im.caption ?? "").replace(new RegExp(esc, "i"), "").replace(/^[\s,:;·-]+/, "").trim();
  if (c) return c;
  return (im.description ?? "").slice(0, 120) || "—";
}

export function Images({ images, diagnosis }: { images: EntityImage[]; diagnosis: string }) {
  const groups = imageGroups(images);
  const ordered = groups.flatMap((g) => g.items);
  const [open, setOpen] = useState<number | null>(null);
  if (images.length === 0) return null;
  let idx = 0;
  return (
    <div className="mk-sans flex flex-col gap-4">
      {groups.map((g) => (
        <div key={g.label}>
          {groups.length > 1 && (
            <div className="mb-1.5 mk-t11 font-semibold tracking-wide text-slate-400 uppercase">
              {g.label} · {g.items.length}
            </div>
          )}
          <div className="mk-imgs">
            {g.items.map((im) => {
              const i = idx++;
              return (
                <button key={im.id} onClick={() => setOpen(i)} className="mk-card">
                  <span className="mk-tile">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={im.url} alt={im.caption ?? ""} loading="lazy" />
                  </span>
                  <span className="mk-cardcap">
                    {/* The group heading says H&E or Figures; only another stain needs naming. */}
                    {!isHE(im) && <b>{im.stain!.name} </b>}
                    {captionOf(im, diagnosis)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {open !== null && <Lightbox list={ordered} at={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
