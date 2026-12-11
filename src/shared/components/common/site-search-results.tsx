"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, ExternalLink, Eye, Microscope, Search } from "lucide-react";

import type { KnowledgeKind } from "@/features/public/knowledge/lib/search";
import { SlideViewerModal } from "@/shared/components/common/slide-viewer-modal";
import type { SiteSearchResults } from "@/shared/hooks/use-site-search";
import type { VirtualSlide } from "@/shared/types/virtual-slides";
import { isViewerSupported } from "@/shared/utils/domain/repository";
import { slideDiagnosisLabel, slideSearchHref } from "@/shared/utils/domain/site-search";
import { cn } from "@/shared/utils/utils";

// What every site search bar shows for useSiteSearch's results: knowledge pages first, then
// virtual slides. Two shapes, one behaviour: a dropdown under a bar that navigates (the header,
// the home page hero) and an inline row under a bar that filters its own page (the slide search,
// the image gallery). A slide opens in the in-house viewer when its repository can be embedded,
// otherwise on the full slide search page for its diagnosis.

export const KNOWLEDGE_KIND_LABEL: Record<KnowledgeKind, string> = {
  entity: "Diagnosis",
  marker: "Marker",
  gene: "Gene",
};

/** Close something (a dropdown) when a press lands outside `ref`. */
export function useCloseOnOutsideClick(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [ref, open, onClose]);
}

/** Open a slide in the viewer modal, or the full slide search when it can't be embedded. */
function useSlidePicker(query: string, onNavigate?: () => void) {
  const router = useRouter();
  const [viewerSlide, setViewerSlide] = useState<VirtualSlide | null>(null);
  const pick = useCallback(
    (slide: VirtualSlide) => {
      if (isViewerSupported(slide.repository)) {
        setViewerSlide(slide);
        return;
      }
      // Not embeddable (PathPresenter / Recut): send to the full search page on that diagnosis.
      router.push(slideSearchHref(slide.diagnosis || query));
      onNavigate?.();
    },
    [router, query, onNavigate]
  );
  const modal = <SlideViewerModal slide={viewerSlide} onClose={() => setViewerSlide(null)} />;
  return { pick, modal };
}

interface SiteSearchDropdownProps {
  results: SiteSearchResults;
  query: string;
  /** Whether the dropdown is showing (it also needs a query). */
  open: boolean;
  /** Close the dropdown (a result was picked). */
  onClose: () => void;
  /** Called after the reader leaves for another page, so a caller can close its own UI. */
  onNavigate?: () => void;
}

/** The dropdown under a navigating search bar. Place it inside the bar's `relative` wrapper. */
export function SiteSearchDropdown({
  results,
  query,
  open,
  onClose,
  onNavigate,
}: SiteSearchDropdownProps) {
  const router = useRouter();
  const leave = useCallback(() => {
    onClose();
    onNavigate?.();
  }, [onClose, onNavigate]);
  const { pick, modal } = useSlidePicker(query, leave);
  const { knowledgeHits, slides, loading } = results;

  return (
    <>
      {open && query.trim() && (
        <div className="absolute top-full left-0 z-50 mt-1.5 max-h-[70vh] w-full min-w-[18rem] overflow-y-auto rounded-lg border bg-popover text-left shadow-lg">
          {knowledgeHits.length === 0 && slides.length === 0 ? (
            <div className="px-3 py-3 text-xs text-muted-foreground">
              {loading ? "Loading…" : "No matches"}
            </div>
          ) : (
            <>
              {knowledgeHits.length > 0 && (
                <>
                  <div className="px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground">
                    Knowledge base
                  </div>
                  {knowledgeHits.map((h) => (
                    <Link
                      key={h.href}
                      href={h.href}
                      onClick={leave}
                      className="group flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-muted"
                    >
                      <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium text-foreground">
                          {h.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {KNOWLEDGE_KIND_LABEL[h.kind]}
                          {h.matchedAlias ? ` · ${h.matchedAlias}` : ""}
                        </span>
                      </span>
                    </Link>
                  ))}
                </>
              )}
              {slides.length > 0 && (
                <div
                  className={cn(
                    "px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground",
                    knowledgeHits.length > 0 && "border-t"
                  )}
                >
                  Virtual slides
                </div>
              )}
              {slides.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    pick(s);
                  }}
                  className="group flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-muted"
                >
                  <Microscope className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-medium text-foreground">
                      {slideDiagnosisLabel(s)}
                    </span>
                    {s.repository && (
                      <span className="truncate text-xs text-muted-foreground">{s.repository}</span>
                    )}
                  </span>
                  {isViewerSupported(s.repository) ? (
                    <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                  ) : (
                    <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" />
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  router.push(slideSearchHref(query));
                  leave();
                }}
                className="flex w-full items-center justify-between gap-2 border-t px-3 py-2 text-left text-xs font-medium text-primary hover:bg-primary/5"
              >
                <span>See all in Virtual Slide Search</span>
                <Search className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      )}
      {modal}
    </>
  );
}

interface SiteSearchSuggestionsProps {
  results: SiteSearchResults;
  query: string;
  className?: string;
}

/**
 * The inline row under a search bar that filters its own page: the same knowledge pages and
 * slides as a short row of links, so the page's own results stay in view. Renders nothing when
 * there is nothing to offer.
 */
export function SiteSearchSuggestions({ results, query, className }: SiteSearchSuggestionsProps) {
  const { pick, modal } = useSlidePicker(query);
  const { knowledgeHits, slides } = results;
  const chip =
    "inline-flex max-w-full items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs hover:bg-muted";

  return (
    <>
      {query.trim() && (knowledgeHits.length > 0 || slides.length > 0) && (
        <div className={cn("space-y-2 text-sm", className)}>
          {knowledgeHits.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-muted-foreground">Knowledge base</span>
              {knowledgeHits.map((h) => (
                <Link
                  key={h.href}
                  href={h.href}
                  title={h.matchedAlias ? `${h.name} (${h.matchedAlias})` : h.name}
                  className={chip}
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="truncate font-medium text-foreground">{h.name}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {KNOWLEDGE_KIND_LABEL[h.kind]}
                  </span>
                </Link>
              ))}
            </div>
          )}
          {slides.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-muted-foreground">Virtual slides</span>
              {slides.map((s) => (
                <button key={s.id} type="button" onClick={() => pick(s)} className={chip}>
                  <Microscope className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="truncate font-medium text-foreground">
                    {slideDiagnosisLabel(s)}
                  </span>
                </button>
              ))}
              <Link
                href={slideSearchHref(query)}
                className="px-1 text-xs font-medium text-primary hover:underline"
              >
                See all
              </Link>
            </div>
          )}
        </div>
      )}
      {modal}
    </>
  );
}
