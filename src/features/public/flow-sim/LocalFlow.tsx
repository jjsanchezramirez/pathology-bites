"use client";

import { useState } from "react";
import { FileUp, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { cleanupGates, tubeData } from "@/features/admin/flow/fcs/cleanup-gates";
import { channelChoices, makeTube, type ChannelChoice } from "@/features/admin/flow/fcs/make-tube";
import { parseFCS } from "@/features/admin/flow/fcs/parser";
import { MAX_EVENTS, MIN_EVENTS } from "@/features/admin/flow/upload-schema";
import { toast } from "@/shared/utils/ui/toast";
import { FlowViewer } from "./FlowViewer";
import { caseFromEntry } from "./library";
import { holdLocal, releaseLocal } from "./local-tubes";
import { unpackEvents } from "./packed-events";
import type { CaseDef, EventData, PopDef } from "./types";

/**
 * Every channel is kept: the names the library knows, then the stain as written, then the
 * detector, so nothing the visitor stained for goes missing.
 */
function everyChannel(choices: ChannelChoice[]): ChannelChoice[] {
  const used = new Set(choices.flatMap((c) => (c.id ? [c.id] : [])));
  return choices.map((c) => {
    if (c.id) return c;
    const name = [c.stain.trim(), c.detector.trim()].find((n) => n && !used.has(n)) ?? null;
    if (name) used.add(name);
    return { ...c, id: name };
  });
}

interface Read {
  channels: string[];
  data: EventData;
  cleanup: PopDef[];
}

/** One file, read and de-identified here: the events are redrawn exactly as for an upload. */
async function readTube(file: File): Promise<Read> {
  const fcs = parseFCS(await file.arrayBuffer());
  if (fcs.tot < MIN_EVENTS) throw new Error(`only ${fcs.tot} events`);
  const t = makeTube(fcs, everyChannel(channelChoices(fcs)));
  const bytes = Uint8Array.from(atob(t.data), (ch) => ch.charCodeAt(0));
  const ids = t.channels.map((c) => c.id);
  return {
    channels: ids,
    data: { n: t.events, channels: t.channels, a: unpackEvents(bytes, t.events, ids.length) },
    cleanup: cleanupGates(tubeData(ids, bytes, t.events)),
  };
}

/** The public flow viewer: the visitor's own FCS files, read, de-identified and gated in this page. */
export function LocalFlow() {
  const [def, setDef] = useState<CaseDef | null>(null);
  const [reading, setReading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [closing, setClosing] = useState(false);

  const open = async (list: FileList | File[] | null) => {
    const files = [...(list ?? [])]
      .filter((f) => /\.fcs$/i.test(f.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    if (!files.length) {
      if (list?.length) toast.error("Only .fcs files can be opened");
      return;
    }
    setReading(true);
    const done = await Promise.all(files.map((f) => readTube(f).catch((e: Error) => e)));
    setReading(false);
    const tubes = done.filter((r): r is Read => !(r instanceof Error));
    const failed = done.length - tubes.length;
    if (failed) toast.error(`${failed} file${failed === 1 ? "" : "s"} could not be read as FCS`);
    if (!tubes.length) return;
    releaseLocal();
    const id = `local-${Date.now().toString(36)}`;
    const made = caseFromEntry({
      id,
      tubes: tubes.map((t, i) => ({ id: `tube${i + 1}`, channels: t.channels })),
    });
    setDef({
      ...made,
      title: "Your case",
      tubes: made.tubes.map((t, i) => ({
        ...t,
        dataUrl: holdLocal(`${id}/${t.id}`, tubes[i].data),
        cleanup: tubes[i].cleanup,
      })),
    });
  };

  if (def)
    return (
      <div className="pt-14">
        <FlowViewer
          key={def.id}
          def={def}
          local
          back={
            <Button variant="outline" size="sm" onClick={() => setClosing(true)}>
              Open other files
            </Button>
          }
        />
        <Dialog open={closing} onOpenChange={setClosing}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Close this case?</DialogTitle>
              <DialogDescription>
                Its gates are not kept anywhere, so they will be gone. The files on your computer are
                not touched.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setClosing(false)}>
                Keep it open
              </Button>
              <Button
                onClick={() => {
                  setClosing(false);
                  releaseLocal();
                  setDef(null);
                }}
              >
                Close it
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );

  return (
    <div className="container mx-auto max-w-3xl px-4 pt-28 pb-20">
      <h1 className="text-3xl font-bold tracking-tight">Flow Cytometry Viewer</h1>
      <p className="mt-3 text-muted-foreground">
        Open the FCS files of one case, one file per tube, and gate them: plots, populations, automatic
        gating and UMAP.
      </p>
      <div className="mt-6 flex gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Your files never leave this computer: they are read here, in the browser, and nothing is
          uploaded or kept. What you see is de-identified first: at most {MAX_EVENTS.toLocaleString()}{" "}
          events per tube, each moved very slightly, and no names, dates, file names or instrument
          details. Closing the page clears everything.
        </p>
      </div>
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          e.preventDefault();
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!reading) open([...e.dataTransfer.files]);
        }}
        className={`relative mt-6 flex h-56 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${dragging ? "border-primary bg-primary/5" : "border-muted hover:bg-muted/50"}`}
      >
        <input
          type="file"
          accept=".fcs,.FCS"
          multiple
          aria-label="FCS files"
          disabled={reading}
          onChange={(e) => {
            open(e.target.files);
            e.target.value = "";
          }}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        {reading ? (
          <>
            <Loader2 className="mb-2 h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Reading the files…</p>
          </>
        ) : (
          <>
            <FileUp className="mb-2 h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {dragging ? "Drop the FCS files here" : "Drag & drop the FCS files, or click to choose them"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">One file per tube, all from one case</p>
          </>
        )}
      </div>
    </div>
  );
}
