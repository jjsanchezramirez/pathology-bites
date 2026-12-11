/**
 * While the knowledge base is being built, Ask Dr. Albright reads only the
 * diagnosis (/e) pages that have a hand-written, reviewed article. Marker (/m)
 * and gene (/g) pages are all read. Set to false to read every diagnosis again;
 * that name index (~250k rows, paged) must first be made fast enough to load.
 */
export const REVIEWED_ONLY = true;
