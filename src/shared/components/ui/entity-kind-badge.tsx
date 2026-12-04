import { Badge } from "@/shared/components/ui/badge";
import { cn } from "@/shared/utils";

/**
 * What a knowledge-base subject IS — as distinct from the role it plays in any
 * one volume.
 *
 * The rebuilt knowledge base has three subject kinds (`concepts.kind`):
 * diagnosis, category and syndrome. `neoplasm` / `non_neoplastic` are the old
 * knowledge base's kinds, kept so a stored value still renders.
 */
export type EntityKind = "diagnosis" | "neoplasm" | "category" | "syndrome" | "non_neoplastic";

const STYLE: Record<EntityKind, { label: string; className: string }> = {
  diagnosis: { label: "Diagnosis", className: "border-slate-300 bg-slate-50 text-slate-700" },
  neoplasm: { label: "Neoplasm", className: "border-slate-300 bg-slate-50 text-slate-700" },
  syndrome: { label: "Syndrome", className: "border-violet-300 bg-violet-50 text-violet-700" },
  non_neoplastic: {
    label: "Non-neoplastic",
    className: "border-emerald-300 bg-emerald-50 text-emerald-700",
  },
  category: { label: "Grouping", className: "border-amber-300 bg-amber-50 text-amber-700" },
};

export function EntityKindBadge({
  kind,
  className,
}: {
  kind: string | null | undefined;
  className?: string;
}) {
  const s = STYLE[(kind ?? "diagnosis") as EntityKind] ?? STYLE.diagnosis;
  return (
    <Badge variant="outline" className={cn(s.className, className)}>
      {s.label}
    </Badge>
  );
}
