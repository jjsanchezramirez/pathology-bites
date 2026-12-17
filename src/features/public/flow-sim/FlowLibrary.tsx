"use client";

import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { flowDataUrl } from "./data-url";
import { FlowViewer } from "./FlowViewer";
import { caseFromEntry, caseName, type LibraryCase } from "./library";
import type { CaseDef } from "./types";

/** Written by the FCS viewer repo's scripts/export-library.ts; see flowDataUrl for where it is read from. */
const INDEX_URL = "/data/flow-sim/index.json";

/** The viewer with a case picker: the authored case plus every exported FCS case. */
export function FlowLibrary({ authored }: { authored: CaseDef }) {
  const [library, setLibrary] = useState<LibraryCase[] | null>(null);
  const [sel, setSel] = useState<{ id: string; tube: number } | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSel({ id: q.get("case") ?? authored.id, tube: Math.max(0, Number(q.get("tube") ?? 1) - 1) || 0 });
    fetch(flowDataUrl(INDEX_URL), { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [])
      .then(setLibrary);
  }, [authored.id]);

  if (!sel || !library) return <div className="p-6 text-sm text-muted-foreground">Loading cases…</div>;

  const entry = library.find((c) => c.id === sel.id);
  const def = entry ? caseFromEntry(entry) : authored;
  const choose = (id: string) => {
    window.history.replaceState(null, "", `?case=${id}`);
    setSel({ id, tube: 0 });
  };
  const sets = [...new Set(library.map((c) => c.set))];

  return (
    <FlowViewer
      key={def.id}
      def={def}
      initialTube={sel.tube}
      picker={
        library.length > 0 && (
          <Select value={def.id} onValueChange={choose}>
            <SelectTrigger
              aria-label="Case"
              className="h-auto w-auto max-w-full gap-2 border-0 bg-transparent px-0 py-0 text-2xl font-bold tracking-tight shadow-none"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="max-h-80">
              <SelectItem value={authored.id}>{authored.title}</SelectItem>
              {sets.map((set) => (
                <SelectGroup key={set}>
                  <SelectLabel>{set}</SelectLabel>
                  {library
                    .filter((c) => c.set === set)
                    .map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {optionLabel(c)}
                      </SelectItem>
                    ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        )
      }
    />
  );
}

function optionLabel(c: LibraryCase) {
  const myeloma = c.tubes.some((t) => t.channels.includes("CD319"));
  return myeloma ? `${caseName(c.id)}, myeloma panel` : caseName(c.id);
}
