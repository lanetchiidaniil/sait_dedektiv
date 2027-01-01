import Icon from './Icon.jsx';
import { useEffect, useState } from 'react';

const UPDATES = [
  {
    id: 'winter-decor',
    label: 'ЗИМНЕЕ ОФОРМЛЕНИЕ',
    title: 'Праздничная зима в «Дедективе»',
    body: 'Добавлены гирлянда, снег, ёлка с подарками и новогоднее поздравление.',
  },
  {
    id: 'ranking-pass-times',
    label: 'РЕЙТИНГ',
    title: 'Детали каждого прохождения в рейтинге',
    body: 'Добавлены название дела, уровень сложности и время прохождения в рейтинге.',
  },
  {
    id: 'first-run-ranking',
    label: 'РЕЙТИНГ',
    title: 'Уточнено предупреждение перед прохождением',
    body: 'Добавлено объяснение о рейтинге перед первым прохождением.',
  },
  {
    id: 'mobile-menu',
    label: 'ИНТЕРФЕЙС',
    title: 'Меню и форма аккаунта на небольших экранах',
    body: 'Улучшено меню и окно аккаунта на телефонах.',
  },
  {
    id: 'player-accounts',
    label: 'АККАУНТЫ',
    title: 'Аккаунты и онлайн-рейтинг',
    body: 'Добавлены аккаунты игроков и онлайн-рейтинг.',
  },
  {
    id: 'supabase-live',
    label: 'ОНЛАЙН',
    title: 'Supabase подключён к сайту',
    body: 'Добавлены командные комнаты и редактор дел.',
  },
  {
    id: 'more-cases',
    label: 'ИСТОРИИ',
    title: 'В каталоге 12 дел',
    body: 'Добавлены восемь новых дел с тремя уровнями сложности.',
  },
  {
    id: 'admin-access',
    label: 'РЕДАКТОР',
    title: 'Защищённый редактор дел',
    body: 'Добавлен защищённый редактор дел для администратора.',
  },
  {
    id: 'catalog-layout',
    label: 'ИНТЕРФЕЙС',
    title: 'Варианты списка дел',
    body: 'Добавлены варианты отображения списка дел.',
  },
  {
    id: 'tutorial',
    label: 'ПОРЯДОК ИГРЫ',
    title: 'Добавлено объяснение этапов расследования',
    body: 'Добавлено объяснение этапов расследования.',
  },
  {
    id: 'accessibility',
    label: 'ДОСТУПНОСТЬ',
    title: 'Читать стало удобнее',
    body: 'Улучшена читаемость текста и отображение на телефонах.',
  },
  {
    id: 'english',
    label: 'ЯЗЫКИ',
    title: 'Добавлен английский перевод',
    body: 'Добавлен английский перевод игры.',
  },
  {
    id: 'interaction',
    label: 'ИНТЕРФЕЙС',
    title: 'Анимация курсора и удобные действия',
    body: 'Добавлены анимация курсора и удобное перетаскивание материалов.',
  },
  {
    id: 'investigation-tools',
    label: 'ИНСТРУМЕНТЫ СЛЕДСТВИЯ',
    title: 'Карта и хронология',
    body: 'Добавлены карта места происшествия и хронология событий.',
  },
  {
    id: 'board',
    label: 'ДОСКА РАССЛЕДОВАНИЯ',
    title: 'Улики можно связывать',
    body: 'Добавлена доска для заметок и связей между материалами.',
  },
  {
    id: 'team',
    label: 'КОМАНДНАЯ ИГРА',
    title: 'Расследуйте вместе',
    body: 'Добавлена командная игра с совместными решениями и паузой.',
  },
  {
    id: 'cases',
    label: 'ИСТОРИИ',
    title: 'Четыре дела и три сложности',
    body: 'Добавлены разные места, персонажи и версии для каждого уровня сложности.',
  },
  {
    id: 'hints',
    label: 'ПОДСКАЗКИ',
    title: 'Помощь, если расследование зашло в тупик',
    body: 'Добавлены подсказки, которые помогают замечать важные детали.',
  },
  {
    id: 'stars',
    label: 'НАГРАДЫ',
    title: 'Звёзды и разбор дела',
    body: 'Добавлены звёзды за успешное раскрытие и разбор расследования.',
  },
  {
    id: 'notebook',
    label: 'СОХРАНЕНИЕ',
    title: 'Блокнот и продолжение дела',
    body: 'Добавлены блокнот и сохранение прогресса расследования.',
  },
];

export default function UpdatesInbox({ open, onClose, t = (text) => text }) {
  const [expandedId, setExpandedId] = useState(UPDATES[0].id);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="modal-backdrop updates-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="updates-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="updates-title"
      >
        <header className="updates-heading">
          <div>
            <span className="section-kicker">{t('ЖУРНАЛ ПРОЕКТА')}</span>
            <h2 id="updates-title">{t('Что нового?')}</h2>
            <p>{t('Изменения, добавленные по ходу создания игры.')}</p>
          </div>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label={t('Закрыть')}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className="updates-list">
          {UPDATES.map((item, index) => (
            <article
              className={`updates-item${expandedId === item.id ? ' expanded' : ''}`}
              key={item.id}
            >
              <button
                className="updates-item-toggle"
                aria-expanded={expandedId === item.id}
                onClick={() => setExpandedId((current) => (current === item.id ? null : item.id))}
              >
                <span className="updates-item-icon">
                  {String(UPDATES.length - index).padStart(2, '0')}
                </span>
                <span className="updates-item-copy">
                  <small>{t(item.label)}</small>
                  <strong>{t(item.title)}</strong>
                </span>
                <span className="updates-item-chevron">{expandedId === item.id ? '−' : '+'}</span>
              </button>
              {expandedId === item.id && <p className="updates-item-body">{t(item.body)}</p>}
            </article>
          ))}
        </div>
        <footer className="updates-footer">
          <span>{t('Спасибо, что помогаешь проверять игру.')}</span>
          <button
            className="button button-dark"
            onClick={onClose}
          >
            {t('Понятно')}
          </button>
        </footer>
      </section>
    </div>
  );
}
