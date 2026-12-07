import { describe, expect, it } from "vitest";

import { generateMetadata, sharePreview } from "./seo";

describe("generateMetadata", () => {
  // the root layout's "%s | Pathology Bites" template would add the brand a second time
  it("names the brand once, bypassing the layout's title template", () => {
    expect(generateMetadata({ title: "About" }).title).toEqual({
      absolute: "About | Pathology Bites",
    });
  });
});

describe("sharePreview", () => {
  it("previews the page itself, not the home page", () => {
    const m = sharePreview({ title: "Example pathology", description: "d", path: "/e/example" });
    expect(m.openGraph).toMatchObject({
      title: "Example pathology | Pathology Bites",
      url: expect.stringMatching(/\/e\/example$/),
      description: "d",
    });
    expect(m.twitter).toMatchObject({ title: "Example pathology | Pathology Bites" });
  });
});
