import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { createKbClient } from "@/shared/services/kb-client";
import type { PathTalkHit } from "@/shared/services/pathtalk";
import {
  type CapPassage,
  type CapProtocol,
  capHitBody,
  capProfile,
  pickProtocols,
  rankPassages,
  shortCapTitle,
} from "./cap-pick";

/**
 * Ask Dr. Albright — the CAP Cancer Protocols as a source, read from the
 * knowledge base (the choosing is in cap-pick.ts).
 *
 * The library is one `web_page` source per current protocol under
 * CAP_LIBRARY_ID, each with one current copy whose passages are CAP's own text
 * (dev/resources/kb2/load/l2d_cap_library.py). Behaves like a PathTalk search:
 * returns hits ({title, href, body}), one per protocol, so ranking, reranking,
 * trimming and citing in ask.ts treat CAP like any other corpus.
 *
 * Kill switch: CAP_PROTOCOLS_ENABLED=false (router.ts capEnabled) keeps the
 * planner from choosing CAP; the library itself leaves the knowledge base with
 * `nccn_switch.py off --publisher CAP` and a re-ship.
 */

/** uid('cap-library') in dev/resources/kb2/load/common.py: the library's parent source. */
const CAP_LIBRARY_ID = "b0d2c487-f67b-5286-88ae-acbd5bc27434";

const db = () => createKbClient() as unknown as SupabaseClient;
const QUERY_TIMEOUT_MS = 2500;
/** The library changes only on a re-ship: hold the index and passages for 6 h, like the KB index. */
const TTL_MS = 6 * 60 * 60 * 1000;
/** Protocols whose passages stay in memory (~60–200 kB each). */
const MAX_CACHED = 24;

interface Indexed extends CapProtocol {
  copyId: string;
}

let index: { at: number; protocols: Indexed[] } | null = null;
let loading: Promise<Indexed[]> | null = null;
const passages = new Map<string, { at: number; rows: CapPassage[] }>();

function signal(timeoutMs = QUERY_TIMEOUT_MS) {
  return AbortSignal.timeout(timeoutMs);
}

async function loadIndex(timeoutMs?: number): Promise<Indexed[]> {
  if (index && Date.now() - index.at < TTL_MS) return index.protocols;
  loading ??= (async () => {
    try {
      const src = await db()
        .from("sources")
        .select("id, title, url")
        .eq("parent_id", CAP_LIBRARY_ID)
        .abortSignal(signal(timeoutMs));
      if (src.error) throw src.error;
      const sources = (src.data ?? []) as Array<{ id: string; title: string; url: string | null }>;
      if (!sources.length) return [];
      const cps = await db()
        .from("source_copies")
        .select("id, source_id")
        .in(
          "source_id",
          sources.map((s) => s.id)
        )
        .eq("is_current", true)
        .abortSignal(signal(timeoutMs));
      if (cps.error) throw cps.error;
      const copyOf = new Map(
        ((cps.data ?? []) as Array<{ id: string; source_id: string }>).map((c) => [
          c.source_id,
          c.id,
        ])
      );
      // What each protocol covers and what it sends elsewhere: its scope tables and
      // the first line of its outline ("Case summary data elements (THYROID GLAND)").
      // ~340 rows in all, well under PostgREST's row cap.
      const copyIds = [...copyOf.values()];
      const [scope, outline] = await Promise.all([
        db()
          .from("source_text")
          .select("copy_id, heading, body")
          .in("copy_id", copyIds)
          .like("heading", "Scope:%")
          .order("position")
          .abortSignal(signal(timeoutMs)),
        db()
          .from("source_text")
          .select("copy_id, heading, body")
          .in("copy_id", copyIds)
          .eq("heading", "Case summary outline")
          .order("position")
          .abortSignal(signal(timeoutMs)),
      ]);
      if (scope.error) throw scope.error;
      if (outline.error) throw outline.error;
      const rowsOf = new Map<string, Array<{ heading: string; body: string }>>();
      for (const r of [...(scope.data ?? []), ...(outline.data ?? [])] as Array<{
        copy_id: string;
        heading: string;
        body: string;
      }>) {
        rowsOf.set(r.copy_id, [...(rowsOf.get(r.copy_id) ?? []), r]);
      }
      const protocols = sources.flatMap((s): Indexed[] => {
        const copyId = copyOf.get(s.id);
        if (!copyId || !s.url) return [];
        const about = capProfile(s.title, rowsOf.get(copyId) ?? []);
        return [{ id: s.id, title: s.title, url: s.url, copyId, ...about }];
      });
      index = { at: Date.now(), protocols };
      return protocols;
    } finally {
      loading = null;
    }
  })();
  return loading;
}

async function loadPassages(copyId: string, timeoutMs?: number): Promise<CapPassage[]> {
  const hit = passages.get(copyId);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.rows;
  const res = await db()
    .from("source_text")
    .select("position, heading, kind, topic, body")
    .eq("copy_id", copyId)
    .order("position")
    .abortSignal(signal(timeoutMs));
  if (res.error) throw res.error;
  const rows = (res.data ?? []) as CapPassage[];
  if (passages.size >= MAX_CACHED) passages.delete(passages.keys().next().value as string);
  passages.set(copyId, { at: Date.now(), rows });
  return rows;
}

/**
 * Search the CAP library: the protocols the question is about, and from each
 * the passages that answer it, as one hit per protocol (best first).
 * Throws on a knowledge-base failure (ask.ts counts the corpus as failed).
 */
export async function searchCap(
  query: string,
  question: string,
  { limit = 2, timeoutMs }: { limit?: number; timeoutMs?: number } = {}
): Promise<PathTalkHit[]> {
  const text = `${question} ${query}`;
  const protocols = pickProtocols(text, await loadIndex(timeoutMs), limit) as Indexed[];
  const hits = await Promise.all(
    protocols.map(async (p): Promise<PathTalkHit | null> => {
      const rows = await loadPassages(p.copyId, timeoutMs);
      const ranked = rankPassages(text, rows);
      if (!ranked.length) return null;
      return {
        title: `CAP protocol: ${shortCapTitle(p.title)}`,
        source: "CAP",
        href: p.url,
        body: capHitBody(ranked, rows),
      };
    })
  );
  return hits.filter((h): h is PathTalkHit => h !== null);
}
