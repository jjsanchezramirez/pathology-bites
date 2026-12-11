-- Typed-answer slide quiz: answer keys, the entity lexicon, and typed answers in the events.
--
-- A McGill user asked for a slide quiz where you see only the slide and type the diagnosis.
-- It reuses the pre-written WSI engine: a typed question is a pre-written set served without
-- options, and the answer route grades the typed text against a key on the server.
--
-- wsi_typed_answers: one key per pre-written set (set_key, the same key wsi_prewritten_slides
-- maps slides to). concept_id is a knowledge-base concept (KB project, concepts.id). A typed
-- answer is right when it names that concept, one of its synonyms, a more specific child of it,
-- or one of also_accept; a broader parent is "too general". status 'check' keys wait for a
-- reviewer and are never served; reviewed records that one happened.
--
-- wsi_typed_lexicon: one row holding the KB's diagnosis/category/syndrome names and is-a parents
-- as JSON, built offline by scripts/wsi-typed-keys-load.mts. Grading reads it instead of the KB,
-- because a live KB read is too slow for a request. It goes stale after a KB release until the
-- script runs again.
--
-- No client access to either table: RLS on, no policy. Read and written only through the
-- service role (the WSI question routes and the loader script).
--
-- wsi_question_events gains answer_mode. Existing rows are all multiple choice, which the
-- default says. Typed answers are kept out of the percentile below (and out of the dashboard
-- score, in the app) because a typed answer is graded on a different, harder scale.
--
-- Rollback: rollback/20261211120000_wsi_typed_answers.down.sql

create table if not exists public.wsi_typed_answers (
  set_key text primary key,
  concept_id uuid not null,
  concept_slug text not null,
  display text not null,
  also_accept text[] not null default '{}',
  status text not null default 'check' check (status in ('ready', 'check')),
  reviewed boolean not null default false,
  active boolean not null default true,
  batch text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.wsi_typed_lexicon (
  id smallint primary key default 1 check (id = 1),
  version text not null,
  concept_count integer not null,
  payload jsonb not null,
  built_at timestamptz not null default now()
);

alter table public.wsi_typed_answers enable row level security;
alter table public.wsi_typed_lexicon enable row level security;

alter table public.wsi_question_events
  add column if not exists answer_mode text not null default 'choice'
    check (answer_mode in ('choice', 'typed')),
  add column if not exists typed_text text
    check (typed_text is null or char_length(typed_text) <= 200),
  add column if not exists match_method text,
  add column if not exists matched_concept_id uuid;

-- get_user_percentile as in 20261203120000_percentile_include_wsi.sql (checked against the live
-- definition on 2026-12-11), with one change: WSI answers count only when multiple choice.

create or replace function public.get_user_percentile(p_user_id uuid)
returns table(percentile integer, rank integer, total_users bigint)
language sql
stable
security definer
set search_path to 'public'
as $function$
  with quiz as (
    select user_id,
           count(*) as answered,
           count(*) filter (where is_correct) as correct
    from quiz_attempts
    where user_id is not null and is_correct is not null
    group by user_id
  ),
  completed_quizzes as (
    select user_id, count(*) as n
    from quiz_sessions
    where status = 'completed' and score is not null
    group by user_id
  ),
  wsi as (
    select user_id,
           count(*) as answered,
           count(*) filter (where was_correct) as correct
    from wsi_question_events
    where user_id is not null
      and outcome = 'generated'
      and answered_at is not null
      and was_correct is not null
      and answer_mode = 'choice'
    group by user_id
  ),
  combined as (
    select user_id,
           coalesce(quiz.answered, 0) + coalesce(wsi.answered, 0) as answered,
           coalesce(quiz.correct, 0) + coalesce(wsi.correct, 0) as correct,
           coalesce(wsi.answered, 0) as wsi_answered
    from quiz full join wsi using (user_id)
  ),
  eligible_users as (
    select c.user_id, c.correct::numeric / c.answered as accuracy
    from combined c
    left join completed_quizzes cq using (user_id)
    where c.answered > 0
      and (coalesce(cq.n, 0) >= 3 or c.wsi_answered >= 30)
  ),
  ranked_users as (
    select user_id,
           percent_rank() over (order by accuracy) as percentile_rank,
           row_number() over (order by accuracy desc) as rank_num,
           count(*) over () as total_count
    from eligible_users
  ),
  pool_size as (
    select count(*) as n from eligible_users
  )
  select round(percentile_rank * 100)::integer as percentile,
         rank_num::integer as rank,
         total_count as total_users
  from ranked_users
  where user_id = p_user_id

  union all

  select 50,
         greatest(((select n from pool_size) / 2)::integer, 1),
         (select n from pool_size)
  where not exists (select 1 from ranked_users where user_id = p_user_id)
  limit 1;
$function$;

revoke all on function public.get_user_percentile(uuid) from public, anon, authenticated;
grant execute on function public.get_user_percentile(uuid) to service_role;
