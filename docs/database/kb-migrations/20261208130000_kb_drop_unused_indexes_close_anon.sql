-- Knowledge base project (eijdttkmvufcrittltrf), 2026-12-08.
-- 1. Drop three indexes nothing uses: names_lower and facts_object_ids were never scanned
--    (pg_stat_user_indexes), and statements_batch indexes batch_id, which the ship sets to null.
-- 2. Close reads with the anon key: drop every *_public_read policy and revoke anon / authenticated.
--    RLS stays on; the site, Ask Dr. Albright and the ship all use the service role, which bypasses it.
-- The rows that bring the project under 500 MB (WHO passages no statement cites, their citations and
-- the articles only those cited) leave through the next ship (kb2/ship/build_ship.sh + delta_upload.py),
-- not here. Afterwards: VACUUM FULL on source_text, text_references and sources to return the space.
begin;

drop index if exists public.names_lower;
drop index if exists public.facts_object_ids;
drop index if exists public.statements_batch;

do $$
declare p record; t record;
begin
  for p in select tablename, policyname from pg_policies
           where schemaname = 'public' and policyname like '%\_public\_read' loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
  for t in select c.relname from pg_class c
           where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p', 'v', 'm') loop
    execute format('revoke all on public.%I from anon, authenticated', t.relname);
  end loop;
end $$;

commit;
