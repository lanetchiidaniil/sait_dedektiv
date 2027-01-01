import { getClient } from './teamService.js';

async function rpc(name, args = {}) {
  const { data, error } = await getClient().rpc(name, args);
  if (error) throw new Error(error.message);
  return data;
}

export async function registerPlayer(email, password, nickname) {
  const { data, error } = await getClient().auth.signUp({
    email,
    password,
    options: {
      data: { nickname: nickname.trim() },
      emailRedirectTo: window.location.origin + window.location.pathname,
    },
  });
  if (error) throw error;
  return data;
}

export async function signInPlayer(email, password) {
  const { error } = await getClient().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function requestPlayerPasswordReset(email) {
  const { error } = await getClient().auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + window.location.pathname,
  });
  if (error) throw error;
}

export async function updatePlayerPassword(password) {
  const { error } = await getClient().auth.updateUser({ password });
  if (error) throw error;
}

export async function signOutPlayer() {
  const { error } = await getClient().auth.signOut();
  if (error) throw error;
}

export async function getPlayerProfile(user) {
  const name = await rpc('get_player_profile');
  if (name) return name;
  const nickname = user.user_metadata?.nickname;
  return nickname ? rpc('save_player_profile', { p_nickname: nickname }) : null;
}

export const savePlayerProfile = (nickname) => rpc('save_player_profile', { p_nickname: nickname });
export const startPlayerAttempt = (caseId, difficulty, roomCode = null) =>
  rpc('start_player_attempt', { p_case: caseId, p_difficulty: difficulty, p_room_code: roomCode });
export const pausePlayerAttempt = (token, paused) =>
  rpc('pause_player_attempt', { p_token: token, p_paused: paused });
export const finishPlayerAttempt = (token, hints) =>
  rpc('finish_player_attempt', { p_token: token, p_hints: hints });
export const getPlayerResults = () => rpc('player_results');
export const getPlayerRanking = (caseId = null, difficulty = null) =>
  rpc('player_ranking', { p_case: caseId, p_difficulty: difficulty });
