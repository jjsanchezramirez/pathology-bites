"use client";
// The row of reading tools under a review's title: PDF (the browser's print-to-PDF, laid out by
// review.css's print rules), Cite (a dialog: the citation in AMA, APA, Vancouver or BibTeX, to copy,
// or an .ris file for a reference manager: citation.ts), Share (the device's share sheet, or
// copy the link) and "Aa" (text size and typeface, kept in a cookie: reading-prefs.ts).
// Labels show beside the icons from the sm breakpoint up; phones get the icons alone.
import { Copy, Download, Quote, Share2 } from "lucide-react";
import { useEffect, useState, type RefObject } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/shared/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { toast } from "@/shared/utils/ui/toast";

import { afterPrint, beforePrint } from "./print-layout";
import { CITE_STYLES, formatCitation, formatRis, type CiteInput, type CiteStyle } from "./citation";
import {
  applyReadingPrefs,
  readReadingPrefs,
  saveReadingPrefs,
  DEFAULT_PREFS,
  type ReadingPrefs,
  type TextSize,
  type Typeface,
} from "./reading-prefs";

const SIZES: { v: TextSize; label: string; px: number }[] = [
  { v: "s", label: "Small", px: 12 },
  { v: "m", label: "Default", px: 14 },
  { v: "l", label: "Large", px: 17 },
  { v: "xl", label: "Larger", px: 20 },
];
const FACES: { v: Typeface; label: string }[] = [
  { v: "serif", label: "Serif" },
  { v: "sans", label: "Sans" },
];

/** A page with "PDF" on it: Tabler's outline file-type-pdf (MIT), drawn like the Lucide icons beside it. */
function PdfIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4" />
      <path d="M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6" />
      <path d="M17 18h2" />
      <path d="M20 15h-3v6" />
      <path d="M11 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1z" />
    </svg>
  );
}

async function copy(text: string, done: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(done);
  } catch {
    toast.error("Couldn't copy. Select and copy it yourself.");
  }
}

function CiteDialog({ open, onOpenChange, cite }: { open: boolean; onOpenChange: (o: boolean) => void; cite: CiteInput }) {
  const [style, setStyle] = useState<CiteStyle>("ama");
  const text = formatCitation(style, cite);
  const ris = () => {
    const blob = new Blob([formatRis(cite)], { type: "application/x-research-info-systems" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${cite.url.split("/").pop() || "citation"}.ris`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="font-sans sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Cite this page</DialogTitle>
          <DialogDescription>Copy the citation, or download it for a reference manager.</DialogDescription>
        </DialogHeader>
        <div className="flex overflow-hidden rounded-md border text-[13px]" role="radiogroup" aria-label="Citation style">
          {CITE_STYLES.map((c) => (
            <button
              key={c.v}
              type="button"
              role="radio"
              aria-checked={style === c.v}
              onClick={() => setStyle(c.v)}
              className={`h-9 flex-1 ${style === c.v ? "bg-sky-50 text-sky-800" : "text-slate-600 hover:bg-slate-50"}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <pre
          className={`rounded-md bg-slate-50 p-3 text-[13px] leading-relaxed whitespace-pre-wrap text-slate-800 select-all ${style === "bibtex" ? "font-mono text-[12px]" : "font-serif"}`}
          style={style === "bibtex" ? undefined : { fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          {text}
        </pre>
        <div className="flex items-center justify-between gap-2 text-[13px]">
          <button type="button" onClick={ris} className="inline-flex items-center gap-1.5 text-slate-600 hover:text-sky-700">
            <Download className="h-4 w-4" aria-hidden />
            Download .ris
          </button>
          <button
            type="button"
            onClick={() => copy(text, "Citation copied")}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3 text-white hover:bg-slate-700"
          >
            <Copy className="h-4 w-4" aria-hidden />
            Copy
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ReadingTools({
  root,
  title,
  authors,
  citeTitle,
  reviewed,
}: {
  /** The review's root element, which carries the data-size / data-face attributes. */
  root: RefObject<HTMLElement | null>;
  title: string;
  /** The review's authors as its front matter writes them ("Family, Given" or "Given Family"). */
  authors: string[];
  /** The title to cite: the review's own ("Diffuse large B-cell lymphoma, NOS"). */
  citeTitle: string;
  /** YYYY-MM-DD of the current version. */
  reviewed: string;
}) {
  const [prefs, setPrefs] = useState<ReadingPrefs>(DEFAULT_PREFS);
  const [citeOpen, setCiteOpen] = useState(false);
  useEffect(() => setPrefs(readReadingPrefs()), []);
  // Printing (the PDF button, or the browser's own Print) swaps in the journal layout
  // (print-layout.ts) and takes it out again afterwards.
  useEffect(() => {
    const before = () => beforePrint(root.current);
    const after = () => afterPrint(root.current);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, [root]);

  const set = (next: Partial<ReadingPrefs>) => {
    const p = { ...prefs, ...next };
    setPrefs(p);
    saveReadingPrefs(p);
    applyReadingPrefs(root.current, p);
  };

  const url = () => window.location.href.split("#")[0];
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: url() });
      } catch {
        // Dismissed: nothing to do.
      }
      return;
    }
    copy(url(), "Link copied");
  };

  return (
    <div className="ck-tools ck-sans" role="toolbar" aria-label="Reading tools">
      <button type="button" onClick={() => window.print()} title="Save as PDF or print">
        <PdfIcon />
        <span>PDF</span>
      </button>
      <button type="button" onClick={() => setCiteOpen(true)} title="Cite this page">
        <Quote aria-hidden />
        <span>Cite</span>
      </button>
      <button type="button" onClick={share} title="Share this page">
        <Share2 aria-hidden />
        <span>Share</span>
      </button>
      <Popover>
        <PopoverTrigger asChild>
          <button type="button" aria-label="Text size and typeface" title="Text size and typeface" className="ck-aa">
            Aa
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-60 p-3 font-sans text-[13px]">
          <div className="mb-1 text-slate-500" id="ck-size">
            Text size
          </div>
          <div className="mb-3 flex overflow-hidden rounded-md border" role="radiogroup" aria-labelledby="ck-size">
            {SIZES.map((s) => (
              <button
                key={s.v}
                type="button"
                role="radio"
                aria-checked={prefs.size === s.v}
                aria-label={s.label}
                onClick={() => set({ size: s.v })}
                className={`flex h-9 flex-1 items-center justify-center ${prefs.size === s.v ? "bg-sky-50 text-sky-800" : "text-slate-600 hover:bg-slate-50"}`}
                style={{ fontSize: s.px }}
              >
                A
              </button>
            ))}
          </div>
          <div className="mb-1 text-slate-500" id="ck-face">
            Typeface
          </div>
          <div className="flex overflow-hidden rounded-md border" role="radiogroup" aria-labelledby="ck-face">
            {FACES.map((f) => (
              <button
                key={f.v}
                type="button"
                role="radio"
                aria-checked={prefs.face === f.v}
                onClick={() => set({ face: f.v })}
                className={`h-9 flex-1 ${prefs.face === f.v ? "bg-sky-50 text-sky-800" : "text-slate-600 hover:bg-slate-50"}`}
                style={{ fontFamily: f.v === "serif" ? "var(--font-serif), Georgia, serif" : "var(--font-inter), system-ui, sans-serif" }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      {citeOpen && (
        <CiteDialog
          open={citeOpen}
          onOpenChange={setCiteOpen}
          cite={{ authors, title: citeTitle, reviewed, url: url(), accessed: new Date() }}
        />
      )}
    </div>
  );
}
