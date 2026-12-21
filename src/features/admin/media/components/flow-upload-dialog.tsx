"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileUp, Loader2, ShieldCheck, Upload, X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { cleanupGates, tubeData } from "@/features/admin/flow/fcs/cleanup-gates";
import { channelChoices, makeTube, type ChannelChoice } from "@/features/admin/flow/fcs/make-tube";
import { parseFCS } from "@/features/admin/flow/fcs/parser";
import type { FcsFile } from "@/features/admin/flow/fcs/types";
import {
  kindOf,
  MAX_EVENTS,
  MIN_EVENTS,
  OTHER_MARKERS,
  uploadTubeSchema,
} from "@/features/admin/flow/upload-schema";
import { CleanupNotSaved, uploadFlowCase } from "@/features/public/flow-sim/library";
import { toast } from "@/shared/utils/ui/toast";

interface Picked {
  /** Shown here only; never sent. */
  name: string;
  fcs?: FcsFile;
  error?: string;
  choices: ChannelChoice[];
}

const usable = (p: Picked) => p.fcs && p.fcs.tot >= MIN_EVENTS;
const stored = (p: Picked) => p.choices.filter((c) => c.id !== null);

async function read(file: File): Promise<Picked> {
  try {
    const fcs = parseFCS(await file.arrayBuffer());
    const error = fcs.tot < MIN_EVENTS ? `Only ${fcs.tot} events: left out` : undefined;
    return { name: file.name, fcs, error, choices: channelChoices(fcs) };
  } catch (e) {
    return {
      name: file.name,
      error: e instanceof Error ? e.message : "Not an FCS file",
      choices: [],
    };
  }
}

