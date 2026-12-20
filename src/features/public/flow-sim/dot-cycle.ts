/**
 * What one click on a population's dot does: hidden → shown → highlighted → hidden. A population
 * too small to see is drawn in big dots as soon as it is shown, so for it the middle step is skipped.
 */
export interface Look {
  shown: boolean;
  /** Highlighted by hand. */
  bright: boolean;
}

export function nextLook(now: Look, tiny: boolean): Look {
  if (!now.shown) return { shown: true, bright: false };
  if (!now.bright && !tiny) return { shown: true, bright: true };
  return { shown: false, bright: false };
}

/** What the dot's next click will do, for its tooltip. */
export function nextLabel(now: Look, tiny: boolean): "Show" | "Highlight" | "Hide" {
  const next = nextLook(now, tiny);
  return !next.shown ? "Hide" : next.bright ? "Highlight" : "Show";
}
