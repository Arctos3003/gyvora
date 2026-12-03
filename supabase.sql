-- =====================================================================
-- GYVORA – Datenbank-Setup für Supabase
-- Einmal komplett im SQL Editor einfügen und auf „Run“ klicken.
-- Das Skript kann gefahrlos mehrfach ausgeführt werden.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Tabellen ----------
create table if not exists public.crews (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 40),
  code        text not null unique,
  created_by  uuid references auth.users(id) on delete set null,
  created_at  timestamptz not null default now()
);

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default 'Neu' check (char_length(name) between 1 and 30),
  color       text check (color ~ '^#[0-9a-fA-F]{6}$'),
  crew_id     uuid references public.crews(id) on delete set null,
  created_at  timestamptz not null default now()
);

create table if not exists public.plans (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 60),
  note        text,
  days        jsonb not null default '[]'::jsonb,
  updated_at  timestamptz not null default now()
);

create table if not exists public.workouts (
  id            uuid primary key default gen_random_uuid(),
  owner         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  plan_id       uuid references public.plans(id) on delete set null,
  plan_name     text,
  day_name      text,
  day_idx       int,
  started_at    timestamptz,
  finished_at   timestamptz not null default now(),
  duration_min  int,
  exercises     jsonb not null default '[]'::jsonb,
  volume        numeric not null default 0,
  prs           text[] not null default '{}',
  note          text
);
create index if not exists workouts_owner_finished on public.workouts (owner, finished_at desc);

create table if not exists public.kudos (
  workout_id  uuid not null references public.workouts(id) on delete cascade,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (workout_id, user_id)
);

create table if not exists public.body_weights (
  id     uuid primary key default gen_random_uuid(),
  owner  uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day    date not null default current_date,
  kg     numeric not null check (kg > 0 and kg < 500),
  unique (owner, day)
);

-- ---------- Hilfsfunktionen ----------
create or replace function public.my_crew() returns uuid
language sql stable security definer set search_path = public as $$
  select crew_id from public.profiles where id = auth.uid()
$$;

create or replace function public.same_crew(u uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select u = auth.uid() or exists (
    select 1 from public.profiles p
    where p.id = u and p.crew_id is not null and p.crew_id = public.my_crew()
  )
$$;

-- Profil automatisch anlegen, wenn sich jemand registriert
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, left(coalesce(nullif(trim(new.raw_user_meta_data->>'name'), ''), split_part(new.email, '@', 1), 'Neu'), 30))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Crew-Funktionen (Gründen, Beitreten, Verlassen) ----------
create or replace function public.create_crew(p_name text) returns text
language plpgsql security definer set search_path = public as $$
declare c text; cid uuid;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  loop
    c := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
    exit when not exists (select 1 from public.crews where code = c);
  end loop;
  insert into public.crews (name, code, created_by)
  values (left(coalesce(nullif(trim(p_name), ''), 'Meine Crew'), 40), c, auth.uid())
  returning id into cid;
  update public.profiles set crew_id = cid where id = auth.uid();
  return c;
end $$;

create or replace function public.join_crew(p_code text) returns text
language plpgsql security definer set search_path = public as $$
declare cid uuid; cname text;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  select id, name into cid, cname from public.crews where code = upper(trim(p_code));
  if cid is null then raise exception 'Code ungültig – bitte prüfen'; end if;
  update public.profiles set crew_id = cid where id = auth.uid();
  return cname;
end $$;

create or replace function public.leave_crew() returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.profiles set crew_id = null where id = auth.uid();
end $$;

-- ---------- Zugriffsregeln (Row Level Security) ----------
alter table public.crews        enable row level security;
alter table public.profiles     enable row level security;
alter table public.plans        enable row level security;
alter table public.workouts     enable row level security;
alter table public.kudos        enable row level security;
alter table public.body_weights enable row level security;

-- Crews: nur die eigene Crew ist sichtbar
drop policy if exists crews_read on public.crews;
create policy crews_read on public.crews for select to authenticated using (id = public.my_crew());

