-- Ask Dr. Albright's knowledge-base readers (src/features/user/ask-albright/lib/*) on the v3 schema.
-- Apply to the KB project AFTER the v3 tables are loaded. Indexes only: no tables, no functions.
-- Everything here is optional for correctness and only makes the lookups fast.

-- marker-aliases.ts matches question words with `name ILIKE '<word>'` (one OR'd list per question)
-- and `name IN (...)`. names has ~250k rows; without these each lookup is a sequential scan.
create extension if not exists pg_trgm;
create index if not exists names_name_trgm on public.names using gin (name gin_trgm_ops);
create index if not exists names_name on public.names (name);
create index if not exists names_concept on public.names (concept_id);

-- kb-entity.ts / kb-marker.ts / kb-fact.ts read facts by subject, by object and (fact pool) by
-- kind + result, always with shown = true. facts is a plain table copy, so the materialized view's
-- indexes do not come with it.
create index if not exists facts_subject on public.facts (subject_id, kind);
create index if not exists facts_object on public.facts (object_id, kind);
create index if not exists facts_shown_kind on public.facts (kind, result) where shown;

-- kb-fact.ts reads the statements behind one fact (subject + object).
create index if not exists statements_subject_object on public.statements (subject_id, object_id);

-- kb-entity.ts loads every is_a row once per instance (organ systems for namesakes).
create index if not exists relationships_type on public.relationships (type);
