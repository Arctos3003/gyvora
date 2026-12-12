-- GODVYM – Sicherheits-Härtung der Datenbank (Dezember 2026)
-- 1) Nicht angemeldete Zugriffe (Rolle anon) komplett sperren
-- 2) Funktionen nur noch für angemeldete Nutzer, interne Helfer für niemanden
-- 3) Eingaben auf dem Server prüfen (Längen, Wertebereiche, Größen, erlaubte Adressen)
-- 4) Mengengrenzen pro Nutzer und Tag gegen Missbrauch
-- 5) Aktive Crew darf nur eine eigene Crew sein; sichere Zufallscodes

-- ---------- 1) anon sperren ----------
revoke all on all tables in schema public from anon;
revoke all on all sequences in schema public from anon;
alter default privileges in schema public revoke all on tables from anon;
alter default privileges in schema public revoke all on sequences from anon;
alter default privileges in schema public revoke execute on functions from public, anon;

-- ---------- 5) sichere Zufallscodes ----------
create or replace function public.rand_code(n int default 8)
returns text language plpgsql volatile set search_path = public as $$
declare a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text := ''; b bytea; i int; k int := 0;
begin
  while char_length(c) < n loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
    -- nur reine Zufallsbytes (Byte 6 und 8 tragen Versions-/Variantenbits)
    foreach i in array array[0, 1, 2, 3, 4, 5, 10, 11, 12, 13, 14, 15] loop
      exit when char_length(c) >= n;
      c := c || substr(a, 1 + (get_byte(b, i) % 32), 1);
    end loop;
  end loop;
  return c;
end $$;

create or replace function public.new_crew_code()
returns text language plpgsql security definer set search_path = public as $$
declare c text;
begin
  loop
    c := public.rand_code(8);
    exit when not exists (select 1 from public.crews where code = c);
  end loop;
  return c;
end $$;

create or replace function public.share_plan(p_plan jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if jsonb_typeof(p_plan) <> 'object' or jsonb_typeof(p_plan->'days') <> 'array' then raise exception 'Ungültiger Plan'; end if;
  if pg_column_size(p_plan) >= 32768 then raise exception 'Der Plan ist zu groß'; end if;
  select code into c from public.plan_shares where owner = auth.uid() and plan = p_plan limit 1;
  if c is not null then return c; end if;
  loop
    c := public.rand_code(8);
    begin
      insert into public.plan_shares (code, owner, plan) values (c, auth.uid(), p_plan);
      return c;
    exception when unique_violation then
    end;
  end loop;
end $$;

-- Namen ohne spitze Klammern (zusätzlicher Schutz gegen eingeschleustes HTML)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, left(coalesce(nullif(btrim(regexp_replace(coalesce(new.raw_user_meta_data->>'name', ''), '[<>]', '', 'g')), ''),
                                nullif(regexp_replace(split_part(new.email, '@', 1), '[<>]', '', 'g'), ''), 'Neu'), 30))
  on conflict (id) do nothing;
  return new;
end $$;

create or replace function public.create_crew(p_name text)
returns text language plpgsql security definer set search_path = public as $$
declare c text; cid uuid;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if (select count(*) from public.crew_members where user_id = auth.uid()) >= 3 then raise exception 'Du bist schon in 3 Crews – verlass zuerst eine.'; end if;
  c := public.new_crew_code();
  insert into public.crews (name, code, created_by)
  values (left(coalesce(nullif(btrim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), ''), 'Meine Crew'), 40), c, auth.uid())
  returning id into cid;
  insert into public.crew_members (crew_id, user_id) values (cid, auth.uid());
  update public.profiles set crew_id = cid where id = auth.uid();
  return c;
end $$;

create or replace function public.rename_crew(p_name text)
returns text language plpgsql security definer set search_path = public as $$
declare cid uuid; n text := btrim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g'));
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if char_length(n) < 2 or char_length(n) > 40 then raise exception 'Der Name muss 2 bis 40 Zeichen haben'; end if;
  select c.id into cid from public.crews c join public.profiles p on p.crew_id = c.id
   where p.id = auth.uid() and c.created_by = auth.uid();
  if cid is null then raise exception 'Nur der Gründer der Crew kann den Namen ändern'; end if;
  update public.crews set name = n where id = cid;
  return n;
