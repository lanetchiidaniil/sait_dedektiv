import Icon from './Icon.jsx';

export default function EvidenceModal({ activeClue, difficulty, studied, onClose, t }) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose(false);
      }}
    >
      <section
        className="modal-card evidence-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="evidence-title"
      >
        <button
          className="modal-close"
          onClick={() => onClose(false)}
          aria-label={t('Закрыть')}
        >
          <Icon name="x" />
        </button>
        <div className={`modal-evidence-art evidence-visual-${activeClue.id}`}>
          {activeClue.imageUrl ? (
            <img
              className="clue-image"
              src={activeClue.imageUrl}
              alt={activeClue.title}
            />
          ) : activeClue.id.startsWith('clue') ? (
            <div className="generic-clue-art">
              <span>{activeClue.icon}</span>
              <small>{t(activeClue.title)}</small>
            </div>
          ) : activeClue.id === 'photo' ? (
            <div className="photo-large">
              <div className="photo-darkroom">
                <span className="photo-case">✦</span>
                <span className={`photo-person photo-person-${difficulty}`}>
                  <i />
                  <b />
                  <b />
                </span>
              </div>
              <div className={`photo-magnifier photo-magnifier-${difficulty}`}>
                <span>{t('ФРАГМЕНТ ОДЕЖДЫ')}</span>
                <i />
                <i />
              </div>
            </div>
          ) : activeClue.id === 'schedule' ? (
            <div className="schedule-card">
              <span>{t(activeClue.title).toUpperCase()}</span>
              <div>
                <i />
                <b />
                <i />
              </div>
              <small>{t(activeClue.time)}</small>
            </div>
          ) : activeClue.id === 'keys' ? (
            <div className="document-card">
              <span>{t(activeClue.title).toUpperCase()}</span>
              <b>{t('ЖУРНАЛ ДОСТУПА')}</b>
              <small>{t(activeClue.summary)}</small>
            </div>
          ) : activeClue.id === 'case' ? (
            <div className="glass-box glass-box-large">
              <span>✦</span>
            </div>
          ) : activeClue.id === 'corridor' ? (
            <div className="wheel-tracks tracks-large">
              <i />
              <i />
            </div>
          ) : (
            <div className={`bag-shape bag-large bag-shape-${difficulty}`}>
              <span>01</span>
            </div>
          )}
        </div>
        <div className="modal-evidence-copy">
          <span className="section-kicker">
            {t(activeClue.type).toUpperCase()} · {t(activeClue.time)}
          </span>
          <h2 id="evidence-title">{t(activeClue.title)}</h2>
          <p>{t(activeClue.details)}</p>
          {difficulty === 'easy' && (
            <div className="clue-insight insight-visible">
              <span>{t('НАБЛЮДЕНИЕ')}</span>
              <p>{t(activeClue.conclusion)}</p>
            </div>
          )}
          {difficulty === 'easy' && (
            <span className="easy-assist">{t('ДЕТАЛЬ ВЫДЕЛЕНА ДЛЯ ЛЁГКОГО УРОВНЯ')}</span>
          )}
        </div>
        <div className="modal-footer">
          <span>
            {t(studied.includes(activeClue.id) ? 'Улика изучена' : 'Запиши улику в материалы')}
          </span>
          <button
            className="button button-dark"
            onClick={() => onClose(true)}
          >
            {t(studied.includes(activeClue.id) ? 'Закрыть' : 'Записать в материалы')}{' '}
            <Icon name="arrow-right" />
          </button>
        </div>
      </section>
    </div>
  );
}
