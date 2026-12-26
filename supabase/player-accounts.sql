-- Run after schema.sql. All player data is accessed through restricted RPCs.
create table if not exists public.player_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 2 and 24),
  created_at timestamptz not null default now()
);

create table if not exists public.player_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  case_id text not null check (case_id ~ '^case-[0-9]{2,}$'),
  difficulty text not null check (difficulty in ('easy','normal','hard')),
  token uuid not null unique default gen_random_uuid(),
  room_id uuid references public.game_rooms(id) on delete set null,
  team_size integer not null default 1 check (team_size between 1 and 8),
  started_at timestamptz not null default now(),
  paused_at timestamptz,
  paused_seconds numeric not null default 0,
  completed_at timestamptz,
  seconds integer,
  stars integer check (stars between 0 and 3),
  primary key (user_id, case_id, difficulty)
);

alter table public.player_profiles enable row level security;
alter table public.player_attempts enable row level security;
revoke all on public.player_profiles, public.player_attempts from anon, authenticated;

create or replace function public.require_player()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_id uuid := (select auth.uid());
begin
  if v_id is null or not exists (
    select 1 from auth.users u where u.id = v_id
      and u.email_confirmed_at is not null and not coalesce(u.is_anonymous, false)
  ) then raise exception 'Требуется аккаунт с подтверждённой почтой'; end if;
  return v_id;
end;
$$;

