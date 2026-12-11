import { describe, expect, it } from "vitest";

import { buildPrintBody, runningHeadCss, SHORT_RUN } from "./print-layout";

const long = "x".repeat(SHORT_RUN);
const wideTable = `<div class="ck-exhibit"><div class="ck-table-wrap"><table id="table-1"><tr><td>a</td><td>b</td><td>c</td><td>d</td></tr></table></div><p class="ck-cap">Table 1. Wide.</p></div>`;
const narrowTable = `<div class="ck-table-wrap"><table><tr><td>a</td><td>b</td></tr></table></div>`;

function body(html: string): HTMLElement {
  const el = document.createElement("div");
  el.className = "ck-body";
  el.innerHTML = html;
  return el;
}
const shape = (el: Element) => Array.from(el.children).map((c) => c.tagName === "H2" ? `h2:${c.textContent}` : c.className);

describe("buildPrintBody", () => {
  it("moves a wide table after the section's text, which becomes one run", () => {
    const out = buildPrintBody(body(`<h2>IHC</h2><p>Intro.</p>${wideTable}<p>${long}</p>`));
    expect(shape(out)).toEqual(["h2:IHC", "ck-run", "ck-exhibit"]);
    expect(out.querySelector(".ck-run")!.children).toHaveLength(2);
  });

  it("sets short text full width and puts even a narrow table after it", () => {
    const out = buildPrintBody(body(`<h2>Staging</h2><p>Short.</p>${narrowTable}`));
    expect(shape(out)).toEqual(["h2:Staging", "ck-run ck-full", "ck-table-wrap"]);
  });

  it("gives each subheading its own text and tables, so tables never sit side by side", () => {
    const out = buildPrintBody(
      body(`<h2>Differential</h2><p>Intro.</p><div class="ck-keep"><h3 class="ck-h3">Family</h3><p>Text.</p></div>${narrowTable}<h3 class="ck-h3">Mimics</h3>${narrowTable}`)
    );
    expect(shape(out)).toEqual(["h2:Differential", "ck-run ck-full", "ck-run ck-full", "ck-table-wrap", "ck-h3", "ck-table-wrap"]);
  });

  it("collects closing notes into a full-width strip", () => {
    const out = buildPrintBody(body(`<h2>Clinical</h2><p>${long}</p><p class="ck-aside">Note one.</p><p class="ck-aside">Note two.</p>`));
    expect(shape(out)).toEqual(["h2:Clinical", "ck-run", "ck-notes"]);
    expect(out.querySelector(".ck-notes")!.children).toHaveLength(2);
  });

  it("sets a section's opening labeled lists side by side, its text beneath", () => {
    const list = (l: string) => `<div class="ck-keep"><p><b>${l}</b></p><ul class="ck-list"><li>i</li></ul></div>`;
    const out = buildPrintBody(body(`<h2>Criteria</h2>${list("Essential")}${list("Desirable")}<p>ICC.</p><p class="ck-aside">WHO.</p>`));
    expect(shape(out)).toEqual(["h2:Criteria", "ck-pair", "ck-run ck-full ck-after-pair"]);
    expect(out.querySelector(".ck-pair")!.children).toHaveLength(2);
  });

  it("drops screen-only blocks and ids, and bolds caption labels", () => {
    const out = buildPrintBody(body(`<h2>IHC</h2><div class="ck-noprint">slides</div><p>${long}</p>${wideTable}`));
    expect(out.querySelector(".ck-noprint")).toBeNull();
    expect(out.querySelector("[id]")).toBeNull();
    expect(out.querySelector(".ck-cap b")!.textContent).toBe("Table 1.");
  });
});

describe("screen-only sections", () => {
  it("leaves out empty sections and related pages", () => {
    const out = buildPrintBody(
      body(`<h2 id="images">Images</h2><div class="ck-noprint">g</div><h2 id="related-pages">Related pages</h2><p>Links.</p><h2>Kept</h2><p>Text.</p><h3 class="ck-h3">Images</h3><div class="ck-noprint">g</div>`)
    );
    expect(shape(out)).toEqual(["h2:Kept", "ck-run ck-full"]);
  });
});

describe("runningHeadCss", () => {
  it("escapes quotes in the title", () => {
    expect(runningHeadCss('A "b"')).toContain('content:"A \\"b\\" · Pathology Bites"');
  });
});
