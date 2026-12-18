"use client";

import { useEffect, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { SectionCard } from "@/shared/components/ui/page-layout";
import {
  eraseDeletedFlow,
  fetchDeletedFlow,
  type DeletedFlow,
} from "@/features/public/flow-sim/library";
import { toast } from "@/shared/utils/ui/toast";

/** Deleted cases and tubes whose files are still kept, each with a permanent delete. */
export function FlowDeletedSection({ refresh }: { refresh: number }) {
  const [items, setItems] = useState<DeletedFlow[]>([]);
  const [failed, setFailed] = useState(false);
  const [toErase, setToErase] = useState<DeletedFlow | null>(null);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    let current = true;
    fetchDeletedFlow().then(
      (found) => {
        if (!current) return;
        setItems(found);
        setFailed(false);
      },
      () => current && setFailed(true)
    );
    return () => {
      current = false;
    };
  }, [refresh]);

  const confirmErase = async () => {
    if (!toErase) return;
    setErasing(true);
    try {
      await eraseDeletedFlow(toErase);
      setItems((all) => all.filter((d) => d.id !== toErase.id || d.tube !== toErase.tube));
      toast.success(`Permanently deleted "${toErase.title}"`);
      setToErase(null);
    } catch {
      toast.error("It could not be permanently deleted. Try again.");
    } finally {
      setErasing(false);
    }
  };

  if (items.length === 0 && !failed) return null;

  return (
    <SectionCard
      title="Deleted"
      description="Out of the library, but the files are still in private storage."
    >
      {failed ? (
        <p className="text-sm text-muted-foreground">
          The deleted cases could not be loaded. Reload the page to try again.
        </p>
      ) : (
        <ul className="divide-y">
          {items.map((d) => (
            <li key={`${d.id}/${d.tube}`} className="flex items-center justify-between gap-4 py-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{d.title}</p>
                <p className="text-xs text-muted-foreground">
                  Deleted{" "}
                  {new Date(d.deletedAt).toLocaleDateString("en-US", { dateStyle: "medium" })}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                aria-label={`Delete ${d.title} permanently`}
                onClick={() => setToErase(d)}
              >
                <Trash2 />
                Delete permanently
              </Button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={!!toErase} onOpenChange={(open) => !open && !erasing && setToErase(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete permanently?</DialogTitle>
            <DialogDescription>
              The data, gates, notes and edit history of &ldquo;{toErase?.title}&rdquo; will be
              erased from storage. This cannot be undone.
              {toErase?.tube && " The rest of the case is not affected."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setToErase(null)} disabled={erasing}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmErase} disabled={erasing}>
              {erasing ? <Loader2 className="animate-spin" /> : <Trash2 />}
              Delete permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SectionCard>
  );
}
