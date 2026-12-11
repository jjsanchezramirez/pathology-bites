// src/app/(admin)/admin/kb-reviews/page.tsx
// The re-review list: every written diagnosis review, who approved its current version and when,
// and the knowledge-base table rows that changed since. Approving happens on the owner's Mac
// (kb_admin.approve_review), never from here.
import Link from "next/link";

import { changeLine, reviewStatus } from "@/features/admin/kb-reviews/review-status";
import { PageHeader } from "@/shared/components/ui/page-header";
import { PageContainer, TableShell } from "@/shared/components/ui/page-layout";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

export const dynamic = "force-dynamic";
export const metadata = { title: "Knowledge reviews" };

const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  });

export default async function KbReviewsPage() {
  const { rows, missing } = await reviewStatus();
  const changed = rows.filter((r) => r.data_changed).length;

  return (
    <PageContainer>
      <PageHeader
        title="Knowledge reviews"
        description={
          missing
            ? "The review version tables are not in the knowledge base yet."
            : changed
              ? `${changed} of ${rows.length} reviews have table rows that changed since approval.`
              : `All ${rows.length} reviews match the data they were approved with.`
        }
      />
      {missing ? (
        <p className="text-sm text-muted-foreground">
          Run review_versions.sql in kb_next on the Mac, approve each review, then ship. This page
          reads the kb_review_status view it adds.
        </p>
      ) : (
        <TableShell>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Diagnosis</TableHead>
                <TableHead>Reviewed by</TableHead>
                <TableHead>Approved</TableHead>
                <TableHead className="text-right">Versions</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.slug}>
                  <TableCell className="font-medium">
                    <Link className="hover:underline" href={`/e/${r.slug}`}>
                      {r.name}
                    </Link>
                  </TableCell>
                  <TableCell>{r.reviewed_by?.join("; ") || "—"}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {r.approved_at ? day(r.approved_at) : "Not approved"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.versions}
                    {r.drafts > 0 && (
                      <span className="text-muted-foreground"> + {r.drafts} draft</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {r.data_changed ? (
                      <details>
                        <summary className="cursor-pointer text-amber-700 dark:text-amber-400">
                          {r.changes.length} {r.changes.length === 1 ? "row" : "rows"} changed
                        </summary>
                        <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                          {r.changes.map((c, k) => (
                            <li key={k}>{changeLine(c)}</li>
                          ))}
                        </ul>
                      </details>
                    ) : r.approved_at ? (
                      <span className="text-muted-foreground">Up to date</span>
                    ) : (
                      <span className="text-muted-foreground">Draft only, not public</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableShell>
      )}
    </PageContainer>
  );
}
