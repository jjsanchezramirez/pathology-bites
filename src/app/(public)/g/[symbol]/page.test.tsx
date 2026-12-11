import { beforeEach, describe, expect, it, vi } from "vitest";

const { genePage } = vi.hoisted(() => ({ genePage: vi.fn() }));
vi.mock("@/features/public/knowledge/lib/queries", () => ({ genePage }));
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

import GenePage, { generateMetadata } from "./page";

const params = (symbol: string) => ({ params: Promise.resolve({ symbol }) });
// a made-up gene; the real ones come from kb_pages_gene()
const gene = (symbol: string) => ({
  gene: { id: "00000000-0000-0000-0000-000000000001", slug: "gene-ex1", symbol },
  full_name: null,
  hgnc: null,
  cytoband: null,
  markers: [],
});

describe("/g/[symbol]", () => {
  beforeEach(() => genePage.mockReset());

  it("looks the symbol up as Next decoded it, without decoding it again", async () => {
    genePage.mockResolvedValue(null);
    await generateMetadata(params("EX%31")); // a symbol still holding a %-escape reaches the lookup as is
    expect(genePage).toHaveBeenCalledWith("EX%31");
  });

  it("answers a stray percent sign with not-found, not a URI error", async () => {
    genePage.mockResolvedValue(null);
    expect(await generateMetadata(params("EX%"))).toEqual({ title: "Not found" });
    await expect(GenePage(params("EX%"))).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("names its own address as canonical, encoded like the app's links and the sitemap", async () => {
    genePage.mockResolvedValue({ ...gene("EX#1"), markers: [marker(1)] });
    const meta = await generateMetadata(params("EX#1"));
    expect(meta.alternates?.canonical).toBe("/g/EX%231");
  });

  // the same test kb_pages_sitemap() applies: a gene is listed when a marker naming it has a shown fact
  it("answers not found for a gene whose markers have no verified finding", async () => {
    genePage.mockResolvedValue({ ...gene("EX1"), markers: [marker(0)] });
    expect(await generateMetadata(params("EX1"))).toEqual({ title: "Not found" });
    await expect(GenePage(params("EX1"))).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("answers not found for a gene that no test or alteration references", async () => {
    genePage.mockResolvedValue(gene("EX1"));
    expect(await generateMetadata(params("EX1"))).toEqual({ title: "Not found" });
  });

  it("leaves a gene with a verified finding to the site's default robots", async () => {
    genePage.mockResolvedValue({ ...gene("EX1"), markers: [marker(0), marker(2)] });
    expect(await generateMetadata(params("EX1"))).not.toHaveProperty("robots");
  });
});

/** A made-up marker naming the gene, with `n` diagnoses holding a shown fact about it. */
function marker(n: number) {
  return {
    marker: {
      id: `00000000-0000-0000-0000-00000000010${n}`,
      slug: `protein-ex1-${n}`,
      name: `EX1 protein ${n}`,
      kind: "protein",
      alteration_kind: null,
    },
    role: null,
    n_diagnoses: n,
  };
}
