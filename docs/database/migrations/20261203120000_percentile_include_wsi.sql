-- Percentile and rank count whole-slide (WSI) question answers, not only quiz questions.
--
-- Before: get_user_percentile(p_user_id, p_avg_score) ranked users by the average score of
-- their completed quiz sessions; the pool was users with >= 3 completed quizzes (40 users on
-- 2026-12-03). WSI answers live in wsi_question_events, not quiz_attempts, so they never counted.
--
-- After: get_user_percentile(p_user_id) ranks users by the share of ALL their questions answered
-- correctly over their whole history, quiz attempts and WSI answers together, one question = one
-- vote. The pool is users with >= 3 completed quizzes OR >= 30 answered WSI questions (108 users
-- on 2026-12-03). Users outside the pool get the same placeholder as before (50th percentile,
-- mid-pool rank).
--
-- WSI answers: rows written by /api/user/wsi-questions/generate and closed by
-- /api/user/wsi-questions/answer. Counted only when generated, answered, signed in, and with an
-- outcome; was_correct is the first answer (the answer route never lets it be rewritten). This
-- only READS wsi_question_events: the USCAP study telemetry is untouched.
--
-- SECURITY DEFINER because it aggregates across every user's rows, which RLS scopes to the caller
-- (wsi_question_events has no client access at all). Not executable by anon/authenticated; the
-- API calls it through the service-role client, as with the old version.
--
-- The old two-argument version is left in place so the code deployed today keeps working until
-- this branch ships; 20261203120100 (to write after deploy) drops it. PostgREST picks the
-- overload by argument names, so the two do not collide.
-- Rollback: drop function public.get_user_percentile(uuid);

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
