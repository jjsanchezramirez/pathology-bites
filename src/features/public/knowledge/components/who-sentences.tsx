/**
 * WHO sentences of one page section. A sentence several books print alike is
 * shown once (merged in lib/page-layout.ts), followed by a chip per book that
 * links to its chapter. The text keeps its inline `{pmid}` markers, rendered by
 * ProseText as superscript PubMed links.
 */
import { ProseText } from "@/features/public/knowledge/components/attributed-excerpt";
import type { BookChip, MergedSentence } from "@/features/public/knowledge/lib/page-layout";

const CHIP =
  "inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-sans text-xs leading-4 not-italic text-slate-600";

/** "WHO Digestive System 6e": a link to the chapter when there is one. */
export function WhoBookChip({ book }: { book: BookChip }) {
  if (!book.url) return <span className={CHIP}>WHO {book.label}</span>;
  return (
    <a
      href={book.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${CHIP} transition-colors hover:border-slate-300 hover:text-slate-900`}
    >
      WHO {book.label}
    </a>
  );
}

export function WhoSentences({ sentences }: { sentences: MergedSentence[] }) {
  if (sentences.length === 0) return null;
  return (
    <div className="flex flex-col gap-4">
      {sentences.map((s, i) => (
        <p key={i} className="text-base leading-8 text-slate-800 md:text-[17px]">
          <ProseText body={s.text} />
          <span className="ml-1.5 inline-flex flex-wrap gap-1 align-middle">
            {s.books.map((b) => (
              <WhoBookChip key={b.label} book={b} />
            ))}
          </span>
        </p>
      ))}
    </div>
  );
}
