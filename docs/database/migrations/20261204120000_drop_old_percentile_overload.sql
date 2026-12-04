-- Drop the old two-argument get_user_percentile(uuid, numeric).
--
-- 20261203120000_percentile_include_wsi.sql added get_user_percentile(p_user_id), which ranks
-- users on quiz + WSI answers, and left the old version in place so the code deployed at the
-- time kept working. PR 92 (merged and deployed 2026-12-04) switched the API to the new one;
-- nothing else calls the old overload (no function or view references it; checked 2026-12-04).
-- Applied to the database 2026-12-04.
--
-- Rollback: rollback/20261204120000_drop_old_percentile_overload.down.sql (the old body, which
-- until now existed only in the live database).

drop function if exists public.get_user_percentile(uuid, numeric);
