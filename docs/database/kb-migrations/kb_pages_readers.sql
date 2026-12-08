-- Readers behind the public knowledge pages /e/<slug>, /m/<slug>, /g/<symbol>
-- (src/features/public/knowledge/lib/queries.ts), on the rebuilt knowledge-base schema
-- (dev/resources/kb2/schema.sql). Replaces kb_entity_monograph, kb_entity_marker_rollup and
-- kb_marker_entity_rollup, which read tables that no longer exist.
--
-- Apply to the KB project ("Pathology Bites Knowledge Base") AFTER the switch-over load, once
-- these exist in public: concepts, names, relationships, alterations, topics, sources,
-- source_copies, source_text, text_references, statements, facts (a TABLE with `shown boolean`).
--
-- source_copies is required: it is the only link from a passage (source_text.copy_id) to the
-- chapter it belongs to, and source_text has a foreign key to it anyway.
--
-- Rules these functions keep:
--   * Only facts with shown = true are returned as facts. Unverified facts never reach a page.
--   * A fact limited to a subgroup (scope_id / scope_note) is never a row of its own: a shown one is nested under its
--     parent on /e (kb_pages_scoped_facts) and is left out of /m rows and /g counts (2026-12-06).
--   * Each shown fact carries the statements behind it, each attributed to its own source, with
--     the sentence as a byte-span quote (capped at 400 characters).
--   * WHO excerpts are the first paragraph of each section of each chapter, cut to 600 characters
--     here; the page reduces it to one sentence. Tables, figure captions and "Not applicable"
--     sections are never sent.
--   * A slug is looked up as a current slug first, then as a former_slug (old KB slugs), within
--     the kinds the page serves. No redirect: the page renders under the old address.
--
-- All three are SECURITY INVOKER: every table they read is public-read under RLS, so they see
-- exactly what anon would. They are granted to service_role only because the pages call them
-- server-side with the secret key; there is no browser caller.

-- ───────────────────────────── indexes the readers rely on ─────────────────────────────
-- facts is copied from a materialized view; the copy does not inherit the view's indexes.
create index if not exists facts_subject on public.facts (subject_id, kind);
create index if not exists facts_object on public.facts (object_id);
create index if not exists facts_object_ids on public.facts using gin (object_ids);
create index if not exists statements_subject on public.statements (subject_id, kind);
create index if not exists relationships_to on public.relationships (to_id, type);
create index if not exists relationships_from on public.relationships (from_id, type);
create index if not exists names_concept on public.names (concept_id);
create index if not exists names_former_slug on public.names (name) where name_type = 'former_slug';
create index if not exists source_copies_source on public.source_copies (source_id);
create index if not exists source_text_copy on public.source_text (copy_id);
create index if not exists text_references_text on public.text_references (text_id);
create index if not exists alterations_gene on public.alterations (gene_id);
create index if not exists alterations_partner on public.alterations (partner_gene_id);

-- ───────────────────────────── helpers ─────────────────────────────

-- A slug to a concept of one of the given kinds: the current slug first, then a former slug.
create or replace function public.kb_pages_resolve(p_slug text, p_kinds text[])
returns table (id uuid, via_former_slug boolean)
language sql stable security invoker set search_path = public, pg_temp as $$
  (select c.id, false from concepts c
    where c.slug = lower(p_slug) and c.kind = any(p_kinds) and c.status = 'active')
  union all
  (select c.id, true from names n join concepts c on c.id = n.concept_id
    where n.name_type = 'former_slug' and n.name = lower(p_slug)
      and c.kind = any(p_kinds) and c.status = 'active')
  limit 1
$$;

-- Who printed something: enough to name the source and link to it.
create or replace function public.kb_pages_source(p_source_id uuid)
returns jsonb
language sql stable security invoker set search_path = public, pg_temp as $$
  select jsonb_build_object(
    'id', s.id, 'kind', s.kind, 'publisher', s.publisher, 'title', s.title,
    'book', b.title, 'edition', coalesce(s.edition, b.edition), 'year', coalesce(s.year, b.year),
    'journal', s.journal, 'pmid', s.pmid, 'doi', s.doi, 'url', s.url)
  from sources s left join sources b on b.id = s.parent_id
  where s.id = p_source_id
