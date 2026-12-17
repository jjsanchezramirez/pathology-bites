"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FlowViewer } from "./FlowViewer";
import { caseFromEntry, fetchFlowCases, type FlowCase } from "./library";

/** The editor with a case picker. The case and tube to open come from ?case= and ?tube=. */
export function FlowLibrary() {
  const [cases, setCases] = useState<FlowCase[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState<{ id: string | null; tube: string | null } | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSel({ id: q.get("case"), tube: q.get("tube") });
    fetchFlowCases().then(setCases, () => setFailed(true));
  }, []);

  if (failed || cases?.length === 0)
    return <div className="p-6 text-sm text-muted-foreground">The cases could not be loaded. Reload the page to try again.</div>;
  if (!sel || !cases) return <div className="p-6 text-sm text-muted-foreground">Loading cases…</div>;

  const entry = cases.find((c) => c.id === sel.id) ?? cases[0];
  const choose = (id: string) => {
    window.history.replaceState(null, "", `?case=${id}`);
    setSel({ id, tube: null });
  };

  return (
    <FlowViewer
      key={entry.id}
      def={caseFromEntry(entry)}
      initialTube={Math.max(0, entry.tubes.findIndex((t) => t.id === `tube${sel.tube}`))}
      onTubeDeleted={(tube) =>
        setCases((all) =>
          all!.map((c) => (c.id === entry.id ? { ...c, tubes: c.tubes.filter((t) => t.id !== tube) } : c))
        )
      }
      onTitle={(title) => setCases((all) => all!.map((c) => (c.id === entry.id ? { ...c, title } : c)))}
      back={
        <Link
          href="/admin/media?tab=flow"
          aria-label="Back to all flow cases"
          title="All flow cases"
          className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
      }
      picker={
        <Select value={entry.id} onValueChange={choose}>
          <SelectTrigger
            aria-label="Case"
            className="h-auto w-auto max-w-full gap-2 border-0 bg-transparent px-0 py-0 text-2xl font-bold tracking-tight shadow-none"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {cases.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    />
  );
}
