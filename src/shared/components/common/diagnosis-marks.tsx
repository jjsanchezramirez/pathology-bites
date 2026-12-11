"use client";

// Diagnosis marks: once a question is answered, diagnoses in the answer options and the
// explanation get a light highlight (the highlight tool's yellow, fainter). Tapping or clicking
// one opens a small menu that stays until dismissed: Google Images, Virtual Slide Search, and
// Show me a slide. No hover: the old hover card (SLIDE_AUTO_MARKS_ENABLED) vanished as the
// pointer travelled to it, and phones have no hover at all.
//
// Behind DIAGNOSIS_MARKS_ENABLED (NEXT_PUBLIC_DIAGNOSIS_MARKS=1). Rendered by
// FakeSelectionHighlight both in its desktop selection surface and on touch devices, where the
// selection tool itself is off.
//
// What gets marked: the answer options (the question's own diagnoses), and names from the
// knowledge search index (diagnoses, categories, syndromes with their abbreviations and
// acceptable names) found in text inside [data-dx-scan] (or the whole surface when nothing is
// tagged). In running text only the first mention of a diagnosis per paragraph is marked, so a
// paragraph that names the same lymphoma five times shows one mark, not five.

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { ArrowUpRight, ImageIcon, Microscope, Search, X } from "lucide-react";
import type { VirtualSlide } from "@/shared/types/virtual-slides";
import { useKnowledgeIndex } from "@/features/public/knowledge/lib/use-knowledge-index";
import { type LocalRect, rangeToLocalRects } from "./fake-selection-highlight-dom";
import { rectsEqual } from "./fake-selection-highlight-persistence";
import {
  openGoogleImages,
  openVirtualSlides,
  openWsi,
  pickViewableSlide,
} from "./fake-selection-highlight-utils";
import { useTopMatches, useTopWsiMatchState } from "./fake-selection-highlight-parts";
import {
  buildDiagnosisDictionary,
  findDiagnosisSpans,
  type DxEntry,
} from "./diagnosis-marks-match";

/** The highlight tool's yellow at about half strength, so the user's own highlights still stand out. */
const MARK_COLOR = "rgba(250, 204, 21, 0.28)";
const MARK_OPEN_COLOR = "rgba(250, 204, 21, 0.55)";
/** Mark every mention instead of the first per paragraph. */
const MARK_EVERY_OCCURRENCE = false;
/** A press that travels further than this is a drag (selection or scroll), not a tap. */
const TAP_SLOP_PX = 6;
/** Wait this long after a single mouse click so a double-click can still select a word. */
const MOUSE_OPEN_DELAY_MS = 230;
const HIT_PAD_PX = 3;
const MENU_WIDTH_PX = 232;
const SKIP_SELECTOR = "[data-no-highlight], [data-dx-skip], a";

type Mark = { id: string; text: string; entry: DxEntry; rects: LocalRect[] };

type Segment = { node: Text; start: number };

function isInlineElement(el: Element, cache: Map<Element, boolean>): boolean {
  const hit = cache.get(el);
  if (hit !== undefined) return hit;
  const d = window.getComputedStyle(el).display;
  const inline = d === "inline" || d === "contents";
  cache.set(el, inline);
  return inline;
}

function blockOf(node: Node, root: Element, cache: Map<Element, boolean>): Element {
  let el = node.parentElement;
  while (el && el !== root && isInlineElement(el, cache)) el = el.parentElement;
  return el ?? root;
}

/**
 * Flattens a root's visible text into one string, with a line break between blocks so a name
 * never runs from one paragraph (or one option) into the next.
 */
function flattenText(
  root: Element,
  content: Element,
  cache: Map<Element, boolean>
): { flat: string; segments: Segment[]; blocks: Element[] } {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const parent = n.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const skip = parent.closest(SKIP_SELECTOR);
      if (skip && content.contains(skip)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  let flat = "";
  const segments: Segment[] = [];
  const blocks: Element[] = [];
  let prevBlock: Element | null = null;
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n as Text;
    const block = blockOf(text, root, cache);
    if (prevBlock && block !== prevBlock) flat += "\n";
    prevBlock = block;
    segments.push({ node: text, start: flat.length });
    blocks.push(block);
    flat += text.data;
  }
  return { flat, segments, blocks };
}

