"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { isMapChannel } from "./map-file";
import type { EventData } from "./types";

/** Tap an axis name to choose its channel: markers first, scatter and time underneath. */
export function AxisPicker({
  label,
  data,
  value,
  onChange,
  side,
  style,
}: {
  label: string;
  data: EventData;
  value: string;
  onChange: (v: string) => void;
  side: "top" | "right";
  style: React.CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const className =
    "absolute cursor-pointer rounded-md hover:bg-slate-900/5 data-[state=open]:bg-slate-900/10";
  // Every plot has two of these and re-renders often, so the menu is only built once it is wanted.
  if (!used)
    return (
      <button
        aria-label={`${label}: ${value}`}
        className={className}
        style={style}
        onClick={() => {
          setUsed(true);
          setOpen(true);
        }}
      />
    );
  const groups = [data.channels.filter((c) => !c.scatter), data.channels.filter((c) => c.scatter && !isMapChannel(c.id))];
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button aria-label={`${label}: ${value}`} className={className} style={style} />
      </PopoverTrigger>
      <PopoverContent side={side} className="w-60 rounded-xl p-2">
        {groups.map((channels, i) => (
          <div key={i} className={`grid grid-cols-3 gap-0.5 ${i ? "mt-1.5 border-t pt-1.5" : ""}`}>
            {channels.map((c) => (
              <button
                key={c.id}
                title={c.id}
                aria-pressed={c.id === value}
                onClick={() => {
                  onChange(c.id);
                  setOpen(false);
                }}
                className={`truncate rounded-md px-1 py-1.5 text-xs ${
                  c.id === value ? "bg-primary font-medium text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
              >
                {c.id}
              </button>
            ))}
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}
