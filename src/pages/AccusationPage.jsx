import Avatar from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';

/** Финальный игровой этап: выбор подозреваемого и обоснования. */
export default function AccusationPage({
  header,
  progress,
  selectedCase,
  selectedDifficulty,
  attempts,
  maxAttempts = 2,
  suspects,
  revealedTopics,
  lastWrongAccused,
  accused,
  setAccused,
  setReason,
  setAccusationError,
  reasons,
  reason,
  accusationError,
  setScreen,
  playMode,
  submitAccusation,
  t = (text) => text,
}) {
  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page accusation-page">
        {progress('accusation')}
        <div className="eyebrow dark-eyebrow">{t('ФИНАЛЬНЫЙ ЭТАП · ВЕРСИЯ СЛЕДСТВИЯ')}</div>
        <h1 className="game-heading">{t('Назови виновного.')}</h1>
        <p className="page-lede">
          {t(
            selectedDifficulty.id === 'hard'
              ? 'Сопоставь показания и материалы, затем выбери подозреваемого.'
              : 'Выбери подозреваемого и объясни, как он совершил преступление.',
          )}
        </p>
        <div className="attempt-badges">
          {Array.from({ length: maxAttempts }, (_, index) => {
            const attempt = index + 1;
            const used = attempts >= attempt;
            return (
              <span
                className={used ? 'attempt-used' : attempts === index ? 'attempt-active' : ''}
                key={attempt}
              >
                {t(`ПОПЫТКА ${String(attempt).padStart(2, '0')}`)}{' '}
                {t(used ? '· ИСПОЛЬЗОВАНА' : '· ДОСТУПНА')}
              </span>
            );
          })}
        </div>
        <div className="accusation-grid">
          {suspects.map((person) => (
            <button
              key={person.id}
              className={`accuse-card${accused === person.id ? ' selected' : ''}`}
              onClick={() => {
                setAccused(person.id);
                setReason('');
                setAccusationError('');
              }}
            >
              <Avatar
                person={person}
                masked={!revealedTopics[person.id]?.length && person.id !== lastWrongAccused}
                expression={person.id === lastWrongAccused ? 'angry' : 'neutral'}
              />
              <strong>{t(person.name)}</strong>
              <small>{t(person.role)}</small>
              <span className="accuse-select">
                {t(accused === person.id ? 'ВЫБРАН' : 'ВЫБРАТЬ')}
              </span>
            </button>
          ))}
        </div>
        {accused && selectedDifficulty.id === 'hard' && (
          <div className="hard-accusation-note">
            {t(
              'На сложном уровне мотивы и готовые версии скрыты. Обоснуй выбор по изученным материалам.',
            )}
          </div>
        )}
        {accused && selectedDifficulty.id !== 'hard' && (
          <div className="reason-panel">
            <div className="reason-panel-heading">
              <span className="section-kicker">{t('МОТИВ И ВЕРСИЯ')}</span>
              <h2>{t('Почему и как это произошло?')}</h2>
              <p>{t('Выбери мотив и версию, которые лучше всего объясняют улики.')}</p>
            </div>
            <div className="reason-list">
              {reasons
                .filter((item) => item.suspect === accused)
                .map((item) => (
                  <button
                    key={item.id}
                    className={`reason-option${reason === item.id ? ' selected' : ''}`}
                    onClick={() => {
                      setReason(item.id);
                      setAccusationError('');
                    }}
                  >
                    <span>{reason === item.id ? '●' : '○'}</span>
                    {t(item.text)}
                  </button>
                ))}
            </div>
          </div>
        )}
        {accusationError && <div className="error-note">{accusationError}</div>}
        <div className="game-actions">
          <button
            className="text-button"
            onClick={() => setScreen('evidence')}
          >
            <Icon name="arrow-left" /> {t('← Вернуться к уликам').replace(/^←\s*/, '')}
          </button>
          <button
            className="button button-dark"
            onClick={submitAccusation}
          >
            {t(playMode === 'team' ? 'Вынести на голосование' : 'Предъявить обвинение')}{' '}
            <Icon name="arrow-right" />
          </button>
        </div>
      </main>
    </div>
  );
}