end $$;

-- Aktive Crew im Profil: nur eine Crew, in der man wirklich Mitglied ist
create or replace function public.guard_profile()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.crew_id is distinct from old.crew_id and new.crew_id is not null
     and not exists (select 1 from public.crew_members m where m.crew_id = new.crew_id and m.user_id = new.id) then
    raise exception 'Du bist nicht in dieser Crew';
  end if;
  return new;
end $$;
drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile before update on public.profiles for each row execute function public.guard_profile();

-- ---------- 3) Eingaben prüfen ----------
create or replace function public.por_ok(j jsonb)
returns boolean language sql immutable set search_path = public as $$
  select j is null or (jsonb_typeof(j) = 'array' and jsonb_array_length(j) <= 30 and not exists (
    select 1 from jsonb_array_elements(j) e
    where jsonb_typeof(e) <> 'array' or char_length(coalesce(e->>0, '')) not between 1 and 40 or (e->>0) ~ '[<>]'
       or jsonb_typeof(e->1) <> 'number' or (e->>1)::numeric not between 0 and 10000))
$$;

alter table public.profiles
  add constraint profiles_name_ok check (char_length(name) between 1 and 40 and name !~ '[<>]'),
  add constraint profiles_color_ok check (color is null or color ~ '^#[0-9a-fA-F]{6}$'),
  add constraint profiles_figure_ok check (figure is null or figure in ('m', 'w')),
  add constraint profiles_ui_ok check (ui is null or octet_length(ui::text) <= 8192);
alter table public.crews
  add constraint crews_name_ok check (char_length(name) between 1 and 40 and name !~ '[<>]'),
  add constraint crews_code_ok check (code ~ '^[A-Z0-9]{6,8}$');
alter table public.plans
  add constraint plans_name_ok check (char_length(coalesce(name, '')) <= 100),
  add constraint plans_note_ok check (char_length(coalesce(note, '')) <= 2000),
  add constraint plans_days_ok check (octet_length(days::text) <= 32768),
  add constraint plans_opts_ok check (opts is null or octet_length(opts::text) <= 4096);
alter table public.workouts
  add constraint workouts_text_ok check (char_length(coalesce(plan_name, '')) <= 120 and char_length(coalesce(day_name, '')) <= 120 and char_length(coalesce(note, '')) <= 5000),
  add constraint workouts_ex_ok check (octet_length(exercises::text) <= 65536),
  add constraint workouts_nums_ok check (coalesce(duration_min, 0) between 0 and 1440 and coalesce(volume, 0) between 0 and 10000000 and coalesce(skipped, 0) between 0 and 10000 and cardinality(coalesce(prs, '{}')) <= 200);
alter table public.food_entries
  add constraint food_text_ok check (char_length(coalesce(name, '')) <= 160 and char_length(coalesce(brand, '')) <= 100 and char_length(coalesce(ref, '')) <= 200 and char_length(coalesce(unit, '')) <= 40),
  add constraint food_nums_ok check (coalesce(meal, 0) between 0 and 9 and coalesce(amount, 0) between 0 and 100000 and coalesce(grams, 0) between 0 and 100000
                                     and coalesce(kcal, 0) between 0 and 100000 and coalesce(p, 0) between 0 and 10000 and coalesce(c, 0) between 0 and 10000 and coalesce(f, 0) between 0 and 10000),
  add constraint food_base_ok check (base is null or octet_length(base::text) <= 4096);
alter table public.crew_foods
  add constraint cfood_text_ok check (char_length(name) between 1 and 80 and name !~ '[<>]' and char_length(coalesce(brand, '')) <= 60 and coalesce(brand, '') !~ '[<>]'),
  add constraint cfood_barcode_ok check (barcode is null or barcode ~ '^[0-9]{6,14}$'),
  add constraint cfood_kind_ok check (cat ~ '^[a-z]{1,20}$' and unit in ('g', 'ml') and source in ('own', 'off')),
  add constraint cfood_nums_ok check (coalesce(kcal, 0) between 0 and 1000 and coalesce(p, 0) between 0 and 100 and coalesce(c, 0) between 0 and 100 and coalesce(f, 0) between 0 and 100),
  add constraint cfood_por_ok check (public.por_ok(por)),
  add constraint cfood_img_ok check (img is null or img ~ '^https://images\.openfoodfacts\.(org|net)/[A-Za-z0-9/._-]{1,250}$');
