"use client";

import { useEffect, useState } from "react";

import { createManifestResolver } from "@/shared/config/r2-manifest";
import { R2_DATA_PUBLIC_URL } from "@/shared/config/r2-public-urls";

import { KNOWLEDGE_PAGES_ENABLED } from "./enabled";
import type { KnowledgeIndex } from "./search";

// A Brotli file on R2, rebuilt by every knowledge-base ship
// (dev/scripts/knowledge/build-search-index.mts), so no visitor waits on the knowledge base.
// Content-addressed behind a manifest: a republish needs no redeploy (CLAUDE.md "Caching").
export const KNOWLEDGE_INDEX_MANIFEST_URL = `${R2_DATA_PUBLIC_URL}/data/knowledge-index/manifest.json`;
/** The fixed key, rewritten on every publish. Used only when the manifest can't be read. */
export const KNOWLEDGE_INDEX_FALLBACK_URL = `${R2_DATA_PUBLIC_URL}/data/knowledge-index/knowledge-index.json.br`;

const createResolver = () =>
  createManifestResolver(KNOWLEDGE_INDEX_MANIFEST_URL, { index: KNOWLEDGE_INDEX_FALLBACK_URL });
let resolve = createResolver();

// One fetch per page load, shared by every search bar on the page. A failed fetch is forgotten,
// so the next focus tries again.
let cached: KnowledgeIndex | null = null;
let inflight: Promise<KnowledgeIndex> | null = null;

function loadIndex(): Promise<KnowledgeIndex> {
  if (cached) return Promise.resolve(cached);
  // Knowledge pages switched off: offer no links to them.
  if (!KNOWLEDGE_PAGES_ENABLED) return Promise.resolve({ entities: [], markers: [], genes: [] });
  if (!inflight) {
    inflight = resolve()
      .then(({ urls }) => fetch(urls.index))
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
  resolve = createResolver();
}
