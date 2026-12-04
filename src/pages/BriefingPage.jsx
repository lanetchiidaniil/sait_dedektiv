/** Краткая вводная по делу перед соло-прохождением или созданием команды. */
export default function BriefingPage({ header, selectedCase, selectedDifficulty, setScreen, startSoloAttempt, setPlayMode, beginTeamFlow }) {
  return (
    <div className="page page-dark briefing-page">
      {header()}
      <main className="briefing-layout">
        <div className="briefing-main">
          <button className="back-link back-light" onClick={() => setScreen('cases')}>← К списку дел</button>
          <div className="eyebrow"><span className="eyebrow-line" /> ДЕЛО № {selectedCase.number} · {selectedCase.location.toUpperCase()}</div>
          <h1 className="briefing-title">{selectedCase.title.split(' ').slice(0, -1).join(' ')}<br /><em>{selectedCase.title.split(' ').slice(-1)}.</em></h1>
          <p className="briefing-lede">{selectedCase.summary}</p>
          <div className="briefing-chips"><span>{selectedCase.category}</span><span>СОЛО ИЛИ КОМАНДА</span><span>{selectedDifficulty.title.toUpperCase()}</span></div>
          <div className="briefing-mode-actions">
            <button className="button button-primary button-large" onClick={startSoloAttempt}>Играть одному <span>↗</span></button>
            <button className="button button-outline-light button-large" onClick={() => { setPlayMode('team'); beginTeamFlow('create'); }}>Создать команду <span>♧</span></button>
          </div>
        </div>
        <aside className="briefing-side">
          <div className="case-object"><div className="object-glow" /><div className="object-compass">{selectedCase.objectSymbol}</div><span className="object-caption">ОБЪЕКТ № {selectedCase.number}<br /><b>{selectedCase.objectLabel}</b></span></div>
          <div className="briefing-stats"><div><b>{selectedCase.guests}</b><span>{selectedCase.countLabel || 'гостей в зале'}</span></div><div><b>{selectedCase.blackout}<span>с</span></b><span>{selectedCase.pauseLabel || 'темноты'}</span></div><div><b>{String(selectedCase.peopleCount).padStart(2, '0')}</b><span>персонажей</span></div></div>
          <div className="briefing-warning"><span>!</span><p>Это демо-прохождение без аккаунта: таймер работает во время дела, а онлайн-рейтинг пока не подключён.</p></div>
        </aside>
      </main>
      <footer className="site-footer"><span>ДЕЛО № {selectedCase.number}</span><span>{selectedCase.title.toUpperCase()}</span></footer>
    </div>
  );
}
