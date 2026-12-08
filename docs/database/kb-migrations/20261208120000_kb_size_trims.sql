-- Shrink the KB project ("Pathology Bites Knowledge Base", eijdttkmvufcrittltrf) under the
-- free plan's 500 MB and close anon/authenticated read access. Written 2026-12-08.
--
-- NOT APPLIED. Apply to the KB project only, and only after the kb2 ship on the Mac has been
-- changed to match (see "Before applying" below), or the next ship re-adds what this removes.
--
-- What it does, and what it frees (sizes measured on prod 2026-12-08, database 499 MB):
--   1. text_references (261,117 rows, ~48 MB with indexes) becomes text_citations: one row per
--      passage with its citation positions and PMIDs as two parallel arrays (67,496 rows, ~11 MB).
--      The only readers were kb_pages_entity (n_citations) and kb_pages_fact_sources (pmids);
--      both are rewritten here. A read-only check on 20,000 statements gave identical pmids.
--   2. The 55,047 sources that only text_references pointed at (articles and a few web pages,
--      ~29 MB) are deleted. Nothing else reads them: statements, source_copies, names,
--      relationships, images and child sources are all checked before a row is deleted.
--      Space comes back only after VACUUM FULL public.sources (separate step, end of file).
--   3. Three indexes are dropped: names_lower (9.5 MB, never scanned), facts_object_ids
--      (4.7 MB, never scanned) and statements_batch (2.2 MB; extraction_batches is empty).
--   4. The *_public_read policies are dropped and SELECT is revoked from anon and authenticated.
--      RLS stays on with no policies, so only the secret key (service_role, which bypasses RLS)
--      reads the KB. The site, Ask Dr. Albright and the kb_pages_* readers all use the secret
--      key; the mobile app does not touch this project. Edge logs for the last 24 h show no
--      anon reads.
--
-- Before applying:
--   * kb2 on the Mac (dev/resources/kb2, not in this repo) must stop shipping text_references
--     and citation-only sources, build text_citations instead, drop the three indexes and the
--     public-read policies from schema.sql, and update kb_shipped to match. delta_upload.py
--     POSTs to /rest/v1/text_references today (seen in the edge logs on 2026-12-08), so an
--     unchanged ship fails once the table is gone.
--   * The database is not in read-only mode as of writing. If it is by the time this runs,
--     start the session with: set session characteristics as transaction read write;
--
-- Runs in one transaction. The deletes in step 2 need temporary indexes on the columns that
-- reference sources (none of them is indexed, so each deleted row would scan statements and
-- names); they are created after the drops have freed space and removed again at the end.

begin;
set local statement_timeout = '15min';

-- ───────────────────────────── 1. text_citations ─────────────────────────────
-- positions[i] is the character offset of a citation marker in source_text.body; pmids[i] is
-- the cited article's PMID, or null when the reference has none. Sorted by position.
create table public.text_citations (
  text_id   uuid primary key references public.source_text (id) on delete cascade,
  positions integer[] not null,
  pmids     text[] not null,
  check (cardinality(positions) = cardinality(pmids))
);

insert into public.text_citations (text_id, positions, pmids)
select r.text_id,
       array_agg(r.char_position order by r.char_position, cs.pmid),
       array_agg(cs.pmid order by r.char_position, cs.pmid)
from public.text_references r
join public.sources cs on cs.id = r.cited_source_id
group by r.text_id;

do $$
declare a bigint; b bigint;
begin
  select count(*) into a from public.text_references;
  select coalesce(sum(cardinality(positions)), 0) into b from public.text_citations;
  if a <> b then raise exception 'text_citations holds % citations, text_references %', b, a; end if;
end $$;

alter table public.text_citations enable row level security;
revoke all on public.text_citations from anon, authenticated;
grant all on public.text_citations to service_role;

-- the two readers, now on text_citations (identical to kb_pages_readers.sql)
create or replace function public.kb_pages_fact_sources(
  p_subject uuid, p_kind text, p_object uuid, p_object_ids uuid[], p_alternative boolean,
  p_rolled_up boolean, p_variant_ids uuid[], p_scope_id uuid, p_scope_note text, p_qualifier text,
  p_limit int default 8)
