/**
 * Public navbar search — the virtual-slide search beside the "Pathology Bites" name.
 *
 * It reuses the dashboard header's in-browser search, so it costs no server work per
 * keystroke. These tests pin that the ~2 MB slide corpus is not fetched until someone
 * focuses the bar, that phones get a search icon that opens a full-width row, and that
 * Enter goes to the full Virtual Slide Search page.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

const armedCalls: boolean[] = [];
vi.mock("@/shared/hooks/use-client-virtual-slides", () => ({
  useAllVirtualSlides: (enabled: boolean) => {
    armedCalls.push(enabled);
    return null;
  },
}));
vi.mock("@/shared/components/common/slide-viewer-modal", () => ({
  SlideViewerModal: () => null,
}));

import { Navbar } from "@/shared/components/layout/navbar";

describe("Navbar search", () => {
  beforeEach(() => {
    push.mockReset();
    armedCalls.length = 0;
  });

  it("shows the search bar next to the name without loading the slide corpus", async () => {
    render(<Navbar />);
    expect(screen.getByText("Pathology Bites")).toBeTruthy();
    expect(
      await screen.findAllByLabelText("Search virtual slides", { selector: "input" })
    ).toHaveLength(1);
    expect(armedCalls.length).toBeGreaterThan(0);
    expect(armedCalls.every((armed) => armed === false)).toBe(true);
  });

  it("loads the corpus on focus and sends Enter to the full search page", async () => {
    render(<Navbar />);
    const input = await screen.findByLabelText("Search virtual slides", { selector: "input" });
    fireEvent.focus(input);
    expect(armedCalls.at(-1)).toBe(true);
    fireEvent.change(input, { target: { value: "follicular lymphoma" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(push).toHaveBeenCalledWith("/tools/virtual-slides?search=follicular%20lymphoma");
  });

  it("opens and closes a full-width search row from the phone search icon", async () => {
    render(<Navbar />);
    await screen.findByLabelText("Search virtual slides", { selector: "input" });
    const toggle = screen.getByRole("button", { name: "Search virtual slides" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(toggle);
    const inputs = await screen.findAllByLabelText("Search virtual slides", { selector: "input" });
    expect(inputs).toHaveLength(2);
    expect(document.activeElement).toBe(inputs[1]);

    fireEvent.click(screen.getByRole("button", { name: "Close search" }));
    expect(screen.getAllByLabelText("Search virtual slides", { selector: "input" })).toHaveLength(
      1
    );
  });
});
