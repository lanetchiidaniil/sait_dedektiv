import Avatar from '../components/Avatar.jsx';

/** Итог расследования и разбор найденных/пропущенных связей. */
export default function ResultPage({ header, caseInfo, selectedCase, difficulty, readSavedBoard, selectedCaseId, teamRoom, currentEvidence, studied, people, caseVariant, branchChoice, outcome, formattedTime, hintCount, awardedNow, stars, showSolution, clearProgress, setScreen, setPaused, restartAttempt, retryEasier, setShowSolution }) {
  const review = caseInfo?.review?.[difficulty];
  const resultBoard = readSavedBoard(selectedCaseId, teamRoom?.self_user_id || 'solo');
  const savedLinks = new Set(resultBoard.threads.map((thread) => [thread.from, thread.to].sort().join('|')));
  const keyEvidence = (review?.keyEvidence || []).map((id) => ({ ...currentEvidence.find((item) => item.id === id), found: studied.includes(id) })).filter((item) => item.id);
  const connectionLabel = (id) => {
    if (id.startsWith('evidence-')) return currentEvidence.find((item) => item.id === id.slice('evidence-'.length))?.title || id;
    const match = id.match(/^testimony-(.+)-(\d+)$/);
    if (!match) return 'Заметка расследования';
    const person = people.find((item) => item.id === match[1]);
    if (!person) return id;
    const index = Number(match[2]);
    const topic = { ...person.topics[index], ...(caseVariant.topics?.[person.id]?.[index] || {}) };
    const lead = caseVariant.branchLeads?.[branchChoice];
    if (lead?.personId === person.id && lead.topicIndex === index) Object.assign(topic, lead);
    return `${person.name}: ${topic.title}`;
  };
  const reviewConnections = (review?.connections || []).map(([from, to]) => ({ from, to, matched: savedLinks.has([from, to].sort().join('|')) }));

  return (
    <div className="page page-dark result-page">
      {header()}
      <main className="result-wrap">
        <div className={`result-seal ${outcome === 'success' ? 'seal-success' : 'seal-failure'}`}>{outcome === 'success' ? '✓' : '×'}</div>
        <span className="eyebrow result-eyebrow">ДЕЛО № {selectedCase.number} · ЗАКРЫТО</span>
        <h1>{outcome === 'success' ? <>Ты нашёл<br /><em>правильный след.</em></> : <>Эта версия<br /><em>не раскрылась.</em></>}</h1>
        {outcome === 'success' ? <p className="result-lede">{caseVariant.solution}</p> : <p className="result-lede">Две версии не подтвердились. Дело можно оставить на потом или начать заново: материалы будут доступны, а решения, таймер и подсказки сбросятся.</p>}
        {outcome === 'success' && <div className="result-stats"><div><span>ВРЕМЯ</span><b>{formattedTime}</b></div><div><span>ПОДСКАЗКИ</span><b>{hintCount} / 3</b></div><div><span>НАГРАДА</span><b className="gold-text">{awardedNow ? `${stars} ★` : 'Уже начислена'}</b></div></div>}
        {(outcome === 'success' || showSolution) && <div className="solution-card"><div className="solution-kicker">ЧТО ПРОИЗОШЛО</div><div className="solution-person"><Avatar person={people.find((person) => person.id === caseVariant.culprit)} /><div><strong>{people.find((person) => person.id === caseVariant.culprit)?.name}</strong><span>{people.find((person) => person.id === caseVariant.culprit)?.role}</span></div></div><p>{caseVariant.solutionDetails}</p></div>}
        {(outcome === 'success' || showSolution) && review && <section className="case-review-card"><div className="review-heading"><span className="solution-kicker">РАЗБОР РАССЛЕДОВАНИЯ</span><h2>Как складывалась версия</h2><p>{outcome === 'success' ? 'Вот какие материалы и связи привели к разгадке.' : 'Посмотри, какие материалы и связи помогли бы прийти к разгадке.'}</p></div><div className="review-evidence-list"><h3>Ключевые материалы</h3>{keyEvidence.map((item) => <div className={`review-evidence-row${item.found ? ' found' : ' missed'}`} key={item.id}><span>{item.found ? '✓' : '○'}</span><div><strong>{item.title}</strong><small>{item.found ? 'Ты изучил эту улику' : 'Эта улика осталась неизученной'}</small></div></div>)}</div><div className="review-connections"><h3>Связи на твоей доске <span>{reviewConnections.filter((item) => item.matched).length} / {reviewConnections.length}</span></h3>{reviewConnections.map((item) => <div className={`review-link-row${item.matched ? ' matched' : ''}`} key={`${item.from}-${item.to}`}><span>{item.matched ? '✓' : '↔'}</span><p>{connectionLabel(item.from)} <b>↔</b> {connectionLabel(item.to)}</p><small>{item.matched ? 'Связь отмечена на доске' : 'Эту связь можно было провести'}</small></div>)}</div><div className="review-red-herring"><span>ЛОЖНЫЕ СЛЕДЫ</span><p>{review.falseLeads}</p></div></section>}
        <div className="result-actions">{outcome === 'success' ? <><button className="button button-primary" onClick={() => { clearProgress(); setScreen('cases'); setPaused(false); }}>Вернуться к делам <span>→</span></button><button className="button button-outline-light" onClick={restartAttempt}>Пройти заново <span>↻</span></button></> : <><button className="button button-primary" onClick={() => { clearProgress(); setScreen('cases'); setPaused(false); }}>Оставить на потом <span>→</span></button>{difficulty !== 'easy' && <button className="button button-outline-light" onClick={retryEasier}>Попробовать легче <span>↘</span></button>}<button className="button button-outline-light" onClick={() => setShowSolution(!showSolution)}>{showSolution ? 'Скрыть разбор' : 'Показать разбор'} <span>⌕</span></button></>}</div>
        <p className="result-footnote">Демо-версия: результат пока не сохраняется в онлайн-профиль.</p>
      </main>
    </div>
  );
}
