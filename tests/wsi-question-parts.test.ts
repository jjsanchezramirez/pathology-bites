import { describe, expect, it } from "vitest";
import {
  assembleQuestion,
  parseQuestionParts,
  validateQuestionParts,
  DISTRACTORS_PER_QUESTION,
  type WsiQuestionParts,
} from "@/features/user/wsi-questions/utils/wsi-question-parts";
import { buildWsiQuestionPrompt } from "@/features/user/wsi-questions/utils/wsi-question-kinds";
import type { VirtualSlide } from "@/shared/types/virtual-slides";

const parts = (over: Partial<WsiQuestionParts> = {}): WsiQuestionParts => ({
  teaching_point: "Storiform spindle cells with CD34 positivity point to this entity.",
  references: ["WHO Classification of Tumours, Soft Tissue and Bone, 5th ed"],
  stems: [
    "A 38-year-old man has a slowly enlarging plaque on the trunk. An excision is performed and the slide is shown. What is the most likely diagnosis?",
    "A plaque on the trunk of a 38-year-old man has grown over several years. The slide is shown. What is the most likely diagnosis?",
  ],
  correct: {
    text: "Dermatofibrosarcoma protuberans",
    explanation: "Dermatofibrosarcoma protuberans infiltrates fat in a honeycomb pattern.",
  },
  distractors: [
    "Dermatofibroma",
    "Neurofibroma",
    "Nodular fasciitis",
    "Leiomyosarcoma",
    "Spindle cell melanoma",
    "Solitary fibrous tumour",
  ].map((text) => ({ text, explanation: `${text} has a different growth pattern and profile.` })),
  ...over,
});

const ctx = { kind: "diagnosis" as const, diagnosis: "Dermatofibrosarcoma protuberans" };

describe("validateQuestionParts", () => {
  it("accepts well-formed parts", () => {
    expect(() => validateQuestionParts(parts(), ctx)).not.toThrow();
  });

  it("rejects a stem that names the entity, even if only one stem does", () => {
    const bad = parts();
    bad.stems[1] = "A man with dermatofibrosarcoma protuberans presents. What is the diagnosis?";
    expect(() => validateQuestionParts(bad, ctx)).toThrow(/names the entity/);
  });

  it("rejects a stem that narrates the slide", () => {
    const bad = parts();
    bad.stems[0] =
      "A man has a plaque. The slide shows storiform spindle cells infiltrating fat. What is the most likely diagnosis?";
    expect(() => validateQuestionParts(bad, ctx)).toThrow(/describes the microscopy/);
  });

  it("rejects an explanation that leans on another option", () => {
    const bad = parts();
    bad.distractors[2].explanation = "Unlike option B, this lesion is self-limited.";
    expect(() => validateQuestionParts(bad, ctx)).toThrow(/refers to another option/);
  });

  it("rejects too few distractors, duplicates, and a stem that is not a question", () => {
    expect(() =>
      validateQuestionParts(parts({ distractors: parts().distractors.slice(0, 3) }), ctx)
    ).toThrow(/at least 4 distractors/);

    const dup = parts();
    dup.distractors[1] = { ...dup.distractors[0] };
    expect(() => validateQuestionParts(dup, ctx)).toThrow(/Duplicate answer option/);

    const open = parts();
    open.stems[0] = "A man has a plaque on the trunk.";
    expect(() => validateQuestionParts(open, ctx)).toThrow(/does not end in a question/);
  });

  it("holds IHC options to the ones built in code", () => {
    const supplied = [
      "CD34+, S100-, SMA-, Desmin-",
      "CD34-, S100+, SMA-, Desmin-",
      "CD34-, S100-, SMA+, Desmin+",
      "CD34+, S100+, SMA-, Desmin+",
      "CD34-, S100-, SMA+, Desmin-",
    ];
    const stems = [
      "A 38-year-old man has a slowly enlarging plaque on the trunk. Which immunophenotype is most consistent with this case?",
    ];
    const ihc = parts({
      stems,
      correct: { text: supplied[0], explanation: "This pattern fits the entity." },
      distractors: supplied
        .slice(1)
        .map((text) => ({ text, explanation: "This pattern fits a mimic." })),
    });
    const ihcCtx = { ...ctx, kind: "ihc" as const, suppliedOptions: supplied };
    expect(() => validateQuestionParts(ihc, ihcCtx)).not.toThrow();

    ihc.distractors[0].text = "CD34-, S100+, SMA-, Desmin+";
    expect(() => validateQuestionParts(ihc, ihcCtx)).toThrow(/supplied immunophenotype/);
  });
});

describe("assembleQuestion", () => {
  it("always yields five options with exactly one correct, whatever is drawn", () => {
    const p = parts();
    const seen = new Set<string>();
    for (let seed = 0; seed < 200; seed++) {
      let s = seed + 1;
      const random = () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
      };
      const { question, picks } = assembleQuestion(p, random);
      expect(question.options).toHaveLength(DISTRACTORS_PER_QUESTION + 1);
      expect(question.options.filter((o) => o.is_correct)).toHaveLength(1);
      expect(question.options.find((o) => o.is_correct)?.text).toBe(p.correct.text);
      expect(question.options.map((o) => o.id)).toEqual(["A", "B", "C", "D", "E"]);
      expect(new Set(question.options.map((o) => o.text)).size).toBe(5);
      expect(question.stem).toBe(p.stems[picks.stem]);
      expect(picks.distractors).toHaveLength(DISTRACTORS_PER_QUESTION);
      seen.add(`${picks.stem}|${picks.distractors.join(",")}`);
    }
    // Two stems and 6-choose-4 pools: far more than one fixed question.
    expect(seen.size).toBeGreaterThan(10);
  });
});

describe("parseQuestionParts", () => {
  it("reads fenced JSON with a trailing comma and a single reference string", () => {
    const raw =
      '```json\n{"title":"T","teaching_point":"P","question_references":"WHO","stems":["A?","B?"],' +
      '"correct":{"text":"X","explanation":"e"},"distractors":[{"text":"Y","explanation":"f"},]}\n```';
    const p = parseQuestionParts(raw);
    expect(p.stems).toEqual(["A?", "B?"]);
    expect(p.references).toEqual(["WHO"]);
    expect(p.distractors).toEqual([{ text: "Y", explanation: "f" }]);
  });

  it("throws when there is no JSON at all", () => {
    expect(() => parseQuestionParts("I cannot help with that")).toThrow(/No JSON/);
  });
});

describe("buildWsiQuestionPrompt parts format", () => {
  const slide = {
    id: "x",
    repository: "PathPresenter",
    category: "Skin pathology",
    subcategory: "Skin",
    diagnosis: "Dermatofibrosarcoma protuberans",
    stain_type: "H&E",
  } as unknown as VirtualSlide;

  it("asks for stems and a pool, and leaves the runtime prompt unchanged", () => {
    const runtime = buildWsiQuestionPrompt(slide, "molecular");
    const stored = buildWsiQuestionPrompt(slide, "molecular", [], "parts");
    expect(runtime).toContain('"answer_options"');
    expect(runtime).toContain("four distractors");
    expect(stored).toContain('"stems"');
    expect(stored).toContain('"distractors"');
    expect(stored).not.toContain('"answer_options"');
    expect(stored).not.toMatch(/four distractors/i);
  });
});
