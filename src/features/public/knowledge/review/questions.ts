/**
 * Published bank questions filed under a diagnosis (main project `questions.entity_id` = the KB
 * concept id; nothing joins across the two projects, so the id is matched here). Same shape the
 * front page's demo question gets, so the review page reuses its QuestionCard. Read server-side
 * with the service role; a failure returns [] (the section just drops out).
 */
import "server-only";

import { cache } from "react";

import type { Question } from "@/shared/hooks/use-demo-questions";
import { createServiceRoleClient } from "@/shared/services/service-role-client";
import { log } from "@/shared/utils/logging";

type Img = {
  question_section: string;
  images: { url: string | null; alt_text: string | null; description: string | null } | null;
};

export const entityQuestions = cache(async (conceptId: string, limit = 5): Promise<Question[]> => {
  const db = createServiceRoleClient();
  const { data: qs, error } = await db
    .from("questions")
    .select(
      "id, title, stem, teaching_point, question_references, " +
        "question_options(id, text, is_correct, explanation, order_index), " +
        "question_images(question_section, order_index, images:image_id(url, alt_text, description))"
    )
    .eq("entity_id", conceptId)
    .eq("status", "published")
    .order("id")
    .limit(limit);
  if (error) {
    log.error("entityQuestions:", error.message);
    return [];
  }
  type Row = {
    id: string;
    title: string;
    stem: string;
    teaching_point: string;
    question_references: string | null;
    question_options: { id: string; text: string; is_correct: boolean; explanation: string | null; order_index: number }[];
    question_images: (Img & { order_index: number })[];
  };
  return ((qs ?? []) as unknown as Row[]).map((q) => {
    const opts = [...q.question_options].sort((a, b) => a.order_index - b.order_index);
    const imgs = [...q.question_images].sort((a, b) => a.order_index - b.order_index);
    const toImg = (r: Img) => ({
      url: r.images?.url ?? "",
      alt: r.images?.alt_text ?? "Question image",
      caption: r.images?.description ?? "",
    });
    const expl = imgs.find((r) => r.question_section === "explanation");
    return {
      id: q.id,
      title: q.title,
      body: q.stem,
      images: imgs.filter((r) => r.question_section === "stem").map(toImg),
      options: opts.map((o) => ({ id: o.id, text: o.text, correct: o.is_correct, explanation: o.explanation ?? undefined })),
      teachingPoint: q.teaching_point ?? "",
      incorrectExplanations: Object.fromEntries(
        opts.filter((o) => !o.is_correct && o.explanation).map((o) => [o.id, o.explanation!])
      ),
      references: q.question_references ? [q.question_references] : [],
      comparativeImage: expl ? toImg(expl) : undefined,
    };
  });
});
