"use client";
// The row of reading tools under a review's title: PDF (the browser's print-to-PDF, laid out by
// review.css's print rules), Cite (copies an AMA-style line), Share (the device's share sheet, or
// copy the link) and "Aa" (text size and typeface, kept in a cookie: reading-prefs.ts).
// Labels show beside the icons from the sm breakpoint up; phones get the icons alone.
import { Quote, Share2 } from "lucide-react";
import { useEffect, useState, type RefObject } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { toast } from "@/shared/utils/ui/toast";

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
  { v: "s", label: "Small", px: 13 },
  { v: "m", label: "Default", px: 16 },
  { v: "l", label: "Large", px: 19 },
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

export function ReadingTools({
  root,
  citation,
  title,
}: {
  /** The review's root element, which carries the data-size / data-face attributes. */
  root: RefObject<HTMLElement | null>;
  /** Everything of the citation but the URL and the accessed date. */
  citation: string;
  title: string;
}) {
  const [prefs, setPrefs] = useState<ReadingPrefs>(DEFAULT_PREFS);
  useEffect(() => setPrefs(readReadingPrefs()), []);

  const set = (next: Partial<ReadingPrefs>) => {
    const p = { ...prefs, ...next };
    setPrefs(p);
    saveReadingPrefs(p);
    applyReadingPrefs(root.current, p);
  };

  const url = () => window.location.href.split("#")[0];
  const cite = () => {
    const accessed = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    copy(`${citation} Accessed ${accessed}. ${url()}`, "Citation copied");
  };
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
      <button type="button" onClick={cite} title="Copy a citation">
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
    </div>
  );
}
