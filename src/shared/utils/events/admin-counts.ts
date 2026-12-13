// The one signal for "something that feeds an admin alert count just changed": an
// inquiry answered or deleted, a question moved between statuses. Call it after the
// write succeeds; useAdminCountsSync (mounted in the layout) refetches the counts.
// The database publishes no tables to Supabase Realtime, so nothing else will.

export const ADMIN_COUNTS_CHANGED = "adminCountsChanged";

export function notifyAdminCountsChanged(): void {
  window.dispatchEvent(new Event(ADMIN_COUNTS_CHANGED));
}
