import Icon from '../components/Icon.jsx';
import HolidayFeature from '../components/HolidayFeature.jsx';

/** Главная страница: вход в одиночное расследование и присоединение к команде. */
export default function HomePage({
  header,
  savedRun,
  savedCase,
  savedDifficulty,
  resumeProgress,
  beginTeamFlow,
  setScreen,
  t = (text) => text,
}) {
  return (
    <div className="page page-dark home-page">
      {header()}
      <main className="home-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> {t('ИНТЕРАКТИВНЫЕ ДЕТЕКТИВНЫЕ ИСТОРИИ')}
          </div>
          <h1>
            {t('Каждая улика')}
            <br />
            <em>{t('что-то значит.')}</em>
          </h1>
          <p className="hero-lede">
            {t(
              'Собирай показания. Сопоставляй детали. Найди правду, пока кто-то не успел скрыть её навсегда.',
            )}
          </p>
          <button
            className="button button-primary button-large"
            onClick={() => setScreen('difficulty')}
          >
            {t('Начать расследование')} <Icon name="arrow-right" />
          </button>
          {savedRun && savedCase && savedDifficulty && (
            <button
              className="button button-outline-light button-large resume-progress-button"
              onClick={resumeProgress}
            >
              {t('Продолжить расследование')} <Icon name="arrow-right" />
              <small>
                {t(savedCase.title)} · {t(savedDifficulty.title)} ·{' '}
                {String(Math.floor((savedRun.saved.seconds || 0) / 60)).padStart(2, '0')}:
                {String((savedRun.saved.seconds || 0) % 60).padStart(2, '0')}
              </small>
            </button>
          )}
          <button
            className="team-join-link"
            onClick={() => beginTeamFlow('join')}
          >
            {t('Есть код команды? Присоединиться')} <Icon name="arrow-right" />
          </button>
          <div className="hero-note">
            <span className="tiny-lock">◈</span> {t('Сольный прогресс хранится в этом браузере')}
          </div>
        </div>
        <div className="home-side-stack">
          <section
            className="home-tutorial"
            aria-labelledby="tutorial-title"
          >
            <div className="tutorial-heading">
              <span className="section-kicker">{t('ПОДГОТОВКА К ДЕЛУ')}</span>
              <h2 id="tutorial-title">{t('Перед началом')}</h2>
            </div>
            <div className="tutorial-staircase">
              {[
                ['01', 'Выбери сложность', 'Лёгкий, средний или сложный уровень.'],
                ['02', 'Выбери дело', 'У каждого дела своя история и улики.'],
                ['03', 'Выбери режим', 'Расследуй один или собери команду.'],
              ].map(([number, title, detail], index) => (
                <article
                  className={`tutorial-step tutorial-step-${index + 1}`}
                  key={number}
                >
                  <span className="tutorial-step-number">{number}</span>
                  <span className="tutorial-step-index">
                    {t('ШАГ')} {number}
                  </span>
                  <h3>{t(title)}</h3>
                  <p>{t(detail)}</p>
                </article>
              ))}
            </div>
            <section
              className="tutorial-investigation"
              aria-labelledby="tutorial-investigation-title"
            >
              <h3 id="tutorial-investigation-title">{t('Затем — расследование')}</h3>
              <ol
                className="tutorial-flow-list"
                start="4"
              >
                {[
                  ['04', 'Выбери зацепку', 'Начни с одного из трёх направлений.'],
                  ['05', 'Допроси людей', 'Поговори со свидетелями и подозреваемыми.'],
                  ['06', 'Изучи улики', 'Сопоставь материалы и показания.'],
                  ['07', 'Предъяви обвинение', 'Выбери виновного и обоснуй свою версию.'],
                ].map(([number, title, detail]) => (
                  <li key={number}>
                    <span>{number}</span>
                    <div>
                      <strong>{t(title)}</strong>
                      <small>{t(detail)}</small>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </section>
          <HolidayFeature t={t} />
        </div>
      </main>
      <section className="home-lower">
        <div className="lower-label">{t('ПЕРВОЕ ДЕЛО')}</div>
        <div className="lower-title">«{t('Последний сигнал')}»</div>
        <div className="lower-facts">
          <span>
            <b>09</b> {t('персонажей')}
          </span>
          <span>
            <b>06</b> {t('улик')}
          </span>
          <span>
            <b>03</b> {t('уровня сложности')}
          </span>
        </div>
        <button
          className="text-button"
          onClick={() => setScreen('difficulty')}
        >
          {t('Открыть дело')} <Icon name="arrow-right" />
        </button>
      </section>
      <footer className="site-footer">
        <span>{t('ДЕДЕКТИВ © 2026')}</span>
        <span>{t('ПЕРВОЕ ДЕЛО · ДЕМО-ВЕРСИЯ')}</span>
      </footer>
    </div>
  );
}
