create table if not exists public.players(
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_key text not null unique,
  token_hash text not null,
  user_id uuid,
  created_at timestamptz not null default now());
create table if not exists public.rounds(
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.players(id) on delete cascade,
  name text not null,
  course text not null,
  label text not null,
  tee text not null default 'g',
  diff text not null default 'std',
  rules int not null default 2,
  scores jsonb not null,
  total int not null,
  to_par int not null,
  created_at timestamptz not null default now());
create index if not exists rounds_board on public.rounds(course,label,to_par,created_at);
alter table public.players enable row level security;
alter table public.rounds enable row level security;
drop policy if exists rounds_read on public.rounds;
create policy rounds_read on public.rounds for select using (true);
revoke all on public.players from anon, authenticated;
revoke all on public.rounds from anon, authenticated;
grant select on public.rounds to anon, authenticated;

create or replace function public.register_player(p_name text, p_token text) returns uuid
language plpgsql security definer set search_path = public as $$
declare nm text := btrim(regexp_replace(coalesce(p_name,''), '\s+', ' ', 'g'));
  k text := lower(nm); h text; r public.players;
begin
  if length(nm) < 1 or length(nm) > 20 or nm !~ '^[A-Za-z0-9 .''_-]+$' then raise exception 'bad_name'; end if;
  if p_token is null or length(p_token) < 24 or length(p_token) > 128 then raise exception 'bad_token'; end if;
  h := encode(sha256(convert_to(p_token,'utf8')),'hex');
  select * into r from public.players where name_key = k;
  if found then
    if r.token_hash = h then return r.id; end if;
    raise exception 'name_taken';
  end if;
  if (select count(*) from public.players where created_at > now() - interval '1 hour') > 200 then raise exception 'busy'; end if;
  insert into public.players(name,name_key,token_hash) values (nm,k,h) returning * into r;
  return r.id;
end $$;

create or replace function public.post_round(p_player uuid, p_token text, p_course text, p_label text, p_tee text, p_diff text, p_rules int, p_scores jsonb, p_to_par int) returns uuid
language plpgsql security definer set search_path = public as $$
declare r public.players; n int; tot int; rid uuid;
begin
  select * into r from public.players where id = p_player;
  if not found or r.token_hash <> encode(sha256(convert_to(coalesce(p_token,''),'utf8')),'hex') then raise exception 'not_allowed'; end if;
  if p_course not in ('fox-creek','whispering-willows','idyl-wyld','the-dream','the-nightmare','tullymore','st-ives','arcadia-south','arcadia-bluffs') then raise exception 'bad_course'; end if;
  if p_label not in ('18','F9','B9') and p_label !~ '^[0-9]{1,2}-[0-9]{1,2}$' then raise exception 'bad_label'; end if;
  if p_tee not in ('g','w','r') or p_diff not in ('easy','std','tour') then raise exception 'bad_setup'; end if;
  if jsonb_typeof(p_scores) <> 'array' then raise exception 'bad_scores'; end if;
  n := jsonb_array_length(p_scores);
  if n < 1 or n > 18 then raise exception 'bad_scores'; end if;
  if exists (select 1 from jsonb_array_elements(p_scores) e where jsonb_typeof(e) <> 'number' or (e::text)::numeric <> floor((e::text)::numeric) or (e::text)::numeric < 1 or (e::text)::numeric > 20) then raise exception 'bad_scores'; end if;
  select sum((e::text)::int) into tot from jsonb_array_elements(p_scores) e;
  if p_to_par < -n*2 or p_to_par > n*17 then raise exception 'bad_scores'; end if;
  if (select count(*) from public.rounds where player_id = r.id and created_at > now() - interval '1 day') >= 40 then raise exception 'too_many'; end if;
  insert into public.rounds(player_id,name,course,label,tee,diff,rules,scores,total,to_par)
    values (r.id,r.name,p_course,p_label,p_tee,p_diff,coalesce(p_rules,2),p_scores,tot,p_to_par) returning id into rid;
  return rid;
end $$;
revoke all on function public.register_player(text,text) from public;
revoke all on function public.post_round(uuid,text,text,text,text,text,int,jsonb,int) from public;
grant execute on function public.register_player(text,text) to anon, authenticated;
grant execute on function public.post_round(uuid,text,text,text,text,text,int,jsonb,int) to anon, authenticated;
notify pgrst, 'reload schema';

create table if not exists public.live(
  player_id uuid primary key references public.players(id) on delete cascade,
  name text not null, course text not null, label text not null,
  tee text not null default 'g', diff text not null default 'std',
  thru int not null, holes int not null, total int not null, to_par int not null,
  updated_at timestamptz not null default now());
create index if not exists live_course on public.live(course,updated_at);
alter table public.live enable row level security;
drop policy if exists live_read on public.live;
create policy live_read on public.live for select using (true);
revoke all on public.live from anon, authenticated;
grant select on public.live to anon, authenticated;

