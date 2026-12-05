// src/shared/hooks/use-public-stats.ts
"use client";

import { useEffect, useState } from "react";

export interface PublicStats {
  expertQuestions: number;
  images: number;
  slideQuestions: number;
}

// What the page shows before /api/public/stats answers, or if it never does. Live
// numbers replace these on load, so they only need to be roughly right and never
// above the real count.
const FALLBACK: PublicStats = {
  expertQuestions: 400,
  images: 1300,
  slideQuestions: 1500,
};

// Floor each count so the "N+" on the page never overstates the database.
const FLOOR: PublicStats = { expertQuestions: 50, images: 100, slideQuestions: 100 };

// Fetched at most once per page session and shared by every component that shows it.
let cached: PublicStats | null = null;

export function usePublicStats() {
  const [stats, setStats] = useState<PublicStats>(cached ?? FALLBACK);

  useEffect(() => {
    if (cached) return;
    let alive = true;
    fetch("/api/public/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((live: Partial<Record<keyof PublicStats, number | null>> | null) => {
        if (!alive || !live) return;
        const next = { ...FALLBACK };
        for (const key of Object.keys(FALLBACK) as (keyof PublicStats)[]) {
          const n = live[key];
          if (typeof n === "number" && n > 0) next[key] = Math.floor(n / FLOOR[key]) * FLOOR[key];
        }
        cached = next;
        setStats(next);
      })
      .catch(() => {
        // Unreachable: keep the fallback figures.
      });
    return () => {
      alive = false;
    };
  }, []);

  return { stats };
}