alter table public.crew_exercises
  add constraint cex_ok check (char_length(name) between 1 and 60 and name !~ '[<>]' and char_length(coalesce(equip, '')) <= 20 and cardinality(coalesce(muscles, '{}')) <= 20);
alter table public.exercise_aliases
  add constraint alias_ok check (char_length(alias) between 1 and 80 and char_length(target) between 1 and 80 and alias !~ '[<>]' and target !~ '[<>]');
alter table public.exercise_notes
  add constraint notes_ok check (char_length(name) between 1 and 80 and char_length(coalesce(note, '')) <= 1000);
alter table public.body_weights
  add constraint bw_ok check (kg between 20 and 400);
alter table public.steps_daily
  add constraint steps_ok check (steps between 0 and 200000 and (kcal is null or kcal between 0 and 20000));
alter table public.cardio_sessions
  add constraint cardio_text_ok check (char_length(coalesce(type, '')) <= 30 and char_length(coalesce(lvl, '')) <= 30 and char_length(coalesce(rpe, '')) <= 30
                                       and char_length(coalesce(note, '')) <= 1000 and char_length(coalesce(src, '')) <= 30 and char_length(coalesce(plan_ref, '')) <= 120),
  add constraint cardio_nums_ok check (coalesce(min, 0) between 0 and 1440 and coalesce(km, 0) between 0 and 1000 and coalesce(hm, 0) between 0 and 20000
                                       and coalesce(kcal, 0) between 0 and 20000 and coalesce(hr, 0) between 0 and 250),
  add constraint cardio_iv_ok check (iv is null or octet_length(iv::text) <= 16384);
alter table public.cardio_settings
  add constraint cset_ok check (coalesce(goal, 0) between 0 and 10080 and octet_length(coalesce(programs, '[]')::text) <= 32768 and (plan is null or octet_length(plan::text) <= 65536));
alter table public.nutrition_settings
  add constraint nset_ok check ((goals is null or octet_length(goals::text) <= 4096) and octet_length(coalesce(favs, '[]')::text) <= 65536);
alter table public.live_sessions
  add constraint live_ok check (octet_length(data::text) <= 65536);
alter table public.rest_timers
  add constraint rest_ok check (char_length(coalesce(title, '')) <= 100 and char_length(coalesce(body, '')) <= 200);
alter table public.step_keys
  add constraint skey_ok check (key ~ '^[A-Za-z0-9]{16,64}$');
-- Push nur an echte Push-Dienste (sonst könnte die Server-Funktion an beliebige Adressen senden)
alter table public.push_subscriptions
  add constraint push_endpoint_ok check (
    endpoint ~ '^https://(fcm\.googleapis\.com|android\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)/'
    and sub->>'endpoint' = endpoint and octet_length(sub::text) <= 4096);

-- ---------- 4) Mengengrenzen ----------
create table if not exists public.write_budget (
  user_id uuid not null, day date not null, tbl text not null, n int not null default 0,
  primary key (user_id, day, tbl));
alter table public.write_budget enable row level security;   -- keine Policies: nur Trigger kommen dran
revoke all on public.write_budget from anon, authenticated;

-- Trigger-Argumente: [0] neue Einträge pro Tag, [1] Höchstzahl insgesamt (0 = ohne), [2] Besitzer-Spalte
create or replace function public.rate_guard()
returns trigger language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); lim int := tg_argv[0]::int; tot int := coalesce(tg_argv[1], '0')::int; col text := coalesce(tg_argv[2], 'owner'); n int;
begin
  if uid is null then return new; end if;   -- Server-Funktionen (Schritte, Konto löschen) sind ausgenommen
  insert into public.write_budget as w (user_id, day, tbl, n) values (uid, current_date, tg_table_name, 1)
    on conflict (user_id, day, tbl) do update set n = w.n + 1 returning w.n into n;
  if n > lim then raise exception 'Zu viele neue Einträge heute – bitte morgen weitermachen.' using errcode = 'P0001'; end if;
  if tot > 0 then
    execute format('select count(*) from public.%I where %I = $1', tg_table_name, col) into n using uid;
    if n >= tot then raise exception 'Höchstzahl an Einträgen erreicht (%). Lösch alte Einträge, um neue anzulegen.', tot using errcode = 'P0001'; end if;
  end if;
  if random() < 0.01 then delete from public.write_budget where day < current_date - 7; end if;
  return new;
