-- Run once in Supabase Dashboard → SQL Editor.
create table if not exists public.game_rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z]{3}[0-9]{3}$'),
  case_id text not null,
  difficulty text not null check (difficulty in ('easy', 'normal', 'hard')),
  leader_user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'waiting' check (status in ('waiting', 'playing', 'closed')),
  shared_state jsonb not null default '{"paused":false,"vote":null,"decisions":[]}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.room_members (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.game_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 24),
  joined_at timestamptz not null default now(),
  unique (room_id, user_id)
);
create index if not exists room_members_room_id_idx on public.room_members(room_id);

create or replace function public.is_team_room_member(p_room_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.room_members m where m.room_id = p_room_id and m.user_id = (select auth.uid()));
$$;

alter table public.game_rooms enable row level security;
alter table public.room_members enable row level security;
drop policy if exists "Members can read their room" on public.game_rooms;
create policy "Members can read their room" on public.game_rooms for select to authenticated using (public.is_team_room_member(id));
drop policy if exists "Members can read their roster" on public.room_members;
create policy "Members can read their roster"
  on public.room_members for select to authenticated
  using (public.is_team_room_member(room_id));

revoke all on public.game_rooms, public.room_members from anon, authenticated;
grant select on public.game_rooms, public.room_members to authenticated;
revoke all on function public.is_team_room_member(uuid) from public, anon;
grant execute on function
  public.is_team_room_member(uuid)
to authenticated;

create or replace function public.get_team_room(p_code text)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_members jsonb;
begin
  select * into v_room from public.game_rooms r where r.code = upper(p_code);
  if not found or not public.is_team_room_member(v_room.id) then
    raise exception 'Комната не найдена или уже закрыта';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id',
    m.user_id,
    'nickname',
    m.nickname,
    'is_leader',
    m.user_id=v_room.leader_user_id,
    'joined_at',
    m.joined_at) order by m.joined_at),'[]'::jsonb
  )
    into v_members from public.room_members m where m.room_id = v_room.id;
  return jsonb_build_object(
    'room',
    to_jsonb(v_room),
    'members',
    v_members,
    'self_user_id',
    (select auth.uid()),
    'is_leader',
    v_room.leader_user_id=(select auth.uid())
  );
end;
$$;

