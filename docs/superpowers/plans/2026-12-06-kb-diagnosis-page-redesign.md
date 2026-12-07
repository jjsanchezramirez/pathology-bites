# Diagnosis page (/e) redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `/e/<slug>` as layout B: hero, sticky contents left, one reading column, sticky "At a glance" panel right, sections in WHO order, repeated WHO sentences merged.

**Architecture:** All shaping is pure functions in a new `lib/page-layout.ts` (unit-tested); three small components (`page-toc.tsx` client, `at-a-glance.tsx`, `who-sentences.tsx`); the page file only fetches and composes. The throwaway mockup `src/app/debug/kb-redesign/` is the visual reference. No reader / SQL change.

**Tech Stack:** Next.js 15 App Router (server component page), React 19, Tailwind v4, Vitest, `next/font/google` (Source Serif 4).

**Spec:** `docs/superpowers/specs/2026-12-06-kb-diagnosis-page-redesign-design.md`

## Global Constraints

- Same content as today; nothing paraphrased or generated; only `facts.shown` rows (the reader already guarantees it).
- WHO text: at most one attributed sentence per merged group (`Excerpt.excerpt`, already cut by `selectExcerpts`). **Exception (owner decision 2026-12-06): WHO essential and desirable diagnostic criteria are shown in full**. They are facts by definition and need no fact check.
- Mobile is a first-class target (owner, 2026-12-06): every task is checked at 375 px, with no horizontal page scroll and tap targets of at least 40 px.
- A frequency word only beside a number: use `frequencyText()` as is.
- Badges / imports / toasts per CLAUDE.md; `@/` imports; prettier via `npm run lint`.
- The navbar is fixed and 56 px tall: page top padding stays `pt-24 md:pt-28`; sticky elements use `top-20`.
- Section order (spec, verbatim): Images & virtual slide → Epidemiology → Site → Clinical features → Etiology and pathogenesis → Gross → Histology → Cytology → Immunohistochemistry → Molecular → Differential diagnosis → Diagnostic criteria → Grading and staging → Prognosis → Classification → Subtypes; other topics keep `topics.position` order after Prognosis.

## Review Focus

- A diagnosis with no facts, no images and one WHO book (most of ~570 leaf pages): no empty headings, no empty panel blocks, contents list only present sections.
- A category page (`kind = 'category'`, many children, no WHO excerpts): page still renders; panel hides when it has nothing.
- Two WHO sentences that share many words but say different things (5th vs 6th ed. "Most GISTs are sporadic…" vs "…5–10% occur in association with syndromes"): must NOT merge.
- Narrow screens (< `lg`): the panel stacks under the hero. The contents become a sticky horizontal jump bar under the navbar that scrolls sideways and highlights the active chip. Fact tables scroll inside their own box (`overflow-x-auto`) and never scroll the page.
- A diagnosis with WHO criteria in two editions (5e + 6e): show only the newest edition's criteria, with its book chip. Never interleave editions.
- Criteria passages with no "Essential:"/"Desirable:" prefix (older chapters): show the passage as one essential block.
- Old-slug visits (`via_former_slug`) and the canonical/metadata path are untouched.

---

### Task 1: Pure layout helpers

**Files:**
- Modify: `src/features/public/knowledge/lib/queries.ts` (add `entityCriteria`; the `kb_pages_entity` RPC returns only the FIRST passage per section, so the "Desirable:" passage never arrives through it)
- Modify: `src/features/public/knowledge/lib/types.ts` (add `CriteriaPassage`)
- Create: `src/features/public/knowledge/lib/page-layout.ts`
- Test: `src/features/public/knowledge/lib/page-layout.test.ts`