$$;

-- A concept as a link target.
create or replace function public.kb_pages_concept(p_id uuid)
returns jsonb
language sql stable security invoker set search_path = public, pg_temp as $$
  select jsonb_build_object('id', c.id, 'slug', c.slug, 'name', c.name, 'kind', c.kind,
                            'alteration_kind', a.kind)
  from concepts c left join alterations a on a.concept_id = c.id
  where c.id = p_id
$$;

-- The statements behind one fact row, one per sentence, WHO first. A rolled-up gene-level row
-- (no statement names the gene level) is backed by its variants' statements; an either-or row
-- by the either-or statements naming any of its members.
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
          select jsonb_agg(distinct cs.pmid) from text_references r
          join sources cs on cs.id = r.cited_source_id
          where r.text_id = s.text_id and cs.pmid is not null
            and r.char_position between s.span_start and s.span_end + 2), '[]'::jsonb)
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

-- The shown facts limited to a subgroup of the subject (scope_id / scope_note) that belong under one shown parent row.
-- Each goes under the first kind of parent that exists:
--   1. a shown row about the same object (p_object);
--   2. a gene-level alteration it is a variant of (is_a, facet molecular; p_object): PDGFRA p.D842V, 55% "among PDGFRA
--      mutations", under PDGFRA mutation;
--   3. an either-or row that lists it (p_members): glomus NOTCH2 rearrangement, 88% "among NOTCH gene fusions", under
--      "one or more of NOTCH1/2/3/4 rearrangement".
-- A scoped fact is never a row of its own on any page, and only a verified one (shown) is ever nested (owner,
-- 2026-12-06: "verified only"). One with a qualifier (germline, somatic) is not nested: the row does not print it.
create or replace function public.kb_pages_scoped_facts(p_subject uuid, p_kind text, p_object uuid, p_members uuid[])
returns jsonb
language sql stable security invoker set search_path = public, pg_temp as $$
  with own as (  -- objects with a shown, unscoped, unqualified single-object row of their own
    select p.object_id from facts p
    where p.shown and p.subject_id = p_subject and p.kind = p_kind and not p.alternative
      and p.scope_id is null and p.scope_note is null and p.qualifier is null
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'kind', f.kind,
      'object', public.kb_pages_concept(f.object_id),
      'objects', jsonb_build_array(public.kb_pages_concept(f.object_id)),
      'alternative', false,
      'scope_note', f.scope_note,
      'scope', case when f.scope_id is not null then public.kb_pages_concept(f.scope_id) end,
      'result', f.result, 'frequency', f.frequency,
      'frequency_stated', f.frequency_stated, 'number_stated', f.number_stated,
      'pooled_positive', f.pooled_positive, 'pooled_total', f.pooled_total,
      'pooled_pct', f.pooled_pct, 'basis', f.basis,
      'pct_low_seen', f.pct_low_seen, 'pct_high_seen', f.pct_high_seen,
      'n_sources', f.n_sources, 'n_statements', f.n_statements,
      'intensity', f.intensity, 'conflicting', f.conflicting, 'rolled_up', false,
      'sources', public.kb_pages_fact_sources(f.subject_id, f.kind, f.object_id, array[f.object_id], false, false,
                   null, f.scope_id, f.scope_note, f.qualifier))
    order by f.object_id = p_object desc, oc.name, f.scope_note), '[]'::jsonb)
  from facts f join concepts oc on oc.id = f.object_id
  where f.shown and f.subject_id = p_subject and f.kind = p_kind and not f.alternative and f.qualifier is null
    and (f.scope_id is not null or f.scope_note is not null)
    and case
          when p_object is not null then                                        -- 1, 2
            f.object_id = p_object
            or (not exists (select 1 from own where own.object_id = f.object_id)
                and exists (select 1 from relationships r where r.from_id = f.object_id and r.to_id = p_object
                            and r.type = 'is_a' and r.facet = 'molecular'))
          when p_members is not null then                                       -- 3
            f.object_id = any(p_members)
            and not exists (select 1 from own where own.object_id = f.object_id)
            and not exists (select 1 from relationships r join own on own.object_id = r.to_id
                            where r.from_id = f.object_id and r.type = 'is_a' and r.facet = 'molecular')
          else false
        end
