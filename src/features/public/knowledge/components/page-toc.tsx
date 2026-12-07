"use client";

import { useEffect, useRef, useState } from "react";

export interface PageTocItem {
  id: string;
  label: string;
  count?: number;
}

/** A section counts as current once its heading is within this many px of the viewport top. */
const SPY_OFFSET = 140;

/**
 * The page contents with scroll-spy: the section nearest the top of the
 * viewport is highlighted. One component, two renderings:
 *
 * - `lg` and up: a vertical list, sticky under the fixed navbar.
 * - Below `lg`: a sticky, full-bleed bar of chips under the navbar that scrolls
 *   sideways and keeps the active chip in view.
 *
 * Render it directly in the page container, not inside a sticky wrapper or a
 * single-column grid cell: a sticky element only sticks within its parent, so
 * the bar's parent must be as tall as the page content.
 */
export function PageToc({ items }: { items: PageTocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const barRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef(new Map<string, HTMLAnchorElement>());
  const ids = items.map((i) => i.id).join("|");

  useEffect(() => {
    const els = ids
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top < SPY_OFFSET) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  // Keep the active chip in view in the mobile bar. Only while the bar is on
  // screen: scrollIntoView would otherwise scroll the page down to a bar that
  // is still below the fold (or do nothing useful when it is hidden at lg+).
  useEffect(() => {
    const bar = barRef.current;
    const chip = active ? chipRefs.current.get(active) : undefined;
    if (!bar || !chip || bar.offsetParent === null) return;
    const rect = bar.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) return;
    chip.scrollIntoView({ inline: "center", block: "nearest" });
  }, [active]);

  if (items.length === 0) return null;

  return (
    <>
      <nav
        aria-label="Contents"
        className="sticky top-20 hidden max-h-[calc(100vh-6rem)] flex-col self-start overflow-y-auto font-sans lg:flex"
      >
        <div className="mb-3 text-sm font-semibold">Contents</div>
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            aria-current={active === i.id ? "location" : undefined}
            className={
              "flex items-center justify-between gap-2 border-l-2 py-1.5 pl-3 text-sm transition-colors " +
              (active === i.id
                ? "border-primary font-medium text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground")
            }
          >
            <span>{i.label}</span>
            {i.count !== undefined && <span className="text-xs tabular-nums opacity-60">{i.count}</span>}
          </a>
        ))}
        <a href="#top" className="mt-4 pl-3 text-xs text-muted-foreground hover:text-foreground">
          ↑ Back to top
        </a>
      </nav>

      <nav
        aria-label="Contents"
        className="sticky top-14 z-30 -mx-4 border-b bg-background/95 font-sans backdrop-blur lg:hidden"
      >
        <div
          ref={barRef}
          className="flex gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((i) => (
            <a
              key={i.id}
              ref={(el) => {
                if (el) chipRefs.current.set(i.id, el);
                else chipRefs.current.delete(i.id);
              }}
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={
                "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm whitespace-nowrap transition-colors " +
                (active === i.id
                  ? "border-primary bg-primary/10 font-medium text-primary"
                  : "border-border text-muted-foreground hover:text-foreground")
              }
            >
              {i.label}
              {i.count !== undefined && <span className="text-xs tabular-nums opacity-60">{i.count}</span>}
            </a>
          ))}
          <a
            href="#top"
            className="inline-flex h-10 shrink-0 items-center rounded-full border border-border px-4 text-sm whitespace-nowrap text-muted-foreground hover:text-foreground"
          >
            ↑ Top
          </a>
        </div>
      </nav>
    </>
  );
}
