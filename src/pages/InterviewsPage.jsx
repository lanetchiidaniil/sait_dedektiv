import Avatar from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';

/** Допросы: выбор свидетеля, изучение его профиля и раскрытие тем показаний. */
export default function InterviewsPage({
  header,
  progress,
  interviewNote,
  caseVariant,
  hardFollowup,
  followupAnswered,
  followupEvidenceStudied,
  branchChoice,
  activePerson,
  revealedTopics,
  selectedTopics,
  savedStatementIds,
  activePeopleTab,
  witnesses,
  suspects,
  interviewedWitnesses,
  personCard,
  setActivePeopleTab,
  setSelectedPerson,
  setActiveEvidence,
  setShowEvidence,
  setShowNotebook,
  playMode,
  launchVote,
  revealTopic,
  selectTopic,
  saveStatement,
  setScreen,
  allWitnessesInterviewed,
  canProceedToEvidence,
  strictInterviews,
  interviewTopicCount,
  interviewTopicTotal,
  t = (text) => text,
}) {
  const branchLead = caseVariant.branchLeads?.[branchChoice];
  const currentTopics = activePerson.topics.map((topic, index) => {
    const variantTopic = caseVariant.topics?.[activePerson.id]?.[index] || {};
    const openingLead =
      branchLead?.personId === activePerson.id && branchLead.topicIndex === index ? branchLead : {};
    return { ...topic, ...variantTopic, ...openingLead };
  });
  const currentRevealed = revealedTopics[activePerson.id] || [];
  const savedTopicIndex = selectedTopics[activePerson.id];
  const currentTopicIndex = currentRevealed.includes(savedTopicIndex)
    ? savedTopicIndex
    : currentRevealed.at(-1);
  const currentTopicPosition = currentRevealed.indexOf(currentTopicIndex);
  const currentTopic = currentTopicIndex === undefined ? null : currentTopics[currentTopicIndex];
  const currentStatementSaved =
    currentTopicIndex !== undefined &&
    savedStatementIds.includes(`testimony-${activePerson.id}-${currentTopicIndex}`);
  const activeGroup = activePeopleTab === 'witness' ? witnesses : suspects;

  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page">
        {progress('interviews')}
        <div className="game-title-row interviews-title-row">
          <div>
            <div className="eyebrow dark-eyebrow">{t('ЭТАП 02 · ПОКАЗАНИЯ')}</div>
            <h1 className="game-heading">{t('Сначала — люди.')}</h1>
            <p className="page-lede">
              {t(
                'Выбери персонажа и задай ему вопрос. Одежда каждого указана на момент происшествия.',
              )}
            </p>
          </div>
          <div className="interview-counter">
            <b>
              {interviewedWitnesses}
              <small> / {witnesses.length}</small>
            </b>
            <span>
              {t('СВИДЕТЕЛЕЙ')} {t('ОПРОШЕНО')}
            </span>
          </div>
        </div>
        {hardFollowup && (
          <div className="hard-followup-notice">
            <div>
              <span className="section-kicker">{t('НОВАЯ ЗАЦЕПКА')}</span>
              <strong>{t('Первая версия не подтвердилась.')}</strong>
              <p>
                {t(
                  'Следствие получило дополнительный материал и уточняющий вопрос. Перед новой попыткой изучи оба.',
                )}
              </p>
              <small>
                {t('Новый вопрос')}: {t(hardFollowup.interview.question)} · {t('Новый материал')}:{' '}
                {t(hardFollowup.evidence.title)}
              </small>
              <small>
                {t('Уточняющий вопрос')}: {followupAnswered ? '✓' : '○'} ·{' '}
                {t('Дополнительный материал')}: {followupEvidenceStudied ? '✓' : '○'}
              </small>
            </div>
            <div className="hard-followup-actions">
              <button
                className="button button-quiet"
                onClick={() => {
                  setActivePeopleTab(hardFollowup.personKind);
                  setSelectedPerson(hardFollowup.personId);
                }}
              >
                {t('Открыть уточняющий допрос')}
              </button>
              <button
                className="button button-dark"
                onClick={() => {
                  setActiveEvidence(hardFollowup.evidence.id);
                  setShowEvidence(true);
                  setScreen('evidence');
                }}
              >
                {t('Изучить новый материал')}
              </button>
            </div>
          </div>
        )}
        <div className="interview-layout">
          <aside className="people-panel">
            <div className="people-tabs">
              <button
                className={activePeopleTab === 'witness' ? 'active' : ''}
                onClick={() => {
                  setActivePeopleTab('witness');
                  setSelectedPerson(witnesses[0].id);
                }}
              >
                {t('Свидетели')} <span>{String(witnesses.length).padStart(2, '0')}</span>
              </button>
              <button
                className={activePeopleTab === 'suspect' ? 'active' : ''}
                onClick={() => {
                  setActivePeopleTab('suspect');
                  setSelectedPerson(suspects[0].id);
                }}
              >
                {t('Подозреваемые')} <span>{String(suspects.length).padStart(2, '0')}</span>
              </button>
            </div>
            <div className="people-list">{activeGroup.map(personCard)}</div>
            <div className="people-panel-note">
              <span>i</span> {t(interviewNote)}
            </div>
          </aside>
          <section className="profile-panel">
            <div className="profile-header">
              <Avatar
                person={activePerson}
                large
                masked={!revealedTopics[activePerson.id]?.length}
              />
              <div>
                <span className={`role-tag role-${activePerson.kind}`}>
                  {t(activePerson.kind === 'witness' ? 'СВИДЕТЕЛЬ' : 'ПОДОЗРЕВАЕМЫЙ')}
                </span>
                <h2>{t(activePerson.name)}</h2>
                <p>{t(activePerson.role)}</p>
              </div>
              <button
                className="profile-expand"
                onClick={() => setShowNotebook(true)}
                title={t('Открыть блокнот')}
              >
                ＋
              </button>
            </div>
            <div className="profile-meta">
              <span>
                {activePerson.age} {t('лет')}
              </span>
              <span>{t(activePerson.height)}</span>
              <span>{t(activePerson.weight)}</span>
              <span>{t(activePerson.build)}</span>
            </div>
            <div className="profile-detail">
              <span className="detail-label">{t('ВНЕШНОСТЬ')}</span>
              <p>{t(activePerson.hair)}</p>
            </div>
            <div className="profile-detail outfit-detail">
              <span className="detail-label">{t('ОДЕЖДА ВО ВРЕМЯ СОБЫТИЯ')}</span>
              <p>{t(activePerson.outfit)}</p>
            </div>
            <div className="profile-detail">
              <span className="detail-label">{t('ГДЕ НАХОДИЛСЯ')}</span>
              <p>{t(activePerson.location)}</p>
            </div>
            <div className="question-heading">
              <span className="detail-label">{t('ВОПРОСЫ')}</span>
              <span>{t('Выбери тему для допроса')}</span>
            </div>
            <div className="question-list">
              {currentTopics.map((topic, index) => {
                const asked = currentRevealed.includes(index);
                const selected = currentTopicIndex === index;
                return (
                  <button
                    key={topic.title}
                    className={`question-button${asked ? ' asked' : ''}${selected ? ' selected' : ''}${hardFollowup && topic.title === hardFollowup.interview.question ? ' question-followup' : ''}`}
                    aria-pressed={selected}
                    onClick={() => {
                      if (asked) selectTopic(activePerson, index);
                      else if (playMode === 'team')
                        launchVote(
                          'topic',
                          `Какой вопрос задать: ${activePerson.name}?`,
                          currentTopics.map((item, optionIndex) => ({
                            id: `${activePerson.id}:${optionIndex}`,
                            label: item.title,
                          })),
                          { personId: activePerson.id },
                        );
                      else revealTopic(activePerson, index);
                    }}
                  >
                    <span className="question-number">0{index + 1}</span>
                    <strong>{t(topic.title)}</strong>
                    <Icon name={asked ? 'check' : 'arrow-right'} />
                  </button>
                );
              })}
            </div>
            {currentTopic && (
              <div className="testimony-card">
                <div className="testimony-top">
                  <span className="detail-label">
                    {t('Показания').toUpperCase()} · {currentTopicPosition + 1} /{' '}
                    {currentRevealed.length}
                  </span>
                  <div className="testimony-nav">
                    <button
                      aria-label={t('Предыдущее показание')}
                      title={t('Предыдущее показание')}
                      disabled={currentTopicPosition <= 0}
                      onClick={() =>
                        selectTopic(activePerson, currentRevealed[currentTopicPosition - 1])
                      }
                    >
                      <Icon name="arrow-left" />
                    </button>
                    <span className="evidence-ref">{t(currentTopic.tag)}</span>
                    <button
                      aria-label={t('Следующее показание')}
                      title={t('Следующее показание')}
                      disabled={currentTopicPosition >= currentRevealed.length - 1}
                      onClick={() =>
                        selectTopic(activePerson, currentRevealed[currentTopicPosition + 1])
                      }
                    >
                      <Icon name="arrow-right" />
                    </button>
                  </div>
                </div>
                <blockquote>{t(currentTopic.answer)}</blockquote>
                <button
                  className="save-note-link"
                  disabled={currentStatementSaved}
                  onClick={() => {
                    saveStatement(activePerson, currentTopicIndex);
                    setShowNotebook(true);
                  }}
                >
                  {currentStatementSaved
                    ? t('✓ Уже добавлено')
                    : t('＋ Добавить показание в блокнот')}
                </button>
              </div>
            )}
            {activePerson.kind === 'witness' && (
              <div className="profile-footer">
                <span>
                  {t(
                    revealedTopics[activePerson.id]
                      ? 'Допрос начат'
                      : 'Этот свидетель ещё не опрошен',
                  )}
                </span>
                <span
                  className={revealedTopics[activePerson.id] ? 'status-done' : 'status-pending'}
                >
                  {t(revealedTopics[activePerson.id] ? '● ЗАПИСАНО' : '○ ОЖИДАЕТ')}
                </span>
              </div>
            )}
          </section>
        </div>
        <div className="game-actions">
          <button
            className="text-button"
            onClick={() => setScreen('scene')}
          >
            <Icon name="arrow-left" /> {t('← К месту происшествия').replace(/^←\s*/, '')}
          </button>
          <div className="action-right">
            <button
              className="button button-quiet"
              onClick={() => setShowNotebook(true)}
            >
              <Icon name="notebook" /> {t('Блокнот')}
            </button>
            <button
              className="button button-dark"
              disabled={!canProceedToEvidence}
              onClick={() => setScreen('evidence')}
            >
              {canProceedToEvidence
                ? t('Перейти к уликам')
                : strictInterviews
                  ? `${t('Темы допроса · ')}${interviewTopicCount}/${interviewTopicTotal}`
                  : `${t('Опросить свидетелей · ')}${interviewedWitnesses}/${witnesses.length}`}{' '}
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
