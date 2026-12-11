"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { Button } from "@/shared/components/ui/button";
import { SectionCard } from "@/shared/components/ui/page-layout";
import { AlertCircle, RefreshCw, Loader2, Highlighter } from "lucide-react";
import { WSIQuestionViewer } from "./wsi-question-viewer";
import { LoadingNote, OptionsSkeleton, StemSkeleton } from "./wsi-loading-parts";
import { isViewerSupported } from "@/shared/utils/domain/repository";
import { toast } from "@/shared/utils/ui/toast";
import { WsiFullscreenShell } from "./wsi-fullscreen-shell";
import { FakeSelectionHighlight } from "@/shared/components/common/fake-selection-highlight";
import { SlideViewerModal } from "@/shared/components/common/slide-viewer-modal";
import { useAllVirtualSlides } from "@/shared/hooks/use-client-virtual-slides";

// Import client-side hook for WSI question generation
import {
  useWSIQuestionGenerator,
  type GeneratedQuestion,
  type WsiAnswerMode,
} from "@/shared/hooks/use-wsi-question-generator";

// Import the canonical VirtualSlide interface
import { VirtualSlide } from "@/shared/types/virtual-slides";
import { log } from "@/shared/utils/logging";
import { useCacheHelpers } from "@/shared/hooks/use-cache-helpers";
import {
  LOADING_MESSAGES,
  categoriesWithoutKinds,
  ensureWSIRepository,
  extractCategories,
} from "./wsi-question-generator-utils";
import { WSIGeneratorSkeleton } from "./wsi-generator-skeleton";
import { WSIGeneratorControls } from "./wsi-generator-controls";
import { WSISlideCredits } from "./wsi-slide-credits";
import { WSIAnswerOptions } from "./wsi-answer-options";
import { WSIExplanation } from "./wsi-explanation";
import { WSITypedAnswer, type TypedAnswerResult } from "./wsi-typed-answer";
import {
  DEFAULT_WSI_KINDS,
  WSI_QUESTION_KINDS,
  WSI_KINDS_STORAGE_KEY,
  type WsiQuestionKind,
} from "@/features/user/wsi-questions/utils/wsi-question-kinds";
import {
  hydrateWsiLayout,
  setWsiLayout,
  useWsiLayout,
} from "@/features/user/wsi-questions/utils/wsi-layout";

const WSI_ANSWER_MODE_STORAGE_KEY = "wsi-answer-mode";
/** Typed answers come in rounds of this many slides, with a score at the end. */
export const TYPED_ROUND_SIZE = 10;
const TYPED_KINDS: WsiQuestionKind[] = ["diagnosis"];

interface WSIQuestionGeneratorProps {
  className?: string;
  showCategoryFilter?: boolean;
  compact?: boolean;
}

/** One string per prefetch scope; sorted so toggle ORDER never counts as a change. */
function scopeKey(category: string, kinds: WsiQuestionKind[], mode: WsiAnswerMode): string {
  return `${mode}|${category}|${[...kinds].sort().join(",")}`;
}

