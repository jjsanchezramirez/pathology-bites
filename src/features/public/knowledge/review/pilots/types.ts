import type { SourceRef } from "../../lib/types";

/**
 * A review drafted in the repository, shown before it is loaded into the knowledge base. Its
 * markdown is the review grammar (see ../from-markdown.ts), so it can be copied into
 * dev/resources/kb2/reviews/ unchanged once the citation keys are mapped to KB sources.
 */
export interface Pilot {
  /** /m/<slug>, or the gene symbol for /g/<symbol>. */
  slug: string;
  /** The gene a marker is made by, when the knowledge base has no link yet (CD20 -> MS4A1). */
  gene?: string;
  markdown: string;
  /** Every citation key the markdown uses. */
  sources: Record<string, SourceRef>;
}