returns jsonb
language sql stable security invoker set search_path = public, pg_temp as $$
  select coalesce(jsonb_agg(y.j order by y.rn), '[]'::jsonb)
  from (
   select x.j, row_number() over (order by x.who desc, x.edition desc nulls last, x.title) as rn
   from (
    select distinct on (s.text_id, s.span_start)
      so.publisher = 'WHO/IARC' as who, coalesce(so.edition, bk.edition) as edition, so.title,
      jsonb_build_object(
        'source', public.kb_pages_source(s.source_id),
        'result', s.result, 'frequency', s.frequency,
        'pct_low', s.pct_low, 'pct_high', s.pct_high,
        'n_positive', s.n_positive, 'n_total', s.n_total,
        'pattern', s.pattern, 'intensity', s.intensity,
        'quote', case when t.id is not null and s.span_start is not null then
                   left(substr(t.body, s.span_start + 1, s.span_end - s.span_start), 400) end,
        'pmids', coalesce((
          select jsonb_agg(distinct u.pmid) from text_citations tc
          cross join lateral unnest(tc.positions, tc.pmids) u(pos, pmid)
          where tc.text_id = s.text_id and u.pmid is not null
            and u.pos between s.span_start and s.span_end + 2), '[]'::jsonb)
      ) as j
    from statements s
    join sources so on so.id = s.source_id
    left join sources bk on bk.id = so.parent_id
    left join source_text t on t.id = s.text_id
    where s.subject_id = p_subject and s.kind = p_kind and s.status = 'active'
      and s.scope_id is not distinct from p_scope_id
      and s.scope_note is not distinct from p_scope_note
      and s.qualifier is not distinct from p_qualifier
      and case
            when p_alternative then s.group_type = 'either' and s.object_id = any(p_object_ids)
            when p_rolled_up then s.object_id = any(p_variant_ids)
            else s.object_id = p_object and s.group_type is distinct from 'either'
          end
    order by s.text_id, s.span_start, s.id
   ) x
  ) y
  where y.rn <= p_limit
$$;

create or replace function public.kb_pages_entity(p_slug text)
returns jsonb
language plpgsql stable security invoker set search_path = public, pg_temp as $$
declare
  v_id uuid;
  v_former boolean;
  v_out jsonb;
