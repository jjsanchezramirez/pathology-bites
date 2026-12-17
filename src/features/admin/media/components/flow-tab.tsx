"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TableControlBar } from "@/shared/components/data-table/table-control-bar";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { SectionCard, TableShell } from "@/shared/components/ui/page-layout";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { fetchFlowCases, markersOf, type FlowCase } from "@/features/public/flow-sim/library";

const markers = (c: FlowCase) => [...new Set(c.tubes.flatMap((t) => markersOf(t.channels)))];

export function FlowTab() {
  const [cases, setCases] = useState<FlowCase[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchFlowCases().then(setCases, () => setFailed(true));
  }, []);

  const q = search.trim().toLowerCase();
  const rows = (cases ?? []).filter((c) =>
    [c.title, c.id, ...markers(c)].some((s) => s.toLowerCase().includes(q))
  );

  return (
    <SectionCard
      title="Flow Cytometry Cases"
      description="De-identified cases. Open one to view its plots, draw gates and edit its title and notes."
    >
      <div className="space-y-4">
        <TableControlBar
          searchValue={search}
          searchPlaceholder="Search by title or marker..."
          onSearchChange={setSearch}
        />
        {failed ? (
          <EmptyState
            title="The cases could not be loaded"
            description="Reload the page to try again."
          />
        ) : !cases ? (
          <Skeleton className="h-96 w-full" />
        ) : rows.length === 0 ? (
          <EmptyState title="No cases match" />
        ) : (
          <TableShell>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case</TableHead>
                  <TableHead>Markers</TableHead>
                  <TableHead className="text-right">Tubes</TableHead>
                  <TableHead className="text-right">Populations</TableHead>
                  <TableHead>Last saved</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">
                      <Link href={`/admin/media/flow?case=${c.id}`} className="hover:underline">
                        {c.title}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-md whitespace-normal text-sm text-muted-foreground">
                      {markers(c).join(", ")}
                    </TableCell>
                    <TableCell className="text-right">{c.tubes.length}</TableCell>
                    <TableCell className="text-right">{c.populations || "–"}</TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {c.savedAt
                        ? new Date(c.savedAt).toLocaleDateString("en-US", { dateStyle: "medium" })
                        : "–"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableShell>
        )}
      </div>
    </SectionCard>
  );
}
