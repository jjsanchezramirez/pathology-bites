import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { createKbClient } from "@/shared/services/kb-client";
import { log } from "@/shared/utils/logging";
import { FACT_SELECT, type FactRow, chunks, factCall, factPct } from "./kb-rows";
import {
  PICK_NEGATIVE,
  PICK_POSITIVE,
  type SummaryRow,
  applyPicks,
  profileLists,
} from "./marker-picks";

/**
 * A marker's IHC profile from the Pathology Bites knowledge base, as one
 * passage for marker questions ("TTF-1 positive tumors").
 *
 * PathTalk does not index PathologyOutlines' stain pages, so text sources only
 * list the few tumours their diagnosis pages mention. The knowledge base pools
 * cited WHO and PathologyOutlines statements per marker × tumour into `facts`
 * (only rows with `shown = true` are verified enough to present). It has no
 * normal-tissue data.
 *
 * The lists are long and the knowledge base can't rank them by importance.
 * Handed all of them, the answer model printed every name, so the passage
 * carries the best-sourced tumours, capped (marker-picks.ts). The offline
 * per-marker picks (old `marker_key_tumours`) did not survive the move to the
 * v3 knowledge base; `applyPicks` falls back to the best-sourced head.
 *
 * Never throws and never waits long: a profile improves an answer but must
 * not hold it.
 */

export interface MarkerProfile {
  title: string;
  href: string;
  text: string;
  /** Model tokens the profile used (always 0: no model call). */
  tokens: number;
}

const TIMEOUT_MS = 2500;
const CALLS = ["positive", "negative", "loss", "retained", "aberrant", "wildtype"];

// Untyped: these tables postdate the generated Database types (as in kb-entity.ts).
const db = () => createKbClient() as unknown as SupabaseClient;

export async function markerProfile(marker: {
  id?: string;
  /** Every concept the marker goes by (antibody and protein): their facts pool. */
  ids?: string[];
  slug?: string;
  name: string;
}): Promise<MarkerProfile | null> {
  const ids = marker.ids?.length ? marker.ids : marker.id ? [marker.id] : [];
  if (ids.length === 0) return null;
  try {
    const { data, error } = await db()
      .from("facts")
      .select(FACT_SELECT)
      .in("object_id", ids)
      .eq("kind", "test_result")
      .eq("shown", true)
      .in("result", CALLS)
      .is("scope_id", null)
      .is("scope_note", null)
      .is("qualifier", null)
      .order("subject_id")
      .order("object_id")
      .limit(1000)
      .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
    if (error) throw error;
    const rows: SummaryRow[] = ((data ?? []) as FactRow[]).flatMap((f) => {
      const call = factCall(f);
      return call
        ? [{ entity_id: f.subject_id, call, pooled_pct: factPct(f), sources: f.n_sources }]
        : [];
    });
    if (rows.length === 0) return null;

    const subjectIds = [...new Set(rows.map((r) => r.entity_id))].slice(0, 600);
    const parts = await Promise.all(
      chunks(subjectIds).map((part) =>
        db()
          .from("concepts")
          .select("id, name")
          .in("id", part)
          .abortSignal(AbortSignal.timeout(TIMEOUT_MS))
      )
    );
    const names = new Map<string, string>();
    for (const p of parts) {
      if (p.error) throw p.error;
      for (const e of (p.data ?? []) as Array<{ id: string; name: string }>)
        names.set(e.id, e.name);
    }

    const lists = profileLists(rows, names);
    if (
      lists.positive.length +
        lists.negative.length +
        lists.aberrant.length +
        lists.wildtype.length ===
      0
    )
      return null;
    const positive = applyPicks(lists.positive, undefined, PICK_POSITIVE);
    const negative = applyPicks(lists.negative, undefined, PICK_NEGATIVE);
    const text = [
      `${marker.name} in the Pathology Bites knowledge base (from WHO and PathologyOutlines, pooled across sources, best-sourced first; tumours only, no normal-tissue data).`,
      positive.length ? `Positive in tumours: ${positive.join("; ")}.` : "",
      negative.length ? `Negative in tumours: ${negative.join("; ")}.` : "",
      // p53-style stains: the pattern, not presence, is the finding.
      lists.aberrant.length
        ? `Aberrant (mutation-type) pattern in tumours: ${lists.aberrant.slice(0, PICK_NEGATIVE).join("; ")}.`
        : "",
      lists.wildtype.length
        ? `Wild-type pattern in tumours: ${lists.wildtype.slice(0, PICK_NEGATIVE).join("; ")}.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");
    return {
      // The citation reads "Pathology Bites · TTF-1"; the label says where it is from.
      title: marker.name,
      // The marker page when knowledge pages are live; the IHC panel tool otherwise.
      href: KNOWLEDGE_PAGES_ENABLED && marker.slug ? `/m/${marker.slug}` : "/tools/ihc",
      text,
      tokens: 0,
    };
  } catch (err) {
    log.warn("[ask-albright] knowledge-base marker profile failed; continuing without", err);
    return null;
  }
}
