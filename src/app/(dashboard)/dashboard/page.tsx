"use client";

import { useState, useEffect } from "react";
import { toast } from "@/shared/utils/ui/toast";
import {
  WelcomeMessage,
  V1ReleaseMessage,
  QuizScoreBugMessage,
  PerformanceAnalytics,
  StudentStatsCards,
  StudentStatsCardsLoading,
  StudentRecentActivity,
  StudentRecentActivityLoading,
  StudentQuickActions,
  StudentQuickActionsLoading,
} from "@/features/user/dashboard/components";
import { PageHeader } from "@/shared/components/ui/page-header";
import { ContentGrid, PageContainer } from "@/shared/components/ui/page-layout";
import { useAuthContext } from "@/features/auth/components/auth-provider";
import { useUserSettings } from "@/shared/hooks/use-user-settings";
import { PageErrorBoundary, FeatureErrorBoundary, ScrollReveal } from "@/shared/components/common";
import { useUnifiedData } from "@/shared/hooks/use-unified-data";
import { useDashboardTheme } from "@/shared/contexts/dashboard-theme-context";
// TUTORIAL: temporarily disabled — re-enable in a future deployment.
// import { SpotlightTour, type TutorialStep } from "@/shared/components/tutorial/tutorial-dialog";
// import { useTutorial } from "@/shared/hooks/use-tutorial";

// const DASHBOARD_TUTORIAL: TutorialStep[] = [
//   {
//     target: "nav-sidebar-toggle",
//     title: "Toggle Dashboard",
//     description: "Collapse or expand the sidebar. On mobile, this opens the navigation drawer.",
//     side: "bottom",
//   },
//   {
//     target: "nav-font-size",
//     title: "Theme",
//     description: "Adjust the text size for comfortable reading.",
//     side: "bottom",
//   },
//   {
//     target: "nav-theme-toggle",
//     title: "Dark / Light Mode",
//     description: "Switch between light and dark themes. Your preference is saved automatically.",
//     side: "bottom",
//   },
//   {
//     target: "nav-notifications",
//     title: "Notifications",
//     description: "System updates, achievement alerts, and important announcements appear here.",
//     side: "bottom",
//   },
//   {
//     target: "nav-profile",
//     title: "Your Profile",
//     description: "Access your profile settings, account preferences, and sign out from here.",
//     side: "left",
//   },
// ];

interface DashboardStats {
  // New meaningful categories
  allQuestions?: number;
  needsReview?: number;
  mastered?: number;
  unused?: number;
  completedQuestions: number;

  // Other stats
  averageScore: number;
  studyStreak: number;
  recentQuizzes: number;
  weeklyGoal: number;
  currentWeekProgress: number;
  recentActivity: Array<{
    id: string;
    type: string;
    title: string;
    description: string;
    timestamp: string;
    timeGroup?: string;
    score?: number;
    navigationUrl?: string;
  }>;

