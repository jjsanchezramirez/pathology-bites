import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/shared/utils/ui/toast";
import { flowDataUrl } from "./data-url";
import { packEvents, unpackEvents } from "./packed-events";
import type { EventData } from "./types";
import { MAP_FILE, mapData } from "./map-file";

export type MapState =
  | { status: "loading" }
  /** Share done; 0 while similar events are being found. */
  | { status: "working"; progress: number }
  | { status: "ready"; map: EventData }
  | { status: "failed" };

const base64 = (bytes: Uint8Array) => {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};

/**
 * The UMAP of each tube that has one on view. The stored one, or else it is worked out once and
 * stored. That goes on in the background while the viewer moves to another tube.
 */
export function useMap(
  tube: { id: string; dataUrl: string },
  wanted: boolean,
  data: EventData | undefined,
  clean: Uint8Array | null
): { state: MapState; retry: () => void } {
  const [states, setStates] = useState<Record<string, MapState>>({});
  const started = useRef(new Map<string, Worker | null>());
  const latestClean = useRef(clean);
  latestClean.current = clean;

  useEffect(() => {
    const jobs = started.current;
    return () => {
      jobs.forEach((w) => w?.terminate());
      jobs.clear();
    };
  }, []);

  const state = states[tube.id];
  useEffect(() => {
    const jobs = started.current;
    if (!wanted || !data || jobs.has(tube.id)) return;
    const url = flowDataUrl(`${tube.dataUrl}/${MAP_FILE}`);
    const set = (s: MapState) => setStates((all) => ({ ...all, [tube.id]: s }));
    const live = () => jobs.has(tube.id);
    const fail = () => live() && set({ status: "failed" });
    const store = async (map: Uint16Array) => {
      const r = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: base64(packEvents(map, data.n, 2)) }),
      });
      if (!r.ok) throw new Error(String(r.status));
    };
    jobs.set(tube.id, null);
    set({ status: "loading" });
    (async () => {
      const r = await fetch(url);
      if (r.ok) {
        const map = unpackEvents(new Uint8Array(await r.arrayBuffer()), data.n, 2);
        return live() && set({ status: "ready", map: mapData(data.n, map) });
      }
      if (r.status !== 404) throw new Error(String(r.status));
      if (!live()) return;
      const worker = new Worker(new URL("./umap.worker.ts", import.meta.url), { type: "module" });
      jobs.set(tube.id, worker);
      set({ status: "working", progress: 0 });
      worker.onerror = fail;
      worker.onmessage = ({ data: m }: MessageEvent<{ progress?: number; map?: Uint16Array }>) => {
        if (!m.map) return set({ status: "working", progress: m.progress ?? 0 });
        worker.terminate();
        set({ status: "ready", map: mapData(data.n, m.map) });
        store(m.map).catch(() =>
          toast.error("The UMAP could not be saved, so it will be calculated again next time.")
        );
      };
      worker.postMessage({ data, clean: latestClean.current });
    })().catch(fail);
  }, [wanted, data, tube.id, tube.dataUrl, state]);

  const retry = useCallback(() => {
    started.current.delete(tube.id);
    setStates(({ [tube.id]: _, ...rest }) => rest);
  }, [tube.id]);
  return { state: state ?? { status: "loading" }, retry };
}
