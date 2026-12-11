/** Dr. Albright starts minimized on phones; a visitor's own choice wins over that. */
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";

import { useAlbrightPlace } from "@/features/user/ask-albright/components/use-albright-place";

function screenIs(phone: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: phone && query === "(max-width: 767px)",
  }));
}

const place = () => renderHook(() => useAlbrightPlace(createRef(), createRef()));

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe("where Dr. Albright starts", () => {
  it("is minimized on a phone", () => {
    screenIs(true);
    expect(place().result.current.tucked).toBe(true);
  });

  it("is out on a larger screen", () => {
    screenIs(false);
    expect(place().result.current.tucked).toBe(false);
  });

  it("stays out on a phone once the visitor has opened him", () => {
    screenIs(true);
    const first = place();
    act(() => first.result.current.setTucked(false));
    first.unmount();
    expect(place().result.current.tucked).toBe(false);
  });
});
