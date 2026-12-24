import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const teamBackendConfigured = Boolean(supabaseUrl && supabaseKey);

let client;
export function getClient() {
  if (!teamBackendConfigured)
    throw new Error(
      'Командный режим ещё не подключён. Добавь ключи Supabase в .env.local и запусти SQL-схему.',
    );
  if (!client)
    client = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  return client;
}

async function ensureGuestSession() {
  const supabase = getClient();
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (session) return supabase;
  const { error } = await supabase.auth.signInAnonymously();
  if (error) throw error;
  return supabase;
}

export async function createTeamRoom(nickname, difficulty, caseId = 'case-01') {
  const supabase = await ensureGuestSession();
  const { data, error } = await supabase.rpc('create_team_room', {
    p_nickname: nickname.trim(),
    p_difficulty: difficulty,
    p_case_id: caseId,
  });
  if (error) throw error;
  return data;
}

export async function joinTeamRoom(code, nickname) {
  const supabase = await ensureGuestSession();
  const { data, error } = await supabase.rpc('join_team_room', {
    p_code: code.replace(/\s/g, '').toUpperCase(),
    p_nickname: nickname.trim(),
  });
  if (error) throw error;
  return data;
}

async function roomRpc(name, code, parameters = {}) {
  const { data, error } = await getClient().rpc(name, { p_code: code, ...parameters });
  if (error) throw error;
  return data;
}

export async function refreshTeamRoom(code) {
  return roomRpc('get_team_room', code);
}

export function watchTeamRoom(roomId, code, onChange) {
  const supabase = getClient();
  const reload = async () => {
    try {
      onChange(await refreshTeamRoom(code));
    } catch {
      /* Room may close while a tab reconnects. */
    }
  };
  const channel = supabase
    .channel(`team-room-${roomId}-${crypto.randomUUID()}`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'game_rooms', filter: `id=eq.${roomId}` },
      reload,
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'room_members', filter: `room_id=eq.${roomId}` },
      reload,
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}

export async function startTeamGame(code) {
  return roomRpc('start_team_game', code);
}
export async function openTeamVote(code, voteId, kind, prompt, options, metadata = {}) {
  return roomRpc('open_team_vote', code, {
    p_vote_id: voteId,
    p_kind: kind,
    p_prompt: prompt,
    p_options: options,
    p_metadata: metadata,
  });
}
export async function castTeamVote(code, voteId, round, optionId) {
  return roomRpc('cast_team_vote', code, {
    p_vote_id: voteId,
    p_round: round,
    p_option_id: optionId,
  });
}
export async function resolveTeamVote(code, voteId, leaderChoice = null) {
  return roomRpc('resolve_team_vote', code, { p_vote_id: voteId, p_leader_choice: leaderChoice });
}
export async function setTeamPause(code, value) {
  return roomRpc('set_team_pause', code, { p_paused: value });
}
export async function useTeamHint(code, hint) {
  return roomRpc('use_team_hint', code, { p_hint: hint });
}
export async function shareTeamBoard(code, board) {
  return roomRpc('share_team_board', code, { p_board: board });
}
export async function leaveTeamRoom(code) {
  return roomRpc('leave_team_room', code);
}