/** One case from several FCS files, one tube each. The files are read here, in the browser. */
export function FlowUploadDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<Picked[] | null>(null);
  const [reading, setReading] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  /** Files picked or dropped join those already chosen, so tubes can be added a few at a time. */
  const choose = async (list: FileList | File[] | null) => {
    const files = [...(list ?? [])].filter((f) => /\.fcs$/i.test(f.name));
    if (!files.length) {
      if (list?.length) toast.error("Only .fcs files can be added");
      return;
    }
    setReading(true);
    const fresh = await Promise.all(files.map(read));
    setPicked((had) =>
      [...(had ?? []).filter((p) => !fresh.some((q) => q.name === p.name)), ...fresh].sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { numeric: true })
      )
    );
    setReading(false);
  };
  const drop = (name: string) => setPicked((all) => all!.filter((p) => p.name !== name));

  /** A typed name: empty leaves the channel out; anything else must be a name the library allows. */
  const rename = (file: number, index: number, value: string) =>
    setPicked((all) =>
      all!.map((p, i) =>
        i !== file
          ? p
          : {
              ...p,
              choices: p.choices.map((c) =>
                c.index === index ? { ...c, id: value.trim() || null } : c
              ),
            }
      )
    );

  const tubes = (picked ?? []).filter(usable);
  const problems = tubes.flatMap((p) => {
    const ids = stored(p).map((c) => c.id!);
    return [
      ...ids
        .filter((id) => kindOf(id) === null)
        .map((id) => `${p.name}: "${id}" is not a marker name`),
      ...ids.filter((id, i) => ids.indexOf(id) !== i).map((id) => `${p.name}: ${id} is used twice`),
      ...(ids.length < 2 ? [`${p.name}: needs at least two channels`] : []),
    ];
  });

  const upload = async () => {
    try {
      // The server checks the same rules; checking here first means nothing half-valid is sent.
      const made = tubes.map((p) => makeTube(p.fcs!, p.choices));
      made.forEach((t) => uploadTubeSchema.parse(t));
      // Drafted from the events as stored, so they fit what the viewer shows.
      const cleanup = made.map((t) =>
        cleanupGates(
          tubeData(
            t.channels.map((c) => c.id),
            Uint8Array.from(atob(t.data), (ch) => ch.charCodeAt(0)),
            t.events
          )
        )
      );
      const id = await uploadFlowCase(
        made,
        (i) => setProgress(`Uploading tube ${i + 1} of ${made.length}…`),
        cleanup
      );
      toast.success("Case uploaded");
      setOpen(false);
      router.push(`/admin/media/flow?case=${id}`);
    } catch (e) {
      if (e instanceof CleanupNotSaved) {
        toast.error("Case uploaded, but its cleanup gates were not saved");
        setOpen(false);
        router.push(`/admin/media/flow?case=${e.id}`);
        return;
      }
      toast.error(`Not uploaded: ${e instanceof Error ? e.message : e}`);
    } finally {
      setProgress(null);
    }
  };

  const close = (o: boolean) => {
    if (o || progress) return;
    setOpen(false);
    setPicked(null);
  };

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Upload /> Upload FCS
      </Button>
      <Dialog open={open} onOpenChange={close}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Upload a flow case</DialogTitle>
            <DialogDescription>
              The FCS files of one case, one file per tube. Add them all at once or a few at a time.
              They are read on this computer.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Only two things are uploaded: new events made from each file (at most{" "}
              {MAX_EVENTS.toLocaleString()}, each moved very slightly, in random order) and the
              channel names below. Nothing else in the files is sent: no names, dates, file names,
              instrument or operator.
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
              if (!reading && !progress) choose([...e.dataTransfer.files]);
            }}
            className={`relative flex h-32 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${dragging ? "border-primary bg-primary/5" : "border-muted hover:bg-muted/50"}`}
          >
            <input
              type="file"
              accept=".fcs,.FCS"
              multiple
              aria-label="FCS files"
              disabled={reading || !!progress}
              onChange={(e) => {
                choose(e.target.files);
                e.target.value = "";
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            {reading ? (
              <Loader2 className="h-7 w-7 animate-spin text-muted-foreground" />
            ) : (
              <>
                <FileUp className="mb-2 h-7 w-7 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {dragging
                    ? "Drop the FCS files here"
                    : picked?.length
                      ? "Drag & drop more tubes, or click to add them"
                      : "Drag & drop the FCS files, or click to choose them"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  One file per tube, all from one case
                </p>
              </>
            )}
          </div>
          <datalist id="flow-marker-names">
            {["FSC-A", "FSC-H", "FSC-W", "SSC-A", "SSC-H", "SSC-W", "Time", ...OTHER_MARKERS].map(
              (n) => (
                <option key={n} value={n} />
              )
            )}
          </datalist>
          {picked?.map((p, fi) => {
            const n = tubes.indexOf(p);
            return (
              <div key={fi} className="space-y-2 rounded-md border p-3">
                <div className="flex flex-wrap items-baseline gap-x-3 text-sm">
                  <span className="font-medium">{n >= 0 ? `Tube ${n + 1}` : "Left out"}</span>
                  <span className="truncate text-xs text-muted-foreground" title="Not uploaded">
                    {p.name}
                  </span>
                  <span className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
                    {p.fcs && (
                      <span>
                        {p.fcs.tot.toLocaleString()} events
                        {p.fcs.tot > MAX_EVENTS && ` → ${MAX_EVENTS.toLocaleString()}`}
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label={`Remove ${p.name}`}
                      title="Remove"
                      disabled={!!progress}
                      onClick={() => drop(p.name)}
                      className="rounded p-0.5 hover:bg-muted hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                </div>
                {p.error && <p className="text-xs text-destructive">{p.error}</p>}
                {usable(p) && (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
                    {p.choices.map((c) => (
                      <label key={c.index} className="flex items-center gap-2 text-xs">
                        <span
                          className="w-24 truncate text-muted-foreground"
                          title={`${c.detector} ${c.stain}`}
                        >
                          {c.stain.trim() || c.detector}
                        </span>
                        <Input
                          value={c.id ?? ""}
                          placeholder="left out"
                          list="flow-marker-names"
                          aria-label={`Name for ${c.detector}`}
                          onChange={(e) => rename(fi, c.index, e.target.value)}
                          className={`h-7 flex-1 px-2 text-xs ${c.id && !kindOf(c.id) ? "border-destructive" : ""}`}
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {problems.length > 0 && (
            <ul className="list-disc pl-5 text-xs text-destructive">
              {problems.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => close(false)} disabled={!!progress}>
              Cancel
            </Button>
            <Button onClick={upload} disabled={!tubes.length || problems.length > 0 || !!progress}>
              {progress ? <Loader2 className="animate-spin" /> : <Upload />}
              {progress ?? `Upload ${tubes.length || ""} tube${tubes.length === 1 ? "" : "s"}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
