/**
 * Public navbar search — slides and knowledge pages, beside the "Pathology Bites" name.
 *
 * It reuses the dashboard header's in-browser search, so it costs no server work per keystroke.
 * These tests pin that neither the ~2 MB slide corpus nor the knowledge index is fetched until
 * someone focuses the bar, that knowledge pages are listed with links to their routes, that phones
 * get a search icon that opens a full-width row, and where Enter goes.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import type { KnowledgeIndex } from "@/features/public/knowledge/lib/search";
import {
  KNOWLEDGE_INDEX_FALLBACK_URL,
  KNOWLEDGE_INDEX_MANIFEST_URL,
  resetKnowledgeIndexCache,
} from "@/features/public/knowledge/lib/use-knowledge-index";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

const armedCalls: boolean[] = [];
const NO_SLIDES: never[] = [];
vi.mock("@/shared/hooks/use-client-virtual-slides", () => ({
  useAllVirtualSlides: (enabled: boolean) => {
    armedCalls.push(enabled);
    return enabled ? NO_SLIDES : null;
  },
}));
vi.mock("@/shared/components/common/slide-viewer-modal", () => ({
  SlideViewerModal: () => null,
}));

import { Navbar } from "@/shared/components/layout/navbar";

const INDEX: KnowledgeIndex = {
  entities: [["follicular-lymphoma", "Follicular lymphoma", ["FL"]]],
  markers: [["protein-cd20", "CD20"]],
  genes: ["BCL2"],
};

const LABEL = { selector: "input" } as const;
const fetched: string[] = [];

describe("Navbar search", () => {
  beforeEach(() => {
    push.mockReset();
    armedCalls.length = 0;
    fetched.length = 0;
    resetKnowledgeIndexCache();
    globalThis.fetch = (async (url: string) => {
      fetched.push(String(url));
      return new Response(JSON.stringify(INDEX), { status: 200 });
    }) as typeof fetch;
  });
  afterEach(() => resetKnowledgeIndexCache());

  it("shows the search bar next to the name without loading anything", async () => {
    render(<Navbar />);
    expect(screen.getByText("Pathology Bites")).toBeTruthy();
    expect(await screen.findAllByLabelText("Search Pathology Bites", LABEL)).toHaveLength(1);
    expect(armedCalls.length).toBeGreaterThan(0);
    expect(armedCalls.every((armed) => armed === false)).toBe(true);
    expect(fetched).toEqual([]);
  });

  it("loads the knowledge index on focus and lists matching pages", async () => {
    render(<Navbar />);
    const input = await screen.findByLabelText("Search Pathology Bites", LABEL);
    fireEvent.focus(input);
    expect(armedCalls.at(-1)).toBe(true);
    fireEvent.change(input, { target: { value: "follicular" } });

    const link = await screen.findByRole("link", { name: /Follicular lymphoma/ });
    expect(link.getAttribute("href")).toBe("/e/follicular-lymphoma");
    expect(screen.getByText("Knowledge base")).toBeTruthy();
    expect(fetched).toEqual([KNOWLEDGE_INDEX_MANIFEST_URL, KNOWLEDGE_INDEX_FALLBACK_URL]);
  });

  it("opens an exact knowledge match on Enter, otherwise the full slide search", async () => {
    render(<Navbar />);
    const input = await screen.findByLabelText("Search Pathology Bites", LABEL);
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "cd20" } });
    await screen.findByRole("link", { name: /CD20/ });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(push).toHaveBeenLastCalledWith("/m/protein-cd20");

    fireEvent.change(input, { target: { value: "follicular lymphoma grade" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(push).toHaveBeenLastCalledWith(
      "/tools/virtual-slides?search=follicular%20lymphoma%20grade"
    );
  });

  it("opens and closes a full-width search row from the phone search icon", async () => {
    render(<Navbar />);
    await screen.findByLabelText("Search Pathology Bites", LABEL);
    const toggle = screen.getByRole("button", { name: "Search" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(toggle);
    const inputs = await screen.findAllByLabelText("Search Pathology Bites", LABEL);
    expect(inputs).toHaveLength(2);
    expect(document.activeElement).toBe(inputs[1]);

    fireEvent.click(screen.getByRole("button", { name: "Close search" }));
    expect(screen.getAllByLabelText("Search Pathology Bites", LABEL)).toHaveLength(1);
  });
});
