import Icon from '../components/Icon.jsx';

/** Первый этап расследования: выбор стартовой зацепки. */
export default function ScenePage({
  header,
  progress,
  selectedCase,
  branches,
  branchChoice,
  playMode,
  launchVote,
  setBranchChoice,
  caseVariant,
  people,
  acknowledgeBranch,
  t = (text) => text,
}) {
  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page">
        {progress('scene')}
        <div className="game-title-row scene-title-row">
          <div>
            <div className="eyebrow dark-eyebrow">
              {t('МЕСТО ПРОИСШЕСТВИЯ')} · {selectedCase.incidentTime}
            </div>
            <h1 className="game-heading">{t(selectedCase.sceneTitle)}</h1>
            <p className="page-lede">{t(selectedCase.sceneLead)}</p>
          </div>
          <div className="case-file-badge">
            <span>
              {t('ДЕЛО')} {selectedCase.number}
            </span>
            <b>{t('АКТИВНО')}</b>
          </div>
        </div>
        <div className="scene-banner">
          <div className="scene-art">
            <div className="scene-spotlight" />
            <div className="scene-case">
              <span>{selectedCase.objectSymbol}</span>
            </div>
            <div className="scene-silhouettes">
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="scene-time">{selectedCase.interval}</span>
          </div>
          <div className="scene-copy">
            <span className="section-kicker">{t('ПЕРВАЯ ЗАДАЧА')}</span>
            <h2>{t('С чего начнём?')}</h2>
            <p>
              {t(
                'Выбери первое действие. Оно откроет отдельную сцену, затем ты сможешь изучить остальные материалы.',
              )}
            </p>
          </div>
        </div>
        {!branchChoice ? (
          <div className="branch-grid">
            {branches.map((branch) => (
              <button
                key={branch.id}
                className="branch-card"
                onClick={() =>
                  playMode === 'team'
                    ? launchVote(
                        'branch',
                        t('С чего команда начнёт расследование?'),
                        branches.map((item) => ({ id: item.id, label: t(item.title) })),
                      )
                    : setBranchChoice(branch.id)
                }
              >
                <span className="branch-icon">{branch.icon}</span>
                <span className="branch-copy">
                  <strong>{t(branch.title)}</strong>
                  <small>{t(branch.subtitle)}</small>
                </span>
                <span className="branch-arrow">
                  <Icon name="arrow-right" />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="branch-result">
            <div className="branch-result-mark">✓</div>
            <div>
              <span className="section-kicker">
                {t('ПЕРВЫЙ ШАГ')} ·{' '}
                {t(branches.find((item) => item.id === branchChoice)?.title).toUpperCase()}
              </span>
              <h2>{t(branches.find((item) => item.id === branchChoice)?.resultTitle)}</h2>
              <p>{t(branches.find((item) => item.id === branchChoice)?.result)}</p>
              <small>{t(branches.find((item) => item.id === branchChoice)?.detail)}</small>
            </div>
            <div className="branch-followup">
              <span className="section-kicker">{t('ОТКРЫТАЯ ЗАЦЕПКА')}</span>
              <strong>{t(caseVariant.branchLeads[branchChoice]?.title)}</strong>
              <p>
                {
                  people.find(
                    (person) => person.id === caseVariant.branchLeads[branchChoice]?.personId,
                  )?.name
                }{' '}
                {t('может прояснить этот след.')}
              </p>
            </div>
            <button
              className="button button-dark"
              onClick={acknowledgeBranch}
            >
              {t('Записать зацепку и поговорить')} <Icon name="arrow-right" />
            </button>
          </div>
        )}
        <div className="game-footnote">
          <span>◈</span>{' '}
          {t('Ты можешь вернуться к уже открытым материалам на любом этапе расследования.')}
        </div>
      </main>
    </div>
  );
}
