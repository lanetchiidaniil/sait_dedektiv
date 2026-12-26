-- Run once in Supabase SQL Editor for an existing player-accounts installation.
-- Adds completed case names, difficulty IDs and time to each public leaderboard row.
drop function if exists public.player_ranking(text,text);

create function public.player_ranking(p_case text default null,p_difficulty text default null)
returns table(nickname text,stars bigint,seconds bigint,completed bigint,passes jsonb)
language sql stable security definer set search_path = '' as $$
  select p.nickname,sum(a.stars)::bigint,sum(a.seconds)::bigint,count(*)::bigint,
    jsonb_agg(
      jsonb_build_object('case_id',a.case_id,'difficulty',a.difficulty,'seconds',a.seconds)
      order by a.completed_at desc
    )
  from public.player_attempts a join public.player_profiles p on p.user_id=a.user_id
  where a.completed_at is not null and (p_case is null or a.case_id=p_case)
    and (p_difficulty is null or a.difficulty=p_difficulty)
  group by p.user_id,p.nickname
  order by sum(a.stars) desc,sum(a.seconds) asc limit 100;
$$;

revoke all on function public.player_ranking(text,text) from public, anon;
grant execute on function public.player_ranking(text,text) to authenticated, anon;
