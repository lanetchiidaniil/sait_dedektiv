export default function ProgressTrack({ active, t }) {
  return (
    <div className="progress-track">
      {[
        ['scene', t('Осмотр')],
        ['interviews', t('Допросы')],
        ['evidence', t('Улики')],
        ['accusation', t('Обвинение')],
      ].map(([id, label], index) => {
        const reached =
          ['scene', 'interviews', 'evidence', 'accusation', 'result'].indexOf(active) >=
          ['scene', 'interviews', 'evidence', 'accusation', 'result'].indexOf(id);
        return (
          <div
            className={`progress-step${active === id ? ' current' : ''}${reached ? ' reached' : ''}`}
            key={id}
          >
            <span className="progress-number">{index + 1}</span>
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}
