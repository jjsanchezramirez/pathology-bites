// Renders a review's inline markdown (markdown.ts): bold, italic, links and numbered citations.
import Link from "next/link";
import { createContext, useContext, type ReactNode } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/tooltip";

import { parseInline, type Inline } from "./markdown";

/** The reference list, by citation number, so a citation can show its reference on hover. */
export const RefLabels = createContext<ReactNode[]>([]);

function Cite({ n }: { n: number }) {
  const label = useContext(RefLabels)[n - 1];
  const link = <a href={`#ref-${n}`}>{n}</a>;
  if (!label) return link;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent className="ck-reftip" side="top">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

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
                    <Cite n={x} />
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
