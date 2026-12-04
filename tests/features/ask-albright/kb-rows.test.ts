import { describe, it, expect } from "vitest";
import {
  type FactRow,
  chunks,
  factCall,
  factPct,
  markerKind,
  organOfBook,
} from "@/features/user/ask-albright/lib/kb-rows";

const fact = (over: Partial<FactRow>): FactRow => ({
  subject_id: "s",
  kind: "test_result",
  object_id: "o",
  result: "positive",
  conflicting: false,
  n_sources: 1,
  pooled_pct: null,
  pooled_total: null,
  pct_low_seen: null,
  pct_high_seen: null,
  ...over,
});

describe("factCall", () => {
  it("keeps stain results, flags disagreement and maps alterations", () => {
    expect(factCall(fact({}))).toBe("positive");
    expect(factCall(fact({ conflicting: true }))).toBe("mixed");
    expect(factCall(fact({ result: "loss" }))).toBe("loss");
    expect(factCall(fact({ result: "value" }))).toBeNull();
    expect(factCall(fact({ kind: "carries", result: "present" }))).toBe("positive");
    expect(factCall(fact({ kind: "carries", result: "absent" }))).toBe("negative");
    expect(factCall(fact({ kind: "has_feature", result: "present" }))).toBeNull();
  });
});

describe("factPct", () => {
  it("uses pooled counts only from 10 cases, as % of the call shown", () => {
    expect(factPct(fact({ pooled_pct: "80.0", pooled_total: "25" }))).toBe(80);
    expect(factPct(fact({ result: "loss", pooled_pct: 10, pooled_total: 30 }))).toBe(90);
    expect(factPct(fact({ pooled_pct: 100, pooled_total: 3 }))).toBeNull();
  });
  it("falls back to a single stated %, never a range, never on negatives", () => {
    expect(factPct(fact({ pct_low_seen: 40, pct_high_seen: 40 }))).toBe(40);
    expect(factPct(fact({ pct_low_seen: 80, pct_high_seen: 95 }))).toBeNull();
    expect(factPct(fact({ result: "negative", pct_low_seen: 90, pct_high_seen: 90 }))).toBeNull();
  });
});

describe("markerKind / organOfBook / chunks", () => {
  it("maps concept kinds to the profile's marker kinds", () => {
    expect(markerKind("antibody")).toBe("protein");
    expect(markerKind("probe")).toBe("protein");
    expect(markerKind("stain")).toBe("dye");
    expect(markerKind("alteration", "fusion")).toBe("fusion");
    expect(markerKind("alteration", null)).toBe("alteration");
  });
  it("reads a WHO book title as its organ system", () => {
    expect(organOfBook("Head and Neck Tumours (5th ed.)")).toBe("Head and Neck");
    expect(
      organOfBook("Digestive System Tumours (5th ed. Volume outdated, new edition available)")
    ).toBe("Digestive System");
    expect(organOfBook("Genetic Tumour Syndromes (5th ed.)")).toBe("Genetic Tumour Syndromes");
    expect(organOfBook("Paediatric Tumours (5th ed.)")).toBe("Paediatric");
    expect(organOfBook("WHO Reporting System for Lung Cytopathology")).toBeNull();
  });
  it("splits ids into chunks", () => {
    expect(chunks([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
});
