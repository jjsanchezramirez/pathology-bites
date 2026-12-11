-- Review versions for the knowledge base (kb_next first, then ship as usual).
--
-- What it adds
--   * source_copies gains reviewed_by, approved_at, facts_snapshot, facts_hash. A copy of a
--     Pathology Bites review is a version; it is public only once approved_at is set.
--   * kb_review_facts(concept)      the table rows a review page shows (shown test_result/carries
--                                   facts of the diagnosis), one row per key, as jsonb.
--   * kb_review_changes(old, new)   what changed between two snapshots: rows added or removed,
--                                   a changed result, or a percentage that moved by 5 points or more.
--   * kb_review_status (view)       one row per review: current approved version, reviewer, date,
--                                   versions kept, and the changes since approval (the re-review list).
--   * kb_pages_review               now serves only the newest APPROVED copy and also returns
--                                   reviewed_by, data_changed, changes and versions.
--   * kb_admin.approve_review(slug, reviewers)   approves the newest copy of a review. It lives in a
--                                   schema the API does not expose and is revoked from every API role,
--                                   so it can only be run from psql on your Mac.
--
-- Defaults chosen by Juan (2026-12-11): flag on result change, added or removed row, or a move of
-- 5 points or more; approval only from the Mac; drafts never public; DLBCL approved as version 1.
--
-- Safe to run twice.

begin;

alter table source_copies
  add column if not exists reviewed_by text[],
  add column if not exists approved_at timestamptz,
  add column if not exists facts_snapshot jsonb,
  add column if not exists facts_hash text;

comment on column source_copies.approved_at is
  'Pathology Bites reviews: when this version was approved. Null = draft, never served.';

-- The rows a review page's [[facts]] tables show, one per key, in a stable order.
create or replace function public.kb_review_facts(p_concept uuid)
returns jsonb
language sql stable
set search_path to 'public', 'pg_temp'
as $$
  with rows as (
    select f.kind,
           concat_ws('|', f.kind,
                     coalesce((select string_agg(x::text, ',' order by x::text)
                               from unnest(coalesce(f.object_ids, array[f.object_id])) x), ''),
                     coalesce(f.scope_id::text, ''), coalesce(f.scope_note, ''), coalesce(f.qualifier, ''),
                     coalesce(f.alternative::text, '')) as key,
           coalesce(o.name, '') as name,
           f.result,
           coalesce(f.pooled_pct,
                    case when f.pooled_total > 0 then round(100.0 * f.pooled_positive / f.pooled_total, 1) end) as pct,
           f.pooled_positive, f.pooled_total
    from facts f
    left join concepts o on o.id = f.object_id
    where f.subject_id = p_concept and f.shown and f.kind in ('test_result', 'carries')
  ), keyed as (
    select key, min(kind) kind, min(name) name,
           string_agg(distinct coalesce(result, ''), ' / ') result,
           max(pct) pct, max(pooled_positive) pos, max(pooled_total) total
    from rows group by key
  )
  select coalesce(jsonb_agg(jsonb_build_object('key', key, 'kind', kind, 'name', name, 'result', result,
                                               'pct', pct, 'pos', pos, 'total', total) order by key), '[]'::jsonb)
  from keyed
$$;

-- Changes between two snapshots, as a list of {name, kind, change, before, after}.
create or replace function public.kb_review_changes(p_old jsonb, p_new jsonb, p_points numeric default 5)
returns jsonb
language sql immutable
set search_path to 'public', 'pg_temp'
as $$
  with o as (select x->>'key' key, x from jsonb_array_elements(coalesce(p_old, '[]')) x),
       n as (select x->>'key' key, x from jsonb_array_elements(coalesce(p_new, '[]')) x),
       d as (
         select coalesce(n.x->>'name', o.x->>'name') name, coalesce(n.x->>'kind', o.x->>'kind') kind,
                case when o.key is null then 'added'
                     when n.key is null then 'removed'
                     when o.x->>'result' is distinct from n.x->>'result' then 'result'
                     when (o.x->>'pct') is null and (n.x->>'pct') is not null then 'percentage'
                     when (o.x->>'pct') is not null and (n.x->>'pct') is null then 'percentage'
                     when abs((o.x->>'pct')::numeric - (n.x->>'pct')::numeric) >= p_points then 'percentage'
                end change,
                o.x before, n.x after
         from o full join n on n.key = o.key
       )
  select coalesce(jsonb_agg(jsonb_build_object('name', name, 'kind', kind, 'change', change,
                                               'before', before, 'after', after) order by kind, name), '[]'::jsonb)
  from d where change is not null
$$;

-- One row per review: the newest approved version and what changed in the data since then.
create or replace view public.kb_review_status as
with r as (
  select s.id source_id, c.id concept_id, c.slug, c.name, s.title
  from sources s
  join concepts c on s.url = 'https://pathologybites.com/e/' || c.slug
  where s.kind = 'pathology_bites'
), v as (
  select distinct on (sc.source_id) sc.source_id, sc.id copy_id, sc.reviewed_by, sc.approved_at, sc.facts_snapshot
  from source_copies sc where sc.approved_at is not null
  order by sc.source_id, sc.approved_at desc
)
select r.slug, r.name, r.title, v.copy_id, v.reviewed_by, v.approved_at,
       (select count(*) from source_copies sc where sc.source_id = r.source_id and sc.approved_at is not null) versions,
       (select count(*) from source_copies sc where sc.source_id = r.source_id and sc.approved_at is null) drafts,
       ch.changes, jsonb_array_length(ch.changes) > 0 data_changed
