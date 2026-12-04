// src/app/(dashboard)/dashboard/performance/page.tsx
"use client";

import { useState, useEffect } from "react";

import { PerformanceAnalytics } from "@/features/user/dashboard/components";
import {
  PerformanceLoading,
  CategoryPerformanceCard,
} from "@/features/user/performance/components";
import {
  PerformanceTimelineChart,
  CategoryRadarChart,
  ActivityHeatmap,
} from "@/features/user/performance/components/interactive-charts";
import { PageHeader } from "@/shared/components/ui/page-header";
import { ContentGrid, PageContainer } from "@/shared/components/ui/page-layout";
import { useUnifiedData } from "@/shared/hooks/use-unified-data";
import { ScrollReveal } from "@/shared/components/common";
import { useHydrated } from "@/shared/hooks/use-hydrated";

interface DashboardStats {
  performance?: {
    userPercentile: number;
    peerRank: number;
    totalUsers: number;
    completedQuizzes: number;
    wsiAnswered: number;
    isRanked: boolean;
    subjectsForImprovement: Array<{
      name: string;
      score: number;
      attempts: number;
    }>;
    subjectsMastered: Array<{
      name: string;
      score: number;
      attempts: number;
    }>;
    overallScore: number;
  };
}

export default function PerformancePage() {
  const { data: unifiedData, isLoading } = useUnifiedData();
  // SWR cache is restored from localStorage on the client: render the loading
  // state until hydrated so the first client render matches the server's.
  const hydrated = useHydrated();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    if (!unifiedData) return;

    // Transform unified API response to match component expectations
    setStats({
      performance: {
        userPercentile: unifiedData.summary.userPercentile,
        peerRank: unifiedData.summary.peerRank,
        totalUsers: unifiedData.summary.totalUsers,
        completedQuizzes: unifiedData.summary.completedQuizzes,
        wsiAnswered: unifiedData.summary.wsiAnswered ?? 0,
        isRanked: unifiedData.summary.isRanked ?? unifiedData.summary.completedQuizzes >= 3,
        subjectsForImprovement: unifiedData.subjects.needsImprovement,
        subjectsMastered: unifiedData.subjects.mastered,
        overallScore: unifiedData.summary.overallScore,
      },
    });
  }, [unifiedData]);

  if (isLoading || !hydrated) {
    return <PerformanceLoading />;
  }

  if (!stats?.performance) {
    return (
      <PageContainer>
        <PageHeader
          title="Performance Analytics"
          description="No performance data available yet. Start taking quizzes to see your analytics!"
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Performance Analytics"
        description="Detailed insights into your learning progress and areas for improvement."
      />

      {/* Performance Overview Cards */}
      <ScrollReveal animation="fade-up">
        <PerformanceAnalytics data={stats.performance} />
      </ScrollReveal>

      {/* Interactive Charts - All data from single API call */}
      <ScrollReveal animation="fade-up">
        <ContentGrid>
          <PerformanceTimelineChart data={unifiedData?.timeline || []} loading={isLoading} />
          <CategoryRadarChart
            data={
              unifiedData?.categories.map((cat) => ({
                category_name: cat.category_name,
                accuracy: cat.accuracy,
              })) || []
            }
            loading={isLoading}
          />
        </ContentGrid>
      </ScrollReveal>

      <ScrollReveal animation="fade-up">
        <ActivityHeatmap
          data={unifiedData?.heatmap.data || []}
          stats={unifiedData?.heatmap.stats || null}
          loading={isLoading}
        />
      </ScrollReveal>

      {/* Detailed Category Breakdown */}
      <ScrollReveal animation="fade-up">
        <CategoryPerformanceCard categoryDetails={unifiedData?.categories || []} />
      </ScrollReveal>
    </PageContainer>
  );
}
