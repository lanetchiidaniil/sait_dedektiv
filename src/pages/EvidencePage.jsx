import Icon from '../components/Icon.jsx';

/** Галерея улик и переход от изучения материалов к версии обвинения. */
export default function EvidencePage({
  header,
  progress,
  studied,
  evidence,
  selectedDifficulty,
  currentEvidence,
  difficulty,
  setActiveEvidence,
  setShowEvidence,
  setScreen,
  setShowNotebook,
  allEvidenceStudied,
  t = (text) => text,
}) {
  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page">
        {progress('evidence')}
        <div className="game-title-row evidence-title-row">
          <div>
            <div className="eyebrow dark-eyebrow">{t('ЭТАП 03 · АНАЛИЗ')}</div>
            <h1 className="game-heading">{t('Улики не лгут.')}</h1>
            <p className="page-lede">
              {t(
                'Изучи каждый материал, затем сопоставь его с показаниями и карточками персонажей.',
              )}
            </p>
          </div>
          <div className="interview-counter">
            <b>
              {studied.length}
              <small> / {evidence.length}</small>
            </b>
            <span>
              {t('МАТЕРИАЛОВ')}
              <br />
              {t('ИЗУЧЕНО')}
            </span>
          </div>
        </div>
        <div className="evidence-intro">
          <span className="evidence-intro-icon">
            <Icon
              name="info"
              size={19}
            />
          </span>
          <p>
            <strong>{t('Материалы дела')}</strong>
            <br />
            {t(
              'Некоторые связи становятся заметны только при сравнении нескольких улик. Нажми на карточку, чтобы изучить её.',
            )}
          </p>
          <span className="difficulty-chip">{t(selectedDifficulty.title).toUpperCase()}</span>
        </div>
        <div className="evidence-grid">
          {currentEvidence.map((item, index) => (
            <button
              key={item.id}
              className={`evidence-card${studied.includes(item.id) ? ' studied' : ''}`}
              onClick={() => {
                setActiveEvidence(item.id);
                setShowEvidence(true);
              }}
            >
              <div className={`evidence-visual evidence-visual-${item.id}`}>
                {item.imageUrl && (
                  <img
                    className="evidence-upload-image"
                    src={item.imageUrl}
                    alt=""
                  />
                )}
                <span className="evidence-visual-mark">{item.icon}</span>
                <span className="evidence-visual-index">0{index + 1}</span>
                {item.id === 'photo' && (
                  <div className={`photo-silhouette photo-silhouette-${difficulty}`}>
                    <i />
                    <b />
                    <b />
                  </div>
                )}
                {item.id === 'schedule' && (
                  <div className="mini-timeline">
                    <i />
                    <i />
                    <i />
                  </div>
                )}
                {item.id === 'keys' && <div className="key-shape">⌘</div>}
                {item.id === 'case' && (
                  <div className="glass-box">
                    <span>✦</span>
                  </div>
                )}
                {item.id === 'corridor' && (
                  <div className="wheel-tracks">
                    <i />
                    <i />
                  </div>
                )}
                {item.id === 'bag' && (
                  <div className={`bag-shape bag-shape-${difficulty}`}>
                    <span>01</span>
                  </div>
                )}
              </div>
              <div className="evidence-card-copy">
                <div className="evidence-card-top">
                  <span>{t(item.type).toUpperCase()}</span>
                  <span>{t(item.time)}</span>
                </div>
                <h3>{t(item.title)}</h3>
                <p>{t(item.summary)}</p>
                <div className="evidence-card-bottom">
                  <span>{t(studied.includes(item.id) ? 'ИЗУЧЕНО ✓' : 'НАЖМИ, ЧТОБЫ ИЗУЧИТЬ')}</span>
                  <Icon name="arrow-right" />
                </div>
              </div>
            </button>
          ))}
        </div>
        <div className="game-actions">
          <button
            className="text-button"
            onClick={() => setScreen('interviews')}
          >
            <Icon name="arrow-left" /> {t('← Вернуться к показаниям').replace(/^←\s*/, '')}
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
              disabled={!allEvidenceStudied}
              onClick={() => setScreen('accusation')}
            >
              {allEvidenceStudied
                ? t('Собрать версию')
                : `${t('Изучить улики · ')}${studied.length}/${evidence.length}`}{' '}
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