-- Profile: du und deine Crew; ändern darfst du nur Name und Farbe deines eigenen Profils
drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated using (public.same_crew(id));
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from anon, authenticated;
grant update (name, color) on public.profiles to authenticated;

-- Pläne & Trainings: deine Crew liest mit, schreiben nur du selbst
drop policy if exists plans_read on public.plans;
create policy plans_read on public.plans for select to authenticated using (public.same_crew(owner));
drop policy if exists plans_insert on public.plans;
create policy plans_insert on public.plans for insert to authenticated with check (owner = auth.uid());
drop policy if exists plans_update on public.plans;
create policy plans_update on public.plans for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists plans_delete on public.plans;
create policy plans_delete on public.plans for delete to authenticated using (owner = auth.uid());

drop policy if exists workouts_read on public.workouts;
create policy workouts_read on public.workouts for select to authenticated using (public.same_crew(owner));
drop policy if exists workouts_insert on public.workouts;
create policy workouts_insert on public.workouts for insert to authenticated with check (owner = auth.uid());
drop policy if exists workouts_update on public.workouts;
create policy workouts_update on public.workouts for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists workouts_delete on public.workouts;
create policy workouts_delete on public.workouts for delete to authenticated using (owner = auth.uid());

-- Respekt (Kudos): nur für Trainings anderer aus deiner Crew
drop policy if exists kudos_read on public.kudos;
create policy kudos_read on public.kudos for select to authenticated
  using (exists (select 1 from public.workouts w where w.id = workout_id and public.same_crew(w.owner)));
drop policy if exists kudos_insert on public.kudos;
create policy kudos_insert on public.kudos for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.workouts w where w.id = workout_id and w.owner <> auth.uid() and public.same_crew(w.owner)));
drop policy if exists kudos_delete on public.kudos;
create policy kudos_delete on public.kudos for delete to authenticated using (user_id = auth.uid());

-- Körpergewicht: privat, nur für dich
drop policy if exists bw_own on public.body_weights;
create policy bw_own on public.body_weights for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());

-- ---------- Rechte der Funktionen eingrenzen ----------
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.my_crew() from public, anon;
revoke execute on function public.same_crew(uuid) from public, anon;
revoke execute on function public.create_crew(text) from public, anon;
revoke execute on function public.join_crew(text) from public, anon;
revoke execute on function public.leave_crew() from public, anon;
grant execute on function public.my_crew() to authenticated;
grant execute on function public.same_crew(uuid) to authenticated;
grant execute on function public.create_crew(text) to authenticated;
grant execute on function public.join_crew(text) to authenticated;
grant execute on function public.leave_crew() to authenticated;

-- ---------- Live-Updates für den Crew-Feed ----------
do $$ begin
  alter publication supabase_realtime add table public.workouts, public.kudos, public.plans;
exception when others then null;
end $$;

-- =====================================================================
-- Update 1.3: Crew-Verwaltung für den Gründer (Mitglieder entfernen,
-- neuen Einladungscode erzeugen) und 8-stellige Codes für neue Crews
-- =====================================================================
create or replace function public.new_crew_code() returns text
language plpgsql volatile security definer set search_path = public as $$
declare a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  loop
    c := '';
    for i in 1..8 loop c := c || substr(a, 1 + floor(random() * length(a))::int, 1); end loop;
    exit when not exists (select 1 from public.crews where code = c);
  end loop;
  return c;
end $$;

create or replace function public.create_crew(p_name text) returns text
language plpgsql security definer set search_path = public as $$
declare c text; cid uuid;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  c := public.new_crew_code();
  insert into public.crews (name, code, created_by)
  values (left(coalesce(nullif(trim(p_name), ''), 'Meine Crew'), 40), c, auth.uid())
  returning id into cid;
  update public.profiles set crew_id = cid where id = auth.uid();
  return c;
end $$;

