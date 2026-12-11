/**
 * What Dr. Albright says while he works: one short first-person line per real
 * step of the pipeline, shown in his speech bubble until the answer starts.
 * Each is true when sent. Pure; the client uses START before the server has
 * said anything.
 */
import type { AskSource } from "./router";

const SPOKEN: Record<AskSource, string> = {
  outlines: "PathologyOutlines",
  pubmed: "PubMed",
  who: "the WHO books",
  literature: "the literature",
  cap: "the CAP protocols",
};

export const SAY = {
  start: "Let me read that…",
  looking: (source: AskSource) => `I'm checking ${SPOKEN[source]}.`,
  wider: "Not quite it. Let me look elsewhere.",
  compare: "A comparison! I'll read up on each one.",
  writing: (count: number, ownPage: boolean) =>
    ownPage
      ? "I have a page on this. Writing it up…"
      : count === 1
        ? "Found a good source. Writing it up…"
        : `Found ${count} good sources. Writing it up…`,
};
