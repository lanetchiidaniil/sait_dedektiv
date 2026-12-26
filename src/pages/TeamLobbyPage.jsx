import Icon from '../components/Icon.jsx';

/** Комната ожидания: приглашение, участники и старт игры лидером. */
export default function TeamLobbyPage({
  header,
  teamRoom,
  cases,
  selectedCase,
  difficulties,
  teamMembers,
  teamIsLeader,
  teamBusy,
  startRoomGame,
  teamError,
  leaveRoom,
  t = (text) => text,
}) {
  return (
    <div className="page page-paper">
      {header(true)}
      <main className="flow-page narrow-page team-lobby-page">
        <div className="eyebrow dark-eyebrow">{t('КОМНАТА ОЖИДАНИЯ')}</div>
        <h1 className="page-heading">
          {t('Соберите')}
          <br />
          <em>{t('команду.')}</em>
        </h1>
        <p className="page-lede">
          {t('Поделись кодом с участниками. Когда все будут готовы, лидер начнёт расследование.')}
        </p>
        <div className="team-code-card">
          <span>{t('КОД ПРИГЛАШЕНИЯ · ОДНОРАЗОВЫЙ')}</span>
          <strong>{teamRoom?.room?.code}</strong>
          <button onClick={() => navigator.clipboard?.writeText(teamRoom?.room?.code || '')}>
            {t('Скопировать код')}
          </button>
        </div>
        <div className="team-lobby-meta">
          <span>
            {t('Дело')}{' '}
            <b>
              {t(
                cases.find((item) => item.id === teamRoom?.room?.case_id)?.title ||
                  selectedCase.title,
              )}
            </b>
          </span>
          <span>
            {t('Сложность')}{' '}
            <b>{t(difficulties.find((item) => item.id === teamRoom?.room?.difficulty)?.title)}</b>
          </span>
          <span>
            {t('Участники')} <b>{teamMembers.length} / 8</b>
          </span>
        </div>
        <section className="team-roster">
          <div className="team-roster-heading">
            <span className="section-kicker">{t('СОСТАВ КОМАНДЫ')}</span>
            <span>
              {t('Игроков:')} {teamMembers.length}
            </span>
          </div>
          {teamMembers.map((member) => (
            <div
              className="team-roster-row"
              key={member.user_id}
            >
              <span className="team-roster-avatar">
                {member.nickname.slice(0, 1).toUpperCase()}
              </span>
              <strong>{member.nickname}</strong>
              {member.is_leader && <span className="team-leader-tag">{t('ЛИДЕР')}</span>}
            </div>
          ))}
        </section>
        {teamIsLeader ? (
          <button
            className="button button-dark button-large full-button"
            disabled={teamBusy || teamMembers.length < 2}
            onClick={startRoomGame}
          >
            {t(teamMembers.length < 2 ? 'Ждём второго участника' : 'Начать расследование')}{' '}
            <Icon name="arrow-right" />
          </button>
        ) : (
          <div className="info-note">
            <Icon
              name="info"
              size={16}
            />
            <p>
              {t(
                'Лидер начнёт игру, когда команда будет готова. Дело можно будет изучать самостоятельно, а важные решения команда примет голосованием.',
              )}
            </p>
          </div>
        )}
        {teamError && <div className="error-note">{teamError}</div>}
        <button
          className="text-button team-leave"
          onClick={leaveRoom}
        >
          {t('Покинуть комнату')}
        </button>
      </main>
    </div>
  );
}
