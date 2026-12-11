import { useEffect, useState } from 'react';

const dictionary = {
  en: {
    'На главную': 'Home', 'ВРЕМЯ ДЕЛА': 'CASE TIME', 'КОМАНДА': 'TEAM', 'Мои звёзды и рейтинг': 'My stars and ranking',
    'Светлая': 'Light', 'Тёмная': 'Dark', 'Блокнот': 'Notebook', 'Доска': 'Board', 'Хронология': 'Timeline', 'Карта': 'Map', 'Главная': 'Home', 'Пауза': 'Pause',
    'Осмотр': 'Scene', 'Допросы': 'Interviews', 'Улики': 'Evidence', 'Обвинение': 'Accusation',
    'ИНТЕРАКТИВНЫЕ ДЕТЕКТИВНЫЕ ИСТОРИИ': 'INTERACTIVE DETECTIVE STORIES', 'Каждая улика': 'Every clue', 'что-то значит.': 'means something.',
    'Собирай показания. Сопоставляй детали. Найди правду, пока кто-то не успел скрыть её навсегда.': 'Gather testimony. Compare the details. Find the truth before someone hides it for good.',
    'Начать расследование': 'Start investigating', 'Продолжить расследование': 'Continue investigation', 'Есть код команды? Присоединиться': 'Have a team code? Join',
    'Сольный прогресс хранится в этом браузере': 'Solo progress is saved in this browser', 'ПЕРВОЕ ДЕЛО': 'FIRST CASE', 'персонажей': 'characters', 'улик': 'clues', 'уровня сложности': 'difficulty levels', 'Открыть дело': 'Open case',
    'ДЕДЕКТИВ © 2026': 'DEDEKTIV © 2026', 'ПЕРВОЕ ДЕЛО · ДЕМО-ВЕРСИЯ': 'FIRST CASE · DEMO VERSION',
    '← На главную': '← Home', 'ШАГ 01 · ПОДГОТОВКА': 'STEP 01 · PREPARATION', 'Выбери уровень': 'Choose your', 'сложности.': 'difficulty.',
    'У каждой сложности своя версия дела и свой виновник. Чем выше уровень, тем больше связей понадобится восстановить.': 'Each difficulty has its own case and culprit. Higher levels require you to connect more clues.',
    'Дело можно пройти без аккаунта. Личные заметки хранятся в этом браузере; онлайн-профили и таблица результатов появятся позже.': 'You can play without an account. Personal notes stay in this browser; online profiles and rankings will be added later.',
    'Продолжить': 'Continue', 'ДЕДЕКТИВ': 'DEDEKTIV',
    '← Назад к сложности': '← Back to difficulty', 'ШАГ 02 · ': 'STEP 02 · ', 'Выбери дело.': 'Choose a case.',
    'В каждом деле — отдельная история. Выбери расследование, которое хочешь начать.': 'Each case tells a different story. Choose the investigation you want to begin.',
    'персонажей': 'characters', 'Звёзды за ': 'Stars for ', 'Открыть дело': 'Open case', 'Дело на подходе': 'New case coming soon', 'Новая история готовится': 'A new story is in the works',
    'ШАГ 01 · ПОДГОТОВКА': 'STEP 01 · PREPARATION', '← К списку дел': '← Back to cases', 'СОЛО ИЛИ КОМАНДА': 'SOLO OR TEAM', 'Играть одному': 'Play solo', 'Создать команду': 'Create a team',
    'ОБЪЕКТ № ': 'OBJECT NO. ', 'гостей в зале': 'guests in the hall', 'персонажей': 'characters', 'Это демо-прохождение без аккаунта: таймер работает во время дела, а онлайн-рейтинг пока не подключён.': 'This is a demo without an account. The timer runs during the case; online rankings are not connected yet.',
    'ЭТАП 02 · ПОКАЗАНИЯ': 'STAGE 02 · TESTIMONY', 'Сначала — люди.': 'Start with the people.', 'Выбери персонажа и задай ему вопрос. Одежда каждого указана на момент происшествия.': 'Choose a person and ask a question. Each profile shows what they were wearing at the time.',
    'Свидетели': 'Witnesses', 'Подозреваемые': 'Suspects', 'Все гости были на показе, но не каждый мог наблюдать за витриной.': 'All guests attended the event, but not everyone could see the display case.',
    'СВИДЕТЕЛЬ': 'WITNESS', 'ПОДОЗРЕВАЕМЫЙ': 'SUSPECT', 'лет': 'years old', 'ВНЕШНОСТЬ': 'APPEARANCE', 'ОДЕЖДА ВО ВРЕМЯ СОБЫТИЯ': 'CLOTHING AT THE TIME', 'ГДЕ НАХОДИЛСЯ': 'LOCATION', 'ВОПРОСЫ': 'QUESTIONS', 'Выбери тему для допроса': 'Choose a topic to ask about',
    'Показания': 'Testimony', 'Предыдущее показание': 'Previous statement', 'Следующее показание': 'Next statement', '✓ Уже добавлено': '✓ Already added', '＋ Добавить показание в блокнот': '＋ Add statement to notebook',
    'Допрос начат': 'Interview started', 'Этот свидетель ещё не опрошен': 'This witness has not been interviewed yet', '● ЗАПИСАНО': '● RECORDED', '○ ОЖИДАЕТ': '○ WAITING',
    '← К месту происшествия': '← Back to the scene', 'Перейти к уликам': 'Continue to evidence', 'Опросить свидетелей · ': 'Interview witnesses · ',
    'ЭТАП 03 · АНАЛИЗ': 'STAGE 03 · ANALYSIS', 'Улики не лгут.': 'The evidence does not lie.', 'Изучи каждый материал, затем сопоставь его с показаниями и карточками персонажей.': 'Study each item, then compare it with testimony and character profiles.',
    'Материалы дела': 'Case materials', 'Некоторые связи становятся заметны только при сравнении нескольких улик. Нажми на карточку, чтобы изучить её.': 'Some connections only emerge when clues are compared. Select a card to examine it.', 'ИЗУЧЕНО ✓': 'STUDIED ✓', 'НАЖМИ, ЧТОБЫ ИЗУЧИТЬ': 'SELECT TO EXAMINE',
    '← Вернуться к показаниям': '← Back to testimony', 'Собрать версию': 'Build your theory', 'Изучить улики · ': 'Study evidence · ',
    'ФИНАЛЬНЫЙ ЭТАП · ВЕРСИЯ СЛЕДСТВИЯ': 'FINAL STAGE · YOUR THEORY', 'Назови виновного.': 'Name the culprit.', 'Выбери подозреваемого и объясни, как он совершил преступление.': 'Choose a suspect and explain how they committed the crime.',
    'ВЫБРАН': 'SELECTED', 'ВЫБРАТЬ': 'CHOOSE', 'МОТИВ И ВЕРСИЯ': 'MOTIVE AND THEORY', 'Почему и как это произошло?': 'Why and how did it happen?', 'Выбери мотив и версию, которые лучше всего объясняют улики.': 'Choose the motive and theory that best explain the evidence.',
    '← Вернуться к уликам': '← Back to evidence', 'Вынести на голосование': 'Put to a vote', 'Предъявить обвинение': 'Make accusation',
    'КОМНАТА ОЖИДАНИЯ': 'LOBBY', 'Соберите': 'Gather your', 'команду.': 'team.', 'Поделись кодом с участниками. Когда все будут готовы, лидер начнёт расследование.': 'Share the code with your team. The leader can start the investigation when everyone is ready.',
    'КОД ПРИГЛАШЕНИЯ · ОДНОРАЗОВЫЙ': 'ONE-TIME INVITATION CODE', 'Скопировать код': 'Copy code', 'Сложность': 'Difficulty', 'Участники': 'Players', 'СОСТАВ КОМАНДЫ': 'TEAM ROSTER', 'Игроков:': 'Players:', 'ЛИДЕР': 'LEADER', 'Ждём второго участника': 'Waiting for another player', 'Начать расследование': 'Start investigating',
    'Покинуть комнату': 'Leave room', '← Назад': '← Back', 'КОМАНДНОЕ РАССЛЕДОВАНИЕ': 'TEAM INVESTIGATION', 'Дело раскрывают': 'Solve the case', 'вместе.': 'together.',
    'Гости могут присоединиться без аккаунта. Код комнаты действует только для этой сессии.': 'Guests can join without an account. The room code is valid for this session only.', 'ТВОЁ ИМЯ В КОМАНДЕ': 'YOUR TEAM NAME', 'НОВАЯ КОМНАТА': 'NEW ROOM', 'Ты станешь лидером. После создания получишь код из трёх букв и трёх цифр и сможешь пригласить до семи участников.': 'You will be the leader. After creating the room, you will get a code with three letters and three numbers and can invite up to seven players.', 'Создаём комнату…': 'Creating room…', 'Создать комнату': 'Create room',
    'КОД ПРИГЛАШЕНИЯ': 'INVITATION CODE', 'Вступить в команду': 'Join a team', 'КОД ИЗ 3 БУКВ И 3 ЦИФР': 'CODE WITH 3 LETTERS AND 3 NUMBERS', 'Ищем комнату…': 'Finding room…', 'Присоединиться': 'Join',
    'Лидер начнёт игру, когда команда будет готова. Дело можно будет изучать самостоятельно, а важные решения команда примет голосованием.': 'The leader will start when the team is ready. Everyone can study the case independently, and the team will decide key choices by voting.',
    'Включить светлую': 'Switch to light', 'тёмную': 'dark', 'тему': ' theme',
    'Включить': 'Switch to', 'светлую': 'light', 'тёмную': 'dark', 'тему': 'theme',
    '← К списку дел': '← Back to cases', 'Выбери дело.': 'Choose a case.', 'Улик': 'clues', 'улик': 'clues', 'Звёзды за ': 'Stars for ', 'ОБЪЕКТ № ': 'OBJECT NO. ',
    'Играть одному': 'Play solo', 'КОМАНДНОЕ РАССЛЕДОВАНИЕ': 'TEAM INVESTIGATION', 'Дело раскрывают': 'Solve the case', 'вместе.': 'together.',
    'Гости могут присоединиться без аккаунта. Код комнаты действует только для этой сессии.': 'Guests can join without an account. The room code is valid for this session only.', 'ТВОЁ ИМЯ В КОМАНДЕ': 'YOUR TEAM NAME', 'Например, Мира': 'For example, Mira',
    'Ты станешь лидером. После создания получишь код из трёх букв и трёх цифр и сможешь пригласить до семи участников.': 'You will be the leader. After creating the room, you will get a code with three letters and three numbers and can invite up to seven players.',
    'Создаём комнату…': 'Creating room…', 'КОД ИЗ 3 БУКВ И 3 ЦИФР': 'CODE WITH 3 LETTERS AND 3 NUMBERS', 'Ищем комнату…': 'Finding room…', 'КОМНАТА ОЖИДАНИЯ': 'LOBBY',
    'Соберите': 'Gather your', 'команду.': 'team.', 'Поделись кодом с участниками. Когда все будут готовы, лидер начнёт расследование.': 'Share the code with your team. The leader can start the investigation when everyone is ready.',
    'КОД ПРИГЛАШЕНИЯ · ОДНОРАЗОВЫЙ': 'ONE-TIME INVITATION CODE', 'Скопировать код': 'Copy code', 'СОСТАВ КОМАНДЫ': 'TEAM ROSTER', 'Игроков:': 'Players:', 'ЛИДЕР': 'LEADER',
    'Ждём второго участника': 'Waiting for another player', 'Лидер начнёт игру, когда команда будет готова. Дело можно будет изучать самостоятельно, а важные решения команда примет голосованием.': 'The leader will start when the team is ready. Everyone can study the case independently, and the team will decide key choices by voting.', 'Покинуть комнату': 'Leave room',
    'ЭТАП 02 · ПОКАЗАНИЯ': 'STAGE 02 · TESTIMONY', 'Сначала — люди.': 'Start with the people.', 'Выбери персонажа и задай ему вопрос. Одежда каждого указана на момент происшествия.': 'Choose a person and ask a question. Each profile shows what they were wearing at the time.',
    'Свидетели': 'Witnesses', 'Подозреваемые': 'Suspects', 'Все гости были на показе, но не каждый мог наблюдать за витриной.': 'All guests attended the event, but not everyone could see the display case.', 'СВИДЕТЕЛЕЙ': 'WITNESSES', 'ОПРОШЕНО': 'INTERVIEWED',
    'ВНЕШНОСТЬ': 'APPEARANCE', 'ОДЕЖДА ВО ВРЕМЯ СОБЫТИЯ': 'CLOTHING AT THE TIME', 'ГДЕ НАХОДИЛСЯ': 'LOCATION', 'ВОПРОСЫ': 'QUESTIONS', 'Выбери тему для допроса': 'Choose a topic to ask about', 'лет': 'years old',
    'Открыть блокнот': 'Open notebook', 'Допрос начат': 'Interview started', 'Этот свидетель ещё не опрошен': 'This witness has not been interviewed yet', '● ЗАПИСАНО': '● RECORDED', '○ ОЖИДАЕТ': '○ WAITING',
    'Перейти к уликам': 'Continue to evidence', 'Опросить свидетелей · ': 'Interview witnesses · ', 'ЭТАП 03 · АНАЛИЗ': 'STAGE 03 · ANALYSIS', 'Улики не лгут.': 'The evidence does not lie.',
    'Изучи каждый материал, затем сопоставь его с показаниями и карточками персонажей.': 'Study each item, then compare it with testimony and character profiles.', 'МАТЕРИАЛОВ': 'ITEMS', 'ИЗУЧЕНО': 'STUDIED',
    'Некоторые связи становятся заметны только при сравнении нескольких улик. Нажми на карточку, чтобы изучить её.': 'Some connections only emerge when clues are compared. Select a card to examine it.', 'ИЗУЧЕНО ✓': 'STUDIED ✓', 'НАЖМИ, ЧТОБЫ ИЗУЧИТЬ': 'SELECT TO EXAMINE', 'Изучить улики · ': 'Study evidence · ',
    'ФИНАЛЬНЫЙ ЭТАП · ВЕРСИЯ СЛЕДСТВИЯ': 'FINAL STAGE · YOUR THEORY', 'Назови виновного.': 'Name the culprit.', 'Выбери подозреваемого и объясни, как он совершил преступление.': 'Choose a suspect and explain how they committed the crime.',
    'ПОПЫТКА 01': 'ATTEMPT 01', 'ПОПЫТКА 02': 'ATTEMPT 02', '· ИСПОЛЬЗОВАНА': '· USED', '· ДОСТУПНА': '· AVAILABLE', 'ВЫБРАН': 'SELECTED', 'ВЫБРАТЬ': 'CHOOSE',
    'МОТИВ И ВЕРСИЯ': 'MOTIVE AND THEORY', 'Почему и как это произошло?': 'Why and how did it happen?', 'Выбери мотив и версию, которые лучше всего объясняют улики.': 'Choose the motive and theory that best explain the evidence.',
    '← Вернуться к уликам': '← Back to evidence', 'Вынести на голосование': 'Put to a vote', 'Предъявить обвинение': 'Make accusation', '← К месту происшествия': '← Back to the scene',
    'ДЕЛО': 'CASE', 'МЕСТО ПРОИСШЕСТВИЯ': 'CRIME SCENE', 'АКТИВНО': 'ACTIVE', 'ПЕРВАЯ ЗАДАЧА': 'FIRST TASK', 'С чего начнём?': 'Where should we start?',
    'Выбери первое действие. Оно откроет отдельную сцену, затем ты сможешь изучить остальные материалы.': 'Choose your first action. It opens a scene; then you can examine the rest of the case materials.',
    'С чего команда начнёт расследование?': 'Where should the team begin the investigation?', 'ПЕРВЫЙ ШАГ': 'FIRST STEP', 'ОТКРЫТАЯ ЗАЦЕПКА': 'OPEN LEAD', 'может прояснить этот след.': 'may be able to clarify this lead.',
    'Записать зацепку и поговорить': 'Save lead and interview', 'Ты можешь вернуться к уже открытым материалам на любом этапе расследования.': 'You can return to any unlocked material at any stage of the investigation.',
    'Соберите': 'Gather your', 'команду.': 'team.', 'Например, Мира': 'For example, Mira', 'Дело': 'Case', 'Сложность': 'Difficulty',
    'В каждом деле — отдельная история. Выбери расследование, которое хочешь начать.': 'Each case tells a different story. Choose the investigation you want to begin.',
    'ДЕДЕКТИВ · КОМАНДА': 'DEDEKTIV · TEAM', 'МЕСТО ПРОИСШЕСТВИЯ': 'CRIME SCENE', 'АКТИВНО': 'ACTIVE', 'ПЕРВАЯ ЗАДАЧА': 'FIRST TASK', 'С чего начнём?': 'Where should we start?',
    'Выбери первое действие. Оно откроет отдельную сцену, затем ты сможешь изучить остальные материалы.': 'Choose your first action. It opens a scene; then you can examine the rest of the case materials.',
    'С чего команда начнёт расследование?': 'Where should the team begin the investigation?', 'ПЕРВЫЙ ШАГ': 'FIRST STEP', 'ОТКРЫТАЯ ЗАЦЕПКА': 'OPEN LEAD', 'может прояснить этот след.': 'may be able to clarify this lead.',
    'Записать зацепку и поговорить': 'Save lead and interview', 'Ты можешь вернуться к уже открытым материалам на любом этапе расследования.': 'You can return to any unlocked material at any stage of the investigation.',
    'СУПЕР': 'SUPER', 'Нажми, чтобы изучить': 'Select to examine',
    'ЗАКРЫТО': 'CLOSED', 'Ты нашёл': 'You found the', 'правильный след.': 'right trail.', 'Эта версия': 'This theory', 'не раскрылась.': 'did not hold up.',
    'Эта версия оказалась неверной. Ниже — правильный ответ и мотив преступника. Дело можно оставить на потом или начать заново.': 'This theory was incorrect. Below are the correct answer and the culprit’s motive. You can leave the case for later or start over.',
    'ВРЕМЯ': 'TIME', 'ПОДСКАЗКИ': 'HINTS', 'НАГРАДА': 'REWARD', 'Уже начислена': 'Already awarded', 'ПРЕСТУПНИК': 'CULPRIT', 'МОТИВ': 'MOTIVE', 'КАК ЭТО ПРОИЗОШЛО': 'HOW IT HAPPENED',
    'Две версии не подтвердились. Дело можно оставить на потом или начать заново: материалы будут доступны, а решения, таймер и подсказки сбросятся.': 'Neither attempt was correct. You can leave the case for later or start over. Materials will remain available, while choices, timer, and hints will reset.',
    'Вернуться к делам': 'Back to cases', 'Пройти заново': 'Play again', 'Оставить на потом': 'Leave for later', 'Попробовать легче': 'Try an easier level', 'Показать разбор материалов': 'Show case review', 'Скрыть разбор': 'Hide review',
    'Показать разбор': 'Show case review', 'РАЗБОР РАССЛЕДОВАНИЯ': 'CASE REVIEW', 'Как складывалась версия': 'How the theory came together', 'Ключевые материалы': 'Key materials',
    'Ты изучил эту улику': 'You examined this clue', 'Эта улика осталась неизученной': 'This clue was not examined', 'Связи на твоей доске': 'Connections on your board', 'Связь отмечена на доске': 'Connection is on your board', 'Эту связь можно было провести': 'This connection could have been made',
    'ЛОЖНЫЕ СЛЕДЫ': 'RED HERRINGS', 'Материалы дела · ': 'Case material · ', 'Показания · ': 'Testimony · ', 'Заметка расследования': 'Investigation note',
    'ДЕЛО № ': 'CASE NO. ', 'ПОДСКАЗКА ': 'HINT ', 'осталось · −1 ★': 'left · −1 ★',
    'Лёгкий': 'Easy', 'Средний': 'Medium', 'Сложный': 'Hard', 'Детали заметнее': 'Details are more obvious', 'Нужно сопоставлять': 'Compare the clues', 'Больше внимания к деталям': 'Pay closer attention to detail',
    'Последний сигнал': 'The Last Signal', 'Немой эфир': 'Silent Broadcast', 'Пустая рама': 'The Empty Frame', 'Белый след': 'The White Trace',
    'Обсерватория': 'Observatory', 'Радиостанция «Вега»': 'Vega Radio Station', 'Городская галерея': 'City Art Gallery', 'Полярная станция «Север-12»': 'North-12 Polar Station',
    'КРАЖА': 'THEFT', 'ПРОПАЖА ЗАПИСИ': 'MISSING RECORDING', 'КРАЖА КАРТИНЫ': 'ART THEFT', 'ПРОПАЖА ОБРАЗЦА': 'MISSING SPECIMEN',
    'Компас исчез из запертой витрины во время вечернего показа. В зале было 63 гостя, а свет погас на 90 секунд.': 'A compass vanished from a locked display during an evening presentation. There were 63 guests in the hall, and the lights went out for 90 seconds.',
    'Оригинальная катушка первого эфира исчезла во время юбилейной передачи. В эфире была тишина ровно 74 секунды.': 'The original reel of the first broadcast vanished during an anniversary program. The broadcast went silent for exactly 74 seconds.',
    'Картина «Синий сад» исчезла во время благотворительного вечера. Рама и стекло остались целы.': 'The painting “Blue Garden” vanished during a charity evening. The frame and glass were left intact.',
    'Фрагмент метеорита пропал из охлаждаемого бокса во время перехода на резервный генератор.': 'A meteorite fragment disappeared from a refrigerated case during a switch to the backup generator.',
    'Компас «Полярная звезда»': '“North Star” Compass', 'Мастер-катушка «Первый сигнал»': 'Master Reel “First Signal”', 'Картина «Синий сад»': 'Painting “Blue Garden”', 'Фрагмент метеорита «Белый след»': 'Meteorite Fragment “White Trace”',
    'Волонтёрка у входа': 'Entrance volunteer', 'Ведущая лекции': 'Lecture host', 'Фотограф мероприятия': 'Event photographer', 'Сотрудница уборки': 'Cleaning staff',
  },
};

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('dedektiv-language') === 'en' ? 'en' : 'ru'; } catch { return 'ru'; }
  });
  useEffect(() => { try { localStorage.setItem('dedektiv-language', language); } catch { /* Storage may be unavailable. */ } }, [language]);
  const t = (text) => {
    if (language !== 'en' || typeof text !== 'string') return text;
    if (dictionary.en[text]) return dictionary.en[text];
    for (const [source, translated] of Object.entries(dictionary.en)) {
      if (source.endsWith(' ') && text.startsWith(source)) return `${translated}${text.slice(source.length)}`;
    }
    return text;
  };
  return { language, setLanguage, t };
}
