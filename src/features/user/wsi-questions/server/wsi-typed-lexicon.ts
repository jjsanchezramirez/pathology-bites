/**
 * The typed-answer lexicon: every active diagnosis, category and syndrome in the
 * knowledge base, with the names a learner may type for it and its is_a parents.
 *
 * Built offline by scripts/wsi-typed-keys-load.mts and stored as one row in the
 * main database (wsi_typed_lexicon), because building it takes a few dozen KB
 * reads, too slow to do inside a request. The answer route reads the row.
 *
 * Names that count: the preferred name (concepts.name) plus names typed common,
 * acceptable or abbreviation. Not-recommended and obsolete names are left out on
 * purpose, so an outdated term reads as unrecognized rather than correct; codes
 * and former slugs are not names anyone types.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  TypedLexicon,
  TypedLexiconConcept,
} from "@/features/user/wsi-questions/utils/wsi-typed-answer";

export const TYPED_LEXICON_KINDS = ["diagnosis", "category", "syndrome"] as const;
export const TYPED_LEXICON_NAME_TYPES = ["common", "acceptable", "abbreviation"] as const;

const PAGE = 1000;

// The KB's tables are not in the app's generated types, so the client is untyped.
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- see above
type AnyClient = SupabaseClient<any>;

async function readAll<T>(
  label: string,
  page: (
    from: number,
    to: number
  ) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>
): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1);
    if (error) throw new Error(`${label}: ${error.message}`);
    out.push(...(data ?? []));
    if (!data || data.length < PAGE) return out;
  }
}

/** Read the knowledge base and assemble the lexicon. */
export async function buildTypedLexicon(kb: AnyClient, version: string): Promise<TypedLexicon> {
  const concepts = await readAll<{ id: string; slug: string; name: string }>("concepts", (a, b) =>
    kb
      .from("concepts")
      .select("id, slug, name")
      .eq("status", "active")
      .in("kind", [...TYPED_LEXICON_KINDS])
      .order("id")
      .range(a, b)
  );
  const byId = new Map<string, TypedLexiconConcept>(
    concepts.map((c) => [c.id, { id: c.id, name: c.name, slug: c.slug, names: [], parents: [] }])
  );

  const names = await readAll<{ concept_id: string; name: string }>("names", (a, b) =>
    kb
      .from("names")
      .select("concept_id, name")
      .in("name_type", [...TYPED_LEXICON_NAME_TYPES])
      .order("id")
      .range(a, b)
  );
  for (const n of names) {
    const c = byId.get(n.concept_id);
    if (c && n.name && n.name !== c.name && !c.names.includes(n.name)) c.names.push(n.name);
  }

  // is_a runs from the child (from_id) to the parent (to_id).
  const edges = await readAll<{ from_id: string; to_id: string }>("relationships", (a, b) =>
    kb.from("relationships").select("from_id, to_id").eq("type", "is_a").order("id").range(a, b)
  );
  for (const e of edges) {
    const child = byId.get(e.from_id);
    if (child && byId.has(e.to_id) && !child.parents.includes(e.to_id)) {
      child.parents.push(e.to_id);
    }
  }

  return { version, concepts: [...byId.values()] };
}