  // Performance analytics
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

export default function DashboardPage() {
  const { user } = useAuthContext();
  const { data: unifiedData } = useUnifiedData();
  const { data: userSettings } = useUserSettings();
  const { isTransitioning, setTransitioning } = useDashboardTheme();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  // TUTORIAL: temporarily disabled — re-enable in a future deployment.
  // const { showTutorial, completeTutorial } = useTutorial("dashboard");
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(false);
  const [showV1ReleaseMessage, setShowV1ReleaseMessage] = useState(false);
  const [showQuizScoreBugMessage, setShowQuizScoreBugMessage] = useState(false);
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(false);
  const [isReturningUser, setIsReturningUser] = useState(false);

  // Check for notification messages from SWR cache (no direct API calls)
  useEffect(() => {
    if (!user || !userSettings) return;

    const hasSeenWelcome = userSettings.ui_settings?.welcome_message_seen ?? false;
    setShowWelcomeMessage(!hasSeenWelcome);

    const hasDismissedV1 = userSettings.ui_settings?.v1_release_dismissed ?? false;
    setShowV1ReleaseMessage(!hasDismissedV1);

    const hasDismissedQuizBug = userSettings.ui_settings?.quiz_score_bug_dismissed ?? false;
    setShowQuizScoreBugMessage(!hasDismissedQuizBug);
  }, [user, userSettings]);

  // Fetch dashboard stats on component mount
  useEffect(() => {
    // Don't fetch until user is loaded
    if (!user) {
      return;
    }

    const fetchData = async () => {
      try {
        // Wait for unified data to load
        if (!unifiedData) return;

        // Use unified API data directly (all data is now in one call!)
        const mergedStats = {
          ...unifiedData.dashboard,
          completedQuestions: unifiedData.dashboard.completedQuestions || 0,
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
        };

        setStats(mergedStats);

        // Determine user status based on activity
        const isFirstTime = !showWelcomeMessage && mergedStats.recentQuizzes === 0;
        setIsFirstTimeUser(isFirstTime);

        // Check if user is returning after 7+ days (based on recent activity)
        const hasRecentActivity =
          mergedStats.recentActivity && mergedStats.recentActivity.length > 0;
        if (hasRecentActivity && !isFirstTime) {
          // If they have activity but the most recent is more than 7 days old
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

          // This is a simplified check - in a real implementation you'd parse the timestamp
          setIsReturningUser(!hasRecentActivity || mergedStats.recentQuizzes === 0);
        }
      } catch (error) {
        // Provide more specific error messages
        if (error instanceof Error) {
          if (error.message.includes("JSON")) {
            toast.error("Dashboard data format error. Please refresh the page.");
          } else if (error.message.includes("401") || error.message.includes("Unauthorized")) {
            toast.error("Please log in again to view your dashboard.");
          } else {
            toast.error(`Failed to load dashboard: ${error.message}`);
          }
        } else {
          toast.error("Failed to load dashboard data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, unifiedData, showWelcomeMessage]);

  // Clear transition flag when data is ready
  useEffect(() => {
    if (!loading && stats && isTransitioning) {
      // Small delay to ensure smooth transition
      const timer = setTimeout(() => {
        setTransitioning(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [loading, stats, isTransitioning, setTransitioning]);

  return (
    <PageErrorBoundary pageName="Dashboard" showHomeButton={false} showBackButton={false}>
      {/* TUTORIAL: temporarily disabled — re-enable in a future deployment.
      <SpotlightTour
        open={showTutorial && !loading && !!stats && !isTransitioning}
        onComplete={completeTutorial}
        steps={DASHBOARD_TUTORIAL}
      />
      */}
      <PageContainer>
        <PageHeader
          title="Dashboard"
          description={
            isFirstTimeUser
              ? "Nice to meet you! Let's get you started with a quick quiz."
              : isReturningUser
                ? "Good to see you again! Ready to pick up where you left off?"
                : "Welcome back! Ready to continue your learning journey?"
          }
        />

        {/* Welcome Message for First-Time Users */}
        {showWelcomeMessage && <WelcomeMessage onDismiss={() => setShowWelcomeMessage(false)} />}

        {/* V1.0 Release Announcement */}
        {showV1ReleaseMessage && (
          <V1ReleaseMessage onDismiss={() => setShowV1ReleaseMessage(false)} />
        )}

        {/* Apr 13 - May 12 Quiz Scoring Bug Apology */}
        {showQuizScoreBugMessage && (
          <QuizScoreBugMessage onDismiss={() => setShowQuizScoreBugMessage(false)} />
        )}

        {/* Show loading state for everything until data is ready or while transitioning */}
        {loading || !stats || isTransitioning ? (
          <>
            <StudentStatsCardsLoading />
            <ContentGrid className="lg:items-start">
              <StudentRecentActivityLoading />
              <StudentQuickActionsLoading />
            </ContentGrid>
          </>
        ) : (
          <>
            {/* Stats Cards */}
            <ScrollReveal animation="fade-up">
              <StudentStatsCards stats={stats} />
            </ScrollReveal>

            {/* Recent Activity Section */}
            <ScrollReveal animation="fade-up">
              <ContentGrid className="lg:items-start">
                <StudentRecentActivity activities={stats.recentActivity} />
                <StudentQuickActions />
              </ContentGrid>
            </ScrollReveal>

            {/* Performance Analytics */}
            {stats?.performance && (
              <ScrollReveal animation="fade-up">
                <FeatureErrorBoundary featureName="Performance Analytics">
                  <PerformanceAnalytics data={stats.performance} />
                </FeatureErrorBoundary>
              </ScrollReveal>
            )}
          </>
        )}
      </PageContainer>
    </PageErrorBoundary>
  );
}
