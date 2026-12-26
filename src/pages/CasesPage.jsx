import { useEffect, useState } from 'react';
import CaseLayoutSwitch, { readCaseLayout } from '../components/CaseLayoutSwitch.jsx';
import Icon from '../components/Icon.jsx';

/** Каталог дел текущей сложности и индикация ранее полученных наград. */
export default function CasesPage({
  header,
  selectedDifficulty,
  cases,
  selectCase,
  caseStars,
  difficulty,
  setScreen,
  t = (text) => text,
}) {
  const [layout, setLayout] = useState(readCaseLayout);
  useEffect(() => {
    try {
      localStorage.setItem('dedektiv-case-layout', layout);
    } catch {
      /* Storage may be unavailable. */
    }
  }, [layout]);
  return (
    <div className="page page-paper">
      {header(true)}
      <main className="flow-page cases-page">
        <button
          className="back-link"
          onClick={() => setScreen('difficulty')}
        >
          <Icon name="arrow-left" /> {t('← Назад к сложности').replace(/^←\s*/, '')}
        </button>
        <div className="eyebrow dark-eyebrow">
          {t('ШАГ 02 · ')}
          {t(selectedDifficulty.title).toUpperCase()}
        </div>
        <div className="cases-heading-row">
          <div>
            <h1 className="page-heading">{t('Выбери дело.')}</h1>
            <p className="page-lede">
              {t('В каждом деле — отдельная история. Выбери расследование, которое хочешь начать.')}
            </p>
          </div>
          <div className="cases-heading-tools">
            <span className="case-count">
              {String(cases.length).padStart(2, '0')} {t('дел')}
            </span>
            <CaseLayoutSwitch
              layout={layout}
              onChange={setLayout}
              t={t}
            />
          </div>
        </div>
        <div className={`case-catalog case-catalog-${layout}`}>
          {cases.map((item) => (
            <button
              className="case-card featured-case"
              key={item.id}
              onClick={() => selectCase(item.id)}
            >
              <div className="case-card-art">
                {item.coverUrl ? (
                  <img
                    className="case-cover-image"
                    src={item.coverUrl}
                    alt=""
                  />
                ) : (
                  <>
                    <div className="mini-orbit" />
                    <div className="mini-compass">{item.objectSymbol}</div>
                  </>
                )}
                <span className="case-stamp">№ {item.number}</span>
              </div>
              <div className="case-card-main">
                <div className="case-tags">
                  <span>{t(item.location).toUpperCase()}</span>
                  <span>{t(item.category)}</span>
                </div>
                <h2>{t(item.title)}</h2>
                <p>{t(item.summary)}</p>
                <div className="case-card-meta">
                  <span>
                    <Icon
                      name="clock"
                      size={13}
                    />{' '}
                    {t(item.duration)}
                  </span>
                  <span>
                    <Icon
                      name="users"
                      size={13}
                    />{' '}
                    {item.peopleCount} {t('персонажей')}
                  </span>
                  <span>
                    <Icon
                      name="search"
                      size={13}
                    />{' '}
                    {
                      item.data.evidence.filter((e) => !e.levels || e.levels.includes(difficulty))
                        .length
                    }{' '}
                    {t('улик')}
                  </span>
                </div>
              </div>
              <span className="case-open">
                <span
                  className={`case-reward${caseStars(item.id, difficulty) !== undefined ? ' earned' : ''}`}
                  title={`${t('Звёзды за ')}${t(selectedDifficulty.title).toLowerCase()}`}
                >
                  <b>
                    <Icon
                      name="star"
                      size={13}
                    />
                  </b>{' '}
                  {caseStars(item.id, difficulty) ?? '—'}
                </span>
                <span>
                  {t('Открыть дело')}{' '}
                  <Icon
                    name="arrow-up-right"
                    size={14}
                  />
                </span>
              </span>
            </button>
          ))}
        </div>
      </main>
      <footer className="flow-footer">
        <span>ДЕДЕКТИВ</span>
        <span>02 / 03</span>
      </footer>
    </div>
  );
}