create or replace function public.post_live(p_player uuid, p_token text, p_course text, p_label text, p_tee text, p_diff text, p_thru int, p_holes int, p_total int, p_to_par int) returns void
language plpgsql security definer set search_path = public as $$
declare r public.players;
begin
  select * into r from public.players where id = p_player;
  if not found or r.token_hash <> encode(sha256(convert_to(coalesce(p_token,''),'utf8')),'hex') then raise exception 'not_allowed'; end if;
  if p_thru is null or p_thru < 1 then delete from public.live where player_id = r.id; return; end if;
  if p_course not in ('fox-creek','whispering-willows','idyl-wyld','the-dream','the-nightmare','tullymore','st-ives','arcadia-south','arcadia-bluffs') then raise exception 'bad_course'; end if;
  if p_label not in ('18','F9','B9') and p_label !~ '^[0-9]{1,2}-[0-9]{1,2}$' then raise exception 'bad_label'; end if;
  if p_tee not in ('g','w','r') or p_diff not in ('easy','std','tour') then raise exception 'bad_setup'; end if;
  if p_holes < 1 or p_holes > 18 or p_thru > p_holes or p_total < p_thru or p_total > p_thru*20 or p_to_par < -p_thru*2 or p_to_par > p_thru*17 then raise exception 'bad_scores'; end if;
  insert into public.live(player_id,name,course,label,tee,diff,thru,holes,total,to_par,updated_at)
    values (r.id,r.name,p_course,p_label,p_tee,p_diff,p_thru,p_holes,p_total,p_to_par,now())
  on conflict (player_id) do update set name=excluded.name,course=excluded.course,label=excluded.label,tee=excluded.tee,diff=excluded.diff,thru=excluded.thru,holes=excluded.holes,total=excluded.total,to_par=excluded.to_par,updated_at=now();
end $$;
revoke all on function public.post_live(uuid,text,text,text,text,text,int,int,int,int) from public;
grant execute on function public.post_live(uuid,text,text,text,text,text,int,int,int,int) to anon, authenticated;
create or replace function public.rounds_clear_live() returns trigger language plpgsql security definer set search_path = public as $$
begin delete from public.live where player_id = new.player_id; return new; end $$;
drop trigger if exists rounds_clear_live on public.rounds;
create trigger rounds_clear_live after insert on public.rounds for each row execute function public.rounds_clear_live();
revoke all on function public.rounds_clear_live() from public, anon, authenticated;
notify pgrst, 'reload schema';

create table if not exists public.tee_times(
  id text primary key, host uuid not null references public.players(id) on delete cascade,
  course text not null, tee text not null default 'g', diff text not null default 'std', label text not null default '18',
  at timestamptz not null, started_at timestamptz, created_at timestamptz not null default now());