from r
left join v on v.source_id = r.source_id
cross join lateral (select case when v.copy_id is null then '[]'::jsonb
                           else public.kb_review_changes(v.facts_snapshot, public.kb_review_facts(r.concept_id)) end changes) ch;

-- The public review reader: newest approved version only.
create or replace function public.kb_pages_review(p_slug text)
returns jsonb
language plpgsql stable
set search_path to 'public', 'pg_temp'
as $function$
declare
  v_slug text;
  v_concept uuid;
  v_src uuid;
  v_copy uuid;
  v_reviewed date;
  v_by text[];
  v_snapshot jsonb;
  v_changes jsonb;
begin
  select c.slug, c.id into v_slug, v_concept
  from public.kb_pages_resolve(p_slug, array['diagnosis','category','syndrome']) r join concepts c on c.id = r.id;
  if v_slug is null then return null; end if;
  select s.id, sc.id, sc.approved_at::date, sc.reviewed_by, sc.facts_snapshot
    into v_src, v_copy, v_reviewed, v_by, v_snapshot
  from sources s join source_copies sc on sc.source_id = s.id and sc.approved_at is not null
  where s.kind = 'pathology_bites' and s.url = 'https://pathologybites.com/e/' || v_slug
  order by sc.approved_at desc
  limit 1;
  if v_copy is null then return null; end if;
  v_changes := public.kb_review_changes(v_snapshot, public.kb_review_facts(v_concept));
  return jsonb_build_object(
    'source', (select jsonb_build_object('id', s.id, 'title', s.title, 'authors', s.authors, 'year', s.year)
               from sources s where s.id = v_src),
    'reviewed', v_reviewed,
    'reviewed_by', to_jsonb(v_by),
    'data_changed', jsonb_array_length(v_changes) > 0,
    'changes', v_changes,
    'versions', coalesce((select jsonb_agg(jsonb_build_object('approved', sc.approved_at::date, 'reviewed_by', sc.reviewed_by)
                                           order by sc.approved_at desc)
                          from source_copies sc where sc.source_id = v_src and sc.approved_at is not null), '[]'::jsonb),
    'blocks', coalesce((
      select jsonb_agg(jsonb_build_object(
               'position', t.position, 'kind', t.kind, 'topic', t.topic, 'heading', t.heading, 'body', t.body,
               'refs', coalesce((select jsonb_agg(jsonb_build_object('at', r.char_position, 'text', r.reference_text,
                                                                     'source_id', r.cited_source_id)
                                                  order by r.char_position)
                                 from text_references r where r.text_id = t.id), '[]'::jsonb))
             order by t.position)
      from source_text t where t.copy_id = v_copy), '[]'::jsonb),
    'sources', coalesce((
      select jsonb_object_agg(x.id, public.kb_pages_source(x.id))
      from (select distinct r.cited_source_id id from text_references r join source_text t on t.id = r.text_id
            where t.copy_id = v_copy) x), '{}'::jsonb)
  );
end $function$;

-- Approving: Mac only. Approves the newest copy of a review (the one l11 just loaded), records the
-- reviewer and the table rows the page shows right now, and makes it the current version. Older
-- versions are kept.
create schema if not exists kb_admin;
revoke all on schema kb_admin from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then execute 'revoke all on schema kb_admin from anon, authenticated'; end if;
end $$;

create or replace function kb_admin.approve_review(p_slug text, p_by text[])
returns table (slug text, copy_id uuid, approved_at timestamptz, rows_recorded int)
language plpgsql
set search_path to 'public', 'pg_temp'
as $$
declare
  v_concept uuid; v_slug text; v_src uuid; v_copy uuid; v_snap jsonb; v_at timestamptz := now();
begin
  if p_by is null or cardinality(p_by) = 0 then raise exception 'name the reviewer(s)'; end if;
  select c.id, c.slug into v_concept, v_slug from concepts c where c.slug = p_slug;
  if v_concept is null then raise exception 'no concept with slug %', p_slug; end if;
  select s.id into v_src from sources s
  where s.kind = 'pathology_bites' and s.url = 'https://pathologybites.com/e/' || v_slug;
  if v_src is null then raise exception 'no review source for %', v_slug; end if;
  select sc.id into v_copy from source_copies sc where sc.source_id = v_src
  order by sc.downloaded_at desc nulls last limit 1;
  v_snap := public.kb_review_facts(v_concept);
  update source_copies set is_current = false where source_id = v_src and id <> v_copy and is_current;
  update source_copies sc
     set reviewed_by = p_by, approved_at = v_at, facts_snapshot = v_snap,
         facts_hash = md5(v_snap::text), is_current = true
   where sc.id = v_copy;
  return query select v_slug, v_copy, v_at, jsonb_array_length(v_snap);
end $$;

revoke all on function kb_admin.approve_review(text, text[]) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on function kb_admin.approve_review(text, text[]) from anon, authenticated';
  end if;
end $$;

commit;
