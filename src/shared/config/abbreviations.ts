// src/shared/config/abbreviations.ts
//
// Disease abbreviations (GIST, ARMS, EAML ...) from the knowledge base — the
// app's single abbreviation list. Source: dev/resources/kb2/vocab/abbreviations.json
// (= kb_next names of type 'abbreviation'), published by
// dev/resources/kb2/vocab/tools/publish_abbreviations.mjs to the public data
// bucket as a content-addressed object behind data/abbreviations/manifest.json,
// so a republish needs no redeploy (CLAUDE.md "Caching").
//
// Stored `.json.br` with `Content-Encoding: br`, so `res.json()` just works.
import { createManifestResolver } from "@/shared/config/r2-manifest";
import { R2_DATA_PUBLIC_URL } from "@/shared/config/r2-public-urls";
import type { AbbreviationEntry } from "@/shared/utils/domain/virtual-slide-search";

export const ABBREVIATIONS_MANIFEST_URL = `${R2_DATA_PUBLIC_URL}/data/abbreviations/manifest.json`;

// FALLBACK: the fixed key, rewritten (60 s TTL) on every publish. Used only when
// the manifest cannot be read.
export const ABBREVIATIONS_URL_FALLBACK = `${R2_DATA_PUBLIC_URL}/data/abbreviations/abbreviations.json.br`;

/** One concept in the published artifact. */
export interface AbbreviationArtifactEntry extends AbbreviationEntry {
  slug: string;
  /** abbreviation -> its long form, when that is not `name` */
  forms?: Record<string, string>;
  /** other (unshared) names of the concept */
  names?: string[];
}

export interface AbbreviationArtifact {
  version: number;
  concepts: number;
  pairs: number;
  entries: AbbreviationArtifactEntry[];
}

const resolve = createManifestResolver(ABBREVIATIONS_MANIFEST_URL, {
  abbreviations: ABBREVIATIONS_URL_FALLBACK,
});

let cached: Promise<AbbreviationArtifactEntry[]> | null = null;

/**
 * The knowledge-base abbreviation entries, fetched once per session. Never
 * throws: search must work without them, so any failure resolves to [] (and is
 * retried on the next call).
 */
export function loadAbbreviations(timeoutMs = 4000): Promise<AbbreviationArtifactEntry[]> {
  if (cached) return cached;
  cached = (async () => {
    try {
      const { urls } = await resolve();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const res = await fetch(urls.abbreviations, { signal: controller.signal }).finally(() =>
        clearTimeout(timer)
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const doc = (await res.json()) as AbbreviationArtifact;
      return Array.isArray(doc?.entries) ? doc.entries : [];
    } catch {
      cached = null;
      return [];
    }
  })();
  return cached;
}