$$;

-- ───────────────────────────── /e/<slug> ─────────────────────────────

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
            'n_citations', (select count(*) from text_references r where r.text_id = any(sec.ids))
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

-- ───────────────────────────── /m/<slug> ─────────────────────────────

create or replace function public.kb_pages_marker(p_slug text)
returns jsonb
language plpgsql stable security invoker set search_path = public, pg_temp as $$
declare
  v_id uuid;
  v_former boolean;
  v_out jsonb;
begin
  select r.id, r.via_former_slug into v_id, v_former
  from public.kb_pages_resolve(p_slug, array['protein','antibody','stain','probe','lab_test','alteration']) r;
  if v_id is null then return null; end if;

  select jsonb_build_object(
    'concept', jsonb_build_object('id', c.id, 'slug', c.slug, 'name', c.name, 'kind', c.kind,
                                  'definition', c.definition),
    'via_former_slug', v_former,
    'alteration', (
      select jsonb_build_object('kind', a.kind, 'variant', a.variant, 'cytoband', a.cytoband,
                                'gene', public.kb_pages_concept(a.gene_id),
                                'partner', public.kb_pages_concept(a.partner_gene_id))
      from alterations a where a.concept_id = c.id),
    -- the gene a protein is made by
    'genes', coalesce((
      select jsonb_agg(public.kb_pages_concept(r.to_id))
      from relationships r where r.from_id = c.id and r.type = 'made_by_gene'), '[]'::jsonb),
    'names', coalesce((
      select jsonb_agg(jsonb_build_object('name', n.name, 'name_type', n.name_type,
                                          'code_system', n.code_system, 'note', n.note)
                       order by n.name_type, n.name)
      from names n
      where n.concept_id = c.id and n.name_type not in ('preferred','former_slug')), '[]'::jsonb),
    -- every diagnosis with a shown fact about this marker (as itself, or as one of an either-or set)
    'facts', coalesce((
      select jsonb_agg(jsonb_build_object(
          'subject', public.kb_pages_concept(f.subject_id),
          'kind', f.kind,
          'alternative', f.alternative,
          'objects', (select jsonb_agg(public.kb_pages_concept(o) order by ord)
                      from unnest(f.object_ids) with ordinality u(o, ord)),
          'result', f.result, 'frequency', f.frequency,
          'frequency_stated', f.frequency_stated, 'number_stated', f.number_stated,
          'pooled_positive', f.pooled_positive, 'pooled_total', f.pooled_total,
          'pooled_pct', f.pooled_pct, 'basis', f.basis,
          'pct_low_seen', f.pct_low_seen, 'pct_high_seen', f.pct_high_seen,
          'n_sources', f.n_sources, 'intensity', f.intensity, 'conflicting', f.conflicting)
        order by f.alternative, f.n_sources desc, sc.name)
      from facts f join concepts sc on sc.id = f.subject_id
      where f.shown and f.scope_id is null and f.scope_note is null  -- a subgroup figure only under its parent on /e
        and (f.object_id = c.id or (f.alternative and c.id = any(f.object_ids)))), '[]'::jsonb)
  )
  into v_out
  from concepts c where c.id = v_id;

  return v_out;
end $$;

-- ───────────────────────────── /g/<symbol> ─────────────────────────────

create or replace function public.kb_pages_gene(p_symbol text)
returns jsonb
language plpgsql stable security invoker set search_path = public, pg_temp as $$
declare
  v_id uuid;
  v_out jsonb;
