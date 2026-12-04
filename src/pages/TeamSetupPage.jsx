/** Настройка команды: создание комнаты или вход по одноразовому коду. */
export default function TeamSetupPage({ header, setScreen, teamIntent, selectedCase, selectedDifficulty, teamNickname, setTeamNickname, teamBusy, createRoom, teamCodeInput, setTeamCodeInput, joinRoom, teamBackendConfigured, teamError }) {
  return (
    <div className="page page-paper">
      {header(true)}
      <main className="flow-page narrow-page team-setup-page">
        <button className="back-link" onClick={() => setScreen(teamIntent === 'create' ? 'briefing' : 'home')}>← Назад</button>
        <div className="eyebrow dark-eyebrow">КОМАНДНОЕ РАССЛЕДОВАНИЕ</div>
        <h1 className="page-heading">Дело раскрывают<br /><em>вместе.</em></h1>
        <p className="page-lede">Гости могут присоединиться без аккаунта. Код комнаты действует только для этой сессии.</p>
        <label className="team-field"><span>ТВОЁ ИМЯ В КОМАНДЕ</span><input maxLength={24} value={teamNickname} onChange={(event) => setTeamNickname(event.target.value)} placeholder="Например, Мира" /></label>
        {teamIntent === 'create' ? <div className="team-create-card"><span className="section-kicker">НОВАЯ КОМНАТА</span><h2>«{selectedCase.title}» · {selectedDifficulty.title.toLowerCase()}</h2><p>Ты станешь лидером. После создания получишь код из трёх букв и трёх цифр и сможешь пригласить до семи участников.</p><button className="button button-dark button-large full-button" disabled={teamBusy || !teamNickname.trim()} onClick={createRoom}>{teamBusy ? 'Создаём комнату…' : 'Создать комнату'} <span>→</span></button></div> : <div className="team-create-card"><span className="section-kicker">КОД ПРИГЛАШЕНИЯ</span><h2>Вступить в команду</h2><label className="team-field"><span>КОД ИЗ 3 БУКВ И 3 ЦИФР</span><input className="team-code-input" maxLength={6} value={teamCodeInput} onChange={(event) => setTeamCodeInput(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))} placeholder="ABC123" /></label><button className="button button-dark button-large full-button" disabled={teamBusy || !teamNickname.trim() || teamCodeInput.length !== 6} onClick={joinRoom}>{teamBusy ? 'Ищем комнату…' : 'Присоединиться'} <span>→</span></button></div>}
        {!teamBackendConfigured && <div className="info-note team-config-note"><span>i</span><p>Для подключения игроков с разных устройств сначала создай бесплатный проект Supabase, выполни <code>supabase/schema.sql</code> и добавь ключи в <code>.env.local</code>. Инструкция появится в проекте.</p></div>}
        {teamError && <div className="error-note">{teamError}</div>}
      </main>
      <footer className="flow-footer"><span>ДЕДЕКТИВ · КОМАНДА</span><span>01 / 02</span></footer>
    </div>
  );
}
