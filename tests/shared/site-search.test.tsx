/**
 * Site search: the one search behind every site search bar (header, public navbar, home page
 * hero, the slide search page, the image gallery), knowledge pages plus virtual slides.
 *
 * Pins the pure rules (one slide per diagnosis, where Enter goes), that useSiteSearch downloads
 * nothing until a bar arms it and never loads what a bar left out, and that the home page hero
 * and the inline suggestion row list both kinds of result.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, renderHook, screen, waitFor } from "@testing-library/react";

import type { KnowledgeHit, KnowledgeIndex } from "@/features/public/knowledge/lib/search";
import { resetKnowledgeIndexCache } from "@/features/public/knowledge/lib/use-knowledge-index";
import type { VirtualSlide } from "@/shared/types/virtual-slides";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

function slide(id: string, diagnosis: string, repository = "Leeds University"): VirtualSlide {
  return { id, diagnosis, repository } as unknown as VirtualSlide;
}

const SLIDES: VirtualSlide[] = [
  slide("leeds_1", "Follicular lymphoma"),
  slide("mgh_1", "Follicular lymphoma", "MGH"),
  slide("leeds_2", "Follicular lymphoma, grade 3A"),
  slide("leeds_3", ""),
];

const slideArms: boolean[] = [];
vi.mock("@/shared/hooks/use-client-virtual-slides", () => ({
  useAllVirtualSlides: (enabled: boolean) => {
    slideArms.push(enabled);
    return enabled ? SLIDES : null;
  },
  loadAllVirtualSlides: async () => SLIDES,
}));
vi.mock("@/shared/utils/domain/virtual-slide-search", () => ({
  rankSlidesWithExpansion: async (all: VirtualSlide[], q: string) => ({
    slides: all.filter((s) => (s.diagnosis || "").toLowerCase().includes(q.toLowerCase())),
    expandedTerms: [],
  }),
}));
vi.mock("@/shared/hooks/use-virtual-slide-count", () => ({
  useVirtualSlideCount: () => null,
  formatSlideCountApprox: () => "",
  SLIDE_COUNT_FALLBACK: "60,000+",
}));
vi.mock("@/shared/components/common/slide-viewer-modal", () => ({
  SlideViewerModal: ({ slide }: { slide: VirtualSlide | null }) =>
    slide ? <div data-testid="viewer">{slide.diagnosis}</div> : null,
}));

import {
  distinctSlidesByDiagnosis,
  exactKnowledgeHit,
  siteSearchTarget,
  slideDiagnosisLabel,
  slideSearchHref,
} from "@/shared/utils/domain/site-search";
import { useSiteSearch } from "@/shared/hooks/use-site-search";
import { SiteSearchSuggestions } from "@/shared/components/common/site-search-results";
import { VirtualSlideSearchTeaser } from "@/shared/components/common/virtual-slide-search-teaser";

const INDEX: KnowledgeIndex = {
  entities: [["follicular-lymphoma", "Follicular lymphoma", ["FL"]]],
  markers: [["protein-cd20", "CD20"]],
  genes: ["BCL2"],
};

const HITS: KnowledgeHit[] = [
  { kind: "entity", name: "Follicular lymphoma", href: "/e/follicular-lymphoma" },
  { kind: "marker", name: "CD20", href: "/m/protein-cd20" },
];

const fetched: string[] = [];

beforeEach(() => {
  push.mockReset();
  slideArms.length = 0;
  fetched.length = 0;
  resetKnowledgeIndexCache();
  globalThis.fetch = (async (url: string) => {
    fetched.push(String(url));
    return new Response(JSON.stringify(INDEX), { status: 200 });
  }) as typeof fetch;
});
afterEach(() => resetKnowledgeIndexCache());

describe("site search rules", () => {
  it("keeps one slide per diagnosis, skips slides with none, and stops at the limit", () => {
    expect(distinctSlidesByDiagnosis(SLIDES, 5).map((s) => s.id)).toEqual(["leeds_1", "leeds_2"]);
    expect(distinctSlidesByDiagnosis(SLIDES, 1).map((s) => s.id)).toEqual(["leeds_1"]);
    expect(distinctSlidesByDiagnosis(SLIDES, 0)).toEqual([]);
  });

  it("sends Enter to a knowledge page named exactly what was typed, else the slide search", () => {
    expect(exactKnowledgeHit(HITS, "  cd20 ")?.href).toBe("/m/protein-cd20");
    expect(siteSearchTarget(HITS, "Follicular Lymphoma")).toBe("/e/follicular-lymphoma");
    expect(siteSearchTarget(HITS, "follicular")).toBe("/tools/virtual-slides?search=follicular");
    expect(siteSearchTarget(HITS, "   ")).toBeNull();
    expect(slideSearchHref("")).toBe("/tools/virtual-slides");
    expect(slideSearchHref(" a b ")).toBe("/tools/virtual-slides?search=a%20b");
  });

  it("shows a diagnosis as plain text", () => {
    expect(slideDiagnosisLabel(slide("x", "<i>BCL2</i>-positive"))).toBe("BCL2-positive");
    expect(slideDiagnosisLabel(slide("x", ""))).toBe("(no diagnosis)");
  });
});

describe("useSiteSearch", () => {
  it("loads nothing until enabled, then lists knowledge pages and slides", async () => {
    const { result, rerender } = renderHook(({ q, enabled }) => useSiteSearch(q, { enabled }), {
      initialProps: { q: "follicular", enabled: false },
    });
    expect(fetched).toEqual([]);
    expect(slideArms.every((armed) => armed === false)).toBe(true);
    expect(result.current.knowledgeHits).toEqual([]);

    rerender({ q: "follicular", enabled: true });
    await waitFor(() => expect(result.current.knowledgeHits).toHaveLength(1));
    expect(result.current.knowledgeHits[0].href).toBe("/e/follicular-lymphoma");
    await waitFor(() =>
      expect(result.current.slides.map((s) => s.id)).toEqual(["leeds_1", "leeds_2"])
    );
    expect(result.current.searching).toBe(false);
    expect(fetched).toEqual(["/api/public/knowledge-index"]);
  });

  it("never loads the slide corpus when a bar leaves slides out", async () => {
    const { result } = renderHook(() => useSiteSearch("cd20", { enabled: true, maxSlides: 0 }));
    await waitFor(() => expect(result.current.knowledgeHits[0]?.href).toBe("/m/protein-cd20"));
    expect(slideArms.every((armed) => armed === false)).toBe(true);
    expect(result.current.slides).toEqual([]);
  });

  it("never fetches the knowledge index when a bar leaves knowledge pages out", async () => {
    const { result } = renderHook(() =>
      useSiteSearch("follicular", { enabled: true, maxKnowledge: 0 })
    );
    await waitFor(() => expect(result.current.slides).toHaveLength(2));
    expect(fetched).toEqual([]);
    expect(result.current.knowledgeHits).toEqual([]);
  });
});

describe("SiteSearchSuggestions", () => {
  it("lists knowledge pages as links and opens a slide in the viewer", () => {
    render(
      <SiteSearchSuggestions
        query="follicular"
        results={{ knowledgeHits: HITS, slides: [SLIDES[0]], searching: false, loading: false }}
      />
    );
    expect(screen.getByRole("link", { name: /Follicular lymphoma/ }).getAttribute("href")).toBe(
      "/e/follicular-lymphoma"
    );
    expect(screen.getByRole("link", { name: "See all" }).getAttribute("href")).toBe(
      "/tools/virtual-slides?search=follicular"
    );
    fireEvent.click(screen.getByRole("button", { name: /Follicular lymphoma/ }));
    expect(screen.getByTestId("viewer").textContent).toBe("Follicular lymphoma");
  });

  it("renders nothing without results", () => {
    const { container } = render(
      <SiteSearchSuggestions
        query="zzz"
        results={{ knowledgeHits: [], slides: [], searching: false, loading: false }}
      />
    );
    expect(container.textContent).toBe("");
  });
});

describe("Home page hero search", () => {
  it("suggests knowledge pages and slides, and opens an exact knowledge match on submit", async () => {
    render(<VirtualSlideSearchTeaser />);
    const input = screen.getByLabelText("Search Pathology Bites", { selector: "input" });
    expect(fetched).toEqual([]);

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "follicular" } });
    const link = await screen.findByRole("link", { name: /Follicular lymphoma/ });
    expect(link.getAttribute("href")).toBe("/e/follicular-lymphoma");
    expect(await screen.findByText("Virtual slides")).toBeTruthy();

    fireEvent.submit(input.closest("form")!);
    expect(push).toHaveBeenLastCalledWith("/tools/virtual-slides?search=follicular");

    fireEvent.change(input, { target: { value: "follicular lymphoma" } });
    await act(async () => {});
    fireEvent.submit(input.closest("form")!);
    expect(push).toHaveBeenLastCalledWith("/e/follicular-lymphoma");
  });
});
