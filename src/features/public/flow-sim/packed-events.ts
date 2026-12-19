/**
 * Event data as stored in `events.p12.br`: 12 bits per value (finer than any plot draws), one
 * channel after another, and for each channel all the high bytes before all the low bytes.
 * Like values sit together that way, which is what lets brotli shrink them.
 * Written by dev/resources/flow-sim/pack_events.mjs.
 */
export function unpackEvents(bytes: Uint8Array, events: number, channels: number): Uint16Array {
  if (bytes.length !== events * channels * 2)
    throw new Error(`packed events: ${bytes.length} bytes for ${events} x ${channels}`);
  const a = new Uint16Array(events * channels);
  for (let c = 0; c < channels; c++) {
    const high = c * events * 2;
    const low = high + events;
    for (let e = 0; e < events; e++) {
      const v = (bytes[high + e] << 8) | bytes[low + e];
      // 4095 becomes 65535: the same 0..65535 plot space as the unpacked files.
      a[e * channels + c] = Math.round((v * 65535) / 4095);
    }
  }
  return a;
}

/** The inverse of `unpackEvents`. */
export function packEvents(a: Uint16Array, events: number, channels: number): Uint8Array {
  const bytes = new Uint8Array(events * channels * 2);
  for (let c = 0; c < channels; c++) {
    const high = c * events * 2;
    for (let e = 0; e < events; e++) {
      const v = Math.round((a[e * channels + c] * 4095) / 65535);
      bytes[high + e] = v >> 8;
      bytes[high + events + e] = v & 255;
    }
  }
  return bytes;
}
