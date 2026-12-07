import { describe, expect, it } from "vitest";

import robots from "./robots";

const rules = () => {
  const r = robots().rules;
  return Array.isArray(r) ? r : [r];
};
const groupFor = (agent: string) => rules().find((g) => g.userAgent === agent);

describe("robots", () => {
  // these two ignore the "*" group, so a full block in their own group would stop Google Ads
  // from approving ads and Facebook from drawing link previews
  it.each(["AdsBot-Google", "facebookexternalhit"])(
    "lets %s crawl public pages under the same rules as everyone",
    (agent) => {
      const g = groupFor(agent);
      expect(g?.allow).toBe("/");
      expect(g?.disallow).toEqual(groupFor("*")?.disallow);
    }
  );

  // so models can learn the site exists and name it; private areas stay out
  it.each(["GPTBot", "ClaudeBot", "Google-Extended", "CCBot", "Meta-ExternalAgent"])(
    "lets training crawler %s read public pages under the same rules as everyone",
    (agent) => {
      const g = groupFor(agent);
      expect(g?.allow).toBe("/");
      expect(g?.disallow).toEqual(groupFor("*")?.disallow);
    }
  );

  it.each(["ChatGPT-User", "Claude-User", "Perplexity-User", "Bytespider", "Scrapy"])(
    "still blocks %s from the whole site",
    (agent) => {
      expect(groupFor(agent)?.disallow).toBe("/");
    }
  );

  it("names each user agent in only one group", () => {
    const agents = rules().flatMap((g) => g.userAgent);
    expect(new Set(agents).size).toBe(agents.length);
  });

  it("keeps private areas out for everyone", () => {
    expect(groupFor("*")?.disallow).toEqual(expect.arrayContaining(["/admin/", "/dashboard/"]));
  });
});
