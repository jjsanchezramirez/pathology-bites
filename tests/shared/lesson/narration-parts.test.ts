import { describe, it, expect } from "vitest";
import {
  assembleNarration,
  batchNarration,
  joinNarrationParts,
  mergeSlideCues,
  type Pcm16,
} from "@/shared/lesson/narration";
import { isNarrationPartKey, narrationPartKey } from "@/shared/lesson/narration-parts";
import { encodeMp3 } from "@/shared/services/mp3";

const slide = (id: string, n: number) => ({
  slideId: id,
  duration: 4,
  lines: Array.from({ length: n }, (_, i) => ({ id: `${id}-${i}`, text: "A sentence." })),
});

const tone = (seconds: number, sampleRate = 24000): Pcm16 => {
  const samples = new Int16Array(Math.round(seconds * sampleRate));
  for (let i = 0; i < samples.length; i++) {
    samples[i] = Math.round(6000 * Math.sin((i * 2 * Math.PI * 220) / sampleRate));
  }
  return { sampleRate, samples };
};

describe("batchNarration", () => {
  it("keeps everything in one request when it fits", () => {
    expect(batchNarration([slide("a", 3), slide("b", 4)], 10)).toHaveLength(1);
  });

  it("splits between slides, never inside one", () => {
    const batches = batchNarration(
      [slide("a", 20), slide("b", 20), slide("c", 0), slide("d", 10), slide("e", 30)],
      45
    );
    expect(batches.map((b) => b.map((s) => s.slideId))).toEqual([
      ["a", "b", "c"],
      ["d", "e"],
    ]);
    for (const b of batches) {
      expect(b.reduce((n, s) => n + s.lines.length, 0)).toBeLessThanOrEqual(45);
    }
  });

  it("cuts a slide longer than one request into pieces, in order", () => {
    const batches = batchNarration([slide("a", 2), slide("b", 12), slide("c", 3)], 5);
    expect(batches.map((b) => b.map((s) => [s.slideId, s.piece, s.lines.length]))).toEqual([
      [["a", undefined, 2]],
      [["b", "first", 5]],
      [["b", "middle", 5]],
      // The last piece leaves room, so the next slide shares its request.
      [
        ["b", "last", 2],
        ["c", undefined, 3],
      ],
    ]);
    expect(batches.flat().flatMap((s) => (s.slideId === "b" ? s.lines : []))).toEqual(
      slide("b", 12).lines
    );
  });

  it("never splits a slide that fits in one request", () => {
    const batches = batchNarration([slide("a", 4), slide("b", 5), slide("c", 1)], 5);
    expect(batches.flat().every((s) => s.piece === undefined)).toBe(true);
    expect(batches.map((b) => b.map((s) => s.slideId))).toEqual([["a"], ["b"], ["c"]]);
  });
});

describe("a slide spoken in pieces", () => {
  const pacing = { leadIn: 0.4, gap: 0.35, tail: 0.9 };
  const clips = Array.from({ length: 7 }, (_, i) => ({
    slideId: "s",
    lineId: `l${i}`,
    text: `Sentence number ${i}.`,
    pcm: tone(0.5 + i * 0.1),
  }));

  it("gives the audio, cues and word times one request would have", () => {
    const whole = assembleNarration(["s"], clips, {}, pacing);

    const batches = batchNarration([{ slideId: "s", lines: clips }], 3);
    expect(batches.map((b) => b[0].piece)).toEqual(["first", "middle", "last"]);
    const parts = batches.map(([s]) =>
      assembleNarration(["s"], s.lines, {}, pacing, 24000, s.piece ? { s: s.piece } : {})
    );
    const joined = joinNarrationParts(parts);

    expect(joined.pcm.samples.length).toBe(whole.pcm.samples.length);
    expect(joined.pcm.samples).toEqual(whole.pcm.samples);
    expect(joined.transcript).toBe(whole.transcript);
    expect(joined.wordTimings.map((w) => w.text)).toEqual(whole.wordTimings.map((w) => w.text));
    joined.wordTimings.forEach((w, i) => {
      expect(w.start).toBeCloseTo(whole.wordTimings[i].start, 2);
      expect(w.end).toBeCloseTo(whole.wordTimings[i].end, 2);
    });

    const [cue, ...rest] = mergeSlideCues(parts.flatMap((p) => p.slides));
    expect(rest).toEqual([]);
    expect(cue.slideId).toBe("s");
    expect(cue.duration).toBeCloseTo(whole.slides[0].duration, 2);
    expect(cue.lines.map((l) => l.lineId)).toEqual(whole.slides[0].lines.map((l) => l.lineId));
    cue.lines.forEach((l, i) => {
      expect(l.start).toBeCloseTo(whole.slides[0].lines[i].start, 2);
      expect(l.end).toBeCloseTo(whole.slides[0].lines[i].end, 2);
    });
  });
});

