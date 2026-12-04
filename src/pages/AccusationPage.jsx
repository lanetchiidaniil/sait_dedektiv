import Avatar from '../components/Avatar.jsx';

/** Финальный игровой этап: выбор подозреваемого и обоснования. */
export default function AccusationPage({ header, progress, selectedCase, selectedDifficulty, attempts, suspects, accused, setAccused, setReason, setAccusationError, reasons, reason, accusationError, setScreen, playMode, submitAccusation }) {
  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page accusation-page">
        {progress('accusation')}
        <div className="eyebrow dark-eyebrow">ФИНАЛЬНЫЙ ЭТАП · ВЕРСИЯ СЛЕДСТВИЯ</div>
        <h1 className="game-heading">Назови виновного.</h1>
        <p className="page-lede">Выбери подозреваемого и объясни, как он совершил преступление.</p>
        <div className="attempt-badges"><span className={attempts === 0 ? 'attempt-active' : 'attempt-used'}>ПОПЫТКА 01 {attempts > 0 ? '· ИСПОЛЬЗОВАНА' : '· ДОСТУПНА'}</span><span className={attempts === 0 ? '' : 'attempt-active'}>ПОПЫТКА 02 {attempts > 1 ? '· ИСПОЛЬЗОВАНА' : '· ДОСТУПНА'}</span></div>
        <div className="accusation-grid">{suspects.map((person) => <button key={person.id} className={`accuse-card${accused === person.id ? ' selected' : ''}`} onClick={() => { setAccused(person.id); setReason(''); setAccusationError(''); }}><Avatar person={person} /><strong>{person.name}</strong><small>{person.role}</small><span className="accuse-select">{accused === person.id ? 'ВЫБРАН' : 'ВЫБРАТЬ'}</span></button>)}</div>
        {accused && <div className="reason-panel"><div className="reason-panel-heading"><span className="section-kicker">ОБОСНОВАНИЕ</span><h2>Как это произошло?</h2><p>Выбери версию, которая лучше всего объясняет улики.</p></div><div className="reason-list">{reasons.filter((item) => item.suspect === accused).map((item) => <button key={item.id} className={`reason-option${reason === item.id ? ' selected' : ''}`} onClick={() => { setReason(item.id); setAccusationError(''); }}><span>{reason === item.id ? '●' : '○'}</span>{item.text}</button>)}</div></div>}
        {accusationError && <div className="error-note">{accusationError}</div>}
        <div className="game-actions"><button className="text-button" onClick={() => setScreen('evidence')}>← Вернуться к уликам</button><button className="button button-dark" onClick={submitAccusation}>{playMode === 'team' ? 'Вынести на голосование' : 'Предъявить обвинение'} <span>→</span></button></div>
      </main>
    </div>
  );
}
