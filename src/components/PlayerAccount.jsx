import Icon from './Icon.jsx';
import { useEffect, useState } from 'react';
import { getClient, teamBackendConfigured } from '../services/teamService.js';
import {
  getPlayerProfile,
  registerPlayer,
  savePlayerProfile,
  signInPlayer,
  signOutPlayer,
} from '../services/playerService.js';

export function usePlayerAccount() {
  const [user, setUser] = useState(null);
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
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
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      // Supabase auth callbacks must not await another client request.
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
  return { user, nickname, error, setProfile };
}

export default function PlayerAccount({ account, onClose, t }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setName(account.nickname || '');
  }, [account.nickname]);
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      if (account.user) {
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
              {t(account.user ? 'Мой аккаунт' : mode === 'signup' ? 'Регистрация' : 'Вход')}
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
            {account.user && <p>{account.user.email}</p>}
            <form
              onSubmit={submit}
              className="player-account-form"
            >
              {(account.user || mode === 'signup') && (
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
              {!account.user && (
                <>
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
                  <label>
                    {t('Пароль')}
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    />
                  </label>
                </>
              )}
              <button
                className="button button-dark"
                disabled={busy}
              >
                {t(
                  account.user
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
            {account.user ? (
              <button
                className="button button-quiet"
                disabled={busy}
                onClick={signOut}
              >
                {t('Выйти')}
              </button>
            ) : (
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
            )}
          </>
        )}
      </section>
    </div>
  );
}
