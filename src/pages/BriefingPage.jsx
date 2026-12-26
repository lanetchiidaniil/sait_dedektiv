import Icon from '../components/Icon.jsx';

/** Краткая вводная по делу перед соло-прохождением или созданием команды. */
export default function BriefingPage({
  header,
  selectedCase,
  selectedDifficulty,
  setScreen,
  startSoloAttempt,
  setPlayMode,
  beginTeamFlow,
  preview = false,
  t = (text) => text,
}) {
  return (
    <div className="page page-dark briefing-page">
      {header()}
      <main className="briefing-layout">
        <div className="briefing-main">
          <button
            className="back-link back-light"
            onClick={() => setScreen('cases')}
          >
            <Icon name="arrow-left" /> {t('← К списку дел').replace(/^←\s*/, '')}
          </button>
          <div className="eyebrow">
            <span className="eyebrow-line" /> ДЕЛО № {selectedCase.number} ·{' '}
            {t(selectedCase.location).toUpperCase()}
          </div>
          <h1 className="briefing-title">{t(selectedCase.title)}</h1>
          <p className="briefing-lede">{t(selectedCase.summary)}</p>
          <div className="briefing-chips">
            <span>{t(selectedCase.category)}</span>
            <span>{t('СОЛО ИЛИ КОМАНДА')}</span>
            <span>{t(selectedDifficulty.title).toUpperCase()}</span>
          </div>
          <div className="briefing-mode-actions">
            <button
              className="button button-primary button-large"
              onClick={startSoloAttempt}
            >
              {t('Играть одному')} <Icon name="arrow-up-right" />
            </button>
            {!preview && (
              <button
                className="button button-outline-light button-large"
                onClick={() => {
                  setPlayMode('team');
                  beginTeamFlow('create');
                }}
              >
                {t('Создать команду')} <Icon name="users" />
              </button>
            )}
          </div>
        </div>
        <aside className="briefing-side">
          <div className="case-object">
            {selectedCase.coverUrl ? (
              <img
                className="case-cover-image"
                src={selectedCase.coverUrl}
                alt=""
              />
            ) : (
              <>
                <div className="object-glow" />
                <div className="object-compass">{selectedCase.objectSymbol}</div>
              </>
            )}
            <span className="object-caption">
              {t('ОБЪЕКТ № ')}
              {selectedCase.number}
              <br />
              <b>{t(selectedCase.objectLabel)}</b>
            </span>
          </div>
          <div className="briefing-stats">
            <div>
              <b>{selectedCase.guests}</b>
              <span>{t(selectedCase.countLabel || 'гостей в зале')}</span>
            </div>
            <div>
              <b>
                {selectedCase.metric || selectedCase.blackout}
                {!selectedCase.metric && <span>s</span>}
              </b>
              <span>{t(selectedCase.metricLabel || selectedCase.pauseLabel || 'темноты')}</span>
            </div>
            <div>
              <b>{String(selectedCase.peopleCount).padStart(2, '0')}</b>
              <span>{t('персонажей')}</span>
            </div>
          </div>
          <div className="briefing-warning">
            <span>!</span>
            <p>
              {t(
                'Для онлайн-рейтинга войди в аккаунт до начала первой попытки. Без аккаунта тоже можно играть.',
              )}
            </p>
          </div>
        </aside>
      </main>
      <footer className="site-footer">
        <span>
          {t('ДЕЛО')} № {selectedCase.number}
        </span>
        <span>{t(selectedCase.title).toUpperCase()}</span>
      </footer>
    </div>
  );
}
