"use client";

import { useEffect, useState } from "react";

import type { KnowledgeIndex } from "./search";

export const KNOWLEDGE_INDEX_URL = "/api/public/knowledge-index";

// One fetch per page load, shared by every search bar on the page. A failed fetch is forgotten,
// so the next focus tries again.
let cached: KnowledgeIndex | null = null;
let inflight: Promise<KnowledgeIndex> | null = null;

function loadIndex(): Promise<KnowledgeIndex> {
  if (cached) return Promise.resolve(cached);
  if (!inflight) {
    inflight = fetch(KNOWLEDGE_INDEX_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`knowledge index ${r.status}`);
        return r.json() as Promise<KnowledgeIndex>;
      })
      .then((index) => {
        cached = index;
        return index;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/**
 * The knowledge search index (./search.ts), fetched once `enabled` turns true (the bar's first
 * focus), so a page that never searches never downloads it. Null until it arrives or if it fails.
 */
export function useKnowledgeIndex(enabled: boolean): KnowledgeIndex | null {
  const [index, setIndex] = useState<KnowledgeIndex | null>(cached);
  useEffect(() => {
    if (!enabled) return;
    if (cached) {
      setIndex(cached);
      return;
    }
    let mounted = true;
    loadIndex()
      .then((i) => {
        if (mounted) setIndex(i);
      })
      .catch(() => {
        /* knowledge results just stay out if the index can't load */
      });
    return () => {
      mounted = false;
    };
  }, [enabled]);
  return index;
}

/** Test hook: forget the cached index. */
export function resetKnowledgeIndexCache(): void {
  cached = null;
  inflight = null;
}
