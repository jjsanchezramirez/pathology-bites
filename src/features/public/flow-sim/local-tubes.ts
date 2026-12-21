import type { EventData } from "./types";

/**
 * Tubes read from files on the visitor's computer (the public viewer). They live in this page only:
 * nothing is sent or stored, and they are gone when the page closes.
 */
const tubes = new Map<string, EventData>();
const PREFIX = "local:";

/** Holds a tube's events and returns the address the viewer loads it by. */
export function holdLocal(id: string, d: EventData): string {
  tubes.set(id, d);
  return PREFIX + id;
}

export const isLocal = (dataUrl: string) => dataUrl.startsWith(PREFIX);

export function localEvents(dataUrl: string): EventData {
  const d = tubes.get(dataUrl.slice(PREFIX.length));
  if (!d) throw new Error("This tube is no longer open");
  return d;
}

/** Lets go of every tube held, when another case is opened. */
export const releaseLocal = () => tubes.clear();
