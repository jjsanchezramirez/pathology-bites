"use client";

import { Button } from "@/shared/components/ui/button";
import { comboText } from "./combine";
import { share } from "./PopulationTree";
import type { Combo, PopDef } from "./types";

/** A combined population being put together. The choices themselves are made on the tree above. */
export interface ComboDraft extends Combo {
  /** The population being changed; none = a new one. */
  id?: string;
  /** As typed; until then the name follows the choices. */
  name?: string;
}

export const comboName = (pops: PopDef[], d: ComboDraft) => d.name ?? comboText(pops, d).slice(0, 200);

export function ComboForm({ draft, pops, events, total, onChange, onDone, onCancel }: {
  draft: ComboDraft;
  pops: PopDef[];
  /** Events it takes in, as chosen so far. */
  events: number;
  total: number;
  onChange: (d: ComboDraft) => void;
  onDone: () => void;
  onCancel: () => void;
}) {
  const chosen = draft.in.length + draft.out.length;
  const name = comboName(pops, draft);
  return (
    <form
      className="mt-2 space-y-2 border-t px-2 pt-2 pb-1 text-sm"
      onSubmit={(e) => {
        e.preventDefault();
        if (chosen && name.trim()) onDone();
      }}
    >
      {draft.in.length > 1 && (
        <div className="flex items-center gap-1.5">
          In
          {[false, true].map((all) => (
            <button
              key={String(all)}
              type="button"
              aria-pressed={!!draft.all === all}
              onClick={() => onChange({ ...draft, all: all || undefined })}
              className="rounded border px-2 py-0.5 text-muted-foreground aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary"
            >
              {all ? "all" : "any"}
            </button>
          ))}
          of them
        </div>
      )}
      <input
        value={name}
        onChange={(e) => onChange({ ...draft, name: e.target.value })}
        aria-label="Name of the combined population"
        placeholder="Pick populations above"
        maxLength={200}
        className="w-full rounded-md border bg-background px-2 py-1.5"
      />
      <div className="flex items-center gap-1">
        <span className="mr-auto text-xs tabular-nums text-muted-foreground">
          {chosen ? `${events.toLocaleString()} · ${share(events, total)}` : ""}
        </span>
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={!chosen || !name.trim()}>
          {draft.id ? "Done" : "Create"}
        </Button>
      </div>
    </form>
  );
}