create or replace function public.kick_member(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  select c.id into cid from public.crews c join public.profiles p on p.crew_id = c.id
   where p.id = auth.uid() and c.created_by = auth.uid();
  if cid is null then raise exception 'Nur der Gründer der Crew kann Mitglieder entfernen'; end if;
  if p_user = auth.uid() then raise exception 'Du kannst dich nicht selbst entfernen'; end if;
  update public.profiles set crew_id = null where id = p_user and crew_id = cid;
  if not found then raise exception 'Mitglied nicht gefunden'; end if;
end $$;

create or replace function public.regenerate_crew_code() returns text
language plpgsql security definer set search_path = public as $$
declare cid uuid; c text;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  select c2.id into cid from public.crews c2 join public.profiles p on p.crew_id = c2.id
   where p.id = auth.uid() and c2.created_by = auth.uid();
  if cid is null then raise exception 'Nur der Gründer der Crew kann den Code ändern'; end if;
  c := public.new_crew_code();
  update public.crews set code = c where id = cid;
  return c;
end $$;

revoke execute on function public.new_crew_code() from public, anon, authenticated;
revoke execute on function public.kick_member(uuid) from public, anon;
revoke execute on function public.regenerate_crew_code() from public, anon;
revoke execute on function public.create_crew(text) from public, anon;
grant execute on function public.kick_member(uuid) to authenticated;
grant execute on function public.regenerate_crew_code() to authenticated;
grant execute on function public.create_crew(text) to authenticated;

-- =====================================================================
-- Update 2.0: Trainingspartner-Live-Modus und Notizen pro Übung
-- =====================================================================
create table if not exists public.live_sessions (
  owner       uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);
alter table public.live_sessions enable row level security;
drop policy if exists live_read on public.live_sessions;
create policy live_read on public.live_sessions for select to authenticated using (public.same_crew(owner));
drop policy if exists live_insert on public.live_sessions;
create policy live_insert on public.live_sessions for insert to authenticated with check (owner = auth.uid());
drop policy if exists live_update on public.live_sessions;
create policy live_update on public.live_sessions for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists live_delete on public.live_sessions;
create policy live_delete on public.live_sessions for delete to authenticated using (owner = auth.uid());

create table if not exists public.exercise_notes (
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 80),
  note        text not null check (char_length(note) <= 500),
  updated_at  timestamptz not null default now(),
  primary key (owner, name)
);
alter table public.exercise_notes enable row level security;
drop policy if exists notes_own on public.exercise_notes;
create policy notes_own on public.exercise_notes for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());

do $$ begin
  alter publication supabase_realtime add table public.live_sessions;
exception when others then null;
end $$;

-- ============================================================
-- Update 2.1: Pausen-Nachricht (Web Push) und Crew umbenennen
-- Die Edge Function "push" wird separat bereitgestellt.
-- ============================================================
create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.push_config (
  id int primary key default 1 check (id = 1),
  public_key text, private_key text, cron_secret text,
  created_at timestamptz not null default now()
);
-- push_config hat keine Policies: nur die Edge Function (service role) liest sie.
alter table public.push_config enable row level security;

create table if not exists public.push_subscriptions (
  endpoint text primary key,
  owner uuid not null references auth.users(id) on delete cascade,
  sub jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
drop policy if exists push_subs_own on public.push_subscriptions;
create policy push_subs_own on public.push_subscriptions for all to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());

create table if not exists public.rest_timers (
  owner uuid primary key references auth.users(id) on delete cascade,
  fire_at timestamptz not null,
  title text, body text
);
alter table public.rest_timers enable row level security;
drop policy if exists rest_timers_own on public.rest_timers;
create policy rest_timers_own on public.rest_timers for all to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());

-- Cron-Job (alle 5 s, ruft die Edge Function nur, wenn ein Timer fällig ist):
-- select cron.schedule('gyvora-rest-push', '5 seconds', $$ ... $$);

