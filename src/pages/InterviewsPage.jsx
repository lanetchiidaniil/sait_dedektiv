import Avatar from '../components/Avatar.jsx';

/** Допросы: выбор свидетеля, изучение его профиля и раскрытие тем показаний. */
export default function InterviewsPage({ header, progress, caseVariant, branchChoice, activePerson, revealedTopics, activePeopleTab, witnesses, suspects, interviewedWitnesses, personCard, setActivePeopleTab, setSelectedPerson, setShowNotebook, playMode, launchVote, revealTopic, setNotes, setScreen, allWitnessesInterviewed }) {
  const branchLead = caseVariant.branchLeads?.[branchChoice];
  const currentTopics = activePerson.topics.map((topic, index) => {
    const variantTopic = caseVariant.topics?.[activePerson.id]?.[index] || {};
    const openingLead = branchLead?.personId === activePerson.id && branchLead.topicIndex === index ? branchLead : {};
    return { ...topic, ...variantTopic, ...openingLead };
  });
  const currentRevealed = revealedTopics[activePerson.id] || [];
  const activeGroup = activePeopleTab === 'witness' ? witnesses : suspects;

  return (
    <div className="page page-game">
      {header(true)}
      <main className="game-page">
        {progress('interviews')}
        <div className="game-title-row"><div><div className="eyebrow dark-eyebrow">ЭТАП 02 · ПОКАЗАНИЯ</div><h1 className="game-heading">Сначала — люди.</h1><p className="page-lede">Выбери персонажа и задай ему вопрос. Одежда каждого указана на момент происшествия.</p></div><div className="interview-counter"><b>{interviewedWitnesses}<small> / {witnesses.length}</small></b><span>СВИДЕТЕЛЕЙ<br />ОПРОШЕНО</span></div></div>
        <div className="interview-layout">
          <aside className="people-panel">
            <div className="people-tabs"><button className={activePeopleTab === 'witness' ? 'active' : ''} onClick={() => { setActivePeopleTab('witness'); setSelectedPerson(witnesses[0].id); }}>Свидетели <span>05</span></button><button className={activePeopleTab === 'suspect' ? 'active' : ''} onClick={() => { setActivePeopleTab('suspect'); setSelectedPerson(suspects[0].id); }}>Подозреваемые <span>04</span></button></div>
            <div className="people-list">{activeGroup.map(personCard)}</div>
            <div className="people-panel-note"><span>i</span> Все гости были на показе, но не каждый мог наблюдать за витриной.</div>
          </aside>
          <section className="profile-panel">
            <div className="profile-header"><Avatar person={activePerson} large /><div><span className={`role-tag role-${activePerson.kind}`}>{activePerson.kind === 'witness' ? 'СВИДЕТЕЛЬ' : 'ПОДОЗРЕВАЕМЫЙ'}</span><h2>{activePerson.name}</h2><p>{activePerson.role}</p></div><button className="profile-expand" onClick={() => setShowNotebook(true)} title="Открыть блокнот">＋</button></div>
            <div className="profile-meta"><span>{activePerson.age} лет</span><span>{activePerson.height}</span><span>{activePerson.weight}</span><span>{activePerson.build}</span></div>
            <div className="profile-detail"><span className="detail-label">ВНЕШНОСТЬ</span><p>{activePerson.hair}</p></div>
            <div className="profile-detail outfit-detail"><span className="detail-label">ОДЕЖДА ВО ВРЕМЯ СОБЫТИЯ</span><p>{activePerson.outfit}</p></div>
            <div className="profile-detail"><span className="detail-label">ГДЕ НАХОДИЛСЯ</span><p>{activePerson.location}</p></div>
            <div className="question-heading"><span className="detail-label">ВОПРОСЫ</span><span>Выбери тему для допроса</span></div>
            <div className="question-list">{currentTopics.map((topic, index) => <button key={topic.title} className={`question-button${currentRevealed.includes(index) ? ' asked' : ''}`} onClick={() => playMode === 'team' ? launchVote('topic', `Какой вопрос задать: ${activePerson.name}?`, currentTopics.map((item, optionIndex) => ({ id: `${activePerson.id}:${optionIndex}`, label: item.title })), { personId: activePerson.id }) : revealTopic(activePerson, index)}><span className="question-number">0{index + 1}</span><strong>{topic.title}</strong><span>{currentRevealed.includes(index) ? '✓' : '↗'}</span></button>)}</div>
            {currentRevealed.length > 0 && <div className="testimony-card"><div className="testimony-top"><span className="detail-label">ПОКАЗАНИЯ</span><span className="evidence-ref">{currentTopics[currentRevealed[currentRevealed.length - 1]].tag}</span></div><blockquote>{currentTopics[currentRevealed[currentRevealed.length - 1]].answer}</blockquote><button className="save-note-link" onClick={() => { setNotes((value) => `${value}${value ? '\n\n' : ''}${activePerson.name}: ${currentTopics[currentRevealed[currentRevealed.length - 1]].answer}`); setShowNotebook(true); }}>＋ Добавить показание в блокнот</button></div>}
            {activePerson.kind === 'witness' && <div className="profile-footer"><span>{revealedTopics[activePerson.id] ? 'Допрос начат' : 'Этот свидетель ещё не опрошен'}</span><span className={revealedTopics[activePerson.id] ? 'status-done' : 'status-pending'}>{revealedTopics[activePerson.id] ? '● ЗАПИСАНО' : '○ ОЖИДАЕТ'}</span></div>}
          </section>
        </div>
        <div className="game-actions"><button className="text-button" onClick={() => setScreen('scene')}>← К месту происшествия</button><div className="action-right"><button className="button button-quiet" onClick={() => setShowNotebook(true)}>Блокнот <span>▤</span></button><button className="button button-dark" disabled={!allWitnessesInterviewed} onClick={() => setScreen('evidence')}>{allWitnessesInterviewed ? 'Перейти к уликам' : `Опросить свидетелей · ${interviewedWitnesses}/5`} <span>→</span></button></div></div>
      </main>
    </div>
  );
}
