// src/shared/components/layout/header-wsi-search.tsx
"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { useSiteSearch } from "@/shared/hooks/use-site-search";
import {
  SiteSearchDropdown,
  useCloseOnOutsideClick,
} from "@/shared/components/common/site-search-results";
import { siteSearchTarget } from "@/shared/utils/domain/site-search";
import { cn } from "@/shared/utils/utils";

// The search bar in the dashboard header and the public navbar (see navbar.tsx): knowledge pages
// (/e, /m, /g) and virtual slides, through the site search every bar shares (useSiteSearch +
// SiteSearchDropdown). Nothing loads until the first focus; then the knowledge index is one
// CDN-cached request and the ~2 MB slide corpus one R2 download, both matched in the browser, so
// a keystroke costs no server work. Click a slide to open it in the in-house viewer inline
// (renderable repos) or jump to the full search page (others).
interface HeaderWsiSearchProps {
  /** Width classes; replaces the default responsive width (e.g. "w-full" in the mobile row). */
  className?: string;
  /** Focus the input on mount (the mobile row opens from a tap on the search icon). */
  autoFocus?: boolean;
  /** Called after a result or "See all" is picked, so a caller can close its own UI. */
  onNavigate?: () => void;
}

export function HeaderWsiSearch({ className, autoFocus, onNavigate }: HeaderWsiSearchProps = {}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [armed, setArmed] = useState(false);
  const [open, setOpen] = useState(false);
  const results = useSiteSearch(query, { enabled: armed });
  const rootRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useCloseOnOutsideClick(rootRef, open, close);

  // Enter opens a knowledge page whose name is exactly what was typed; anything else goes to the
  // full slide search.
  const submit = () => {
    const href = siteSearchTarget(results.knowledgeHits, query);
    if (!href) return;
    router.push(href);
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={rootRef} className={cn("relative", className ?? "w-44 sm:w-56 md:w-72")}>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          enterKeyHint="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            setArmed(true);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            else if (e.key === "Escape") {
              setOpen(false);
              (e.target as HTMLInputElement).blur();
            }
          }}
          placeholder="Search diagnoses, slides…"
          aria-label="Search Pathology Bites"
          className="h-9 w-full rounded-md border border-input bg-background pr-8 pl-9 text-sm focus:ring-2 focus:ring-primary/40 focus:outline-none"
        />
        {results.searching && (
          <Loader2 className="absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>

      <SiteSearchDropdown
        results={results}
        query={query}
        open={open}
        onClose={close}
        onNavigate={onNavigate}
      />
    </div>
  );
}
