-- Rollback for 20261204120000_drop_old_percentile_overload.sql: recreates the old two-argument
-- get_user_percentile exactly as it stood in the live database on 2026-12-03 (it ranked users
-- by average completed-quiz score; pool = >= 3 completed quizzes).

CREATE OR REPLACE FUNCTION public.get_user_percentile(p_user_id uuid, p_avg_score numeric)
 RETURNS TABLE(percentile integer, rank integer, total_users bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  WITH user_quiz_stats AS (
    SELECT
      user_id,
      AVG(score) AS avg_score,
      COUNT(*) AS quiz_count
    FROM quiz_sessions
    WHERE status = 'completed'
      AND score IS NOT NULL
    GROUP BY user_id
  ),
  eligible_users AS (
    -- Pool: users with at least 3 completed quizzes.
    SELECT user_id, avg_score
    FROM user_quiz_stats
    WHERE quiz_count >= 3
  ),
  ranked_users AS (
    SELECT
      user_id,
      avg_score,
      PERCENT_RANK() OVER (ORDER BY avg_score) AS percentile_rank,
      ROW_NUMBER() OVER (ORDER BY avg_score DESC) AS rank_num,
      COUNT(*) OVER () AS total_count
    FROM eligible_users
  ),
  pool_size AS (
    SELECT COUNT(*) AS n FROM eligible_users
  )
  SELECT
    ROUND(percentile_rank * 100)::integer AS percentile,
    rank_num::integer AS rank,
    total_count AS total_users
  FROM ranked_users
  WHERE user_id = p_user_id

  UNION ALL

  SELECT
    50,
    GREATEST(((SELECT n FROM pool_size) / 2)::integer, 1),
    (SELECT n FROM pool_size)
  WHERE NOT EXISTS (
    SELECT 1 FROM ranked_users WHERE user_id = p_user_id
  )
  LIMIT 1;
$function$;

revoke all on function public.get_user_percentile(uuid, numeric) from public, anon, authenticated;
grant execute on function public.get_user_percentile(uuid, numeric) to service_role;
