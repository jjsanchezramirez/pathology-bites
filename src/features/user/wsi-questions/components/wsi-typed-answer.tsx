"use client";

/**
 * The typed-answer box for slide questions: the reader sees only the slide and
 * writes the diagnosis. Grading is the server's (POST /answer with typed_text),
 * so the accepted answer never reaches the page before it is graded.
 *
 * Three things the box adds over a plain input:
 *
 *   * Autocomplete over the knowledge-base entity list, once four characters are
 *     in. It lists every entity, not this slide's, so it narrows spelling without
 *     narrowing the answer.
 *   * "Did you mean": a misspelling the server cannot place comes back as a few
 *     near names. Picking one grades that name; "Keep what I wrote" grades the
 *     text as typed.
 *   * "Show answer": grades an empty answer, which records the question as seen
 *     and not right, and reveals the key.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { CheckCircle2, Eye, Info, Loader2, RefreshCw, Search, XCircle } from "lucide-react";
import { FakeSelectionHighlight } from "@/shared/components/common/fake-selection-highlight";
import { VirtualSlide } from "@/shared/types/virtual-slides";
import { buildTextIndex, rankIndexed, type TextIndex } from "@/features/public/tools/ihc/search";
import { cn } from "@/shared/utils";
import {
  TYPED_AUTOCOMPLETE_MIN_CHARS,
  type TypedSuggestion,
  type TypedVerdict,
} from "@/features/user/wsi-questions/utils/wsi-typed-answer";

/** Most characters the server accepts for a typed answer. */
const TYPED_TEXT_MAX = 200;
const AUTOCOMPLETE_LIMIT = 8;

interface LexiconItem {
  id: string;
  name: string;
  aliases: string[];
}

/*
 * The entity list, loaded once per page and shared by every question. A failed
 * load is not cached: the box still works without autocomplete, and the next
 * question tries again.
 */
let lexiconPromise: Promise<TextIndex<LexiconItem>> | null = null;
function loadLexiconIndex(): Promise<TextIndex<LexiconItem>> {
  if (!lexiconPromise) {
    lexiconPromise = fetch("/api/user/wsi-questions/typed-lexicon")
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.success || !Array.isArray(data.items)) {
          throw new Error("Could not load the entity list.");
        }
        return buildTextIndex(data.items as LexiconItem[]);
      })
      .catch((e) => {
        lexiconPromise = null;
        throw e;
      });
  }
  return lexiconPromise;
}

/** For tests: forget the loaded list. */
export function resetTypedLexiconIndex() {
  lexiconPromise = null;
}

export interface TypedAnswerResult {
  verdict: TypedVerdict;
  wasCorrect: boolean;
  /** What the reader wrote, as sent. Empty when they asked to see the answer. */
  typed: string;
  /** The lexicon entity their answer matched, when it matched one. */
  matchedName: string | null;
  answer: {
    display: string;
    accepted: string[];
    explanation: string;
    teachingPoint: string;
    references: string[];
  };
}

export interface TypedRound {
  /** 1-based position of this question in the round. */
  position: number;
  size: number;
  /** Correct answers so far, including this question once it is graded. */
  correct: number;
}

interface WSITypedAnswerProps {
  eventId: string | null | undefined;
  onGraded: (result: TypedAnswerResult) => void;
  onNext: () => void;
  onNewRound: () => void;
  round: TypedRound;
  isGenerating: boolean;
  allSlides: VirtualSlide[];
  onViewSlide: (slide: VirtualSlide) => void;
}

const VERDICT_COPY: Record<TypedVerdict, { title: string; tone: "good" | "near" | "bad" }> = {
  correct: { title: "Correct", tone: "good" },
  too_general: { title: "Right family, be more specific", tone: "near" },
  wrong: { title: "Not quite", tone: "bad" },
  unrecognized: { title: "We didn't recognize that diagnosis", tone: "bad" },
  empty: { title: "Here's the answer", tone: "near" },
};

