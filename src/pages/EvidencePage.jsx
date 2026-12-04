/** Галерея улик и переход от изучения материалов к версии обвинения. */
export default function EvidencePage({ header, progress, studied, evidence, selectedDifficulty, currentEvidence, difficulty, setActiveEvidence, setShowEvidence, setScreen, setShowNotebook, allEvidenceStudied }) {
  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page">
        {progress('evidence')}
        <div className="game-title-row"><div><div className="eyebrow dark-eyebrow">ЭТАП 03 · АНАЛИЗ</div><h1 className="game-heading">Улики не лгут.</h1><p className="page-lede">Изучи каждый материал, затем сопоставь его с показаниями и карточками персонажей.</p></div><div className="interview-counter"><b>{studied.length}<small> / {evidence.length}</small></b><span>МАТЕРИАЛОВ<br />ИЗУЧЕНО</span></div></div>
        <div className="evidence-intro"><span className="evidence-intro-icon">⌑</span><p><strong>Материалы дела</strong><br />Некоторые связи становятся заметны только при сравнении нескольких улик. Нажми на карточку, чтобы изучить её.</p><span className="difficulty-chip">{selectedDifficulty.title.toUpperCase()}</span></div>
        <div className="evidence-grid">{currentEvidence.map((item, index) => <button key={item.id} className={`evidence-card${studied.includes(item.id) ? ' studied' : ''}`} onClick={() => { setActiveEvidence(item.id); setShowEvidence(true); }}>
          <div className={`evidence-visual evidence-visual-${item.id}`}><span className="evidence-visual-mark">{item.icon}</span><span className="evidence-visual-index">0{index + 1}</span>{item.id === 'photo' && <div className={`photo-silhouette photo-silhouette-${difficulty}`}><i /><b /><b /></div>}{item.id === 'schedule' && <div className="mini-timeline"><i /><i /><i /></div>}{item.id === 'keys' && <div className="key-shape">⌘</div>}{item.id === 'case' && <div className="glass-box"><span>✦</span></div>}{item.id === 'corridor' && <div className="wheel-tracks"><i /><i /></div>}{item.id === 'bag' && <div className={`bag-shape bag-shape-${difficulty}`}><span>01</span></div>}</div>
          <div className="evidence-card-copy"><div className="evidence-card-top"><span>{item.type.toUpperCase()}</span><span>{item.time}</span></div><h3>{item.title}</h3><p>{item.summary}</p><div className="evidence-card-bottom"><span>{studied.includes(item.id) ? 'ИЗУЧЕНО ✓' : 'НАЖМИ, ЧТОБЫ ИЗУЧИТЬ'}</span><b>↗</b></div></div>
        </button>)}</div>
        <div className="game-actions"><button className="text-button" onClick={() => setScreen('interviews')}>← Вернуться к показаниям</button><div className="action-right"><button className="button button-quiet" onClick={() => setShowNotebook(true)}>Блокнот <span>▤</span></button><button className="button button-dark" disabled={!allEvidenceStudied} onClick={() => setScreen('accusation')}>{allEvidenceStudied ? 'Собрать версию' : `Изучить улики · ${studied.length}/6`} <span>→</span></button></div></div>
      </main>
    </div>
  );
}