function locate(segments: Segment[], offset: number, isEnd: boolean): number {
  // Last segment starting at or before the offset (an end offset may sit at a segment's end).
  let lo = 0;
  let hi = segments.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    const s = segments[mid].start;
    if (s < offset || (!isEnd && s === offset)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function computeMarks(
  container: HTMLElement,
  content: HTMLElement,
  dict: ReturnType<typeof buildDiagnosisDictionary>
): Mark[] {
  if (dict.map.size === 0) return [];
  const tagged = Array.from(content.querySelectorAll<HTMLElement>("[data-dx-scan]"));
  const roots = tagged.length > 0 ? tagged : [content];
  const cache = new Map<Element, boolean>();
  const marks: Mark[] = [];
  roots.forEach((root, r) => {
    const { flat, segments, blocks } = flattenText(root, content, cache);
    if (segments.length === 0) return;
    const seen = new Set<string>();
    for (const span of findDiagnosisSpans(flat, dict)) {
      const si = locate(segments, span.start, false);
      const ei = locate(segments, span.end, true);
      const startSeg = segments[si];
      const endSeg = segments[ei];
      const block = blocks[si];
      if (!MARK_EVERY_OCCURRENCE && !span.entry.isOption) {
        const key = `${(span.entry.slug ?? span.entry.label).toLowerCase()}`;
        const blockKey = `${blocks.indexOf(block)}:${key}`;
        if (seen.has(blockKey)) continue;
        seen.add(blockKey);
      }
      const range = document.createRange();
      try {
        range.setStart(startSeg.node, span.start - startSeg.start);
        range.setEnd(endSeg.node, span.end - endSeg.start);
      } catch {
        continue;
      }
      const rects = rangeToLocalRects(range, container);
      if (rects.length === 0) continue;
      marks.push({ id: `${r}:${span.start}`, text: span.text, entry: span.entry, rects });
    }
  });
  return marks;
}

function marksEqual(a: Mark[], b: Mark[]): boolean {
  return (
    a.length === b.length &&
    a.every((m, i) => m.id === b[i].id && m.text === b[i].text && rectsEqual(m.rects, b[i].rects))
  );
}

function hitTest(marks: Mark[], x: number, y: number): Mark | null {
  return (
    marks.find((m) =>
      m.rects.some(
        (r) =>
          x >= r.left - HIT_PAD_PX &&
          x <= r.left + r.width + HIT_PAD_PX &&
          y >= r.top - HIT_PAD_PX &&
          y <= r.top + r.height + HIT_PAD_PX
      )
    ) ?? null
  );
}

export function DiagnosisMarksLayer({
  containerRef,
  contentRef,
  terms,
  allSlides,
  onViewSlide,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
  /** The answer options' texts. */
  terms?: string[];
  allSlides: VirtualSlide[] | null;
  onViewSlide?: (slide: VirtualSlide) => void;
}) {
  const index = useKnowledgeIndex(true);
  const termsKey = (terms ?? []).join("\u0000");
  const dict = useMemo(
    () => buildDiagnosisDictionary(index, terms),
    // `terms` is identified by its strings so a new array with the same options doesn't rebuild.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, termsKey]
  );
  const [marks, setMarks] = useState<Mark[]>([]);
  const marksRef = useRef(marks);
  marksRef.current = marks;
  const [openId, setOpenId] = useState<string | null>(null);
  const openIdRef = useRef(openId);
  openIdRef.current = openId;

  const recompute = useCallback(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;
    const next = computeMarks(container, content, dict);
    setMarks((prev) => (marksEqual(prev, next) ? prev : next));
  }, [containerRef, contentRef, dict]);

  // Re-measure on layout or content changes (explanation appearing, images loading, resize).
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    let raf: number | null = window.requestAnimationFrame(() => {
      raf = null;
      recompute();
    });
    const schedule = () => {
      if (raf != null) return;
      raf = window.requestAnimationFrame(() => {
        raf = null;
        recompute();
      });
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(content);
    const mo = new MutationObserver(schedule);
    mo.observe(content, { childList: true, subtree: true, characterData: true });
    window.addEventListener("resize", schedule);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", schedule);
      if (raf != null) window.cancelAnimationFrame(raf);
    };
  }, [contentRef, recompute]);

  // A mark that disappears (content changed) closes its menu.
  useEffect(() => {
    if (openId && !marks.some((m) => m.id === openId)) setOpenId(null);
  }, [marks, openId]);

  // Tap / click on a mark opens its menu. Native listeners on the container so they run
  // alongside the selection surface's own pointer handlers without changing them.
  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;
    let down: { x: number; y: number; openAtDown: string | null; mouse: boolean } | null = null;
    let openTimer: number | null = null;
    const clearOpenTimer = () => {
      if (openTimer != null) {
        window.clearTimeout(openTimer);
        openTimer = null;
      }
    };
    const local = (e: MouseEvent) => {
      const box = container.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onDown = (e: PointerEvent) => {
      down = {
        x: e.clientX,
        y: e.clientY,
        openAtDown: openIdRef.current,
        mouse: e.pointerType === "mouse",
      };
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest?.("[data-dx-menu]")) return;
      const start = down;
      down = null;
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > TAP_SLOP_PX) return;
      clearOpenTimer();
      if (e.detail >= 2) {
        // Double/triple click: the selection tool is selecting a word or paragraph.
        setOpenId(null);
        return;
      }
      const { x, y } = local(e);
      const hit = hitTest(marksRef.current, x, y);
      if (!hit) return;
      // Tapping the mark whose menu was open closes it (the press already did).
      if (start?.openAtDown === hit.id) return;
      if (start?.mouse) {
        openTimer = window.setTimeout(() => {
          openTimer = null;
          setOpenId(hit.id);
        }, MOUSE_OPEN_DELAY_MS);
      } else {
        setOpenId(hit.id);
      }
    };
    const onMove = (e: MouseEvent) => {
      const { x, y } = local(e);
      content.style.cursor = hitTest(marksRef.current, x, y) ? "pointer" : "";
    };
    const onLeave = () => {
      content.style.cursor = "";
    };
    container.addEventListener("pointerdown", onDown, true);
    container.addEventListener("click", onClick);
    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    return () => {
      clearOpenTimer();
      container.removeEventListener("pointerdown", onDown, true);
      container.removeEventListener("click", onClick);
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      content.style.cursor = "";
    };
  }, [containerRef, contentRef]);

  // The menu stays until dismissed: the X, Escape, or a press anywhere outside it.
  useEffect(() => {
    if (!openId) return;
    const onDocDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest?.("[data-dx-menu]")) return;
      setOpenId(null);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    document.addEventListener("pointerdown", onDocDown);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("pointerdown", onDocDown);
      document.removeEventListener("keydown", onEsc);
    };
  }, [openId]);

  const open = openId ? marks.find((m) => m.id === openId) : undefined;

  return (
    <>
      {marks.map((m) =>
        m.rects.map((rect, i) => (
          <div
            key={`dx-${m.id}-${i}`}
            aria-hidden="true"
            data-dx-mark
            style={{
              position: "absolute",
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
              background: m.id === openId ? MARK_OPEN_COLOR : MARK_COLOR,
              // Same trick as the highlight tool: multiply tints the page, not the glyphs.
              mixBlendMode: "multiply",
              pointerEvents: "none",
              zIndex: 1,
              borderRadius: 2,
            }}
          />
        ))
      )}
      {open && (
        <DiagnosisMarkMenu
          key={open.id}
          mark={open}
          container={containerRef.current}
          allSlides={allSlides}
          onViewSlide={onViewSlide}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  );
}

function menuPosition(mark: Mark, container: HTMLElement | null): React.CSSProperties {
  const first = mark.rects[0];
  const last = mark.rects[mark.rects.length - 1];
  const width = container?.clientWidth ?? 0;
  const anchorX = first.left;
  const left = Math.max(0, Math.min(anchorX, Math.max(0, width - MENU_WIDTH_PX)));
  // Open below the term unless it sits low in the viewport, then above it.
  const boxTop = container?.getBoundingClientRect().top ?? 0;
  const viewportY = boxTop + last.top + last.height;
  const roomBelow = typeof window !== "undefined" ? window.innerHeight - viewportY : 400;
  if (roomBelow < 200 && boxTop + first.top > 260) {
    return {
      position: "absolute",
      top: first.top - 6,
      left,
      transform: "translateY(-100%)",
    };
  }
  return { position: "absolute", top: last.top + last.height + 6, left };
}

function MenuRow({
  icon: Icon,
  label,
  hint,
  onClick,
  disabled,
  external,
}: {
  icon: typeof Search;
  label: string;
  hint?: string;
  onClick?: () => void;
  disabled?: boolean;
  external?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm text-slate-800 hover:bg-slate-100 active:bg-slate-200 disabled:cursor-default disabled:text-slate-400 disabled:hover:bg-transparent"
    >
      <Icon className="h-4 w-4 flex-none text-blue-700" strokeWidth={2.25} />
      <span className="min-w-0 flex-1">
        <span className="block">{label}</span>
        {hint && <span className="block truncate text-[11px] text-slate-500">{hint}</span>}
      </span>
      {external && <ArrowUpRight className="h-3.5 w-3.5 flex-none text-slate-400" />}
    </button>
  );
}

function DiagnosisMarkMenu({
  mark,
  container,
  allSlides,
  onViewSlide,
  onClose,
}: {
  mark: Mark;
  container: HTMLElement | null;
  allSlides: VirtualSlide[] | null;
  onViewSlide?: (slide: VirtualSlide) => void;
  onClose: () => void;
}) {
  const shown = mark.text.replace(/\s+/g, " ").trim();
  // An abbreviation searches better by its full name ("DLBCL" → the knowledge base's name).
  const query = mark.entry.slug && !mark.entry.isOption ? mark.entry.label : shown;
  const { match: topMatch, pending } = useTopWsiMatchState(query, allSlides);
  const topMatches = useTopMatches(query, allSlides, 8);
  const ready = !pending;
  const viewable = ready && onViewSlide ? pickViewableSlide(topMatch, topMatches) : null;
  const externalUrl = ready ? topMatch?.slide.case_url || topMatch?.slide.slide_url || "" : "";
  const slideName = (viewable ?? topMatch?.slide)?.diagnosis?.replace(/<[^>]+>/g, "") ?? "";

  let slideRow: React.ReactNode;
  if (!ready) {
    slideRow = <MenuRow icon={Microscope} label="Finding a slide…" disabled />;
  } else if (viewable) {
    slideRow = (
      <MenuRow
        icon={Microscope}
        label="Show me a slide"
        hint={[slideName, viewable.repository].filter(Boolean).join(" · ")}
        onClick={() => {
          onClose();
          onViewSlide!(viewable);
        }}
      />
    );
  } else if (externalUrl && topMatch) {
    slideRow = (
      <MenuRow
        icon={Microscope}
        label="Show me a slide"
        hint={[slideName, topMatch.slide.repository].filter(Boolean).join(" · ")}
        external
        onClick={() => {
          onClose();
          openWsi(externalUrl);
        }}
      />
    );
  } else {
    slideRow = <MenuRow icon={Microscope} label="No slide for this yet" disabled />;
  }

  return (
    <div
      data-dx-menu
      data-fake-selection-menu
      data-no-highlight
      role="menu"
      aria-label={`Look up ${shown}`}
      onMouseDown={(e) => e.preventDefault()}
      style={{
        ...menuPosition(mark, container),
        width: MENU_WIDTH_PX,
        zIndex: 100,
        boxShadow:
          "0 0 0 1px rgba(15, 23, 42, 0.06), 0 14px 32px -8px rgba(15, 23, 42, 0.22), 0 4px 10px -2px rgba(15, 23, 42, 0.10)",
        cursor: "default",
        userSelect: "none",
      }}
      className="rounded-lg bg-white p-1"
    >
      <div className="flex items-start gap-2 px-2.5 pb-1 pt-1.5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-slate-900">{shown}</div>
          {query !== shown && <div className="truncate text-[11px] text-slate-500">{query}</div>}
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="-mr-1 -mt-0.5 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <MenuRow
        icon={ImageIcon}
        label="Google Images"
        external
        onClick={() => {
          onClose();
          openGoogleImages(shown);
        }}
      />
      <MenuRow
        icon={Search}
        label="Virtual slide search"
        external
        onClick={() => {
          onClose();
          openVirtualSlides(query);
        }}
      />
      {slideRow}
    </div>
  );
}

/**
 * Touch devices: the selection tool is off there (see useCoarsePointer), so this is the whole
 * surface: the content plus the marks layer, nothing else.
 */
export function DiagnosisMarksSurface({
  className,
  style,
  children,
  terms,
  allSlides,
  onViewSlide,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  terms?: string[];
  allSlides: VirtualSlide[] | null;
  onViewSlide?: (slide: VirtualSlide) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      <div ref={contentRef} className={className} style={style}>
        {children}
      </div>
      <DiagnosisMarksLayer
        containerRef={containerRef}
        contentRef={contentRef}
        terms={terms}
        allSlides={allSlides}
        onViewSlide={onViewSlide}
      />
    </div>
  );
}