export function WSITypedAnswer({
  eventId,
  onGraded,
  onNext,
  onNewRound,
  round,
  isGenerating,
  allSlides,
  onViewSlide,
}: WSITypedAnswerProps) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState<TextIndex<LexiconItem> | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<TypedSuggestion[] | null>(null);
  const [result, setResult] = useState<TypedAnswerResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    loadLexiconIndex()
      .then((ix) => live && setIndex(ix))
      .catch(() => {
        // No autocomplete; typing and grading still work.
      });
    return () => {
      live = false;
    };
  }, []);

  // A mouse-and-keyboard reader came to type: put the cursor in the box. On a
  // phone that would throw the keyboard over the slide before it is looked at.
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const matches = useMemo(() => {
    if (!index || text.trim().length < TYPED_AUTOCOMPLETE_MIN_CHARS) return [];
    return rankIndexed(text, index, { limit: AUTOCOMPLETE_LIMIT });
  }, [index, text]);
  const listOpen = open && matches.length > 0 && !result && !submitting;

  useEffect(() => setActive(0), [text]);

  const grade = useCallback(
    async (typed: string, confirmed: boolean) => {
      if (!eventId) {
        setError("This question can't be checked right now. Try another slide.");
        return;
      }
      setSubmitting(true);
      setError(null);
      setOpen(false);
      try {
        const res = await fetch("/api/user/wsi-questions/answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event_id: eventId, typed_text: typed, confirmed }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.success) {
          setError(
            res.status === 503
              ? "Typed answers are not available right now."
              : "Couldn't check your answer. Try again."
          );
          return;
        }
        if (data.status === "suggest" && Array.isArray(data.suggestions)) {
          setSuggestions(data.suggestions as TypedSuggestion[]);
          return;
        }
        const graded: TypedAnswerResult = {
          verdict: data.verdict as TypedVerdict,
          wasCorrect: data.was_correct === true,
          typed,
          matchedName: (data.matched_name as string | null | undefined) ?? null,
          answer: data.answer,
        };
        setSuggestions(null);
        setResult(graded);
        onGraded(graded);
      } catch {
        setError("Couldn't check your answer. Try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [eventId, onGraded]
  );

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const typed = text.trim();
    if (!typed || submitting || result) return;
    void grade(typed, false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!listOpen) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, matches.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      // Enter on a highlighted row fills the box; a second Enter submits.
      const item = matches[active];
      if (item) {
        e.preventDefault();
        setText(item.name);
        setOpen(false);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const last = round.position >= round.size;

  return (
    <div className="space-y-3">
      {!result && (
        <form onSubmit={submit} className="space-y-2" data-no-highlight="">
          <label htmlFor="wsi-typed-answer" className="text-sm font-medium">
            What is the diagnosis?
          </label>
          <div ref={boxRef} className="relative">
            <div className="flex items-center gap-2 rounded-md border bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <input
                id="wsi-typed-answer"
                ref={inputRef}
                value={text}
                maxLength={TYPED_TEXT_MAX}
                autoComplete="off"
                spellCheck={false}
                disabled={submitting}
                onChange={(e) => {
                  setText(e.target.value);
                  setSuggestions(null);
                  setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                placeholder="Type a diagnosis"
                role="combobox"
                aria-expanded={listOpen}
                aria-controls="wsi-typed-listbox"
                aria-autocomplete="list"
                aria-activedescendant={listOpen ? `wsi-typed-option-${active}` : undefined}
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            {listOpen && (
              <ul
                id="wsi-typed-listbox"
                role="listbox"
                className="absolute z-20 mt-1 max-h-72 w-full overflow-y-auto rounded-md border bg-popover shadow-lg"
              >
                {matches.map((item, i) => (
                  <li
                    key={item.id}
                    id={`wsi-typed-option-${i}`}
                    role="option"
                    aria-selected={i === active}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => {
                        setText(item.name);
                        setOpen(false);
                        inputRef.current?.focus();
                      }}
                      className={cn(
                        "w-full px-3 py-2 text-left text-sm",
                        i === active && "bg-accent"
                      )}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {suggestions && suggestions.length > 0 && (
            <div className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
              <p className="mb-2 font-medium">Did you mean…</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <Button
                    key={`${s.conceptId}:${s.name}`}
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={submitting}
                    onClick={() => {
                      setText(s.name);
                      void grade(s.name, true);
                    }}
                  >
                    {s.name}
                    {s.preferred && (
                      <span className="ml-1 text-xs text-muted-foreground">({s.preferred})</span>
                    )}
                  </Button>
                ))}
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={submitting}
                  onClick={() => void grade(text.trim(), true)}
                >
                  Keep what I wrote
                </Button>
              </div>
            </div>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">
              Slide {round.position} of {round.size}
            </span>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={submitting}
                onClick={() => void grade("", true)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Show answer
              </Button>
              <Button type="submit" size="sm" disabled={submitting || !text.trim()}>
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit
              </Button>
            </div>
          </div>
        </form>
      )}

      {result && (
        <TypedReveal
          result={result}
          round={round}
          last={last}
          isGenerating={isGenerating}
          onNext={onNext}
          onNewRound={onNewRound}
          allSlides={allSlides}
          onViewSlide={onViewSlide}
        />
      )}
    </div>
  );
}

function TypedReveal({
  result,
  round,
  last,
  isGenerating,
  onNext,
  onNewRound,
  allSlides,
  onViewSlide,
}: {
  result: TypedAnswerResult;
  round: TypedRound;
  last: boolean;
  isGenerating: boolean;
  onNext: () => void;
  onNewRound: () => void;
  allSlides: VirtualSlide[];
  onViewSlide: (slide: VirtualSlide) => void;
}) {
  const copy = VERDICT_COPY[result.verdict] ?? VERDICT_COPY.wrong;
  // Name the matched entity only when it adds something to what they typed.
  const named =
    !!result.matchedName && result.matchedName.toLowerCase() !== result.typed.toLowerCase();
  const others = result.answer.accepted.filter((n) => n !== result.answer.display).slice(0, 6);

  return (
    <div className="space-y-3">
      <div
        role="status"
        className={cn(
          "flex items-start gap-2 rounded-lg border p-3 text-sm",
          copy.tone === "good" &&
            "border-green-300 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950/40 dark:text-green-100",
          copy.tone === "near" &&
            "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100",
          copy.tone === "bad" &&
            "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100"
        )}
      >
        {copy.tone === "good" ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        ) : (
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        )}
        <div className="space-y-1">
          <p className="font-medium">{copy.title}</p>
          {result.typed && result.verdict !== "correct" && (
            <p>
              You wrote <span className="font-medium">{result.typed}</span>
              {result.verdict === "wrong"
                ? named
                  ? `, which is ${result.matchedName}, a different entity.`
                  : ", a different entity."
                : result.verdict === "too_general"
                  ? named
                    ? `, which is ${result.matchedName}. The slide shows a more specific diagnosis.`
                    : ". The slide shows a more specific diagnosis."
                  : "."}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-muted/50 p-2 text-xs sm:p-3 sm:text-sm">
        <FakeSelectionHighlight
          allSlides={allSlides}
          onViewSlide={onViewSlide}
          className="space-y-3 sm:space-y-4"
        >
          <div>
            <h4 className="mb-1 text-xs font-medium uppercase">Answer</h4>
            <p className="font-medium text-foreground">{result.answer.display}</p>
            {others.length > 0 && (
              <p className="mt-1 text-muted-foreground">Also accepted: {others.join(", ")}</p>
            )}
          </div>
          {result.answer.explanation && (
            <div>
              <h4 className="mb-1 text-xs font-medium uppercase">Explanation</h4>
              <div className="leading-relaxed text-muted-foreground">
                {result.answer.explanation}
              </div>
            </div>
          )}
          {result.answer.teachingPoint && (
            <div>
              <h4 className="mb-1 text-xs font-medium uppercase">Teaching Point</h4>
              <div className="leading-relaxed text-muted-foreground">
                {result.answer.teachingPoint}
              </div>
            </div>
          )}
          <div className="border-t pt-2" data-dx-skip>
            <div className="flex items-start gap-2 text-xs text-amber-700">
              <Info className="mt-0.5 h-3 w-3 flex-shrink-0" />
              <span>
                AI-generated content. May contain inaccuracies. Verify with authoritative sources.
              </span>
            </div>
          </div>
        </FakeSelectionHighlight>
      </div>

      {last ? (
        <div className="space-y-3 rounded-lg border p-3 text-center" data-no-highlight="">
          <p className="text-sm font-medium">Round complete</p>
          <p className="text-2xl font-semibold">
            {round.correct} of {round.size}
          </p>
          <Button onClick={onNewRound} disabled={isGenerating} size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Start a new round
          </Button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2" data-no-highlight="">
          <span className="text-xs text-muted-foreground">
            {round.correct} correct so far · slide {round.position} of {round.size}
          </span>
          <Button onClick={onNext} disabled={isGenerating} variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Next slide
          </Button>
        </div>
      )}
    </div>
  );
}
