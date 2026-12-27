import Icon from './Icon.jsx';
import AdminEntry from './AdminEntry.jsx';
import { WinterPullSwitch } from './WinterDecorations.jsx';
import { TreasureMapIcon } from '../features/investigation/CaseMap.jsx';

export default function SiteHeader({
  light,
  headerRef,
  preview,
  returnToEditor,
  playMode,
  teamRoom,
  leaveRoom,
  setScreen,
  t,
  winterDecor,
  toggleWinterDecor,
  screen,
  formattedTime,
  mobileMenuOpen,
  setMobileMenuOpen,
  teamMembers,
  setStarsView,
  setShowStars,
  totalStars,
  account,
  setShowAccount,
  setShowUpdates,
  setLargeText,
  setLanguage,
  language,
  largeText,
  toggleTheme,
  theme,
  setShowNotebook,
  setShowEvidence,
  setBoardShareMessage,
  setShowBoard,
  setShowTimeline,
  setShowMap,
  teamIsLeader,
  changeTeamPause,
}) {
  return (
    <header
      ref={headerRef}
      className={`site-header${light ? ' site-header-light' : ''}`}
    >
      <div className="brand-group">
        <button
          className="brand"
          onClick={() =>
            preview
              ? returnToEditor()
              : playMode === 'team' && teamRoom
                ? leaveRoom()
                : setScreen('home')
          }
          aria-label={t('На главную')}
        >
          <span className="brand-mark">
            Д
            {winterDecor && (
              <span
                className="winter-hat"
                aria-hidden="true"
              >
                <span className="winter-hat-crown" />
                <span className="winter-hat-band" />
                <span className="winter-hat-pom" />
              </span>
            )}
          </span>
          <span>
            {t('ДЕДЕКТИВ')}
            <span className="brand-dot">.</span>
            <small>{t('БЮРО НЕРАСКРЫТЫХ ДЕЛ')}</small>
            {winterDecor && (
              <span
                className="brand-snow-trim"
                aria-hidden="true"
              />
            )}
          </span>
        </button>
        <WinterPullSwitch
          enabled={winterDecor}
          onToggle={toggleWinterDecor}
          t={t}
        />
      </div>
      <div className="mobile-header-actions">
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <span className="mobile-clock">
            <Icon
              name="clock"
              size={14}
            />{' '}
            {formattedTime}
          </span>
        )}
        <button
          className="mobile-menu-toggle"
          aria-label={t(mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню')}
          aria-expanded={mobileMenuOpen}
          aria-controls="header-actions"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
      <div
        id="header-actions"
        className={`header-right${mobileMenuOpen ? ' mobile-menu-open' : ''}`}
        onClick={(event) => {
          if (event.target.closest('button')) setMobileMenuOpen(false);
        }}
      >
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <div className="timer-pill">
            <span className="pulse-dot" /> {formattedTime}{' '}
            <span className="timer-label">{t('ВРЕМЯ ДЕЛА')}</span>
          </div>
        )}
        {playMode === 'team' && teamRoom?.room?.status === 'playing' && (
          <div className="team-status-pill">
            {t('КОМАНДА')} · {teamMembers.length}
          </div>
        )}
        {['home', 'cases'].includes(screen) && (
          <button
            className="star-total-button"
            onClick={() => {
              setStarsView('personal');
              setShowStars(true);
            }}
            aria-label={`${t('Мои звёзды')}: ${totalStars}`}
            title={t('Мои звёзды и рейтинг')}
          >
            <Icon
              name="star"
              size={14}
            />
            <b>{totalStars}</b>
          </button>
        )}
        {screen === 'home' && (
          <button
            className="account-header-button"
            onClick={() => setShowAccount(true)}
          >
            {account.nickname || t('Аккаунт')}
          </button>
        )}
        {screen === 'home' && (
          <button
            className="updates-header-btn"
            data-menu-label={t('Журнал обновлений')}
            onClick={() => setShowUpdates(true)}
            aria-label={t('Журнал обновлений')}
            title={t('Журнал обновлений')}
          >
            <Icon
              name="mail"
              size={19}
            />
          </button>
        )}
        {screen === 'home' && (
          <AdminEntry
            onClick={() => setScreen('admin')}
            label={t('Редактор дел')}
          />
        )}
        {preview && (
          <button
            className="pause-button"
            onClick={returnToEditor}
          >
            <Icon name="arrow-left" /> Редактор
          </button>
        )}
        <button
          className={`font-size-toggle${largeText ? ' active' : ''}`}
          onClick={() =>
            setLargeText((value) => {
              const next = !value;
              try {
                localStorage.setItem('dedektiv-large-text', String(next));
              } catch {
                /* Optional preference. */
              }
              return next;
            })
          }
          aria-pressed={largeText}
          data-menu-label={t('Текст')}
          aria-label={t(largeText ? 'Обычный размер текста' : 'Увеличить размер текста')}
          title={t(largeText ? 'Обычный размер текста' : 'Увеличить размер текста')}
        >
          <Icon
            name="type"
            size={18}
          />
        </button>
        <button
          className="language-toggle"
          data-menu-label={t('Язык')}
          onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
          aria-label="Change language"
          title="RU / EN"
        >
          {language.toUpperCase()}
        </button>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`${t('Включить')} ${t(theme === 'dark' ? 'светлую' : 'тёмную')} ${t('тему')}`}
          title={`${t('Включить')} ${t(theme === 'dark' ? 'светлую' : 'тёмную')} ${t('тему')}`}
        >
          <Icon
            name={theme === 'dark' ? 'sun' : 'moon'}
            size={15}
          />
          <small>{t(theme === 'dark' ? 'Светлая' : 'Тёмная')}</small>
        </button>
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="notebook-header-btn"
            onClick={() => setShowNotebook(true)}
          >
            <Icon
              name="notebook"
              size={16}
            />{' '}
            <span>{t('Блокнот')}</span>
          </button>
        )}
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="board-header-btn"
            onClick={() => {
              setShowNotebook(false);
              setShowEvidence(false);
              setBoardShareMessage('');
              setShowBoard(true);
            }}
          >
            <Icon
              name="network"
              size={16}
            />{' '}
            <span>{t('Доска')}</span>
          </button>
        )}
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="feature-header-btn"
            onClick={() => {
              setShowTimeline(true);
              setShowMap(false);
            }}
            aria-label={`${t('Открыть хронологию')}`}
            title={t('Хронология')}
          >
            <Icon
              name="clock"
              size={16}
            />{' '}
            <span>{t('Хронология')}</span>
          </button>
        )}
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="feature-header-btn map-header-btn"
            onClick={() => {
              setShowMap(true);
              setShowTimeline(false);
            }}
            aria-label={t('Открыть карту места происшествия')}
            title={t('Карта места')}
          >
            <TreasureMapIcon />
            <span>{t('Карта')}</span>
          </button>
        )}
        <button
          className="header-link"
          onClick={() =>
            preview
              ? returnToEditor()
              : playMode === 'team' && teamRoom
                ? leaveRoom()
                : setScreen('home')
          }
        >
          {t('Главная')}
        </button>
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="pause-button"
            disabled={playMode === 'team' && !teamIsLeader}
            onClick={() => changeTeamPause(true)}
          >
            <Icon
              name="pause"
              size={16}
            />{' '}
            <span>{t('Пауза')}</span>
          </button>
        )}
      </div>
    </header>
  );
}
