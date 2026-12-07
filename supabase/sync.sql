-- GODVYM 2.19: sparsames Laden
-- Die App fragt zuerst nur einen kleinen „Fingerabdruck“ pro Tabelle ab (sync_check).
-- Nur wenn sich etwas geändert hat, holt sie die geänderten Zeilen (sync_rows).
-- Alle Funktionen laufen mit den Rechten des angemeldeten Nutzers (security invoker),
-- d. h. es gelten genau dieselben Zugriffsregeln (RLS) wie bei normalen Abfragen.
-- Versionsnummer einer Zeile = xmin (ändert sich bei jedem Insert/Update automatisch).

create or replace function public.sync_set(p_table text, p_from date default null, p_j boolean default true)
returns table(k text, v bigint, j jsonb)
language plpgsql stable security invoker set search_path = public as $$
#variable_conflict use_column
begin
  if p_table in ('food_entries', 'steps_daily', 'cardio_sessions', 'cfd') and p_from is null then
    raise exception 'sync_set: p_from fehlt für %', p_table;
  end if;
  if p_table = 'workouts' then
    return query select x.id::text, x.xmin::text::bigint, case when p_j then to_jsonb(x) end
      from public.workouts x order by x.finished_at desc limit 1000;
  elsif p_table = 'plans' then
    return query select x.id::text, x.xmin::text::bigint, case when p_j then to_jsonb(x) end from public.plans x;
  elsif p_table = 'kudos' then
    return query select x.workout_id::text || ':' || x.user_id::text, x.xmin::text::bigint,
      case when p_j then jsonb_build_object('workout_id', x.workout_id, 'user_id', x.user_id) end from public.kudos x;
  elsif p_table = 'body_weights' then
    return query select x.id::text, x.xmin::text::bigint, case when p_j then to_jsonb(x) end from public.body_weights x;
  elsif p_table = 'food_entries' then
    return query select x.id::text, x.xmin::text::bigint, case when p_j then to_jsonb(x) end
      from public.food_entries x where x.day >= p_from order by x.created_at desc limit 4000;
  elsif p_table = 'steps_daily' then
    return query select x.owner::text || ':' || x.day::text, x.xmin::text::bigint,
      case when p_j then jsonb_build_object('owner', x.owner, 'day', x.day, 'steps', x.steps, 'kcal', x.kcal, 'updated_at', x.updated_at) end
      from public.steps_daily x where x.day >= p_from;
  elsif p_table = 'cardio_sessions' then
    return query select x.id::text, x.xmin::text::bigint, case when p_j then to_jsonb(x) end
      from public.cardio_sessions x where x.day >= p_from order by x.day desc limit 5000;
  elsif p_table = 'crew_foods' then
    return query select x.id::text, x.xmin::text::bigint, case when p_j then to_jsonb(x) end from public.crew_foods x;
  elsif p_table = 'cfd' then
    return query select x.owner::text || ':' || x.day::text, coalesce(x.kcal, 0)::bigint, case when p_j then to_jsonb(x) end
      from public.crew_food_days(p_from) x;
  else
    raise exception 'sync_set: unbekannte Tabelle %', p_table;
  end if;
end $$;

create or replace function public.sync_check(p jsonb default '{}'::jsonb)
returns jsonb
language plpgsql stable security invoker set search_path = public as $$
declare r jsonb := '{}'::jsonb; t text;
begin
  foreach t in array array['workouts', 'plans', 'kudos', 'body_weights', 'food_entries', 'steps_daily', 'cardio_sessions', 'crew_foods', 'cfd'] loop
    r := r || jsonb_build_object(t, (select count(*)::text || '.' || coalesce(sum(s.v), 0)::text from public.sync_set(t, (p ->> t)::date, false) s));
  end loop;
  return r || jsonb_build_object(
    'profiles', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.profiles x),
    'exercise_notes', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.exercise_notes x),
    'crew_exercises', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.crew_exercises x),
    'exercise_aliases', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.exercise_aliases x),
    'crews', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.crews x),
    'crew_members', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.crew_members x),
    'nutrition_settings', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.nutrition_settings x where x.owner = auth.uid()),
    'step_keys', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.step_keys x where x.owner = auth.uid()),
    'cardio_settings', (select count(*)::text || '.' || coalesce(sum(x.xmin::text::bigint), 0)::text from public.cardio_settings x where x.owner = auth.uid()),
    -- ändert sich, sobald eine Spalte dazukommt/wegfällt -> App lädt dann alles neu
    '_schema', (select md5(string_agg(c.relname || '.' || a.attname || ':' || a.atttypid::text, ',' order by c.relname, a.attnum))
      from pg_catalog.pg_attribute a join pg_catalog.pg_class c on c.oid = a.attrelid
      where c.relnamespace = 'public'::regnamespace and c.relkind = 'r' and a.attnum > 0 and not a.attisdropped));
end $$;

create or replace function public.sync_rows(p_table text, p_from date default null, p_keys text[] default '{}', p_vs bigint[] default '{}')
returns jsonb
language sql stable security invoker set search_path = public as $$
  with s as materialized (select * from public.sync_set(p_table, p_from, true)),
       kn as (select * from unnest(coalesce(p_keys, '{}'::text[]), coalesce(p_vs, '{}'::bigint[])) as kn(k, v))
  select jsonb_build_object(
    'rows', coalesce((select jsonb_agg(jsonb_build_array(s.k, s.v, s.j)) from s left join kn on kn.k = s.k where kn.k is null or kn.v is distinct from s.v), '[]'::jsonb),
    'del', coalesce((select jsonb_agg(kn.k) from kn where not exists (select 1 from s where s.k = kn.k)), '[]'::jsonb))
$$;

revoke all on function public.sync_set(text, date, boolean) from public, anon;
revoke all on function public.sync_check(jsonb) from public, anon;
revoke all on function public.sync_rows(text, date, text[], bigint[]) from public, anon;
grant execute on function public.sync_set(text, date, boolean) to authenticated;
grant execute on function public.sync_check(jsonb) to authenticated;
grant execute on function public.sync_rows(text, date, text[], bigint[]) to authenticated;
