/**
 * The text of a marker or gene page nobody has written yet, in the review markdown: what it is,
 * how much the knowledge base knows, and the computed blocks that hold the counts. Pure, so it can
 * be tested without the page's fonts.
 */
import { markerKindOf } from "../lib/format";
import type { GenePageData, MarkerPageData } from "../lib/types";

const KIND: Record<string, string> = {
  antibody: "Antibody",
  protein: "Protein",
  stain: "Special stain",
  dye: "Special stain",
  probe: "ISH probe",
  copy_gain: "Copy gain",
  copy_loss: "Copy loss",
  altered: "Alteration",
  gene_expression: "Gene expression",
  methylation_class: "Methylation class",
  lab_test: "Lab test",
};
export const kindLabel = (k: string) => KIND[k] ?? k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, " ");

/** Text from the knowledge base, safe to put in review markdown: no citation markers or markup. */
const plain = (s: string) =>
  s
    .replace(/\s*\{[^}]*\}/g, "")
    .replace(/[*[\]|]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** The names a marker is also written as, its own name and codes left out. */
export function alsoWritten(d: MarkerPageData): string[] {
  const seen = new Set<string>([d.concept.name.toLowerCase()]);
  return d.names
    .filter((n) => n.name_type !== "code" && n.name_type !== "former_slug")
    .map((n) => n.name)
    .filter((n) => {
      const k = n.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
}

/** The overview of a marker page nobody has written yet: what it is and how much is known. */
export function markerMarkdown(d: MarkerPageData): string {
  const n = new Set(d.facts.map((f) => f.subject.id)).size;
  const what = kindLabel(d.alteration ? markerKindOf({ kind: "alteration", alteration_kind: d.alteration.kind }) : d.concept.kind).toLowerCase();
  const gene = d.alteration?.gene ?? d.genes[0] ?? null;
  const lines = ["## Overview"];
  if (d.concept.definition) lines.push(plain(d.concept.definition));
  lines.push(
    `${plain(d.concept.name)} is ${/^[aeiou]/.test(what) ? "an" : "a"} ${what}${gene ? ` of the ${plain(gene.name)} gene` : ""} with a verified result in ${n} ${n === 1 ? "diagnosis" : "diagnoses"} in the Pathology Bites knowledge base. The table counts them; each diagnosis page gives the sentences and sources behind its row.`
  );
  lines.push("## Reported in", "[[x-reported-in]]");
  if (alsoWritten(d).length) lines.push("## Names", "[[x-names]]");
  return lines.join("\n\n");
}

/** The overview of a gene page nobody has written yet. */
export function geneMarkdown(d: GenePageData): string {
  const live = d.markers.filter((m) => m.n_diagnoses > 0).length;
  return [
    "## Overview",
    `*${plain(d.gene.symbol)}*${d.full_name ? ` (${plain(d.full_name)})` : ""} is named by ${d.markers.length} ${d.markers.length === 1 ? "test or alteration" : "tests and alterations"} in the Pathology Bites knowledge base, ${live} of them with verified results. Each one's page lists the diagnoses it is reported in.`,
    "## Markers on this site",
    "[[x-markers]]",
  ].join("\n\n");
}

