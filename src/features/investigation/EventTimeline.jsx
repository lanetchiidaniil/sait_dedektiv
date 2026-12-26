import Icon from '../../components/Icon.jsx';
import { useEffect } from 'react';

export default function EventTimeline({ open, onClose, title, events, t = (text) => text }) {
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="timeline-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="timeline-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="timeline-title"
      >
        <header className="feature-modal-header">
          <div>
            <span className="section-kicker">{t('МАТЕРИАЛЫ РАССЛЕДОВАНИЯ')}</span>
            <h2 id="timeline-title">{t('Хронология событий')}</h2>
            <p>{title}</p>
          </div>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label={t('Закрыть хронологию')}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className="timeline-table-wrap">
          <table className="timeline-table">
            <thead>
              <tr>
                <th scope="col">{t('Время')}</th>
                <th scope="col">{t('Что происходило')}</th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 ? (
                <tr>
                  <td
                    colSpan="2"
                    className="timeline-empty"
                  >
                    {t('Здесь появятся события, когда ты изучишь улики или откроешь показания.')}
                  </td>
                </tr>
              ) : (
                events.map((event) => (
                  <tr key={event.id}>
                    <td className="timeline-time">{t(event.time)}</td>
                    <td>
                      <strong>{event.title}</strong>
                      <p>{event.detail}</p>
                      <small>{event.source}</small>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <footer className="feature-modal-footer">
          <span>
            {t('Открыто записей: ')}
            {events.length}
          </span>
          <button
            className="button button-dark"
            onClick={onClose}
          >
            {t('Вернуться к делу')}
          </button>
        </footer>
      </section>
    </div>
  );
}
