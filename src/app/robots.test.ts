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

  it("still blocks AI training crawlers from the whole site", () => {
    expect(groupFor("GPTBot")?.disallow).toBe("/");
    expect(groupFor("Meta-ExternalAgent")?.disallow).toBe("/");
  });

  it("keeps private areas out for everyone", () => {
    expect(groupFor("*")?.disallow).toEqual(expect.arrayContaining(["/admin/", "/dashboard/"]));
  });
});
