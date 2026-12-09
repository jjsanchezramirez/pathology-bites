"use client";
// Virtual slides for a review page's diagnosis:
//  - one search; the H&E of each case found goes to the Virtual slides section (its stains
//    are named under the viewer; marker names in the IHC table link to the /m pages);
//  - the section shows the first case's preview picture at once and starts the live viewer
//    when it scrolls near; plain scroll moves the page, Ctrl/⌘ + scroll zooms the slide.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { getCaseGroup, useAllVirtualSlides } from "@/shared/hooks/use-client-virtual-slides";
import { buildSearchIndex, rankSlidesWithExpansion } from "@/shared/utils/domain/virtual-slide-search";
import { isViewerSupported } from "@/shared/utils/domain/repository";
import type { VirtualSlide } from "@/shared/types/virtual-slides";

const Viewer = dynamic(
  () => import("@/shared/components/common/self-hosted-osd-viewer").then((m) => m.SelfHostedOSDViewer),
  { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-slate-100" /> }
);

const viewable = (s: VirtualSlide) => Boolean(s.tileSourceUrl) || isViewerSupported(s.repository || "");
const HE = /\bh\s*&\s*e\b|\bh\s*\+\s*e\b|\bhe\b|hematoxylin|haematoxylin/i;
const isHE = (s: VirtualSlide) => !s.stain_type || HE.test(s.stain_type);

interface DxSlides {
  /** One H&E per case, best match first. */
  cases: VirtualSlide[];
}

export function useDxSlides(queries: string[]): DxSlides | null {
  const all = useAllVirtualSlides(true);
  const [out, setOut] = useState<DxSlides | null>(null);
  const key = JSON.stringify(queries);
  useEffect(() => {
    if (!all) return;
    let off = false;
    buildSearchIndex(all);
    (async () => {
      const seen = new Map<string, VirtualSlide>();
      for (const q of JSON.parse(key) as string[]) {
        const res = await rankSlidesWithExpansion(all, q);
        for (const h of res.scoredSlides ?? []) {
          if (h.score < 70 || !viewable(h.slide)) continue;
          // A hit brings its whole case with it (H&E plus the panel).
          for (const s of [h.slide, ...getCaseGroup(h.slide)]) if (viewable(s)) seen.set(s.id, s);
        }
        if (seen.size >= 30) break;
      }
      const list = [...seen.values()];
      const cases: VirtualSlide[] = [];
      const caseSeen = new Set<string>();
      for (const s of list) {
        const c = s.groupId ?? s.id;
        if (isHE(s) && !caseSeen.has(c)) {
          caseSeen.add(c);
          cases.push(s);
        }
      }
      if (!off) setOut({ cases: cases.slice(0, 12) });
    })();
    return () => {
      off = true;
    };
  }, [all, key]);
  return out;
}

/** The deep-zoom viewer. The wheel zooms the slide, as it does everywhere else on the site. */
function SlideViewer({ slide }: { slide: VirtualSlide }) {
  return (
    <div className="relative h-full w-full">
      <Viewer
        key={slide.id}
        slideUrl={slide.slide_url || slide.case_url}
        tileSourceUrl={slide.tileSourceUrl}
        repository={slide.repository}
        heightClass="h-full"
        info={{ diagnosis: slide.diagnosis, category: slide.category, subcategory: slide.subcategory, stain: slide.stain_type }}
      />
    </div>
  );
}

/** A case is named by its patient and history ("75 F · Biopsy of thyroid"); the source's site
 *  field is too coarse to tell cases apart (Leeds files every lymphoma under "Lymph Node"). */
function caseLabel(s: VirtualSlide) {
  const who = [s.age, s.gender].filter(Boolean).join(" ");
  const why = s.clinical_history?.trim().replace(/\.$/, "");
  return [who, why].filter(Boolean).join(" · ") || s.repository;
}

export function SlidesSection({ cases }: { cases: VirtualSlide[] }) {
  const [sel, setSel] = useState(0);
  const [live, setLive] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el || live) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setLive(true), {
      rootMargin: "200px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  const cur = cases[sel];
  const panel = cur ? getCaseGroup(cur).filter((s) => !isHE(s)) : [];
  return (
    <div className="mk-sans flex flex-col gap-2">
      <div ref={stage} className="mk-stage">
        {live ? (
          <SlideViewer slide={cur} />
        ) : cur.preview_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cur.preview_image_url} alt="" className="h-full w-full object-contain" />
        ) : (
          <div className="h-full w-full animate-pulse bg-slate-100" />
        )}
      </div>
      <div className="mk-t12 text-slate-500">
        <b className="text-slate-700">{caseLabel(cur)}</b>
        {caseLabel(cur) !== cur.repository && <> · {cur.repository}</>}
        {panel.length > 0 && <> · also stained for ({panel.map((p) => p.stain_type).join(", ")})</>}
        {cases.length > 1 && (
          <span className="text-slate-400">
            {" "}
            · {sel + 1} of {cases.length}
          </span>
        )}
      </div>
      {cases.length > 1 && (
        <div className="mk-strip" role="listbox" aria-label="Cases">
          {cases.map((s, i) => (
            <button
              key={s.id}
              role="option"
              aria-selected={i === sel}
              onClick={() => setSel(i)}
              className={"mk-thumbbtn" + (i === sel ? " mk-on" : "")}
            >
              {s.preview_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.preview_image_url} alt="" className="mk-thumbimg" />
              ) : (
                <span className="mk-thumbimg mk-thumb" />
              )}
              <span className="mk-thumbcap" title={caseLabel(s)}>{caseLabel(s)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
