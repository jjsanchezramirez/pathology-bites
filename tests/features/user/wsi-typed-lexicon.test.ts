import { describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { buildTypedLexicon } from "@/features/user/wsi-questions/server/wsi-typed-lexicon";

type Row = Record<string, unknown>;

/** A stand-in for the PostgREST builder: filters are recorded, range pages the rows. */
function fakeKb(tables: Record<string, Row[]>) {
  const calls: { table: string; filters: [string, string, unknown][] }[] = [];
  const client = {
    from(table: string) {
      const filters: [string, string, unknown][] = [];
      calls.push({ table, filters });
      const builder = {
        select: () => builder,
        order: () => builder,
        eq: (col: string, v: unknown) => (filters.push(["eq", col, v]), builder),
        in: (col: string, v: unknown) => (filters.push(["in", col, v]), builder),
        range: async (a: number, b: number) => {
          const rows = tables[table].filter((r) =>
            filters.every(([op, col, v]) =>
              op === "eq" ? r[col] === v : (v as unknown[]).includes(r[col])
            )
          );
          return { data: rows.slice(a, b + 1), error: null };
        },
      };
      return builder;
    },
  };
  return { client: client as unknown as SupabaseClient, calls };
}

describe("buildTypedLexicon", () => {
  it("keeps active entities, typeable names and is_a parents", async () => {
    const { client } = fakeKb({
      concepts: [
        { id: "c1", slug: "lymphoma", name: "Lymphoma", status: "active", kind: "category" },
        { id: "c2", slug: "fl", name: "Follicular lymphoma", status: "active", kind: "diagnosis" },
        { id: "c3", slug: "old", name: "Old", status: "retired", kind: "diagnosis" },
        { id: "m1", slug: "cd10", name: "CD10", status: "active", kind: "marker" },
      ],
      names: [
        { concept_id: "c2", name: "FL", name_type: "abbreviation" },
        { concept_id: "c2", name: "Follicular lymphoma", name_type: "common" },
        { concept_id: "c2", name: "Nodular lymphoma", name_type: "not_recommended" },
        { concept_id: "m1", name: "MME", name_type: "acceptable" },
      ],
      relationships: [
        { from_id: "c2", to_id: "c1", type: "is_a" },
        { from_id: "c2", to_id: "c3", type: "is_a" },
        { from_id: "c1", to_id: "c2", type: "part_of" },
      ],
    });
    const lexicon = await buildTypedLexicon(client, "v1");
    expect(lexicon.version).toBe("v1");
    expect(lexicon.concepts).toEqual([
      { id: "c1", name: "Lymphoma", slug: "lymphoma", names: [], parents: [] },
      { id: "c2", name: "Follicular lymphoma", slug: "fl", names: ["FL"], parents: ["c1"] },
    ]);
  });

  it("reads every page of a large table", async () => {
    const concepts = Array.from({ length: 2500 }, (_, i) => ({
      id: `c${i}`,
      slug: `s${i}`,
      name: `N${i}`,
      status: "active",
      kind: "diagnosis",
    }));
    const { client } = fakeKb({ concepts, names: [], relationships: [] });
    expect((await buildTypedLexicon(client, "v")).concepts).toHaveLength(2500);
  });
});
