// Pure transform from the published WSI cases JSON to VirtualSlide entries.
//
// Lives apart from the hook that fetches it so a script can build exactly the
// slides the client sees (same ids, same fields) without importing React.
import { VirtualSlide } from "@/shared/types/virtual-slides";
import { log } from "@/shared/utils/logging";
import { isHiddenRepository } from "@/shared/utils/domain/repository";
import { isHiddenSlideId } from "@/shared/utils/domain/hidden-sources";

/**
 * A case in the question corpus.
 *
 * Two sources share this file. PathPresenter cases carry the author's own
 * immuno/molecular notes and reach the viewer through a pre-resolved DZI. WHO
 * haematolymphoid cases come from the curation tool instead — a slide from the
 * virtual-slides corpus paired with the WHO entity as its answer — and carry a
 * `repository` the tile-source resolver knows how to open by host. Fields the
 * second kind uses are optional, so a PathPresenter case is unchanged.
 */
interface WsiQuestionCase {
  authors?: string[] | string;
  clinical_history?: string;
  chapter?: string;
  organ_system?: string;
  diagnosis?: string;
  url?: string;
  pages?: string;
  microscopic_features?: string;
  other_prognostic_factors?: string;
  immuno_profile?: string;
  molecular_profile?: string;
  differential_diagnosis?: string;
  /** Deep Zoom manifest on PathPresenter's Azure Blob containers. Resolved ahead of
   *  time and published with the corpus: `url` is a Vue case page, not a slide, so
   *  the in-house viewer has nothing to work from without this. 808/875 have one —
   *  the rest never had a pyramid built. */
  tile_source_url?: string;

  // --- WHO haematolymphoid cases (curation-derived) ---
  /** Corpus id (e.g. "leeds_1234"), used verbatim so history de-duplication works. */
  slide_id?: string;
  /** Drives the tile-source resolver; PathPresenter is assumed when absent. */
  repository?: string;
  stain?: string;
  preview_image_url?: string;
  /** What the slide physically is ("peripheral blood smear"), so the question
   *  writer cannot invent a procedure that contradicts it. */
  specimen?: string;
  /** "who-entity" when the profiles describe the entity rather than this case. */
  profile_source?: string;
}

// Convert the PathPresenter cases JSON into VirtualSlide entries, dropping any
// without a usable remote URL.
export function transformWsiCases(raw: unknown, hiddenPrefixes: string[] = []): VirtualSlide[] {
  const json = raw as { cases?: WsiQuestionCase[] };
  const pathPresenterCases = (json.cases || []) as WsiQuestionCase[];

  const entries: VirtualSlide[] = pathPresenterCases.map((pathCase, index) => {
    // Curated cases bring their own corpus id; PathPresenter cases are numbered.
    const caseId = pathCase.slide_id || `pathpresenter_${index + 1}`;

    // Parse authors - handle both string and array formats
    let authorsArray: string[] = [];
    if (pathCase.authors) {
      if (Array.isArray(pathCase.authors)) {
        authorsArray = pathCase.authors;
      } else if (typeof pathCase.authors === "string") {
        authorsArray = [pathCase.authors];
      }
    }

    // Extract age and gender from clinical history if available
    const clinicalHistory = pathCase.clinical_history || "";
    const ageMatch = clinicalHistory.match(/(\d+)[-\s]?year[-\s]?old/i);
    const genderMatch = clinicalHistory.match(/\b(male|female|man|woman)\b/i);

    return {
      id: caseId,
      repository: pathCase.repository || "PathPresenter",
      category: pathCase.chapter || "Unknown",
      subcategory: pathCase.organ_system || "Unknown",
      diagnosis: pathCase.diagnosis || "Unknown diagnosis",
      patient_info: `${pathCase.organ_system || "Unknown organ"} case from PathPresenter`,
      age: ageMatch ? ageMatch[1] : null,
      gender: genderMatch ? genderMatch[1].toLowerCase() : null,
      clinical_history: clinicalHistory,
      stain_type: pathCase.stain || "H&E", // PathPresenter records none; assume H&E
      image_url: pathCase.url,
      slide_url: pathCase.url,
      case_url: pathCase.url,
      tileSourceUrl: pathCase.tile_source_url,
      thumbnail_url: "",
      preview_image_url: pathCase.preview_image_url || "",
      magnification: "Variable",
      organ_system: pathCase.organ_system,
      difficulty_level: "medium",
      keywords: [],
      other_urls: [],
      source_metadata: {
        pages: pathCase.pages,
        microscopic_features: pathCase.microscopic_features,
        other_prognostic_factors: pathCase.other_prognostic_factors,
        immuno_profile: pathCase.immuno_profile,
        molecular_profile: pathCase.molecular_profile,
        differential_diagnosis: pathCase.differential_diagnosis,
        specimen: pathCase.specimen,
        profile_source: pathCase.profile_source,
        authors: authorsArray,
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  });

  // Filter out any entries without valid URLs, and cases from hidden sources — either the
  // hard-coded list (MGH — see isHiddenRepository) or the manifest's hidden_sources, by
  // the slide-id prefix the manifest declares (curated cases carry their corpus id;
  // PathPresenter cases are minted "pathpresenter_<n>", so its prefix hides them too).
  const validEntries = entries.filter(
    (slide) =>
      !isHiddenRepository(slide.repository) &&
      !isHiddenSlideId(slide.id, hiddenPrefixes) &&
      slide.image_url &&
      slide.image_url.startsWith("http") &&
      !slide.image_url.includes("localhost")
  );

  log.debug(
    `[WSI Data] ✅ Loaded ${validEntries.length} PathPresenter cases (from ${pathPresenterCases.length} total cases)`
  );

  if (validEntries.length === 0) {
    log.warn("[WSI Data] ⚠️ No valid PathPresenter cases found! This may cause loading issues.");
  }

  return validEntries;
}
