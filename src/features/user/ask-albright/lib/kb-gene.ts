import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { createKbClient } from "@/shared/services/kb-client";
import { log } from "@/shared/utils/logging";
import { chunks } from "./kb-rows";

/**
 * A gene's page (/g/<symbol>) as one passage for genetics questions ("which
 * tumors have BRAF mutations?"): each alteration of the gene with the
 * diagnoses whose verified facts say they carry it. Never throws and never
 * waits long: a profile improves an answer but must not hold it.
 */

export interface GeneProfile {
  title: string;
  href: string;
  text: string;
}

const TIMEOUT_MS = 2000;
const MAX_SYMBOLS = 3;
const MAX_DIAGNOSES = 8;
const GENETICS =
  /\b(gene|genes|genetic\w*|molecular|mutat\w*|fusions?|rearrange\w*|translocat\w*|amplif\w*|delet\w*|alterations?|variants?)\b/i;
/** Capitals a pathology question uses that are not gene symbols worth a lookup. */
const NOT_GENES = new Set(["WHO", "IHC", "FISH", "PCR", "NGS", "ISH", "DNA", "RNA", "NOS", "ICC"]);

// Untyped: these tables postdate the generated Database types (as in kb-entity.ts).
const db = () => createKbClient() as unknown as SupabaseClient;

interface GenePage {
  gene?: { symbol: string };
  markers?: Array<{ marker: { id: string; name: string; kind: string }; n_diagnoses: number }>;
}

export async function geneProfile(question: string): Promise<GeneProfile | null> {
  if (!GENETICS.test(question)) return null;
  const symbols = [...new Set(question.match(/\b[A-Z][A-Z0-9]{1,9}\b/g) ?? [])]
    .filter((s) => !NOT_GENES.has(s))
    .slice(0, MAX_SYMBOLS);
  if (!symbols.length) return null;
  try {
    const pages = await Promise.all(
      symbols.map(async (p_symbol) => {
        const { data, error } = await db()
          .rpc("kb_pages_gene", { p_symbol })
          .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
        if (error) throw error;
        return data as GenePage | null;
      })
    );
    const page = pages.find((p) => p?.gene && p.markers?.length);
    if (!page?.gene) return null;
    const alterations = page.markers!.filter(
      (m) => m.marker.kind === "alteration" && m.n_diagnoses > 0
    );
    if (!alterations.length) return null;
    // The alterations in the most diagnoses first: the profile is cut to a few lines.
    alterations.sort((a, b) => b.n_diagnoses - a.n_diagnoses);

    const { data, error } = await db()
      .from("facts")
      .select("subject_id, object_id, n_sources")
      .in("object_id", alterations.map((m) => m.marker.id).slice(0, 100))
      .eq("kind", "carries")
      .eq("result", "present")
      .eq("shown", true)
      .is("scope_id", null)
      .is("scope_note", null)
      .is("qualifier", null)
      .order("n_sources", { ascending: false })
      .order("subject_id")
      .limit(500)
      .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
    if (error) throw error;
    const facts = (data ?? []) as Array<{ subject_id: string; object_id: string }>;
    if (!facts.length) return null;

    const parts = await Promise.all(
      chunks([...new Set(facts.map((f) => f.subject_id))]).map((part) =>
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
      for (const c of (p.data ?? []) as Array<{ id: string; name: string }>)
        names.set(c.id, c.name);
    }

    const lines = alterations.flatMap((m) => {
      const found = facts
        .filter((f) => f.object_id === m.marker.id)
        .flatMap((f) => names.get(f.subject_id) ?? [])
        .slice(0, MAX_DIAGNOSES);
      return found.length ? [`${m.marker.name}: ${found.join("; ")}.`] : [];
    });
    if (!lines.length) return null;
    const { symbol } = page.gene;
    return {
      title: symbol,
      href: KNOWLEDGE_PAGES_ENABLED ? `/g/${symbol}` : "/tools/ihc",
      text: `${symbol} alterations in the Pathology Bites knowledge base, with tumours reported to carry each (best-sourced first, not a complete list). ${lines.join(" ")}`,
    };
  } catch (err) {
    log.warn("[ask-albright] knowledge-base gene profile failed; continuing without", err);
    return null;
  }
}
