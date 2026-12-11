/** Каталог дел текущей сложности и индикация ранее полученных наград. */
export default function CasesPage({ header, selectedDifficulty, cases, selectCase, caseStars, difficulty, setScreen, t = (text) => text }) {
  return (
    <div className="page page-paper">
      {header(true)}
      <main className="flow-page cases-page">
        <button className="back-link" onClick={() => setScreen('difficulty')}>{t('← Назад к сложности')}</button>
        <div className="eyebrow dark-eyebrow">{t('ШАГ 02 · ')}{t(selectedDifficulty.title).toUpperCase()}</div>
        <div className="cases-heading-row"><div><h1 className="page-heading">{t('Выбери дело.')}</h1><p className="page-lede">{t('В каждом деле — отдельная история. Выбери расследование, которое хочешь начать.')}</p></div><span className="case-count">01 / 04</span></div>
        {cases.map((item) => <button className="case-card featured-case" key={item.id} onClick={() => selectCase(item.id)}>
          <div className="case-card-art"><div className="mini-orbit" /><div className="mini-compass">{item.objectSymbol}</div><span className="case-stamp">№ {item.number}</span></div>
          <div className="case-card-main"><div className="case-tags"><span>{t(item.location).toUpperCase()}</span><span>{t(item.category)}</span></div><h2>{t(item.title)}</h2><p>{t(item.summary)}</p><div className="case-card-meta"><span>◷ {t(item.duration)}</span><span>◉ {item.peopleCount} {t('персонажей')}</span><span>⌑ {item.evidenceCount} {t('улик')}</span></div></div>
          <span className="case-open"><span className={`case-reward${caseStars(item.id, difficulty) !== undefined ? ' earned' : ''}`} title={`${t('Звёзды за ')}${t(selectedDifficulty.title).toLowerCase()}`}><b>★</b> {caseStars(item.id, difficulty) ?? '—'}</span><span>{t('Открыть дело')} <b>↗</b></span></span>
        </button>)}
        <div className="locked-cases"><div className="locked-case"><span className="locked-number">005</span><span><strong>{t('Дело на подходе')}</strong><small>{t('Новая история готовится')}</small></span><span className="lock-icon">◈</span></div></div>
      </main>
      <footer className="flow-footer"><span>ДЕДЕКТИВ</span><span>02 / 03</span></footer>
    </div>
  );
}
