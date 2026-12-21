import { Metadata } from "next";
import { generateMetadata } from "@/shared/utils/seo";

export const metadata: Metadata = generateMetadata({
  title: "Flow Cytometry Viewer",
  description:
    "Open your own FCS files and gate them in the browser: plots, populations, automatic gating and UMAP. The files are read on your computer and never uploaded.",
  keywords: ["flow cytometry", "FCS viewer", "gating", "UMAP", "immunophenotyping"],
  url: "/tools/flow",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
