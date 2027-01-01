import Icon from './Icon.jsx';
import { useEffect, useState } from 'react';
import { getClient, teamBackendConfigured } from '../services/teamService.js';
import {
  getPlayerProfile,
  registerPlayer,
  savePlayerProfile,
  requestPlayerPasswordReset,
  signInPlayer,
  signOutPlayer,
  updatePlayerPassword,
} from '../services/playerService.js';

export function usePlayerAccount() {
  const [user, setUser] = useState(null);
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [recovery, setRecovery] = useState(false);
  useEffect(() => {
    if (!teamBackendConfigured) return undefined;
    const client = getClient();
    let active = true;
    let generation = 0;
    const update = async (session) => {
      const current = ++generation;
      const player =
        session?.user?.is_anonymous || !session?.user?.email_confirmed_at ? null : session.user;
      setUser(player || null);
      setNickname('');
      setError('');
      if (!player) return;
      try {
        const name = await getPlayerProfile(player);
        if (active && current === generation) setNickname(name || '');
      } catch (err) {
        if (active && current === generation) setError(err.message);
      }
    };
    void client.auth.getSession().then(({ data }) => {
      if (active) void update(data.session);
    });
    const { data } = client.auth.onAuthStateChange((event, session) => {
      // Supabase auth callbacks must not await another client request.
      if (event === 'PASSWORD_RECOVERY') setRecovery(true);
      setTimeout(() => {
        if (active) void update(session);
      }, 0);
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);
  const setProfile = async (name) => {
    const result = await savePlayerProfile(name);
    setNickname(result);
    setError('');
  };
  return { user, nickname, error, recovery, setRecovery, setProfile };
}

export default function PlayerAccount({ account, onClose, t }) {
  const [mode, setMode] = useState(account.recovery ? 'reset' : 'signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setName(account.nickname || '');
  }, [account.nickname]);
  useEffect(() => {
    if (account.recovery) setMode('reset');
  }, [account.recovery]);
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      if (mode === 'forgot') {
        await requestPlayerPasswordReset(email.trim());
        setMessage(
          t('Если аккаунт с таким адресом существует, письмо для сброса пароля отправлено.'),
        );
      } else if (mode === 'reset') {
        await updatePlayerPassword(password);
        account.setRecovery(false);
        setMode('signin');
        setMessage(t('Пароль обновлён.'));
      } else if (account.user) {
        await account.setProfile(name);
        setMessage(t('Профиль сохранён.'));
      } else if (mode === 'signup') {
        const data = await registerPlayer(email.trim(), password, name);
        setMessage(
          t(data.session ? 'Аккаунт создан.' : 'Проверь почту и подтверди адрес по ссылке.'),
        );
      } else {
        await signInPlayer(email.trim(), password);
        setMessage(t('Вход выполнен.'));
      }
      setPassword('');
    } catch (err) {
      setError(err.message || t('Не удалось выполнить запрос.'));
    } finally {
      setBusy(false);
    }
  };
  const signOut = async () => {
    setBusy(true);
    try {
      await signOutPlayer();
      setMessage('');
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="modal-card player-account-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="player-account-title"
      >
        <div className="stars-modal-heading">
          <div>
            <span className="section-kicker">{t('ПРОФИЛЬ ИГРОКА')}</span>
            <h2 id="player-account-title">
              {t(
                mode === 'forgot'
                  ? 'Сброс пароля'
                  : mode === 'reset'
                    ? 'Новый пароль'
                    : account.user
                      ? 'Мой аккаунт'
                      : mode === 'signup'
                        ? 'Регистрация'
                        : 'Вход',
              )}
            </h2>
          </div>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label={t('Закрыть')}
          >
            <Icon name="x" />
          </button>
        </div>
        {!teamBackendConfigured ? (
          <p>{t('Для аккаунтов нужно подключение Supabase.')}</p>
        ) : (
          <>
            {account.user && mode !== 'reset' && <p>{account.user.email}</p>}
            <form
              onSubmit={submit}
              className="player-account-form"
            >
              {((account.user && mode !== 'reset') || mode === 'signup') && (
                <label>
                  {t('Игровое имя')}
                  <input
                    required
                    minLength={2}
                    maxLength={24}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="nickname"
                  />
                </label>
              )}
              {(!account.user || mode === 'reset') && (
                <>
                  {mode !== 'reset' && (
                    <label>
                      Email
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                      />
                    </label>
                  )}
                  {mode !== 'forgot' && (
                    <label>
                      {t(mode === 'reset' ? 'Новый пароль' : 'Пароль')}
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                      />
                    </label>
                  )}
                </>
              )}
              <button
                className="button button-dark"
                disabled={busy}
              >
                {t(
                  mode === 'forgot'
                    ? 'Отправить ссылку'
                    : mode === 'reset'
                      ? 'Сохранить новый пароль'
                      : account.user
                        ? 'Сохранить профиль'
                        : mode === 'signup'
                          ? 'Создать аккаунт'
                          : 'Войти',
                )}
              </button>
            </form>
            {(message || error || account.error) && (
              <p role="status">{message || error || account.error}</p>
            )}
            {!account.user && mode === 'signin' && (
              <button
                className="button button-quiet"
                onClick={() => {
                  setMode('forgot');
                  setMessage('');
                  setError('');
                }}
              >
                {t('Забыли пароль?')}
              </button>
            )}
            {account.user && mode !== 'reset' ? (
              <button
                className="button button-quiet"
                disabled={busy}
                onClick={signOut}
              >
                {t('Выйти')}
              </button>
            ) : mode === 'signin' || mode === 'signup' ? (
              <button
                className="button button-quiet"
                onClick={() => {
                  setMode(mode === 'signin' ? 'signup' : 'signin');
                  setMessage('');
                  setError('');
                }}
              >
                {t(mode === 'signin' ? 'Создать аккаунт' : 'Уже есть аккаунт? Войти')}
              </button>
            ) : mode === 'forgot' ? (
              <button
                className="button button-quiet"
                onClick={() => {
                  setMode('signin');
                  setMessage('');
                  setError('');
                }}
              >
                {t('Вернуться ко входу')}
              </button>
            ) : null}
          </>
        )}
      </section>
    </div>
  );
}
