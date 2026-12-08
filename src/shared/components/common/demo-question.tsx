// src/shared/components/common/demo-question.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import QuestionSkeleton from "./skeletons/demo-question-skeleton";
import DemoQuestionError from "./demo-question-error";
import { QuestionCard } from "./question-card";
import { useDemoQuestions } from "@/shared/hooks/use-demo-questions";

export default function DemoQuestion() {
  const { currentQuestion, loading, refreshQuestion, error } = useDemoQuestions();
  const [shouldScrollToTop, setShouldScrollToTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle scrolling when loading completes and we have a new question
  useEffect(() => {
    if (!loading && currentQuestion && shouldScrollToTop && containerRef.current) {
      // Get the element's position and scroll to slightly above it
      const elementTop = containerRef.current.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementTop - 60; // 60px above the element

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      setShouldScrollToTop(false);
    }
  }, [loading, currentQuestion, shouldScrollToTop]);

  const resetQuestion = () => {
    setShouldScrollToTop(true); // Set flag to scroll after question loads
    refreshQuestion();
  };

  if (loading) return <QuestionSkeleton />;

  if (error && !currentQuestion) {
    return <DemoQuestionError message={error} onRetry={refreshQuestion} />;
  }

  if (!currentQuestion) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="text-lg font-medium mb-2">❌ No Question Available</div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>loading: {loading.toString()}</div>
              <div>currentQuestion: {currentQuestion ? "exists" : "null"}</div>
              <div>error: {error || "none"}</div>
            </div>
            <Button onClick={refreshQuestion} className="mt-4">
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full max-w-4xl mx-auto"
      style={{ minHeight: "600px" }} // Consistent minimum height
    >
      <QuestionCard question={currentQuestion} onNext={resetQuestion} />
    </div>
  );
}