export function WSIQuestionGenerator({
  className = "",
  showCategoryFilter = true,
  compact: _compact = false,
}: WSIQuestionGeneratorProps) {
  // Use the new client-side hook for WSI question generation
  const {
    generateQuestion,
    isGenerating,
    error,
    clearError,
    isWSIDataLoading,
    isReady,
    pendingSlide,
    startPrefetch,
  } = useWSIQuestionGenerator();
  // Provider-scoped invalidation (useSWRConfig().mutate under the hood) — the
  // global `mutate` from "swr" would be a silent no-op against our cache.
  const { invalidateUnifiedData } = useCacheHelpers();

  const [currentQuestion, setCurrentQuestion] = useState<GeneratedQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  // Highlight → look-up: select a term in the stem/explanation to open Google Images, the Slide
  // Search, or the in-house WSI viewer inline. Corpus loads lazily (module + HTTP cached).
  const allSlides = useAllVirtualSlides();
  const [lookupSlide, setLookupSlide] = useState<VirtualSlide | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  // A set, not one choice: mixed practice is the normal case. Persisted, because
  // it is a standing preference like the layout, not part of a question.
  const [questionKinds, setQuestionKinds] = useState<WsiQuestionKind[]>(DEFAULT_WSI_KINDS);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WSI_KINDS_STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as unknown) : null;
      const valid = Array.isArray(parsed)
        ? parsed.filter((k): k is WsiQuestionKind =>
            WSI_QUESTION_KINDS.some((known) => known.id === k)
          )
        : [];
      if (valid.length) setQuestionKinds(valid);
    } catch {
      // Bad JSON or no storage — the default set is fine.
    }
  }, []);
  // Multiple choice, or the slide alone with a typed diagnosis. Persisted like
  // the kinds, for the same reason.
  const [answerMode, setAnswerMode] = useState<WsiAnswerMode>("choice");
  // The first question waits for this, so a reader who left typed answers on
  // does not open on a multiple-choice question.
  const [answerModeHydrated, setAnswerModeHydrated] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem(WSI_ANSWER_MODE_STORAGE_KEY) === "typed") {
        setAnswerMode("typed");
      }
    } catch {
      // No storage — multiple choice it is.
    }
    setAnswerModeHydrated(true);
  }, []);
  // Typed answers are diagnosis only, whatever the kind chips say.
  const effectiveKinds = answerMode === "typed" ? TYPED_KINDS : questionKinds;
  // Graded typed answers in the current round. Client-side only: the score is
  // for the reader, and each answer is already recorded on its own event.
  const [typedRound, setTypedRound] = useState({ answered: 0, correct: 0 });
  const changeKinds = useCallback((next: WsiQuestionKind[]) => {
    setQuestionKinds(next);
    try {
      window.localStorage.setItem(WSI_KINDS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private browsing — the preference just won't persist.
    }
  }, []);
  // Layout is a reading preference, not question state, and the page needs the
  // same answer (it drops its heading and asks the shell to collapse), so it
  // lives in a module store rather than here. Persisting is the store's job.
  const layout = useWsiLayout();
  useEffect(hydrateWsiLayout, []);
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);
  const [currentLoadingMessage, setCurrentLoadingMessage] = useState("");
  const [_loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // Which request the reader is actually waiting for. Disabling the picker mid
  // generation closes the common path, but a keyboard-driven change or a toggle
  // can still overlap — and whichever request resolves LAST would otherwise set
  // the question, regardless of which one the reader asked for.
  const requestToken = useRef(0);

  /**
   * How long a category or question-kind choice has to hold still before it is
   * worth generating for.
   *
   * `requestToken` already discards a superseded question — but it discards it
   * AFTER the model has produced it, so the guard sits downstream of the cost.
   * Six generations were once launched inside four seconds by someone clicking
   * through five categories; every one was paid for, none was ever shown, and
   * together they exhausted the 30 RPM on the fast provider and pushed the
   * questions that WERE wanted onto the 16-second fallback.
   *
   * A trailing delay is the only guard that helps, because it is the only one
   * upstream of the request. Aborting in flight would not help: the server walks
   * the whole model chain in one invocation, so the work is already committed by
   * the time the client changes its mind.
   *
   * 900ms, chosen against the real timings rather than by feel. Replaying the
   * observed burst through a trailing debounce: 600ms cuts 8 generations to 6,
   * 1000ms cuts them to 4, and 1500ms gains nothing further. So the useful
   * window is about a second, and anything past that is only latency.
   *
   * It costs the reader nothing noticeable: generation itself runs 5-16s, so a
   * further 0.9s before it starts is inside the noise of the wait it precedes.
   *
   * This HALVES the burst, it does not remove it. Several of those requests
   * launched inside the same second as each other, and second-resolution
   * timestamps cannot say whether that was two clicks or one interaction firing
   * twice. If the residue persists in wsi_question_events, that is the next
   * thing to chase — with millisecond data this time.
   */
  const SCOPE_SETTLE_MS = 900;
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelPendingScopeChange = useCallback(() => {
    if (settleTimer.current) {
      clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
  }, []);
  // A timer that outlives the component would generate against a dead one.
  useEffect(() => cancelPendingScopeChange, [cancelPendingScopeChange]);
  const loadingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Extract categories directly from client-side WSI data (like virtual slides page)
  const { wsiData } = useWSIQuestionGenerator();

  useEffect(() => {
    if (!showCategoryFilter || !wsiData) return;
    setAvailableCategories(extractCategories(wsiData));
  }, [showCategoryFilter, wsiData]);

  // Categories the enabled question types cannot draw from. Computed with the
  // same renderability rule the generator uses, so the picker and the pool agree.
  const unavailableCategories = useMemo(
    () =>
      wsiData
        ? categoriesWithoutKinds(wsiData, effectiveKinds, (slide) =>
            Boolean(slide.tileSourceUrl || isViewerSupported(slide.repository || ""))
          )
        : [],
    [wsiData, effectiveKinds]
  );

  const generateNewQuestion = useCallback(
    async (categoryOverride?: string, modeOverride?: WsiAnswerMode) => {
      setSlideUnavailable(null);
      setSlideRetry(0);
      // Scroll to the main content section (bottom of hero) immediately when button is clicked
      const contentSection = document.getElementById("wsi-content");
      if (contentSection) {
        contentSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Reset state for new question generation
      setSelectedOption(null);
      setIsAnswered(false);
      setShowExplanation(false);
      clearError();

      // The override exists because a category change has to generate with the
      // category the reader JUST picked: setState has not committed yet when the
      // handler runs, so reading state here would use the previous one.
      const category = categoryOverride ?? selectedCategory;
      const mode = modeOverride ?? answerMode;
      const token = ++requestToken.current;

      try {
        const question = await generateQuestion(
          category === "all" ? undefined : category,
          mode === "typed" ? TYPED_KINDS : questionKinds,
          mode
        );

        // Ensure the WSI has the repository field (in case the API response doesn't include it)
        const questionWithRepository: GeneratedQuestion = question.wsi
          ? {
              ...question,
              wsi: ensureWSIRepository(question.wsi),
            }
          : question;

        // A superseded request drops its result on the floor.
        if (token !== requestToken.current) {
          log.debug("[WSI Generator] Discarding a superseded question");
          return;
        }
        setCurrentQuestion(questionWithRepository);
      } catch (err) {
        log.error("Error generating question:", err);
        // Error state is managed by the hook
      }
    },
    [generateQuestion, selectedCategory, questionKinds, answerMode, clearError]
  );

  const prefetchedCategory = useRef<string | null>(null);

  // A failed REFRESH must not cost the reader the question they were working on.
  // The error branch below takes over the whole view, which is right when there
  // is nothing to show — and wrong when a slide and question are already on
  // screen: three failed attempts would clear the case mid-read.
  useEffect(() => {
    if (!error || !currentQuestion) return;
    const rateLimited = /429|too many requests|rate limit/i.test(error);
    toast.error(
      rateLimited
        ? "Couldn't fetch a new question — the AI service is rate limited. Try again shortly."
        : "Couldn't fetch a new question. Your current one is still here.",
      { duration: 6000 }
    );
    clearError();
  }, [error, currentQuestion, clearError]);

  // A question whose slide will not load is unanswerable, and the reader should
  // not have to work out that the blank frame is the problem. Rare — the pool is
  // filtered to openable slides — but a tile host can be down at read time.
  // The last slide shown, so the pending → question hand-off cannot fall through
  // a render with neither set. Read where `activeSlide` is derived, below; up
  // here only because hooks cannot live past the early returns.
  const lastSlide = useRef<VirtualSlide | null>(null);

  const [slideUnavailable, setSlideUnavailable] = useState<string | null>(null);
  const handleSlideUnavailable = useCallback((message: string) => {
    setSlideUnavailable(message);
  }, []);

  // Bumped to remount the viewer against the same slide. Retrying the SLIDE is
  // free; asking for another question spends an AI call, and the model chain is
  // the scarce resource here — so the cheap fix leads, and the question the
  // reader already has is preserved. The remembered view is keyed by slide id,
  // so a retry comes back to the same field.
  const [slideRetry, setSlideRetry] = useState(0);
  const retrySlide = useCallback(() => {
    setSlideUnavailable(null);
    setSlideRetry((n) => n + 1);
  }, []);

  // Callers that are just "generate another" (buttons, Try Again) must not pass
  // their click event in as a category.
  // An explicit "New question" is not a scope change and must not wait behind
  // one: drop any pending settle and go now.
  const newQuestion = useCallback(() => {
    cancelPendingScopeChange();
    // Past the end of a typed round, the next slide starts the next round.
    if (answerMode === "typed") {
      setTypedRound((r) => (r.answered >= TYPED_ROUND_SIZE ? { answered: 0, correct: 0 } : r));
    }
    return generateNewQuestion();
  }, [generateNewQuestion, cancelPendingScopeChange, answerMode]);

  const newTypedRound = useCallback(() => {
    cancelPendingScopeChange();
    setTypedRound({ answered: 0, correct: 0 });
    return generateNewQuestion();
  }, [generateNewQuestion, cancelPendingScopeChange]);

  const handleTypedGraded = useCallback((result: TypedAnswerResult) => {
    setIsAnswered(true);
    setTypedRound((r) => ({
      answered: r.answered + 1,
      correct: r.correct + (result.wasCorrect ? 1 : 0),
    }));
  }, []);

  // Changing the category should show a question from it right away — asking the
  // reader to then press New question is a second step for something they have
  // already asked for. "All categories" is excluded: it is the state you pass
  // through on the way somewhere else, and refreshing there discards the question
  // on screen for no gain.
  const changeCategory = useCallback(
    (next: string) => {
      // The selection itself is applied at once — the control must feel live
      // even though the generation behind it waits.
      setSelectedCategory(next);
      cancelPendingScopeChange();
      if (next === "all") return;
      // Claim the prefetch scope so the effect below sees no change and stays
      // quiet: this generation already warms the next one.
      prefetchedCategory.current = scopeKey(next, effectiveKinds, answerMode);
      settleTimer.current = setTimeout(() => {
        settleTimer.current = null;
        void generateNewQuestion(next);
      }, SCOPE_SETTLE_MS);
    },
    [generateNewQuestion, effectiveKinds, answerMode, cancelPendingScopeChange]
  );

  // Switching between choices and typed answers always wants a question in the
  // new mode: the one on screen was built for the other.
  const changeAnswerMode = useCallback(
    (next: WsiAnswerMode) => {
      setAnswerMode(next);
      try {
        window.localStorage.setItem(WSI_ANSWER_MODE_STORAGE_KEY, next);
      } catch {
        // Private browsing — the preference just won't persist.
      }
      setTypedRound({ answered: 0, correct: 0 });
      cancelPendingScopeChange();
      prefetchedCategory.current = scopeKey(
        selectedCategory,
        next === "typed" ? TYPED_KINDS : questionKinds,
        next
      );
      settleTimer.current = setTimeout(() => {
        settleTimer.current = null;
        void generateNewQuestion(undefined, next);
      }, SCOPE_SETTLE_MS);
    },
    [generateNewQuestion, selectedCategory, questionKinds, cancelPendingScopeChange]
  );

  // Auto-generate first question on component mount - use ref to prevent infinite loops
  const hasAutoGenerated = useRef(false);

  // The pending prefetch is keyed by category, so switching categories throws it
  // away and the next question pays full latency. Start warming the new category
  // as soon as the user picks it — by the time they hit "New question" it is
  // usually ready.
  //
  // Only on an actual change: on mount this would race the auto-generate below
  // (which has not set isGenerating yet in the same commit) and fire two
  // concurrent generations, doubling the opening burst against a 5 RPM limit.

  // Sorted so the effect doesn't refire when only the toggle ORDER changed.
  const prefetchScope = scopeKey(selectedCategory, effectiveKinds, answerMode);
  useEffect(() => {
    if (!isReady || isWSIDataLoading) return;
    if (prefetchedCategory.current === null) {
      // adopt the initial value, don't act on it
      prefetchedCategory.current = prefetchScope;
      return;
    }
    if (prefetchedCategory.current === prefetchScope) return;
    prefetchedCategory.current = prefetchScope;
    // Settled the same way, for the same reason: toggling question kinds reaches
    // the chain through here, and three toggles in a row are three generations
    // for the two scopes nobody stayed on.
    const t = setTimeout(
      () =>
        startPrefetch(
          selectedCategory === "all" ? undefined : selectedCategory,
          effectiveKinds,
          answerMode
        ),
      SCOPE_SETTLE_MS
    );
    return () => clearTimeout(t);
  }, [
    prefetchScope,
    selectedCategory,
    effectiveKinds,
    answerMode,
    isReady,
    isWSIDataLoading,
    startPrefetch,
  ]);

  useEffect(() => {
    // Only auto-generate if:
    // 1. We haven't auto-generated yet
    // 2. No current question exists
    // 3. Not currently generating
    // 4. No error state
    // 5. WSI data is ready (not loading and has data)
    if (
      answerModeHydrated &&
      !hasAutoGenerated.current &&
      !currentQuestion &&
      !isGenerating &&
      !error &&
      isReady &&
      !isWSIDataLoading
    ) {
      hasAutoGenerated.current = true;
      generateNewQuestion();
    }
  }, [
    answerModeHydrated,
    currentQuestion,
    isGenerating,
    error,
    isReady,
    isWSIDataLoading,
    generateNewQuestion,
  ]);

  // Cycle through loading messages while generating
  useEffect(() => {
    if (isGenerating) {
      // Set initial message
      const initialIndex = Math.floor(Math.random() * LOADING_MESSAGES.length);
      setLoadingMessageIndex(initialIndex);
      setCurrentLoadingMessage(LOADING_MESSAGES[initialIndex]);

      // Cycle through messages every 2 seconds for better visibility
      loadingIntervalRef.current = setInterval(() => {
        setLoadingMessageIndex((prev) => {
          const nextIndex = (prev + 1) % LOADING_MESSAGES.length;
          setCurrentLoadingMessage(LOADING_MESSAGES[nextIndex]);
          return nextIndex;
        });
      }, 2000);
    } else {
      // Clear interval when not loading
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
        loadingIntervalRef.current = null;
      }
    }

    // Cleanup on unmount
    return () => {
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
      }
    };
  }, [isGenerating]);

  const handleOptionClick = (optionId: string) => {
    if (!isAnswered) {
      setSelectedOption(optionId);
      setIsAnswered(true);
      // Short delay before showing explanation for animation
      setTimeout(() => setShowExplanation(true), 300);

      /* Report the outcome against this generation. Fire-and-forget on purpose:
       * the answer is already on screen, and a failed analytics POST must never
       * surface to the reader or block the explanation. */
      const eventId = currentQuestion?.metadata?.event_id;
      if (eventId) {
        const wasCorrect =
          currentQuestion?.question.options.find((o) => o.id === optionId)?.is_correct === true;
        void fetch("/api/user/wsi-questions/answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event_id: eventId, was_correct: wasCorrect }),
        })
          // WSI answers count toward the dashboard's overall score, percentile
          // and rank, so mark the cached dashboard data stale. A plain
          // mutate("user-data") clears SWR's 30-min dedupe marker; no
          // useUnifiedData hook is mounted on this page, so nothing is fetched
          // now — the next dashboard mount refetches. (revalidate:false would
          // leave the marker, and a dashboard visit inside 30 min would reuse
          // the old request and SWR would then discard its result.)
          .then((res) => (res.ok ? invalidateUnifiedData() : undefined))
          .catch(() => {});
      }
    }
  };

  if (error && !currentQuestion) {
    return (
      <div className={`space-y-4 ${className}`}>
        <SectionCard className="w-full" contentClassName="text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-destructive" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-destructive">Error Loading Question</p>
            <p className="text-sm text-muted-foreground">{error}</p>
          </div>
          <Button onClick={newQuestion} disabled={isGenerating}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </SectionCard>
      </div>
    );
  }

  // Built above the early returns: the generating state renders the same bar,
  // so the controls do not jump or reset between states.
  const controls = (
    <WSIGeneratorControls
      showCategoryFilter={showCategoryFilter}
      availableCategories={availableCategories}
      unavailableCategories={unavailableCategories}
      selectedCategory={selectedCategory}
      onCategoryChange={changeCategory}
      questionKinds={questionKinds}
      onQuestionKindsChange={changeKinds}
      answerMode={answerMode}
      onAnswerModeChange={changeAnswerMode}
      layout={layout}
      onLayoutChange={setWsiLayout}
      isGenerating={isGenerating}
      onNewQuestion={newQuestion}
      compact={layout === "fullscreen"}
    />
  );

  // The slide on screen, whichever phase we are in. While a question is being
  // written this is the pending slide (so its tiles load during generation
  // rather than after it); once the question lands it is the question's own —
  // the same object, so the viewer below never remounts on that transition.
  //
  // The third fallback closes a one-render gap between the two. They are owned
  // by different components and written in different microtasks: the hook clears
  // `pendingSlide` in its `finally`, and only then does the awaiting handler here
  // set `currentQuestion`. React batches those two today, so the gap never
  // commits — but that is a scheduling detail, not a guarantee, and if it ever
  // commits the viewer unmounts and every tile reloads. Holding the last slide
  // makes the hand-off structural instead of a bet on batching.
  const activeSlide = currentQuestion?.wsi ?? pendingSlide ?? lastSlide.current;
  // Derived, idempotent, and never read before it is written in the same render,
  // so assigning during render is safe here.
  lastSlide.current = activeSlide ?? null;

  // No slide at all yet: the corpus is still loading, or a prefetched question
  // is resolving without having published one.
  if (!activeSlide && (isGenerating || isWSIDataLoading)) {
    return (
      <WSIGeneratorSkeleton
        className={className}
        controls={controls}
        layout={layout}
        isWSIDataLoading={isWSIDataLoading}
        currentLoadingMessage={currentLoadingMessage}
      />
    );
  }

  // Nothing at all to show: no slide and no question, and nothing in flight.
  if (!activeSlide) {
    return (
      <div className={`w-full max-w-4xl mx-auto ${className}`} style={{ minHeight: "600px" }}>
        <SectionCard
          className="h-full"
          contentClassName="flex items-center justify-center py-12 sm:py-12"
        >
          <div className="space-y-2 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium">Initializing WSI Question Generator...</p>
            <p className="text-xs text-muted-foreground">Preparing your pathology challenge</p>
          </div>
        </SectionCard>
      </div>
    );
  }

  // Safety check to ensure we have a valid question structure
  if (currentQuestion && (!currentQuestion.wsi || !currentQuestion.question)) {
    return (
      <div className={`w-full max-w-4xl mx-auto ${className}`} style={{ minHeight: "600px" }}>
        <SectionCard
          className="h-full"
          contentClassName="flex items-center justify-center py-12 sm:py-12"
        >
          <div className="space-y-2 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-destructive" />
            <p className="text-sm font-medium text-destructive">Invalid question data</p>
            <p className="text-xs text-muted-foreground">Please try generating a new question</p>
            <Button onClick={newQuestion} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </div>
        </SectionCard>
      </div>
    );
  }

  // The remaining pieces are shared by both layouts so the two can't drift apart.
  const stem = !currentQuestion ? null : (
    <FakeSelectionHighlight allSlides={allSlides} onViewSlide={setLookupSlide}>
      <div className="text-sm leading-relaxed text-foreground/90">
        {currentQuestion.question.stem}
      </div>
    </FakeSelectionHighlight>
  );

  const typedQuestion = currentQuestion?.metadata?.answer_mode === "typed";

  const options = !currentQuestion ? null : typedQuestion ? (
    <WSITypedAnswer
      // A fresh box per question, so nothing typed carries over.
      key={currentQuestion.id}
      eventId={currentQuestion.metadata.event_id}
      onGraded={handleTypedGraded}
      onNext={newQuestion}
      onNewRound={newTypedRound}
      round={{
        position: isAnswered ? typedRound.answered : typedRound.answered + 1,
        size: TYPED_ROUND_SIZE,
        correct: typedRound.correct,
      }}
      isGenerating={isGenerating}
      allSlides={allSlides}
      onViewSlide={setLookupSlide}
    />
  ) : (
    <WSIAnswerOptions
      options={currentQuestion.question.options}
      selectedOption={selectedOption}
      isAnswered={isAnswered}
      onOptionClick={handleOptionClick}
      allSlides={allSlides}
      onViewSlide={setLookupSlide}
    />
  );

  // Typed questions carry their own reveal inside the answer box.
  const explanation = isAnswered && currentQuestion && !typedQuestion && (
    <WSIExplanation
      question={currentQuestion.question}
      metadata={currentQuestion.metadata}
      isGenerating={isGenerating}
      showExplanation={showExplanation}
      onNewQuestion={newQuestion}
      allSlides={allSlides}
      onViewSlide={setLookupSlide}
    />
  );

  const highlightHint = (
    <div data-no-highlight className="flex justify-center pt-1 pointer-coarse:hidden">
      <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-gradient-to-r from-primary/15 to-primary/5 px-3.5 py-1.5 text-xs text-primary shadow-sm">
        <Highlighter className="h-4 w-4 shrink-0" />
        <span>
          <strong className="font-semibold">Highlight</strong> any term to{" "}
          <strong className="font-semibold">search images</strong> or{" "}
          <strong className="font-semibold">view an example slide</strong>
        </span>
      </span>
    </div>
  );

  // Written once and used by both layouts, so the element — and therefore the
  // OpenSeadragon instance — is identical across the generating/answered
  // transition. Keyed on the slide, so a NEW slide does remount.
  const viewer = (
    <WSIQuestionViewer
      key={`${activeSlide.id}:${slideRetry}`}
      slide={activeSlide}
      fillHeight={layout === "fullscreen"}
      onUnavailable={handleSlideUnavailable}
    />
  );

  const unavailableNotice = slideUnavailable ? (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800">
      <span>{slideUnavailable} The question needs it.</span>
      <span className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={retrySlide}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Retry slide
        </Button>
        <Button size="sm" variant="ghost" onClick={newQuestion} disabled={isGenerating}>
          Another question
        </Button>
      </span>
    </div>
  ) : null;

  // While the question is still being written, the panel holds its skeleton and
  // the rotating note; the slide beside it is already live.
  const panel = currentQuestion ? (
    <>
      {unavailableNotice}
      {stem}
      {options}
      {explanation}
      <WSISlideCredits wsi={activeSlide} />
    </>
  ) : (
    <>
      <LoadingNote currentLoadingMessage={currentLoadingMessage} compact />
      <StemSkeleton />
      <OptionsSkeleton />
      <WSISlideCredits wsi={activeSlide} />
    </>
  );

  if (layout === "fullscreen") {
    return (
      <WsiFullscreenShell className={className} controls={controls} viewer={viewer} panel={panel}>
        <SlideViewerModal slide={lookupSlide} onClose={() => setLookupSlide(null)} />
      </WsiFullscreenShell>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-4xl mx-auto ${className}`}
      style={{ minHeight: "600px" }}
    >
      {controls}

      <SectionCard className="h-full">
        {currentQuestion ? (
          stem
        ) : (
          <>
            <LoadingNote currentLoadingMessage={currentLoadingMessage} compact />
            <StemSkeleton />
          </>
        )}

        {/* WSI Viewer — not selectable */}
        <div className="w-full">
          {viewer}
          <WSISlideCredits wsi={activeSlide} />
        </div>

        {unavailableNotice}
        {currentQuestion ? options : <OptionsSkeleton />}
        {explanation}
        {currentQuestion ? highlightHint : null}
        <SlideViewerModal slide={lookupSlide} onClose={() => setLookupSlide(null)} />
      </SectionCard>
    </div>
  );
}