create or replace function public.create_team_room(p_nickname text,p_difficulty text,p_case_id text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_code text;
  v_room public.game_rooms%rowtype;
  v_attempt integer := 0;
begin
  if (select auth.uid()) is null then
    raise exception 'Для комнаты нужна гостевая сессия';
  end if;
  if char_length(trim(p_nickname)) not between 1 and 24 then
    raise exception 'Имя должно быть от 1 до 24 символов';
  end if;
  if p_difficulty not in ('easy','normal','hard') then
    raise exception 'Неизвестная сложность';
  end if;
  loop
    v_attempt := v_attempt + 1;
    if v_attempt > 100 then
      raise exception 'Не удалось подобрать свободный код. Попробуй ещё раз';
    end if;
    v_code := pg_catalog.chr(65+pg_catalog.floor(pg_catalog.random()*26)::integer) ||
      pg_catalog.chr(65+pg_catalog.floor(pg_catalog.random()*26)::integer) ||
      pg_catalog.chr(65+pg_catalog.floor(pg_catalog.random()*26)::integer) ||
      pg_catalog.lpad(pg_catalog.floor(pg_catalog.random()*1000)::integer::text,3,'0');
    begin
      insert into public.game_rooms(code,case_id,difficulty,leader_user_id)
        values(v_code,p_case_id,p_difficulty,(select auth.uid()))
        returning * into v_room;
      exit;
    exception when unique_violation then null;
    end;
  end loop;
  insert into public.room_members(room_id,user_id,nickname) values(v_room.id,(select auth.uid()),trim(p_nickname));
  return public.get_team_room(v_code);
end;
$$;

create or replace function public.join_team_room(p_code text,p_nickname text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_count integer;
begin
  if (select auth.uid()) is null then
    raise exception 'Для вступления нужна гостевая сессия';
  end if;
  if char_length(trim(p_nickname)) not between 1 and 24 then
    raise exception 'Имя должно быть от 1 до 24 символов';
  end if;
  if upper(p_code) !~ '^[A-Z]{3}[0-9]{3}$' then
    raise exception 'Код должен состоять из трёх букв и трёх цифр';
  end if;
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or v_room.status <> 'waiting' or v_room.created_at < now()-interval '2 hours' then
    raise exception 'Комната не найдена, закрыта или уже началась';
  end if;
  select count(*) into v_count from public.room_members m where m.room_id=v_room.id;
  if v_count >= 8 then
    raise exception 'В команде уже 8 участников';
  end if;
  insert into public.room_members(room_id,user_id,nickname) values(v_room.id,(select auth.uid()),trim(p_nickname))
  on conflict(room_id,user_id) do update set nickname=excluded.nickname;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.start_team_game(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or v_room.leader_user_id <> (select auth.uid()) then
    raise exception 'Начать дело может только лидер команды';
  end if;
  if v_room.status <> 'waiting' then
    raise exception 'Дело уже началось или комната закрыта';
  end if;
  if (select count(*) from public.room_members m where m.room_id=v_room.id) < 2 then
    raise exception 'Для командной игры нужен хотя бы один приглашённый участник';
  end if;
  update public.game_rooms set status='playing',shared_state='{"paused":false,"vote":null,"decisions":[]}'::jsonb where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.open_team_vote(
  p_code text,
  p_vote_id text,
  p_kind text,
  p_prompt text,
  p_options jsonb,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_vote jsonb;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or v_room.status <> 'playing' or not public.is_team_room_member(v_room.id) then
    raise exception 'Нет доступа к голосованию';
  end if;
  if jsonb_typeof(p_options) <> 'array' or jsonb_array_length(p_options) < 2 then
    raise exception 'Для голосования нужно не меньше двух вариантов';
  end if;
  if coalesce(v_room.shared_state->'vote'->>'status','') in ('voting','leader_decision') then
    raise exception 'Сначала завершите текущее голосование';
  end if;
  v_vote := jsonb_build_object(
    'id',
    p_vote_id,
    'kind',
    p_kind,
    'prompt',
    p_prompt,
    'options',
    p_options,
    'metadata',
    coalesce(p_metadata,'{}'::jsonb),
    'round',
    1,
    'status',
    'voting',
    'opened_at',
    now(),
    'deadline_at',
    now()+interval '1 minute',
    'votes',
    '{}'::jsonb
  );
  update public.game_rooms set shared_state=jsonb_set(shared_state,'{vote}',v_vote,true) where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.cast_team_vote(p_code text,p_vote_id text,p_round integer,p_option_id text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_vote jsonb;
  v_votes jsonb;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or not public.is_team_room_member(v_room.id) then
    raise exception 'Нет доступа к этой комнате';
  end if;
  v_vote := v_room.shared_state->'vote';
  if v_vote->>'id' <> p_vote_id or v_vote->>'status' <> 'voting' or (v_vote->>'round')::integer <> p_round then
    raise exception 'Это голосование уже завершено';
  end if;
  if (v_vote->>'deadline_at')::timestamptz < now() then
    raise exception 'Время голосования закончилось';
  end if;
  if not exists(select 1 from jsonb_array_elements(v_vote->'options') item where item->>'id'=p_option_id) then
    raise exception 'Такого варианта нет';
  end if;
  v_votes := coalesce(v_vote->'votes','{}'::jsonb) || jsonb_build_object((select auth.uid())::text,p_option_id);
  v_vote := jsonb_set(v_vote,'{votes}',v_votes,true);
  update public.game_rooms set shared_state=jsonb_set(shared_state,'{vote}',v_vote,true) where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.resolve_team_vote(
  p_code text,
  p_vote_id text,
  p_leader_choice text default null
)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype; v_vote jsonb; v_option text; v_count integer;
  v_max integer := 0; v_voted integer; v_members integer; v_tied jsonb := '[]'::jsonb;
  v_choice text; v_decision jsonb;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or not public.is_team_room_member(v_room.id) then
    raise exception 'Нет доступа к этой комнате';
  end if;
  v_vote := v_room.shared_state->'vote';
  if v_vote->>'id' <> p_vote_id then
    raise exception 'Голосование уже заменено';
  end if;
  if v_vote->>'status' not in ('voting','leader_decision') then
    return public.get_team_room(v_room.code);
  end if;
  select count(*) into v_members from public.room_members m where m.room_id=v_room.id;
  select count(*) into v_voted from jsonb_each_text(coalesce(v_vote->'votes','{}'::jsonb));
  if v_vote->>'status'='leader_decision' then
    if v_room.leader_user_id <> (select auth.uid()) then
      raise exception 'Решение после повторной ничьей принимает лидер';
    end if;
    if not exists(select 1 from jsonb_array_elements_text(v_vote->'tied_options') item where item=p_leader_choice) then
      raise exception 'Лидер может выбрать только один из лидирующих ответов';
    end if;
    v_choice := p_leader_choice;
  else
    if now() < (v_vote->>'deadline_at')::timestamptz and v_voted < v_members then
      return public.get_team_room(v_room.code);
    end if;
    if v_voted=0 then
      v_vote := jsonb_set(v_vote,'{status}','"no_votes"'::jsonb,true);
      update public.game_rooms set shared_state=jsonb_set(shared_state,'{vote}',v_vote,true) where id=v_room.id;
      return public.get_team_room(v_room.code);
    end if;
    for v_option in select item->>'id' from jsonb_array_elements(v_vote->'options') item loop
      select count(*) into v_count from jsonb_each_text(v_vote->'votes') ballot where ballot.value=v_option;
      if v_count>v_max then v_max:=v_count; v_tied:=jsonb_build_array(v_option);
      elsif v_count=v_max and v_count>0 then v_tied:=v_tied || jsonb_build_array(v_option); end if;
    end loop;
    if jsonb_array_length(v_tied)>1 then
      if (v_vote->>'round')::integer=1 then
        v_vote:=jsonb_set(v_vote,'{round}','2'::jsonb,true);
        v_vote:=jsonb_set(v_vote,'{votes}','{}'::jsonb,true);
        v_vote:=jsonb_set(v_vote,'{opened_at}',to_jsonb(now()),true);
        v_vote:=jsonb_set(v_vote,'{deadline_at}',to_jsonb(now()+interval '1 minute'),true);
      else
        v_vote:=jsonb_set(v_vote,'{status}','"leader_decision"'::jsonb,true);
        v_vote:=jsonb_set(v_vote,'{tied_options}',v_tied,true);
      end if;
      update public.game_rooms set shared_state=jsonb_set(shared_state,'{vote}',v_vote,true) where id=v_room.id;
      return public.get_team_room(v_room.code);
    end if;
    v_choice:=v_tied->>0;
  end if;
  v_vote:=jsonb_set(v_vote,'{status}','"complete"'::jsonb,true);
  v_vote:=jsonb_set(v_vote,'{choice}',to_jsonb(v_choice),true);
  v_decision:=jsonb_build_object(
    'id',
    p_vote_id,
    'kind',
    v_vote->>'kind',
    'choice',
    v_choice,
    'metadata',
    v_vote->'metadata',
    'decided_at',
    now()
  );
  update public.game_rooms
    set shared_state=jsonb_set(
      jsonb_set(shared_state,'{vote}',v_vote,true),
      '{decisions}',
      coalesce(shared_state->'decisions','[]'::jsonb)||jsonb_build_array(v_decision),
      true
    )
    where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.set_team_pause(p_code text,p_paused boolean)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_state jsonb;
  v_vote jsonb;
  v_pause_started timestamptz;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or v_room.leader_user_id <> (select auth.uid()) then
    raise exception 'Поставить игру на паузу может только лидер';
  end if;
  v_state:=v_room.shared_state;
  if p_paused then
    v_state:=jsonb_set(v_state,'{pause_started_at}',to_jsonb(now()),true);
  else
    if v_state ? 'pause_started_at' and v_state->'vote'->>'status'='voting' then
      v_vote:=v_state->'vote';
      v_pause_started:=(v_state->>'pause_started_at')::timestamptz;
      v_vote:=jsonb_set(v_vote,'{deadline_at}',to_jsonb((v_vote->>'deadline_at')::timestamptz+(now()-v_pause_started)),true);
      v_state:=jsonb_set(v_state,'{vote}',v_vote,true);
    end if;
    v_state:=v_state-'pause_started_at';
  end if;
  v_state:=jsonb_set(v_state,'{paused}',to_jsonb(p_paused),true);
  update public.game_rooms set shared_state=v_state where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.use_team_hint(p_code text,p_hint text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_count integer;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or v_room.leader_user_id <> (select auth.uid()) then
    raise exception 'Подсказку может взять лидер команды';
  end if;
  v_count:=coalesce((v_room.shared_state->>'hint_count')::integer,0);
  if v_count>=3 then
    raise exception 'Подсказки закончились';
  end if;
  update public.game_rooms
    set shared_state=jsonb_set(
      jsonb_set(shared_state,'{hint_count}',to_jsonb(v_count+1),true),
      '{last_hint}',
      to_jsonb(p_hint),
      true
    )
    where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.share_team_board(p_code text,p_board jsonb)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
  v_member public.room_members%rowtype;
  v_boards jsonb;
  v_entry jsonb;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or not public.is_team_room_member(v_room.id) then
    raise exception 'Нет доступа к этой комнате';
  end if;
  if v_room.status <> 'playing' then
    raise exception 'Доской можно поделиться только во время расследования';
  end if;
  if jsonb_typeof(p_board) <> 'object' or jsonb_typeof(p_board->'items') <> 'array' or jsonb_typeof(p_board->'threads') <> 'array' then
    raise exception 'Не удалось прочитать доску';
  end if;
  if p_board->>'case_id' <> v_room.case_id then
    raise exception 'Доска относится к другому делу';
  end if;
  if jsonb_array_length(p_board->'items') > 80 or jsonb_array_length(p_board->'threads') > 200 then
    raise exception 'На доске слишком много карточек или связей';
  end if;
  if octet_length(p_board::text) > 50000 then
    raise exception 'Доска слишком большая для отправки';
  end if;
  select * into v_member from public.room_members m where m.room_id=v_room.id and m.user_id=(select auth.uid());
  v_entry:=jsonb_build_object(
    'user_id',
    v_member.user_id,
    'nickname',
    v_member.nickname,
    'updated_at',
    now(),
    'board',
    p_board
  );
  select coalesce(jsonb_agg(entry.value),'[]'::jsonb) into v_boards
    from jsonb_array_elements(coalesce(v_room.shared_state->'shared_boards','[]'::jsonb)) entry(value)
    where entry.value->>'user_id' <> (select auth.uid())::text;
  v_boards:=v_boards||jsonb_build_array(v_entry);
  update public.game_rooms set shared_state=jsonb_set(shared_state,'{shared_boards}',v_boards,true) where id=v_room.id;
  return public.get_team_room(v_room.code);
end;
$$;

create or replace function public.leave_team_room(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_room public.game_rooms%rowtype;
begin
  select * into v_room from public.game_rooms r where r.code=upper(p_code) for update;
  if not found or not public.is_team_room_member(v_room.id) then
    raise exception 'Ты не состоишь в этой комнате';
  end if;
  if v_room.leader_user_id=(select auth.uid()) then update public.game_rooms set status='closed' where id=v_room.id; end if;
  delete from public.room_members m where m.room_id=v_room.id and m.user_id=(select auth.uid());
  return jsonb_build_object('closed',v_room.leader_user_id=(select auth.uid()));
end;
$$;

revoke all on function
  public.get_team_room(text),
  public.create_team_room(text,text,text),
  public.join_team_room(text,text),
  public.start_team_game(text),
  public.open_team_vote(text,text,text,text,jsonb,jsonb),
  public.cast_team_vote(text,text,integer,text),
  public.resolve_team_vote(text,text,text),
  public.set_team_pause(text,boolean),
  public.use_team_hint(text,text),
  public.share_team_board(text,jsonb),
  public.leave_team_room(text)
from public,anon;
grant execute on function
  public.get_team_room(text),
  public.create_team_room(text,text,text),
  public.join_team_room(text,text),
  public.start_team_game(text),
  public.open_team_vote(text,text,text,text,jsonb,jsonb),
  public.cast_team_vote(text,text,integer,text),
  public.resolve_team_vote(text,text,text),
  public.set_team_pause(text,boolean),
  public.use_team_hint(text,text),
  public.share_team_board(text,jsonb),
  public.leave_team_room(text)
to authenticated;

do $$ begin alter publication supabase_realtime add table public.game_rooms; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.room_members; exception when duplicate_object then null; end $$;
