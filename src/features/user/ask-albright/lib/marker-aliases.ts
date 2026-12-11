import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { createKbClient } from "@/shared/services/kb-client";
import { log } from "@/shared/utils/logging";
import { MARKER_CONCEPT_KINDS, NAME_TYPES } from "./kb-rows";
import { type KbSnapshot, loadKbSnapshot } from "./kb-snapshot";
import {
  type AliasGroup,
  type MarkerConcept,
  type MarkerName,
  buildMarkerGroups,
  compactTerm,
  markerCandidates,
  nameVariants,
  namedBy,
  namesFromTerm,
} from "./synonyms";

const MAX_GROUPS = 6;
/** Proteins checked for stain facts per lookup (each is one small read). */
const MAX_PROTEIN_CHECKS = 12;
/**
 * Synonyms are a nicety: never let them hold a question. Without a limit, a
 * stalled connection kept one request waiting 616 s during a network drop.
 */
const LOOKUP_TIMEOUT_MS = 2500;

// Per instance; marker vocabulary changes rarely and a stale entry is harmless.
const cache = new Map<string, AliasGroup[]>();
const CACHE_MAX = 500;

// Untyped: these tables postdate the generated Database types (as in kb-entity.ts).
const db = () => createKbClient() as unknown as SupabaseClient;
const timeout = () => AbortSignal.timeout(LOOKUP_TIMEOUT_MS);

/** The four reads marker matching makes: from the snapshot, or else the database. */
interface Vocabulary {
  /** Names equal to any of these spellings, ignoring case. */
  matching(spellings: string[]): Promise<MarkerName[]>;
  /** Marker concepts (antibody, protein, stain, probe) among some concept ids. */
  concepts(ids: string[]): Promise<MarkerConcept[]>;
  /** Every matchable name of some concepts. */
  namesOf(ids: string[]): Promise<MarkerName[]>;
  /** Names spelled exactly like any of these. */
  named(terms: string[]): Promise<MarkerName[]>;
  /** The proteins among these that have stain results. */
  stained(proteinIds: string[]): Promise<Set<string>>;
}

const fromDatabase: Vocabulary = {
  async matching(spellings) {
    const { data, error } = await db()
      .from("names")
      .select("concept_id, name, name_type")
      .in("name_type", [...NAME_TYPES])
      .or(spellings.map((w) => `name.ilike.${w}`).join(","))
      .limit(500)
      .abortSignal(timeout());
    if (error) throw error;
    return (data ?? []) as MarkerName[];
  },
  async concepts(ids) {
    if (ids.length === 0) return [];
    const { data, error } = await db()
      .from("concepts")
      .select("id, slug, name, kind")
      .in("id", ids.slice(0, 200))
      .in("kind", [...MARKER_CONCEPT_KINDS])
      .eq("status", "active")
      .order("id")
      .abortSignal(timeout());
    if (error) throw error;
    return (data ?? []) as MarkerConcept[];
  },
  async namesOf(ids) {
    if (ids.length === 0) return [];
    const { data, error } = await db()
      .from("names")
      .select("concept_id, name, name_type")
      .in("concept_id", ids.slice(0, 200))
      .in("name_type", [...NAME_TYPES])
      .limit(2000)
      .abortSignal(timeout());
    if (error) throw error;
    return (data ?? []) as MarkerName[];
  },
  async named(terms) {
    if (terms.length === 0) return [];
    const { data, error } = await db()
      .from("names")
      .select("concept_id, name, name_type")
      .in("name", terms)
      .in("name_type", [...NAME_TYPES])
      .limit(300)
      .abortSignal(timeout());
    if (error) throw error;
    return (data ?? []) as MarkerName[];
  },
  async stained(proteinIds) {
    const found = await Promise.all(
      proteinIds.map(async (id) => {
        const { data, error } = await db()
          .from("facts")
          .select("object_id")
          .eq("object_id", id)
          .eq("kind", "test_result")
          .limit(1)
          .abortSignal(timeout());
        if (error) throw error;
        return data && data.length ? id : null;
      })
    );
    return new Set(found.filter((id): id is string => !!id));
  },
};

function index<T>(rows: T[], key: (row: T) => string): Map<string, T[]> {
  const out = new Map<string, T[]>();
  for (const r of rows) {
    const list = out.get(key(r));
    if (list) list.push(r);
    else out.set(key(r), [r]);
  }
  return out;
}

// Indexed once per loaded file.
const vocabularies = new WeakMap<KbSnapshot, Vocabulary>();

