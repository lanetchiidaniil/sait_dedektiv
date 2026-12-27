import { useEffect, useState } from 'react';

const dictionary = {
  en: {
    'Никита Ларин': 'Nikita Larin',
    'СВЯЗИ НА ДОСКЕ': 'BOARD CONNECTIONS',
    'Созданные связи': 'Created connections',
    Связи: 'Connections',
    'К нитям': 'Back to threads',
    'Пока нет созданных связей.': 'No connections yet.',
    'ЗИМНЕЕ ОФОРМЛЕНИЕ': 'WINTER DECOR',
    'Праздничная зима в «Дедективе»': 'A festive winter in Dedektiv',
    'В шапке сайта можно включить гирлянду и снег. На главной появилась ёлка с подарками и интерактивным новогодним письмом: оно раскрывается в центре экрана, а конверт после этого падает.':
      'Turn on the garland and snow from the site header. The home page now has a tree, presents, and an interactive New Year letter that opens in the center before the envelope drops.',
    'Детали каждого прохождения в рейтинге': 'Per-case details in the rankings',
    'В личной истории наград показывается время прохождения. В общем рейтинге для каждого дела отображаются название, сложность и время.':
      'Your personal rewards now show completion times. The global ranking lists the case, difficulty, and time for each run.',
    'Закрыть меню': 'Close menu',
    'Открыть меню': 'Open menu',
    Язык: 'Language',
    Текст: 'Text size',
    'На телефоне · 2': 'Phone layout · 2 columns',
    РЕЙТИНГ: 'RANKING',
    'Уточнено предупреждение перед прохождением': 'Clarified the first-run notice',
    'Вошедшим игрокам объясняется, что первая успешная попытка попадёт в рейтинг. Игровое имя нужно заполнить перед началом. Гостям показано отдельное пояснение.':
      'Signed-in players are told that a successful first attempt enters the ranking. A player name is required before starting. Guests see a separate explanation.',
    'Меню и форма аккаунта на небольших экранах': 'Mobile menu and account form',
    'На узких экранах кнопки шапки открываются через меню. Окно аккаунта стало шире, а поля регистрации и кнопки получили больше места.':
      'Header actions now open in a menu on narrow screens. The account dialog is wider, with more room for registration fields and buttons.',
    АККАУНТЫ: 'ACCOUNTS',
    'Аккаунты и онлайн-рейтинг': 'Player accounts and online ranking',
    'Создай профиль игрока, чтобы сохранять награды в аккаунте и участвовать в рейтинге. Учитывается первая попытка дела на каждой сложности. Играть без аккаунта по-прежнему можно.':
      'Create a player profile to save rewards to your account and enter the ranking. The first attempt at each case and difficulty counts. Guest play remains available.',
    'ПРОФИЛЬ ИГРОКА': 'PLAYER PROFILE',
    'Мой аккаунт': 'My account',
    Регистрация: 'Sign up',
    Вход: 'Sign in',
    Аккаунт: 'Account',
    'Игровое имя': 'Player name',
    Пароль: 'Password',
    'Создать аккаунт': 'Create account',
    'Уже есть аккаунт? Войти': 'Already have an account? Sign in',
    Войти: 'Sign in',
    Выйти: 'Sign out',
    'Сохранить профиль': 'Save profile',
    'Профиль сохранён.': 'Profile saved.',
    'Аккаунт создан.': 'Account created.',
    'Проверь почту и подтверди адрес по ссылке.':
      'Check your email and confirm your address using the link.',
    'Вход выполнен.': 'Signed in.',
    'Не удалось выполнить запрос.': 'The request failed.',
    'Для аккаунтов нужно подключение Supabase.': 'Accounts require a Supabase connection.',
    'Войти или зарегистрироваться': 'Sign in or register',
    'Добавить игровое имя': 'Add a player name',
    'Ты вошёл в аккаунт, поэтому успешный результат первой попытки сохранится в рейтинге вместе со временем и звёздами. Повторные прохождения этого дела на этой сложности не меняют результат.':
      'You are signed in, so a successful first attempt will be saved to the ranking with your time and stars. Later attempts at this case and difficulty will not change the result.',
    'Это первое прохождение на выбранной сложности. Без аккаунта игра сохранит время и прогресс только в этом браузере. Чтобы попасть в рейтинг, войди или зарегистрируйся до начала.':
      'This is your first attempt at this difficulty. Without an account, your time and progress are saved only in this browser. Sign in or register before starting to enter the ranking.',
    'Для участия в рейтинге войди в аккаунт до начала первой попытки. Без аккаунта можно играть и сохранять прогресс в этом браузере.':
      'Sign in before your first attempt to enter the ranking. You can also play and save progress in this browser without an account.',
    'Сохранено в аккаунте': 'Saved to your account',
    'Все дела': 'All cases',
    'Все сложности': 'All difficulties',
    Дело: 'Case',
    Сложность: 'Difficulty',
    'Загрузка…': 'Loading…',
    'Рейтинг пока недоступен.': 'Ranking is currently unavailable.',
    'В рейтинге пока нет результатов.': 'No ranking results yet.',
    'сек.': 'sec.',
    дел: 'cases',
    'Не удалось сохранить результат в рейтинге.': 'Could not save the ranking result.',
    'Для онлайн-рейтинга войди в аккаунт до начала первой попытки. Без аккаунта тоже можно играть.':
      'Sign in before your first attempt to enter the online ranking. You can also play without an account.',
    'Дело можно пройти без аккаунта. Личные заметки хранятся в этом браузере. Для рейтинга войди до первой попытки.':
      'You can play without an account. Personal notes stay in this browser. Sign in before your first attempt for ranking.',
    ОНЛАЙН: 'ONLINE',
    'Supabase подключён к сайту': 'Supabase connected to the site',
    'Командные комнаты и редактор дел работают через Supabase на GitHub Pages. Вход администратора подтверждается по почте, а гости могут присоединяться к команде без регистрации.':
      'Team rooms and the case editor use Supabase on GitHub Pages. Administrators verify their email to sign in, and guests can join a team without registering.',
    'В каталоге 12 дел': '12 cases in the catalog',
    'Добавлены восемь новых историй. Каждое дело имеет версии для трёх уровней сложности со своими уликами и разгадкой.':
      'Eight new stories have been added. Each case has three difficulty versions with their own evidence and solution.',
    РЕДАКТОР: 'EDITOR',
    'Защищённый редактор дел': 'Protected case editor',
    'Редактор получил золотую кнопку. При подключённом Supabase вход подтверждается ссылкой на почте, а администратор может изменять существующие дела и создавать новые.':
      'The editor now has a gold button. With Supabase connected, email links verify sign-in, and administrators can edit existing cases and create new ones.',
    'Варианты списка дел': 'Case catalog layouts',
    'Переключай список между одним, двумя и тремя столбцами и компактным видом. Браузер запоминает выбранный вариант.':
      'Switch between one, two, or three columns and a compact view. Your browser remembers the selected layout.',
    'Вид списка дел': 'Case list view',
    'Следующий вид': 'Next view',
    'Один столбец': 'One column',
    'Два столбца': 'Two columns',
    'Три столбца': 'Three columns',
    'Только значки': 'Icons and titles',
    'Редактор дел': 'Case editor',
    Кража: 'Theft',
    Мошенничество: 'Fraud',
    Шантаж: 'Blackmail',
    'Страховое мошенничество': 'Insurance fraud',
    'Похищение животного': 'Animal abduction',
    'Незаконный оборот наркотиков': 'Illicit drug trafficking',
    'Налоговое мошенничество': 'Tax fraud',
    'Отмывание денег': 'Money laundering',
    'Похищение человека': 'Kidnapping',
    Убийство: 'Homicide',
    Другое: 'Other',
    'На главную': 'Home',
    'ВРЕМЯ ДЕЛА': 'CASE TIME',
    КОМАНДА: 'TEAM',
    'Мои звёзды и рейтинг': 'My stars and ranking',
    Светлая: 'Light',
    Тёмная: 'Dark',
    Блокнот: 'Notebook',
    Доска: 'Board',
    Хронология: 'Timeline',
    Карта: 'Map',
    Главная: 'Home',
    Пауза: 'Pause',
    Осмотр: 'Scene',
    Допросы: 'Interviews',
    Улики: 'Evidence',
    Обвинение: 'Accusation',
    'ИНТЕРАКТИВНЫЕ ДЕТЕКТИВНЫЕ ИСТОРИИ': 'INTERACTIVE DETECTIVE STORIES',
    'Каждая улика': 'Every clue',
    'что-то значит.': 'means something.',
    'Собирай показания. Сопоставляй детали. Найди правду, пока кто-то не успел скрыть её навсегда.':
      'Gather testimony. Compare the details. Find the truth before someone hides it for good.',
    'Начать расследование': 'Start investigating',
    'Продолжить расследование': 'Continue investigation',
    'Есть код команды? Присоединиться': 'Have a team code? Join',
    'Сольный прогресс хранится в этом браузере': 'Solo progress is saved in this browser',
    'ПЕРВОЕ ДЕЛО': 'FIRST CASE',
    персонажей: 'characters',
    улик: 'clues',
    'уровня сложности': 'difficulty levels',
    'Открыть дело': 'Open case',
    'ДЕДЕКТИВ © 2026': 'DEDEKTIV © 2026',
    'ПЕРВОЕ ДЕЛО · ДЕМО-ВЕРСИЯ': 'FIRST CASE · DEMO VERSION',
    '← На главную': '← Home',
    'ШАГ 01 · ПОДГОТОВКА': 'STEP 01 · PREPARATION',
    'Выбери уровень': 'Choose your',
    'сложности.': 'difficulty.',
    'У каждой сложности своя версия дела и свой виновник. Чем выше уровень, тем больше связей понадобится восстановить.':
      'Each difficulty has its own case and culprit. Higher levels require you to connect more clues.',
    'Дело можно пройти без аккаунта. Личные заметки хранятся в этом браузере; онлайн-профили и таблица результатов появятся позже.':
      'You can play without an account. Personal notes stay in this browser; online profiles and rankings will be added later.',
    Продолжить: 'Continue',
    ДЕДЕКТИВ: 'DEDEKTIV',
    '← Назад к сложности': '← Back to difficulty',
    'ШАГ 02 · ': 'STEP 02 · ',
    'Выбери дело.': 'Choose a case.',
    'В каждом деле — отдельная история. Выбери расследование, которое хочешь начать.':
      'Each case tells a different story. Choose the investigation you want to begin.',
    персонажей: 'characters',
    'Звёзды за ': 'Stars for ',
    'Открыть дело': 'Open case',
    'Дело на подходе': 'New case coming soon',
    'Новая история готовится': 'A new story is in the works',
    'ШАГ 01 · ПОДГОТОВКА': 'STEP 01 · PREPARATION',
    '← К списку дел': '← Back to cases',
    'СОЛО ИЛИ КОМАНДА': 'SOLO OR TEAM',
    'Играть одному': 'Play solo',
    'Создать команду': 'Create a team',
    'ОБЪЕКТ № ': 'OBJECT NO. ',
    'гостей в зале': 'guests in the hall',
    персонажей: 'characters',
    'Это демо-прохождение без аккаунта: таймер работает во время дела, а онлайн-рейтинг пока не подключён.':
      'This is a demo without an account. The timer runs during the case; online rankings are not connected yet.',
    'ЭТАП 02 · ПОКАЗАНИЯ': 'STAGE 02 · TESTIMONY',
    'Сначала — люди.': 'Start with the people.',
    'Выбери персонажа и задай ему вопрос. Одежда каждого указана на момент происшествия.':
      'Choose a person and ask a question. Each profile shows what they were wearing at the time.',
    Свидетели: 'Witnesses',
    Подозреваемые: 'Suspects',
    'Все гости были на показе, но не каждый мог наблюдать за витриной.':
      'All guests attended the event, but not everyone could see the display case.',
    СВИДЕТЕЛЬ: 'WITNESS',
    ПОДОЗРЕВАЕМЫЙ: 'SUSPECT',
    лет: 'years old',
    ВНЕШНОСТЬ: 'APPEARANCE',
    'ОДЕЖДА ВО ВРЕМЯ СОБЫТИЯ': 'CLOTHING AT THE TIME',
    'ГДЕ НАХОДИЛСЯ': 'LOCATION',
    ВОПРОСЫ: 'QUESTIONS',
    'Выбери тему для допроса': 'Choose a topic to ask about',
    Показания: 'Testimony',
    'Предыдущее показание': 'Previous statement',
    'Следующее показание': 'Next statement',
    '✓ Уже добавлено': '✓ Already added',
    '＋ Добавить показание в блокнот': '＋ Add statement to notebook',
    'Допрос начат': 'Interview started',
    'Этот свидетель ещё не опрошен': 'This witness has not been interviewed yet',
    '● ЗАПИСАНО': '● RECORDED',
    '○ ОЖИДАЕТ': '○ WAITING',
    '← К месту происшествия': '← Back to the scene',
    'Перейти к уликам': 'Continue to evidence',
    'Опросить свидетелей · ': 'Interview witnesses · ',
    'ЭТАП 03 · АНАЛИЗ': 'STAGE 03 · ANALYSIS',
    'Улики не лгут.': 'The evidence does not lie.',
    'Изучи каждый материал, затем сопоставь его с показаниями и карточками персонажей.':
      'Study each item, then compare it with testimony and character profiles.',
    'Материалы дела': 'Case materials',
    'Некоторые связи становятся заметны только при сравнении нескольких улик. Нажми на карточку, чтобы изучить её.':
      'Some connections only emerge when clues are compared. Select a card to examine it.',
    'ИЗУЧЕНО ✓': 'STUDIED ✓',
    'НАЖМИ, ЧТОБЫ ИЗУЧИТЬ': 'SELECT TO EXAMINE',
    '← Вернуться к показаниям': '← Back to testimony',
    'Собрать версию': 'Build your theory',
    'Изучить улики · ': 'Study evidence · ',
    'ФИНАЛЬНЫЙ ЭТАП · ВЕРСИЯ СЛЕДСТВИЯ': 'FINAL STAGE · YOUR THEORY',
    'Назови виновного.': 'Name the culprit.',
    'Выбери подозреваемого и объясни, как он совершил преступление.':
      'Choose a suspect and explain how they committed the crime.',
    ВЫБРАН: 'SELECTED',
    ВЫБРАТЬ: 'CHOOSE',
    'МОТИВ И ВЕРСИЯ': 'MOTIVE AND THEORY',
    'Почему и как это произошло?': 'Why and how did it happen?',
    'Выбери мотив и версию, которые лучше всего объясняют улики.':
      'Choose the motive and theory that best explain the evidence.',
    '← Вернуться к уликам': '← Back to evidence',
    'Вынести на голосование': 'Put to a vote',
    'Предъявить обвинение': 'Make accusation',
    'КОМНАТА ОЖИДАНИЯ': 'LOBBY',
    Соберите: 'Gather your',
    'команду.': 'team.',
    'Поделись кодом с участниками. Когда все будут готовы, лидер начнёт расследование.':
      'Share the code with your team. The leader can start the investigation when everyone is ready.',
    'КОД ПРИГЛАШЕНИЯ · ОДНОРАЗОВЫЙ': 'ONE-TIME INVITATION CODE',
    'Скопировать код': 'Copy code',
    Сложность: 'Difficulty',
    Участники: 'Players',
    'СОСТАВ КОМАНДЫ': 'TEAM ROSTER',
    'Игроков:': 'Players:',
    ЛИДЕР: 'LEADER',
    'Ждём второго участника': 'Waiting for another player',
    'Начать расследование': 'Start investigating',
    'Покинуть комнату': 'Leave room',
    '← Назад': '← Back',
    'КОМАНДНОЕ РАССЛЕДОВАНИЕ': 'TEAM INVESTIGATION',
    'Дело раскрывают': 'Solve the case',
    'вместе.': 'together.',
    'Гости могут присоединиться без аккаунта. Код комнаты действует только для этой сессии.':
      'Guests can join without an account. The room code is valid for this session only.',
    'ТВОЁ ИМЯ В КОМАНДЕ': 'YOUR TEAM NAME',
    'НОВАЯ КОМНАТА': 'NEW ROOM',
    'Ты станешь лидером. После создания получишь код из трёх букв и трёх цифр и сможешь пригласить до семи участников.':
      'You will be the leader. After creating the room, you will get a code with three letters and three numbers and can invite up to seven players.',
    'Создаём комнату…': 'Creating room…',
    'Создать комнату': 'Create room',
    'КОД ПРИГЛАШЕНИЯ': 'INVITATION CODE',
    'Вступить в команду': 'Join a team',
    'КОД ИЗ 3 БУКВ И 3 ЦИФР': 'CODE WITH 3 LETTERS AND 3 NUMBERS',
    'Ищем комнату…': 'Finding room…',
    Присоединиться: 'Join',
    'Лидер начнёт игру, когда команда будет готова. Дело можно будет изучать самостоятельно, а важные решения команда примет голосованием.':
      'The leader will start when the team is ready. Everyone can study the case independently, and the team will decide key choices by voting.',
    'Включить светлую': 'Switch to light',
    'НОВОГОДНЕЕ ПОЗДРАВЛЕНИЕ': 'NEW YEAR GREETING',
    'Тёплая весточка': 'A warm holiday note',
    'Нажми на конверт — внутри поздравление': 'Tap the envelope to read a holiday greeting',
    'Открыть новогоднее поздравление': 'Open the New Year greeting',
    'ОТ ДЕТЕКТИВНОГО БЮРО': 'FROM THE DETECTIVE BUREAU',
    'С Новым годом!': 'Happy New Year!',
    'Пусть в новом году загадки раскрываются, хорошие новости приходят чаще, а рядом всегда будут надёжные люди.':
      'May mysteries unfold, good news arrive often, and dependable people always be by your side in the year ahead.',
    'Желаем тепла, здоровья, вдохновения и побольше поводов для радости. Спасибо, что расследуешь вместе с нами!':
      'Wishing you warmth, good health, inspiration, and many reasons to be happy. Thanks for investigating with us!',
    'С теплом, команда Дедектива': 'Warmly, the Dedektiv team',
    'Включить зимнее оформление': 'Turn on winter decorations',
    'Выключить зимнее оформление': 'Turn off winter decorations',
    тёмную: 'dark',
    тему: ' theme',
    Включить: 'Switch to',
    светлую: 'light',
    тёмную: 'dark',
    тему: 'theme',
    '← К списку дел': '← Back to cases',
    'Выбери дело.': 'Choose a case.',
    Улик: 'clues',
    улик: 'clues',
    'Звёзды за ': 'Stars for ',
    'ОБЪЕКТ № ': 'OBJECT NO. ',
    'Играть одному': 'Play solo',
    'КОМАНДНОЕ РАССЛЕДОВАНИЕ': 'TEAM INVESTIGATION',
    'Дело раскрывают': 'Solve the case',
    'вместе.': 'together.',
    'Гости могут присоединиться без аккаунта. Код комнаты действует только для этой сессии.':
      'Guests can join without an account. The room code is valid for this session only.',
    'ТВОЁ ИМЯ В КОМАНДЕ': 'YOUR TEAM NAME',
    'Например, Мира': 'For example, Mira',
    'Ты станешь лидером. После создания получишь код из трёх букв и трёх цифр и сможешь пригласить до семи участников.':
      'You will be the leader. After creating the room, you will get a code with three letters and three numbers and can invite up to seven players.',
    'Создаём комнату…': 'Creating room…',
    'КОД ИЗ 3 БУКВ И 3 ЦИФР': 'CODE WITH 3 LETTERS AND 3 NUMBERS',
    'Ищем комнату…': 'Finding room…',
    'КОМНАТА ОЖИДАНИЯ': 'LOBBY',
    Соберите: 'Gather your',
    'команду.': 'team.',
    'Поделись кодом с участниками. Когда все будут готовы, лидер начнёт расследование.':
      'Share the code with your team. The leader can start the investigation when everyone is ready.',
    'КОД ПРИГЛАШЕНИЯ · ОДНОРАЗОВЫЙ': 'ONE-TIME INVITATION CODE',
    'Скопировать код': 'Copy code',
    'СОСТАВ КОМАНДЫ': 'TEAM ROSTER',
    'Игроков:': 'Players:',
    ЛИДЕР: 'LEADER',
    'Ждём второго участника': 'Waiting for another player',
    'Лидер начнёт игру, когда команда будет готова. Дело можно будет изучать самостоятельно, а важные решения команда примет голосованием.':
      'The leader will start when the team is ready. Everyone can study the case independently, and the team will decide key choices by voting.',
    'Покинуть комнату': 'Leave room',
    'ЭТАП 02 · ПОКАЗАНИЯ': 'STAGE 02 · TESTIMONY',
    'Сначала — люди.': 'Start with the people.',
    'Выбери персонажа и задай ему вопрос. Одежда каждого указана на момент происшествия.':
      'Choose a person and ask a question. Each profile shows what they were wearing at the time.',
    Свидетели: 'Witnesses',
    Подозреваемые: 'Suspects',
    'Все гости были на показе, но не каждый мог наблюдать за витриной.':
      'All guests attended the event, but not everyone could see the display case.',
    СВИДЕТЕЛЕЙ: 'WITNESSES',
    ОПРОШЕНО: 'INTERVIEWED',
    ВНЕШНОСТЬ: 'APPEARANCE',
    'ОДЕЖДА ВО ВРЕМЯ СОБЫТИЯ': 'CLOTHING AT THE TIME',
    'ГДЕ НАХОДИЛСЯ': 'LOCATION',
    ВОПРОСЫ: 'QUESTIONS',
    'Выбери тему для допроса': 'Choose a topic to ask about',
    лет: 'years old',
    'Открыть блокнот': 'Open notebook',
    'Допрос начат': 'Interview started',
    'Этот свидетель ещё не опрошен': 'This witness has not been interviewed yet',
    '● ЗАПИСАНО': '● RECORDED',
    '○ ОЖИДАЕТ': '○ WAITING',
    'Перейти к уликам': 'Continue to evidence',
    'Опросить свидетелей · ': 'Interview witnesses · ',
    'ЭТАП 03 · АНАЛИЗ': 'STAGE 03 · ANALYSIS',
    'Улики не лгут.': 'The evidence does not lie.',
    'Изучи каждый материал, затем сопоставь его с показаниями и карточками персонажей.':
      'Study each item, then compare it with testimony and character profiles.',
    МАТЕРИАЛОВ: 'ITEMS',
    ИЗУЧЕНО: 'STUDIED',
    'Некоторые связи становятся заметны только при сравнении нескольких улик. Нажми на карточку, чтобы изучить её.':
      'Some connections only emerge when clues are compared. Select a card to examine it.',
    'ИЗУЧЕНО ✓': 'STUDIED ✓',
    'НАЖМИ, ЧТОБЫ ИЗУЧИТЬ': 'SELECT TO EXAMINE',
    'Изучить улики · ': 'Study evidence · ',
    'ФИНАЛЬНЫЙ ЭТАП · ВЕРСИЯ СЛЕДСТВИЯ': 'FINAL STAGE · YOUR THEORY',
    'Назови виновного.': 'Name the culprit.',
    'Выбери подозреваемого и объясни, как он совершил преступление.':
      'Choose a suspect and explain how they committed the crime.',
    'ПОПЫТКА 01': 'ATTEMPT 01',
    'ПОПЫТКА 02': 'ATTEMPT 02',
    '· ИСПОЛЬЗОВАНА': '· USED',
    '· ДОСТУПНА': '· AVAILABLE',
    ВЫБРАН: 'SELECTED',
    ВЫБРАТЬ: 'CHOOSE',
    'МОТИВ И ВЕРСИЯ': 'MOTIVE AND THEORY',
    'Почему и как это произошло?': 'Why and how did it happen?',
    'Выбери мотив и версию, которые лучше всего объясняют улики.':
      'Choose the motive and theory that best explain the evidence.',
    '← Вернуться к уликам': '← Back to evidence',
    'Вынести на голосование': 'Put to a vote',
    'Предъявить обвинение': 'Make accusation',
    '← К месту происшествия': '← Back to the scene',
    ДЕЛО: 'CASE',
    'МЕСТО ПРОИСШЕСТВИЯ': 'CRIME SCENE',
    АКТИВНО: 'ACTIVE',
    'ПЕРВАЯ ЗАДАЧА': 'FIRST TASK',
    'С чего начнём?': 'Where should we start?',
    'Выбери первое действие. Оно откроет отдельную сцену, затем ты сможешь изучить остальные материалы.':
      'Choose your first action. It opens a scene; then you can examine the rest of the case materials.',
    'С чего команда начнёт расследование?': 'Where should the team begin the investigation?',
    'ПЕРВЫЙ ШАГ': 'FIRST STEP',
    'ОТКРЫТАЯ ЗАЦЕПКА': 'OPEN LEAD',
    'может прояснить этот след.': 'may be able to clarify this lead.',
    'Записать зацепку и поговорить': 'Save lead and interview',
    'Ты можешь вернуться к уже открытым материалам на любом этапе расследования.':
      'You can return to any unlocked material at any stage of the investigation.',
    Соберите: 'Gather your',
    'команду.': 'team.',
    'Например, Мира': 'For example, Mira',
    Дело: 'Case',
    Сложность: 'Difficulty',
    'В каждом деле — отдельная история. Выбери расследование, которое хочешь начать.':
      'Each case tells a different story. Choose the investigation you want to begin.',
    'ДЕДЕКТИВ · КОМАНДА': 'DEDEKTIV · TEAM',
    'МЕСТО ПРОИСШЕСТВИЯ': 'CRIME SCENE',
    АКТИВНО: 'ACTIVE',
    'ПЕРВАЯ ЗАДАЧА': 'FIRST TASK',
    'С чего начнём?': 'Where should we start?',
    'Выбери первое действие. Оно откроет отдельную сцену, затем ты сможешь изучить остальные материалы.':
      'Choose your first action. It opens a scene; then you can examine the rest of the case materials.',
    'С чего команда начнёт расследование?': 'Where should the team begin the investigation?',
    'ПЕРВЫЙ ШАГ': 'FIRST STEP',
    'ОТКРЫТАЯ ЗАЦЕПКА': 'OPEN LEAD',
    'может прояснить этот след.': 'may be able to clarify this lead.',
    'Записать зацепку и поговорить': 'Save lead and interview',
    'Ты можешь вернуться к уже открытым материалам на любом этапе расследования.':
      'You can return to any unlocked material at any stage of the investigation.',
    СУПЕР: 'SUPER',
    'Нажми, чтобы изучить': 'Select to examine',
    ЗАКРЫТО: 'CLOSED',
    'Ты нашёл': 'You found the',
    'правильный след.': 'right trail.',
    'Эта версия': 'This theory',
    'не раскрылась.': 'did not hold up.',
    'Эта версия оказалась неверной.': 'This theory was incorrect.',
    'Можно вернуться к материалам и попробовать ещё раз. Ответ и подробный разбор откроются отдельно.':
      'You can return to the case materials and try again. The answer and detailed review are available separately.',
    ВРЕМЯ: 'TIME',
    ПОДСКАЗКИ: 'HINTS',
    НАГРАДА: 'REWARD',
    'Уже начислена': 'Already awarded',
    ПРЕСТУПНИК: 'CULPRIT',
    'ОШИБОЧНОЕ ОБВИНЕНИЕ': 'WRONG ACCUSATION',
    МОТИВ: 'MOTIVE',
    'КАК ЭТО ПРОИЗОШЛО': 'HOW IT HAPPENED',
    'Две версии не подтвердились. Дело можно оставить на потом или начать заново: материалы будут доступны, а решения, таймер и подсказки сбросятся.':
      'Neither attempt was correct. You can leave the case for later or start over. Materials will remain ' +
      'available, while choices, timer, and hints will reset.',
    'Вернуться к делам': 'Back to cases',
    'Пройти заново': 'Play again',
    'Оставить на потом': 'Leave for later',
    'Попробовать легче': 'Try an easier level',
    'Показать ответ и разбор': 'Reveal answer and review',
    'Скрыть ответ и разбор': 'Hide answer and review',
    'Показать разбор материалов': 'Show case review',
    'Скрыть разбор': 'Hide review',
    'Показать разбор': 'Show case review',
    'РАЗБОР РАССЛЕДОВАНИЯ': 'CASE REVIEW',
    'Как складывалась версия': 'How the theory came together',
    'Ключевые материалы': 'Key materials',
    'Ты изучил эту улику': 'You examined this clue',
    'Эта улика осталась неизученной': 'This clue was not examined',
    'Связи на твоей доске': 'Connections on your board',
    'Связь отмечена на доске': 'Connection is on your board',
    'Эту связь можно было провести': 'This connection could have been made',
    'ЛОЖНЫЕ СЛЕДЫ': 'RED HERRINGS',
    'Материалы дела · ': 'Case material · ',
    'Показания · ': 'Testimony · ',
    'Заметка расследования': 'Investigation note',
    'ДЕЛО № ': 'CASE NO. ',
    'ПОДСКАЗКА ': 'HINT ',
    'осталось · −1 ★': 'left · −1 ★',
    'ПЕРВОЕ ПРОХОЖДЕНИЕ · ': 'FIRST PLAYTHROUGH · ',
    'Перед началом расследования': 'Before the investigation',
    'Это первая попытка на выбранной сложности. Таймер и прогресс сохранятся в этом браузере. Для сохранения результата в аккаунте и общего рейтинга регистрация пока не подключена.':
      'This is your first attempt at this difficulty. Your timer and progress will be saved in this ' +
      'browser. Account registration is not connected yet, so results cannot be saved to a profile or ' +
      'global ranking.',
    'Больше не показывать это предупреждение': 'Do not show this warning again',
    'Вернуться к делу': 'Back to the case',
    'Продолжить без онлайн-рейтинга': 'Continue without online rankings',
    'ЛИЧНЫЙ ПРОГРЕСС': 'PERSONAL PROGRESS',
    'Мои звёзды': 'My stars',
    'Общий рейтинг': 'Global ranking',
    '← Мои звёзды': '← My stars',
    'ВСЕГО ЗВЁЗД': 'TOTAL STARS',
    'Награды за дела': 'Case rewards',
    прохождение: 'playthrough',
    прохождений: 'playthroughs',
    'Команда · ': 'Team · ',
    ' чел.': ' players',
    Соло: 'Solo',
    'Заверши дело, чтобы получить первые звёзды.': 'Complete a case to earn your first stars.',
    'Сохраняется в этом браузере': 'Saved in this browser',
    'Рейтинг игроков': 'Player ranking',
    'Общий рейтинг появится после подключения регистрации и общей базы результатов. Сейчас звёзды сохраняются только в этом браузере и не видны другим игрокам.':
      'The global ranking will be available after account registration and a shared results database are ' +
      'connected. For now, stars are saved only in this browser and are not visible to other players.',
    'Рейтинг зарегистрированных игроков': 'Ranking of registered players',
    Закрыть: 'Close',
    'ЛИЧНЫЕ ЗАМЕТКИ': 'PERSONAL NOTES',
    'Блокнот расследования': 'Investigation notebook',
    'Записывай наблюдения и версии своими словами. Блокнот виден только тебе.':
      'Write down your observations and theories in your own words. Only you can see this notebook.',
    'МОИ ЗАПИСИ': 'MY NOTES',
    'Например: время отключения не совпадает с планом…':
      'For example: the blackout time does not match the schedule…',
    'Сохранённые показания': 'Saved statements',
    'Удалить из блокнота': 'Remove from notebook',
    'Сохраняется вместе с прогрессом расследования': 'Saved with your investigation progress',
    Готово: 'Done',
    'ФРАГМЕНТ ОДЕЖДЫ': 'CLOTHING DETAIL',
    'ЖУРНАЛ ДОСТУПА': 'ACCESS LOG',
    НАБЛЮДЕНИЕ: 'OBSERVATION',
    'ДЕТАЛЬ ВЫДЕЛЕНА ДЛЯ ЛЁГКОГО УРОВНЯ': 'DETAIL HIGHLIGHTED FOR EASY MODE',
    'Улика изучена': 'Clue examined',
    'Открой наблюдение, чтобы отметить улику изученной':
      'Open the observation to mark this clue as examined',
    'Записать в материалы': 'Save to case materials',
    Закрыть: 'Close',
    'РАССЛЕДОВАНИЕ ПРИОСТАНОВЛЕНО': 'INVESTIGATION PAUSED',
    'Можно перевести дух.': 'Take a moment.',
    'Таймер остановлен. Материалы дела временно недоступны.':
      'The timer is stopped. Case materials are temporarily unavailable.',
    'Команда сможет продолжить, когда лидер снимет паузу.':
      'The team can continue when the leader resumes the game.',
    'Продолжить расследование': 'Resume investigation',
    'Подсказки закончились': 'No hints left',
    Подсказка: 'Hint',
    'МАТЕРИАЛЫ РАССЛЕДОВАНИЯ': 'INVESTIGATION MATERIALS',
    'Хронология событий': 'Timeline of events',
    'Закрыть хронологию': 'Close timeline',
    Время: 'Time',
    'Что происходило': 'What happened',
    'Здесь появятся события, когда ты изучишь улики или откроешь показания.':
      'Events will appear here when you examine clues or reveal testimony.',
    'Открыто записей: ': 'Entries shown: ',
    'Вернуться к делу': 'Return to case',
    'ПЛАН ПОМЕЩЕНИЙ · ВИД СВЕРХУ': 'FLOOR PLAN · TOP VIEW',
    'Нажми на комнату, чтобы посмотреть, кто там находился и какие улики уже найдены.':
      'Select a room to see who was there and which clues have been found.',
    'План помещений: ': 'Floor plan: ',
    'Схематический план ': 'Schematic floor plan: ',
    'изученных улик: ': 'clues examined: ',
    'ПЛАН ПОМЕЩЕНИЙ · СХЕМА НЕ В МАСШТАБЕ': 'FLOOR PLAN · NOT TO SCALE',
    'ВЫБРАННОЕ ПОМЕЩЕНИЕ': 'SELECTED ROOM',
    ЛЮДИ: 'PEOPLE',
    'Пока никто не отмечен.': 'No one is listed here yet.',
    'ИЗУЧЕННЫЕ МАТЕРИАЛЫ': 'EXAMINED MATERIALS',
    'Улики из этой комнаты появятся здесь после изучения.':
      'Clues from this room will appear here after you examine them.',
    'Комнаты можно осматривать в любом порядке': 'You can inspect the rooms in any order.',
    'Закрыть карту': 'Close map',
    Доска: 'Board',
    ДЕЛО: 'CASE',
    'ЛИЧНЫЕ ЗАМЕТКИ': 'PERSONAL NOTES',
    'Доска расследования': 'Investigation board',
    'ТОЛЬКО ПРОСМОТР': 'VIEW ONLY',
    'Закрыть доску': 'Close board',
    МАТЕРИАЛЫ: 'MATERIALS',
    'ОТКРЫТЫЕ МАТЕРИАЛЫ': 'OPEN MATERIALS',
    Открытые: 'Unlocked',
    'Участник пока не разместил карточки на доске.':
      'This player has not placed any cards on the board yet.',
    'Изучи улику или открой показание — они появятся здесь.':
      'Examine a clue or reveal testimony to see it here.',
    'Добавить заметку': 'Add a note',
    'Название заметки': 'Note title',
    'Содержание заметки…': 'Note text…',
    'Прикрепить к доске': 'Add to board',
    'На доске пока нет карточек': 'There are no cards on this board yet',
    'Начни собирать свою версию': 'Start building your theory',
    'Перетащи материал сюда или выбери его в списке слева.':
      'Drag a material here or select it from the list on the left.',
    'Связи между материалами': 'Connections between materials',
    'Переместить начало связи': 'Move connection start',
    'Переместить конец связи': 'Move connection end',
    'Изменить заметку к связи': 'Edit connection note',
    'Добавить заметку к связи': 'Add connection note',
    'Убрать карточку': 'Remove card',
    НИТКИ: 'THREADS',
    'Выбери цвет': 'Choose a color',
    'Выбери цвет нитки': 'Choose a thread color',
    'Цвет нити': 'Thread color',
    нить: 'thread',
    'Отменить (Ctrl/⌘ Z)': 'Undo (Ctrl/⌘ Z)',
    'Отменить действие': 'Undo action',
    'Повторить (Ctrl/⌘ Shift Z)': 'Redo (Ctrl/⌘ Shift Z)',
    'Повторить действие': 'Redo action',
    'Очистить всю доску': 'Clear the whole board',
    Очистить: 'Clear',
    'Теперь нажми на карточку, которую хочешь связать с выбранной.':
      'Now select the card you want to connect to the current one.',
    'Заметка к линии': 'Connection note',
    'Почему эти материалы связаны?': 'Why are these materials connected?',
    Сохранить: 'Save',
    Удалить: 'Delete',
    'ДОСКИ КОМАНДЫ': 'TEAM BOARDS',
    Полученные: 'Received',
    'Открыть доску: ': 'Open board: ',
    'Открыть доску участника ': 'Open player’s board ',
    'Твоя доска личная. Остальные участники увидят её только после отправки.':
      'Your board is private. Teammates can see it after you share it.',
    'Вернуться к своей доске': 'Return to my board',
    'Вы действительно хотите полностью очистить доску?':
      'Are you sure you want to clear the entire board?',
    'Материалы дела останутся в расследовании. Очистятся только карточки и связи на этой доске.':
      'Case materials will remain available. Only cards and connections on this board will be cleared.',
    Отмена: 'Cancel',
    'Да, очистить': 'Yes, clear',
    Белая: 'White',
    Красная: 'Red',
    Синяя: 'Blue',
    Золотая: 'Gold',
    Зелёная: 'Green',
    'Эти доказательства уже связаны': 'These pieces of evidence are already connected',
    'Открой заметку': 'Open note',
    'Записать зацепку': 'Save lead',
    Показание: 'Testimony',
    Улика: 'Clue',
    'Заметка на доске': 'Board note',
    'Кабинет хранителя': 'Curator’s office',
    'Главный зал': 'Main hall',
    'Служебный коридор': 'Service corridor',
    Подсобка: 'Storage room',
    Фойе: 'Foyer',
    Радиоархив: 'Radio archive',
    Аппаратная: 'Control room',
    'Студия эфира': 'Broadcast studio',
    Реставрационная: 'Restoration room',
    'Выставочный зал': 'Exhibition hall',
    'Кабинет куратора': 'Curator’s office',
    Электрощитовая: 'Electrical room',
    'Пост охраны': 'Security post',
    Генераторная: 'Generator room',
    'Лаборатория образцов': 'Specimen lab',
    Диспетчерская: 'Dispatch room',
    Медблок: 'Medical room',
    Радиорубка: 'Radio room',
    Кухня: 'Kitchen',
    'Грузовой проход': 'Cargo passage',
    'Складской отсек': 'Storage bay',
    'Наблюдательный купол': 'Observation dome',
    Ангар: 'Hangar',
    Переход: 'Connector',
    'Рабочий кабинет рядом с залом.': 'An office next to the hall.',
    'Здесь проходил показ и стояла витрина.':
      'The presentation took place here, where the display case stood.',
    'Проход связывает зал и служебные помещения.':
      'A passage connecting the hall with staff areas.',
    'Помещение для чехлов и оборудования.': 'Storage for equipment cases and gear.',
    'Входная зона и билетный стол.': 'Entrance area and ticket desk.',
    'Здесь хранилась мастер-катушка.': 'The master reel was kept here.',
    'Комната микшера, оборудования и запасных ключей.':
      'Room with the mixing desk, equipment, and spare keys.',
    'Микрофон ведущей и эфирный пульт.': 'The host’s microphone and broadcast console.',
    'Проход к архиву, аппаратной и подсобным комнатам.':
      'A passage to the archive, control room, and storage rooms.',
    'Вход и стойка регистрации гостей.': 'Entrance and guest check-in desk.',
    'Мастерская для осмотра и упаковки картин.': 'Workshop for inspecting and packing paintings.',
    'Основной зал, где висела картина «Синий сад».':
      'The main hall where “Blue Garden” was displayed.',
    'Кабинет рядом с восточной стеной зала.': 'Office beside the east wall of the hall.',
    'Соединяет зал, мастерскую и комнаты персонала.':
      'Connects the hall, workshop, and staff rooms.',
    'Пульт управления освещением галереи.': 'Gallery lighting control panel.',
    'Пост видеонаблюдения и хранения тележки.': 'CCTV station and cart storage.',
    'Резервный генератор и панель переключения. Здесь находился инженер Кирилл.':
      'Backup generator and switching panel. Engineer Kirill was stationed here.',
    'Охлаждаемый бокс с метеоритным фрагментом. Здесь работал геолог Саша.':
      'Refrigerated case holding the meteorite fragment. Geologist Sasha worked here.',
    'Рабочее место начальника и журнал станции.': 'The station chief’s desk and station log.',
    'Внутренний коридор между лабораторными и жилыми помещениями.':
      'Interior corridor between laboratory and living quarters.',
    'Медицинский кабинет рядом с лабораторным коридором.':
      'Medical room beside the laboratory corridor.',
    'Рабочее место радиста у наружного шлюза.': 'Radio operator’s post by the outer airlock.',
    'Кухня у грузового прохода. Здесь повар готовил ужин и выдавал термоконтейнеры.':
      'Kitchen by the cargo passage. The cook prepared dinner and issued insulated containers here.',
    'Грузовой путь связывает служебную часть станции со складом и ангаром.':
      'Cargo route connecting the station’s service area to the storage bay and hangar.',
    'Термоконтейнеры, грузовые накладные и сани. Здесь работала кладовщица Лара.':
      'Insulated containers, cargo manifests, and sleds. Storekeeper Lara worked here.',
    'Пост фотографа и окно на северное сияние.':
      'Photographer’s station and a window facing the northern lights.',
    'Место стоянки самолёта и грузовых саней.': 'Parking area for the aircraft and cargo sleds.',
    'Соединяет служебный и грузовой коридоры.': 'Connects the service and cargo corridors.',
    'ОБЩЕЕ РЕШЕНИЕ': 'TEAM DECISION',
    'КОМАНДНОЕ ГОЛОСОВАНИЕ': 'TEAM VOTE',
    'Раунд ': 'Round ',
    ' из 2 · Проголосовало ': ' of 2 · Votes submitted: ',
    ' из ': ' of ',
    'Если все проголосуют, таймер остановится.': 'The timer ends early once everyone has voted.',
    'Повторное голосование снова завершилось ничьей. Теперь ответ выбирает лидер команды.':
      'The revote ended in another tie. The team leader will now choose the answer.',
    'Никто не проголосовал за минуту. Лидер может взять подсказку, поставить игру на паузу или запустить голосование ещё раз.':
      'No one voted within one minute. The leader can take a hint, pause the game, or start another vote.',
    'голос.': 'votes',
    'Выбрать ответ': 'Choose answer',
    'Лидер выбирает итоговый ответ…': 'The leader is choosing the final answer…',
    'Взять подсказку · −1 ★': 'Take a hint · −1 ★',
    'Голосовать ещё раз': 'Vote again',
    'Ожидаем решение лидера команды…': 'Waiting for the team leader’s decision…',
    'Не удалось принять голос.': 'Could not submit your vote.',
    'Не удалось зафиксировать ответ.': 'Could not confirm the answer.',
    Пауза: 'Pause',
    осталось: 'left',
    'Эти доказательства уже связаны': 'These pieces of evidence are already connected',
    'Выбери две карточки': 'Select two cards',
    'Связать ниткой': 'Connect with a thread',
    заметка: 'note',
    'Отправляем…': 'Sending…',
    '↗ Поделиться доской': '↗ Share board',
    'не удалось': 'could not',
    слишком: 'too large',
    'ЛИЧНЫЙ ПРОГРЕСС': 'PERSONAL PROGRESS',
    Прохождение: 'playthrough',
    'Награды за дела': 'Case rewards',
    'Рейтинг игроков': 'Player ranking',
    'Рейтинг зарегистрированных игроков': 'Registered player ranking',
    'План помещений: ': 'Floor plan: ',
    'Схематический план ': 'Schematic floor plan: ',
    'Открыто записей: ': 'Entries shown: ',
    'Карта места': 'Location map',
    'ДЕЛО № 001': 'CASE NO. 001',
    'РАССЛЕДОВАНИЕ · ДЕМО': 'INVESTIGATION · DEMO',
    'Бюро нераскрытых дел': 'Unsolved Cases Bureau',
    Лёгкий: 'Easy',
    Средний: 'Medium',
    Сложный: 'Hard',
    'Детали заметнее': 'Details are more obvious',
    'Нужно сопоставлять': 'Compare the clues',
    'Больше внимания к деталям': 'Pay closer attention to detail',
    'ДЕЛО № 001': 'CASE NO. 001',
    ОТКРЫТО: 'OPEN',
    'ПОСЛЕДНИЙ СИГНАЛ': 'THE LAST SIGNAL',
    ОБСЕРВАТОРИЯ: 'OBSERVATORY',
    ОБЪЕКТ: 'OBJECT',
    ПРОПАЛ: 'MISSING',
    'ПЕРВОЕ ДЕЛО · ДЕМО-ВЕРСИЯ': 'FIRST CASE · DEMO VERSION',
    'Последний сигнал': 'The Last Signal',
    'Немой эфир': 'Silent Broadcast',
    'Пустая рама': 'The Empty Frame',
    'Белый след': 'The White Trace',
    Обсерватория: 'Observatory',
    'Радиостанция «Вега»': 'Vega Radio Station',
    'Городская галерея': 'City Art Gallery',
    'Полярная станция «Север-12»': 'North-12 Polar Station',
    КРАЖА: 'THEFT',
    'ПРОПАЖА ЗАПИСИ': 'MISSING RECORDING',
    'КРАЖА КАРТИНЫ': 'ART THEFT',
    'ПРОПАЖА ОБРАЗЦА': 'MISSING SPECIMEN',
    'Компас исчез из запертой витрины во время вечернего показа. В зале было 63 гостя, а свет погас на 90 секунд.':
      'A compass vanished from a locked display during an evening presentation. There were 63 guests in the hall, and the lights went out for 90 seconds.',
    'Оригинальная катушка первого эфира исчезла во время юбилейной передачи. В эфире была тишина ровно 74 секунды.':
      'The original reel of the first broadcast vanished during an anniversary program. The broadcast went silent for exactly 74 seconds.',
    'Картина «Синий сад» исчезла во время благотворительного вечера. Рама и стекло остались целы.':
      'The painting “Blue Garden” vanished during a charity evening. The frame and glass were left intact.',
    'Фрагмент метеорита пропал из охлаждаемого бокса во время перехода на резервный генератор.':
      'A meteorite fragment disappeared from a refrigerated case during a switch to the backup generator.',
    'Компас «Полярная звезда»': '“North Star” Compass',
    'Мастер-катушка «Первый сигнал»': 'Master Reel “First Signal”',
    'Картина «Синий сад»': 'Painting “Blue Garden”',
    'Фрагмент метеорита «Белый след»': 'Meteorite Fragment “White Trace”',
    'Волонтёрка у входа': 'Entrance volunteer',
    'Ведущая лекции': 'Lecture host',
    'Фотограф мероприятия': 'Event photographer',
    'Сотрудница уборки': 'Cleaning staff',
    'Лиза Миронова': 'Liza Mironova',
    'Елена Орлова': 'Elena Orlova',
    'Тимур Ахметов': 'Timur Akhmetov',
    'Софья Климова': 'Sofya Klimova',
    'Дарья Нечаева': 'Darya Nechaeva',
    'Антон Власов': 'Anton Vlasov',
    'Вера Соколова': 'Vera Sokolova',
    'Павел Руденко': 'Pavel Rudenko',
    'Марк Белецкий': 'Mark Beletsky',
    'Надежда Белова': 'Nadezhda Belova',
    'Дмитрий Грошин': 'Dmitry Groshin',
    'Алиса Берн': 'Alisa Bern',
    'Роза Мельник': 'Rosa Melnik',
    'Борис Левин': 'Boris Levin',
    'Ирина Волкова': 'Irina Volkova',
    'Олег Серебряков': 'Oleg Serebryakov',
    'Михаил Громов': 'Mikhail Gromov',
    'Виктор Барсов': 'Viktor Barsov',
    'Нина Орлова': 'Nina Orlova',
    'Роман Седов': 'Roman Sedov',
    'Полина Марк': 'Polina Mark',
    'Тамара Коваль': 'Tamara Koval',
    'Игорь Белый': 'Igor Bely',
    'Ева Ланская': 'Eva Lanskaya',
    'Лев Мирский': 'Lev Mirsky',
    'Денис Кравец': 'Denis Kravets',
    'Влад Ортис': 'Vlad Ortiz',
    'Мара Белова': 'Mara Belova',
    'Павел Гринь': 'Pavel Hryn',
    'Зоя Нечаева': 'Zoya Nechaeva',
    'Тимофей Круг': 'Timofey Krug',
    'Лара Мельник': 'Lara Melnik',
    'Саша Руденко': 'Sasha Rudenko',
    'Юрий Корнев': 'Yuri Kornev',
    'Кирилл Лис': 'Kirill Lis',
    'Максим Дорн': 'Maksim Dorn',
    'Техник показа': 'Presentation technician',
    'Хранительница обсерватории': 'Observatory curator',
    'Старший охранник': 'Head of security',
    'Коллекционер, гость показа': 'Collector and event guest',
    'Ведущая радиостанции': 'Radio host',
    'Помощник архивариуса': 'Archive assistant',
    'Фотограф юбилея': 'Anniversary photographer',
    'Администратор гостей': 'Guest administrator',
    'Хранительница радиоархива': 'Radio archive curator',
    'Начальник охраны': 'Head of security',
    'Звукорежиссёр прямого эфира': 'Live broadcast sound engineer',
    'Коллекционер и гость': 'Collector and guest',
    'Ведущая вечера': 'Event host',
    'Регистратор выставки': 'Exhibition registrar',
    Фотограф: 'Photographer',
    'Электрик здания': 'Building electrician',
    'Реставратор картин': 'Painting restorer',
    'Куратор галереи': 'Gallery curator',
    'Коллекционер и гость': 'Collector and guest',
    'Врач полярной станции': 'Polar station doctor',
    Радист: 'Radio operator',
    'Фотограф экспедиции': 'Expedition photographer',
    Повар: 'Cook',
    Кладовщица: 'Storekeeper',
    'Геолог экспедиции': 'Expedition geologist',
    'Начальник станции': 'Station chief',
    'Инженер энергосистемы': 'Power systems engineer',
    'Пилот снабжения': 'Supply pilot',
    'Что было в темноте?': 'What happened in the dark?',
    '«Когда погас свет, в боковом проходе мелькнул силуэт. Я как раз помогала гостям у входа и обернулась только на секунду — ни лица, ни направления толком не разглядела».':
      '“When the lights went out, I caught a glimpse of a figure in the side passage. I was helping guests ' +
      'at the entrance and only turned for a second. I could not make out the face or which way they went.”',
    'Силуэт в проходе': 'Figure in the passage',
    'Все гости оставались на местах?': 'Did all the guests stay in their seats?',
    '«Не могу сказать наверняка. Несколько человек зашевелились, а я следила за парой гостей возле двери. В темноте легко было принять сотрудника за одного из посетителей».':
      '“I cannot say for sure. A few people moved around, and I was watching two guests near the door. In ' +
      'the dark, it would be easy to mistake a staff member for a visitor.”',
    'Суета в зале': 'Movement in the hall',
    'Когда планировался эффект?': 'When was the light effect scheduled?',
    '«Я объявила гостям: световой эффект начнётся в 20:15 и продлится ровно минуту. Отключение началось раньше и длилось дольше».':
      '“I told the guests the light effect would begin at 8:15 p.m. and last exactly one minute. The blackout began earlier and lasted longer.”',
    'Расхождение во времени': 'Time discrepancy',
    'Что происходило на сцене?': 'What happened on stage?',
    '«Я продолжала лекцию. Когда свет погас, проектор тоже отключился, хотя по плану должен был работать автономно».':
      '“I kept giving the lecture. When the lights went out, the projector shut down too, even though it was supposed to run independently.”',
    'Пульт управления светом': 'Lighting controls',
    'Покажите фотографии': 'Show me the photographs',
    '«На одном кадре в отражении витрины виден человек. Сначала это просто силуэт. При увеличении можно разобрать часть одежды, но лица всё равно не видно».':
      '“One photo shows someone reflected in the display case. At first it is only a silhouette. Zooming in ' +
      'reveals part of the clothing, but the face is still hidden.”',
    'Фотография с отражением': 'Photo with a reflection',
    'Когда сделан снимок?': 'When was the photo taken?',
    '«Камера показывает 20:14. Я снимал зал через несколько секунд после того, как свет погас».':
      '“The camera shows 8:14 p.m. I photographed the hall a few seconds after the lights went out.”',
    'Время на фотографии': 'Timestamp on the photo',
    'Что вы слышали?': 'What did you hear?',
    '«Во время темноты я услышала два коротких удара колёс о порог, а потом закрылась одна из служебных дверей. Самого человека я не видела».':
      '“During the blackout I heard wheels bump the threshold twice, then one of the staff doors shut. I did not see the person.”',
    'След в служебном коридоре': 'Trace in the service corridor',
    'Куда ведёт коридор?': 'Where does the corridor lead?',
    '«Из зала коридор ведёт в служебную часть: там есть подсобка, архив и комната персонала. По звуку я не поняла, куда именно свернула тележка».':
      '“The corridor leads from the hall to the staff area, with a storage room, archive, and staff room. ' +
      'From the sound, I could not tell where the cart turned.”',
    'Маршрут в служебную часть': 'Route through the staff area',
    'Кто выходил из здания?': 'Who left the building?',
    '«После начала показа через главный вход никто не выходил. Гости оставались внутри, пока охрана не разрешила разойтись».':
      '“No one left through the main entrance after the presentation began. Guests stayed inside until security let them leave.”',
    'Выходы из здания': 'Building exits',
    'Где был Павел?': 'Where was Pavel?',
    '«Павел ненадолго заходил в фойе ответить по рации и вернулся ещё до того, как включили свет».':
      '“Pavel briefly came into the foyer to answer his radio, then returned before the lights came back on.”',
    'Алиби охранника': 'Guard’s alibi',
    'Что вы делали перед показом?': 'What were you doing before the presentation?',
    '«Я проверил аппаратуру и передал дежурство. После начала лекции следил за своей частью оборудования».':
      '“I checked the equipment and handed over my shift. After the lecture began, I watched over my part of the equipment.”',
    'Подготовка к показу': 'Presentation setup',
    'Кто мог менять программу?': 'Who could change the program?',
    '«Доступ к настройкам был у нескольких сотрудников. Я не проверял, кто входил в систему в тот вечер».':
      '“Several staff members could access the settings. I did not check who signed into the system that evening.”',
    'Доступ к системе': 'System access',
    'Кто имел ключ от витрины?': 'Who had the display case key?',
    '«Основной ключ хранится у меня. Запасные выдаются сотрудникам под запись. В тот вечер я проверяла экспозицию перед показом».':
      '“I keep the main key. Spare keys are issued to staff and logged. That evening, I checked the exhibit before the presentation.”',
    'Журнал ключей': 'Key log',
    'Где вы находились?': 'Where were you?',
    '«Я готовила документы в кабинете. После показа заметила, что витрина открыта, а компаса нет».':
      '“I was preparing documents in my office. After the presentation, I noticed the display case was open and the compass was gone.”',
    'Положение хранительницы': 'Curator’s whereabouts',
    'Почему камера не сняла витрину?': 'Why did the camera not capture the display case?',
    '«Камера у колонны не охватывает витрину напрямую. Архив наблюдения хранится на посту, доступ к нему отмечается в журнале».':
      '“The camera by the column does not directly cover the display case. Footage is stored at the security post, and access is recorded in a log.”',
    'Камеры наблюдения': 'Security cameras',
    'Кто проходил через служебную часть?': 'Who passed through the staff area?',
    '«Я не могу видеть весь коридор с поста. Доступ сотрудников отмечается карточками, а не поимённо вручную».':
      '“I cannot see the whole corridor from my post. Staff access is recorded by keycards, not entered manually by name.”',
    'Пост охраны': 'Security post',
    'Зачем вы интересовались компасом?': 'Why were you interested in the compass?',
    '«Я предлагал музею официально купить его. Мне отказали. Я остался на лекцию, потому что давно хотел посмотреть обсерваторию».':
      '“I offered to buy it from the museum officially. They refused. I stayed for the lecture because I had wanted to see the observatory for a long time.”',
    'Мотив коллекционера': 'Collector’s motive',
    'Что было в вашей сумке?': 'What was in your bag?',
    '«Каталог аукциона, блокнот и очки для чтения. Сумку проверили, компаса там не было».':
      '“An auction catalogue, a notebook, and reading glasses. They searched the bag; the compass was not inside.”',
    'Сумка гостя': 'Guest’s bag',
    'Миниатюрное телосложение': 'Petite build',
    'Среднее телосложение': 'Average build',
    'Спортивное телосложение': 'Athletic build',
    'Плотное телосложение': 'Stocky build',
    'Худощавое телосложение': 'Slim build',
    'Среднее телосложение, немного сутулится': 'Average build, slightly stooped',
    'Стройное телосложение': 'Slender build',
    'Широкоплечий, крепкого телосложения': 'Broad-shouldered, sturdy build',
    'Длинные тёмные волосы, собраны в косу': 'Long dark hair, braided',
    'Тёмно-русые волосы до плеч': 'Dark blond shoulder-length hair',
    'Чёрные кудрявые волосы, короткая борода': 'Black curly hair, short beard',
    'Короткие седые волосы': 'Short gray hair',
    'Русые волосы собраны в хвост, веснушки': 'Light brown hair in a ponytail, freckles',
    'Короткие тёмно-русые волосы, серо-голубые глаза': 'Short dark blond hair, gray-blue eyes',
    'Тёмные волосы собраны в низкий пучок, тонкие очки':
      'Dark hair in a low bun, thin-framed glasses',
    'Короткие седые волосы, небольшие усы': 'Short gray hair, small mustache',
    'Светло-каштановые волосы, аккуратная борода, круглые очки':
      'Light brown hair, neat beard, round glasses',
    'У входа в зал': 'At the hall entrance',
    'На сцене у проектора': 'On stage by the projector',
    'У колонны сбоку от рядов': 'By the column beside the seating rows',
    'В служебном коридоре за залом': 'In the service corridor behind the hall',
    'У окна билетного стола в фойе': 'At the ticket desk window in the foyer',
    'У светового пульта в западной части зала':
      'At the lighting console in the west side of the hall',
    'В кабинете рядом с залом': 'In the office beside the hall',
    'У двери служебного коридора': 'By the service corridor door',
    'В первом ряду, примерно в трёх метрах от витрины':
      'In the front row, about three metres from the display case',
    'Горчичный свитер, ярко-красный шарф, чёрные джинсы и белые кеды. Чёрный тканевый рюкзак с круглым значком.':
      'Mustard sweater, bright red scarf, black jeans, and white sneakers. Black canvas backpack with a round pin.',
    'Светло-серая рубашка, тёмно-синий жилет с эмблемой обсерватории, чёрные брюки и белые кеды.':
      'Light gray shirt, navy vest with the observatory emblem, black trousers, and white sneakers.',
    'Охристый свитер, светло-коричневая жилетка фотографа с большим карманом, тёмные джинсы и кроссовки. На шее две камеры.':
      'Ochre sweater, light brown photographer’s vest with a large pocket, dark jeans, and sneakers. Two cameras hang from his neck.',
    'Светло-серая рабочая туника с голубой окантовкой, тёмно-синие брюки и мягкая нескользящая обувь. На поясе связка хозяйственных ключей.':
      'Light gray work tunic with blue trim, navy trousers, and soft non-slip shoes. A ring of maintenance keys hangs from her belt.',
    'Белая рубашка, бирюзовый жилет, чёрные брюки и чёрные балетки. Бейдж на белой ленте.':
      'White shirt, turquoise vest, black trousers, and black flats. Her ID badge is on a white lanyard.',
    'Тёмно-синее рабочее поло с двумя горизонтальными светоотражающими полосами на каждом рукаве; чёрные рабочие брюки, чёрные кроссовки, пропуск на синем шнурке и поясная сумка для инструментов.':
      'Navy work polo with two horizontal reflective stripes on each sleeve; black work trousers and ' +
      'sneakers, an ID badge on a blue lanyard, and a waist tool pouch.',
    'Тёмно-зелёный жакет, кремовая блузка, чёрные брюки и тёмно-коричневые туфли на низком каблуке. Бейдж на красной ленте.':
      'Dark green jacket, cream blouse, black trousers, and dark brown low-heeled shoes. Her ID badge is on a red lanyard.',
    'Графитовая форма с одной жёлтой светоотражающей полосой на плечах и спине, чёрный ремень с рацией и чёрные ботинки.':
      'Graphite uniform with one yellow reflective stripe across the shoulders and back, black radio belt, and black boots.',
    'Бордовое пальто, серый шарф, тёмно-синие брюки и коричневые кожаные перчатки. Небольшая чёрная сумка через плечо.':
      'Burgundy coat, gray scarf, navy trousers, and brown leather gloves. Small black shoulder bag.',
    'Компас исчез.': 'The compass is gone.',
    'Свет только что включился. Гости ещё в зале, а витрина пуста.':
      'The lights just came back on. Guests are still in the hall, but the display case is empty.',
    'Компас «Полярная звезда»': '“North Star” Compass',
    'Осмотреть витрину': 'Inspect the display case',
    'Начать с места пропажи': 'Start at the scene of the disappearance',
    'Замок не повреждён': 'The lock is undamaged',
    'Стекло цело, на внутренней кромке замка заметна тонкая латунная пыль. Витрину открывали аккуратно.':
      'The glass is intact. Fine brass dust marks the inside edge of the lock, suggesting the case was opened carefully.',
    'Ты знаешь, что предмет взяли из закрытой витрины, но пока не знаешь, кто имел ключ.':
      'You know the item was taken from a locked case, but you do not yet know who had the key.',
    'Проверить расписание': 'Check the schedule',
    'Сверить показ и отключение': 'Compare the presentation and blackout times',
    'Свет погас раньше': 'The lights went out early',
    'Елена объявила эффект на 20:15 длительностью минуту. Свет погас на минуту раньше и вернулся через 90 секунд.':
      'Elena announced a one-minute effect at 8:15 p.m. The lights went out a minute early and returned after 90 seconds.',
    'Отключение не совпадает с планом шоу. Кто-то мог изменить программу.':
      'The blackout does not match the show schedule. Someone may have changed the program.',
    'Поговорить с фотографом': 'Talk to the photographer',
    'Спросить о снимке из темноты': 'Ask about the photograph taken in the dark',
    'На стекле есть отражение': 'There is a reflection in the glass',
    'Тимур показывает общий кадр. У витрины виден силуэт, но лицо скрыто, а детали рукава пока неразличимы.':
      'Timur shows you a wide shot. A figure is visible by the display case, but the face is hidden and sleeve details cannot yet be made out.',
    'Фотографию можно будет изучить отдельно в разделе улик.':
      'You can examine the photograph later in the evidence section.',
    'Витрина с компасом': 'Compass display case',
    'Замок цел. Стекло не повреждено.': 'The lock is intact. The glass is undamaged.',
    Осмотр: 'Inspection',
    'Цифровая запись': 'Digital record',
    Документ: 'Document',
    'Вещественное доказательство': 'Physical evidence',
    След: 'Trace',
    'Чехол для оборудования': 'Equipment case',
    'Программа освещения': 'Lighting program',
    'Журнал выдачи ключей': 'Key issue log',
    'Отражение на стекле': 'Reflection in the glass',
    'Служебный коридор': 'Service corridor',
    'Световой эффект был изменён до начала показа.':
      'The light effect was changed before the presentation.',
    'Замок цел. Стекло не повреждено.': 'The lock is intact. The glass is undamaged.',
    'На первом кадре виден только силуэт.': 'The first frame shows only a silhouette.',
    'У порога заметен свежий след колёс.': 'Fresh wheel tracks are visible by the threshold.',
    'Внутри обнаружены волокна и записка.': 'Fibres and a note were found inside.',
    'На кромке замка видна тонкая латунная пыль. Следов удара или попытки отжать стекло нет.':
      'Fine brass dust is visible along the edge of the lock. There are no impact marks or signs that anyone tried to force the glass.',
    'Замок закрывается без повреждений. На внутренней кромке есть свежие металлические частицы.':
      'The lock closes without damage. Fresh metal particles are visible along its inner edge.',
    'На внутренней кромке — мелкие частицы металла. Стекло и рама не деформированы.':
      'Fine metal particles mark the inner edge. The glass and frame are undistorted.',
    'Витрину открыли ключом; через стекло предмет не доставали.':
      'The display case was opened with a key; the item was not taken through the glass.',
    'План: 20:15 на 60 секунд. Фактически: 20:14 на 90 секунд. Изменение внесено с учётной записи техника Антона.':
      'Scheduled: 8:15 p.m. for 60 seconds. Actual: 8:14 p.m. for 90 seconds. The change was made from technician Anton’s account.',
    'В программе время стоит 20:14–20:15:30. Объявленный эффект: 20:15–20:16. В журнале изменений — `a.vlasov`.':
      'The program shows 8:14–8:15:30 p.m. The announced effect was 8:15–8:16 p.m. The change log lists `a.vlasov`.',
    'Запись `a.vlasov`: изменение длительности и времени отключения за две минуты до события. Сверь с планом лекции.':
      'The `a.vlasov` log shows the blackout time and duration were changed two minutes before the event. Compare it with the lecture schedule.',
    'Отключение было задано вручную, а не вызвано случайной аварией.':
      'The blackout was set manually; it was not caused by an accidental failure.',
    'Запасной ключ получил Антон. В графе возврата есть отметка, но Вера подтверждает, что сама её не ставила.':
      'Anton received the spare key. There is a return mark in the log, but Vera says she did not make it.',
    'Подпись получения принадлежит Антону. Отметка возврата похожа на подпись, но написана другим почерком.':
      'Anton signed for the key. The return mark resembles his signature, but the handwriting is different.',
    'Сопоставь две подписи в строке выдачи. Вера не принимала ключ лично.':
      'Compare the two signatures in the log. Vera did not receive the key in person.',
    'У Антона была возможность оставить у себя запасной ключ.':
      'Anton had a chance to keep the spare key.',
    'Увеличь область рукава: на нём две горизонтальные серебристые полосы. Сравни их с карточками персонажей.':
      'Zoom in on the sleeve: it has two horizontal silver stripes. Compare them with the character profiles.',
    'В отражении различимы две параллельные светлые линии на рукаве.':
      'Two parallel light-coloured lines can be made out on the sleeve in the reflection.',
    'Увеличенный фрагмент показывает две узкие отражающие полосы на тёмной ткани.':
      'The enlarged fragment shows two narrow reflective stripes on dark fabric.',
    'Две полосы совпадают с рабочим поло Антона. У Павла одна полоса на плечах, у остальных описана другая одежда.':
      'The two stripes match Anton’s work polo. Pavel has one stripe across his shoulders, and the other profiles describe different clothing.',
    'След узких колёс идёт от зала к подсобке. В подсобке хранится чехол для оборудования.':
      'Narrow wheel tracks lead from the hall to the storage room, where equipment cases are kept.',
    'Ширина следа совпадает с небольшой тележкой из комнаты оборудования. Софья слышала два удара о порог.':
      'The track width matches a small cart from the equipment room. Sofya heard it bump the threshold twice.',
    'На пыли видна двойная колея, заканчивающаяся у подсобки. Вспомни рассказ Софьи о звуке колёс.':
      'A double track in the dust ends at the storage room. Recall what Sofya said about hearing the wheels.',
    'Предмет могли вывезти из зала вместе с оборудованием.':
      'The item could have been removed from the hall with the equipment.',
    'Витрина с компасом': 'Compass display case',
    'Замок цел; на кромке осталась латунная пыль.':
      'The lock is intact; brass dust remains along its edge.',
    'Журнал программы показа': 'Presentation program log',
    'Свет выключили на 90 секунд вместо штатной минуты.':
      'The lights were off for 90 seconds instead of the scheduled minute.',
    'Журнал главного ключа': 'Main key log',
    'Ключ вернулся в сейф позже, чем указано в записи.':
      'The key was returned to the safe later than the log states.',
    'След у архивной комнаты': 'Tracks by the archive room',
    'След колёс заканчивается у служебного архива.': 'Wheel tracks end at the staff archive.',
    'Упаковка в архиве': 'Package in the archive',
    'Внутри найдены волокна витрины и письмо покупателя.':
      'Display case fibres and a letter from a buyer were found inside.',
    'Внеплановый интервал добавлен под учётной записью хранителя `v.sokolova`. Изменение внесли за две минуты до отключения.':
      'An unscheduled interval was added under curator account `v.sokolova` two minutes before the blackout.',
    'У хранителя был доступ к расписанию, а отключение подготовили заранее.':
      'The curator could access the schedule, and the blackout was prepared in advance.',
    'Вера получила главный ключ перед показом. Отметка о возврате поставлена в 20:22, хотя она утверждает, что не покидала кабинет после начала лекции.':
      'Vera received the main key before the presentation. It was marked as returned at 8:22 p.m., although ' +
      'she says she stayed in her office after the lecture began.',
    'Её слова о том, где она находилась, не совпадают с журналом ключей.':
      'Her account of where she was does not match the key log.',
    'Увеличь область плеча: виден красный шнурок бейджа и кремовая ткань рукава. Сравни с описанием одежды сотрудников.':
      'Zoom in on the shoulder: a red badge lanyard and cream sleeve are visible. Compare them with the staff clothing descriptions.',
    'Красный бейдж и светлый рукав совпадают с одеждой Веры.':
      'The red badge and light-coloured sleeve match Vera’s clothing.',
    'Узкие следы ведут от зала к архивной комнате. Софья слышала, как тележка дважды задела порог.':
      'Narrow tracks lead from the hall to the archive room. Sofya heard a cart bump the threshold twice.',
    'Тележку закатили туда, где Вера хранила документы и упаковку экспонатов.':
      'The cart was pushed to the place where Vera kept documents and exhibit packaging.',
    'В ящике для реставрации обнаружены бархатные волокна витрины, круглый след основания компаса и письмо о встрече с частным покупателем.':
      'A display case velvet fibre, the round outline of the compass base, and a letter arranging a meeting ' +
      'with a private buyer were found in a restoration crate.',
    'Находка связывает Веру с компасом и подготовленной передачей.':
      'The find links Vera to the compass and a planned handover.',
    'Вера использовала ключ хранителя, подменила запись о времени отключения и спрятала компас в архиве перед встречей с покупателем.':
      'Vera used the curator’s key, altered the blackout time in the log, and hid the compass in the archive before meeting a buyer.',
    'Журнал доступа, отметка о главном ключе, отражение красного бейджа и находка в архиве складываются в одну версию. Вера рассчитывала, что короткое отключение спишут на сбой.':
      'The access log, main key entry, red badge reflected in the glass, and the find in the archive point ' +
      'to Vera. She expected the brief blackout to be blamed on a malfunction.',
    'Вера хотела передать компас частному покупателю.':
      'Vera intended to hand the compass over to a private buyer.',
    'Сравни, кто мог войти в систему освещения, с автором изменения времени.':
      'Compare who could access the lighting system with the account that changed the schedule.',
    'Проверь, кто отвечал за главный ключ и чья отметка о возврате не сходится.':
      'Check who was responsible for the main key and whose return entry does not add up.',
    'Увеличь отражение и сравни бейдж и рукав с карточками сотрудников.':
      'Zoom in on the reflection and compare the badge and sleeve with the staff profiles.',
    'Последняя проверка витрины': 'Final display case check',
    'Проверка хранительницы': 'Curator’s check',
    'Что было в расписании шоу?': 'What was on the show schedule?',
    'План показа': 'Show schedule',
    'Что видно на снимке?': 'What can you see in the photo?',
    'Снимок в темноте': 'Photo taken in the dark',
    'На кромке замка свежая латунная пыль. Стекло цело: компас достали ключом.':
      'Fresh brass dust marks the edge of the lock. The glass is intact: the compass was taken with a key.',
    'К витрине подошли с ключом хранителя.':
      'Someone approached the display case with the curator’s key.',
    'Свет погас на 90 секунд вместо штатной минуты.':
      'The lights went out for 90 seconds instead of the scheduled minute.',
    'В журнале доступа есть запись о внеплановом отключении.':
      'The access log records an unscheduled blackout.',
    'Главный ключ': 'Master key',
    'Алиби хранительницы': 'Alibi Keeper',
    'На внутренней кромке замка свежая латунная пыль. Стекло цело: компас достали ключом.':
      'There is fresh brass dust on the inner edge of the lock. The glass is intact: the compass was taken out with a key.',
    '«Перед показом я осмотрела замок и убрала главный ключ. Тогда всё было на месте».':
      '“Before the showing, I inspected the lock and removed the master key. Everything was in place then.”',
    '«Главный ключ я получила перед показом и вернула в сейф к началу лекции. Запасной выдавался под запись».':
      '“I received the main key before the show and returned it to the safe at the beginning of the lecture. The spare one was issued on record.”',
    '«Я объявила гостям начало эффекта в 20:15 и длительность ровно в минуту. Более долгого отключения в плане не было».':
      '“I announced to the guests the start of the effect at 20:15 and the duration of exactly one minute. There was no plan for a longer shutdown.”',
    '«Камера у колонны не видит витрину. За архив я отвечаю, но настройки камеры в тот вечер не менял».':
      '“The camera at the column does not see the display case. I’m responsible for the archive, but I didn’t change the camera settings that evening.”',
    '«В отражении у витрины есть силуэт. Снимок сделан в 20:14; одежду можно рассмотреть только на увеличенном фрагменте».':
      '“In the reflection of the shop window there is a silhouette. The picture was taken at 20:14; the clothes can only be seen in an enlarged fragment.”',
    'Павел отключил свет и перевёл камеру в цикл с поста охраны, воспользовался дежурным ключом и спрятал компас в шкафу охраны. За передачу ему обещали деньги.':
      'Pavel turned off the light and switched the camera to cycle from the security post, used the duty ' +
      'key and hid the compass in the security closet. He was promised money for the transfer.',
    '«После начала лекции я была в кабинете и в зал не выходила. Пустую витрину увидела уже после включения света».':
      '“After the lecture started, I was in the office and did not go out into the hall. I saw the empty display window after the lights were turned on.”',
    'Павел согласился на кражу за обещанное вознаграждение.':
      'Pavel agreed to the theft for the promised reward.',
    'Запись сервисной панели, журнал дежурного ключа, жёлтая полоса на форме, след колёс и спрятанная расписка подтверждают версию. Марк действительно хотел купить компас, но сам к витрине не подходил.':
      'The service panel record, the duty key log, the yellow stripe on the uniform, the wheel mark and the ' +
      'hidden receipt confirm the version. Mark really wanted to buy a compass, but he didn’t go to the ' +
      'display case himself.',
    'Архив наблюдения': 'Surveillance Archive',
    '«Во время отключения я был на посту. Сервисная панель и журнал ключей находятся там же».':
      '“I was on duty during the shutdown. The service panel and key log are located there."',
    'В отражении различимы бейдж и светлый рукав.':
      'A badge and a light sleeve are visible in the reflection.',
    'Камера у витрины': 'Camera at the showcase',
    'Записи поста охраны': 'Security Post Records',
    'Дежурство Павла': "Pavel's duty",
    '«Камера у колонны не видит витрину напрямую. Журнал доступа и настройки коридорной камеры хранятся на посту».':
      '“The camera at the column does not directly see the display case. The access log and corridor camera settings are stored at the post.”',
    'Какой эффект объявили гостям?': 'What effect was announced to the guests?',
    '«Я объявила начало в 20:15 и длительность в минуту. Отключение началось раньше и длилось дольше».':
      '“I announced the start at 20:15 and the duration is one minute. The shutdown started earlier and lasted longer.”',
    'Проверь, кто получал дежурный ключ и где закончился след тележки.':
      'Check who received the duty key and where the cart trail ended.',
    'Сопоставь время отключения с записями доступа к сервисной панели и камерам.':
      'Compare the shutdown time with records of access to the service panel and cameras.',
    'Фотография из зала': 'Photo from the hall',
    'Расхождение в расписании': 'Schedule discrepancy',
    'Что попало в кадр?': 'What was in the frame?',
    '«Я снимал зал в 20:14. На стекле есть отражение человека, но сначала виден только силуэт».':
      '“I rented the hall at 20:14. There is a reflection of a person on the glass, but at first only the silhouette is visible.”',
    'Преступнику понадобился ключ, а не доступ через разбитое стекло.':
      'The criminal needed a key, not access through broken glass.',
    'На внутренней кромке замка свежие металлические частицы. Стекло не повреждено: предмет извлекли ключом.':
      'There are fresh metal particles on the inner edge of the lock. The glass is not damaged: the object was removed with a key.',
    'Сравни жёлтую полосу на фотографии с формой людей, имевших доступ к коридору.':
      'Compare the yellow stripe in the photograph with the shape of the people who had access to the corridor.',
    'В 20:12 с терминала охраны включён повтор прежнего фрагмента камеры. В ту же минуту с сервисной панели отключили освещение коридора.':
      'At 20:12, a replay of the previous camera fragment was turned on from the security terminal. At the ' +
      'same moment, the corridor lighting was turned off from the service panel.',
    'Камера перешла в повтор записи во время отключения.':
      'The camera went into replay recording while disconnected.',
    'Журнал дежурных ключей': 'Duty key log',
    'Журнал поста охраны': 'Security post log',
    'Кто-то с доступом к посту заранее подготовил тёмный проход и скрыл его от камеры.':
      'Someone with access to the post prepared a dark passage in advance and hid it from the camera.',
    'В отражении видна одна жёлтая полоса на плече.':
      'In the reflection, one yellow stripe is visible on the shoulder.',
    'В увеличенном отражении видна жёлтая полоса на плече человека у витрины. Сравни её с формой персонала.':
      'In the enlarged reflection, a yellow stripe is visible on the shoulder of a man near the display case. Compare it with the staff uniform.',
    'Ключ № 02 получил старший смены Павел. Отметка о возврате сделана другим почерком; хранительница её не подтверждает.':
      'Key No. 02 was received by shift supervisor Pavel. The return note is in a different handwriting; the keeper does not confirm it.',
    'У Павла был доступ к ключу и возможность скрыть, что он оставил его у себя.':
      'Pavel had access to the key and the ability to hide the fact that he kept it.',
    'Ключ служебной витрины выдали на смену охране.':
      'The key to the service window was given to replace security.',
    'В шкафу найдены волокна и расписка о платеже.':
      'Fibers and a payment receipt were found in the closet.',
    'Маршрут и след обуви ведут к месту, где Павел нёс дежурство.':
      'The route and shoe print lead to the place where Pavel was on duty.',
    'Одна полоса на плече совпадает с формой Павла.':
      "One stripe on the shoulder matches Paul's uniform.",
    'След тележки ведёт к комнате охраны.': 'The cart trail leads to the security room.',
    'След у поста охраны': 'The trail at the security post',
    'Антон заранее добавил внеплановое отключение, открыл витрину запасным ключом и вынес компас в чехле для оборудования.':
      'Anton added an unscheduled shutdown in advance, opened the display case with a spare key and took out the compass in an equipment case.',
    'В личном шкафу Павла лежат бархатные волокна витрины, круглый отпечаток компаса и расписка: «После передачи — остаток суммы».':
      'In Pavel’s personal closet there are velvet fibers from a display case, a round imprint of a compass ' +
      'and a receipt: “After transfer - the balance of the amount.”',
    'Запись пульта, журнал ключей, отражающие полосы на рукаве, след колёс и содержимое чехла складываются в одну последовательность.':
      'The remote control record, key log, reflective stripes on the sleeve, wheel marks and the contents of the case are put together in one sequence.',
    'На пыли видны широкие колёса, а возле комнаты охраны отпечаток подошвы с глубоким диагональным протектором.':
      'Wide wheels are visible in the dust, and near the security room there is an imprint of a sole with a deep diagonal tread.',
    '«Запасной ключ вернул после ремонта. Отметку в журнале должен был поставить хранитель».':
      '“The spare key was returned after repair. The custodian had to make a note in the journal.”',
    'Содержимое связывает Павла с пропажей и обещанным вознаграждением.':
      'The content connects Pavel with the loss and the promised reward.',
    '«Я проверила компас перед лекцией и закрыла витрину основным ключом. Запасной ключ выдавался отдельно, по журналу».':
      '“I checked the compass before the lecture and locked the display case with the master key. The spare ' +
      'key was issued separately, according to the magazine.”',
    'Антон заранее подготовил кражу и спрятал компас в чехле для оборудования; установленная в деле причина пока не раскрыта.':
      'Anton prepared the theft in advance and hid the compass in an equipment case; The reason established in the case has not yet been disclosed.',
    '«Свет шёл по заранее настроенной программе. Никаких ошибок на консоли я не заметил».':
      '“The light followed a pre-set program. I didn’t notice any errors on the console.”',
    'Возврат ключа': 'Returning the key',
    'Шкаф дежурной смены': 'Duty shift cabinet',
    'Когда витрину запирали?': 'When was the window locked?',
    'Что можно разобрать на фото?': 'What can you make out in the photo?',
    'Порядок доступа к витрине': 'Order of access to the showcase',
    'План и фактическое время': 'Plan and actual time',
    'Увеличь отражение на фотографии и сравни полосы на рукаве с карточками персонажей.':
      'Zoom in on the reflection in the photo and compare the stripes on the sleeve to the character cards.',
    'Какой эффект был запланирован?': 'What effect was intended?',
    '«По плану свет должен был погаснуть в 20:15 на минуту. Фактически это произошло раньше и продлилось полторы минуты».':
      '“According to the plan, the lights were supposed to go out at 20:15 for a minute. In fact, it happened earlier and lasted a minute and a half.”',
    Архив: 'Archive',
    Фотография: 'Photo',
    'Проверь, кто получил запасной ключ и кто действительно подтвердил его возврат.':
      'Check who received the spare key and who actually confirmed its return.',
    '«В отражении виден силуэт у витрины. Я снял его в первые секунды отключения; детали одежды надо увеличить».':
      '“In the reflection you can see a silhouette near the shop window. I took it off in the first seconds ' +
      'of shutdown; the details of the clothing need to be increased.”',
    '162 см': '162 cm',
    '53 кг': '53 kg',
    ЛМ: 'LM',
    '170 см': '170 cm',
    '64 кг': '64 kg',
    ЕО: 'EO',
    'Сопоставь бархатные волокна и форму отпечатка с предметом из витрины. На записке: «Принеси завтра. Оплата после проверки».':
      'Match the velvet fibers and shape of the print with the item in the display case. On the note: “Bring it tomorrow. Payment after verification."',
    'Запасной ключ выдавали на время ремонта.':
      'A spare key was provided for the duration of the repair.',
    'Сравни время и длительность запланированного светового эффекта с записью пульта.':
      'Compare the time and duration of the planned lighting effect with the remote control recording.',
    '158 см': '158 cm',
    ТА: 'TA',
    'В подкладке чехла нашли бархатные волокна витрины и круглый след основания компаса. В кармане — записка о завтрашней встрече.':
      'In the lining of the case they found velvet fibers from a display case and a round trace of the base ' +
      "of a compass. In my pocket is a note about tomorrow's meeting.",
    'Волокна совпадают с подкладкой витрины. В чехле круглый отпечаток; записка обещает оплату после проверки.':
      'The fibers match the display lining. There is a round imprint in the case; the note promises payment after verification.',
    СК: 'SK',
    '165 см': '165 cm',
    '56 кг': '56 kg',
    ДН: 'DN',
    '71 кг': '71 kg',
    '80 кг': '80 kg',
    '181 см': '181 cm',
    АВ: 'AB',
    '166 см': '166 cm',
    'Чехол связывает маршрут из зала с компасом; записка указывает на подготовленную передачу.':
      'The cover connects the route from the hall with a compass; the note indicates a prepared transfer.',
    ВС: 'Sun',
    '62 кг': '62 kg',
    ПР: 'PR',
    '174 см': '174 cm',
    'Сотрудница билетного стола': 'Ticket desk employee',
    МБ: 'MB',
    'Он изменил световую программу, открыл витрину запасным ключом и вынес компас в чехле для оборудования.':
      'He changed the lighting program, opened the display case with a spare key, and brought out the compass in an equipment case.',
    'Он воспользовался запасным ключом, но отключение света было случайным.':
      'He used the spare key, but the blackout was accidental.',
    'Он удалил запись камеры и забрал компас через служебный коридор.':
      'He deleted the camera footage and retrieved the compass through the service corridor.',
    '73 кг': '73 kg',
    '179 см': '179 cm',
    '96 кг': '96 kg',
    '186 см': '186 cm',
    '77 кг': '77 kg',
    'Осмотреть архив': 'View the archive',
    'Футляр открывали без взлома.': 'The case was opened without breaking.',
    'Она изменила журнал ключей, чтобы скрыть пропажу компаса.':
      'She altered the key log to hide the loss of the compass.',
    'Он подменил компас на копию, чтобы музей согласился продать оригинал.':
      'He replaced the compass with a copy so that the museum would agree to sell the original.',
    'Он воспользовался служебным коридором, пока находился вне поля зрения камеры.':
      'He used the service corridor while he was out of camera view.',
    'Он забрал компас в свою сумку, пока все смотрели на световое шоу.':
      'He took the compass into his bag while everyone watched the light show.',
    'Она использовала ключ хранителя, изменила время отключения и спрятала компас в архиве для встречи с покупателем.':
      "She used the keeper's key, changed the shutdown time, and hid the compass in the archives for a meeting with the buyer.",
    'Футляр и журнал хранения': 'Case and magazine storage',
    'Проверить эфир': 'Check broadcast',
    'Проверь, у кого был ключ и кто отвечал за архив.':
      'Check who had the key and who was in charge of the archive.',
    'Расписание и журнал пульта': 'Remote control schedule and log',
    'Замок цел, а пломба снята аккуратно.':
      'The lock is intact, and the seal has been removed carefully.',
    'В эфире была подготовленная пауза.': 'There was a prepared pause on the air.',
    'Сопоставь время с показаниями ведущей и звукорежиссёра.':
      'Compare the time with the testimony of the presenter and sound engineer.',
    'Тишина длилась 74 секунды — достаточно, чтобы пройти по коридору.':
      'The silence lasted 74 seconds, long enough to walk down the hallway.',
    'Изучить фотографии': 'Explore photos',
    'Кадры юбилейного вечера': 'Footage from the anniversary evening',
    'Лица не разобрать, но часть одежды можно сравнить с описаниями.':
      'The face cannot be made out, but some of the clothing can be compared with the descriptions.',
    'Сверь снимок с профилями людей на месте.':
      'Check the photo against the profiles of people on site.',
    'Ирина собиралась продать катушку частному покупателю.':
      'Irina was going to sell the reel to a private buyer.',
    'Сверь одежду в отражении с карточками персонажей.':
      'Check the clothes in the reflection with the character cards.',
    'В отражении виден сотрудник.': 'An employee is visible in the reflection.',
    'Он отключил свет и перевёл камеру в повтор с поста, использовал дежурный ключ и спрятал компас в шкафу охраны за обещанное вознаграждение.':
      'He turned off the lights and switched the camera to replay from the post, used the duty key and hid ' +
      'the compass in the security closet for the promised reward.',
    'Запись об изменении эфира, журнал ключей, кремовый рукав с красным шарфом на фотографии и находка в каталоге подтверждают версию.':
      'The air change record, the key log, the cream sleeve with a red scarf in the photograph and the catalog find support this version.',
    'Ирина Волкова воспользовалась архивным ключом, а во время тишины вынесла катушку в комнату каталогов. Письмо показывает, что пропажа была подготовлена для продажи.':
      'Irina Volkova used the archive key, and during the silence, she took the reel into the catalog room. ' +
      'The letter shows that the loss was prepared for sale.',
    'Проверь, кто отвечал за архив и мог изменить расписание эфира.':
      'Check who was responsible for the archive and could change the broadcast schedule.',
    'Футляр открывали ключом. На внутренней стороне зацепилась красная нить.':
      'The case was opened with a key. There is a red thread caught on the inside.',
    'Кто отвечал за архив': 'Who was in charge of the archive?',
    'Найденное письмо объясняет, зачем катушку вынесли из архива.':
      'The letter found explains why the reel was removed from the archive.',
    'Пауза во время передачи': 'Pause during transmission',
    'Красная нить совпадает с шарфом Ирины, но требует подтверждения другими материалами.':
      "The red thread matches Irina's scarf, but requires confirmation with other materials.",
    'След тележки ведёт в комнату каталогов.': 'The cart trail leads to the catalog room.',
    'В отражении видны кремовый рукав и красная ткань у воротника.':
      'The reflection reveals a cream sleeve and red fabric at the collar.',
    'Пауза добавлена из учётной записи архивариуса за несколько минут до эфира.':
      "The pause was added from the archivist's account a few minutes before the broadcast.",
    'Ирина получила архивный ключ перед мероприятием; отметка возврата внесена другим почерком.':
      'Irina received the archive key before the event; the return note is in a different handwriting.',
    'У Ирины был доступ к расписанию и время для подготовки.':
      'Irina had access to the schedule and time to prepare.',
    'Одежда совпадает с профилем Ирины.': "The clothes match Irina's profile.",
    'Она могла оставить ключ у себя.': 'She could have kept the key.',
    'Находка и мотив связывают Ирину с выносом.':
      'The find and the motive connect Irina to the takeout.',
    'В комнате каталогов найдена катушка и письмо о встрече с покупателем.':
      'A reel and a letter about a meeting with a buyer were found in the catalog room.',
    'Маршрут связан с работой архивариуса.':
      'The route is connected with the work of an archivist.',
    'Сравни форму на фотографии с профилями подозреваемых.':
      'Compare the shape in the photo with the profiles of the suspects.',
    'Ключ архивариуса': 'Archivist Key',
    'Мотив Олега в материалах дела не установлен; улики подтверждают его действия, но не объясняют причину.':
      'Oleg’s motive is not established in the case materials; the evidence supports his actions, but does not explain the reason.',
    '«Я забрала ключ на проверку футляра, но вернула его до начала вечера».':
      '“I took the key to have the case checked, but returned it before the start of the evening.”',
    'Сопоставь запись о паузе со временем перезапуска камер.':
      'Compare the pause record with the time the cameras restarted.',
    'Пломба цела, но футляр открывали служебным ключом.':
      'The seal is intact, but the case was opened with a service key.',
    'У виновника был доступ к ключам.': 'The culprit had access to the keys.',
    'Совпадение паузы и перезапуска': 'Coincidence of pause and restart',
    'Проверь, где нашли катушку и чья тележка оставила след.':
      'Check where the reel was found and whose cart left the trace.',
    'Олег Серебряков использовал доступ к системе охраны, чтобы на время убрать коридор из обзора, и вывез катушку на служебной тележке.':
      'Oleg Serebryakov used access to the security system to temporarily remove the corridor from view, and removed the coil on a service cart.',
    'Вставка тишины совпадает с перезапуском камер; жёлтая полоса на фото и находка рядом с распечаткой связывают Олега с маршрутом.':
      'The insertion of silence coincides with the cameras restarting; the yellow stripe in the photo and ' +
      'the find next to the printout connect Oleg with the route.',
    'Ручная вставка тишины совпадает с перезапуском камер на посту охраны.':
      'Manual insertion of silence coincides with the restart of the cameras at the security post.',
    'Карточка Олега открывала служебный коридор в момент отключения обзора.':
      "Oleg's card opened the service corridor at the moment the view was turned off.",
    'Олег находился на нужном маршруте.': 'Oleg was on the right route.',
    'Полоса на форме': 'Stripe on the uniform',
    'Неясная отметка в журнале': 'Unclear note in journal',
    'Место находки связывает Олега с сокрытием.':
      'The location of the find links Oleg to the cover-up.',
    '«Перезапуск камеры запланировал я, но не помню, чтобы в это время проходил кто-то из сотрудников».':
      '“I planned the restart of the camera, but I don’t remember any of the employees passing by at that time.”',
    'На рукаве видна одна жёлтая полоса, как на форме охраны.':
      'One yellow stripe is visible on the sleeve, like on a security uniform.',
    'Олег мог совместить действия.': 'Oleg could combine actions.',
    'Деталь совпадает с формой Олега.': "The detail matches Oleg's shape.",
    'Олег мог перевезти катушку.': 'Oleg could have transported the reel.',
    'След совпадает с тележкой, закреплённой за постом охраны.':
      'The trail matches the cart assigned to the security post.',
    'Катушка найдена в шкафчике охраны рядом с распечаткой перезапуска камеры.':
      'The reel was found in the security locker next to the camera reset printout.',
    'Мотив Михаила в материалах дела не установлен; улики подтверждают его действия, но не объясняют причину.':
      "Mikhail's motive is not established in the case materials; the evidence supports his actions, but does not explain the reason.",
    'Перезапуск камер': 'Restarting cameras',
    'Изучи историю микшерного пульта: пауза была внесена вручную.':
      'Study the history of the mixing console: the pause was inserted manually.',
    'Машинное масло на втулке связано с рабочим местом звукорежиссёра.':
      "The machine oil on the bushing is connected to the sound engineer's workplace.",
    'Сопоставь две полосы на рукаве с одеждой людей в аппаратной.':
      'Match the two stripes on the sleeve with the clothes of the people in the control room.',
    'История пульта, доступ к запасному ключу, две серебристые полосы на фото и след машинного масла на втулке образуют единую цепочку.':
      'The history of the remote control, access to the spare key, two silver stripes in the photo and a ' +
      'trace of machine oil on the bushing form a single chain.',
    'Михаил Громов добавил 74 секунды тишины через микшерный пульт, воспользовался запасным ключом и спрятал оригинал в акустическом кофре.':
      'Mikhail Gromov added 74 seconds of silence through the mixing console, used a spare key and hid the original in an acoustic case.',
    'Пустой футляр до эфира': 'Empty case before broadcast',
    'Необычная тишина в наушниках': 'Unusual silence in headphones',
    'Футляр цел, и на замке нет следов взлома.':
      'The case is intact and there are no signs of forced entry on the lock.',
    'Серебристые полосы на рукаве': 'Silver stripes on sleeve',
    'Нужен штатный ключ из аппаратной.': 'You need a standard key from the hardware room.',
    'Доступ к пульту был у Михаила.': 'Mikhail had access to the remote control.',
    'Запасной ключ из аппаратной не отмечен как возвращённый после смены.':
      'The spare key from the hardware room is not marked as returned after the shift.',
    'Пульт зарегистрировал вставку тишины длительностью ровно 74 секунды с учётной записи m.gromov.':
      'The remote control registered an insertion of silence lasting exactly 74 seconds from the m.gromov account.',
    'Михаил мог открыть архив.': 'Mikhail could open the archive.',
    'Такую рубашку носил Михаил.': 'Mikhail wore this shirt.',
    'След заканчивается у аппаратной, где хранился акустический кофр.':
      'The trail ends at the control room, where the acoustic case was stored.',
    'Кофр и следы связывают Михаила с кражей.': 'The trunk and traces link Mikhail with the theft.',
    'Увеличенный фрагмент показывает две серебристые полосы на тёмном рукаве.':
      'An enlarged fragment shows two silver stripes on a dark sleeve.',
    'Маршрут ведёт к рабочему месту Михаила.': "The route leads to Mikhail's workplace.",
    'В кофре найдена катушка; на бумажной втулке есть машинное масло с микшерного оборудования.':
      'A reel was found in the case; There is machine oil from the mixing equipment on the paper sleeve.',
    'Замок футляра цел, внутри пусто.': 'The lock of the case is intact, the inside is empty.',
    'Футляр открывали ключом, пломба снята аккуратно.':
      'The case was opened with a key, the seal was carefully removed.',
    'Пломба цела снаружи, но крепление открывали штатным ключом.':
      'The seal is intact on the outside, but the fastening was opened with a standard key.',
    '«Я не вставлял тишину вручную. Пульт иногда теряет сигнал, но это не должно сохраняться как команда пользователя».':
      '“I didn\'t manually insert silence. The remote sometimes loses signal, but this should not be stored as a user command."',
    'Катушку вынули заранее подготовленным способом.':
      'The coil was removed in a pre-prepared manner.',
    'Нет следов взлома; на внутренней кромке осталась красная нить.':
      'There are no signs of forced entry; There is a red thread left on the inner edge.',
    'История пульта': 'History of the remote control',
    'Футляр архивной катушки': 'Archival reel case',
    'План эфира не предусматривал паузу. В расписании её добавили из архивной учётной записи.':
      'The broadcast plan did not include a pause. It was added to the schedule from an archived account.',
    'В эфире была пауза ровно 74 секунды.': 'There was a pause on air for exactly 74 seconds.',
    'В журнале видна ручная вставка тишины за несколько минут до передачи.':
      'The log shows manual insertion of silence a few minutes before the transmission.',
    'Журнал эфира': 'Broadcast log',
    'Ключевой доступ позволяет сузить круг людей, имевших возможность открыть футляр.':
      'Key access allows you to narrow down the circle of people who had the opportunity to open the case.',
    'Подпись в журнале не совпадает с подписью сотрудника, который якобы вернул ключ.':
      'The signature in the log does not match the signature of the employee who allegedly returned the key.',
    'Проверь историю микшерного пульта и сопоставь вставку тишины с журналом доступа.':
      'Check the history of the mixing console and match the insertion of silence with the access log.',
    'Отражение в стекле': 'Reflection in glass',
    'В журнале пропущена отметка о возврате архивного ключа.':
      'There is no note in the log about the return of the archive key.',
    'Вечером выдавали два комплекта ключей.': 'In the evening they gave out two sets of keys.',
    'Пауза была подготовлена и дала возможность действовать незаметно.':
      'The pause was prepared and provided an opportunity to act unnoticed.',
    'Журнал ключей и доступа': 'Key and access log',
    'Сравни временные отметки карточки доступа и выдачи запасного ключа.':
      'Compare the timestamps of the access card and the issuance of the spare key.',
    'Деталь одежды помогает проверить показания, но сама по себе не доказывает вину.':
      'A piece of clothing helps verify evidence, but does not in itself prove guilt.',
    'В отражении различимы две серебристые полосы на тёмном рукаве.':
      'In the reflection, two silver stripes are visible on the dark sleeve.',
    'Следы тележки': 'Trolley tracks',
    'На увеличенном фрагменте видна одна жёлтая полоса на плече.':
      'An enlarged fragment shows one yellow stripe on the shoulder.',
    'На снимке виден только край фигуры.': 'Only the edge of the figure is visible in the photo.',
    'В отражении заметен красный шарф и кремовый рукав.':
      'The red scarf and cream sleeve are visible in the reflection.',
    'След обрывается у аппаратной; там есть кофр подходящего размера.':
      'The trail ends at the control room; there is a suitcase of the right size.',
    'Колёса оставили свежий след у порога.': 'The wheels left a fresh mark at the threshold.',
    'Ширина колеи совпадает с тележкой охраны, стоявшей у поста.':
      'The track width coincides with the security cart stationed at the post.',
    'След ведёт к комнате каталогов, где хранится упаковка архивных материалов.':
      'The trail leads to the catalog room, where a package of archival materials is stored.',
    'Оригинал спрятан в футляре с посторонними следами.':
      'The original is hidden in a case with foreign traces.',
    'Маршрут тележки связывает место пропажи с одной из служебных комнат.':
      "The trolley's route connects the place of the loss with one of the service rooms.",
    'Найденная катушка': 'Found coil',
    'Служебная часть': 'Service part',
    '168 см': '168 cm',
    'Русые волосы до плеч': 'Shoulder length brown hair',
    НБ: 'NB',
    'В комнате каталогов нашли катушку и письмо о продаже коллекционеру.':
      'In the catalog room they found a reel and a letter of sale to a collector.',
    'Оригинал лежит в акустическом кофре. На бумажной втулке следы машинного масла.':
      'The original is in an acoustic case. There are traces of machine oil on the paper sleeve.',
    'Место находки, доступ и связанные записи указывают на подготовленный вынос.':
      'The find location, access and associated records indicate a prepared removal.',
    'Катушка обнаружена в шкафчике охраны рядом с распечаткой перезапуска камер.':
      'The reel was found in the security locker next to the printout for resetting the cameras.',
    'Тёмно-синий брючный костюм, белая блузка, серебряные серьги и гарнитура ведущей.':
      "A dark blue trouser suit, a white blouse, silver earrings and a presenter's headset.",
    'Что случилось во время эфира?': 'What happened during the broadcast?',
    '«Эфир прервался примерно на минуту. Я оставалась у микрофона, но в наушниках слышала тишину и щелчок в аппаратной».':
      '“The broadcast was interrupted for about a minute. I stayed at the microphone, but through my ' +
      'headphones I heard silence and a click in the control room.”',
    '«Оригинальную катушку собирались показать после юбилейного выпуска. До этого она лежала в архиве, и доступ туда был у нескольких сотрудников».':
      '“The original reel was going to be shown after the anniversary issue. Before that, it was in the archives, and several employees had access to it.”',
    '60 кг': '60 kg',
    'В студии у микрофона': 'In the studio at the microphone',
    '175 см': '175 cm',
    'Архивная запись': 'Archive recording',
    Худощавый: 'Thin',
    'Кто знал о записи?': 'Who knew about the recording?',
    '68 кг': '68 kg',
    ДГ: 'DG',
    'Светлая рубашка с закатанными рукавами, серый жилет, чёрные брюки, бейдж на синей ленте.':
      'Light shirt with rolled up sleeves, gray vest, black trousers, badge with a blue ribbon.',
    '«Перед мероприятием катушка была в футляре на верхней полке. После эфира футляр остался, но оказался пуст».':
      '“Before the event, the reel was in a case on the top shelf. After the broadcast, the case remained, but it turned out to be empty.”',
    'Тёмные волосы, короткая стрижка': 'Dark hair, short haircut',
    '«В журнале есть несколько выдач. Я видел, как ключ возвращали, но не могу поручиться, кто именно оставил его на крючке: в коридоре было людно».':
      '“There are several issues in the magazine. I saw the key being returned, but I can’t be sure who ' +
      'exactly left it on the hook: the corridor was crowded.”',
    'У двери архива': 'At the archive door',
    'Когда вы видели катушку?': 'When did you see the reel?',
    'Кто брал ключ от архива?': 'Who took the key to the archive?',
    'Пауза в эфире': 'Pause on air',
    '171 см': '171 cm',
    '59 кг': '59 kg',
    'Пустой футляр': 'Empty case',
    'Что попало на снимки?': 'What was in the pictures?',
    'Отражение на фото': 'Reflection in the photo',
    'В коридоре возле аппаратной': 'In the corridor near the control room',
    'Бордовый жакет, чёрная водолазка, широкие серые брюки и две камеры на ремнях.':
      'A burgundy jacket, a black turtleneck, wide gray trousers and two cameras on straps.',
    '«На одном кадре отражение в стекле захватило человека у коридора. Лица не видно, но заметны рукав и край бейджа».':
      '“In one shot, a reflection in the glass captured a man near the corridor. The face is not visible, but the sleeve and edge of the badge are visible.”',
    'Светлые волосы собраны в пучок': 'Blonde hair tied up in a bun',
    '74 кг': '74 kg',
    '159 см': '159 cm',
    РМ: 'RM',
    'Когда был сделан кадр?': 'When was the photo taken?',
    '«Во время тишины по коридору прокатили тележку. Колёса стукнули о порог два раза, затем хлопнула дверь».':
      '“During the silence, a cart was rolled down the corridor. The wheels hit the threshold twice, then the door slammed.”',
    '«Время камеры — 21:16. В этот момент свет в коридоре уже мигал, а гости смотрели на сцену».':
      '“Camera time is 21:16. At this moment, the lights in the corridor were already blinking, and the guests were looking at the stage.”',
    'Куда вёл след?': 'Where did the trail lead?',
    'У служебного прохода': 'At the service aisle',
    '183 см': '183 cm',
    'Светло-серая рабочая туника с зелёной окантовкой, тёмные брюки, мягкая обувь и связка ключей на поясе.':
      'A light gray work tunic with green trim, dark trousers, soft shoes and a set of keys on his belt.',
    '«Тележка могла свернуть к архиву, аппаратной или комнате персонала. Я не видела, кто её вёз».':
      '“The cart could turn towards the archives, control room or staff room. I didn’t see who was carrying her.”',
    'Чёрный пиджак, светлая рубашка, зелёный галстук и бейдж на золотистой ленте.':
      'Black jacket, light shirt, green tie and badge on a gold ribbon.',
    'Шум тележки': 'Trolley noise',
    'Время снимка': 'Snapshot time',
    АБ: 'AB',
    '86 кг': '86 kg',
    БЛ: 'BL',
    'Служебные двери': 'Service doors',
    'Крепкое телосложение': 'Strong physique',
    'Каштановые волосы с проседью': 'Brown hair with gray streaks',
    'Интерес коллекционера': "Collector's interest",
    'Кто покидал зал?': 'Who left the hall?',
    'Кто спрашивал о катушке?': 'Who asked about the reel?',
    'Гости мероприятия': 'Guests of the event',
    '63 кг': '63 kg',
    '«Гость Виктор интересовался архивной записью и предлагал купить её. Ему объяснили, что она принадлежит станции».':
      '“Guest Victor was interested in the archival recording and offered to buy it. They explained to him that it belonged to the station.”',
    ИВ: 'IV',
    '«Во время юбилейного эфира гости оставались на местах. Сотрудники могли проходить через служебный коридор».':
      '“During the anniversary broadcast, the guests remained in their seats. Employees could pass through the service corridor.”',
    'У стойки регистрации в фойе': 'At the reception desk in the lobby',
    'Кто имеет доступ к архиву?': 'Who has access to the archive?',
    'Между архивом и студией': 'Between the archive and the studio',
    'Тёмные волосы собраны в низкий пучок': 'Dark hair pulled back into a low bun',
    'Кремовый жакет, красный шёлковый шарф, чёрная юбка и бейдж с бордовой полосой.':
      'Cream jacket, red silk scarf, black skirt and badge with burgundy stripe.',
    '188 см': '188 cm',
    '«Я относила список записей в редакторскую. В коридоре было темно, поэтому точно не помню, кто проходил мимо».':
      '“I took the list of entries to the editor’s office. It was dark in the corridor, so I don’t remember exactly who was passing by.”',
    '«Ключи выдаются сотрудникам под запись. Я отвечаю за каталог и перед мероприятием проверяла футляр с катушкой».':
      '“Keys are issued to employees on record. I am in charge of the catalog and checked the reel case before the event.”',
    '164 см': '164 cm',
    ОС: 'OS',
    'Маршрут хранительницы': 'Guardian Route',
    'Архивный доступ': 'Archive access',
    'На посту видеонаблюдения': 'At the CCTV post',
    'Где вы были во время эфира?': 'Where were you during the broadcast?',
    'Графитовая форма с одной жёлтой полосой на плече, чёрный ремень с рацией и тяжёлые ботинки.':
      'A graphite uniform with one yellow stripe on the shoulder, a black belt with a walkie-talkie and heavy boots.',
    'Система наблюдения': 'Surveillance system',
    '«Сотрудники используют карточки доступа. В журнале сохраняется время, но не всегда точная дверь».':
      '“Employees use access cards. The log stores time, but not always the exact door.”',
    'Кто мог пройти в служебную часть?': 'Who could go to the service part?',
    '180 см': '180 cm',
    '78 кг': '78 kg',
    'Почему камера ничего не записала?': "Why didn't the camera record anything?",
    '«Камера коридора перезапускалась на посту. Это обычная процедура, но время перезапуска попало в журнал».':
      '“The corridor camera was restarted at the post. This is normal procedure, but the restart time was logged."',
    'Подтянутое телосложение': 'Fit physique',
    '98 кг': '98 kg',
    Широкоплечий: 'Broad-shouldered',
    МГ: 'MG',
    'Чёрные волосы, лёгкая щетина': 'Black hair, light stubble',
    'Карточки доступа': 'Access cards',
    'В аппаратной за микшерным пультом': 'In the control room at the mixing console',
    '«В аппаратной хранят запасной комплект для аварийных случаев. Ключи обычно возвращают в ящик после смены».':
      '“They keep a spare kit in the equipment room for emergencies. The keys are usually returned to the box after the shift.”',
    '«Я следил за уровнем звука. Короткая пауза могла возникнуть из-за переключения канала, но обычно пульт сохраняет историю действий».':
      '“I monitored the sound level. A short pause could have occurred due to changing the channel, but ' +
      'usually the remote control saves a history of actions.”',
    '176 см': '176 cm',
    '75 кг': '75 kg',
    'Кто управлял эфиром?': 'Who controlled the broadcast?',
    'Чёрная рубашка с двумя тонкими серебристыми полосами на рукавах, тёмные джинсы и гарнитура.':
      'A black shirt with two thin silver stripes on the sleeves, dark jeans and a headset.',
    ВБ: 'WB',
    '«Я коллекционирую записи первых эфиров и предлагал станции выкупить копию. Оригинал я не просил выносить».':
      '“I collect recordings of the first broadcasts and offered the station to buy a copy. I didn’t ask to take out the original.”',
    'Почему вас интересовала катушка?': 'Why were you interested in the reel?',
    'Светло-каштановые волосы, аккуратная борода': 'Light brown hair, neat beard',
    'Длинное бордовое пальто, серый шарф, кожаные перчатки и чёрная сумка через плечо.':
      'Long burgundy coat, gray scarf, leather gloves and black shoulder bag.',
    'В первом ряду зрительного зала': 'In the first row of the auditorium',
    'Кто имел запасной ключ?': 'Who had a spare key?',
    'Запасной комплект': 'Spare kit',
    'Запись пульта': 'Remote control recording',
    'Ирина воспользовалась архивным ключом и спрятала катушку для продажи.':
      'Irina used the archive key and hid the reel for sale.',
    '«Программа вечера и блокнот. Сумку проверили после того, как объявили о пропаже».':
      '“Evening program and notebook. The bag was checked after it was reported missing.”',
    'Ирина убрала катушку в каталог, чтобы защитить её от гостей.':
      'Irina put the reel in the catalog to protect it from guests.',
    'Виктор решил забрать оригинал после отказа станции продать его.':
      'Victor decided to take the original after the station refused to sell it.',
    'Олег отключил обзор камеры и вывез катушку на тележке охраны.':
      'Oleg turned off the camera view and took the reel out on a security cart.',
    'Олег временно забрал ключи, чтобы проверить служебные двери.':
      'Oleg temporarily took the keys to check the service doors.',
    'Михаил переключал каналы пульта, а катушку случайно переложили.':
      'Mikhail switched channels on the remote control, and the reel was accidentally moved.',
    'Проверь материалы упаковки и доступ к ключам.':
      'Check packaging materials and access to keys.',
    'Виктор пришёл только послушать эфир и не покидал зал.':
      'Victor came only to listen to the broadcast and did not leave the hall.',
    'Крепления и следы на холсте': 'Mounts and marks on canvas',
    'Стекло цело, а крепления сдвинуты.': 'The glass is intact, but the fastenings are moved.',
    'Михаил вставил тишину в эфир, взял запасной ключ и спрятал катушку в акустический кофр.':
      'Mikhail put silence on the air, took a spare key and hid the coil in the acoustic case.',
    'Предложение о покупке': 'Offer to purchase',
    'Раму открыли аккуратно.': 'The frame was opened carefully.',
    'Осмотреть пустую раму': 'Inspect the empty frame',
    'Короткая темнота совпала с перезапуском камеры.':
      'The brief darkness coincided with the camera restarting.',
    'Затемнение включили вручную.': 'Dimming was turned on manually.',
    'Сверь профили доступа с показаниями электрика.':
      "Check the access profiles with the electrician's readings.",
    'На снимке виден сотрудник со свёртком.': 'The photo shows an employee with a package.',
    'Отражение в стеклянной двери': 'Reflection in a glass door',
    'Журналы управления залом': 'Hall management logs',
    'Проверить свет и камеры': 'Check lights and cameras',
    'Кремовая нить на раме, профиль реставрационной на пульте, одежда на фото и воск на найденной упаковке подтверждают версию.':
      'The cream thread on the frame, the restoration profile on the remote control, the clothes in the ' +
      'photo and the wax on the found packaging confirm this version.',
    'Реставратор Ева Ланская сняла картину служебным ключом во время затемнения и спрятала её в мастерской, прикрыв защитной тканью.':
      'Restorer Eva Lanskaya removed the painting with a service key during a blackout and hid it in the studio, covering it with a protective cloth.',
    'Сопоставь светлый манжет на фотографии с одеждой персонажей.':
      'Match the light cuff in the photo with the clothes of the characters.',
    'Лица нет, зато видна часть формы и одежды.':
      'There is no face, but some of the uniform and clothing are visible.',
    'Сравни деталь с карточками людей в галерее.':
      "Compare the detail with the people's cards in the gallery.",
    'Мотив Евы в материалах дела не установлен; улики подтверждают её действия, но не объясняют причину.':
      "Eva's motive is not established in the case file; the evidence supports her actions, but does not explain the reason.",
    'Воск и место находки связывают упаковку с реставрационной.':
      'The wax and the location of the find connect the packaging with the restoration one.',
    'В журнале пульта указан профиль мастерской.': 'The console log shows the workshop profile.',
    'Кремовая ткань в отражении': 'Cream fabric in reflection',
    'Такие материалы используются в реставрационной.': 'Such materials are used in restoration.',
    'Пульт изменён профилем реставрационной за несколько минут до события.':
      'The console was changed by the restoration profile a few minutes before the event.',
    'Затемнение не было аварией': 'The blackout was not an accident',
    'Ева могла подготовить затемнение.': 'Eve could have prepared the blackout.',
    'Ключ мастерской был выдан Еве и не отмечен как возвращённый.':
      'The workshop key was given to Eva and was not marked as returned.',
    'Ева осматривала раму днём': 'Eva examined the frame during the day',
    'След тележки ведёт к реставрационной, рядом найдены волокна бумаги.':
      'The cart trail leads to the restoration room; paper fibers were found nearby.',
    'Виден кремовый манжет с зелёным фартуком.': 'A cream cuff with a green apron is visible.',
    'Одежда совпадает с рабочим костюмом Евы.': "The clothes match Eva's work suit.",
    'Лев хотел скрыть картину до её тайной частной продажи.':
      'Lev wanted to hide the painting until it was secretly sold privately.',
    'Куратор Лев Мирский использовал доступ к плану освещения, чтобы затемнить зал, а затем спрятал «Синий сад» в кабинете до частной продажи.':
      'Curator Lev Mirsky used access to the lighting plan to darken the room and then hid The Blue Garden in an office until a private sale.',
    'Маршрут заканчивается у рабочего места Евы.': "The route ends at Eva's workplace.",
    'Упаковка и место тайника связывают её с картиной.':
      'The packaging and hiding place connect it with the painting.',
    'У неё был доступ к залу.': 'She had access to the hall.',
    'Изменение сделано из кабинета': 'Change made from cabinet',
    'Сверь время изменения света с показаниями куратора.':
      "Check the time of light change with the curator's testimony.",
    'Перемещение не отмечено в каталоге': 'The move is not noted in the catalog',
    'В кабинете найдены и картина, и проект частной продажи.':
      'Both a painting and a project for a private sale were found in the office.',
    'Бордовый платок на фото совпадает с его карточкой.':
      'The burgundy scarf in the photo matches his card.',
    'Бордовая деталь на лацкане': 'Burgundy lapel detail',
    'Крепления открыты ключом, повреждений на раме нет.':
      'The fastenings are opened with a key, there is no damage to the frame.',
    'Виновник мог распоряжаться служебным доступом.': 'The culprit could control official access.',
    'Его присутствие подтверждено журналом.': 'His presence is confirmed by the magazine.',
    'В отражении заметен бордовый платок на лацкане.':
      'A burgundy scarf on his lapel is visible in the reflection.',
    'План затемнения изменён из кабинета куратора за 12 минут до начала.':
      "The blackout plan was changed from the curator's office 12 minutes before the start.",
    'Пропуск Льва открыл служебную дверь в нужный интервал.':
      "Lev's pass opened the service door at the required interval.",
    'Лев подготовил возможность действовать.': 'Leo has prepared the opportunity to act.',
    'Маршрут ведёт к кабинету куратора.': "The route leads to the curator's office.",
    'Тележка прошла к кабинету, где хранилась защитная бумага.':
      'The cart went to the cabinet where the security paper was kept.',
    'Деталь одежды совпадает с костюмом Льва.': "The detail of the clothing matches Leo's costume.",
    'Картина спрятана за каталогами рядом с проектом частной продажи.':
      'The painting is hidden behind catalogs next to a private sale project.',
    'Находка связывает мотив, место и Льва.': 'The find links motif, place and Leo.',
    'На фотографии заметна одна жёлтая полоса охранной формы.':
      'One yellow stripe of the security uniform is visible in the photograph.',
    'Мотив Дениса в материалах дела не установлен; улики подтверждают его действия, но не объясняют причину.':
      'Denis’s motive is not established in the case materials; the evidence supports his actions, but does not explain the reason.',
    'Сопоставь перезапуск камеры со временем исчезновения картины.':
      'Compare the restart of the camera with the time the picture disappeared.',
    'Старший охранник Денис Кравец перезапустил камеры, открыл служебный проход и вывез картину на тележке, спрятав её в шкафу поста.':
      'Senior guard Denis Kravets restarted the cameras, opened the service passage and took out the painting on a cart, hiding it in the post’s closet.',
    'Графитовая смазка, отметка карты Дениса, жёлтая полоса формы и журнал перезапуска камер подтверждают его действия.':
      "Graphite grease, Denis' card mark, yellow uniform stripe and camera restart log confirm his actions.",
    'Полоса на рукаве сотрудника': 'Employee sleeve stripe',
    'На нижнем креплении свежая графитовая смазка.':
      'There is fresh graphite grease on the lower mount.',
    'Камера перезапустилась вручную': 'The camera was restarted manually',
    'Графитовая смазка и место находки ведут к посту охраны.':
      'Graphite grease and the location of the find lead to the security post.',
    'Тележка двигалась к посту': 'The cart was moving towards the post',
    'Он мог убрать полотно в шкаф.': 'He could put the canvas in the closet.',
    'Доступ к обоим устройствам был у Дениса.': 'Denis had access to both devices.',
    'Перезапуск камеры совпадает с ручным переключением освещения с поста охраны.':
      'Restarting the camera coincides with manually switching the lighting from the security post.',
    'Смазка совпадает с механизмом двери охраны.':
      'The lubricant matches the security door mechanism.',
    'Карточка Дениса открыла зал и склад в течение затемнения.':
      "Denis' card opened the hall and warehouse during the blackout.",
    'Картина найдена в шкафу рядом с журналом перезапуска камер.':
      'The painting was found in the closet next to the camera restart log.',
    'Она совпадает с формой Дениса.': "It matches Denis's form.",
    'След тележки и графитовые частицы ведут к двери поста.':
      'The cart trail and graphite particles lead to the post door.',
    'На рукаве отражённого человека одна жёлтая полоса.':
      'There is one yellow stripe on the sleeve of the reflected person.',
    'Маршрут связан с охранным постом.': 'The route is connected to a security post.',
    'Пломбы не повреждены, крепления сдвинуты.':
      'The seals are not damaged, the fastenings are moved.',
    'Место хранения связывает Дениса с сокрытием.':
      'The storage location links Denis to the cover-up.',
    'На раме осталась кремовая нить и сухой след реставрационного воска.':
      'There was a cream thread and a dry trace of restoration wax left on the frame.',
    'Крепления открыты служебным ключом, повреждений нет.':
      'The fasteners were opened with a service key, there was no damage.',
    'На нижнем креплении свежая графитовая смазка от механизма охранной двери.':
      'The lower mount has fresh graphite grease from the security door mechanism.',
    Журнал: 'Magazine',
    'Картину сняли через служебный доступ, не разбивая стекло.':
      'The picture was removed through a service access without breaking the glass.',
    'Затемнение включили вручную на 68 секунд.':
      'The dimming was turned on manually for 68 seconds.',
    'В журнале пульта изменение внесено профилем реставрационной.':
      'In the console log, the change was made by the restoration profile.',
    'Перезапуск камеры совпал с ручной командой с поста охраны.':
      'The restart of the camera coincided with a manual command from the security post.',
    'План света изменён из кабинета куратора за 12 минут до начала.':
      "The lighting plan was changed from the curator's office 12 minutes before the start.",
    Смена: 'Change',
    'План освещения': 'Lighting plan',
    'Затемнение было запланировано, а запись указывает, чей доступ использовали.':
      'The blackout was planned and the entry indicates whose access was used.',
    'Одна выдача отмечена без времени возврата.': 'One issue was marked without a return time.',
    'Ключ реставрационной числится за Евой до конца вечера.':
      'The restoration key remains with Eva until the end of the evening.',
    'Кураторский пропуск открыл служебную дверь незадолго до затемнения.':
      "The curator's pass opened the service door just before dark.",
    'Журнал служебных ключей': 'Service key log',
    'В дверном отражении виден плоский свёрток.':
      'A flat package is visible in the reflection of the door.',
    'На рукаве виден кремовый манжет с зелёной тканью.':
      'The sleeve has a cream cuff with green fabric.',
    'Карточка охраны Дениса открыла зал и дверь склада в нужном интервале.':
      "Denis's security card opened the hall and the warehouse door at the required interval.",
    'Журнал показывает доступ, но его нужно сверить с другими материалами.':
      'The log shows access, but it needs to be checked against other materials.',
    'На лацкане различим бордовый платок куратора.':
      "On the lapel we can see the curator's burgundy scarf.",
    'Пыльный след ведёт от зала к служебным дверям.':
      'A dusty trail leads from the hall to the service doors.',
    'Одежда даёт зацепку для проверки свидетельских показаний.':
      'Clothes provide a clue to verify witness testimony.',
    'На рукаве одна жёлтая полоса формы охраны.':
      'There is one yellow stripe of the security uniform on the sleeve.',
    'След заканчивается у реставрационной; рядом волокна упаковочной бумаги.':
      'The trail ends at the restoration; Nearby are fibers of wrapping paper.',
    'След тележки': 'Trolley track',
    'Маршрут указывает, куда могли временно убрать холст.':
      'The route indicates where the canvas could have been temporarily removed.',
    'Холст найден сложенным в защитной упаковке.':
      'The canvas was found folded in protective packaging.',
    'След ведёт к кабинету куратора, где хранится рулон защитной бумаги.':
      "The trail leads to the curator's office, where a roll of security paper is stored.",
    'Колёса оставили графитовую смазку у двери охраны.':
      'The wheels left graphite grease at the security door.',
    '167 см': '167 cm',
    'Холст спрятан за каталогами в кабинете куратора вместе с проектом частной продажи.':
      "The canvas is hidden behind catalogs in the curator's office, along with a private sale project.",
    'Картина найдена в реставрационной под тканью; на упаковке восковой штамп Евы.':
      "The painting was found in the restoration room under a cloth; Eva's wax stamp on the packaging.",
    'Каштановые волосы до плеч': 'Shoulder length brown hair',
    НО: 'BUT',
    'Место находки и следы упаковки связывают похищение с виновником.':
      'The location of the find and traces of packaging link the abduction to the culprit.',
    'Картина обнаружена в шкафу поста, рядом с журналом перезапуска камеры.':
      'The painting was found in the post cabinet, next to the camera reset log.',
    'Бежевый жакет, тёмно-зелёное платье, золотая брошь и тонкие очки.':
      'A beige jacket, a dark green dress, a gold brooch and thin glasses.',
    'Когда заметили пропажу?': 'When did you notice it was missing?',
    'У сцены рядом с микрофоном': 'Near the stage next to the microphone',
    '«Гости подходили к картинам весь вечер. Перед коротким затемнением я видела сотрудника галереи со складной ширмой».':
      '“The guests came to the paintings all evening. Before the short blackout, I saw a gallery employee with a folding screen.”',
    '«Я объявила лот следующей картины, но на стене оказалась пустая рама. До объявления свет не выключался полностью».':
      '“I announced the lot for the next painting, but there was an empty frame on the wall. The lights ' +
      'were not turned off completely before the announcement.”',
    'Ширма у стены': 'Screen against the wall',
    '178 см': '178 cm',
    '70 кг': '70 kg',
    'Белая рубашка, синий жилет с бейджем, чёрные брюки и серебристый зажим для галстука.':
      'White shirt, blue vest with badge, black trousers and silver tie clip.',
    РС: 'RS',
    'Кто был у стены?': 'Who was at the wall?',
    'Объявление лота': 'Lot announcement',
    '«Картина “Синий сад” числилась в зале до закрытия. Перемещение должно было оставить отметку в бумажном журнале».':
      '“The painting “Blue Garden” was listed in the hall until closing. The move should have left a mark on the paper log.”',
    'Что записано в каталоге?': "What's in the catalogue?",
    'Короткие тёмные волосы': 'Short dark hair',
    'Каталог работ': 'Catalog of works',
    'У стойки каталога': 'At the catalog counter',
    '58 кг': '58 kg',
    'Чёрные волосы собраны в хвост': 'Black hair pulled back into a ponytail',
    '«Ключ от служебной двери брали по очереди. В журнале есть запись без времени возврата, но подпись неразборчива».':
      '“They took the key to the service door one by one. There is an entry in the log without a return time, but the signature is illegible.”',
    'Кто запрашивал ключ?': 'Who requested the key?',
    ПМ: 'PM',
    'Картина найдена в мастерской под тканью со штампом Евы.':
      "The painting was found in the studio under a cloth with Eve's stamp.",
    'Изменение из кабинета, отметка пропуска, бордовый платок на фотографии и проект продажи в кабинете составляют цепочку.':
      'The change from the office, the skip mark, the burgundy scarf in the photo and the sale project in the office make up a chain.',
    'Бордовая рубашка, чёрный жилет с карманами, серые брюки и камера на широком ремне.':
      'A burgundy shirt, a black vest with pockets, gray trousers and a camera on a wide belt.',
    'На раме осталась кремовая нить и сухой след воска.':
      'There was a creamy thread and a dry trace of wax left on the frame.',
    'Выдача ключа': 'Key issuance',
    '160 см': '160 cm',
    '72 кг': '72 kg',
    'В восточной галерее': 'In the eastern gallery',
    'Во сколько сделан снимок?': 'What time was the photo taken?',
    'Отражение двери': 'Door reflection',
    'Покажите кадры вечера': 'Show footage of the evening',
    ТК: 'TK',
    '«Камера отметила 19:42 — за минуту до плановой смены света. Я снимала зал, а не служебный проход».':
      '“The camera marked 19:42 - a minute before the scheduled light change. I rented the hall, not the service passage.”',
    '«В отражении стеклянной двери виден человек с плоским свёртком. Лица нет, но заметны рукав и бейдж».':
      '“In the reflection of the glass door you can see a man with a flat package. There is no face, but the sleeve and badge are visible.”',
    'Серая туника с бирюзовой окантовкой, тёмные брюки, нескользящая обувь и связка ключей на поясе.':
      'Gray tunic with turquoise trim, dark trousers, non-slip shoes and a bunch of keys on the belt.',
    'Метка времени': 'Timestamp',
    'В коридоре за залом': 'In the corridor behind the hall',
    '82 кг': '82 kg',
    '«Коридор соединяет зал, реставрационную и комнату охраны. Тележка могла повернуть в любую из дверей».':
      '“The corridor connects the hall, the restoration room and the security room. The cart could have turned into any of the doors.”',
    '184 см': '184 cm',
    'Звук тележки': 'Trolley sound',
    'Развилка коридора': 'Fork in the corridor',
    'Куда ведёт след?': 'Where does the trail lead?',
    ИБ: 'IS',
    'Что происходило в коридоре?': 'What was happening in the corridor?',
    '«Я слышала колёсики тележки и шелест плотной бумаги. По шагам не поняла, кто прошёл».':
      '“I heard cart wheels and the rustle of thick paper. I couldn’t tell from the steps who passed.”',
    'Русые волосы коротко подстрижены': 'Brown hair cut short',
    'Тёмно-синий комбинезон с двумя светоотражающими полосами, рабочие перчатки и пояс с инструментами.':
      'Dark blue overalls with two reflective stripes, work gloves and a tool belt.',
    'Почему изменилось освещение?': 'Why did the lighting change?',
    'Пульт освещения': 'Lighting remote control',
    'У электрощитовой': 'At the electrical panel',
    '«Сценарий света переключили вручную. Это не было аварией: питание в галерее не пропадало».':
      '“The light scenario was switched manually. This was not an accident: there was no loss of power in the gallery.”',
    '«У пульта есть временный код у организаторов и охраны. В журнале должна быть отметка пользователя».':
      '“The remote control has a temporary code for the organizers and security. There should be a user mark in the log.”',
    'Кто мог включить затемнение?': 'Who could turn on the blackout?',
    'Светло-русые волосы собраны в пучок': 'Light brown hair tied in a bun',
    ЕЛ: 'EL',
    'Доступ к пульту': 'Remote control access',
    'Между залом и реставрационной': 'Between the hall and the restoration room',
    'Где вы были во время затемнения?': 'Where were you during the blackout?',
    '«В реставрационной, мыла кисти. Перчатки были на мне, поэтому я не трогала экспонаты».':
      '“In the restoration room, washing brushes. I was wearing gloves, so I didn’t touch the exhibits.”',
    'Осмотр рамы': 'Frame inspection',
    '57 кг': '57 kg',
    'Кремовая рабочая блуза, зелёный фартук с карманами, тонкие хлопковые перчатки и бежевые туфли.':
      'Cream work blouse, green apron with pockets, thin cotton gloves and beige shoes.',
    '«Днём я проверяла раму “Синего сада”. Никаких перемещений на вечер не планировали».':
      '“In the afternoon I checked the frame of the Blue Garden. There were no plans for any movements for the evening.”',
    'Вы осматривали картину?': 'Have you examined the picture?',
    'Седые волосы зачёсаны назад': 'Gray hair combed back',
    'Работа реставратора': 'The work of a restorer',
    'Полномочия куратора': "Curator's powers",
    'В кабинете куратора': "In the curator's office",
    'Кто утвердил перемещение?': 'Who approved the move?',
    'Чёрный костюм, белая рубашка, бордовый платок в нагрудном кармане и лакированные туфли.':
      'Black suit, white shirt, burgundy scarf in the breast pocket and patent leather shoes.',
    '«Любую работу можно переместить только по моему распоряжению и с отметкой регистратора. Вечером я такого распоряжения не давал».':
      '“Any work can be moved only by my order and with the registrar’s mark. I didn’t give such an order in the evening.”',
    'Почему вы меняли план света?': 'Why did you change the light plan?',
    'План вечера': 'Evening plan',
    '94 кг': '94 kg',
    '79 кг': '79 kg',
    '187 см': '187 cm',
    ДК: 'DK',
    'Короткие тёмные волосы с проседью': 'Short dark hair with gray streaks',
    '«Я попросил сделать затемнение короче, чтобы не задерживать гостей. Сам пульт не трогал».':
      '“I asked to make the blackout shorter so as not to delay the guests. I didn’t touch the remote control itself.”',
    'Что показывали камеры?': 'What did the cameras show?',
    '«Камера восточного зала циклически перезапускалась. Отключение длилось меньше двух минут».':
      '“The eastern hall camera was restarting cyclically. The outage lasted less than two minutes."',
    '«Тележка хранится у поста. Её выдачу отмечают в сменном журнале, но я не помню вечернюю запись».':
      '“The cart is kept at the post. Its delivery is noted in the shift log, but I don’t remember the evening entry.”',
    'У поста наблюдения': 'At the observation post',
    'Кто брал служебную тележку?': 'Who took the service cart?',
    ВО: 'IN',
    'Графитовая форма с одной жёлтой полосой на плече, рация на поясе и чёрные ботинки.':
      'Graphite uniform with one yellow stripe on the shoulder, a walkie-talkie on the belt and black boots.',
    'Вы хотели купить картину?': 'Did you want to buy a painting?',
    'В первом ряду у сцены': 'In the front row at the stage',
    'Длинное серое пальто, синий шарф, кожаные перчатки и чёрная сумка через плечо.':
      'Long gray coat, blue scarf, leather gloves and black shoulder bag.',
    '«Я сделал предложение галерее, но получил отказ. На аукционе я был гостем, а не участником перевозки».':
      '“I made an offer to the gallery, but was refused. I was a guest at the auction and not a participant in the transportation.”',
    'Тёмные волосы, короткая борода': 'Dark hair, short beard',
    'Предложение коллекционера': "Collector's offer",
    'Запись камер': 'Camera recording',
    'Журнал смены': 'Shift log',
    'Лев распорядился затемнить зал и спрятал картину для тайной частной продажи.':
      'Leo ordered the hall to be darkened and hid the painting for a secret private sale.',
    'Ева использовала реставрационный ключ и спрятала картину в мастерской.':
      'Eva used the restoration key and hid the painting in the studio.',
    'Лев изменил свет только для короткой речи и не трогал картину.':
      'Lev changed the light only for a short speech and did not touch the painting.',
    '«Каталог, блокнот и очки. Сумку осмотрели после обнаружения пустой рамы».':
      '“Catalogue, notepad and glasses. The bag was examined after the empty frame was discovered.”',
    'Что было в сумке?': 'What was in the bag?',
    'Бокс открывали штатным ключом.': 'The box was opened with a standard key.',
    'Пломба и внутренний лоток': 'Seal and inner tray',
    'Осмотреть бокс': 'Inspect the box',
    'Влад забрал картину после отказа галереи продать её.':
      'Vlad took the painting after the gallery refused to sell it.',
    'Влад остался в зале и лишь осматривал экспозицию.':
      'Vlad remained in the hall and only examined the exhibition.',
    'Денис перезапустил камеры и вывез полотно на служебной тележке.':
      'Denis restarted the cameras and took out the canvas on a service cart.',
    'Ева перенесла полотно в мастерскую, чтобы спасти его от случайного повреждения.':
      'Eva took the canvas to the workshop to save it from accidental damage.',
    'Денис перезапустил камеру для проверки системы, а картину перенесли по распоряжению.':
      'Denis restarted the camera to check the system, and the picture was transferred as ordered.',
    'Изучить генератор': 'Explore the generator',
    'Проверь журнал доступа и следы на замке.': 'Check the access log and traces on the lock.',
    'Пломба на месте, но фрагмент исчез.':
      'The filling is in place, but the fragment has disappeared.',
    'Вентиляция замолчала на короткое время.': 'The ventilation stopped for a short time.',
    'Журнал переключения питания': 'Power Switch Log',
    'Отключение совпало с переходом на резерв.':
      'The shutdown coincided with the transition to reserve.',
    'Сравни их с зимней одеждой персонажей.': "Compare them with the characters' winter clothes.",
    'Лицо скрыто, но читаются детали одежды.':
      'The face is hidden, but the details of the clothing are visible.',
    'На фотографии видна фигура у коридора.': 'The photograph shows a figure near the corridor.',
    'Посмотреть снимки': 'View pictures',
    'Отражение в наблюдательном куполе': 'Reflection in the observation dome',
    'Саша готовил частную отправку метеорита, что указывает на намерение продать образец.':
      'Sasha was preparing a private shipment of the meteorite, indicating an intention to sell the sample.',
    'Геолог Саша Руденко воспользовался лабораторным доступом во время остановки вентиляции и убрал метеорит в контейнер для частной отправки.':
      'Geologist Sasha Rudenko used laboratory access during a ventilation stop and removed the meteorite into a container for private shipment.',
    'Сопоставь журнал инженера и показания станции.':
      "Compare the engineer's log and the station's readings.",
    'Красная ткань под белым халатом': 'Red cloth under a white robe',
    'Команда питания пришла с лабораторного терминала.':
      'The power command came from the laboratory terminal.',
    'Накладная в термоконтейнере объясняет, куда должен был отправиться образец.':
      'The shipping label in the thermal container explains where the sample was supposed to go.',
    'Саша проводил инвентаризацию': 'Sasha took inventory',
    'Смотри на одежду под верхним слоем: красная ткань и белый халат.':
      'Look at the clothes under the top layer: red cloth and white robe.',
    'Они совпадают с термокомбинезоном Саши.': "They match Sasha's thermal overalls.",
    'На пломбе и внутренней кромке остались красные волокна.':
      'There are red fibers left on the seal and the inner edge.',
    'Резерв включили ручной командой с терминала лаборатории.':
      'The reserve was switched on manually from the laboratory terminal.',
    'Саша мог создать окно для доступа к боксу.': 'Sasha could create a window to access the box.',
    'Вентиляция остановилась': 'Ventilation has stopped',
    'Красные волокна, профиль лаборатории в журнале питания, халат на фото и накладная в тайнике указывают на Сашу.':
      'Red fibers, the laboratory profile in the nutrition journal, the robe in the photo and the invoice in the hiding place point to Sasha.',
    'Так одет геолог Саша.': 'This is how geologist Sasha is dressed.',
    'Его маршрут совпадает с моментом пропажи.':
      'His route coincides with the moment of his disappearance.',
    'Карта Саши открыла лабораторию во время остановки вентиляции.':
      "Sasha's card opened the laboratory during a ventilation stop.",
    'В отражении виден белый халат поверх красного комбинезона.':
      'The reflection shows a white robe over a red jumpsuit.',
    'Маршрут соответствует доступу Саши.': "The route corresponds to Sasha's access.",
    'Следы с красными волокнами ведут к лабораторному отсеку.':
      'Trails with red fibers lead to the laboratory compartment.',
    'Образец найден в термобоксе с накладной на частную отправку.':
      'The sample was found in a thermal box with a private shipping invoice.',
    'Находка связывает Сашу с подготовленным вывозом.':
      'The discovery connects Sasha with the prepared removal.',
    'Юрий готовил отправку метеорита частному покупателю.':
      'Yuri was preparing to send the meteorite to a private buyer.',
    'Начальник станции Юрий Корнев сдвинул окно питания через диспетчерскую, взял мастер-ключ и спрятал образец в контейнере документов вместе с изменённой накладной.':
      'Station manager Yuri Kornev slid the power window across the control room, took the master key and ' +
      'hid the sample in a container of documents along with the altered invoice.',
    'Время изменения питания связано с диспетчерской.':
      'The timing of the power change is related to the control room.',
    'В листе выдачи стёрто время': 'The time on the issue sheet has been erased',
    'Ищи не только сам образец, но и изменённую грузовую накладную.':
      'Look not only for the sample itself, but also for the modified freight bill.',
    'Сравни ключ-карту на фото с карточками сотрудников.':
      'Compare the key card in the photo with the employee cards.',
    'Оранжевый шнурок карты, команда из диспетчерской, путь к грузовому проходу и манифест подтверждают версию.':
      'The orange cord of the map, the command from the control room, the path to the cargo aisle and the manifest confirm the version.',
    'Бокс открыт мастер-ключом, на кромке осталась золотистая краска.':
      'The box was opened with the master key, and there was some golden paint left on the edge.',
    'Начальник утвердил окно питания': 'The boss approved the food window',
    'След похож на краску с ключ-карты начальника станции.':
      "The mark looks like the paint from the station master's key card.",
    'Юрий мог подготовить момент пропажи.': 'Yuri could have prepared the moment of disappearance.',
    'Его путь совпадает со следами тележки.': 'His path coincides with the tracks of the cart.',
    'Окно перехода на резерв перенесено из диспетчерской Юрия.':
      "The window for switching to reserve has been moved from Yuri's control room.",
    'Оранжевый шнурок в отражении': 'Orange lace in reflection',
    'Карта Юрия открыла служебный проход к складу документов.':
      "Yuri's card opened a service passage to the document warehouse.",
    'Такой шнурок носит начальник станции.': 'This is the lanyard the station manager wears.',
    'Тележка направлялась к диспетчерской и контейнеру для бумаг.':
      'The cart was heading towards the control room and the paper container.',
    'На фигуре заметен оранжевый шнурок ключ-карты.':
      'The orange key card lanyard is visible on the figure.',
    'Запись о частной отправке связывает Юрия с вывозом.':
      'A record of a private shipment links Yuri to the removal.',
    'Маршрут совпадает с перемещением Юрия.': "The route coincides with Yuri's movement.",
    'Образец найден вместе с изменённым манифестом в контейнере диспетчерской.':
      'The sample was found along with the modified manifest in the control room container.',
    'Мотив Кирилла в материалах дела не установлен; улики подтверждают его действия, но не объясняют причину.':
      'Kirill’s motive is not established in the case materials; the evidence supports his actions, but does not explain the reason.',
    'Инженер Кирилл Лис вручную переключил генератор, воспользовался моментом остановки вентиляции и спрятал фрагмент в ящике с инструментами.':
      'Engineer Kirill Lis manually switched the generator, took advantage of the moment the ventilation stopped and hid the fragment in a toolbox.',
    'Чёрная смазка на боксе совпадает с инструментами генераторной.':
      'The black grease on the box matches the tools in the generator room.',
    'На рукаве фигуры одна серебристая полоса, как у инженера.':
      "On the sleeve of the figure there is one silver stripe, like an engineer's.",
    'Инженер противоречит журналу': 'Engineer contradicts magazine',
    'Журнал содержит ручную команду, а не автоматическое включение.':
      'The log contains a manual command, not an automatic switch.',
    'Термоконтейнер не покидал кухню': 'The thermal container did not leave the kitchen',
    'Серебряная полоса под капюшоном': 'Silver stripe under the hood',
    'На замке свежая чёрная смазка из инструментального шкафа.':
      'The lock has fresh black grease from the tool cabinet.',
    'Код переключения, доступ к мастерской, одна серебристая полоса и смазка на замке связывают Кирилла с тайником.':
      'A switch code, access to the workshop, one silver stripe and grease on the lock link Kirill to the hiding place.',
    'Смазка связывает бокс с генераторной.': 'Lubricant connects the box to the generator.',
    'Ручное переключение записано под кодом К.Лиса.':
      'Manual switching is recorded under the code of K. Fox.',
    'Кирилл вошёл в мастерскую с инструментом перед остановкой вентиляции.':
      'Kirill entered the workshop with a tool before the ventilation stopped.',
    'Такую форму носит инженер Кирилл.': 'Engineer Kirill wears this uniform.',
    'Его маршрут даёт возможность открыть бокс.':
      'His route provides an opportunity to open the box.',
    'В отражении одна серебристая полоса и инструментальный пояс.':
      'In the reflection there is one silver stripe and a tool belt.',
    'Только Кирилл имел право выполнить эту команду.':
      'Only Kirill had the right to execute this command.',
    'Частицы смазки ведут от генераторной к инструментальной мастерской.':
      'Lubricant particles lead from the generator room to the tool workshop.',
    'Пломба не разорвана, внутренний лоток пуст.':
      'The seal is not broken, the inner tray is empty.',
    'Тайник и следы связывают его с образцом.':
      'The cache and footprints link him to the specimen.',
    'На пломбе заметен красный волоконный след от геологического халата.':
      'A red fiber mark from a geological robe is visible on the filling.',
    'След заканчивается у рабочего места Кирилла.': "The trail ends at Kirill's workplace.",
    'Метеорит найден под запасным фильтром в ящике Кирилла.':
      "The meteorite was found under a spare filter in Kirill's box.",
    'Замок открывался мастер-ключом; на кромке осталась золотистая краска.':
      'The lock was opened with a master key; There is some gold paint left on the edge.',
    'На замке свежая чёрная смазка, совпадающая с инструментальным шкафом.':
      'There is fresh black grease on the lock, matching the tool cabinet.',
    'Охлаждаемый бокс': 'Cooled box',
    'Доступ в лабораторию': 'Access to the laboratory',
    'График генератора': 'Generator graph',
    'Переход питания создал возможность открыть холодильный бокс.':
      'The power transition created the opportunity to open the refrigerated box.',
    'Бокс открыли штатно в короткое окно переключения питания.':
      'The box was opened normally during a short power switching window.',
    'Окно переключения перенесли из диспетчерской начальника станции.':
      "The switching window was moved from the station manager's control room.",
    'Ручное переключение сохранено в инженерном журнале под кодом К.Лиса.':
      'Manual switching is stored in the engineering journal under the code of K. Lees.',
    'Резервное питание включили на 53 секунды раньше плана.':
      'The backup power was turned on 53 seconds earlier than planned.',
    'Ручная команда введена с терминала лаборатории.':
      'A manual command was entered from the laboratory terminal.',
    'Карта Саши открыла лабораторный отсек в момент тишины вентиляции.':
      "Sasha's card opened the laboratory compartment at a moment of silence in the ventilation.",
    'Ключ-карта открывала две двери подряд.': 'The key card opened two doors in a row.',
    'Отражение в куполе': 'Reflection in the dome',
    'Кирилл вошёл в мастерскую с инструментом за минуту до отключения вентиляции.':
      'Kirill entered the workshop with the tool a minute before the ventilation turned off.',
    'На отражённой фигуре виден белый халат поверх красной ткани.':
      'The reflected figure shows a white robe over a red cloth.',
    'Карта Юрия провела его от диспетчерской к грузовому проходу.':
      "Yuri's map led him from the control room to the cargo aisle.",
    'На рукаве отражена металлическая полоса.': 'A metal stripe is reflected on the sleeve.',
    'Одна серебристая полоса и очертания инструментального пояса.':
      'One silver stripe and outline of a tool belt.',
    'В стекле заметен оранжевый шнурок ключ-карты.':
      'The orange string of the key card is visible in the glass.',
    'Широкий протектор идёт к лаборатории; на санях обнаружены красные волокна.':
      'A wide tread goes to the laboratory; Red fibers were found on the sled.',
    'Отражение помогает опознать одежду, скрытую зимним верхним слоем.':
      'Reflection helps to identify clothing hidden by a winter outer layer.',
    'В снегу и пыли осталась дорожка от тележки.':
      'There was a track from the cart in the snow and dust.',
    'Следы ведут к диспетчерской, где стоит контейнер для документов.':
      'The tracks lead to the control room, where there is a container for documents.',
    'Мелкие частицы смазки ведут от генераторной к мастерской.':
      'Small particles of lubricant lead from the generator room to the workshop.',
    'Образец нашли внутри термоконтейнера.': 'The sample was found inside a thermal container.',
    'Контейнер перемещали через служебный маршрут.':
      'The container was moved through a service route.',
    '61 кг': '61 kg',
    'Метеоритный фрагмент': 'Meteorite fragment',
    'Следы у грузового прохода': 'Footprints at the cargo aisle',
    'Светлые волосы заплетены в косу': 'Blonde hair braided',
    'Электронный доступ фиксирует маршрут, но его нужно сверить с физическими следами.':
      'Electronic access records the route, but it must be checked against physical traces.',
    'Метеорит найден в ящике инструментов генераторной под запасным фильтром.':
      'The meteorite was found in the generator room toolbox under the spare filter.',
    'Место тайника и сопутствующие записи связывают образец с одним из сотрудников.':
      'The location of the cache and accompanying records link the sample to one of the employees.',
    'Образец обнаружен в контейнере документов диспетчерской вместе с изменённым манифестом.':
      'The sample was found in the control room documents container along with the modified manifest.',
    'Фрагмент спрятан в пустом лабораторном термобоксе с накладной на частную отправку.':
      'The fragment is hidden in an empty laboratory thermal box with a private shipping invoice.',
    '«Перед сменой я видела людей в зимней одежде. По одинаковым курткам на станции трудно было различить, кто именно вошёл».':
      '“Before the shift, I saw people in winter clothes. Judging by the identical jackets at the station, ' +
      'it was difficult to distinguish who exactly entered.”',
    'В медблоке рядом с коридором лаборатории':
      'In the medical bay next to the laboratory corridor',
    'Кто заходил в лабораторию?': 'Who came into the laboratory?',
    'Куртки станции': 'Station jackets',
    ПГ: 'PG',
    'Когда пропал образец?': 'When did the sample go missing?',
    'Переход питания': 'Power transition',
    '«Во время перехода на резервный генератор я проверяла оборудование в медблоке. Свет не гас совсем, но вентиляция замолчала».':
      '“During the transition to a backup generator, I checked the equipment in the medical unit. The ' +
      'lights didn’t go out at all, but the ventilation went silent.”',
    'Красная утеплённая куртка с белым крестом, тёмный комбинезон, меховые сапоги и медицинская сумка.':
      'Red insulated jacket with a white cross, dark overalls, fur boots and a medical bag.',
    'Что слышно по радио?': 'What do you hear on the radio?',
    'Тёмно-синяя пуховая куртка с нашивкой антенны, серый шарф, гарнитура и вязаные перчатки.':
      'Dark blue down jacket with antenna patch, gray scarf, headset and knitted gloves.',
    '169 см': '169 cm',
    'В радиорубке у наружного шлюза': 'In the radio room near the outer airlock',
    '«Ветер усилился, и я не мог смотреть в окно. Слышал, как сработала внутренняя дверь, затем тележка прокатилась к складу».':
      '“The wind got stronger and I couldn’t look out the window. I heard the inner door open, then the cart rolled towards the warehouse.”',
    'Кто был у шлюза?': 'Who was at the gate?',
    'Шлюз и тележка': 'Gateway and trolley',
    '«На частоте был короткий разрыв связи. В журнале передача отмечена как тестовая, но инициатора в записи нет».':
      '“There was a short connection break on the frequency. The transmission is marked in the log as a test, but the initiator is not in the record.”',
    'Тёмные волосы убраны под шапку': 'Dark hair tucked under a hat',
    Радиожурнал: 'Radio magazine',
    'Оранжевый пуховик, чёрный капюшон, тёплые брюки и камера в непромокаемом чехле.':
      'An orange down jacket, a black hood, warm trousers and a camera in a waterproof case.',
    '177 см': '177 cm',
    '«Снимок датирован 23:07 — как раз перед включением резерва. Экспозиция длинная, точности до секунды нет».':
      '“The picture is dated 23:07 - just before the reserve switched on. The exposure is long, there is no accuracy down to the second.”',
    '«Я снимала северное сияние. В мутном стекле отражается человек с серебристой полосой на рукаве, но лицо скрыто капюшоном».':
      '“I was photographing the northern lights. Reflected in the cloudy glass is a man with a silver ' +
      'stripe on his sleeve, but his face is hidden by a hood.”',
    'В наблюдательном куполе': 'In the observation dome',
    'Когда сделан кадр?': 'When was the photo taken?',
    'Есть ли фотографии?': 'Are there any photos?',
    'Кто заходил за термосом?': 'Who came for a thermos?',
    'Крупное телосложение': 'Large build',
    'Зелёный утеплённый жилет поверх флисовой кофты, светлый фартук, тёплые брюки и кухонные сабо.':
      'A green insulated vest over a fleece jacket, a light apron, warm trousers and kitchen clogs.',
    'На кухне у грузового прохода': 'In the kitchen by the cargo aisle',
    'Куда ведёт грузовой проход?': 'Where does the cargo passage lead?',
    '«Из кухни есть дверь к складу и короткий путь к лабораторному коридору. Тележкой пользуются все смены».':
      '“From the kitchen there is a door to the storeroom and a shortcut to the laboratory corridor. The cart is used by all shifts.”',
    '«Кто-то попросил большой термоконтейнер. Я был занят ужином и не разглядел лицо — помню только мокрые следы у порога».':
      '“Someone asked for a large thermal container. I was busy with dinner and didn’t see the face - I only remember wet footprints at the threshold.”',
    '91 кг': '91 kg',
    ЗН: 'ZN',
    '66 кг': '66 kg',
    '163 см': '163 cm',
    Термоконтейнер: 'Thermal container',
    'Грузовой путь': 'Freight track',
    'В складском отсеке': 'In the storage area',
    'Чёрные волосы собраны под шапку': 'Black hair gathered under a hat',
    'Серая куртка с синей нашивкой склада, бордовая шапка, рабочие рукавицы и связка ключей.':
      'Gray jacket with blue warehouse patch, burgundy hat, work gloves and a set of keys.',
    '69 кг': '69 kg',
    'Складские ключи': 'Warehouse keys',
    'Кто брал контейнер?': 'Who took the container?',
    'Кто имел доступ к складу?': 'Who had access to the warehouse?',
    '«Один из термоконтейнеров вернули пустым. На листе выдачи есть инициалы, но графа времени затёрта влагой».':
      '“One of the thermal containers was returned empty. There are initials on the issue sheet, but the time column is wiped off with moisture.”',
    '«Кладовщик выдаёт ключ, но начальник смены и инженер тоже могут открыть дверь мастер-ключом».':
      '“The storekeeper issues the key, but the shift supervisor and engineer can also open the door with the master key.”',
    СР: 'SR',
    Инвентаризация: 'Inventory',
    'Тёмные волосы, аккуратная борода': 'Dark hair, neat beard',
    'Белый лабораторный халат поверх красного термокомбинезона, серые перчатки и ботинки с широким протектором.':
      'White lab coat over red thermal overalls, gray gloves and boots with wide tread.',
    '«Фрагмент лежал в охлаждаемом боксе под пломбой. Я проводил инвентаризацию утром, вечером туда не заходил».':
      '“The fragment was lying in a refrigerated box under a seal. I took inventory in the morning and didn’t go there in the evening.”',
    'Зачем нужен образец?': 'Why do you need a sample?',
    'В лаборатории образцов': 'In the sample laboratory',
    'Как хранился метеорит?': 'How was the meteorite stored?',
    '«Его должны были отправить в университет. Рыночную цену я не знаю и продажей не занимаюсь».':
      '“He should have been sent to university. I don’t know the market price and I’m not involved in sales.”',
    '173 см': '173 cm',
    'Лист выдачи': 'Issue sheet',
    ЮК: 'YK',
    'Назначение образца': 'Sample purpose',
    '«Переход питания был в расписании. Я утвердил окно, но только инженер мог переключать рубильник вручную».':
      '“The power transition was on schedule. I approved the window, but only an engineer could switch the switch manually.”',
    'Окно питания': 'Power window',
    '88 кг': '88 kg',
    '185 см': '185 cm',
    'Кто разрешил тест генератора?': 'Who authorized the generator test?',
    'Седые волосы зачёсаны набок': 'Gray hair combed to one side',
    '182 см': '182 cm',
    'Тёмно-синяя парка с золотистой нашивкой станции, чёрные брюки, меховые ботинки и ключ-карта на оранжевом шнурке.':
      'A dark blue parka with a gold station patch, black trousers, fur boots and a key card on an orange cord.',
    'В диспетчерской': 'In the control room',
    '84 кг': '84 kg',
    КЛ: 'KL',
    'Почему бокс не отправили раньше?': "Why wasn't the box sent earlier?",
    'Тёмные волосы коротко острижены': 'Dark hair cut short',
    '«Я задержал отправку до пересмотра документов на груз. Образец оставался под ответственностью экспедиции».':
      '“I delayed the shipment until the cargo documents were reviewed. The sample remained under the responsibility of the expedition."',
    'Отправка груза': 'Sending cargo',
    'Чёрный утеплённый комбинезон с одной серебристой полосой на рукаве, пояс инструментов и защитные очки.':
      'Black insulated overalls with one silver stripe on the sleeve, tool belt and safety glasses.',
    'Контур вентиляции': 'Ventilation circuit',
    'Журнал генератора': 'Generator log',
    'Кто мог отключить вентиляцию?': 'Who could turn off the ventilation?',
    '«Только инженер может переключить контур вручную. Но на коротком резерве вентиляция иногда останавливается автоматически».':
      '“Only an engineer can switch the circuit manually. But during a short reserve period, ventilation sometimes stops automatically.”',
    МД: 'MD',
    '«Резерв включился по плану. Я был у панели, хотя из диспетчерской мой журнал доступа показывает выход».':
      '“The reserve turned on as planned. I was at the panel, although from the control room my access log shows the exit.”',
    'Что происходило при переключении?': 'What happened during the switch?',
    'В генераторной за панелью управления': 'In the generator room behind the control panel',
    'В ангаре у грузовых саней': 'In the hangar near the cargo sleds',
    'Что перевозили в термосумке?': 'What was transported in the thermal bag?',
    '«Только медицинские пакеты и приборы. Термоконтейнеры не беру без накладной».':
      '“Only medical packages and devices. I don’t take thermal containers without a delivery note.”',
    'Русые волосы, рыжеватая борода': 'Brown hair, reddish beard',
    '«Ветер не позволял поднимать самолёт. Я оставался в ангаре и готовил сани для утренней доставки».':
      '“The wind did not allow us to lift the plane. I stayed in the hangar and prepared the sled for the morning delivery.”',
    'Оранжевый лётный костюм, тёмный меховой воротник, защитные очки на шапке и перчатки.':
      'Orange flight suit, dark fur collar, goggles on the cap and gloves.',
    'Саша использовал доступ лаборатории и спрятал фрагмент в термоконтейнере.':
      'Sasha used laboratory access and hid the fragment in a thermal container.',
    'Саша переложил образец для пересчёта и собирался вернуть его утром.':
      'Sasha transferred the sample for recounting and was going to return it in the morning.',
    'Грузовой манифест': 'Cargo manifest',
    'Вы улетали со станции?': 'Did you leave the station?',
    'Погодное окно': 'Weather window',
    '81 кг': '81 kg',
    'Юрий задержал отправку груза из-за документов и не похищал образец.':
      'Yuri delayed the shipment because of the documents and did not steal the sample.',
    'Кирилл отключил вентиляцию для ремонта, а пропажа образца не связана с работами.':
      'Kirill turned off the ventilation for repairs, and the loss of the sample is not related to the work.',
    'Юрий изменил окно питания и манифест, чтобы вывезти метеорит частному покупателю.':
      'Yuri changed the power window and manifest to export the meteorite to a private buyer.',
    'Максим не мог взлететь из-за погоды и оставался в ангаре.':
      'Maxim could not take off due to the weather and remained in the hangar.',
    'Максим приготовил термоконтейнер для перевозки метеорита на самолёте.':
      'Maxim prepared a thermal container for transporting the meteorite by plane.',
    'Кирилл вручную переключил питание, открыл бокс и спрятал образец среди инструментов.':
      'Kirill manually switched the power, opened the box and hid the sample among the tools.',
    'Открыть хронологию': 'Open timeline',
    'Открыть карту места происшествия': 'Open crime scene map',
    'чел.': 'players',
    'из блокнота': 'from notebook',
    'Закрыть подсказку': 'Close hint',
    'Содержание заметки': 'Note content',
    'Удалить нить': 'Remove thread',
    'БЮРО НЕРАСКРЫТЫХ ДЕЛ': 'UNSOLVED CASES BUREAU',
    'ФРАГМЕНТ ОДЕЖДЫ': 'CLOTHING DETAIL',
    'ЖУРНАЛ ДОСТУПА': 'ACCESS LOG',
    'Гости и сотрудники находились в разных частях радиостанции; не все могли видеть архив и служебный коридор.':
      'Guests and staff were spread across the radio station; not everyone could see the archive or service corridor.',
    'Гости распределились по залам галереи; не каждый мог видеть картину, коридоры и служебные комнаты.':
      'Visitors were spread across the gallery; not everyone could see the painting, corridors, or staff rooms.',
    'На станции находилась небольшая экспедиция; каждый работал в своей части комплекса и видел только отдельные участки.':
      'A small expedition was stationed here. Everyone worked in a different part of the facility and could see only certain areas.',
    'Увеличить размер текста': 'Increase text size',
    'Обычный размер текста': 'Regular text size',
    'ТРИ ШАГА ДО РАССЛЕДОВАНИЯ': 'THREE STEPS TO START',
    'Как начать игру': 'How to play',
    ШАГ: 'STEP',
    'Выбери сложность': 'Choose a difficulty',
    'Лёгкий, средний или сложный уровень.': 'Choose an easy, medium, or hard case.',
    'Выбери дело': 'Choose a case',
    'У каждого дела своя история и улики.': 'Every case has its own story and evidence.',
    'Выбери режим': 'Choose a mode',
    'Расследуй один или собери команду.': 'Investigate solo or bring a team.',
    'ПОДГОТОВКА К ДЕЛУ': 'CASE SETUP',
    'Перед началом': 'Before you start',
    'Затем — расследование': 'Then investigate',
    'Выбери зацепку': 'Choose a lead',
    'Начни с одного из трёх направлений.': 'Start with one of three leads.',
    'Допроси людей': 'Interview people',
    'Поговори со свидетелями и подозреваемыми.': 'Talk to witnesses and suspects.',
    'Изучи улики': 'Examine the evidence',
    'Сопоставь материалы и показания.': 'Compare the evidence with testimony.',
    'Предъяви обвинение': 'Make an accusation',
    'Выбери виновного и обоснуй свою версию.': 'Choose the culprit and explain your theory.',
    'Журнал обновлений': 'Updates',
    'ЖУРНАЛ ПРОЕКТА': 'PROJECT UPDATES',
    'Что нового?': 'What’s new?',
    'Изменения, добавленные по ходу создания игры.':
      'A record of changes made while building the game.',
    ДОСТУПНОСТЬ: 'ACCESSIBILITY',
    'Читать стало удобнее': 'More comfortable to read',
    'Добавлены переключатель увеличенного текста, улучшенный контраст и более удобное отображение на узких экранах.':
      'A text size control, improved contrast, and a more comfortable layout on narrow screens have been added.',
    ЯЗЫКИ: 'LANGUAGES',
    'Добавлен английский перевод': 'English translation added',
    'Переведены интерфейс, персонажи, показания, улики, подсказки и развязки всех четырёх дел.':
      'The interface, characters, testimony, evidence, hints, and endings for all four cases have been translated.',
    'ИНСТРУМЕНТЫ СЛЕДСТВИЯ': 'INVESTIGATION TOOLS',
    'Карта и хронология': 'Map and timeline',
    'Планы помещений помогают ориентироваться на месте происшествия, а хронология собирает события из уже изученных материалов.':
      'Floor plans help you navigate the crime scene, and the timeline gathers events from materials you have examined.',
    'ДОСКА РАССЛЕДОВАНИЯ': 'INVESTIGATION BOARD',
    'Улики можно связывать': 'Connect the evidence',
    'Размещай материалы на личной доске, соединяй их цветными нитями, добавляй заметки к связям и делись доской с командой.':
      'Place materials on your personal board, connect them with colored threads, add notes, and share your board with the team.',
    'КОМАНДНАЯ ИГРА': 'TEAM PLAY',
    'Расследуйте вместе': 'Investigate together',
    'Игроки могут изучать материалы самостоятельно, а ключевые решения принимать голосованием. В игре есть таймер голосования и пауза лидера.':
      'Players can examine materials on their own and vote on key decisions. Team votes have a timer, and the leader can pause the game.',
    ИСТОРИИ: 'CASES',
    'Четыре дела и три сложности': 'Four cases, three difficulties',
    'У дел разные места происшествия, свидетели и версии для каждого уровня сложности. Новое прохождение требует заново сопоставлять улики.':
      'Each case has its own crime scene, witnesses, and culprit at every difficulty. Replay it by comparing the evidence again.',
    НАГРАДЫ: 'REWARDS',
    'Звёзды за раскрытое дело': 'Stars for solving a case',
    'За успешное прохождение начисляются звёзды. Подсказки уменьшают награду, а личная статистика хранится в браузере.':
      'Earn stars for successful investigations. Hints reduce the reward, and personal statistics are saved in your browser.',
    СОХРАНЕНИЕ: 'SAVING PROGRESS',
    'Блокнот и продолжение дела': 'Notebook and saved cases',
    'Сохраняй собственные заметки и показания, возвращайся к начатому расследованию и продолжай проверять свою версию.':
      'Save your notes and testimony, return to an investigation in progress, and keep checking your theory.',
    'Спасибо, что помогаешь проверять игру.': 'Thanks for helping test the game.',
    Понятно: 'Got it',
    ИНТЕРФЕЙС: 'INTERFACE',
    'Анимация курсора и удобные действия': 'Cursor effects and easier interactions',
    'Добавлен световой отклик при нажатии. Перетаскивание материалов и прокрутка поддерживают движение курсора.':
      'A light effect appears when you click. The cursor effect now follows the pointer while dragging and scrolling.',
    'Командные решения ограничены таймером, лидер может ставить расследование на паузу.':
      'Team decisions have a timer, and the leader can pause the investigation.',
    'В каждом деле можно опрашивать людей, изучать улики и проверять версии.':
      'In each case, you can interview people, examine evidence, and test theories.',
    ПОДСКАЗКИ: 'HINTS',
    'Помощь, если расследование зашло в тупик': 'Help when you get stuck',
    'В одном деле можно использовать до трёх подсказок. Каждая помогает обратить внимание на важную часть показаний или улики и снимает одну звезду с итоговой награды.':
      'You can use up to three hints per case. Each one draws attention to an important part of testimony ' +
      'or evidence and removes one star from the final reward.',
    'Звёзды и разбор дела': 'Stars and case review',
    'За успешное раскрытие начисляются звёзды. После финала можно посмотреть, какие материалы привели к ответу, что осталось незамеченным и какие связи можно было построить.':
      'Earn stars for solving a case. After the ending, review which materials led to the answer, what you missed, and which connections you could have made.',
    'Начатое одиночное расследование можно продолжить позже в этом браузере.':
      'You can return to a solo investigation in progress later in this browser.',
    'ПОРЯДОК ИГРЫ': 'HOW TO PLAY',
    'Добавлено объяснение этапов расследования': 'A step-by-step guide to investigations',
    'Теперь на главной странице показан путь от выбора сложности и дела до допроса людей, изучения улик и предъявления обвинения.':
      'The home page now shows the route from choosing a difficulty and case to interviewing people, examining evidence, and making an accusation.',
    'Игроки могут изучать материалы на своём экране, а ключевые решения принимать голосованием. Командные решения ограничены таймером, лидер может ставить расследование на паузу.':
      'Players can examine materials on their own screens and vote on key decisions. Team votes have a timer, and the leader can pause the investigation.',
    'У дел разные места происшествия, свидетели и версии для каждого уровня сложности. В каждом деле можно опрашивать людей, изучать улики и проверять версии.':
      'Each case has its own crime scene, witnesses, and theories at every difficulty. Interview people, ' +
      'examine evidence, and test your theories in each case.',
    'Записывай личные заметки и сохраняй показания в блокноте. Начатое одиночное расследование можно продолжить позже в этом браузере.':
      'Write personal notes and save testimony in your notebook. You can return to a solo investigation in progress later in this browser.',
  },
};

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('dedektiv-language') === 'en' ? 'en' : 'ru';
    } catch {
      return 'ru';
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('dedektiv-language', language);
    } catch {
      /* Storage may be unavailable. */
    }
  }, [language]);
  const t = (text) => {
    if (language !== 'en' || typeof text !== 'string') return text;
    const measurement = text.match(/^(\d+(?:[.,]\d+)?)\s*(см|кг)$/i);
    if (measurement)
      return `${measurement[1]} ${measurement[2].toLowerCase() === 'см' ? 'cm' : 'kg'}`;
    if (dictionary.en[text]) return dictionary.en[text];
    for (const [source, translated] of Object.entries(dictionary.en)) {
      if (source.endsWith(' ') && text.startsWith(source))
        return `${translated}${text.slice(source.length)}`;
    }
    return text;
  };
  return { language, setLanguage, t };
}
