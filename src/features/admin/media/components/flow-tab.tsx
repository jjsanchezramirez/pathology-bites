"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Trash2 } from "lucide-react";
import { TableControlBar } from "@/shared/components/data-table/table-control-bar";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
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
import {
  deleteFlowCase,
  cachedFlowCases,
  fetchFlowCases,
  rememberFlowCases,
  markersOf,
  type FlowCase,
} from "@/features/public/flow-sim/library";
import { PAGE_FIGURES } from "@/features/public/flow-sim/page-figures";
import { toast } from "@/shared/utils/ui/toast";
import { FlowUploadDialog } from "./flow-upload-dialog";
import { UsageCards } from "./usage-cards";

const markers = (c: FlowCase) => [...new Set(c.tubes.flatMap((t) => markersOf(t.channels)))];

/** Knowledge pages with a figure made from this case. */
const pagesWith = (id: string) =>
  Object.keys(PAGE_FIGURES)
    .filter((slug) => PAGE_FIGURES[slug].caseId === id)
    .map((slug) => `/e/${slug}`);

export function FlowTab() {
  // Last visit's list shows at once; the fresh one replaces it when it arrives.
  const [cases, setCases] = useState<FlowCase[] | null>(cachedFlowCases);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState<FlowCase | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchFlowCases().then(setCases, () => setFailed(true));
  }, []);

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await deleteFlowCase(toDelete.id);
      setCases((all) => {
        const left = all!.filter((c) => c.id !== toDelete.id);
        rememberFlowCases(left);
        return left;
      });
      toast.success(`Deleted "${toDelete.title}"`);
      setToDelete(null);
    } catch {
      toast.error("The case could not be deleted. Try again.");
    } finally {
      setDeleting(false);
    }
  };

  const q = search.trim().toLowerCase();
  const rows = (cases ?? []).filter((c) =>
    [c.title, c.id, ...markers(c)].some((s) => s.toLowerCase().includes(q))
  );

  return (
    <>
      {cases && (
        <UsageCards
          label="Flow Cases"
          files={cases.map((c) => ({ name: c.title, usedIn: pagesWith(c.id) }))}
        />
      )}
      <SectionCard
        title="Flow Cytometry Cases"
        description="De-identified cases. Open one to view its plots, draw gates and edit its title and notes."
      >
        <div className="space-y-4">
          <TableControlBar
            searchValue={search}
            searchPlaceholder="Search by title or marker..."
            onSearchChange={setSearch}
          >
            <FlowUploadDialog />
          </TableControlBar>
          {failed && !cases ? (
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
                    <TableHead className="w-12">
                      <span className="sr-only">Delete</span>
                    </TableHead>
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
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete ${c.title}`}
                          title="Delete case"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => setToDelete(c)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableShell>
          )}
        </div>

        <Dialog open={!!toDelete} onOpenChange={(open) => !open && !deleting && setToDelete(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Delete this flow case?</DialogTitle>
              <DialogDescription>
                &ldquo;{toDelete?.title}&rdquo; will leave the library, with its gates and notes.
                The files stay in private storage, but the site has no button to bring a case back.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setToDelete(null)} disabled={deleting}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={confirmDelete} disabled={deleting}>
                {deleting ? <Loader2 className="animate-spin" /> : <Trash2 />}
                Delete case
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SectionCard>
    </>
  );
}
