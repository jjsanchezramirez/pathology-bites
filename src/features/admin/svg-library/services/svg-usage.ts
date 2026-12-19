import { createClient } from "@/shared/services/client";

interface Place {
  title: string;
  /** Whatever the place stores; searched as text. */
  content: unknown;
}

/**
 * Where each SVG is shown. Matched by storage path: lessons keep the file's URL, and not all of them
 * its id.
 */
export function usageOf(svgs: { name: string; storage_path: string }[], places: Place[]) {
  const texts = places.map((p) => ({ title: p.title, text: JSON.stringify(p.content) }));
  return svgs.map((s) => ({
    name: s.name,
    usedIn: texts.filter((p) => p.text.includes(s.storage_path)).map((p) => p.title),
  }));
}

/** Every SVG with the Lesson Studio sequences and learning lessons that show it, drafts included. */
export async function fetchSvgUsage() {
  const supabase = createClient();
  const [svgs, sequences, lessons] = await Promise.all([
    supabase.from("svg_assets").select("name, storage_path").order("name"),
    supabase.from("interactive_sequences").select("title, sequence_data").order("id"),
    supabase
      .from("lessons")
      .select("title, content, content_markdown, cover_image_url")
      .order("id"),
  ]);
  // A list that failed to load must not make files look unused.
  const error = svgs.error ?? sequences.error ?? lessons.error;
  if (error) throw new Error(error.message);
  return usageOf(svgs.data ?? [], [
    ...(sequences.data ?? []).map((s) => ({ title: s.title, content: s.sequence_data })),
    ...(lessons.data ?? []).map(({ title, ...content }) => ({ title, content })),
  ]);
}
