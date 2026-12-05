-- Pre-written WSI questions.
--
-- The runtime generator writes one question per request and spends the free model
-- quota by ~110 questions a day. These tables hold question sets written and
-- fact-checked ahead of time, stored as PARTS (stems, one correct option, a pool
-- of distractors; see wsi-question-parts.ts). The generate route serves a draw
-- from a stored set when the slide has one and falls back to the runtime
-- generator when it does not.
--
-- A set belongs to a diagnosis (per organ), not to a slide: every slide of that
-- diagnosis shares it. wsi_prewritten_slides maps a slide to its set and carries
-- a fingerprint of the slide (diagnosis + tile source), because PathPresenter ids
-- are positional and a corpus republish can silently re-aim them.
--
-- No client access: RLS on, no policy. Read and written only through the service
-- role (the generate route and scripts/wsi-prewrite-load.mts).

create table if not exists public.wsi_prewritten_questions (
  id uuid primary key default gen_random_uuid(),
  set_key text not null,
  kind text not null check (kind in ('diagnosis', 'ihc', 'molecular')),
  diagnosis text not null,
  organ text,
  parts jsonb not null,
  writer_model text not null,
  checker_model text,
  batch text not null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (set_key, kind, batch)
);

create index if not exists wsi_prewritten_questions_lookup
  on public.wsi_prewritten_questions (set_key, kind)
  where active;

create table if not exists public.wsi_prewritten_slides (
  slide_id text primary key,
  fingerprint text not null,
  set_key text not null,
  created_at timestamptz not null default now()
);

alter table public.wsi_prewritten_questions enable row level security;
alter table public.wsi_prewritten_slides enable row level security;

-- Telemetry: tell a pre-written serving from a runtime generation, and record
-- which pieces were drawn so per-stem and per-distractor statistics are possible.
-- Existing rows are all runtime generations, which the default says.
alter table public.wsi_question_events
  add column if not exists source text not null default 'runtime'
    check (source in ('runtime', 'prewritten')),
  add column if not exists prewritten_id uuid
    references public.wsi_prewritten_questions (id) on delete set null,
  add column if not exists stem_index smallint,
  add column if not exists distractor_picks smallint[];

create index if not exists wsi_question_events_prewritten
  on public.wsi_question_events (prewritten_id)
  where prewritten_id is not null;