create or replace function public.save_player_profile(p_nickname text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_id uuid := public.require_player(); v_name text := trim(p_nickname);
begin
  if v_name is null or char_length(v_name) not between 2 and 24 then
    raise exception 'Имя должно содержать от 2 до 24 символов';
  end if;
  insert into public.player_profiles(user_id,nickname) values(v_id,v_name)
    on conflict(user_id) do update set nickname=excluded.nickname;
  return v_name;
end;
$$;

create or replace function public.get_player_profile()
returns text language plpgsql stable security definer set search_path = '' as $$
declare v_id uuid := public.require_player(); v_name text;
begin
  select nickname into v_name from public.player_profiles where user_id=v_id;
  return v_name;
end;
$$;

alter table public.game_rooms add column if not exists game_started_at timestamptz;
create or replace function public.track_room_clock()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if old.status = 'waiting' and new.status = 'playing' then
    new.game_started_at := now();
  end if;
  if coalesce((old.shared_state->>'paused')::boolean,false) = false
     and coalesce((new.shared_state->>'paused')::boolean,false) = true then
    update public.player_attempts set paused_at=now()
      where room_id=new.id and completed_at is null and paused_at is null;
  elsif coalesce((old.shared_state->>'paused')::boolean,false) = true
     and coalesce((new.shared_state->>'paused')::boolean,false) = false then
    update public.player_attempts
      set paused_seconds=paused_seconds+extract(epoch from now()-paused_at), paused_at=null
      where room_id=new.id and completed_at is null and paused_at is not null;
  end if;
  return new;
end;
$$;
drop trigger if exists track_room_clock on public.game_rooms;
create trigger track_room_clock before update on public.game_rooms
  for each row execute function public.track_room_clock();

create or replace function public.start_player_attempt(p_case text,p_difficulty text,p_room_code text default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := public.require_player(); v_room public.game_rooms%rowtype;
  v_started timestamptz := now(); v_size integer := 1; v_token uuid; v_paused timestamptz;
begin
  if not exists(select 1 from public.player_profiles where user_id=v_id) then
    raise exception 'Сначала создай профиль';
  end if;
  if p_case is null or p_case !~ '^case-[0-9]{2,}$'
    or (p_case not in ('case-01','case-02','case-03','case-04','case-05','case-06',
      'case-07','case-08','case-09','case-10','case-11','case-12')
      and not exists(select 1 from public.case_documents where id=p_case and published)) then
    raise exception 'Неизвестное дело';
  end if;
  if p_room_code is not null then
    select * into v_room from public.game_rooms where code=upper(p_room_code) for update;
    if not found or v_room.status <> 'playing' or v_room.case_id <> p_case
      or v_room.difficulty <> p_difficulty or not public.is_team_room_member(v_room.id) then
      raise exception 'Нет доступа к этому расследованию';
    end if;
    v_started := coalesce(v_room.game_started_at,now());
    select count(*) into v_size from public.room_members where room_id=v_room.id;
    if coalesce((v_room.shared_state->>'paused')::boolean,false) then v_paused:=now(); end if;
  end if;
  insert into public.player_attempts(user_id,case_id,difficulty,room_id,team_size,started_at,paused_at)
    values(v_id,p_case,p_difficulty,v_room.id,v_size,v_started,v_paused)
    on conflict(user_id,case_id,difficulty) do nothing returning token into v_token;
  if v_token is null then
    select a.token into v_token
      from public.player_attempts a
      where a.user_id=v_id and a.case_id=p_case and a.difficulty=p_difficulty
        and a.completed_at is null;
  end if;
  return v_token;
end;
$$;

create or replace function public.pause_player_attempt(p_token uuid,p_paused boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare v_id uuid := public.require_player();
begin
  if p_paused then
    update public.player_attempts set paused_at=now()
      where token=p_token and user_id=v_id and room_id is null and completed_at is null and paused_at is null;
  else
    update public.player_attempts set paused_seconds=paused_seconds+extract(epoch from now()-paused_at),paused_at=null
      where token=p_token and user_id=v_id and room_id is null and completed_at is null and paused_at is not null;
  end if;
end;
$$;

create or replace function public.finish_player_attempt(p_token uuid,p_hints integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_id uuid := public.require_player();
begin
  if p_hints is null or p_hints not between 0 and 3 then raise exception 'Неверное число подсказок'; end if;
  update public.player_attempts set completed_at=now(),
    seconds=greatest(1,ceil(extract(epoch from coalesce(paused_at,now())-started_at)-paused_seconds)::integer),
    stars=3-p_hints
    where token=p_token and user_id=v_id and completed_at is null;
  return found;
end;
$$;

create or replace function public.player_results()
returns table(case_id text,difficulty text,stars integer,seconds integer,completed_at timestamptz,team_size integer)
language sql stable security definer set search_path = '' as $$
  select a.case_id,a.difficulty,a.stars,a.seconds,a.completed_at,a.team_size
  from public.player_attempts a where a.user_id=public.require_player() and a.completed_at is not null
  order by a.completed_at desc;
$$;

create or replace function public.player_ranking(p_case text default null,p_difficulty text default null)
returns table(nickname text,stars bigint,seconds bigint,completed bigint,passes jsonb)
language sql stable security definer set search_path = '' as $$
  select p.nickname,sum(a.stars)::bigint,sum(a.seconds)::bigint,count(*)::bigint,
    jsonb_agg(jsonb_build_object('case_id',a.case_id,'difficulty',a.difficulty,'seconds',a.seconds) order by a.completed_at desc)
  from public.player_attempts a join public.player_profiles p on p.user_id=a.user_id
  where a.completed_at is not null and (p_case is null or a.case_id=p_case)
    and (p_difficulty is null or a.difficulty=p_difficulty)
  group by p.user_id,p.nickname order by sum(a.stars) desc,sum(a.seconds) asc limit 100;
$$;

revoke all on function public.require_player(), public.track_room_clock(),
  public.get_player_profile(), public.save_player_profile(text), public.start_player_attempt(text,text,text),
  public.pause_player_attempt(uuid,boolean), public.finish_player_attempt(uuid,integer),
  public.player_results(), public.player_ranking(text,text) from public, anon;
grant execute on function public.get_player_profile(), public.save_player_profile(text), public.start_player_attempt(text,text,text),
  public.pause_player_attempt(uuid,boolean), public.finish_player_attempt(uuid,integer),
  public.player_results(), public.player_ranking(text,text) to authenticated;
grant execute on function public.player_ranking(text,text) to anon;
