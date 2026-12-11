import "server-only";

import { createManifestResolver } from "@/shared/config/r2-manifest";
import { log } from "@/shared/utils/logging";
import type { MarkerConcept, MarkerName } from "./synonyms";

/**
 * What every question needs from the knowledge base before it can search, as
 * one file: the marker names and the reviewed articles. Read from the database
 * it took up to six round trips (1.4–2.3 s for the marker names alone) while
 * both searches waited.
 *
 * Built and published by dev/scripts/ask-albright/build-kb-snapshot.mts, which
 * the knowledge-base ship runs (manifest-pointer rule, CLAUDE.md "Caching": a
 * republish needs no redeploy). Null when it can't be had; callers then read
 * the database as before.
 */
export interface KbSnapshot {
  /** Antibodies, stains and probes, and the proteins marker matching can use. */
  concepts: MarkerConcept[];
  names: MarkerName[];
  /** Ids of the proteins that have stain results of their own. */
  factObjects: string[];
  /** The diagnoses with a reviewed article, each with the article's text blocks. */
  reviewed: Array<{
    sourceId: string;
    concept: { id: string; slug: string; name: string };
    names: Array<{ name: string; name_type: string }>;
    blocks: Array<{
      position: number;
      kind: string;
      topic: string | null;
      heading: string | null;
      body: string;
    }>;
  }>;
}

const BASE = "https://data.pathologybites.com/ask-albright";
const TIMEOUT_MS = 2000;
/** A warm instance looks for a newer file this often. */
const TTL_MS = 10 * 60 * 1000;
/** After a failed load, questions go straight to the database for this long. */
const RETRY_MS = 60 * 1000;

let cached: { until: number; value: Promise<KbSnapshot | null> } | null = null;
let last: { url: string; snapshot: KbSnapshot } | null = null;

async function fetchSnapshot(): Promise<KbSnapshot> {
  // A resolver keeps its answer for good, so each check needs a fresh one.
  const { urls } = await createManifestResolver(
    `${BASE}/manifest.json`,
    { snapshot: `${BASE}/kb-snapshot.json.br` },
    { timeoutMs: 1000 }
  )();
  if (last?.url === urls.snapshot) return last.snapshot;
  const res = await fetch(urls.snapshot, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  last = { url: urls.snapshot, snapshot: (await res.json()) as KbSnapshot };
  return last.snapshot;
}

export function loadKbSnapshot(): Promise<KbSnapshot | null> {
  if (cached && Date.now() < cached.until) return cached.value;
  const entry = {
    until: Date.now() + TTL_MS,
    value: fetchSnapshot().catch((err) => {
      log.warn("[ask-albright] knowledge-base snapshot unavailable", err);
      entry.until = Date.now() + RETRY_MS;
      // An older copy beats reading the database.
      return last?.snapshot ?? null;
    }),
  };
  cached = entry;
  return entry.value;
}
