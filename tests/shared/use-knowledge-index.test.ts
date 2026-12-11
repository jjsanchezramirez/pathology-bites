/**
 * The knowledge search index is a published R2 file, found through its manifest, so no visitor
 * waits on the knowledge base (dev/scripts/knowledge/build-search-index.mts publishes it).
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";

import type { KnowledgeIndex } from "@/features/public/knowledge/lib/search";
import {
  KNOWLEDGE_INDEX_FALLBACK_URL,
  KNOWLEDGE_INDEX_MANIFEST_URL,
  resetKnowledgeIndexCache,
  useKnowledgeIndex,
} from "@/features/public/knowledge/lib/use-knowledge-index";

const INDEX: KnowledgeIndex = { entities: [], markers: [["protein-cd20", "CD20"]], genes: [] };
const VERSIONED =
  "https://data.pathologybites.com/data/knowledge-index/knowledge-index-abc.json.br";
const fetched: string[] = [];

function serve(respond: (url: string) => Response) {
  globalThis.fetch = (async (url: string) => {
    fetched.push(String(url));
    return respond(String(url));
  }) as typeof fetch;
}

const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });

beforeEach(() => {
  fetched.length = 0;
  resetKnowledgeIndexCache();
});
afterEach(() => resetKnowledgeIndexCache());

describe("useKnowledgeIndex", () => {
  it("loads the file the manifest points at", async () => {
    serve((url) =>
      url === KNOWLEDGE_INDEX_MANIFEST_URL ? json({ index: { url: VERSIONED } }) : json(INDEX)
    );
    const { result } = renderHook(() => useKnowledgeIndex(true));
    await waitFor(() => expect(result.current).toEqual(INDEX));
    expect(fetched).toEqual([KNOWLEDGE_INDEX_MANIFEST_URL, VERSIONED]);
  });

  it("falls back to the fixed key when the manifest can't be read", async () => {
    serve((url) =>
      url === KNOWLEDGE_INDEX_MANIFEST_URL ? new Response("", { status: 404 }) : json(INDEX)
    );
    const { result } = renderHook(() => useKnowledgeIndex(true));
    await waitFor(() => expect(result.current).toEqual(INDEX));
    expect(fetched).toEqual([KNOWLEDGE_INDEX_MANIFEST_URL, KNOWLEDGE_INDEX_FALLBACK_URL]);
  });

  it("downloads nothing until enabled", () => {
    serve(() => json(INDEX));
    const { result } = renderHook(() => useKnowledgeIndex(false));
    expect(result.current).toBeNull();
    expect(fetched).toEqual([]);
  });
});
