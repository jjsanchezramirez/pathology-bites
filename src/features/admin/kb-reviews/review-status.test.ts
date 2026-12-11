import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/shared/services/kb-client", () => ({ createKbClient: vi.fn() }));

import { changeLine, sortReviews, type ReviewStatusRow } from "./review-status";

const row = (over: Partial<ReviewStatusRow>): ReviewStatusRow => ({
  slug: "x",
  name: "X",
  reviewed_by: ["A"],
  approved_at: "2026-12-11T06:00:00Z",
  versions: 1,
  drafts: 0,
  data_changed: false,
  changes: [],
  ...over,
});

describe("re-review list", () => {
  it("puts changed reviews first, then drafts, then the rest by name", () => {
    const out = sortReviews([
      row({ slug: "b", name: "Burkitt lymphoma" }),
      row({ slug: "a", name: "Acinic cell carcinoma", drafts: 1 }),
      row({ slug: "d", name: "DLBCL", data_changed: true }),
      row({ slug: "c", name: "Chordoma" }),
    ]);
    expect(out.map((r) => r.slug)).toEqual(["d", "a", "b", "c"]);
  });

  it("says what changed in plain words", () => {
    expect(changeLine({ name: "CD20", kind: "test_result", change: "percentage" })).toBe(
      "CD20: percentage moved 5 points or more"
    );
    expect(changeLine({ name: "", kind: "carries", change: "removed" })).toBe(
      "Unnamed row: row removed"
    );
  });
});