describe("mergeSlideCues", () => {
  it("adds up a slide's pieces and leaves whole slides alone", () => {
    const cues = [
      { slideId: "a", duration: 3, lines: [{ lineId: "a1", start: 0.4, end: 2.1 }] },
      { slideId: "b", duration: 4, lines: [{ lineId: "b1", start: 0.4, end: 3.6 }] },
      { slideId: "b", duration: 2.5, lines: [{ lineId: "b2", start: 0.35, end: 1.6 }] },
      { slideId: "c", duration: 5, lines: [] },
    ];
    const before = JSON.stringify(cues);
    expect(mergeSlideCues(cues)).toEqual([
      { slideId: "a", duration: 3, lines: [{ lineId: "a1", start: 0.4, end: 2.1 }] },
      {
        slideId: "b",
        duration: 6.5,
        lines: [
          { lineId: "b1", start: 0.4, end: 3.6 },
          { lineId: "b2", start: 4.35, end: 5.6 },
        ],
      },
      { slideId: "c", duration: 5, lines: [] },
    ]);
    // The cues it was given are not changed.
    expect(JSON.stringify(cues)).toBe(before);
  });
});

describe("joinNarrationParts", () => {
  it("joins audio in order and shifts word times by the parts before", () => {
    const joined = joinNarrationParts([
      { pcm: tone(2), wordTimings: [{ text: "one", start: 0.4, end: 0.8 }], transcript: "One." },
      { pcm: tone(1.5), wordTimings: [{ text: "two", start: 0.4, end: 0.9 }], transcript: "Two." },
    ]);
    expect(joined.duration).toBe(3.5);
    expect(joined.pcm.samples.length).toBe(24000 * 3.5);
    expect(joined.wordTimings).toEqual([
      { text: "one", start: 0.4, end: 0.8 },
      { text: "two", start: 2.4, end: 2.9 },
    ]);
    expect(joined.transcript).toBe("One. Two.");
  });

  it("refuses an empty run", () => {
    expect(() => joinNarrationParts([])).toThrow();
  });
});

describe("narration part keys", () => {
  const session = "5c1e7a52-9b3d-4f0e-8a61-2d4b7c9e0f13";
  it("accepts only this session's parts", () => {
    expect(isNarrationPartKey(narrationPartKey(session, 3), session)).toBe(true);
    expect(
      isNarrationPartKey(narrationPartKey(session, 3), "00000000-0000-4000-8000-000000000000")
    ).toBe(false);
    expect(isNarrationPartKey("audio/some-real-track.mp3", session)).toBe(false);
    expect(isNarrationPartKey(`narration-parts/${session}/../../x.wav`, session)).toBe(false);
  });
});

describe("encodeMp3", () => {
  it("makes an MP3 about an eighth the size of the WAV", () => {
    const pcm = tone(5);
    const mp3 = encodeMp3(pcm);
    // MPEG frame sync: 11 set bits.
    expect(mp3[0]).toBe(0xff);
    expect(mp3[1] & 0xe0).toBe(0xe0);
    const wavBytes = pcm.samples.length * 2;
    expect(mp3.length).toBeLessThan(wavBytes / 6);
    expect(mp3.length).toBeGreaterThan(wavBytes / 12);
  });
});