**Interfaces:**
- Produces:
  - `shortBook(title: string | null): string` — `"Digestive System Tumours (6th ed.)"` → `"Digestive System 6e"`; `"Soft Tissue and Bone Tumours (6th ed.)"` → `"Soft Tissue & Bone 6e"`.
  - `interface MergedSentence { text: string; books: { label: string; url: string | null }[] }`
  - `mergeSentences(items: Excerpt[]): MergedSentence[]` — keeps input order; merges when token overlap / min(set sizes) > 0.75 over lower-cased words of length > 2 after `plainText()`, AND the numbers (`/\d+(\.\d+)?%?/g`) in both sentences are identical.
  - `interface PageSection { id: string; label: string; sentences: MergedSentence[] }`
  - `orderSections(excerpts: Excerpt[]): PageSection[]` — drops `definition`; groups by topic; orders by `SECTION_ORDER = ["epidemiology","site","clinical","etiology","gross","histology","cytology","ihc","molecular","differential","criteria","staging","prognosis"]`, unknown topics after in input order; `id` = topic code.
  - `nameLine(names: NameRow[]): { abbreviations: string[]; also: string[]; former: string[] }` — case-insensitive distinct; a former name that is just `X (ABBR)` of another former name is dropped; abbreviations not repeated in `former`.
  - `interface CriteriaPassage { chapter_id: string; position: number; body: string }` (types.ts)
  - `entityCriteria = cache(async (chapterIds: string[]): Promise<CriteriaPassage[]>)` in queries.ts — `createKbClient().from("source_copies").select("source_id, source_text(position, body)").in("source_id", ids).eq("is_current", true).eq("source_text.topic", "criteria").order("position", { referencedTable: "source_text" })`, flattened; `[]` on error or empty ids. Not unit-tested (I/O); exercised in Task 3.
  - `interface Criteria { essential: string[]; desirable: string[]; book: { label: string; url: string | null } }`
  - `criteriaOf(excerpts: Excerpt[], passages: CriteriaPassage[]): Criteria | null`:
    - Picks the chapter: among `excerpts` with topic `criteria`, the highest `edition` (null lowest), ties → first in input order. (`year` is null in production; do not use it.) Book chip = `shortBook(excerpt.book)` + excerpt `url`.
    - Uses that chapter's passages in `position` order.
    - Strips a leading `Essential:` / `Desirable:` (case-insensitive) and routes the passage to that list.
    - Splits each passage on `;` into trimmed items and drops a trailing `.`.
    - An unprefixed passage goes to essential.
    - Returns null when there is nothing.
  - `interface Glance { criteria: Criteria | null; positive: EntityFact[]; negative: EntityFact[]; molecular: EntityFact[]; classifiedAs: Placement | null; icdo: string[] }`
  - `glanceOf(d: EntityPageData, criteria: Criteria | null): Glance` — criteria passed through; positive/negative = non-alternative `test_result` facts split on `/neg|absent|loss/i` of `result`, each capped at 8 in input order; molecular = first 3 non-alternative `carries`; classifiedAs = first of `d.parents` with `who: true` else `d.parents[0]` else null; icdo = distinct `names` with `code_system === "ICD-O"`.

- [ ] **Step 1: Write failing tests** in `page-layout.test.ts`:
  - `shortBook` on the two titles above.
  - `mergeSentences`: the three GIST "Site" sentences (Digestive 6e, Soft Tissue 6e "gastrointestinal tract", Digestive 5e with 54%/30%/5%) → 2 groups (5e differs in numbers); first group has 2 books.
  - `mergeSentences`: "Most GISTs are sporadic with no known predisposing factors." vs "Most GISTs are sporadic; 5–10% occur in association with a variety of syndromes." → 2 groups.
  - `orderSections`: input topics `["criteria","epidemiology","ihc","definition","gross"]` → ids `["epidemiology","gross","ihc","criteria"]`.
  - `nameLine`: GIST names (`gastrointestinal autonomic nerve sheath tumour`, `… (GANT)`, abbreviation `GANT`, `GIST`) → former has the long name once, abbreviations `["GANT","GIST"]`.
  - `criteriaOf` on GIST (production text): chapter A edition 6 passages "Essential: an intramural, submucosal, or subserosal mass; spindle cell, epithelioid, or mixed morphology; KIT and/or DOG1 expression." (pos 27) + "Desirable: demonstration of KIT or PDGFRA gene mutations (~85% of tumours)." (pos 28); chapter B edition 5 with "Essential: …; SDHB loss in SDH-deficient GISTs." → essential `["an intramural, submucosal, or subserosal mass", "spindle cell, epithelioid, or mixed morphology", "KIT and/or DOG1 expression"]`, desirable `["demonstration of KIT or PDGFRA gene mutations (~85% of tumours)"]`, book label `Digestive System 6e`. Passages given out of position order come back in order. An unprefixed row → essential only. No rows → null.
  - `glanceOf` on a minimal `EntityPageData` with CD117 positive, desmin negative, an alternative row, 4 `carries`: positive `[CD117]`, negative `[desmin]`, molecular length 3, alternative excluded; empty page → all empty/null.