begin
  -- gene slugs are 'gene-<symbol>'; a symbol whose slug was mangled by slugify is found by name
  select c.id into v_id from concepts c
   where c.kind = 'gene' and c.slug = 'gene-' || lower(p_symbol) limit 1;
  if v_id is null then
    select c.id into v_id from concepts c
     where c.kind = 'gene' and upper(c.name) = upper(p_symbol) limit 1;
  end if;
  if v_id is null then return null; end if;

  select jsonb_build_object(
    'gene', jsonb_build_object('id', c.id, 'slug', c.slug, 'symbol', c.name),
    'full_name', (select n.name from names n where n.concept_id = c.id and n.name_type = 'common'
                  order by length(n.name) desc limit 1),
    'hgnc', (select n.name from names n where n.concept_id = c.id and n.code_system = 'HGNC' limit 1),
    'cytoband', (select a.cytoband from alterations a where a.gene_id = c.id and a.cytoband is not null
                 group by a.cytoband order by count(*) desc limit 1),
    -- the protein it makes and every alteration naming it; how many diagnoses have a shown fact
    'markers', coalesce((
      select jsonb_agg(jsonb_build_object(
          'marker', public.kb_pages_concept(m.id), 'role', m.role,
          'n_diagnoses', (select count(distinct f.subject_id) from facts f
                          where f.shown and f.scope_id is null and f.scope_note is null
                            and (f.object_id = m.id or (f.alternative and m.id = any(f.object_ids)))))
        order by m.sort, m.name)
      from (
        select r.from_id as id, null::text as role, 0 as sort, p.name
          from relationships r join concepts p on p.id = r.from_id
         where r.to_id = c.id and r.type = 'made_by_gene'
        union
        select a.concept_id, case when a.kind = 'fusion' then 'five_prime' end, 1, ac.name
          from alterations a join concepts ac on ac.id = a.concept_id where a.gene_id = c.id
        union
        select a.concept_id, 'three_prime', 1, ac.name
          from alterations a join concepts ac on ac.id = a.concept_id where a.partner_gene_id = c.id
      ) m), '[]'::jsonb)
  )
  into v_out
  from concepts c where c.id = v_id;

  return v_out;
end $$;

