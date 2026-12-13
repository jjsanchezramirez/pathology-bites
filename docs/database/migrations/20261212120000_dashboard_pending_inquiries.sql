-- The admin dashboard's "need attention" count looked for inquiries with status 'open',
-- a value nothing writes (new rows are 'pending', answered ones 'resolved'), so it
-- always read 0. Same function body otherwise.
do $$
declare
  def text := pg_get_functiondef('internal.dashboard_stats_live'::regproc);
begin
  if position('status::text = ''open''' in def) = 0 then
    raise exception 'dashboard_stats_live no longer counts ''open''; nothing to fix';
  end if;
  execute replace(def, 'status::text = ''open''', 'status::text = ''pending''');
end $$;
