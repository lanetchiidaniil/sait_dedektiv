import Icon from './Icon.jsx';
import { useEffect, useState } from 'react';

const UPDATES = [
  {
    id: 'winter-decor',
    label: 'ЗИМНЕЕ ОФОРМЛЕНИЕ',
    title: 'Праздничная зима в «Дедективе»',
    body: 'В шапке сайта можно включить гирлянду и снег. На главной появилась ёлка с подарками и интерактивным новогодним письмом: оно раскрывается в центре экрана, а конверт после этого падает.',
  },
  {
    id: 'ranking-pass-times',
    label: 'РЕЙТИНГ',
    title: 'Детали каждого прохождения в рейтинге',
    body: 'В личной истории наград показывается время прохождения. В общем рейтинге для каждого дела отображаются название, сложность и время.',
  },
  {
    id: 'first-run-ranking',
    label: 'РЕЙТИНГ',
    title: 'Уточнено предупреждение перед прохождением',
    body: 'Вошедшим игрокам объясняется, что первая успешная попытка попадёт в рейтинг. Игровое имя нужно заполнить перед началом. Гостям показано отдельное пояснение.',
  },
  {
    id: 'mobile-menu',
    label: 'ИНТЕРФЕЙС',
    title: 'Меню и форма аккаунта на небольших экранах',
    body: 'На узких экранах кнопки шапки открываются через меню. Окно аккаунта стало шире, а поля регистрации и кнопки получили больше места.',
  },
  {
    id: 'player-accounts',
    label: 'АККАУНТЫ',
    title: 'Аккаунты и онлайн-рейтинг',
    body: 'Создай профиль игрока, чтобы сохранять награды в аккаунте и участвовать в рейтинге. Учитывается первая попытка дела на каждой сложности. Играть без аккаунта по-прежнему можно.',
  },
  {
    id: 'supabase-live',
    label: 'ОНЛАЙН',
    title: 'Supabase подключён к сайту',
    body: 'Командные комнаты и редактор дел работают через Supabase на GitHub Pages. Вход администратора подтверждается по почте, а гости могут присоединяться к команде без регистрации.',
  },
  {
    id: 'more-cases',
    label: 'ИСТОРИИ',
    title: 'В каталоге 12 дел',
    body: 'Добавлены восемь новых историй. Каждое дело имеет версии для трёх уровней сложности со своими уликами и разгадкой.',
  },
  {
    id: 'admin-access',
    label: 'РЕДАКТОР',
    title: 'Защищённый редактор дел',
    body:
      'Редактор получил золотую кнопку. При подключённом Supabase вход подтверждается ссылкой на почте, а ' +
      'администратор может изменять существующие дела и создавать новые.',
  },
  {
    id: 'catalog-layout',
    label: 'ИНТЕРФЕЙС',
    title: 'Варианты списка дел',
    body: 'Переключай список между одним, двумя и тремя столбцами и компактным видом. Браузер запоминает выбранный вариант.',
  },
  {
    id: 'tutorial',
    label: 'ПОРЯДОК ИГРЫ',
    title: 'Добавлено объяснение этапов расследования',
    body: 'Теперь на главной странице показан путь от выбора сложности и дела до допроса людей, изучения улик и предъявления обвинения.',
  },
  {
    id: 'accessibility',
    label: 'ДОСТУПНОСТЬ',
    title: 'Читать стало удобнее',
    body: 'Добавлены переключатель увеличенного текста, улучшенный контраст и более удобное отображение на узких экранах.',
  },
  {
    id: 'english',
    label: 'ЯЗЫКИ',
    title: 'Добавлен английский перевод',
    body: 'Переведены интерфейс, персонажи, показания, улики, подсказки и развязки всех четырёх дел.',
  },
  {
    id: 'interaction',
    label: 'ИНТЕРФЕЙС',
    title: 'Анимация курсора и удобные действия',
    body: 'Добавлен световой отклик при нажатии. Перетаскивание материалов и прокрутка поддерживают движение курсора.',
  },
  {
    id: 'investigation-tools',
    label: 'ИНСТРУМЕНТЫ СЛЕДСТВИЯ',
    title: 'Карта и хронология',
    body: 'Планы помещений помогают ориентироваться на месте происшествия, а хронология собирает события из уже изученных материалов.',
  },
  {
    id: 'board',
    label: 'ДОСКА РАССЛЕДОВАНИЯ',
    title: 'Улики можно связывать',
    body: 'Размещай материалы на личной доске, соединяй их цветными нитями, добавляй заметки к связям и делись доской с командой.',
  },
  {
    id: 'team',
    label: 'КОМАНДНАЯ ИГРА',
    title: 'Расследуйте вместе',
    body:
      'Игроки могут изучать материалы на своём экране, а ключевые решения принимать голосованием. Командные ' +
      'решения ограничены таймером, лидер может ставить расследование на паузу.',
  },
  {
    id: 'cases',
    label: 'ИСТОРИИ',
    title: 'Четыре дела и три сложности',
    body:
      'У дел разные места происшествия, свидетели и версии для каждого уровня сложности. В каждом деле ' +
      'можно опрашивать людей, изучать улики и проверять версии.',
  },
  {
    id: 'hints',
    label: 'ПОДСКАЗКИ',
    title: 'Помощь, если расследование зашло в тупик',
    body:
      'В одном деле можно использовать до трёх подсказок. Каждая помогает обратить внимание на важную часть ' +
      'показаний или улики и снимает одну звезду с итоговой награды.',
  },
  {
    id: 'stars',
    label: 'НАГРАДЫ',
    title: 'Звёзды и разбор дела',
    body:
      'За успешное раскрытие начисляются звёзды. После финала можно посмотреть, какие материалы привели к ' +
      'ответу, что осталось незамеченным и какие связи можно было построить.',
  },
  {
    id: 'notebook',
    label: 'СОХРАНЕНИЕ',
    title: 'Блокнот и продолжение дела',
    body: 'Записывай личные заметки и сохраняй показания в блокноте. Начатое одиночное расследование можно продолжить позже в этом браузере.',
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
