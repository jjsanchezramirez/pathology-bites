"use client";
// A Mermaid diagram from a review page (a ```mermaid block), drawn in the browser.
import { useEffect, useId, useRef, useState } from "react";


export function Mermaid({ code }: { code: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let off = false;
    (async () => {
      const { default: mermaid } = await import("mermaid");
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "neutral",
        fontFamily: "inherit",
        flowchart: { htmlLabels: false, useMaxWidth: true, curve: "linear", nodeSpacing: 40, rankSpacing: 46, padding: 14 },
        themeVariables: { fontSize: "14px", edgeLabelBackground: "#ffffff", lineColor: "#94a3b8" },
      });
      const out = await mermaid.render(`mk-mermaid-${id}`, code);
      if (!off) setSvg(liftEdgeLabels(out.svg));
    })();
    return () => {
      off = true;
    };
  }, [code, id]);
  return svg ? (
    <div ref={box} className="mk-mermaid" dangerouslySetInnerHTML={{ __html: svg }} />
  ) : (
    <div className="h-32 animate-pulse rounded bg-slate-100" />
  );
}

/**
 * Mermaid centres each edge label on its line. Move it off: above the line on a branch that rises,
 * below it on one that falls, and drop the white backing so the line shows through.
 * Edge paths and labels come out in the same order.
 */
function liftEdgeLabels(svg: string): string {
  const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
  const paths = [...doc.querySelectorAll(".edgePaths path")];
  const labels = [...doc.querySelectorAll(".edgeLabels .edgeLabel")];
  labels.forEach((label, i) => {
    const pts = (paths[i]?.getAttribute("d") ?? "").match(/-?\d+(\.\d+)?/g)?.map(Number);
    const m = /translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\)/.exec(label.getAttribute("transform") ?? "");
    if (!pts || pts.length < 4 || !m) return;
    const rises = pts[pts.length - 1] < pts[1];
    label.setAttribute("transform", `translate(${m[1]}, ${Number(m[2]) + (rises ? -11 : 11)})`);
    label.querySelectorAll("rect").forEach((r) => r.setAttribute("style", "fill:none"));
  });
  return new XMLSerializer().serializeToString(doc.documentElement);
}
