import { describe, expect, it } from "vitest";

import { withReviewedEntitiesOnly } from "./indexing";

describe("withReviewedEntitiesOnly", () => {
  const lists = { entities: ["dlbcl", "follicular-lymphoma"], markers: ["cd20", "s100"], genes: ["MYC"] };

  it("keeps only the reviewed diagnoses and every marker and gene page", () => {
    expect(withReviewedEntitiesOnly(lists, ["dlbcl", "not-listed"])).toEqual({
      entities: ["dlbcl"],
      markers: ["cd20", "s100"],
      genes: ["MYC"],
    });
  });

  it("lists no diagnosis when none is reviewed", () => {
    expect(withReviewedEntitiesOnly(lists, []).entities).toEqual([]);
    expect(withReviewedEntitiesOnly({ markers: ["cd20"] }, ["dlbcl"]).entities).toEqual([]);
  });
});
