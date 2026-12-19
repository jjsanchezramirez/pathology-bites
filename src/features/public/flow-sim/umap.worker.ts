import type { EventData } from "./types";
import { makeMap } from "./umap";

/** Works a map out off the main thread, so the page stays usable. */
self.onmessage = ({ data: job }: MessageEvent<{ data: EventData; clean: Uint8Array | null }>) => {
  const map = makeMap(job.data, job.clean, (progress) => self.postMessage({ progress }));
  self.postMessage({ map });
};