- [ ] **Step 2: Run** `npx vitest run src/features/public/knowledge/lib/page-layout.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** the five functions above in `page-layout.ts` (reuse `plainText`, `bookTitle` from `./format`).
- [ ] **Step 4: Run** the same command — expect PASS; then `npx vitest run src/features/public/knowledge` — all pass.
- [ ] **Step 5: Commit** `feat(knowledge): page layout helpers for the /e redesign`.

### Task 2: Components

**Files:**
- Create: `src/features/public/knowledge/components/page-toc.tsx` (client; from `src/app/debug/kb-redesign/toc.tsx`)
- Create: `src/features/public/knowledge/components/who-sentences.tsx`
- Create: `src/features/public/knowledge/components/at-a-glance.tsx`

**Interfaces:**
- Consumes: Task 1 types.
- Produces:
  - `PageToc({ items }: { items: { id: string; label: string; count?: number }[] })` — scroll-spy threshold 140 px from viewport top; "Back to top" to `#top`. One component, two renderings:
    - `lg` and up: a vertical list.
    - Below `lg`: a `sticky top-14` full-bleed bar of `h-10` chips (`overflow-x-auto`, scrollbar hidden). The active chip is kept in view with `scrollIntoView({inline:"center",block:"nearest"})`.
  - `WhoSentences({ sentences }: { sentences: MergedSentence[] })` — each sentence a serif paragraph via `ProseText`, followed by one chip per book (`WHO <label>`, link to chapter, `rounded-full border-slate-200 bg-slate-50 text-xs`).
  - `AtAGlance({ glance, slideHref }: { glance: Glance; slideHref: string | null })` — blocks in order Diagnosis (an "Essential" bullet list, then a "Desirable" bullet list in muted text, then the book chip; on mobile, more than 4 essential items show 4 + "Show all") / Immunoprofile (positive chips emerald, negative chips rose, figure from `frequencyText(f).figure` when present, each links `/m/<slug>`) / Molecular / Classified as / ICD-O + "Virtual slide" link; every block hidden when empty; whole panel returns `null` when all are empty.

- [ ] **Step 1:** Implement the three components (visuals per the mockup's variant B).
- [ ] **Step 2: Run** `npx tsc --noEmit -p . 2>&1 | grep knowledge` — expect no output; `npx eslint src/features/public/knowledge` — clean.
- [ ] **Step 3: Commit** `feat(knowledge): contents, WHO sentences and at-a-glance components`.

### Task 3: Rebuild the /e page

**Files:**
- Modify: `src/app/(public)/e/[slug]/page.tsx` (render function and local helpers; `generateMetadata`, `generateStaticParams`, `revalidate` unchanged)

**Interfaces:**
- Consumes: Tasks 1–2; `entityImages()`, `ImageGallery`; `SlideMatch` from `@/features/public/tools/ihc/components/reference-media`; `EntityFactTable`.

- [ ] **Step 1:** Rewrite the render: `id="top"` wrapper with the serif font class; hero (kind label, `h1` `text-4xl md:text-5xl`, definition lede `text-lg md:text-xl` serif, `nameLine` sentence); grid `lg:grid-cols-[13rem_minmax(0,1fr)_18rem]` (contents: `PageToc` vertical at `lg+` in `sticky top-20`, jump bar below `lg`; panel `sticky top-20`, below `lg` the panel renders after the hero); main column order per Global Constraints. Images section: gallery + `<SlideMatch name={concept.name} aliases={also} />` (id `media`). IHC section (id `kb-ihc`): `EntityFactTable` on non-alternative stains, the alternatives as one `text-xs text-muted-foreground` line each ("Either CD117 or DOG1: positive, usually (95%–99%) · 5 sources"), then WHO `ihc` sentences. Molecular (id `kb-molecular`) the same with `carries` and the WHO `molecular` sentences. Classification: one row per placement (`WHO <shortBook>` left, parent link right). Subtypes inline. Headings `scroll-mt-24` (`scroll-mt-28` below `lg` to clear the jump bar). Wrap each `EntityFactTable` in `overflow-x-auto`. Image grid 2 columns below `sm`. Contents items = present sections only.
- [ ] **Step 2: Verify in the browser** (dev server `pb-dev-3000`): `/e/gastrointestinal-stromal-tumour` at 1440×900 — panel shows 4 essential + desirable criteria (6e), CD117/DOG1/CD34 chips, KIT/PDGFRA; Site sentence appears once with 3 chips; contents highlight follows scroll; `/e/gastrointestinal-stromal-tumour` at 375 px (`resize_window` preset mobile) — no horizontal page scroll (`document.documentElement.scrollWidth <= innerWidth`), the jump bar sticks and scrolls sideways, the panel sits under the hero, and fact tables scroll inside their box; a leaf with no facts (pick one from `kb_shipped`: `select c.slug from concepts c where c.kind='diagnosis' and not exists (select 1 from facts f where f.subject_id=c.id and f.shown) limit 1`) — no empty headings or panel; a category page renders.
- [ ] **Step 3: Run** `npx tsc --noEmit -p .` (only the known debug-route errors), `npm run lint`, `npx vitest run src/features/public/knowledge`.
- [ ] **Step 4: Commit** `feat(knowledge): /e redesign — contents, at a glance, WHO order`.
