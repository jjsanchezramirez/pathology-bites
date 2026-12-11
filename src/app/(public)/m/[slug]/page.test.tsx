import { beforeEach, describe, expect, it, vi } from "vitest";

const { markerPage } = vi.hoisted(() => ({ markerPage: vi.fn() }));
vi.mock("@/features/public/knowledge/lib/queries", () => ({ markerPage }));
vi.mock("@/features/public/knowledge/lib/enabled", () => ({ KNOWLEDGE_PAGES_ENABLED: true }));
// next/font is a build-time transform that Vitest does not run
vi.mock("next/font/google", () => {
  const font = () => ({ className: "", variable: "" });
  return { Source_Serif_4: font, Inter: font };
});
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

import MarkerPage, { generateMetadata } from "./page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
// a made-up marker; the real ones come from kb_pages_marker()
const marker = (facts: unknown[]) => ({
  concept: {
    id: "00000000-0000-0000-0000-000000000003",
    slug: "protein-ex1",
    name: "EX1 protein",
    kind: "protein",
    definition: null,
  },
  via_former_slug: false,
  alteration: null,
  genes: [],
  names: [],
  facts,
});

// the same test kb_pages_sitemap() applies: a marker is listed when a diagnosis has a shown fact about it
describe("/m/[slug]", () => {
  beforeEach(() => markerPage.mockReset());

  it("answers not found for a marker with no verified finding", async () => {
    markerPage.mockResolvedValue(marker([]));
    expect(await generateMetadata(params("protein-ex1"))).toEqual({ title: "Not found" });
    await expect(MarkerPage(params("protein-ex1"))).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("leaves a marker with a verified finding to the site's default robots", async () => {
    markerPage.mockResolvedValue(marker([{ kind: "test_result" }]));
    expect(await generateMetadata(params("protein-ex1"))).not.toHaveProperty("robots");
  });
});
