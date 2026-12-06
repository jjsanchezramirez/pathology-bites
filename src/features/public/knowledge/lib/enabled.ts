/**
 * Whether /e, /m and /g are served.
 *
 * ON in production since 2026-12-05: the Vercel project sets
 * NEXT_PUBLIC_KNOWLEDGE_PAGES=1 (without it, production serves none of them).
 * Pages with nothing to show yet are served, but kept out of search results
 * (./indexing.ts).
 *
 * Everywhere else they are always on, so `npm run dev` keeps working on them.
 *
 * Verified in a real production build: the NODE_ENV half folds away and the
 * server bundle keeps `"1" === process.env.NEXT_PUBLIC_KNOWLEDGE_PAGES`, read at
 * request time. These are server components, so setting the variable and
 * restarting is enough — no rebuild. On Vercel a changed variable takes effect with the
 * next deploy, which also empties the pages' cache (they are ISR: cached for a day, so
 * without a deploy a page already served would stay up until it expires). (The
 * NEXT_PUBLIC_ prefix would also inline
 * it into a client bundle, which is why the same name is safe to read from
 * either side without the two disagreeing.)
 *
 * Disabled means `notFound()`, not a redirect or a notice: a route that is not
 * ready should be indistinguishable from a route that does not exist. The gate
 * is the first statement in both the page and generateMetadata, so a disabled
 * route leaks no title either.
 */
export const KNOWLEDGE_PAGES_ENABLED =
  process.env.NEXT_PUBLIC_KNOWLEDGE_PAGES === "1" || process.env.NODE_ENV !== "production";