-- Every page worth listing in the sitemap (owner, 2026-12-06: "Pages with content"):
--   entities: an /e concept with a shown fact, or WHO text the page can show (an is_a link cited to a
--             current WHO chapter that has a passage kb_pages_entity excerpts);
--   markers:  an /m concept with a shown fact about it (as itself, or as one of an either-or set);
--   genes:    a /g gene whose protein, or an alteration naming it, has a shown fact.
-- The kinds are exactly those kb_pages_entity / kb_pages_marker serve, so every listed address
-- resolves. Entities and markers are current slugs; genes are symbols (the /g address). A shown
-- subgroup fact (scope_id / scope_note) counts for none of them: it is only ever nested under its
-- parent row, which is a shown fact of its own.
-- Every other page answers `noindex, follow`, by the same tests run on what the page shows
-- (src/features/public/knowledge/lib/indexing.ts): change one, change the other.
create or replace function public.kb_pages_sitemap()
returns jsonb
language sql stable security invoker set search_path = public, pg_temp as $$
  with top as materialized (
    -- only the columns used below: the full rows are wide, and copying them was most of the time
    select f.subject_id, f.kind, f.object_id, f.object_ids, f.alternative
      from facts f where f.shown and f.scope_id is null and f.scope_note is null
  ),
  shown_obj as (
    select f.object_id as id from top f where f.object_id is not null
    union
    select unnest(f.object_ids) from top f where f.alternative
  ),
  -- current WHO chapter copies with a passage the page can show (kb_pages_entity's 'excerpts'),
  -- tested once per chapter instead of once per is_a link
  who_chapters as materialized (
    select sc.source_id from sources ch
      join source_copies sc on sc.source_id = ch.id and sc.is_current
     where ch.kind = 'classification_chapter'
       and exists (select 1 from source_text t join topics tp on tp.code = t.topic
                    where t.copy_id = sc.id and t.topic <> 'terminology'
                      and t.kind in ('paragraph','list_item')
                      and not t.says_not_applicable)
  )
  select jsonb_build_object(
    'entities', coalesce((
      select jsonb_agg(c.slug order by c.slug) from concepts c
       where c.kind in ('diagnosis','category','syndrome') and c.status = 'active'
         and c.id in (select f.subject_id from top f where f.kind in ('test_result','carries')
                      union
                      select r.from_id from relationships r join who_chapters w on w.source_id = r.source_id
                       where r.type = 'is_a')), '[]'::jsonb),
    'markers', coalesce((
      select jsonb_agg(c.slug order by c.slug) from concepts c
       where c.kind in ('protein','antibody','stain','probe','lab_test','alteration') and c.status = 'active'
         and c.id in (select id from shown_obj)), '[]'::jsonb),
    'genes', coalesce((
      select jsonb_agg(x.name order by x.name) from (
        select distinct gc.name from concepts gc
         where gc.kind = 'gene'
           and gc.id in (select r.to_id from relationships r join shown_obj s on s.id = r.from_id
                          where r.type = 'made_by_gene'
                         union
                         select a.gene_id from alterations a join shown_obj s on s.id = a.concept_id
                         union
                         select a.partner_gene_id from alterations a join shown_obj s on s.id = a.concept_id)
      ) x), '[]'::jsonb)
  )
$$;

-- A diagnosis page's hand-written review (dev/resources/kb2/load/l11_reviews.py), or null when it has none.
-- The review is a `pathology_bites` source whose url is the page's address; its current copy's text, in order,
-- with each block's citations (character position + marker as printed) and every cited source once.
create or replace function public.kb_pages_review(p_slug text)
returns jsonb
language plpgsql stable security invoker set search_path = public, pg_temp as $$
declare
  v_slug text;
  v_src uuid;
  v_copy uuid;
  v_reviewed date;
begin
  select c.slug into v_slug
  from public.kb_pages_resolve(p_slug, array['diagnosis','category','syndrome']) r join concepts c on c.id = r.id;
  if v_slug is null then return null; end if;
  select s.id, sc.id, sc.downloaded_at::date into v_src, v_copy, v_reviewed
  from sources s join source_copies sc on sc.source_id = s.id and sc.is_current
  where s.kind = 'pathology_bites' and s.url = 'https://pathologybites.com/e/' || v_slug
  limit 1;
  if v_copy is null then return null; end if;
  return jsonb_build_object(
    'source', (select jsonb_build_object('id', s.id, 'title', s.title, 'authors', s.authors, 'year', s.year)
               from sources s where s.id = v_src),
    'reviewed', v_reviewed,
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
end $$;

-- ───────────────────────────── grants ─────────────────────────────
revoke all on function public.kb_pages_resolve(text, text[]) from public, anon, authenticated;
revoke all on function public.kb_pages_source(uuid) from public, anon, authenticated;
revoke all on function public.kb_pages_concept(uuid) from public, anon, authenticated;
revoke all on function public.kb_pages_fact_sources(uuid, text, uuid, uuid[], boolean, boolean, uuid[], uuid, text, text, int) from public, anon, authenticated;
revoke all on function public.kb_pages_scoped_facts(uuid, text, uuid, uuid[]) from public, anon, authenticated;
revoke all on function public.kb_pages_entity(text) from public, anon, authenticated;
revoke all on function public.kb_pages_marker(text) from public, anon, authenticated;
revoke all on function public.kb_pages_gene(text) from public, anon, authenticated;
revoke all on function public.kb_pages_sitemap() from public, anon, authenticated;
revoke all on function public.kb_pages_review(text) from public, anon, authenticated;
grant execute on function public.kb_pages_resolve(text, text[]) to service_role;
grant execute on function public.kb_pages_source(uuid) to service_role;
grant execute on function public.kb_pages_concept(uuid) to service_role;
grant execute on function public.kb_pages_fact_sources(uuid, text, uuid, uuid[], boolean, boolean, uuid[], uuid, text, text, int) to service_role;
grant execute on function public.kb_pages_scoped_facts(uuid, text, uuid, uuid[]) to service_role;
grant execute on function public.kb_pages_entity(text) to service_role;
grant execute on function public.kb_pages_marker(text) to service_role;
grant execute on function public.kb_pages_gene(text) to service_role;
grant execute on function public.kb_pages_sitemap() to service_role;
grant execute on function public.kb_pages_review(text) to service_role;
