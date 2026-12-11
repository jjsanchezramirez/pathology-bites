"use client";

import { useEffect } from "react";

/**
 * The topic of the page the visitor is on (e.g. a diagnosis), so Ask Dr. Albright
 * opens with it already typed. Kept apart from the launcher so a page can set it
 * without importing the launcher's bundle; one module, so both see the same value.
 */
let topic: string | null = null;

export function getAskAlbrightTopic(): string | null {
  return topic;
}

/** Set the page's topic while it is mounted. */
export function useAskAlbrightTopic(name: string | null | undefined) {
  useEffect(() => {
    if (!name) return;
    topic = name;
    return () => {
      if (topic === name) topic = null;
    };
  }, [name]);
}
