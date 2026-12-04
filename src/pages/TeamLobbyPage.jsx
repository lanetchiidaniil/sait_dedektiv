/** Комната ожидания: приглашение, участники и старт игры лидером. */
export default function TeamLobbyPage({ header, teamRoom, cases, selectedCase, difficulties, teamMembers, teamIsLeader, teamBusy, startRoomGame, teamError, leaveRoom }) {
  return (
    <div className="page page-paper">
      {header(true)}
      <main className="flow-page narrow-page team-lobby-page">
        <div className="eyebrow dark-eyebrow">КОМНАТА ОЖИДАНИЯ</div>
        <h1 className="page-heading">Соберите<br /><em>команду.</em></h1>
        <p className="page-lede">Поделись кодом с участниками. Когда все будут готовы, лидер начнёт расследование.</p>
        <div className="team-code-card"><span>КОД ПРИГЛАШЕНИЯ · ОДНОРАЗОВЫЙ</span><strong>{teamRoom?.room?.code}</strong><button onClick={() => navigator.clipboard?.writeText(teamRoom?.room?.code || '')}>Скопировать код</button></div>
        <div className="team-lobby-meta"><span>Дело <b>{cases.find((item) => item.id === teamRoom?.room?.case_id)?.title || selectedCase.title}</b></span><span>Сложность <b>{difficulties.find((item) => item.id === teamRoom?.room?.difficulty)?.title}</b></span><span>Участники <b>{teamMembers.length} / 8</b></span></div>
        <section className="team-roster"><div className="team-roster-heading"><span className="section-kicker">СОСТАВ КОМАНДЫ</span><span>Игроков: {teamMembers.length}</span></div>{teamMembers.map((member) => <div className="team-roster-row" key={member.user_id}><span className="team-roster-avatar">{member.nickname.slice(0, 1).toUpperCase()}</span><strong>{member.nickname}</strong>{member.is_leader && <span className="team-leader-tag">ЛИДЕР</span>}</div>)}</section>
        {teamIsLeader ? <button className="button button-dark button-large full-button" disabled={teamBusy || teamMembers.length < 2} onClick={startRoomGame}>{teamMembers.length < 2 ? 'Ждём второго участника' : 'Начать расследование'} <span>→</span></button> : <div className="info-note"><span>i</span><p>Лидер начнёт игру, когда команда будет готова. Дело можно будет изучать самостоятельно, а важные решения команда примет голосованием.</p></div>}
        {teamError && <div className="error-note">{teamError}</div>}
        <button className="text-button team-leave" onClick={leaveRoom}>Покинуть комнату</button>
      </main>
    </div>
  );
}