function fromSnapshot(snapshot: KbSnapshot): Vocabulary {
  const built = vocabularies.get(snapshot);
  if (built) return built;
  const byId = new Map(snapshot.concepts.map((c) => [c.id, c]));
  const byLower = index(snapshot.names, (n) => n.name.toLowerCase());
  const byExact = index(snapshot.names, (n) => n.name);
  const byConcept = index(snapshot.names, (n) => n.concept_id);
  const stainedIds = new Set(snapshot.factObjects);
  const vocabulary: Vocabulary = {
    matching: async (spellings) =>
      [...new Set(spellings.map((s) => s.toLowerCase()))].flatMap((s) => byLower.get(s) ?? []),
    concepts: async (ids) => ids.flatMap((id) => byId.get(id) ?? []),
    namesOf: async (ids) => ids.flatMap((id) => byConcept.get(id) ?? []),
    named: async (terms) => terms.flatMap((t) => byExact.get(t) ?? []),
    stained: async (ids) => new Set(ids.filter((id) => stainedIds.has(id))),
  };
  vocabularies.set(snapshot, vocabulary);
  return vocabulary;
}

/**
 * The stain markers a question names, each with every name it goes by.
 * Matches question words against the knowledge base's `names` (marker
 * concepts only: antibodies, proteins, stains, probes; never the alteration
 * of the same name), then joins concepts that share a name (buildMarkerGroups).
 * Never throws: synonyms are an improvement, so a failed lookup just means none.
 */
export async function lookupMarkerAliases(
  question: string,
  /**
   * Words and groups looked at. A question names a few markers; an answer
   * table's labels (table-merge.ts) can name twenty, and a capped lookup
   * would miss the very pair (CD117 / KIT) the merge is for.
   */
  { words: wordLimit = 24, groups: groupLimit = MAX_GROUPS } = {}
): Promise<AliasGroup[]> {
  const candidates = markerCandidates(question, wordLimit);
  if (candidates.length === 0) return [];
  const key = `${groupLimit}:${candidates.join("|")}`;
  const hit = cache.get(key);
  if (hit) return hit;

  try {
    // The question's own spellings ("TTF-1", "Sox10"), matched case-insensitively.
    const words = [...new Set(question.match(/[A-Za-z0-9][A-Za-z0-9-]*/g) ?? [])].slice(
      0,
      wordLimit
    );
    const variants = [...new Set(words.flatMap(nameVariants))];
    const snapshot = await loadKbSnapshot();
    const vocabulary = snapshot ? fromSnapshot(snapshot) : fromDatabase;
    const byName = await vocabulary.matching(variants);
    const matched = byName.filter((n) => namedBy(n.name, n.name_type, words));
    const direct = await vocabulary.concepts([...new Set(matched.map((n) => n.concept_id))]);
    // One-character names are punctuation or noise.
    const namesOf = async (ids: string[]) =>
      (await vocabulary.namesOf(ids)).filter((n) => compactTerm(n.name).length >= 2);
    if (direct.length === 0) {
      remember(key, []);
      return [];
    }

    // The names of everything matched, and — through a protein's aliases —
    // the antibody its symbol stands for (KIT → the CD117 antibody).
    const ownNames = await namesOf(direct.map((c) => c.id));
    const proteinIds = new Set(direct.filter((c) => c.kind === "protein").map((c) => c.id));
    const linkTerms = [
      ...new Set(
        ownNames
          .filter((n) => proteinIds.has(n.concept_id) && n.name_type !== "preferred")
          .flatMap((n) => namesFromTerm(n.name))
      ),
    ].slice(0, 60);
    const linked = await vocabulary.named(linkTerms);
    const seen = new Set(direct.map((c) => c.id));
    const extraIds = [...new Set(linked.map((n) => n.concept_id))].filter((id) => !seen.has(id));
    // Only antibodies, stains and probes join through a shared name: a protein
    // reached that way is a stranger with the same HGNC alias.
    const extra = (await vocabulary.concepts(extraIds)).filter((c) => c.kind !== "protein");
    const concepts = [...direct, ...extra];
    const names = [...ownNames, ...(extra.length ? await namesOf(extra.map((c) => c.id)) : [])];

    const proteins = concepts.filter((c) => c.kind === "protein").slice(0, MAX_PROTEIN_CHECKS);
    const factObjects = await vocabulary.stained(proteins.map((p) => p.id));

    const groups = buildMarkerGroups(words, concepts, names, factObjects)
      // Single-name markers are kept too: marker questions need their id for
      // the knowledge-base profile (callers filter to >1 name for synonyms).
      .slice(0, groupLimit);
    remember(key, groups);
    return groups;
  } catch (err) {
    log.warn("[ask-albright] marker synonym lookup failed; continuing without", err);
    return [];
  }
}

function remember(key: string, groups: AliasGroup[]): void {
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value as string);
  cache.set(key, groups);
}
