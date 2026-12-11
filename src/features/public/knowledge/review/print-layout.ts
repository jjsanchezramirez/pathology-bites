// The printed (PDF) layout of a review page, built just before the browser prints
// (reading-tools.tsx listens for `beforeprint`) as a copy of the article body, laid out the way a
// journal typesets a two-column review (review.css, @media print):
//
//   - each part of a section (the part before its first subheading, then each subheading's part)
//     sets its text as one two-column block with its tables and diagrams after it, full width.
//     A short stretch of text never sits between two exhibits (Chrome splits such a stretch
//     across both columns: four lines become three on the left and one on the right), and two
//     tables never stand side by side in the columns, which reads as one confusing exhibit;
//   - text shorter than SHORT_RUN characters runs full width instead of being split;
//   - grey notes that close a part's text become a full-width note strip under it;
//   - a section that opens with two or more labeled lists ("Essential", "Desirable") sets them
//     side by side, the rest of its text full width beneath them.
//
// The screen page is never touched: the copy is printed in its place and removed afterwards.

/** Sections left out of print by heading id: on paper they are links nobody can follow. */
const SCREEN_ONLY = ["related-pages"];

/** Characters of text below which a section's text is set full width rather than in two columns. */
export const SHORT_RUN = 600;

const isExhibit = (el: Element) => el.matches(".ck-exhibit, .ck-table-wrap, .ck-fig");
const isNote = (el: Element) => el.matches("p.ck-aside");
const isLabeledList = (el: Element) => el.matches(".ck-keep") && !!el.querySelector("ul.ck-list");

function div(cls: string, kids: Element[]): HTMLDivElement {
  const d = document.createElement("div");
  d.className = cls;
  d.append(...kids);
  return d;
}

/** The section's text as one block: two columns, or full width when short. */
function run(prose: Element[]): HTMLDivElement {
  const chars = prose.reduce((n, el) => n + (el.textContent ?? "").length, 0);
  return div(chars < SHORT_RUN ? "ck-run ck-full" : "ck-run", prose);
}

const isSubhead = (el: Element) => el.matches("h3, .ck-keep:has(> h3)");

/** One part of a section: its text (two columns, or full width when short), closing notes, then exhibits. */
function part(blocks: Element[]): Element[] {
  const exhibits = blocks.filter(isExhibit);
  const prose = blocks.filter((b) => !isExhibit(b));
  const notes: Element[] = [];
  while (prose.length && isNote(prose[prose.length - 1])) notes.unshift(prose.pop()!);
  const out: Element[] = [];
  // a subheading with no text of its own heads its table directly
  if (prose.length === 1 && prose[0].matches("h3")) out.push(prose[0]);
  else if (prose.length) out.push(run(prose));
  if (notes.length) out.push(div("ck-notes", notes));
  return [...out, ...exhibits];
}

/** One section (an h2 and what follows it, up to the next h2) laid out for print. */
function section(blocks: Element[]): Element[] {
  const out: Element[] = [];
  if (blocks[0]?.tagName === "H2") out.push(blocks.shift()!);

  const lead: Element[] = [];
  while (blocks.length && isLabeledList(blocks[0])) lead.push(blocks.shift()!);
  if (lead.length >= 2) {
    out.push(div("ck-pair", lead));
    const prose = blocks.filter((b) => !isExhibit(b));
    if (prose.length) out.push(div("ck-run ck-full ck-after-pair", prose));
    out.push(...blocks.filter(isExhibit));
    return out;
  }
  blocks = [...lead, ...blocks];

  const parts: Element[][] = [[]];
  for (const b of blocks) {
    if (isSubhead(b) && parts[parts.length - 1].length) parts.push([]);
    parts[parts.length - 1].push(b);
  }
  return [...out, ...parts.flatMap(part)];
}

/**
 * A copy of the article body (`.ck-body`) laid out for print. Ids are dropped so the page keeps
 * one of each, except inside diagrams, whose ids are renamed (their arrowheads and styles refer
 * to them).
 */
export function buildPrintBody(body: HTMLElement): HTMLDivElement {
  const copy = body.cloneNode(true) as HTMLElement;
  // A cloned canvas (the flow cytometry plots) comes out blank: paint each from its original.
  const drawn = body.querySelectorAll("canvas");
  copy.querySelectorAll("canvas").forEach((canvas, k) => {
    if (drawn[k].width && drawn[k].height) canvas.getContext("2d")?.drawImage(drawn[k], 0, 0);
  });
  copy.querySelectorAll("svg[id]").forEach((svg, k) => {
    const old = svg.id;
    svg.innerHTML = svg.innerHTML.split(old).join(`${old}-print${k}`);
    svg.id = `${old}-print${k}`;
  });
  // Sections that are on-screen only: links to related pages, and any whose every block is
  // screen-only (slides, the image gallery). Read before ids are dropped.
  const screenOnly = new Set(
    Array.from(copy.querySelectorAll(":scope > h2")).filter((h) => SCREEN_ONLY.includes(h.id))
  );
  copy.querySelectorAll("[id]").forEach((el) => {
    if (!el.closest("svg")) el.removeAttribute("id");
  });

  const all = Array.from(copy.children);
  // a subheading whose whole subsection is screen-only (Virtual slides, Images) goes with it
  const emptyH3 = (k: number) => {
    for (let j = k + 1; j < all.length && !all[j].matches("h2, h3"); j++) if (!all[j].matches(".ck-noprint")) return false;
    return true;
  };
  const kids = all.filter((el, k) => !el.matches(".ck-noprint") && !(el.matches("h3") && emptyH3(k)));
  const sections: Element[][] = [];
  for (const el of kids) {
    if (el.tagName === "H2" || !sections.length) sections.push([]);
    sections[sections.length - 1].push(el);
  }
  // A caption's "Table 1." / "Figure 1." label is set in bold, as journals do.
  copy.querySelectorAll(".ck-cap").forEach((cap) => {
    const first = cap.firstChild;
    const m = first?.nodeType === 3 ? /^((?:Table|Figure) \d+\.)/.exec(first.textContent ?? "") : null;
    if (!m || !first) return;
    const b = document.createElement("b");
    b.textContent = m[1];
    first.textContent = (first.textContent ?? "").slice(m[1].length);
    cap.insertBefore(b, first);
  });
  const printable = sections.filter(
    (sec) => !screenOnly.has(sec[0]) && sec.some((el) => el.tagName !== "H2")
  );
  return div("ck-printbody", printable.flatMap(section));
}

/** The running head: "<diagnosis> · Pathology Bites" in the top margin of every page but the first. */
export function runningHeadCss(title: string): string {
  const t = `${title} · Pathology Bites`.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `@media print{@page{@top-left{content:"${t}"}}@page:first{@top-left{content:none}}}`;
}

const HEAD_ID = "ck-print-head";

/** Swaps the print copy in before printing (idempotent); `afterPrint` undoes it. */
export function beforePrint(root: HTMLElement | null) {
  const body = root?.querySelector<HTMLElement>(".ck-body");
  if (!root || !body || root.querySelector(".ck-printbody")) return;
  body.after(buildPrintBody(body));
  const style = document.createElement("style");
  style.id = HEAD_ID;
  style.textContent = runningHeadCss(root.querySelector("h1")?.textContent?.trim() ?? "");
  document.head.append(style);
}

export function afterPrint(root: HTMLElement | null) {
  root?.querySelector(".ck-printbody")?.remove();
  document.getElementById(HEAD_ID)?.remove();
}
