/**
 * The "At a glance" panel of a diagnosis page: WHO diagnostic criteria in full
 * (essential, desirable, and — where the source does not say which — a neutral
 * "WHO diagnostic criteria" list), the immunoprofile (green, rose and neutral
 * chips), the top molecular findings, one WHO placement and the ICD-O codes. Every block is hidden when it has nothing; the panel is null
 * when all are. Shaping lives in lib/page-layout.ts (glanceOf); this renders.
 */
import Link from "next/link";

import { EssentialCriteriaList } from "@/features/public/knowledge/components/essential-criteria-list";
import { WhoBookChip } from "@/features/public/knowledge/components/who-sentences";
import { conceptHref, frequencyText } from "@/features/public/knowledge/lib/format";
import { shortBook, type CriteriaSet, type Glance } from "@/features/public/knowledge/lib/page-layout";
import type { EntityFact } from "@/features/public/knowledge/lib/types";

/** Below lg a panel link is a 40 px tap target; from lg up it keeps the compact size. */
const TAP = "inline-flex min-h-10 items-center lg:min-h-0";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-xs font-medium text-slate-500">{title}</h3>
      {children}
    </section>
  );
}

function Notes({ notes }: { notes: string[] }) {
  if (notes.length === 0) return null;
  return (
    <div className="flex flex-col gap-1 text-xs leading-snug text-slate-500">
      {notes.map((note, i) => (
        <p key={i}>
          <span className="font-semibold">Note:</span> {note}
        </p>
      ))}
    </div>
  );
}

/** One WHO criteria set; `label` is shown when the chapter has more than one. */
function CriteriaSetView({ set, label }: { set: CriteriaSet; label: string | null }) {
  return (
    <div className={label ? "flex flex-col gap-2 border-l-2 border-slate-200 pl-3" : "flex flex-col gap-2"}>
      {label && <div className="text-xs font-semibold text-slate-500">{label}</div>}
      {set.essential.length > 0 && (
        <div className="flex flex-col gap-1">
          <div className="text-xs font-semibold text-slate-700">Essential</div>
          <EssentialCriteriaList items={set.essential} />
        </div>
      )}
      {set.desirable.length > 0 && (
        <div className="flex flex-col gap-1">
          <div className="text-xs font-semibold text-slate-500">Desirable</div>
          <ul className="list-disc space-y-1 pl-4 text-sm leading-snug text-slate-500 marker:text-slate-300">
            {set.desirable.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      <Notes notes={set.notes} />
    </div>
  );
}

/** "+" / "−" for the plain results; any other result ("variable", "focal") is printed as given. */
function resultMark(result: string): string {
  if (/^positive$/i.test(result)) return "+";
  if (/^negative$/i.test(result)) return "−";
  return ` ${result}`;
}

const CHIP_TONE = {
  positive: "border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-300",
  negative: "border-rose-200 bg-rose-50 text-rose-800 hover:border-rose-300",
  other: "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
} as const;

function StainChips({ facts, tone }: { facts: EntityFact[]; tone: keyof typeof CHIP_TONE }) {
  const shown = facts.filter((f) => f.object);
  if (shown.length === 0) return null;
  const color = CHIP_TONE[tone];
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((f, i) => {
        const object = f.object!;
        const figure = frequencyText(f).figure;
        return (
          <Link
            key={`${object.id}-${i}`}
            href={conceptHref(object)}
            title={`${object.name}: ${f.result}${figure ? ` (${figure})` : ""}`}
            className={`${TAP} rounded-full border px-3 py-0.5 text-xs font-medium transition-colors lg:px-2 ${color}`}
          >
            {object.name}
            {resultMark(f.result)}
            {figure && <span className="ml-1 font-normal tabular-nums opacity-70">{figure}</span>}
          </Link>
        );
      })}
    </div>
  );
}

export function AtAGlance({ glance }: { glance: Glance }) {
  const { criteria, positive, negative, other, molecular, classifiedAs, icdo } = glance;
  const molecularShown = molecular.filter((f) => f.object);
  const hasStains = [positive, negative, other].some((list) => list.some((f) => f.object));
  const hasCriteria =
    criteria !== null &&
    criteria.sets.length + criteria.unlabelled.length > 0;

  if (!hasCriteria && !hasStains && molecularShown.length === 0 && !classifiedAs && icdo.length === 0) {
    return null;
  }

  return (
    <aside
      aria-label="At a glance"
      className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 font-sans sm:p-5"
    >
      <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase">At a glance</div>

      {hasCriteria && criteria && (
        <Block title="Diagnosis">
          <Notes notes={criteria.notes} />
          {criteria.sets.length > 1 && (
            <p className="text-xs leading-snug text-slate-500">
              WHO gives a separate set of criteria for each tumour or subtype in this chapter.
            </p>
          )}
          {criteria.sets.map((set, i) => (
            <CriteriaSetView
              key={i}
              set={set}
              label={
                criteria.sets.length > 1 ? (set.label ?? `Set ${i + 1} of ${criteria.sets.length}`) : null
              }
            />
          ))}
          {criteria.unlabelled.length > 0 && (
            <div className="flex flex-col gap-1">
              <div className="text-xs font-semibold text-slate-700">WHO diagnostic criteria</div>
              <EssentialCriteriaList items={criteria.unlabelled} />
            </div>
          )}
          <div>
            <WhoBookChip book={criteria.book} touch />
          </div>
        </Block>
      )}

      {hasStains && (
        <Block title="Immunoprofile">
          <StainChips facts={positive} tone="positive" />
          <StainChips facts={negative} tone="negative" />
          <StainChips facts={other} tone="other" />
        </Block>
      )}

      {molecularShown.length > 0 && (
        <Block title="Molecular">
          <ul className="space-y-1 text-sm">
            {molecularShown.map((f, i) => {
              const object = f.object!;
              const figure = frequencyText(f).figure;
              return (
                <li key={`${object.id}-${i}`} className="flex items-center justify-between gap-3">
                  <Link
                    href={conceptHref(object)}
                    className={`${TAP} min-w-0 break-words text-slate-800 hover:underline`}
                  >
                    {object.name}
                  </Link>
                  {figure && <span className="shrink-0 tabular-nums text-slate-500">{figure}</span>}
                </li>
              );
            })}
          </ul>
        </Block>
      )}

      {classifiedAs && (
        <Block title="Classified as">
          <div className="text-sm">
            <Link
              href={`/e/${classifiedAs.parent.slug}`}
              className={`${TAP} text-slate-800 hover:underline`}
            >
              {classifiedAs.parent.name}
            </Link>
            <div className="text-xs text-slate-500">
              {classifiedAs.who ? `WHO ${shortBook(classifiedAs.book)}` : classifiedAs.book}
            </div>
          </div>
        </Block>
      )}

      {icdo.length > 0 && (
        <Block title="ICD-O">
          <div className="font-mono text-sm text-slate-700">{icdo.join(", ")}</div>
        </Block>
      )}
    </aside>
  );
}
