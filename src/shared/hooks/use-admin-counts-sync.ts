"use client";

import { useEffect } from "react";
import { useSWRConfig } from "swr";
import { ADMIN_COUNTS_CHANGED } from "@/shared/utils/events/admin-counts";

// SWR keys that hold an alert count: the sidebar badges, the Inquiries tab and the
// admin dashboard (stats and recent activity).
function isAdminCountKey(key: unknown): boolean {
  const name = Array.isArray(key) ? key[0] : key;
  return (
    typeof name === "string" &&
    (name.startsWith("pending-inquiries-count") ||
      name.startsWith("pending-question-counts") ||
      name.startsWith("dashboard-"))
  );
}

/** Mount once. Uses the provider's own mutate: the global one misses our SWR cache. */
export function useAdminCountsSync(): void {
  const { mutate } = useSWRConfig();

  useEffect(() => {
    // For a page that is not mounted (the dashboard, usually) this also clears the
    // 30 s deduping window, so it refetches when the user navigates back to it.
    const refresh = () => void mutate(isAdminCountKey);
    window.addEventListener(ADMIN_COUNTS_CHANGED, refresh);
    return () => window.removeEventListener(ADMIN_COUNTS_CHANGED, refresh);
  }, [mutate]);
}
