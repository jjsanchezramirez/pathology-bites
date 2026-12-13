// src/shared/hooks/use-pending-inquiries-count.ts
"use client";

import useSWR from "swr";
import { createClient } from "@/shared/services/client";
import { useAuthContext } from "@/features/auth/components/auth-provider";
import { log } from "@/shared/utils/logging";

async function fetchPendingCount(): Promise<number> {
  const { count, error } = await createClient()
    .from("inquiries")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");
  if (error) {
    log.error("Error fetching pending inquiries count:", error);
    throw error; // keep the last good number rather than showing 0
  }
  return count ?? 0;
}

/**
 * Unanswered inquiries, one cached copy for the sidebar and the Users page. Refetched
 * after an admin action (notifyAdminCountsChanged) and on window focus, which is how
 * a new contact-form message shows up.
 */
export function usePendingInquiriesCount() {
  const { user } = useAuthContext();
  const { data, isLoading } = useSWR(
    user ? (["pending-inquiries-count", user.id] as const) : null,
    fetchPendingCount,
    { revalidateOnMount: true, revalidateOnFocus: true }
  );

  return { count: data ?? 0, loading: isLoading };
}
