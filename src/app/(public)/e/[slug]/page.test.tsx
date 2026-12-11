import { beforeEach, describe, expect, it, vi } from "vitest";

const { entityPage, entityReview } = vi.hoisted(() => ({
  entityPage: vi.fn(),
  entityReview: vi.fn(),
}));
vi.mock("@/features/public/knowledge/lib/queries", () => ({ entityPage, entityReview }));
vi.mock("@/features/public/knowledge/lib/enabled", () => ({ KNOWLEDGE_PAGES_ENABLED: true }));
// next/font is a build-time transform that Vitest does not run
vi.mock("next/font/google", () => {
  const font = () => ({ className: "", variable: "" });
  return { Source_Serif_4: font, Inter: font };
});

import { generateMetadata } from "./page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
// a made-up diagnosis; the real ones come from kb_pages_entity()
const entity = (parts: { facts?: unknown[]; excerpts?: unknown[]; definition?: string }) => ({
  concept: {
    id: "00000000-0000-0000-0000-000000000002",
    slug: "example-tumour",
    name: "Example tumour",
    kind: "diagnosis",
    definition: parts.definition ?? null,
  },
  via_former_slug: false,
  definition_source: null,
  names: [],
  parents: [],
  children: [],
  excerpts: parts.excerpts ?? [],
  facts: parts.facts ?? [],
});
const excerpt = {
  topic: "localization",
  label: "Localization",
  chapter_id: "00000000-0000-0000-0000-000000000004",
  book: "Example Tumours (5th ed.)",
  edition: 5,
  year: 2020,
  url: null,
  heading: null,
  excerpt: "Example tumours arise in the example organ of adults.",
};

const review = {
  source: { id: "s1", title: "Example tumour", authors: [], year: 2026 },
  reviewed: "2026-12-01",
  blocks: [{}],
  sources: {},
};

// Only reviewed diagnoses are offered to search engines (lib/indexing.ts); the rest answer noindex.
describe("/e/[slug]", () => {
  beforeEach(() => {
    entityPage.mockReset();
    entityReview.mockReset();
    entityReview.mockResolvedValue(null);
  });

  it("keeps a diagnosis with nothing to show out of search results", async () => {
    entityPage.mockResolvedValue(entity({ definition: "A made-up tumour of the example organ." }));
    expect((await generateMetadata(params("example-tumour"))).robots).toEqual({
      index: false,
      follow: true,
    });
  });

  it("keeps an unreviewed diagnosis with findings and WHO text out of search results", async () => {
    entityPage.mockResolvedValue(entity({ facts: [{ kind: "test_result" }], excerpts: [excerpt] }));
    expect((await generateMetadata(params("example-tumour"))).robots).toEqual({
      index: false,
      follow: true,
    });
  });

  it("leaves a reviewed diagnosis to the site's default robots", async () => {
    entityPage.mockResolvedValue(entity({ excerpts: [excerpt] }));
    entityReview.mockResolvedValue(review);
    expect(await generateMetadata(params("example-tumour"))).not.toHaveProperty("robots");
  });
});
