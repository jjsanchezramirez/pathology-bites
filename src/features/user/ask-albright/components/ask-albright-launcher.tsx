"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LoaderCircle,
  SendHorizontal,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";

import { cn } from "@/shared/utils";
import { hasLongLines, inlineLinks, parseAnswerBlocks, streamingText } from "../lib/answer-blocks";
import type { AskVisual } from "../lib/visuals";
import { MAX_QUESTION_CHARS, normalizeQuestion } from "../lib/router";
import { DrAlbrightFigure } from "@/shared/components/common/dr-albright-figure";
import { AlbrightAvatar } from "./albright-avatar";
import { ALBRIGHT_EDGE, useAlbrightPlace } from "./use-albright-place";

/** Tucked: how far past the edge he waits (out of sight), where he stops while
 *  peeking, and his tilt toward the page, px / deg. */
const TUCK_PX = 116;
const PEEK_SHIFT_PX = 4;
const PEEK_TILT_DEG = 15;
/** Tucked: everything below his moustache (hands, pipe bowl) fades out, so
 *  only his head comes round the edge. */
const HEAD_ONLY_MASK = "linear-gradient(to bottom, black 80%, transparent 90%)";
/** Tucked: how often he peeks in, and for how long, ms. */
const PEEK_EVERY_MS = 45_000;
const PEEK_MS = 3_200;

interface AskResponse {
  answer: string;
  sourceLabel: string;
  cached: boolean;
  citations: Array<{ n: number; title: string; href: string; sourceLabel?: string }>;
  tables?: AskTable[];
  followUps?: string[];
  /** True when the server answered from the user's history (asked before). */
  repeated?: boolean;
  /** Set when the question was declined without searching (nothing to rate). */
  scope?: string;
  /** The saved history entry, when there is one (needed to rate the answer). */
  historyId?: string | null;
  /** The user's rating: 1 helpful, -1 not, null none. */
  feedback?: -1 | 1 | null;
  /** True while the text is still arriving. */
  streaming?: boolean;
  /** True while the model is writing its diagram (shown as a placeholder). */
  drawing?: boolean;
  /** The one visual, if any: a diagram, library images or a linked published figure. */
  visual?: AskVisual;
  /** Signed-out teaser only: free questions this browser has left. */
  remaining?: number;
}

/** Signed-out teaser state, from GET /api/public/ask-albright. */
interface PublicStatus {
  signedIn: boolean;
  enabled: boolean;
  remaining: number;
  limit: number;
}

const plural = (n: number) => `${n} free question${n === 1 ? "" : "s"}`;

/** Read an NDJSON response line by line. */
async function* ndjson(res: Response): AsyncGenerator<Record<string, unknown>> {
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (line) yield JSON.parse(line);
    }
  }
}

interface AskTable {
  n: number;
  headers: string[];
  rows: Array<{ name: string; cells: string[] }>;
  focusRows: string[];
}

// An active quiz must not get an answer button, and Anki owns its full screen.
const HIDDEN = [
  /^\/dashboard\/quiz\/(?!new$)[^/]+$/,
  /^\/dashboard\/anki$/,
  // Sign-in and account pages, maintenance, and pages built to be embedded.
  /^\/(login|signup|forgot-password|reset-password|reset-success|verify-email|check-email|auth-error|link-expired|email-verified|email-already-verified)(\/|$)/,
  /^\/maintenance$/,
  /^\/embed(\/|$)/,
];

/** Touch-first device: no autofocus (it pops the keyboard over the card), bigger tap targets. */
const isCoarsePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/**
 * The part of the screen actually visible while the card is open. On phones
 * `vh` ignores the browser toolbars (Dr. Albright's head went off the top) and
 * the on-screen keyboard covers fixed elements instead of resizing the page;
 * the visual viewport knows both. `keyboard` is how far its bottom sits above
 * the layout viewport's, i.e. how far to lift the card to clear the keyboard.
 */
function useVisibleViewport(active: boolean) {
  const [vp, setVp] = useState<{ height: number; keyboard: number } | null>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    const update = () =>
      // Pinch-zoomed: the visual viewport shrinks for the zoom, not a keyboard.
      setVp(
        vv.scale > 1.01
          ? { height: window.innerHeight, keyboard: 0 }
          : {
              height: vv.height,
              keyboard: Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)),
            }
      );
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [active]);
  return active ? vp : null;
}

/**
 * Colour a cell by what it says, ignoring citations and bold: positive green,
 * negative grey, partial (rare/focal/weak/variable/±) amber, "not stated" muted.
 * Shared by both tables so they read the same.
 */
function cellTone(cell: string): string {
  const t = cell
    .replace(/\[\d{1,2}(?:,\s*\d{1,2})*\]|\*\*/g, "")
    .trim()
    .toLowerCase();
  if (/^not stated/.test(t)) return "italic text-muted-foreground";
  if (/^\+{3}/.test(t)) return "font-semibold text-emerald-700";
  if (/^(\+{1,2}(?!\/)|positive)/.test(t)) return "text-emerald-700";
  if (/^(-|–|negative)/.test(t)) return "text-muted-foreground";
  if (/^(±|\+\/-|rare|focal|weak|variable|patchy)/.test(t)) return "text-amber-700";
  return "";
}

/**
 * The one table style in the card, used for the model's own tables and for
 * panels rebuilt from the sources. First column is the row label (sticky when
 * the table scrolls sideways); `focus` rows are highlighted.
 */