end $$;

create index if not exists plans_owner_idx on public.plans (owner);
create index if not exists crew_foods_creator_idx on public.crew_foods (created_by);
create index if not exists crew_exercises_creator_idx on public.crew_exercises (created_by);
create index if not exists exercise_aliases_creator_idx on public.exercise_aliases (created_by);
create index if not exists push_subscriptions_owner_idx on public.push_subscriptions (owner);
create index if not exists plan_shares_owner_idx on public.plan_shares (owner);

drop trigger if exists rate_guard on public.workouts;           create trigger rate_guard before insert on public.workouts           for each row execute function public.rate_guard('40');
drop trigger if exists rate_guard on public.plans;              create trigger rate_guard before insert on public.plans              for each row execute function public.rate_guard('60', '300', 'owner');
drop trigger if exists rate_guard on public.food_entries;       create trigger rate_guard before insert on public.food_entries       for each row execute function public.rate_guard('300');
drop trigger if exists rate_guard on public.body_weights;       create trigger rate_guard before insert on public.body_weights       for each row execute function public.rate_guard('50');
drop trigger if exists rate_guard on public.exercise_notes;     create trigger rate_guard before insert on public.exercise_notes     for each row execute function public.rate_guard('300', '2000', 'owner');
drop trigger if exists rate_guard on public.steps_daily;        create trigger rate_guard before insert on public.steps_daily        for each row execute function public.rate_guard('50');
drop trigger if exists rate_guard on public.cardio_sessions;    create trigger rate_guard before insert on public.cardio_sessions    for each row execute function public.rate_guard('60');
drop trigger if exists rate_guard on public.crew_foods;         create trigger rate_guard before insert on public.crew_foods         for each row execute function public.rate_guard('100', '2000', 'created_by');
drop trigger if exists rate_guard on public.crew_exercises;     create trigger rate_guard before insert on public.crew_exercises     for each row execute function public.rate_guard('100', '500', 'created_by');
drop trigger if exists rate_guard on public.exercise_aliases;   create trigger rate_guard before insert on public.exercise_aliases   for each row execute function public.rate_guard('200', '1000', 'created_by');
drop trigger if exists rate_guard on public.kudos;              create trigger rate_guard before insert on public.kudos              for each row execute function public.rate_guard('500');
drop trigger if exists rate_guard on public.plan_shares;        create trigger rate_guard before insert on public.plan_shares        for each row execute function public.rate_guard('50', '500', 'owner');
drop trigger if exists rate_guard on public.push_subscriptions; create trigger rate_guard before insert on public.push_subscriptions for each row execute function public.rate_guard('20', '20', 'owner');

-- ---------- 2) Funktionsrechte ----------
revoke execute on all functions in schema public from public, anon;
grant execute on function
  public.create_crew(text), public.crew_can_see(uuid, text), public.crew_food_days(date), public.get_shared_plan(text),
  public.in_crew(uuid), public.join_crew(text), public.kick_member(uuid, uuid), public.leave_crew(uuid), public.my_crew(),
  public.regenerate_crew_code(), public.rename_crew(text), public.same_crew(uuid), public.set_active_crew(uuid),
  public.share_plan(jsonb), public.sync_check(jsonb), public.sync_rows(text, date, text[], bigint[]), public.sync_set(text, date, boolean),
  public.por_ok(jsonb)
to authenticated;
revoke execute on function public.crew_after_leave(uuid, uuid), public.handle_new_user(), public.new_crew_code(), public.rand_code(int),
  public.guard_profile(), public.rate_guard() from authenticated;

-- pg_net (HTTP-Anfragen aus der Datenbank) nur für den internen Cron-Job, nicht für App-Nutzer
revoke usage on schema net from anon, authenticated;
revoke execute on all functions in schema net from anon, authenticated;
