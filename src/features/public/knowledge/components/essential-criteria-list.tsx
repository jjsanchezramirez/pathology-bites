"use client";

import { useState } from "react";

/** Essential items shown on narrow screens before "Show all"; lg and up always shows every item. */
const MOBILE_LIMIT = 4;

/**
 * WHO criteria as a bullet list — the essential ones, or the unlabelled ones printed under the
 * neutral "WHO diagnostic criteria" label. On mobile a long list opens with "Show all".
 */
export function EssentialCriteriaList({ items }: { items: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const hidden = items.length - MOBILE_LIMIT;

  return (
    <>
      <ul className="list-disc space-y-1 pl-4 text-sm leading-snug text-slate-800 marker:text-slate-400">
        {items.map((item, i) => (
          <li key={i} className={!expanded && i >= MOBILE_LIMIT ? "hidden lg:list-item" : undefined}>
            {item}
          </li>
        ))}
      </ul>
      {hidden > 0 && !expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-expanded={expanded}
          className="h-10 self-start text-sm font-medium text-primary hover:underline lg:hidden"
        >
          Show all ({items.length})
        </button>
      )}
    </>
  );
}