function GridTable({
  caption,
  header,
  rows,
  focus = [],
  citations,
  pending = false,
}: {
  caption: React.ReactNode;
  header: string[];
  rows: string[][];
  focus?: string[];
  citations: AskResponse["citations"];
  /** Rows are still streaming in: show a placeholder row where the next one lands. */
  pending?: boolean;
}) {
  const focused = new Set(focus);
  return (
    <figure className="space-y-1">
      <figcaption className="text-[11px] font-medium text-muted-foreground">{caption}</figcaption>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-xs">
          <thead className="bg-muted/60">
            <tr>
              {header.map((h, k) => (
                <th
                  key={k}
                  className={cn(
                    "whitespace-nowrap px-2 py-1.5 font-medium",
                    k === 0 ? "sticky left-0 bg-muted text-left" : "text-center"
                  )}
                >
                  <Inline text={h} citations={citations} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => {
              const isFocus = focused.has(row[0]);
              return (
                <tr key={r} className={cn("border-t align-top", isFocus && "bg-primary/5")}>
                  {row.map((cell, k) =>
                    k === 0 ? (
                      <th
                        key={k}
                        scope="row"
                        className={cn(
                          "sticky left-0 whitespace-nowrap px-2 py-1.5 text-left font-medium",
                          isFocus ? "bg-muted font-semibold" : "bg-background"
                        )}
                      >
                        <Inline text={cell} citations={citations} />
                      </th>
                    ) : (
                      <td key={k} className={cn("px-2 py-1.5 text-center", cellTone(cell))}>
                        <Inline text={cell.replace(/^-(?=\s|\[|$)/, "–")} citations={citations} />
                      </td>
                    )
                  )}
                </tr>
              );
            })}
            {pending && (
              <tr className="border-t" aria-hidden="true">
                {header.map((_, k) => (
                  <td key={k} className="px-2 py-2">
                    <div
                      className={cn(
                        "h-2.5 animate-pulse rounded bg-muted",
                        k === 0 ? "w-16" : "mx-auto w-8"
                      )}
                    />
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/**
 * A run of citation markers — "[1]", "[1,3]", "[1], [3]" — with the space
 * before it. Rendered as one superscript ¹·³ instead of bulky bracketed links.
 */
// Up to two digits: the PD-L1 cut-off table cites 10 sources, and "[10]" showed as text.
const CITE_RUN = /(\s*\[\d{1,2}(?:,\s*\d{1,2})*\](?:\s*,?\s*\[\d{1,2}(?:,\s*\d{1,2})*\])*)/g;

/**
 * Superscript citation numbers, each linking to its source. `relative` +
 * `top` raises them without `vertical-align: super`, which grew the line box
 * and pushed table-cell text down ("–" read as "_").
 */
function CiteSup({ cites }: { cites: AskResponse["citations"] }) {
  return (
    <sup className="relative -top-[0.45em] ml-px align-baseline text-[0.7em] leading-none">
      {cites.map((c, k) => (
        <span key={c.n}>
          {k > 0 && ","}
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${c.sourceLabel ? `${c.sourceLabel} · ` : ""}${c.title}`}
            className="font-medium text-primary hover:underline"
          >
            {c.n}
          </a>
        </span>
      ))}
    </sup>
  );
}

/** In-site links in a reply (see inlineLinks), opened in a new tab: page names the guide or small talk point to. */
function SiteLinks({ text }: { text: string }) {
  return (
    <>
      {inlineLinks(text).map((p, j) =>
        p.href ? (
          // A new tab, like every other link in the card: same-tab navigation
          // would close the chat mid-conversation.
          <a
            key={j}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            {p.text}
          </a>
        ) : (
          p.text
        )
      )}
    </>
  );
}

/** `**bold**`, citation markers and in-site links; everything else is plain text. */
function Inline({ text, citations }: { text: string; citations: AskResponse["citations"] }) {
  return (
    <>
      {text.split(CITE_RUN).flatMap((part, i) => {
        if (i % 2 === 1) {
          const nums = [...new Set(part.match(/\d+/g)!.map(Number))];
          const cites = nums.map((n) => citations.find((c) => c.n === n));
          if (cites.every(Boolean)) {
            return [<CiteSup key={i} cites={cites as AskResponse["citations"]} />];
          }
          return [<span key={i}>{part}</span>];
        }
        return part.split(/(\*\*[^*]+\*\*)/g).map((seg, k) => {
          const bold = seg.match(/^\*\*([^*]+)\*\*$/);
          return bold ? (
            <strong key={`${i}-${k}`}>{bold[1]}</strong>
          ) : (
            <span key={`${i}-${k}`}>
              <SiteLinks text={seg} />
            </span>
          );
        });
      })}
    </>
  );
}

/** Paragraphs, bullet lists and Markdown tables, in the order the model wrote them. */
function AnswerText({
  text,
  citations,
  streaming = false,
}: {
  text: string;
  citations: AskResponse["citations"];
  streaming?: boolean;
}) {
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {parseAnswerBlocks(text, { streaming }).map((b, i) => {
        if (b.kind === "list") {
          return (
            <div key={i} className="space-y-0.5">
              {b.title && (
                <p className="text-xs font-semibold text-foreground/80">
                  <Inline text={b.title} citations={citations} />
                </p>
              )}
              {b.inline ? (
                // A panel of short items flows on one line: PAX8¹ · CAIX¹ · CD10¹ …
                <p className="leading-relaxed">
                  {b.items.map((item, k) => (
                    <span key={k}>
                      {/* Real spaces around the dot: without them the line has no
                          break opportunity and runs off the card. */}
                      {k > 0 && (
                        <>
                          {" "}
                          <span className="mx-0.5 text-muted-foreground/60">·</span>{" "}
                        </>
                      )}
                      <span className={item.length <= 30 ? "whitespace-nowrap" : undefined}>
                        <Inline text={item} citations={citations} />
                      </span>
                    </span>
                  ))}
                </p>
              ) : (
                // Compact bullets: a small muted dot and a narrow hanging
                // indent instead of list-disc's wide gutter, tighter leading
                // and gaps. Wrapped lines still align under the text.
                <ul className="space-y-0.5 leading-snug">
                  {b.items.map((item, k) => (
                    <li key={k} className="flex gap-2">
                      <span
                        aria-hidden
                        className="mt-[0.55em] size-1 shrink-0 rounded-full bg-muted-foreground/50"
                      />
                      <span className="min-w-0">
                        <Inline text={item} citations={citations} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }
        if (b.kind === "table") {
          return (
            <GridTable
              key={i}
              caption="Summary table — from the cited sources"
              header={b.header}
              rows={b.rows}
              citations={citations}
              pending={b.pending}
            />
          );
        }
        return (
          <p key={i}>
            <Inline text={b.text} citations={citations} />
          </p>
        );
      })}
    </div>
  );
}

interface HistoryEntry {
  id: string;
  question: string;
  result: AskResponse;
  createdAt: string;
  feedback?: -1 | 1 | null;
}

/**
 * A Mermaid flowchart, rendered on demand (the library loads only when an
 * answer has a diagram). Strict security level: labels are text, no HTML or
 * click handlers. A diagram that fails to render is simply left out.
 */
function Diagram({ code }: { code: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "neutral",
          fontFamily: "inherit",
          flowchart: { htmlLabels: false, useMaxWidth: true },
        });
        const out = await mermaid.render(`albright-diagram-${id}`, code);
        if (!cancelled) setSvg(out.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id]);
  if (failed) return null;
  return (
    <figure className="space-y-1">
      <figcaption className="text-[11px] font-medium text-muted-foreground">
        Diagram — drawn from the answer above
      </figcaption>
      {svg ? (
        <div
          className="overflow-x-auto rounded-lg border bg-background p-2 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          // Mermaid output at securityLevel "strict" (sanitised, no scripts or links).
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="h-32 animate-pulse rounded-lg border bg-muted/40" />
      )}
    </figure>
  );
}

/** Up to three library images, linked to full size, with their credit line. */
function ImageStrip({ images }: { images: Extract<AskVisual, { kind: "images" }>["images"] }) {
  return (
    <figure className="space-y-1">
      <figcaption className="text-[11px] font-medium text-muted-foreground">
        From the Pathology Bites image library
      </figcaption>
      <div className="grid grid-cols-3 gap-1.5">
        {images.map((im) => (
          <a
            key={im.url}
            href={im.url}
            target="_blank"
            rel="noopener noreferrer"
            title={im.credit ? `${im.alt} — ${im.credit}` : im.alt}
            className="group block overflow-hidden rounded-md border"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- library images on the image CDN */}
            <img
              src={im.url}
              alt={im.alt}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform group-hover:scale-105"
            />
          </a>
        ))}
      </div>
      {images.some((im) => im.credit) && (
        <p className="line-clamp-2 text-[10px] text-muted-foreground">
          {[...new Set(images.map((im) => im.credit).filter(Boolean))].join(" · ")}
        </p>
      )}
    </figure>
  );
}

/** A published figure as a link: its legend and the paper, never the image itself (publisher copyright). */
function FigureCard({ legend, href }: { legend: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block space-y-1 rounded-lg border p-2.5 text-xs transition-colors hover:border-primary/40 hover:bg-primary/5"
    >
      <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
        Published figure <ExternalLink className="h-3 w-3" />
      </span>
      <span className="line-clamp-3 text-foreground/80">{legend}</span>
    </a>
  );
}

function Visual({ visual }: { visual: AskVisual }) {
  if (visual.kind === "diagram") return <Diagram code={visual.code} />;
  if (visual.kind === "images") return <ImageStrip images={visual.images} />;
  return <FigureCard legend={visual.legend} href={visual.href} />;
}

/** "Helpful?" thumbs under a saved answer. */
function Feedback({
  value,
  onRate,
}: {
  value: -1 | 1 | null;
  onRate: (rating: -1 | 0 | 1) => void;
}) {
  const btn = (rating: -1 | 1, Icon: typeof ThumbsUp, label: string) => (
    <button
      type="button"
      aria-label={label}
      aria-pressed={value === rating}
      onClick={() => onRate(value === rating ? 0 : rating)}
      className={cn(
        "rounded p-2 transition-colors hover:bg-muted hover:text-foreground sm:p-1",
        value === rating ? "text-primary" : "text-muted-foreground"
      )}
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
  return (
    <div className="flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
      <span>{value ? "Thanks for the feedback" : "Helpful?"}</span>
      {btn(1, ThumbsUp, "Helpful")}
      {btn(-1, ThumbsDown, "Not helpful")}
    </div>
  );
}

/**
 * Recent questions saved to the user's account, shown when the card has no
 * answer on screen. Clicking one reopens its answer without asking again.
 * "Clear history" asks for a second click instead of a modal on top of the card.
 */
function RecentQuestions({
  entries,
  onPick,
  onClear,
}: {
  entries: HistoryEntry[];
  onPick: (e: HistoryEntry) => void;
  onClear: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  if (entries.length === 0) return null;
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">Recent questions</p>
        {confirming ? (
          <span className="flex gap-2 text-xs">
            <span className="text-muted-foreground">Clear all?</span>
            <button
              type="button"
              onClick={() => {
                setConfirming(false);
                onClear();
              }}
              className="-my-1 py-1 font-medium text-destructive hover:underline"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="-my-1 py-1 text-muted-foreground hover:underline"
            >
              Keep
            </button>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="-my-1 py-1 text-xs text-muted-foreground hover:text-foreground hover:underline"
          >
            Clear history
          </button>
        )}
      </div>
      <ul className="max-h-48 space-y-0.5 overflow-y-auto overscroll-contain">
        {entries.map((e) => (
          <li key={e.id}>
            <button
              type="button"
              onClick={() => onPick(e)}
              className="w-full truncate rounded-md px-2 py-2 text-left text-sm hover:bg-muted sm:py-1"
              title={e.question}
            >
              {e.question}
            </button>
          </li>
        ))}
      </ul>
      <p className="text-[10px] text-muted-foreground">Saved to your account.</p>
    </div>
  );
}

/**
 * Bottom-right "Ask a question" pill with Dr. Albright peeking over it. The pill is the card's
 * footer: opening grows the card up and out from the corner (no overlay, no
 * blur — the page stays usable), closing shrinks it back to the pill.
 */
/** Shown in place of the input once a signed-out visitor's free questions for today are used. */
function SignUpCard() {
  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-center">
      <p className="text-sm font-semibold">You&apos;ve used today&apos;s free questions</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Come back tomorrow, or sign up free for 50 questions a day, with your history saved.
      </p>
      <div className="mt-3 flex justify-center gap-2">
        <Link
          href="/signup"
          className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Sign up free
        </Link>
        <Link
          href="/login"
          className="rounded-full border px-4 py-1.5 text-sm font-medium hover:bg-muted"
        >
          Log in
        </Link>
      </div>
    </div>
  );
}

/**
 * variant "user" (dashboard): the member's account, history and ratings.
 * variant "public" (homepage): a few free questions for signed-out visitors,
 * counted down, then a sign-up card. A visitor who turns out to be signed in
 * gets the member experience.
 */
/**
 * Where the answer will go, while there is nothing to read yet. Wordless on
 * purpose: on a slow minute the first word can be 20-30 s away, and an empty
 * card over a list of sources reads as broken.
 */
function ThinkingDots() {
  return (
    <div role="status" className="flex h-6 items-center gap-1.5 px-1">
      <span className="sr-only">Dr. Albright is thinking</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          style={{ animationDelay: `${i * 160}ms` }}
          className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60 motion-reduce:animate-pulse"
        />
      ))}
    </div>
  );
}

export function AskAlbrightLauncher({ variant = "user" }: { variant?: "user" | "public" }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<PublicStatus | null>(null);
  /** Anonymous teaser in effect (false once a public visitor turns out signed in). */
  const anon = variant === "public" && !status?.signedIn;
  const remaining = anon ? (status?.remaining ?? null) : null;
  const outOfFree = anon && remaining === 0;
  const honeypot = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AskResponse | null>(null);
  const [history, setHistory] = useState<HistoryEntry[] | null>(null);
  const [hovered, setHovered] = useState(false);
  const [justAnswered, setJustAnswered] = useState(false);
  /** The question the answer on screen belongs to. */
  const [answeredQuestion, setAnsweredQuestion] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const containerRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLSpanElement>(null);
  const place = useAlbrightPlace(containerRef, figureRef);
  const left = place.side === "left";
  const tucked = place.tucked && !open;
  // Tucked, he waits out of sight and now and then peeks his head in as a
  // reminder; hovering or focusing the edge tab brings the peek on demand.
  const [timedPeek, setTimedPeek] = useState(false);
  const [tabFocused, setTabFocused] = useState(false);
  useEffect(() => {
    setTimedPeek(false);
    if (!tucked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hide: ReturnType<typeof setTimeout> | undefined;
    const every = setInterval(() => {
      setTimedPeek(true);
      hide = setTimeout(() => setTimedPeek(false), PEEK_MS);
    }, PEEK_EVERY_MS);
    return () => {
      clearInterval(every);
      clearTimeout(hide);
    };
  }, [tucked]);
  const peeking = tucked && (hovered || tabFocused || timedPeek);
  const viewport = useVisibleViewport(open);
  // Keyboard up: drop the seated figure (~140px) so the answer keeps the room.
  const keyboardUp = (viewport?.keyboard ?? 0) > 80;
  // Room for the scrolling body: the visible height less the pill, the edge
  // gaps and, while shown, the figure above the card.
  const bodyMaxHeight = viewport
    ? `min(70vh, 640px, ${Math.max(160, viewport.height - (keyboardUp ? 88 : 224))}px)`
    : undefined;

  useEffect(() => {
    if (!open || isCoarsePointer()) return;
    const t = setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // History is fetched once, as soon as the user reaches for the pill (hover,
  // focus) — and opening waits for it, so the card grows once to its final
  // size instead of opening and then jumping when "Recent questions" lands.
  // On the homepage the same moment fetches the free-question status instead
  // (which also issues the visitor cookie the public POST needs); a signed-in
  // visitor then gets their history like on the dashboard.
  const historyLoad = useRef<Promise<void> | null>(null);
  // One question at a time. The request in flight, from submit until its
  // stream ends: `loading` alone is not enough, because it clears when the
  // sources arrive, long before the answer does on a slow minute. A second
  // question sent in that gap streamed into the same card, and whichever
  // finished last won (Nov 2026: a new question showing the previous answer).
  const inFlight = useRef<AbortController | null>(null);
  const loadHistory = useCallback(() => {
    const fetchHistory = () =>
      fetch("/api/user/ask-albright/history?limit=20")
        .then((r) => (r.ok ? r.json() : { entries: [] }))
        .then((d: { entries?: HistoryEntry[] }) => setHistory(d.entries ?? []))
        .catch(() => setHistory([]));
    historyLoad.current ??=
      variant === "user"
        ? fetchHistory()
        : fetch("/api/public/ask-albright", { cache: "no-store" })
            .then((r) => (r.ok ? (r.json() as Promise<PublicStatus>) : null))
            .then((st) => {
              if (st) setStatus(st);
              return st?.signedIn ? fetchHistory() : setHistory([]);
            })
            .catch(() => setHistory([]));
    return historyLoad.current;
  }, [variant]);

  if (pathname && HIDDEN.some((re) => re.test(pathname))) return null;

  async function clearAll() {
    const res = await fetch("/api/user/ask-albright/history", { method: "DELETE" });
    if (res.ok) setHistory([]);
  }

  // A question already answered isn't sent again: the one on screen can't be
  // re-submitted, and one from history is reopened from history. (The server
  // also answers repeats from history, as a backstop.)
  /** A question is out and its answer is not complete yet. */
  const busy = loading || !!result?.streaming;

  /** Nothing to read yet: before the sources, and between them and the first word. */
  const waiting = loading || (!!result?.streaming && !result.answer && !result.drawing);

  const isShowing = (q: string) =>
    !!result && !!answeredQuestion && normalizeQuestion(q) === normalizeQuestion(answeredQuestion);

  const cancelInFlight = () => {
    inFlight.current?.abort();
    inFlight.current = null;
    setLoading(false);
  };

  async function ask(text: string = question) {
    const q = text.trim();
    if (q.length < 2 || inFlight.current || isShowing(q) || outOfFree) return;
    const saved = history?.find((e) => normalizeQuestion(e.question) === normalizeQuestion(q));
    if (saved) {
      setQuestion(saved.question);
      setAnsweredQuestion(saved.question);
      setResult({
        ...saved.result,
        repeated: true,
        historyId: saved.id,
        feedback: saved.feedback ?? null,
      });
      setError(null);
      return;
    }
    const ctl = new AbortController();
    inFlight.current = ctl;
    // False once this request was cancelled: nothing it does may reach the card.
    const live = () => inFlight.current === ctl;
    setQuestion(q);
    setLoading(true);
    setJustAnswered(false);
    setError(null);
    setResult(null);
    const finish = (data: AskResponse) => {
      setResult({ ...data, streaming: false, feedback: data.feedback ?? null });
      if (typeof data.remaining === "number") {
        const left = data.remaining;
        setStatus((st) => (st ? { ...st, remaining: left } : st));
      }
      setAnsweredQuestion(q);
      setJustAnswered(!data.repeated);
      if (data.historyId) {
        setHistory((h) => [
          {
            id: data.historyId!,
            question: q,
            result: data,
            createdAt: new Date().toISOString(),
            feedback: null,
          },
          ...(h ?? []).filter((e) => e.question !== q),
        ]);
      }
    };
    try {
      if (anon) await loadHistory(); // the visitor cookie must be set first
      if (!live()) return;
      const res = await fetch(anon ? "/api/public/ask-albright" : "/api/user/ask-albright", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/x-ndjson" },
        body: JSON.stringify(
          anon ? { question: q, referral_source: honeypot.current?.value ?? "" } : { question: q }
        ),
        signal: ctl.signal,
      });
      // Errors, limits and repeats come back as plain JSON; fresh answers stream.
      if (!(res.headers.get("content-type") ?? "").includes("ndjson")) {
        const data = await res.json().catch(() => ({}));
        if (!live()) return;
        if (!res.ok) {
          // Out of free questions: the sign-up card replaces the input.
          if (anon && ["visitor", "ip", "global"].includes(data.reason)) {
            setStatus((st) => (st ? { ...st, remaining: 0 } : st));
          }
          setError(data.error ?? "Something went wrong. Try again.");
          return;
        }
        finish({ ...(data as AskResponse), historyId: data.historyId ?? null });
        return;
      }
      let raw = "";
      let ended = false;
      for await (const ev of ndjson(res)) {
        if (!live()) return;
        if (ev.type === "meta") {
          raw = "";
          setLoading(false);
          setResult({
            answer: "",
            sourceLabel: ev.sourceLabel as string,
            cached: false,
            citations: ev.citations as AskResponse["citations"],
            tables: ev.tables as AskTable[],
            streaming: true,
            visual: ev.visual as AskVisual | undefined,
          });
        } else if (ev.type === "delta" || ev.type === "reset") {
          raw = ev.type === "reset" ? "" : raw + (ev.text as string);
          const shown = streamingText(raw);
          const drawing = /```/.test(raw);
          setResult((r) => (r ? { ...r, answer: shown, drawing } : r));
        } else if (ev.type === "done") {
          ended = true;
          finish(ev as unknown as AskResponse);
        } else if (ev.type === "error") {
          ended = true;
          setResult(null);
          setError((ev.error as string) ?? "Something went wrong. Try again.");
        }
      }
      // The stream ended without an answer or an error: don't leave the card
      // waiting on text that will never come.
      if (live() && !ended) {
        setResult(null);
        setError("Dr. Albright couldn't answer that right now");
      }
    } catch {
      if (live()) {
        setResult(null);
        setError("Network error. Try again.");
      }
    } finally {
      if (live()) {
        inFlight.current = null;
        setLoading(false);
      }
    }
  }

  async function rate(rating: -1 | 0 | 1) {
    const id = result?.historyId;
    if (!id) return;
    const value = rating === 0 ? null : rating;
    setResult((r) => (r ? { ...r, feedback: value } : r));
    setHistory((h) => (h ?? []).map((e) => (e.id === id ? { ...e, feedback: value } : e)));
    await fetch("/api/user/ask-albright/history", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, rating }),
    }).catch(() => {});
  }

  async function newQuestion() {
    if (!open) {
      // Don't grow until history is here (but never hang on a slow network).
      await Promise.race([loadHistory(), new Promise((r) => setTimeout(r, 800))]);
    }
    cancelInFlight();
    setOpen(true);
    setJustAnswered(false);
    setAnsweredQuestion(null);
    setQuestion("");
    setResult(null);
    setError(null);
    if (!isCoarsePointer()) inputRef.current?.focus();
  }

  // Tables need room: widen the card for them, up to ~600px. Long lines
  // (long bullets, long answers) get a middle width; short answers stay compact.
  const blocks = result ? parseAnswerBlocks(result.answer, { streaming: result.streaming }) : [];
  const hasTable =
    !!result && ((result.tables?.length ?? 0) > 0 || blocks.some((b) => b.kind === "table"));
  const longLines = !hasTable && hasLongLines(blocks);

  const barButton =
    "flex h-full w-full items-center justify-center text-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary";

  return (
    <div
      ref={containerRef}
      className={cn(
        "group/albright fixed z-40 flex flex-col",
        left ? "items-start" : "items-end",
        // Tucked, only the edge tab (and the head while it peeks) takes clicks.
        tucked && "pointer-events-none"
      )}
      onMouseEnter={() => {
        setHovered(true);
        void loadHistory();
      }}
      onFocus={() => void loadHistory()}
      onMouseLeave={() => setHovered(false)}
      style={{
        // Open, he comes down to the bottom so the card has the height it needs.
        bottom: open ? ALBRIGHT_EDGE : place.bottom,
        // Tucked, flush with the edge; on the left, past the dashboard rail.
        ...(left
          ? { left: place.railInset + (tucked ? 0 : ALBRIGHT_EDGE) }
          : { right: tucked ? 0 : ALBRIGHT_EDGE }),
        marginBottom: "env(safe-area-inset-bottom)",
        [left ? "marginLeft" : "marginRight"]: `env(safe-area-inset-${place.side})`,
        transition: place.still ? "none" : "bottom 300ms ease-out",
        // Sit on top of the on-screen keyboard instead of behind it.
        transform: keyboardUp ? `translateY(-${viewport!.keyboard}px)` : undefined,
      }}
    >
      {/* Seated on the card's top edge (AlbrightAvatar, inline seated figure);
          the last few px tuck behind the card so the cut reads as him sitting
          on it. */}
      <button
        type="button"
        onClick={() => {
          if (place.consumeDrag()) return;
          if (place.tucked) return place.setTucked(false);
          return open ? close() : void newQuestion();
        }}
        {...(open || tucked ? {} : place.dragHandlers)}
        aria-label={
          place.tucked
            ? "Bring Dr. Albright back"
            : open
              ? "Close Ask Dr. Albright"
              : "Ask Dr. Albright (drag to move)"
        }
        className={cn(
          "relative z-0 -mb-[10px] transition-[margin,transform] duration-[260ms] ease-[cubic-bezier(0.34,1.45,0.64,1)] focus-visible:outline-none motion-reduce:transition-none",
          // (160 pill - 72 avatar) / 2: centred over the pill; flush when tucked
          tucked ? "m-0" : left ? (open ? "ml-8" : "ml-[44px]") : open ? "mr-8" : "mr-[44px]",
          !open && "touch-none select-none",
          !open && !tucked && (place.dragging ? "cursor-grabbing" : "cursor-grab"),
          // Tucked: tilted past the edge, head toward the page; he slides in just
          // far enough for his face to lean round the edge while peeking.
          tucked && "duration-500",
          tucked && (peeking ? "pointer-events-auto cursor-pointer" : "invisible"),
          keyboardUp && "hidden"
        )}
        style={
          tucked
            ? {
                // His pipe and arm are on his left; on the right edge he is mirrored so
                // they point past the edge and only hair and eyes come round it.
                transform: `translateX(${(left ? -1 : 1) * (peeking ? PEEK_SHIFT_PX : TUCK_PX)}px) rotate(${(left ? 1 : -1) * PEEK_TILT_DEG}deg)${left ? "" : " scaleX(-1)"}`,
                // Shown at once on the way in; hidden only once the slide out is done.
                transition: peeking
                  ? "transform 500ms ease-out"
                  : "transform 500ms ease-out, visibility 0s linear 500ms",
              }
            : undefined
        }
      >
        <span
          ref={figureRef}
          className="block origin-bottom"
          style={
            tucked ? { maskImage: HEAD_ONLY_MASK, WebkitMaskImage: HEAD_ONLY_MASK } : undefined
          }
        >
          <AlbrightAvatar
            mood={waiting ? "thinking" : justAnswered ? "done" : "idle"}
            hovered={hovered}
            quiet={tucked}
            // On the left edge he faces the page, and talks on his right.
            mirrored={left && !tucked}
          />
        </span>
      </button>

      {/* Tucked: a little round chip with his face, half tucked into the edge.
          Hover or focus it and he peeks round the edge; click and he comes back. */}
      {tucked && (
        <button
          type="button"
          onClick={() => place.setTucked(false)}
          onFocus={() => setTabFocused(true)}
          onBlur={() => setTabFocused(false)}
          aria-label="Bring Dr. Albright back"
          title="Dr. Albright"
          className={cn(
            "pointer-events-auto absolute bottom-[50px] h-10 w-10 overflow-hidden rounded-full border bg-background shadow-md",
            "transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            left
              ? "left-0 -translate-x-[18%] hover:translate-x-0.5 focus-visible:translate-x-0.5"
              : "right-0 translate-x-[18%] hover:-translate-x-0.5 focus-visible:-translate-x-0.5",
            // Out of his way while he peeks.
            peeking && "scale-75 opacity-0"
          )}
        >
          {/* His face, centred: the seated figure scaled down and shifted so
              eyes and moustache sit in the middle of the chip. */}
          <span
            aria-hidden
            className={cn(
              // His face sits a third of the way across the figure; facing the
              // page (mirrored on the left), that puts it at the chip's centre.
              "absolute top-[-24px] block h-[62px] w-[30px]",
              left ? "left-0" : "right-0"
            )}
          >
            <DrAlbrightFigure className={cn("h-full w-full", left && "-scale-x-100")} />
          </span>
        </button>
      )}

      {/* Tuck him away: shown on hover or focus (always faintly on touch). */}
      {!open && !place.tucked && (
        <button
          type="button"
          onClick={() => place.setTucked(true)}
          aria-label="Tuck Dr. Albright away"
          title="Tuck away"
          className={cn(
            "absolute bottom-[42px] z-20 flex h-6 w-6 items-center justify-center rounded-full border bg-background text-muted-foreground shadow-sm transition-opacity hover:text-foreground focus-visible:opacity-100",
            "opacity-0 group-hover/albright:opacity-100 [@media(pointer:coarse)]:opacity-70",
            left ? "-left-2" : "-right-2"
          )}
        >
          {left ? (
            <ChevronLeft className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>
      )}

      <div
        role="dialog"
        aria-label="Ask Dr. Albright"
        className={cn(
          // Opens quick with a little spring past full width.
          "relative z-10 overflow-hidden rounded-[28px] border bg-background shadow-xl transition-[width] duration-[260ms] ease-[cubic-bezier(0.34,1.45,0.64,1)] motion-reduce:transition-none",
          tucked && "hidden",
          // From md up the dashboard sidebar is a fixed 16rem rail (when
          // expanded) on the left: never let the card grow under it.
          !open
            ? "w-[160px]"
            : hasTable
              ? "w-[min(600px,calc(100vw-2rem))]"
              : longLines
                ? "w-[min(500px,calc(100vw-2rem))]"
                : "w-[min(400px,calc(100vw-2rem))]",
          open && variant === "user" && hasTable && "md:w-[min(600px,calc(100vw-18rem))]",
          open && variant === "user" && longLines && "md:w-[min(500px,calc(100vw-18rem))]",
          open &&
            variant === "user" &&
            !hasTable &&
            !longLines &&
            "md:w-[min(400px,calc(100vw-18rem))]"
        )}
      >
        {/* Body: grid-rows 0fr→1fr animates height without measuring it. */}
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-[260ms] ease-[cubic-bezier(0.34,1.45,0.64,1)] motion-reduce:transition-none",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              className="flex max-h-[min(70vh,640px)] flex-col gap-3 overflow-y-auto overscroll-contain px-4 pb-2 pt-6"
              style={bodyMaxHeight ? { maxHeight: bodyMaxHeight } : undefined}
            >
              {/* Title row, then the subtitle on its own full-width line (it
                  must stay one line; beside the close button it wouldn't fit). */}
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold">Ask Dr. Albright</p>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="-mr-1.5 -mt-1.5 rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground sm:-mr-0 sm:-mt-0.5 sm:p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground sm:truncate">
                  Cited answers from PathOutlines, PubMed, WHO &amp; Pathology Bites
                </p>
                {anon && remaining !== null && !result && remaining > 0 && (
                  <p className="mt-1 text-xs font-medium text-primary">
                    {remaining === status?.limit
                      ? `Try ${plural(remaining)} a day — no account needed`
                      : `You have ${plural(remaining)} left today`}
                  </p>
                )}
                {anon && !outOfFree && !result && (
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Questions are kept anonymously to improve answers. Don&apos;t include patient
                    details.{" "}
                    <Link href="/privacy" className="underline underline-offset-2">
                      Privacy
                    </Link>
                  </p>
                )}
              </div>

              {outOfFree && !result && <SignUpCard />}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void ask();
                }}
                className={cn("relative", outOfFree && "hidden")}
              >
                {anon && (
                  // Honeypot: off-screen and skipped by keyboard and screen
                  // readers; only form-filling bots put anything in it.
                  <input
                    ref={honeypot}
                    type="text"
                    name="referral_source"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -left-[9999px] h-px w-px opacity-0"
                  />
                )}
                <textarea
                  ref={inputRef}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value.slice(0, MAX_QUESTION_CHARS))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void ask();
                    }
                  }}
                  placeholder="Which stains separate chromophobe RCC from oncocytoma?"
                  rows={2}
                  enterKeyHint="send"
                  maxLength={MAX_QUESTION_CHARS}
                  aria-label="Your question"
                  className="w-full resize-none rounded-2xl border bg-muted/40 py-2.5 pl-3 pr-12 text-base placeholder:text-sm sm:text-sm:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <button
                  type="submit"
                  disabled={busy || question.trim().length < 5 || isShowing(question)}
                  aria-label="Ask"
                  className="absolute bottom-3 right-2 rounded-full bg-primary p-2 text-primary-foreground sm:p-1.5 transition-opacity disabled:opacity-40"
                >
                  {busy ? (
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                  ) : (
                    <SendHorizontal className="h-4 w-4" />
                  )}
                </button>
              </form>

              {error && !outOfFree && <p className="text-sm text-destructive">{error}</p>}

              {!result && !loading && !error && history && (
                <RecentQuestions
                  entries={history}
                  onPick={(e) => {
                    setQuestion(e.question);
                    setAnsweredQuestion(e.question);
                    setResult({ ...e.result, historyId: e.id, feedback: e.feedback ?? null });
                  }}
                  onClear={() => void clearAll()}
                />
              )}

              {waiting && !result && <ThinkingDots />}

              {result && (
                <div className="space-y-2.5">
                  {result.repeated && (
                    <p className="text-xs text-muted-foreground">
                      You asked this before — here&apos;s the saved answer.
                    </p>
                  )}
                  {waiting ? (
                    <ThinkingDots />
                  ) : (
                    <AnswerText
                      text={result.answer}
                      citations={result.citations}
                      streaming={result.streaming}
                    />
                  )}
                  {result.streaming && result.drawing && !result.visual && (
                    <div className="flex h-24 items-center justify-center rounded-lg border bg-muted/40 text-xs text-muted-foreground animate-pulse">
                      Drawing diagram…
                    </div>
                  )}
                  {result.visual && <Visual visual={result.visual} />}
                  {result.tables?.map((t) => {
                    const src = result.citations.find((c) => c.n === t.n);
                    return (
                      <GridTable
                        key={`${t.n}-${t.headers.join()}`}
                        caption={
                          <>
                            Full IHC panel from{" "}
                            <a
                              href={src?.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              source {t.n} ({src?.sourceLabel ?? "source"}
                              {src ? ` · ${src.title}` : ""})
                            </a>{" "}
                            — rebuilt from the page text; check against the original
                          </>
                        }
                        header={["", ...t.headers]}
                        rows={t.rows.map((r) => [r.name, ...r.cells])}
                        focus={t.focusRows}
                        citations={result.citations}
                      />
                    );
                  })}
                  {(result.followUps?.length ?? 0) > 0 && !outOfFree && (
                    <div
                      className="flex flex-wrap gap-1.5"
                      aria-label="Suggested follow-up questions"
                    >
                      {result.followUps!.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => void ask(f)}
                          className="rounded-full border bg-background px-3 py-1.5 text-left text-xs sm:px-2.5 sm:py-1 text-foreground/80 transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  )}
                  {result.citations.length > 0 && (
                    <>
                      <p className="pt-1 text-[11px] font-medium text-muted-foreground">Sources</p>
                      <ol className="-mt-1.5 space-y-1">
                        {result.citations.map((c) => (
                          <li key={c.n} className="text-xs">
                            <a
                              href={c.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-start gap-1 text-muted-foreground hover:text-primary hover:underline"
                            >
                              <span className="font-medium tabular-nums">{c.n}.</span>
                              <span className="line-clamp-1">
                                {c.sourceLabel && (
                                  <span className="text-foreground/70">{c.sourceLabel} · </span>
                                )}
                                {c.title}
                              </span>
                              <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                  {!result.streaming && result.historyId && !result.scope && (
                    <Feedback value={result.feedback ?? null} onRate={(r) => void rate(r)} />
                  )}
                  {anon && !result.streaming && typeof result.remaining === "number" && (
                    <p className="rounded-lg bg-primary/5 px-3 py-2 text-xs text-foreground/80">
                      {result.remaining > 0 ? (
                        <>
                          You have <span className="font-semibold">{plural(result.remaining)}</span>{" "}
                          left today.{" "}
                          <Link href="/signup" className="font-medium text-primary hover:underline">
                            Sign up free
                          </Link>{" "}
                          for 50 a day.
                        </>
                      ) : (
                        <>
                          That was your last free question today —{" "}
                          <span className="font-semibold">0 left</span>.{" "}
                          <Link href="/signup" className="font-medium text-primary hover:underline">
                            Sign up free
                          </Link>{" "}
                          for 50 a day.
                        </>
                      )}
                    </p>
                  )}
                  <p className="mt-3 truncate border-t pt-2.5 text-center text-[10px] text-muted-foreground">
                    Dr. Albright can make mistakes. Check the sources; not for diagnostic use.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* The pill: always visible, becomes the card's footer when open. */}
        <div className={cn("flex h-14 items-center", open && "border-t")}>
          {open && outOfFree ? (
            <Link href="/signup" className={cn(barButton, "text-sm font-medium text-primary")}>
              Sign up for more questions
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => void newQuestion()}
              className={cn(barButton, "text-sm font-medium")}
            >
              {open && (result || error) ? "New question" : "Ask a question"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
