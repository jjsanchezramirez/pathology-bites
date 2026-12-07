# Diagnosis page (/e) redesign — short design

Approved by the owner 2026-12-06 (layout B from the `/debug/kb-redesign` mockup; WHO essential criteria in the
at-a-glance panel; "go ahead").

## Why

The current /e page reads like PathologyOutlines/Wikipedia: long, spaced out and repetitive (the same WHO sentence
printed once per book, attribution lines longer than the quote, names listed three ways). The owner wants it to feel
like a modern knowledge base (reference: OpenEvidence's topic pages): elegant and easy to read, scrollable, with any
section one click away.

## Goals / non-goals / anti-goals

- Goal: layout and navigation only. Same content as today, shown once and denser.
- Non-goal: prose. A written synthesis per section comes later; nothing here paraphrases or generates text.
- Non-goal: /m and /g (follow once /e is settled), mobile-specific redesign beyond a sane stacked fallback.
- Anti-goal: anything that shows an unverified fact, paraphrases a frequency, or prints more WHO text than one
  attributed sentence per section (source-use policy).

## Approaches considered

- A. Sticky contents left + one reading column (closest to OpenEvidence).
- **B. A plus a sticky "At a glance" panel on the right — picked.** The key facts stay on screen while reading;
  costs width, so below `lg` the panel moves under the title and the contents collapse.
- (Rejected earlier) a written summary per section — that is the later prose project.

## Design

- **Hero:** kind label, large title, definition in a serif at reading size, all names in one sentence
  ("Abbreviated …. Also called …. Formerly …."), no separate ICD-O badges (ICD-O moves to the panel).
- **Contents (left, sticky):** every section, with counts for images/IHC/molecular, scroll-spy highlight, back to top.
- **Section order (owner: images first, then a standard WHO/PathologyOutlines order):**
  Images & virtual slide → Epidemiology → Site → Clinical features → Etiology and pathogenesis → Gross → Histology →
  Cytology → Immunohistochemistry (verified table + WHO's IHC sentence if any) → Molecular (verified table + WHO's
  molecular sentence, one heading instead of two) → Differential diagnosis → Diagnostic criteria → Grading and
  staging → Prognosis → Classification → Subtypes. Other topics keep the `topics.position` order.
- **WHO sentences:** near-identical sentences in one section merge into one; every book that printed it becomes a
  small chip linking to its chapter.
- **Fact tables:** one line per fact (marker · result · frequency · sources), subgroups indented beneath, the
  "one or more of" rows as a note under the table. Sources still open to the sentences behind a fact (existing
  behaviour kept).
- **At a glance (right, sticky):** WHO essential criteria (verbatim, attributed); immunoprofile as chips, positives
  then negatives, with the figure where a source gave one; top 3 molecular findings; "Classified as" (one WHO
  placement); ICD-O; a link to the virtual slide when one matches.
- **Virtual slide:** reuse `SlideMatch` (tools/ihc/components/reference-media.tsx) beside the images.
- **Classification / subtypes:** one line per book; subtypes inline.

## Left to the builder

Exact type scale and spacing, the serif (Source Serif 4 in the mockup), responsive breakpoints, and component split.


## Added 2026-12-06 (owner)

- At a glance shows WHO **essential and desirable** criteria in full. These are facts by definition: no fact check, and they are exempt from the one-sentence WHO rule.
- The layout must be responsive and work on mobile: the panel goes under the hero, the contents become a sticky horizontal jump bar, and there is no horizontal page scroll.
