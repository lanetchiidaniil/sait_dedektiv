import { useEffect } from 'react';

export default function EventTimeline({ open, onClose, title, events }) {
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);

  if (!open) return null;
  return <div className="timeline-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="timeline-modal" role="dialog" aria-modal="true" aria-labelledby="timeline-title">
      <header className="feature-modal-header"><div><span className="section-kicker">МАТЕРИАЛЫ РАССЛЕДОВАНИЯ</span><h2 id="timeline-title">Хронология событий</h2><p>{title}</p></div><button className="modal-close" onClick={onClose} aria-label="Закрыть хронологию">×</button></header>
      <div className="timeline-table-wrap"><table className="timeline-table"><thead><tr><th scope="col">Время</th><th scope="col">Что происходило</th></tr></thead><tbody>
        {events.length === 0 ? <tr><td colSpan="2" className="timeline-empty">Здесь появятся события, когда ты изучишь улики или откроешь показания.</td></tr> : events.map((event) => <tr key={event.id}><td className="timeline-time">{event.time}</td><td><strong>{event.title}</strong><p>{event.detail}</p><small>{event.source}</small></td></tr>)}
      </tbody></table></div>
      <footer className="feature-modal-footer"><span>Открыто записей: {events.length}</span><button className="button button-dark" onClick={onClose}>Вернуться к делу</button></footer>
    </section>
  </div>;
}
