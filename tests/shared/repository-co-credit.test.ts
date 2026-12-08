import { describe, expect, it } from "vitest";

import { getRepositoryCoCredit } from "@/shared/utils/domain/repository";

describe("getRepositoryCoCredit", () => {
  it("credits Ace My Path on PathPresenter slides", () => {
    expect(getRepositoryCoCredit("PathPresenter", "pathpresenter_12")).toBe("Ace My Path");
  });

  it("credits the Hematopathology eTutorial author", () => {
    expect(getRepositoryCoCredit("Hematopathology eTutorial", "hemepath_3")).toBe(
      "Jerald Gong, MD"
    );
  });

  it("credits the LearnHaem authors", () => {
    expect(getRepositoryCoCredit("LearnHaem", "learnhaem_7")).toBe(
      "Drs Jen Wei Ying, Chee Yen Lin and Cheong May Anne"
    );
  });

  it("falls back to the corpus id prefix when the repository is missing", () => {
    expect(getRepositoryCoCredit(undefined, "learnhaem_7")).toBe(
      "Drs Jen Wei Ying, Chee Yen Lin and Cheong May Anne"
    );
    expect(getRepositoryCoCredit("", "hemepath_3")).toBe("Jerald Gong, MD");
  });

  it("adds no co-credit for multi-author repositories", () => {
    expect(getRepositoryCoCredit("Leeds University", "leeds_1")).toBeNull();
    expect(getRepositoryCoCredit("WHO Blue Books Online", "who_1_2_3")).toBeNull();
    expect(getRepositoryCoCredit(null, null)).toBeNull();
  });
});
