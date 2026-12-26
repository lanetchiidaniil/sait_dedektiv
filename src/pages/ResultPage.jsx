import Avatar from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';

/** Итог расследования и разбор найденных/пропущенных связей. */
export default function ResultPage({
  preview = false,
  header,
  caseInfo,
  selectedCase,
  difficulty,
  readSavedBoard,
  selectedCaseId,
  teamRoom,
  currentEvidence,
  studied,
  revealedTopics,
  lastWrongAccused,
  people,
  reasons,
  caseVariant,
  branchChoice,
  outcome,
  formattedTime,
  hintCount,
  awardedNow,
  stars,
  showSolution,
  clearProgress,
  setScreen,
  setPaused,
  restartAttempt,
  retryEasier,
  setShowSolution,
  t = (text) => text,
}) {
  const review = caseInfo?.review?.[difficulty];
  const resultBoard = readSavedBoard(
    selectedCaseId,
    preview ? 'preview' : teamRoom?.self_user_id || 'solo',
  );
  const savedLinks = new Set(
    resultBoard.threads.map((thread) => [thread.from, thread.to].sort().join('|')),
  );
  const keyEvidence = (review?.keyEvidence || [])
    .map((id) => ({
      ...currentEvidence.find((item) => item.id === id),
      found: studied.includes(id),
    }))
    .filter((item) => item.id);
  const connectionLabel = (id) => {
    if (id.startsWith('evidence-'))
      return t(
        currentEvidence.find((item) => item.id === id.slice('evidence-'.length))?.title || id,
      );
    const match = id.match(/^testimony-(.+)-(\d+)$/);
    if (!match) return t('Заметка расследования');
    const person = people.find((item) => item.id === match[1]);
    if (!person) return id;
    const index = Number(match[2]);
    const topic = { ...person.topics[index], ...(caseVariant.topics?.[person.id]?.[index] || {}) };
    const lead = caseVariant.branchLeads?.[branchChoice];
    if (lead?.personId === person.id && lead.topicIndex === index) Object.assign(topic, lead);
    return `${person.name}: ${t(topic.title)}`;
  };
  const reviewConnections = (review?.connections || []).map(([from, to]) => ({
    from,
    to,
    matched: savedLinks.has([from, to].sort().join('|')),
  }));
  const culprit = people.find((person) => person.id === caseVariant.culprit);
  const wronglyAccused = people.find((person) => person.id === lastWrongAccused);
  const culpritMotive =
    caseVariant.motive ||
    reasons.find((item) => item.id === caseVariant.reason)?.text ||
    caseVariant.solution;

  return (
    <div className="page page-dark result-page">
      {header()}
      <main className="result-wrap">
        <div className={`result-seal ${outcome === 'success' ? 'seal-success' : 'seal-failure'}`}>
          <Icon
            name={outcome === 'success' ? 'check' : 'x'}
            size={25}
          />
        </div>
        <span className="eyebrow result-eyebrow">
          {t('ДЕЛО')} № {selectedCase.number} · {t('ЗАКРЫТО')}
        </span>
        <h1>
          {outcome === 'success' ? (
            <>
              {t('Ты нашёл')}
              <br />
              <em>{t('правильный след.')}</em>
            </>
          ) : (
            <>
              {t('Эта версия')}
              <br />
              <em>{t('не раскрылась.')}</em>
            </>
          )}
        </h1>
        {outcome === 'success' ? (
          <p className="result-lede">{t(caseVariant.solution)}</p>
        ) : (
          <p className="result-lede">
            {t('Эта версия оказалась неверной.')}{' '}
            {t(
              'Можно вернуться к материалам и попробовать ещё раз. Ответ и подробный разбор откроются отдельно.',
            )}
          </p>
        )}
        {outcome === 'success' && (
          <div className="result-stats">
            <div>
              <span>{t('ВРЕМЯ')}</span>
              <b>{formattedTime}</b>
            </div>
            <div>
              <span>{t('ПОДСКАЗКИ')}</span>
              <b>{hintCount} / 3</b>
            </div>
            <div>
              <span>{t('НАГРАДА')}</span>
              <b className="gold-text">
                {preview ? 'Предпросмотр' : awardedNow ? `${stars} ★` : t('Уже начислена')}
              </b>
            </div>
          </div>
        )}
        {(outcome === 'success' || showSolution) && (
          <div className="solution-card">
            <div className="solution-kicker">{t('ПРЕСТУПНИК')}</div>
            <div className="solution-person">
              <Avatar
                person={culprit}
                expression="sad"
              />
              <div>
                <strong>{t(culprit?.name)}</strong>
                <span>{t(culprit?.role)}</span>
              </div>
            </div>
            <div className="solution-motive">
              <span className="solution-kicker">{t('МОТИВ')}</span>
              <p>{t(culpritMotive)}</p>
            </div>
            <div className="solution-motive">
              <span className="solution-kicker">{t('КАК ЭТО ПРОИЗОШЛО')}</span>
              <p>{t(caseVariant.solutionDetails)}</p>
            </div>
          </div>
        )}
        {outcome === 'failure' && wronglyAccused && (
          <div className="result-accused-person">
            <Avatar
              person={wronglyAccused}
              expression="angry"
            />
            <div>
              <span>{t('ОШИБОЧНОЕ ОБВИНЕНИЕ')}</span>
              <strong>{t(wronglyAccused.name)}</strong>
            </div>
          </div>
        )}
        {(outcome === 'success' || showSolution) && review && (
          <section className="case-review-card">
            <div className="review-heading">
              <span className="solution-kicker">{t('РАЗБОР РАССЛЕДОВАНИЯ')}</span>
              <h2>{t('Как складывалась версия')}</h2>
              <p>
                {t(
                  outcome === 'success'
                    ? 'Вот какие материалы и связи привели к разгадке.'
                    : 'Посмотри, какие материалы и связи помогли бы прийти к разгадке.',
                )}
              </p>
            </div>
            <div className="review-evidence-list">
              <h3>{t('Ключевые материалы')}</h3>
              {keyEvidence.map((item) => (
                <div
                  className={`review-evidence-row${item.found ? ' found' : ' missed'}`}
                  key={item.id}
                >
                  <span>{item.found ? '✓' : '○'}</span>
                  <div>
                    <strong>{t(item.title)}</strong>
                    <small>
                      {t(item.found ? 'Ты изучил эту улику' : 'Эта улика осталась неизученной')}
                    </small>
                  </div>
                </div>
              ))}
            </div>
            <div className="review-connections">
              <h3>
                {t('Связи на твоей доске')}{' '}
                <span>
                  {reviewConnections.filter((item) => item.matched).length} /{' '}
                  {reviewConnections.length}
                </span>
              </h3>
              {reviewConnections.map((item) => (
                <div
                  className={`review-link-row${item.matched ? ' matched' : ''}`}
                  key={`${item.from}-${item.to}`}
                >
                  <span>{item.matched ? '✓' : '↔'}</span>
                  <p>
                    {connectionLabel(item.from)} <b>↔</b> {connectionLabel(item.to)}
                  </p>
                  <small>
                    {t(item.matched ? 'Связь отмечена на доске' : 'Эту связь можно было провести')}
                  </small>
                </div>
              ))}
            </div>
            <div className="review-red-herring">
              <span>{t('ЛОЖНЫЕ СЛЕДЫ')}</span>
              <p>{t(review.falseLeads)}</p>
            </div>
          </section>
        )}
        <div className="result-actions">
          {outcome === 'success' ? (
            <>
              <button
                className="button button-primary"
                onClick={() => {
                  clearProgress();
                  setScreen('cases');
                  setPaused(false);
                }}
              >
                {t('Вернуться к делам')} <Icon name="arrow-right" />
              </button>
              <button
                className="button button-outline-light"
                onClick={restartAttempt}
              >
                {t('Пройти заново')} <Icon name="arrow-right" />
              </button>
            </>
          ) : (
            <>
              <button
                className="button button-primary"
                onClick={() => {
                  clearProgress();
                  setScreen('cases');
                  setPaused(false);
                }}
              >
                {t('Оставить на потом')} <Icon name="arrow-right" />
              </button>
              {difficulty !== 'easy' && (
                <button
                  className="button button-outline-light"
                  onClick={retryEasier}
                >
                  {t('Попробовать легче')} <span>↘</span>
                </button>
              )}
              <button
                className="button button-outline-light solution-reveal-button"
                aria-expanded={showSolution}
                onClick={() => setShowSolution(!showSolution)}
              >
                <svg
                  className="solution-eye-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {showSolution ? (
                    <>
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                      />
                    </>
                  ) : (
                    <>
                      <path d="M3 3l18 18" />
                      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a15.6 15.6 0 0 1-3.1 3.7M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.2-1" />
                      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                    </>
                  )}
                </svg>
                {t(showSolution ? 'Скрыть ответ и разбор' : 'Показать ответ и разбор')}
              </button>
            </>
          )}
        </div>
        <p className="result-footnote">
          Демо-версия: результат пока не сохраняется в онлайн-профиль.
        </p>
      </main>
    </div>
  );
}
