"use client";

import { useEffect } from "react";
import { VirtualSlide } from "@/shared/types/virtual-slides";
import { loadR2Json, useR2Json } from "@/shared/hooks/use-r2-json";
import { createManifestResolver } from "@/shared/config/r2-manifest";
import { toast } from "@/shared/utils/ui/toast";
import { slideMatchesCategory } from "@/features/user/wsi-questions/components/wsi-question-generator-utils";
import { R2_DATA_PUBLIC_URL } from "@/shared/config/r2-public-urls";
import { hiddenSlidePrefixesFromManifest } from "@/shared/utils/domain/hidden-sources";
import { transformWsiCases } from "@/features/user/wsi-questions/utils/wsi-case-transform";

// WSI data URL - using the optimized PathPresenter cases.
//
// v=who-1 (Aug 2026): the object gained WHO-derived immuno/molecular profiles
// for 429 cases and is now stored brotli again (6.3x, 1.23MB -> 197KB). It had
// silently reverted to plain JSON at some earlier republish, which is the exact
// trap this pipeline is prone to — verify with
//   curl -sI -H 'Accept-Encoding: br' <url> | grep -i content-encoding
// after every publish, not just the ones where compression is the point.
// The `v` param is a cache-buster, not a real version: the object carries no
// Cache-Control and the loader fetches with `cache: "force-cache"`, so a browser
// holding the pre-tile-source copy would keep serving slides the viewer cannot
// render. Bump it whenever a republish adds a field the code depends on.
const WSI_BASE = `${R2_DATA_PUBLIC_URL}/virtual-slides`;
// FALLBACK: used only when the manifest is unreachable. The `?v=` cache-buster
// is gone — virtual-slides/manifest.json now names a content-addressed object,
// so a republish cannot be shadowed by a stale cached copy. CLAUDE.md "Caching".
const WSI_DATA_URL = `${WSI_BASE}/public_wsi_cases.json`;

// virtual-slides/manifest.json carries BOTH the search corpus (top level) and
// this cases dataset under `cases`, so the two share one pointer — and one source-health
// block. The resolver runs before the fetch + transform in loadR2Json, so the hidden
// prefixes it records are in place by the time transformWSIData filters the cases.
// Empty when the manifest is unreachable or predates source health (hidden-sources.ts).
let hiddenPrefixes: string[] = [];
const resolveWsiCasesUrl = (() => {
  const r = createManifestResolver(`${WSI_BASE}/manifest.json`, { cases: WSI_DATA_URL });
  return async () => {
    const resolved = await r();
    hiddenPrefixes = hiddenSlidePrefixesFromManifest(resolved.manifest);
    return resolved.urls.cases;
  };
})();

const transformWSIData = (raw: unknown): VirtualSlide[] => transformWsiCases(raw, hiddenPrefixes);

// Imperative loader for callers that must `await` the dataset outside React
// (e.g. use-wsi-question-generator). Shares the per-URL module cache with the
// hook via loadR2Json — no extra fetch.
export function loadClientWSIData(): Promise<VirtualSlide[]> {
  return loadR2Json<VirtualSlide[]>({
    url: WSI_DATA_URL,
    resolveUrl: resolveWsiCasesUrl,
    transform: transformWSIData,
    label: "WSI data",
  });
}

export interface UseClientWSIDataResult {
  wsiData: VirtualSlide[] | null;
  isLoading: boolean;
  error: string | null;
  selectRandomWSI: () => VirtualSlide | null;
  getWSIByCategory: (category: string) => VirtualSlide[];
  getWSIByDiagnosis: (diagnosis: string) => VirtualSlide[];
}

export function useClientWSIData(): UseClientWSIDataResult {
  const {
    data: wsiData,
    isLoading,
    error,
  } = useR2Json<VirtualSlide[]>({
    url: WSI_DATA_URL,
    resolveUrl: resolveWsiCasesUrl,
    transform: transformWSIData,
    label: "WSI data",
  });

  // Surface load failures as toasts (network blips, laptop sleep/wake, etc.)
  useEffect(() => {
    if (!error) return;
    if (error.includes("Timed out")) {
      toast.error("Request timed out. Please check your network connection.");
    } else if (/network|Failed to fetch/i.test(error)) {
      toast.error("Network connection interrupted. Please refresh the page.");
    } else {
      toast.error(error);
    }
  }, [error]);

  const selectRandomWSI = (): VirtualSlide | null => {
    if (!wsiData || wsiData.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * wsiData.length);
    return wsiData[randomIndex];
  };

  const getWSIByCategory = (category: string): VirtualSlide[] => {
    if (!wsiData) return [];
    return wsiData.filter((slide) => slideMatchesCategory(slide.category, category));
  };

  const getWSIByDiagnosis = (diagnosis: string): VirtualSlide[] => {
    if (!wsiData) return [];
    return wsiData.filter((slide) =>
      slide.diagnosis.toLowerCase().includes(diagnosis.toLowerCase())
    );
  };

  return {
    wsiData,
    isLoading,
    error,
    selectRandomWSI,
    getWSIByCategory,
    getWSIByDiagnosis,
  };
}