create or replace function public.rename_crew(p_name text) returns text
language plpgsql security definer set search_path = public as $$
declare cid uuid; n text := btrim(coalesce(p_name, ''));
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if char_length(n) < 2 or char_length(n) > 40 then raise exception 'Der Name muss 2 bis 40 Zeichen haben'; end if;
  select c.id into cid from public.crews c join public.profiles p on p.crew_id = c.id
   where p.id = auth.uid() and c.created_by = auth.uid();
  if cid is null then raise exception 'Nur der Gründer der Crew kann den Namen ändern'; end if;
  update public.crews set name = n where id = cid;
  return n;
end $$;
revoke execute on function public.rename_crew(text) from public, anon;
grant execute on function public.rename_crew(text) to authenticated;

-- ============================================================
-- Update 2.2: Pläne teilen (Link/Code)
-- ============================================================
create table if not exists public.plan_shares (
  code text primary key,
  owner uuid not null references auth.users(id) on delete cascade,
  plan jsonb not null check (pg_column_size(plan) < 32768),
  created_at timestamptz not null default now()
);
alter table public.plan_shares enable row level security;
-- keine Policies: Zugriff nur über die beiden Funktionen

create or replace function public.share_plan(p_plan jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare c text; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if jsonb_typeof(p_plan) <> 'object' or jsonb_typeof(p_plan->'days') <> 'array' then raise exception 'Ungültiger Plan'; end if;
  if pg_column_size(p_plan) >= 32768 then raise exception 'Der Plan ist zu groß'; end if;
  select code into c from public.plan_shares where owner = auth.uid() and plan = p_plan limit 1;
  if c is not null then return c; end if;
  loop
    c := '';
    for i in 1..8 loop c := c || substr(a, 1 + floor(random() * length(a))::int, 1); end loop;
    begin
      insert into public.plan_shares (code, owner, plan) values (c, auth.uid(), p_plan);
      return c;
    exception when unique_violation then
    end;
  end loop;
end $$;

create or replace function public.get_shared_plan(p_code text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare p jsonb;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  select plan into p from public.plan_shares where code = upper(btrim(coalesce(p_code, '')));
  if p is null then raise exception 'Plan-Code ungültig'; end if;
  return p;
end $$;

revoke execute on function public.share_plan(jsonb) from public, anon;
revoke execute on function public.get_shared_plan(text) from public, anon;
grant execute on function public.share_plan(jsonb) to authenticated;
grant execute on function public.get_shared_plan(text) to authenticated;

-- ============================================================
-- Update 2.2: Mitglieder-Profil – Körpergewicht freiwillig für die Crew
-- ============================================================
alter table public.profiles add column if not exists share_bw boolean not null default false;
grant select (share_bw) on public.profiles to authenticated;
grant update (share_bw) on public.profiles to authenticated;
drop policy if exists bw_crew_read on public.body_weights;
create policy bw_crew_read on public.body_weights for select to authenticated
  using (public.same_crew(owner) and exists (select 1 from public.profiles p where p.id = body_weights.owner and p.share_bw));

-- ============================================================
-- Wartung: Protokoll des 5-Sekunden-Timers stündlich aufräumen
-- (sonst wächst cron.job_run_details um ca. 29 MB pro Tag)
-- ============================================================
-- select cron.schedule('gyvora-cron-cleanup', '17 * * * *',
--   $$delete from cron.job_run_details where end_time < now() - interval '1 hour'$$);

-- ============================================================
-- Update 2.3.1: Körpergewicht standardmäßig für die Crew sichtbar (abschaltbar)
-- ============================================================
alter table public.profiles alter column share_bw set default true;

-- ============================================================
-- Update 2.4: Eigene Crew-Übungen und Zuordnungen (Tippfehler zusammenführen)
-- ============================================================
create table if not exists public.crew_exercises (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crews(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 60),
  muscles text[] not null default '{}',
  equip text not null default 'so',
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create unique index if not exists crew_exercises_name_uq on public.crew_exercises (crew_id, lower(btrim(name)));
alter table public.crew_exercises enable row level security;
drop policy if exists cex_read on public.crew_exercises;
create policy cex_read on public.crew_exercises for select to authenticated using (crew_id = public.my_crew());
drop policy if exists cex_insert on public.crew_exercises;
create policy cex_insert on public.crew_exercises for insert to authenticated with check (crew_id = public.my_crew() and created_by = auth.uid());
drop policy if exists cex_delete on public.crew_exercises;
create policy cex_delete on public.crew_exercises for delete to authenticated
  using (crew_id = public.my_crew() and (created_by = auth.uid() or exists (select 1 from public.crews c where c.id = crew_id and c.created_by = auth.uid())));

create table if not exists public.exercise_aliases (
  crew_id uuid not null references public.crews(id) on delete cascade,
  alias text not null check (char_length(btrim(alias)) between 1 and 60),
  target text not null check (char_length(btrim(target)) between 2 and 60),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (crew_id, alias)
);
alter table public.exercise_aliases enable row level security;
drop policy if exists alias_read on public.exercise_aliases;
create policy alias_read on public.exercise_aliases for select to authenticated using (crew_id = public.my_crew());
drop policy if exists alias_write on public.exercise_aliases;
create policy alias_write on public.exercise_aliases for all to authenticated
  using (crew_id = public.my_crew() and exists (select 1 from public.crews c where c.id = crew_id and c.created_by = auth.uid()))
  with check (crew_id = public.my_crew() and created_by = auth.uid() and exists (select 1 from public.crews c where c.id = crew_id and c.created_by = auth.uid()));
grant select, insert, delete on public.crew_exercises to authenticated;
grant select, insert, update, delete on public.exercise_aliases to authenticated;

-- 2.4: Figur im Muskel-Männchen (m = männlich, w = weiblich)
alter table public.profiles add column if not exists figure text not null default 'm' check (figure in ('m', 'w'));
grant select (figure) on public.profiles to authenticated;
grant update (figure) on public.profiles to authenticated;

-- ============================================================
-- Update 2.5: Ablauf pro Plan (feste Reihenfolge, feste Wochentage)
-- Wochentage stehen pro Tag in days[].wd (0 = Montag … 6 = Sonntag)
-- ============================================================
alter table public.plans add column if not exists opts jsonb not null default '{}'::jsonb;

-- ============================================================
-- Update 2.6: Ernährung – Tagebuch (privat), Ziele, Crew-Lebensmittel
-- ============================================================
create table if not exists public.food_entries (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  meal smallint not null default 0 check (meal between 0 and 3),
  name text not null check (char_length(name) between 1 and 120),
  brand text check (brand is null or char_length(brand) <= 80),
  ref text check (ref is null or char_length(ref) <= 160),
  amount numeric not null default 0 check (amount >= 0 and amount <= 100000),
  unit text not null default 'g' check (char_length(unit) between 1 and 30),
  grams numeric not null default 0 check (grams >= 0 and grams <= 100000),
  kcal numeric not null default 0 check (kcal >= 0 and kcal <= 100000),
  p numeric not null default 0 check (p >= 0 and p <= 10000),
  c numeric not null default 0 check (c >= 0 and c <= 10000),
  f numeric not null default 0 check (f >= 0 and f <= 10000),
  base jsonb,
  created_at timestamptz not null default now()
);
create index if not exists food_entries_owner_day on public.food_entries (owner, day);
alter table public.food_entries enable row level security;
drop policy if exists food_own on public.food_entries;
create policy food_own on public.food_entries for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
revoke all on public.food_entries from anon;
grant select, insert, update, delete on public.food_entries to authenticated;

create table if not exists public.nutrition_settings (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  goals jsonb,
  favs jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.nutrition_settings enable row level security;
drop policy if exists nset_own on public.nutrition_settings;
create policy nset_own on public.nutrition_settings for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
revoke all on public.nutrition_settings from anon;
grant select, insert, update, delete on public.nutrition_settings to authenticated;

create table if not exists public.crew_foods (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crews(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 80),
  brand text check (brand is null or char_length(brand) <= 60),
  barcode text check (barcode is null or barcode ~ '^[0-9]{6,14}$'),
  cat text not null default 'eigen' check (char_length(cat) <= 20),
  unit text not null default 'g' check (unit in ('g', 'ml')),
  kcal numeric not null default 0 check (kcal >= 0 and kcal <= 1000),
  p numeric not null default 0 check (p >= 0 and p <= 100),
  c numeric not null default 0 check (c >= 0 and c <= 100),
  f numeric not null default 0 check (f >= 0 and f <= 100),
  por jsonb not null default '[]'::jsonb,
  source text not null default 'own' check (source in ('own', 'off')),
  img text check (img is null or img ~ '^https://images\.openfoodfacts\.(org|net)/'),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create unique index if not exists crew_foods_barcode_uq on public.crew_foods (crew_id, barcode) where barcode is not null;
alter table public.crew_foods enable row level security;
drop policy if exists cfood_read on public.crew_foods;
create policy cfood_read on public.crew_foods for select to authenticated using (crew_id = public.my_crew());
drop policy if exists cfood_insert on public.crew_foods;
create policy cfood_insert on public.crew_foods for insert to authenticated with check (crew_id = public.my_crew() and created_by = auth.uid());
drop policy if exists cfood_update on public.crew_foods;
create policy cfood_update on public.crew_foods for update to authenticated
  using (crew_id = public.my_crew() and created_by = auth.uid()) with check (crew_id = public.my_crew() and created_by = auth.uid());
drop policy if exists cfood_delete on public.crew_foods;
create policy cfood_delete on public.crew_foods for delete to authenticated
  using (crew_id = public.my_crew() and (created_by = auth.uid() or exists (select 1 from public.crews c where c.id = crew_id and c.created_by = auth.uid())));
revoke all on public.crew_foods from anon;
grant select, insert, update, delete on public.crew_foods to authenticated;

-- ============================================================
-- Update 2.7: Schritte & aktive Kalorien (Apple Health über Kurzbefehl)
-- ============================================================
alter table public.profiles add column if not exists share_steps boolean not null default true;
grant select (share_steps) on public.profiles to authenticated;
grant update (share_steps) on public.profiles to authenticated;

create table if not exists public.steps_daily (
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  steps integer not null default 0 check (steps between 0 and 200000),
  kcal integer check (kcal is null or kcal between 0 and 20000),
  updated_at timestamptz not null default now(),
  primary key (owner, day)
);
alter table public.steps_daily enable row level security;
drop policy if exists steps_read on public.steps_daily;
create policy steps_read on public.steps_daily for select to authenticated
  using (owner = auth.uid() or (public.same_crew(owner) and exists (select 1 from public.profiles p where p.id = owner and p.share_steps)));
drop policy if exists steps_insert on public.steps_daily;
create policy steps_insert on public.steps_daily for insert to authenticated with check (owner = auth.uid());
drop policy if exists steps_update on public.steps_daily;
create policy steps_update on public.steps_daily for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists steps_delete on public.steps_daily;
create policy steps_delete on public.steps_daily for delete to authenticated using (owner = auth.uid());
revoke all on public.steps_daily from anon;
grant select, insert, update, delete on public.steps_daily to authenticated;

-- Persönlicher Schlüssel für den Kurzbefehl (nur der Besitzer sieht ihn; die Edge Function „steps“ liest ihn mit dem Service-Key)
create table if not exists public.step_keys (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  key text not null unique check (key ~ '^[A-Za-z0-9]{16,64}$'),
  created_at timestamptz not null default now()
);
alter table public.step_keys enable row level security;
drop policy if exists skey_own on public.step_keys;
create policy skey_own on public.step_keys for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
revoke all on public.step_keys from anon;
grant select, insert, update, delete on public.step_keys to authenticated;

-- ===== 2.9: Cardio =====
alter table public.profiles add column if not exists share_cardio boolean not null default true;
grant select (share_cardio) on public.profiles to authenticated;
grant update (share_cardio) on public.profiles to authenticated;

create table if not exists public.cardio_sessions (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  started_at timestamptz,
  type text not null check (char_length(type) between 1 and 30),
  min numeric not null check (min > 0 and min <= 1440),
  km numeric check (km is null or (km >= 0 and km <= 1000)),
  lvl text check (lvl is null or char_length(lvl) <= 20),
  hm integer check (hm is null or hm between 0 and 20000),
  kcal integer check (kcal is null or kcal between 0 and 20000),
  kman boolean not null default false,
  hr integer check (hr is null or hr between 30 and 250),
  rpe text check (rpe is null or rpe in ('l','m','h')),
  note text check (note is null or char_length(note) <= 120),
  src text check (src is null or char_length(src) <= 20),
  plan_ref text check (plan_ref is null or char_length(plan_ref) <= 60),
  iv jsonb,
  created_at timestamptz not null default now()
);
create index if not exists cardio_owner_day on public.cardio_sessions (owner, day desc);
alter table public.cardio_sessions enable row level security;
drop policy if exists cardio_read on public.cardio_sessions;
create policy cardio_read on public.cardio_sessions for select to authenticated
  using (owner = auth.uid() or (public.same_crew(owner) and exists (select 1 from public.profiles p where p.id = owner and p.share_cardio)));
drop policy if exists cardio_insert on public.cardio_sessions;
create policy cardio_insert on public.cardio_sessions for insert to authenticated with check (owner = auth.uid());
drop policy if exists cardio_update on public.cardio_sessions;
create policy cardio_update on public.cardio_sessions for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists cardio_delete on public.cardio_sessions;
create policy cardio_delete on public.cardio_sessions for delete to authenticated using (owner = auth.uid());
revoke all on public.cardio_sessions from anon;
grant select, insert, update, delete on public.cardio_sessions to authenticated;

create table if not exists public.cardio_settings (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  goal integer not null default 150 check (goal between 10 and 3000),
  food boolean not null default false,
  programs jsonb not null default '[]'::jsonb,
  plan jsonb,
  updated_at timestamptz not null default now()
);
alter table public.cardio_settings enable row level security;
drop policy if exists cset_own on public.cardio_settings;
create policy cset_own on public.cardio_settings for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
revoke all on public.cardio_settings from anon;
grant select, insert, update, delete on public.cardio_settings to authenticated;

-- ===== 2.10: Sätze überspringen, Ernährungs-Wertung in der Crew =====
alter table public.workouts add column if not exists skipped integer not null default 0 check (skipped between 0 and 1000);

alter table public.profiles add column if not exists share_food boolean not null default false;
grant select (share_food) on public.profiles to authenticated;
grant update (share_food) on public.profiles to authenticated;

-- Liefert nur Ja/Nein pro Tag (eingetragen, im Kalorienziel, Proteinziel erreicht) – keine Lebensmittel, keine Zahlen.
-- Nur wer selbst mitmacht, bekommt überhaupt Daten; und nur von Crew-Mitgliedern, die zugestimmt haben.
create or replace function public.crew_food_days(p_from date)
returns table(owner uuid, day date, tracked boolean, kcal_ok boolean, p_ok boolean)
language sql stable security definer set search_path = public as $$
  with me as (
    select coalesce((select pr.share_food from public.profiles pr where pr.id = auth.uid()), false) as ok
  ),
  mem as (
    select pr.id from public.profiles pr, me
    where me.ok and pr.share_food and public.same_crew(pr.id)
  ),
  g as (
    select m.id,
      coalesce(
        case when jsonb_typeof(ns.goals->'kcal') = 'number' and (ns.goals->>'kcal')::numeric > 0 then (ns.goals->>'kcal')::numeric end,
        2500) as gk,
      coalesce(
        case when jsonb_typeof(ns.goals->'p') = 'number' and (ns.goals->>'p')::numeric > 0 then (ns.goals->>'p')::numeric end,
        (select round(b.kg * 2 / 5) * 5 from public.body_weights b where b.owner = m.id order by b.day desc limit 1),
        150) as gp
    from mem m left join public.nutrition_settings ns on ns.owner = m.id
  ),
  d as (
    select f.owner, f.day, sum(f.kcal) as k, sum(f.p) as pr
    from public.food_entries f join mem on mem.id = f.owner
    where f.day >= greatest(p_from, current_date - 400) and f.day <= current_date + 1
    group by f.owner, f.day
  )
  select d.owner, d.day, true, abs(d.k - g.gk) <= g.gk * 0.1, d.pr >= g.gp * 0.9
  from d join g on g.id = d.owner
$$;
revoke execute on function public.crew_food_days(date) from public, anon;
grant execute on function public.crew_food_days(date) to authenticated;

-- ===== 2.10.1: Ernährungs-Wertung zeigt Kalorien pro Tag (nur Tagessumme) =====
drop function if exists public.crew_food_days(date);
create function public.crew_food_days(p_from date)
returns table(owner uuid, day date, kcal integer)
language sql stable security definer set search_path = public as $$
  with me as (
    select coalesce((select pr.share_food from public.profiles pr where pr.id = auth.uid()), false) as ok
  ),
  mem as (
    select pr.id from public.profiles pr, me
    where me.ok and pr.share_food and public.same_crew(pr.id)
  )
  select f.owner, f.day, round(sum(f.kcal))::integer
  from public.food_entries f join mem on mem.id = f.owner
  where f.day >= greatest(p_from, current_date - 400) and f.day <= current_date + 1
  group by f.owner, f.day
$$;
revoke execute on function public.crew_food_days(date) from public, anon;
grant execute on function public.crew_food_days(date) to authenticated;
-- Geteilte Daten haben sich geändert: alle müssen neu zustimmen.
update public.profiles set share_food = false where share_food;

-- ===== 2.11: Bereiche & Privatsphäre – pro Bereich teilen, und nur wer teilt, sieht die anderen =====
alter table public.profiles add column if not exists share_train boolean not null default true;
grant select (share_train), update (share_train) on public.profiles to authenticated;

-- Eigene Daten immer; fremde nur, wenn beide in derselben Crew sind UND beide den Bereich teilen.
create or replace function public.crew_can_see(u uuid, area text)
returns boolean language sql stable security definer set search_path = public as $$
  select u = auth.uid() or (
    public.same_crew(u)
    and exists (select 1 from public.profiles p where p.id = u and case area
      when 'train' then p.share_train when 'steps' then p.share_steps when 'cardio' then p.share_cardio when 'bw' then p.share_bw else false end)
    and exists (select 1 from public.profiles m where m.id = auth.uid() and case area
      when 'train' then m.share_train when 'steps' then m.share_steps when 'cardio' then m.share_cardio when 'bw' then m.share_bw else false end))
$$;
revoke execute on function public.crew_can_see(uuid, text) from public, anon;
grant execute on function public.crew_can_see(uuid, text) to authenticated;

drop policy if exists workouts_read on public.workouts;
create policy workouts_read on public.workouts for select to authenticated using (public.crew_can_see(owner, 'train'));
drop policy if exists live_read on public.live_sessions;
create policy live_read on public.live_sessions for select to authenticated using (public.crew_can_see(owner, 'train'));
drop policy if exists plans_read on public.plans;
create policy plans_read on public.plans for select to authenticated using (public.crew_can_see(owner, 'train'));
drop policy if exists steps_read on public.steps_daily;
create policy steps_read on public.steps_daily for select to authenticated using (public.crew_can_see(owner, 'steps'));
drop policy if exists cardio_read on public.cardio_sessions;
create policy cardio_read on public.cardio_sessions for select to authenticated using (public.crew_can_see(owner, 'cardio'));
drop policy if exists bw_crew_read on public.body_weights;
create policy bw_crew_read on public.body_weights for select to authenticated using (public.crew_can_see(owner, 'bw'));

-- ===== 2.11.2: Vorgabe für die Leiste (wird von der App pro Gerät einmal übernommen) =====
-- Beispiel: update public.profiles set ui = '{"rev":1,"hide":["home","plaene","fortschritt"]}' where name = '…';
alter table public.profiles add column if not exists ui jsonb;
grant select (ui) on public.profiles to authenticated;
