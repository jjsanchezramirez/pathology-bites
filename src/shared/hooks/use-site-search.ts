"use client";

import { useEffect, useMemo, useState } from "react";

import { searchKnowledge, type KnowledgeHit } from "@/features/public/knowledge/lib/search";
import { useKnowledgeIndex } from "@/features/public/knowledge/lib/use-knowledge-index";
import { useAllVirtualSlides } from "@/shared/hooks/use-client-virtual-slides";
import type { VirtualSlide } from "@/shared/types/virtual-slides";
import { rankSlidesWithExpansion } from "@/shared/utils/domain/virtual-slide-search";
import { distinctSlidesByDiagnosis } from "@/shared/utils/domain/site-search";

/** Wait this long after the last keystroke before ranking slides (knowledge matching is instant). */
export const SLIDE_RANK_DEBOUNCE_MS = 200;

export interface UseSiteSearchOptions {
  /**
   * Load what the search needs. Until it turns true nothing is downloaded, so pass the bar's
   * first focus (or "there is a query") rather than true, and a page that never searches pays
   * nothing.
   */
  enabled: boolean;
  /** Knowledge pages to list; 0 leaves them out and never fetches their index. Default 5. */
  maxKnowledge?: number;
  /**
   * Slides to list, one per diagnosis; 0 leaves them out and never loads the ~2 MB corpus (for a
   * bar on a page that already shows slides). Default 5.
   */
  maxSlides?: number;
}

export interface SiteSearchResults {
  /** Knowledge pages (/e diagnoses with a review, /m markers, /g genes), best first. */
  knowledgeHits: KnowledgeHit[];
  /** Ranked virtual slides, one per diagnosis. */
  slides: VirtualSlide[];
  /** Slide ranking is running for the latest query. */
  searching: boolean;
  /** What the bar asked for has not arrived yet (the slide corpus, or the index alone). */
  loading: boolean;
}

/**
 * The one search behind every site search bar: knowledge pages plus virtual slides.
 *
 * Both are matched in the browser. The knowledge index is one CDN-cached request
 * (/api/public/knowledge-index, which offers only the pages search may show: markers and genes
 * with content, diagnoses with a hand-written review) shared by every bar on the page; the slide
 * corpus is the same module-cached R2 download the slide pages use. No server work per keystroke.
 */
export function useSiteSearch(
  query: string,
  { enabled, maxKnowledge = 5, maxSlides = 5 }: UseSiteSearchOptions
): SiteSearchResults {
  const wantKnowledge = maxKnowledge > 0;
  const wantSlides = maxSlides > 0;
  const allSlides = useAllVirtualSlides(enabled && wantSlides);
  const index = useKnowledgeIndex(enabled && wantKnowledge);

  const knowledgeHits = useMemo(
    () => (wantKnowledge && index ? searchKnowledge(index, query, maxKnowledge) : []),
    [wantKnowledge, index, query, maxKnowledge]
  );

  const [slides, setSlides] = useState<VirtualSlide[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const q = query.trim();
    if (!wantSlides || !q || !allSlides) {
      setSlides([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    let cancelled = false;
    const t = window.setTimeout(() => {
      rankSlidesWithExpansion(allSlides, q)
        .then(({ slides: ranked }) => {
          if (!cancelled) setSlides(distinctSlidesByDiagnosis(ranked, maxSlides));
        })
        .catch(() => {
          if (!cancelled) setSlides([]);
        })
        .finally(() => {
          if (!cancelled) setSearching(false);
        });
    }, SLIDE_RANK_DEBOUNCE_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [query, allSlides, wantSlides, maxSlides]);

  return {
    knowledgeHits,
    slides,
    searching,
    loading: wantSlides ? !allSlides : wantKnowledge && !index,
  };
}
