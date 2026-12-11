/** Главная страница: вход в одиночное расследование и присоединение к команде. */
export default function HomePage({ header, savedRun, savedCase, savedDifficulty, resumeProgress, beginTeamFlow, setScreen, t = (text) => text }) {
  return (
    <div className="page page-dark home-page">
      {header()}
      <main className="home-hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> {t('ИНТЕРАКТИВНЫЕ ДЕТЕКТИВНЫЕ ИСТОРИИ')}</div>
          <h1>{t('Каждая улика')}<br /><em>{t('что-то значит.')}</em></h1>
          <p className="hero-lede">{t('Собирай показания. Сопоставляй детали. Найди правду, пока кто-то не успел скрыть её навсегда.')}</p>
          <button className="button button-primary button-large" onClick={() => setScreen('difficulty')}>{t('Начать расследование')} <span>↗</span></button>
          {savedRun && savedCase && savedDifficulty && <button className="button button-outline-light button-large resume-progress-button" onClick={resumeProgress}>{t('Продолжить расследование')} <span>→</span><small>{t(savedCase.title)} · {t(savedDifficulty.title)} · {String(Math.floor((savedRun.saved.seconds || 0) / 60)).padStart(2, '0')}:{String((savedRun.saved.seconds || 0) % 60).padStart(2, '0')}</small></button>}
          <button className="team-join-link" onClick={() => beginTeamFlow('join')}>{t('Есть код команды? Присоединиться')} <span>→</span></button>
          <div className="hero-note"><span className="tiny-lock">◈</span> {t('Сольный прогресс хранится в этом браузере')}</div>
        </div>
        <div className="hero-art" aria-label="Иллюстрация следственного дела">
          <div className="art-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="moon-glow" />
          <div className="compass-illustration"><span className="compass-ring" /><span className="compass-star">✦</span><span className="compass-n">N</span></div>
          <div className="art-label label-top"><span>{t('ДЕЛО № 001')}</span><b>{t('ОТКРЫТО')}</b></div>
          <div className="art-label label-bottom"><span>{t('ПОСЛЕДНИЙ СИГНАЛ')}</span><small>{t('ОБСЕРВАТОРИЯ')} · 20:14</small></div>
          <span className="art-coordinate">44°25′ N<br />26°06′ E</span>
          <div className="art-stamp">{t('ОБЪЕКТ')}<br /><strong>{t('ПРОПАЛ')}</strong></div>
        </div>
      </main>
      <section className="home-lower">
        <div className="lower-label">{t('ПЕРВОЕ ДЕЛО')}</div>
        <div className="lower-title">«{t('Последний сигнал')}»</div>
        <div className="lower-facts"><span><b>09</b> {t('персонажей')}</span><span><b>06</b> {t('улик')}</span><span><b>03</b> {t('уровня сложности')}</span></div>
        <button className="text-button" onClick={() => setScreen('difficulty')}>{t('Открыть дело')} <span>→</span></button>
      </section>
      <footer className="site-footer"><span>{t('ДЕДЕКТИВ © 2026')}</span><span>{t('ПЕРВОЕ ДЕЛО · ДЕМО-ВЕРСИЯ')}</span></footer>
    </div>
  );
}