create table if not exists public.tee_players(
  tee_id text not null references public.tee_times(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  name text not null, joined_at timestamptz not null default now(), primary key(tee_id,player_id));
create index if not exists tee_times_at on public.tee_times(at);
alter table public.tee_times enable row level security;
alter table public.tee_players enable row level security;
drop policy if exists tee_times_read on public.tee_times; create policy tee_times_read on public.tee_times for select using (true);
drop policy if exists tee_players_read on public.tee_players; create policy tee_players_read on public.tee_players for select using (true);
revoke all on public.tee_times from anon, authenticated; revoke all on public.tee_players from anon, authenticated;
grant select on public.tee_times to anon, authenticated; grant select on public.tee_players to anon, authenticated;

create or replace function public.player_check(p_player uuid, p_token text) returns public.players
language plpgsql security definer set search_path = public as $$
declare r public.players;
begin
  select * into r from public.players where id = p_player;
  if not found or r.token_hash <> encode(sha256(convert_to(coalesce(p_token,''),'utf8')),'hex') then raise exception 'not_allowed'; end if;
  return r;
end $$;
revoke all on function public.player_check(uuid,text) from public, anon, authenticated;

create or replace function public.create_tee_time(p_player uuid, p_token text, p_course text, p_tee text, p_diff text, p_label text, p_at timestamptz) returns text
language plpgsql security definer set search_path = public as $$
declare r public.players := public.player_check(p_player,p_token); code text;
begin
  if p_course not in ('fox-creek','whispering-willows','idyl-wyld','the-dream','the-nightmare','tullymore','st-ives','arcadia-south','arcadia-bluffs') then raise exception 'bad_course'; end if;
  if p_tee not in ('g','w','r') or p_diff not in ('easy','std','tour') or p_label not in ('18','F9','B9') then raise exception 'bad_setup'; end if;
  if p_at is null or p_at < now() - interval '1 hour' or p_at > now() + interval '90 days' then raise exception 'bad_time'; end if;
  if (select count(*) from public.tee_times where host = r.id and created_at > now() - interval '1 day') >= 10 then raise exception 'too_many'; end if;
  code := substr(replace(gen_random_uuid()::text,'-',''),1,8);
  insert into public.tee_times(id,host,course,tee,diff,label,at) values (code,r.id,p_course,p_tee,p_diff,p_label,p_at);
  insert into public.tee_players(tee_id,player_id,name) values (code,r.id,r.name);
  return code;
end $$;
create or replace function public.join_tee_time(p_player uuid, p_token text, p_tee text) returns void
language plpgsql security definer set search_path = public as $$
declare r public.players := public.player_check(p_player,p_token);
begin
  perform 1 from public.tee_times where id = p_tee for update;
  if not found then raise exception 'no_tee_time'; end if;
  if exists (select 1 from public.tee_players where tee_id = p_tee and player_id = r.id) then return; end if;
  if (select count(*) from public.tee_players where tee_id = p_tee) >= 4 then raise exception 'full'; end if;
  insert into public.tee_players(tee_id,player_id,name) values (p_tee,r.id,r.name);
end $$;
create or replace function public.leave_tee_time(p_player uuid, p_token text, p_tee text) returns void
language plpgsql security definer set search_path = public as $$
declare r public.players := public.player_check(p_player,p_token);
begin
  if exists (select 1 from public.tee_times where id = p_tee and host = r.id) then delete from public.tee_times where id = p_tee;
  else delete from public.tee_players where tee_id = p_tee and player_id = r.id; end if;
end $$;
create or replace function public.start_tee_time(p_player uuid, p_token text, p_tee text) returns void
language plpgsql security definer set search_path = public as $$
declare r public.players := public.player_check(p_player,p_token);
begin
  update public.tee_times set started_at = now() where id = p_tee and host = r.id;
  if not found then raise exception 'not_host'; end if;
end $$;
do $$ declare f text; begin
  foreach f in array array['create_tee_time(uuid,text,text,text,text,text,timestamptz)','join_tee_time(uuid,text,text)','leave_tee_time(uuid,text,text)','start_tee_time(uuid,text,text)'] loop
    execute 'revoke all on function public.'||f||' from public'; execute 'grant execute on function public.'||f||' to anon, authenticated';
  end loop; end $$;
notify pgrst, 'reload schema';

-- Progression, phase 1: XP and levels, awarded only by the server when a round is posted.
alter table public.players add column if not exists xp int not null default 0;
alter table public.players add column if not exists coins int not null default 0;
alter table public.rounds add column if not exists lvl int;
alter table public.rounds add column if not exists xp int;
create or replace function public.level_for(p_xp int) returns int language sql immutable as $$
  select coalesce(max(l),1) from generate_series(1,30) l where 250*(l-1)+45*(l-1)*l <= greatest(p_xp,0) $$;
create or replace function public.rounds_award_xp() returns trigger language plpgsql security definer set search_path = public as $$
declare n int := jsonb_array_length(new.scores); gain int; cur int;
begin
  gain := 10*n + case when n >= 18 then 60 when n >= 9 then 25 else 0 end + 5*greatest(0, least(n*2, n - new.to_par));
  if not exists (select 1 from public.rounds where player_id = new.player_id and course = new.course) then gain := gain + 100; end if;
  if not exists (select 1 from public.rounds where player_id = new.player_id and created_at > now() - interval '18 hours') then gain := gain + 40; end if;
  gain := round(gain * case new.diff when 'tour' then 1.6 when 'std' then 1.25 else 1.0 end);
  if n < 3 then gain := least(gain, 60); end if;
  update public.players set xp = xp + gain, coins = coins + gain/10 where id = new.player_id returning xp into cur;
  new.xp := gain; new.lvl := public.level_for(cur);
  return new;
end $$;
drop trigger if exists rounds_award_xp on public.rounds;
create trigger rounds_award_xp before insert on public.rounds for each row execute function public.rounds_award_xp();
revoke all on function public.rounds_award_xp() from public, anon, authenticated;
create or replace function public.player_progress(p_player uuid, p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare r public.players := public.player_check(p_player,p_token); l int;
begin
  l := public.level_for(r.xp);
  return json_build_object('xp', r.xp, 'coins', r.coins, 'level', l, 'floor', 250*(l-1)+45*(l-1)*l, 'next', case when l >= 30 then null else 250*l+45*l*(l+1) end,
    'courses', (select coalesce(json_agg(distinct course),'[]'::json) from public.rounds where player_id = r.id),
    'best', (select coalesce(json_object_agg(course, b),'{}'::json) from (select course, min(total) b from public.rounds where player_id = r.id and label = '18' group by course) q));
end $$;
revoke all on function public.player_progress(uuid,text) from public;
grant execute on function public.player_progress(uuid,text) to anon, authenticated;
notify pgrst, 'reload schema';

-- One-time catch-up: rounds posted before XP existed earn their base XP.
do $$ declare r record; g int; n int; begin
  for r in select * from public.rounds where xp is null order by created_at loop
    n := jsonb_array_length(r.scores);
    g := round((10*n + case when n >= 18 then 60 when n >= 9 then 25 else 0 end + 5*greatest(0, least(n*2, n - r.to_par))) * case r.diff when 'tour' then 1.6 when 'std' then 1.25 else 1.0 end);
    if n < 3 then g := least(g, 60); end if;
    update public.players set xp = xp + g, coins = coins + g/10 where id = r.player_id;
    update public.rounds set xp = g, lvl = public.level_for((select xp from public.players where id = r.player_id)) where id = r.id;
  end loop; end $$;
