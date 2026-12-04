import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { createKbClient } from "@/shared/services/kb-client";
import { log } from "@/shared/utils/logging";
import { displayName, factAnswer, factFollowUps, pickOne, quoteStandsAlone } from "./fact";
import { SOURCE_LABEL } from "./router";

/**
 * A random pathology fact from the knowledge base, for "tell me something"
 * (see fact.ts). No model call: costs nothing but a few reads.
 *
 * Where facts come from: shown (verified) stain facts that say a tumour is
 * positive, usually or always, without disagreement, and that at least
 * `MIN_SOURCES` sources state — the well-established pairs a pathologist
 * meets, not rarities. (The old KB used a model-picked list of key tumours
 * per marker, `marker_key_tumours`; it did not survive the v3 move, and source
 * agreement stands in for it.) The card quotes one WHO sentence behind the
 * fact: a statement's byte span in its WHO passage, read as a whole sentence.
 *
 * Never throws: on any failure the caller falls back to the usual reply.
 */

const TIMEOUT_MS = 2000;
const ATTEMPTS = 4;
const POOL_TTL_MS = 6 * 60 * 60 * 1000;
const PAGE = 1000;
const MIN_SOURCES = 2;
const WHO_SITE = "https://tumourclassification.iarc.who.int/";

// Public-read tables; service role because the pool is shared across requests
// (as in kb-entity.ts). Untyped: these tables postdate the generated types.
const db = () => createKbClient() as unknown as SupabaseClient;

interface Pick {
  subjectId: string;
  objectId: string;
}

let pool: { at: number; value: Promise<Pick[]> } | null = null;

function loadPool(): Promise<Pick[]> {
  if (pool && Date.now() - pool.at < POOL_TTL_MS) return pool.value;
  const value = (async () => {
    const out: Pick[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await db()
        .from("facts")
        .select("subject_id, object_id")
        .eq("kind", "test_result")
        .eq("result", "positive")
        .eq("shown", true)
        .eq("conflicting", false)
        .in("frequency", ["always", "usually"])
        .gte("n_sources", MIN_SOURCES)
        .not("object_id", "is", null)
        .is("scope_id", null)
        .is("scope_note", null)
        .is("qualifier", null)
        // facts has no id: subject + object is the row's key once scope is null.
        .order("subject_id")
        .order("object_id")
        .range(from, from + PAGE - 1)
        .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
      if (error) throw error;
      const rows = (data ?? []) as Array<{ subject_id: string; object_id: string }>;
      out.push(...rows.map((r) => ({ subjectId: r.subject_id, objectId: r.object_id })));
      if (rows.length < PAGE) return out;
    }
  })();
  pool = { at: Date.now(), value };
  value.catch(() => {
    if (pool?.value === value) pool = null;
  });
  return value;
}

/** Test hook: forget the instance's pool. */
export function resetFactPoolForTests(): void {
  pool = null;
}

interface Quote {
  quote: string;
  chapter: string;
  url: string | null;
}

/** One WHO sentence for a picked pair, or null when it has none fit to show. */
async function quoteFor(pick: Pick): Promise<Quote | null> {
  const st = await db()
    .from("statements")
    .select("text_id, span_start, span_end, source_id, frequency")
    .eq("subject_id", pick.subjectId)
    .eq("object_id", pick.objectId)
    .eq("kind", "test_result")
    .eq("result", "positive")
    .eq("status", "active")
    .not("text_id", "is", null)
    .limit(40)
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
  if (st.error) throw st.error;
  // A hedged sentence ("sometimes", "rarely") is not the fact the card states.
  const statements = (
    (st.data ?? []) as Array<{
      text_id: string;
      span_start: number | null;
      span_end: number | null;
      source_id: string;
      frequency: string | null;
    }>
  ).filter(
    (s) =>
      s.span_start !== null &&
      s.span_end !== null &&
      s.span_end > s.span_start &&
      (s.frequency === null || s.frequency === "always" || s.frequency === "usually")
  );
  if (!statements.length) return null;

  const src = await db()
    .from("sources")
    .select("id, kind, publisher, title, url")
    .in("id", [...new Set(statements.map((s) => s.source_id))])
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
  if (src.error) throw src.error;
  const who = new Map(
    (
      (src.data ?? []) as Array<{
        id: string;
        kind: string;
        publisher: string | null;
        title: string;
        url: string | null;
      }>
    )
      .filter((s) => s.kind === "classification_chapter" && s.publisher === "WHO/IARC")
      .map((s) => [s.id, s])
  );
  const fromWho = statements.filter((s) => who.has(s.source_id));
  if (!fromWho.length) return null;

  const txt = await db()
    .from("source_text")
    .select("id, body")
    .in("id", [...new Set(fromWho.map((s) => s.text_id))])
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
  if (txt.error) throw txt.error;
  const bodies = new Map(
    ((txt.data ?? []) as Array<{ id: string; body: string }>).map((t) => [t.id, t.body])
  );
  const fit = fromWho.flatMap((s) => {
    const body = bodies.get(s.text_id);
    if (!body) return [];
    const quote = body.slice(s.span_start!, s.span_end!).trim();
    if (!quoteStandsAlone(quote)) return [];
    const source = who.get(s.source_id)!;
    return [{ quote, chapter: source.title, url: source.url }];
  });
  return pickOne(fit) ?? null;
}

export interface KbFact {
  answer: string;
  citations: Array<{ n: number; title: string; href: string; sourceLabel: string }>;
  followUps: string[];
}

export async function randomKbFact(): Promise<KbFact | null> {
  try {
    const picks = await loadPool();
    for (let i = 0; i < ATTEMPTS; i++) {
      const pick = pickOne(picks);
      if (!pick) return null;
      const found = await quoteFor(pick);
      if (!found) continue;
      const { data, error } = await db()
        .from("concepts")
        .select("id, slug, name")
        .in("id", [pick.subjectId, pick.objectId])
        .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
      if (error) throw error;
      const byId = new Map(
        ((data ?? []) as Array<{ id: string; slug: string; name: string }>).map((c) => [c.id, c])
      );
      const subject = byId.get(pick.subjectId);
      const marker = byId.get(pick.objectId);
      if (!subject || !marker) continue;
      const entity = subject.name;
      const citations: KbFact["citations"] = [
        {
          n: 1,
          title: found.chapter || displayName(entity),
          href: found.url ?? WHO_SITE,
          sourceLabel: SOURCE_LABEL.who,
        },
      ];
      if (KNOWLEDGE_PAGES_ENABLED) {
        citations.push({
          n: 2,
          title: displayName(entity),
          href: `/e/${subject.slug}`,
          sourceLabel: "Pathology Bites",
        });
      }
      return {
        answer: factAnswer(entity, found.quote),
        citations,
        followUps: factFollowUps(entity, marker.name),
      };
    }
    return null;
  } catch (err) {
    log.warn("[ask-albright] random fact unavailable; using the usual reply", err);
    return null;
  }
}
