/**
 * Guard: ignore rules must never swallow app source.
 *
 * In Dec 2026 the WSI question page broke in production because
 * src/app/api/user/wsi-questions/coverage/route.ts was matched twice — by
 * `coverage/` in .gitignore (so it was never committed) and by `coverage` in
 * .vercelignore (so Vercel stripped it from the build even once committed).
 * Both rules were meant for the test-coverage output folder at the repo root.
 * Nothing failed: the page just 404'd its own API.
 *
 * These checks use git's own matcher, which is the gitignore syntax Vercel
 * follows for .vercelignore.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");
const SOURCE_DIRS = ["src", "public"];

/**
 * Gitignored on purpose: dev-only pages and routes, local copies of the IHC
 * datasets (the app reads them from R2), and Finder litter.
 */
const INTENTIONALLY_UNTRACKED = [
  /^src\/app\/debug\//,
  /^src\/app\/api\/debug\//,
  /^public\/data\//,
  /(^|\/)\.DS_Store$/,
];

function git(args: string[]): string[] {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean);
}

const inGitCheckout = existsSync(path.join(ROOT, ".git"));

describe.skipIf(!inGitCheckout)("deploy ignore rules", () => {
  it(".gitignore hides no source file outside the dev-only folders", () => {
    const hidden = git([
      "ls-files",
      "--others",
      "--ignored",
      "--exclude-standard",
      "--",
      ...SOURCE_DIRS,
    ]).filter((f) => !INTENTIONALLY_UNTRACKED.some((re) => re.test(f)));

    // A file here exists on disk but will never reach the repo or a deploy.
    // Anchor the rule that matches it (`git check-ignore -v <file>`) to the
    // folder it was meant for, e.g. `/coverage/`.
    expect(hidden).toEqual([]);
  });

  it(".vercelignore strips no committed source file from the build", () => {
    const stripped = git([
      "ls-files",
      "--cached",
      "--ignored",
      "--exclude-from=.vercelignore",
      "--",
      ...SOURCE_DIRS,
    ]);

    // A file here is in git but Vercel removes it before building, so the
    // deploy silently lacks it. Anchor the matching rule with a leading `/`.
    expect(stripped).toEqual([]);
  });
});
