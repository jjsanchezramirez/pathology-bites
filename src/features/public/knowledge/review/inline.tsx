// Renders a review's inline markdown (markdown.ts): bold, italic, links and numbered citations.
import Link from "next/link";

import { parseInline, type Inline } from "./markdown";

export function InlineNodes({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.t) {
          case "text":
            return <span key={i}>{n.v}</span>;
          case "b":
            return (
              <b key={i}>
                <InlineNodes nodes={n.c} />
              </b>
            );
          case "i":
            return (
              <i key={i}>
                <InlineNodes nodes={n.c} />
              </i>
            );
          case "a":
            return n.href.startsWith("/") ? (
              <Link key={i} className="ck-link" href={n.href}>
                <InlineNodes nodes={n.c} />
              </Link>
            ) : n.href.startsWith("#") ? (
              <a key={i} className="ck-link" href={n.href}>
                <InlineNodes nodes={n.c} />
              </a>
            ) : (
              <a key={i} className="ck-link" href={n.href} target="_blank" rel="noopener noreferrer">
                <InlineNodes nodes={n.c} />
              </a>
            );
          case "cite":
            return (
              <sup key={i} className="ck-c">
                {n.n.map((x, k) => (
                  <span key={x}>
                    {k > 0 && ","}
                    <a href={`#ref-${x}`}>{x}</a>
                  </span>
                ))}
              </sup>
            );
        }
      })}
    </>
  );
}

/** Inline markup without citations (table cells, group labels). */
export function InlineText({ text }: { text: string }) {
  return <InlineNodes nodes={parseInline(text)} />;
}
