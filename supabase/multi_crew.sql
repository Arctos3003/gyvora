-- ===== 2.18.0: Mehrere Crews (bis zu 3 pro Person) =====
-- Mitgliedschaften stehen jetzt in crew_members. profiles.crew_id bleibt als „aktive Crew“
-- (die Crew, die gerade im Crew-Tab angezeigt wird) – so laufen auch ältere App-Versionen weiter.
-- Sichtbarkeit: Man sieht jemanden, wenn man mindestens eine Crew gemeinsam hat.

-- 1) Mitgliedschaften + Übernahme der bisherigen Crews
create table if not exists public.crew_members (
  crew_id uuid not null references public.crews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (crew_id, user_id)
);
create index if not exists crew_members_user_idx on public.crew_members(user_id);
insert into public.crew_members (crew_id, user_id, joined_at)
  select p.crew_id, p.id, p.created_at from public.profiles p where p.crew_id is not null
  on conflict do nothing;
alter table public.crew_members enable row level security;
drop policy if exists cm_read on public.crew_members;

-- 2) Hilfsfunktionen
create or replace function public.in_crew(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select c is not null and exists (select 1 from public.crew_members m where m.crew_id = c and m.user_id = auth.uid())
$$;

create or replace function public.same_crew(u uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select u = auth.uid() or exists (
    select 1 from public.crew_members a join public.crew_members b on b.crew_id = a.crew_id
    where a.user_id = auth.uid() and b.user_id = u)
$$;

create policy cm_read on public.crew_members for select using (public.in_crew(crew_id));

-- 3) Lesen/Schreiben von Crew-Daten: alle eigenen Crews statt nur der aktiven
drop policy if exists crews_read on public.crews;
create policy crews_read on public.crews for select using (public.in_crew(id));

drop policy if exists cex_read on public.crew_exercises;
drop policy if exists cex_insert on public.crew_exercises;
drop policy if exists cex_delete on public.crew_exercises;
create policy cex_read on public.crew_exercises for select using (public.in_crew(crew_id));
create policy cex_insert on public.crew_exercises for insert with check (public.in_crew(crew_id) and created_by = auth.uid());
create policy cex_delete on public.crew_exercises for delete using (public.in_crew(crew_id) and (created_by = auth.uid() or exists (select 1 from public.crews c where c.id = crew_exercises.crew_id and c.created_by = auth.uid())));

drop policy if exists cfood_read on public.crew_foods;
drop policy if exists cfood_insert on public.crew_foods;
drop policy if exists cfood_delete on public.crew_foods;
drop policy if exists cfood_update on public.crew_foods;
create policy cfood_read on public.crew_foods for select using (public.in_crew(crew_id));
create policy cfood_insert on public.crew_foods for insert with check (public.in_crew(crew_id) and created_by = auth.uid());
create policy cfood_delete on public.crew_foods for delete using (public.in_crew(crew_id) and (created_by = auth.uid() or exists (select 1 from public.crews c where c.id = crew_foods.crew_id and c.created_by = auth.uid())));
create policy cfood_update on public.crew_foods for update using (public.in_crew(crew_id) and created_by = auth.uid()) with check (public.in_crew(crew_id) and created_by = auth.uid());

drop policy if exists alias_read on public.exercise_aliases;
drop policy if exists alias_write on public.exercise_aliases;
create policy alias_read on public.exercise_aliases for select using (public.in_crew(crew_id));
create policy alias_write on public.exercise_aliases for all
  using (public.in_crew(crew_id) and exists (select 1 from public.crews c where c.id = exercise_aliases.crew_id and c.created_by = auth.uid()))
  with check (public.in_crew(crew_id) and created_by = auth.uid() and exists (select 1 from public.crews c where c.id = exercise_aliases.crew_id and c.created_by = auth.uid()));

-- 4) Beitreten, Gründen, Wechseln, Verlassen, Entfernen
create or replace function public.create_crew(p_name text) returns text
language plpgsql security definer set search_path = public as $$
declare c text; cid uuid;
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if (select count(*) from public.crew_members where user_id = auth.uid()) >= 3 then raise exception 'Du bist schon in 3 Crews – verlass zuerst eine.'; end if;
  c := public.new_crew_code();
  insert into public.crews (name, code, created_by)
  values (left(coalesce(nullif(trim(p_name), ''), 'Meine Crew'), 40), c, auth.uid())
  returning id into cid;
  insert into public.crew_members (crew_id, user_id) values (cid, auth.uid());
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
  if not exists (select 1 from public.crew_members where crew_id = cid and user_id = auth.uid()) then
    if (select count(*) from public.crew_members where user_id = auth.uid()) >= 3 then raise exception 'Du bist schon in 3 Crews – verlass zuerst eine.'; end if;
    insert into public.crew_members (crew_id, user_id) values (cid, auth.uid());
  end if;
  update public.profiles set crew_id = cid where id = auth.uid();
  return cname;
end $$;

create or replace function public.set_active_crew(p_crew uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if not public.in_crew(p_crew) then raise exception 'Du bist nicht in dieser Crew'; end if;
  update public.profiles set crew_id = p_crew where id = auth.uid();
end $$;

-- intern: nach einem Austritt Gründer-Rolle weitergeben und aktive Crew umstellen
create or replace function public.crew_after_leave(p_crew uuid, p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare heir uuid;
begin
  if exists (select 1 from public.crews where id = p_crew and created_by = p_user) then
    select user_id into heir from public.crew_members where crew_id = p_crew order by joined_at, user_id limit 1;
    if heir is not null then update public.crews set created_by = heir where id = p_crew; end if;
  end if;
  update public.profiles
     set crew_id = (select m.crew_id from public.crew_members m where m.user_id = p_user order by m.joined_at desc limit 1)
   where id = p_user and crew_id = p_crew;
end $$;
revoke execute on function public.crew_after_leave(uuid, uuid) from public, anon, authenticated;

drop function if exists public.leave_crew();
create or replace function public.leave_crew(p_crew uuid default null) returns void
language plpgsql security definer set search_path = public as $$
declare cid uuid := coalesce(p_crew, public.my_crew());
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if cid is null then return; end if;
  delete from public.crew_members where crew_id = cid and user_id = auth.uid();
  perform public.crew_after_leave(cid, auth.uid());
end $$;

drop function if exists public.kick_member(uuid);
create or replace function public.kick_member(p_user uuid, p_crew uuid default null) returns void
language plpgsql security definer set search_path = public as $$
declare cid uuid := coalesce(p_crew, public.my_crew());
begin
  if auth.uid() is null then raise exception 'Nicht angemeldet'; end if;
  if cid is null or not public.in_crew(cid) or not exists (select 1 from public.crews c where c.id = cid and c.created_by = auth.uid()) then
    raise exception 'Nur der Gründer der Crew kann Mitglieder entfernen'; end if;
  if p_user = auth.uid() then raise exception 'Du kannst dich nicht selbst entfernen'; end if;
  delete from public.crew_members where crew_id = cid and user_id = p_user;
  if not found then raise exception 'Mitglied nicht gefunden'; end if;
  perform public.crew_after_leave(cid, p_user);
end $$;
