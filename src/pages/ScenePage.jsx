/** Первый этап расследования: выбор стартовой зацепки. */
export default function ScenePage({ header, progress, selectedCase, branches, branchChoice, playMode, launchVote, setBranchChoice, caseVariant, people, acknowledgeBranch }) {
  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page">
        {progress('scene')}
        <div className="game-title-row"><div><div className="eyebrow dark-eyebrow">МЕСТО ПРОИСШЕСТВИЯ · {selectedCase.incidentTime}</div><h1 className="game-heading">{selectedCase.sceneTitle}</h1><p className="page-lede">{selectedCase.sceneLead}</p></div><div className="case-file-badge"><span>ДЕЛО {selectedCase.number}</span><b>АКТИВНО</b></div></div>
        <div className="scene-banner">
          <div className="scene-art"><div className="scene-spotlight" /><div className="scene-case"><span>{selectedCase.objectSymbol}</span></div><div className="scene-silhouettes"><i /><i /><i /><i /></div><span className="scene-time">{selectedCase.interval}</span></div>
          <div className="scene-copy"><span className="section-kicker">ПЕРВАЯ ЗАДАЧА</span><h2>С чего начнём?</h2><p>Выбери первое действие. Оно откроет отдельную сцену, затем ты сможешь изучить остальные материалы.</p></div>
        </div>
        {!branchChoice ? <div className="branch-grid">
          {branches.map((branch) => <button key={branch.id} className="branch-card" onClick={() => playMode === 'team' ? launchVote('branch', 'С чего команда начнёт расследование?', branches.map((item) => ({ id: item.id, label: item.title }))) : setBranchChoice(branch.id)}><span className="branch-icon">{branch.icon}</span><span className="branch-copy"><strong>{branch.title}</strong><small>{branch.subtitle}</small></span><span className="branch-arrow">↗</span></button>)}
        </div> : <div className="branch-result">
          <div className="branch-result-mark">✓</div><div><span className="section-kicker">ПЕРВЫЙ ШАГ · {branches.find((item) => item.id === branchChoice)?.title.toUpperCase()}</span><h2>{branches.find((item) => item.id === branchChoice)?.resultTitle}</h2><p>{branches.find((item) => item.id === branchChoice)?.result}</p><small>{branches.find((item) => item.id === branchChoice)?.detail}</small></div>
          <div className="branch-followup"><span className="section-kicker">ОТКРЫТАЯ ЗАЦЕПКА</span><strong>{caseVariant.branchLeads[branchChoice]?.title}</strong><p>{people.find((person) => person.id === caseVariant.branchLeads[branchChoice]?.personId)?.name} может прояснить этот след.</p></div>
          <button className="button button-dark" onClick={acknowledgeBranch}>Записать зацепку и поговорить <span>→</span></button>
        </div>}
        <div className="game-footnote"><span>◈</span> Ты можешь вернуться к уже открытым материалам на любом этапе расследования.</div>
      </main>
    </div>
  );
}
