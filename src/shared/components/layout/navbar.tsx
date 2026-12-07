// src/components/layout/navbar.tsx
"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Button } from "@/shared/components/ui/button";
import Link from "next/link";
import { MicroscopeIcon, Search, X } from "lucide-react";

// The dashboard header's in-browser search, plus knowledge pages (diagnoses, markers, genes).
// No server calls per keystroke: on first focus it loads the slide corpus (R2) and the knowledge
// index (one CDN-cached request, /api/public/knowledge-index), then matches in the browser. Its
// code (~25 KB gzipped) is split out of the public layout so pages like /about and /e/... don't
// pay for it up front; the placeholder below looks the same until it arrives.
const HeaderWsiSearch = dynamic(
  () => import("@/shared/components/layout/header-wsi-search").then((m) => m.HeaderWsiSearch),
  { ssr: false, loading: () => <SearchBarPlaceholder /> }
);

function SearchBarPlaceholder() {
  return (
    <div className="relative w-full" aria-hidden="true">
      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="text"
        readOnly
        tabIndex={-1}
        placeholder="Search diagnoses, slides…"
        className="h-9 w-full rounded-md border border-input bg-background pr-8 pl-9 text-sm"
      />
    </div>
  );
}

export function Navbar() {
  // Feature flags removed - all users can access signup and login

  // Phones and small tablets: the bar doesn't fit beside the name and the two buttons, so it sits behind a
  // search icon and opens as a full-width row under the header.
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    setMobileSearchOpen(false);
  }, [pathname]);

  return (
    <div className="fixed top-0 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <MicroscopeIcon className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Pathology Bites
            </span>
          </Link>
          <div className="hidden md:block md:w-64 lg:w-80">
            <HeaderWsiSearch className="w-full" knowledge />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9 text-muted-foreground hover:bg-primary/10 hover:text-foreground"
            aria-label={mobileSearchOpen ? "Close search" : "Search"}
            aria-expanded={mobileSearchOpen}
            onClick={() => setMobileSearchOpen((o) => !o)}
          >
            {mobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </Button>
          <Link href="/login">
            <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              Sign up
            </Button>
          </Link>
        </div>
      </div>
      {mobileSearchOpen && (
        <div className="border-t px-4 py-2 sm:px-6 md:hidden">
          <HeaderWsiSearch
            className="w-full"
            autoFocus
            knowledge
            onNavigate={() => setMobileSearchOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
