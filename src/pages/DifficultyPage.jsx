import Icon from '../components/Icon.jsx';

/** Выбор одного из трёх уровней сложности. */
export default function DifficultyPage({
  header,
  difficulties,
  difficulty,
  setDifficulty,
  setScreen,
  t = (text) => text,
}) {
  return (
    <div className="page page-paper">
      {header(true)}
      <main className="flow-page narrow-page">
        <button
          className="back-link"
          onClick={() => setScreen('home')}
        >
          <Icon name="arrow-left" /> {t('← На главную').replace(/^←\s*/, '')}
        </button>
        <div className="eyebrow dark-eyebrow">{t('ШАГ 01 · ПОДГОТОВКА')}</div>
        <h1 className="page-heading">
          {t('Выбери уровень')}
          <br />
          <em>{t('сложности.')}</em>
        </h1>
        <p className="page-lede">
          {t(
            'У каждой сложности своя версия дела и свой виновник. Чем выше уровень, тем больше связей понадобится восстановить.',
          )}
        </p>
        <div className="difficulty-grid">
          {difficulties.map((item) => (
            <button
              key={item.id}
              className={`difficulty-card${difficulty === item.id ? ' selected' : ''}`}
              onClick={() => setDifficulty(item.id)}
            >
              <span className="difficulty-mark">{item.mark}</span>
              <span className="difficulty-copy">
                <strong>{t(item.title)}</strong>
                <small>{t(item.note)}</small>
              </span>
              <span className="radio-mark">{difficulty === item.id ? '●' : '○'}</span>
            </button>
          ))}
        </div>
        <div className="info-note">
          <Icon
            name="info"
            size={16}
          />
          <p>
            {t(
              'Дело можно пройти без аккаунта. Личные заметки хранятся в этом браузере. Для рейтинга войди до первой попытки.',
            )}
          </p>
        </div>
        <button
          className="button button-dark button-large full-button"
          onClick={() => setScreen('cases')}
        >
          {t('Продолжить')} <Icon name="arrow-right" />
        </button>
      </main>
      <footer className="flow-footer">
        <span>ДЕДЕКТИВ</span>
        <span>01 / 03</span>
      </footer>
    </div>
  );
}
