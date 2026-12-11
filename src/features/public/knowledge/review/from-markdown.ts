/**
 * A review written in the review markdown (the same small grammar as
 * dev/resources/kb2/reviews/*.md), turned into the blocks kb_pages_review returns, so a page can
 * be drafted and shown before it is loaded into the knowledge base. "## " starts a section,
 * "### " a subsection; blocks are separated by a blank line; each "- " line is a list item; a run
 * of "|" lines is a table; a line that is only "[[name]]" (with any spec lines under it) is a
 * computed block. Citation markers are "{key}", where key is a PMID or a key of the page's
 * sources; their positions are found here, as the loader finds them.
 */
import type { ReviewBlock, ReviewRef } from "../lib/types";

const MARKER = /\{([A-Za-z0-9:_.-]+)\}/g;

function refsOf(body: string): ReviewRef[] {
  const out: ReviewRef[] = [];
  for (const m of body.matchAll(MARKER)) out.push({ at: m.index!, text: m[0], source_id: m[1] });
  return out;
}

export function blocksFromMarkdown(md: string): ReviewBlock[] {
  const blocks: ReviewBlock[] = [];
  let h2 = "";
  let h3: string | null = null;
  const push = (kind: ReviewBlock["kind"], body: string) => {
    if (!h2) throw new Error(`review text before the first "## " heading: ${body.slice(0, 40)}`);
    blocks.push({
      position: blocks.length + 1,
      kind,
      topic: null,
      heading: h3 ? `${h2} › ${h3}` : h2,
      body,
      refs: refsOf(body),
    });
  };
  const chunks = md.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  for (const raw of chunks) {
    const chunk = raw.trim();
    if (!chunk) continue;
    const lines = chunk.split("\n");
    // a heading may sit directly above its first block
    while (lines.length && /^#{2,3} /.test(lines[0])) {
      const line = lines.shift()!;
      if (line.startsWith("### ")) h3 = line.slice(4).trim();
      else {
        h2 = line.slice(3).trim();
        h3 = null;
      }
    }
    if (!lines.length) continue;
    const body = lines.join("\n");
    if (lines.every((l) => l.startsWith("- "))) for (const l of lines) push("list_item", l.slice(2).trim());
    else if (lines[0].trim().startsWith("|")) push("table", body);
    else if (/^\[\[[a-z-]+/.test(lines[0]) || body.startsWith("```")) push("table", body);
    else if (body.startsWith("Caption: ")) push("figure_caption", body.slice("Caption: ".length));
    else push("paragraph", lines.join(" "));
  }
  return blocks;
}
