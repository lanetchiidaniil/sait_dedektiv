-- Run once in Supabase SQL Editor for an existing player-accounts installation.
-- A registered player can resume an unfinished attempt if mobile storage lost its token.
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

grant execute on function public.start_player_attempt(text,text,text) to authenticated;
