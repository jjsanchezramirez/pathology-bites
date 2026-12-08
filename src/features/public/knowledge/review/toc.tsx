"use client";
// The left contents bar of a review page: group labels, indented subsections, scroll-spy highlight.
import { Fragment, useEffect, useState } from "react";

/** Contents. `group` starts a labelled block in the left bar; `sub` indents a subsection. */
export type TocItem = { id: string; label: string; group?: string; sub?: boolean };

/** The section the reader is in: the last heading that has scrolled past the top band. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");
  useEffect(() => {
    const list = key.split(",");
    let frame = 0;
    const update = () => {
      frame = 0;
      let cur = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) cur = id;
      }
      // At the very bottom, the last section counts even if its heading never reached the band.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        cur = [...list].reverse().find((id) => document.getElementById(id)) ?? cur;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key]);
  return active;
}

export function Toc({ items }: { items: TocItem[] }) {
  const active = useActiveSection(items.map(({ id }) => id));
  return (
    <nav className="ck-toc ck-small" aria-label="Contents">
      <div>
        {items.map(({ id, label, group, sub }, i) => {
          const newGroup = i > 0 && group !== items[i - 1].group;
          return (
            <Fragment key={id}>
              {newGroup && (group ? <div className="grp">{group}</div> : <div className="gap" />)}
              <a
                href={`#${id}`}
                className={[sub && "sub", id === active && "on"].filter(Boolean).join(" ") || undefined}
                aria-current={id === active ? "location" : undefined}
              >
                {label}
              </a>
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