begin
  select r.id, r.via_former_slug into v_id, v_former
  from public.kb_pages_resolve(p_slug, array['diagnosis','category','syndrome']) r;
  if v_id is null then return null; end if;

  select jsonb_build_object(
    'concept', jsonb_build_object('id', c.id, 'slug', c.slug, 'name', c.name, 'kind', c.kind,
                                  'definition', c.definition),
    'via_former_slug', v_former,

    -- where the curated definition was taken from
    'definition_source', (
      select public.kb_pages_source(sc.source_id)
      from source_text t join source_copies sc on sc.id = t.copy_id
      where t.id = c.definition_text_id),

    -- every other name: synonyms, abbreviations, codes (former slugs are addresses, not names)
    'names', coalesce((
      select jsonb_agg(jsonb_build_object('name', n.name, 'name_type', n.name_type,
                                          'code_system', n.code_system, 'note', n.note)
                       order by n.name_type, n.code_system, n.name)
      from names n
      where n.concept_id = c.id and n.name_type not in ('preferred','former_slug')), '[]'::jsonb),

    -- is_a parents, one per book (the chapter's volume) or per grouping source
    'parents', coalesce((
      select jsonb_agg(p.j order by p.edition desc nulls last, p.book) from (
        select distinct on (coalesce(bk.id, so.id), r.to_id)
          coalesce(bk.title, so.title) as book, coalesce(so.edition, bk.edition) as edition,
          jsonb_build_object(
            'parent', public.kb_pages_concept(r.to_id),
            'rank', r.rank,
            'book', coalesce(bk.title, so.title),
            'edition', coalesce(so.edition, bk.edition),
            'chapter_url', case when so.kind = 'classification_chapter' then so.url end,
            'who', so.publisher = 'WHO/IARC') as j
        from relationships r
        join sources so on so.id = r.source_id
        left join sources bk on bk.id = so.parent_id and so.kind = 'classification_chapter'
        where r.from_id = c.id and r.type = 'is_a'
        order by coalesce(bk.id, so.id), r.to_id) p), '[]'::jsonb),

    'children', coalesce((
      select jsonb_agg(public.kb_pages_concept(x.from_id) order by x.name)
      from (select distinct r.from_id, ch.name from relationships r
            join concepts ch on ch.id = r.from_id
            where r.to_id = c.id and r.type = 'is_a'
              and ch.kind in ('diagnosis','category','syndrome')) x), '[]'::jsonb),

    -- first paragraph of each WHO section, per chapter
    'excerpts', coalesce((
      select jsonb_agg(e.j order by e.position, e.edition desc nulls last, e.book) from (
        select tp.position, coalesce(ch.edition, bk.edition) as edition, bk.title as book,
          jsonb_build_object(
            'topic', tp.code, 'label', tp.label,
            'chapter_id', ch.id,
            'book', bk.title, 'edition', coalesce(ch.edition, bk.edition),
            'year', coalesce(ch.year, bk.year), 'url', ch.url,
            'heading', first_t.heading,
            'body', left(first_t.body, 600),
            'n_passages', sec.n_passages,
            'n_citations', (select coalesce(sum(cardinality(tc.positions)), 0) from text_citations tc
                            where tc.text_id = any(sec.ids))
          ) as j
        from (select distinct r.source_id from relationships r
              where r.from_id = c.id and r.type = 'is_a') rs
        join sources ch on ch.id = rs.source_id and ch.kind = 'classification_chapter'
        left join sources bk on bk.id = ch.parent_id
        join source_copies sc on sc.source_id = ch.id and sc.is_current
        cross join lateral (
          -- the first paragraph that says something: a bare label ('Essential:') introduces a list
          select t.topic, count(*) as n_passages, array_agg(t.id) as ids,
                 coalesce(min(t.position) filter (where t.body !~ ':\s*$'), min(t.position)) as first_pos
          from source_text t
          where t.copy_id = sc.id and t.topic is not null and t.topic <> 'terminology'
            and t.kind in ('paragraph','list_item') and not t.says_not_applicable
          group by t.topic) sec
        join topics tp on tp.code = sec.topic
        join source_text first_t on first_t.copy_id = sc.id and first_t.position = sec.first_pos
      ) e), '[]'::jsonb),

    -- shown facts only, stains first, then alterations
    'facts', coalesce((
      select jsonb_agg(jsonb_build_object(
          'kind', f.kind,
          'object', case when f.object_id is not null then public.kb_pages_concept(f.object_id) end,
          'objects', (select jsonb_agg(public.kb_pages_concept(o) order by ord)
                      from unnest(f.object_ids) with ordinality u(o, ord)),
          'alternative', f.alternative,
          'result', f.result, 'frequency', f.frequency,
          'frequency_stated', f.frequency_stated, 'number_stated', f.number_stated,
          'pooled_positive', f.pooled_positive, 'pooled_total', f.pooled_total,
          'pooled_pct', f.pooled_pct, 'basis', f.basis,
          'pct_low_seen', f.pct_low_seen, 'pct_high_seen', f.pct_high_seen,
          'n_sources', f.n_sources, 'n_statements', f.n_statements,
          'intensity', f.intensity, 'conflicting', f.conflicting, 'rolled_up', f.rolled_up,
          'variants', (select jsonb_agg(public.kb_pages_concept(v) order by ord)
                       from unnest(f.variant_ids) with ordinality u(v, ord)),
          'sources', public.kb_pages_fact_sources(f.subject_id, f.kind, f.object_id, f.object_ids,
                       f.alternative, f.rolled_up, f.variant_ids, f.scope_id, f.scope_note, f.qualifier),
          -- verified subgroup rows, nested under this one (an unqualified row only)
          'scoped', case when f.qualifier is null
                         then public.kb_pages_scoped_facts(f.subject_id, f.kind,
                                case when not f.alternative then f.object_id end,
                                case when f.alternative then f.object_ids end)
                         else '[]'::jsonb end)
        order by f.kind desc, f.n_sources desc, coalesce(oc.name, ''))
      from facts f left join concepts oc on oc.id = f.object_id
      where f.subject_id = c.id and f.shown and f.kind in ('test_result','carries')
        and f.scope_id is null and f.scope_note is null), '[]'::jsonb)
  )
  into v_out
  from concepts c where c.id = v_id;

  return v_out;
end $$;

-- ───────────────────────────── 2. citation-only sources ─────────────────────────────
create temp table citation_only on commit drop as
select distinct r.cited_source_id as id from public.text_references r;

drop table public.text_references;   -- takes its index and policy with it

-- ───────────────────────────── 3. unused indexes ─────────────────────────────
drop index if exists public.names_lower;
drop index if exists public.facts_object_ids;
drop index if exists public.statements_batch;

-- keep only sources nothing else uses
delete from citation_only c
where exists (select 1 from public.statements x where x.source_id = c.id)
   or exists (select 1 from public.source_copies x where x.source_id = c.id)
   or exists (select 1 from public.names x where x.source_id = c.id)
   or exists (select 1 from public.relationships x where x.source_id = c.id)
   or exists (select 1 from public.images x where x.source_id = c.id)
   or exists (select 1 from public.sources x where x.parent_id = c.id);

-- temporary: the foreign-key checks on each deleted source look these columns up
create index tmp_statements_source on public.statements (source_id);
create index tmp_names_source on public.names (source_id);
create index tmp_relationships_source on public.relationships (source_id);
create index tmp_sources_parent on public.sources (parent_id);

delete from public.sources s using citation_only c where s.id = c.id;

drop index public.tmp_statements_source;
drop index public.tmp_names_source;
drop index public.tmp_relationships_source;
drop index public.tmp_sources_parent;

-- ───────────────────────────── 4. no anon / authenticated reads ─────────────────────────────
do $$
declare p record; t record;
begin
  for p in select tablename, policyname from pg_policies
           where schemaname = 'public' and policyname like '%\_public\_read' loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
  for t in select c.relname from pg_class c
           where c.relnamespace = 'public'::regnamespace and c.relkind in ('r','p','v','m') loop
    execute format('revoke all on public.%I from anon, authenticated', t.relname);
  end loop;
end $$;

commit;

-- ───────────────────────────── after commit, separately ─────────────────────────────
-- Dropping text_references and the indexes frees their space at once (~64 MB). The deleted
-- sources rows stay on disk until the table is rewritten. VACUUM FULL takes an exclusive lock
-- on sources for the few seconds it runs (the knowledge pages wait meanwhile) and cannot run
-- inside a transaction. Run only with Juan's yes:
--
--   vacuum full public.sources;
--
-- Expected after both: about 430 MB (from 499 MB).
