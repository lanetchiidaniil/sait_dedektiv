import Icon from './Icon.jsx';
import './NotebookModal.css';

export default function NotebookModal({
  notes,
  setNotes,
  savedStatements,
  setSavedStatements,
  onClose,
  t,
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="modal-card notebook-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notebook-title"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label={t('Закрыть')}
        >
          <Icon name="x" />
        </button>
        <span className="section-kicker">{t('ЛИЧНЫЕ ЗАМЕТКИ')}</span>
        <h2 id="notebook-title">{t('Блокнот расследования')}</h2>
        <p>{t('Записывай наблюдения и версии своими словами. Блокнот виден только тебе.')}</p>
        <label className="notebook-free-notes">
          <span>{t('МОИ ЗАПИСИ')}</span>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder={t('Например: время отключения не совпадает с планом…')}
          />
        </label>
        {savedStatements.length > 0 && (
          <section className="notebook-statements">
            <h3>{t('Сохранённые показания')}</h3>
            {savedStatements.map((entry) => (
              <article key={entry.id}>
                <div>
                  <strong>{t(entry.title)}</strong>
                  <p>{t(entry.body)}</p>
                </div>
                <button
                  aria-label={`${t('Удалить')} ${t(entry.title)} ${t('из блокнота')}`}
                  title={t('Удалить из блокнота')}
                  onClick={() =>
                    setSavedStatements((current) => current.filter((item) => item.id !== entry.id))
                  }
                >
                  <Icon
                    name="x"
                    size={14}
                  />
                </button>
              </article>
            ))}
          </section>
        )}
        <div className="modal-footer">
          <span>{t('Сохраняется вместе с прогрессом расследования')}</span>
          <button
            className="button button-dark"
            onClick={onClose}
          >
            {t('Готово')}
          </button>
        </div>
      </section>
    </div>
  );
}
