-- Rollback for 20261211120000_wsi_typed_answers.sql.
-- Restores get_user_percentile without the answer_mode filter, then drops what the migration added.
-- Typed answers recorded in the meantime lose their mode, so they would count as choice answers.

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

alter table public.wsi_question_events
  drop column if exists matched_concept_id,
  drop column if exists match_method,
  drop column if exists typed_text,
  drop column if exists answer_mode;

drop table if exists public.wsi_typed_lexicon;
drop table if exists public.wsi_typed_answers;
