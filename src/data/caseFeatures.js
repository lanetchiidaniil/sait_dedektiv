import { extraFeatures } from './cases/extraCases.js';
// Справочные данные для хронологии, схемы места и послематчевого разбора.
// Хронология раскрывает записи только тогда, когда игрок изучил их источник.
export const caseFeatures = {
  ...extraFeatures,
  'case-01': {
    timeline: [
      { id: 'plan', time: '20:05', source: 'testimony', personId: 'elena', topicIndex: 0 },
      { id: 'program', time: '20:12', source: 'evidence', evidenceId: 'schedule' },
      { id: 'dark', time: '20:14', source: 'testimony', personId: 'liza', topicIndex: 0 },
      { id: 'photo', time: '20:14', source: 'evidence', evidenceId: 'photo' },
      { id: 'route', time: '20:16', source: 'evidence', evidenceId: 'corridor' },
      { id: 'case', time: '20:18', source: 'evidence', evidenceId: 'case' },
      { id: 'find', time: '20:18', source: 'evidence', evidenceId: 'bag' },
    ],
    map: {
      title: 'Городская обсерватория',
      rooms: [
        { id: 'office', name: 'Кабинет хранителя', x: 20, y: 20, plan: { x: 55, y: 70, w: 285, h: 215 }, description: 'Рабочий кабинет рядом с залом.', personIds: ['vera'], evidenceIds: ['keys'] },
        { id: 'hall', name: 'Главный зал', x: 65, y: 20, plan: { x: 340, y: 70, w: 605, h: 215 }, description: 'Здесь проходил показ и стояла витрина.', personIds: ['liza', 'elena', 'timur', 'anton', 'pavel', 'mark'], evidenceIds: ['case', 'photo', 'schedule'] },
        { id: 'corridor', name: 'Служебный коридор', x: 50, y: 48, plan: { x: 55, y: 285, w: 890, h: 100 }, description: 'Проход связывает зал и служебные помещения.', personIds: ['sofia'], evidenceIds: ['corridor'], planType: 'corridor' },
        { id: 'storage', name: 'Подсобка', x: 25, y: 78, plan: { x: 55, y: 385, w: 405, h: 235 }, description: 'Помещение для чехлов и оборудования.', personIds: [], evidenceIds: ['bag'] },
        { id: 'foyer', name: 'Фойе', x: 75, y: 78, plan: { x: 460, y: 385, w: 485, h: 235 }, description: 'Входная зона и билетный стол.', personIds: ['daria'], evidenceIds: [] },
      ],
      paths: [['office', 'corridor'], ['hall', 'corridor'], ['storage', 'corridor'], ['foyer', 'corridor']],
    },
    review: {
      easy: { keyEvidence: ['schedule', 'keys', 'photo', 'bag'], falseLeads: ['Коллекционер интересовался компасом, но его сумку проверили — предмета там не было.'], connections: [['evidence-keys', 'testimony-vera-0'], ['evidence-photo', 'testimony-timur-0'], ['evidence-bag', 'evidence-schedule']] },
      normal: { keyEvidence: ['schedule', 'keys', 'photo', 'corridor'], falseLeads: ['Марк предлагал купить компас, но находка и служебный маршрут не ведут к его месту.'], connections: [['evidence-schedule', 'testimony-elena-0'], ['evidence-photo', 'testimony-pavel-0'], ['evidence-corridor', 'testimony-sofia-0']] },
      hard: { keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'], falseLeads: ['Вера имела основной ключ, но запись системы и следы оборудования ведут в другую сторону.'], connections: [['evidence-schedule', 'testimony-elena-1'], ['evidence-keys', 'testimony-anton-1'], ['evidence-photo', 'testimony-timur-0']] },
    },
  },
  'case-02': {
    timeline: [
      { id: 'show', time: '21:00', source: 'testimony', personId: 'nadya', topicIndex: 1 },
      { id: 'silence', time: '21:16', source: 'evidence', evidenceId: 'schedule' },
      { id: 'photo', time: '21:16', source: 'evidence', evidenceId: 'photo' },
      { id: 'route', time: '21:17', source: 'evidence', evidenceId: 'corridor' },
      { id: 'key', time: '21:17', source: 'evidence', evidenceId: 'keys' },
      { id: 'empty', time: '21:18', source: 'evidence', evidenceId: 'case' },
      { id: 'found', time: 'После эфира', source: 'evidence', evidenceId: 'bag' },
    ],
    map: {
      title: 'Радиостанция «Вега»',
      rooms: [
        { id: 'archive', name: 'Радиоархив', x: 18, y: 20, plan: { x: 55, y: 70, w: 275, h: 215 }, description: 'Здесь хранилась мастер-катушка.', personIds: ['dmitri', 'irina'], evidenceIds: ['case', 'keys'] },
        { id: 'control', name: 'Аппаратная', x: 50, y: 20, plan: { x: 330, y: 70, w: 320, h: 215 }, description: 'Комната микшера, оборудования и запасных ключей.', personIds: ['mikhail'], evidenceIds: ['schedule', 'keys'] },
        { id: 'studio', name: 'Студия эфира', x: 82, y: 20, plan: { x: 650, y: 70, w: 295, h: 215 }, description: 'Микрофон ведущей и эфирный пульт.', personIds: ['nadya'], evidenceIds: ['schedule'] },
        { id: 'corridor', name: 'Служебный коридор', x: 50, y: 48, plan: { x: 55, y: 285, w: 890, h: 100 }, description: 'Проход к архиву, аппаратной и подсобным комнатам.', personIds: ['alisa', 'rosa'], evidenceIds: ['photo', 'corridor'], planType: 'corridor' },
        { id: 'foyer', name: 'Фойе', x: 50, y: 78, plan: { x: 55, y: 385, w: 890, h: 235 }, description: 'Вход и стойка регистрации гостей.', personIds: ['boris', 'viktor'], evidenceIds: ['bag'] },
      ],
      paths: [['archive', 'corridor'], ['control', 'corridor'], ['studio', 'corridor'], ['foyer', 'corridor']],
    },
    review: {
      easy: { keyEvidence: ['schedule', 'keys', 'photo', 'bag'], falseLeads: ['Виктор предлагал купить запись, но в зале оставался среди гостей; катушка найдена в другом месте.'], connections: [['evidence-schedule', 'testimony-nadya-0'], ['evidence-photo', 'testimony-alisa-0'], ['evidence-bag', 'testimony-boris-1']] },
      normal: { keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'], falseLeads: ['Архивариус имела ключи, но перезапуск камер и место тайника связывают охранный пост.'], connections: [['evidence-schedule', 'testimony-oleg-0'], ['evidence-photo', 'testimony-alisa-0'], ['evidence-bag', 'evidence-corridor']] },
      hard: { keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'], falseLeads: ['Предложение коллекционера выглядит мотивом, но записи пульта указывают на внутренний доступ.'], connections: [['evidence-schedule', 'testimony-mikhail-0'], ['evidence-keys', 'testimony-dmitri-0'], ['evidence-photo', 'testimony-alisa-0']] },
    },
  },
  'case-03': {
    timeline: [
      { id: 'setup', time: '19:30', source: 'testimony', personId: 'nina', topicIndex: 1 },
      { id: 'lights', time: '19:41', source: 'evidence', evidenceId: 'schedule' },
      { id: 'photo', time: '19:42', source: 'evidence', evidenceId: 'photo' },
      { id: 'route', time: '19:43', source: 'evidence', evidenceId: 'corridor' },
      { id: 'frame', time: '19:44', source: 'evidence', evidenceId: 'case' },
      { id: 'access', time: '19:44', source: 'evidence', evidenceId: 'keys' },
      { id: 'found', time: 'После вечера', source: 'evidence', evidenceId: 'bag' },
    ],
    map: {
      title: 'Городская галерея',
      rooms: [
        { id: 'restoration', name: 'Реставрационная', x: 18, y: 20, plan: { x: 55, y: 70, w: 255, h: 215 }, description: 'Мастерская для осмотра и упаковки картин.', personIds: ['eva'], evidenceIds: ['bag', 'keys'] },
        { id: 'hall', name: 'Выставочный зал', x: 50, y: 20, plan: { x: 310, y: 70, w: 400, h: 215 }, description: 'Основной зал, где висела картина «Синий сад».', personIds: ['nina', 'roman', 'polina', 'vlad'], evidenceIds: ['case', 'photo', 'schedule'] },
        { id: 'office', name: 'Кабинет куратора', x: 82, y: 20, plan: { x: 710, y: 70, w: 235, h: 215 }, description: 'Кабинет рядом с восточной стеной зала.', personIds: ['lev'], evidenceIds: ['bag', 'keys'] },
        { id: 'corridor', name: 'Служебный коридор', x: 50, y: 48, plan: { x: 55, y: 285, w: 890, h: 100 }, description: 'Соединяет зал, мастерскую и комнаты персонала.', personIds: ['tamara'], evidenceIds: ['corridor'], planType: 'corridor' },
        { id: 'power', name: 'Электрощитовая', x: 25, y: 78, plan: { x: 55, y: 385, w: 405, h: 235 }, description: 'Пульт управления освещением галереи.', personIds: ['igor'], evidenceIds: ['schedule'] },
        { id: 'security', name: 'Пост охраны', x: 75, y: 78, plan: { x: 460, y: 385, w: 485, h: 235 }, description: 'Пост видеонаблюдения и хранения тележки.', personIds: ['denis'], evidenceIds: ['schedule', 'bag'] },
      ],
      paths: [['restoration', 'corridor'], ['hall', 'corridor'], ['office', 'corridor'], ['power', 'corridor'], ['security', 'corridor']],
    },
    review: {
      easy: { keyEvidence: ['case', 'schedule', 'photo', 'corridor', 'bag'], falseLeads: ['Коллекционер делал предложение о покупке, но на снимке он оставался в зале.'], connections: [['evidence-schedule', 'testimony-igor-0'], ['evidence-photo', 'testimony-polina-0'], ['evidence-bag', 'evidence-corridor']] },
      normal: { keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'], falseLeads: ['Ева осматривала раму, но доступ к плану света и тайник указывают на кабинет куратора.'], connections: [['evidence-schedule', 'testimony-lev-1'], ['evidence-photo', 'testimony-polina-0'], ['evidence-bag', 'evidence-corridor']] },
      hard: { keyEvidence: ['case', 'schedule', 'keys', 'photo', 'bag'], falseLeads: ['Куратор мог менять план мероприятия, но следы смазки и журнал камер ведут к охране.'], connections: [['evidence-schedule', 'testimony-denis-0'], ['evidence-photo', 'testimony-polina-0'], ['evidence-case', 'evidence-bag']] },
    },
  },
  'case-04': {
    timeline: [
      { id: 'handover', time: '22:50', source: 'testimony', personId: 'mara', topicIndex: 0 },
      { id: 'power', time: '23:06', source: 'evidence', evidenceId: 'schedule' },
      { id: 'photo', time: '23:07', source: 'evidence', evidenceId: 'photo' },
      { id: 'route', time: '23:09', source: 'evidence', evidenceId: 'corridor' },
      { id: 'access', time: '23:10', source: 'evidence', evidenceId: 'keys' },
      { id: 'box', time: '23:12', source: 'evidence', evidenceId: 'case' },
      { id: 'found', time: 'После проверки', source: 'evidence', evidenceId: 'bag' },
    ],
    map: {
      title: 'Полярная станция «Север-12»',
      outerPath: 'M 130 70 H 950 V 625 H 130 V 465 H 50 V 205 H 130 Z',
      rooms: [
        { id: 'generator', name: 'Генераторная', x: 18, y: 20, plan: { x: 135, y: 70, w: 270, h: 140 }, description: 'Резервный генератор и панель переключения. Здесь находился инженер Кирилл.', personIds: ['kirill'], evidenceIds: [], evidenceByDifficulty: { easy: [], normal: [], hard: ['schedule', 'keys', 'bag'] } },
        { id: 'lab', name: 'Лаборатория образцов', x: 50, y: 20, plan: { x: 405, y: 70, w: 270, h: 140 }, description: 'Охлаждаемый бокс с метеоритным фрагментом. Здесь работал геолог Саша.', personIds: ['sasha'], evidenceIds: [], evidenceByDifficulty: { easy: ['case', 'schedule', 'keys', 'bag'], normal: ['case'], hard: ['case'] } },
        { id: 'dispatch', name: 'Диспетчерская', x: 82, y: 20, plan: { x: 675, y: 70, w: 270, h: 140 }, description: 'Рабочее место начальника и журнал станции.', personIds: ['yuri'], evidenceIds: [], evidenceByDifficulty: { easy: [], normal: ['schedule', 'keys', 'bag'], hard: [] } },
        { id: 'upper-corridor', name: 'Служебный коридор', x: 50, y: 36, plan: { x: 135, y: 210, w: 810, h: 55 }, description: 'Внутренний коридор между лабораторными и жилыми помещениями.', personIds: [], evidenceIds: [], planType: 'corridor' },
        { id: 'medblock', name: 'Медблок', x: 18, y: 50, plan: { x: 135, y: 265, w: 270, h: 140 }, description: 'Медицинский кабинет рядом с лабораторным коридором.', personIds: ['mara'], evidenceIds: [] },
        { id: 'radio', name: 'Радиорубка', x: 50, y: 50, plan: { x: 405, y: 265, w: 270, h: 140 }, description: 'Рабочее место радиста у наружного шлюза.', personIds: ['pavel'], evidenceIds: [] },
        { id: 'kitchen', name: 'Кухня', x: 82, y: 50, plan: { x: 675, y: 265, w: 270, h: 140 }, description: 'Кухня у грузового прохода. Здесь повар готовил ужин и выдавал термоконтейнеры.', personIds: ['timofey'], evidenceIds: [] },
        { id: 'lower-corridor', name: 'Грузовой проход', x: 50, y: 64, plan: { x: 135, y: 405, w: 810, h: 55 }, description: 'Грузовой путь связывает служебную часть станции со складом и ангаром.', personIds: [], evidenceIds: ['corridor'], planType: 'corridor' },
        { id: 'warehouse', name: 'Складской отсек', x: 18, y: 78, plan: { x: 135, y: 460, w: 270, h: 160 }, description: 'Термоконтейнеры, грузовые накладные и сани. Здесь работала кладовщица Лара.', personIds: ['lara'], evidenceIds: [] },
        { id: 'dome', name: 'Наблюдательный купол', x: 50, y: 78, plan: { x: 405, y: 460, w: 270, h: 160 }, description: 'Пост фотографа и окно на северное сияние.', personIds: ['zoya'], evidenceIds: ['photo'] },
        { id: 'hangar', name: 'Ангар', x: 82, y: 78, plan: { x: 675, y: 460, w: 270, h: 160 }, description: 'Место стоянки самолёта и грузовых саней.', personIds: ['maksim'], evidenceIds: [] },
        { id: 'connector', name: 'Переход', x: 7, y: 50, plan: { x: 55, y: 210, w: 80, h: 250 }, description: 'Соединяет служебный и грузовой коридоры.', personIds: [], evidenceIds: [], planType: 'corridor' },
      ],
      paths: [['generator', 'upper-corridor'], ['lab', 'upper-corridor'], ['dispatch', 'upper-corridor'], ['medblock', 'upper-corridor'], ['radio', 'upper-corridor'], ['kitchen', 'upper-corridor'], ['medblock', 'lower-corridor'], ['radio', 'lower-corridor'], ['kitchen', 'lower-corridor'], ['warehouse', 'lower-corridor'], ['dome', 'lower-corridor'], ['hangar', 'lower-corridor'], ['upper-corridor', 'connector'], ['lower-corridor', 'connector']],
    },
    review: {
      easy: { keyEvidence: ['case', 'schedule', 'keys', 'photo', 'bag'], falseLeads: ['Пилот готовил груз к утренней доставке, но погода не позволяла ему покинуть станцию.'], connections: [['evidence-schedule', 'testimony-mara-0'], ['evidence-photo', 'testimony-zoya-0'], ['evidence-bag', 'testimony-timofey-0']] },
      normal: { keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'], falseLeads: ['Инженер имел технический доступ, но найденная накладная и маршрут ведут к диспетчерской.'], connections: [['evidence-schedule', 'testimony-yuri-0'], ['evidence-photo', 'testimony-zoya-0'], ['evidence-bag', 'testimony-lara-0']] },
      hard: { keyEvidence: ['case', 'schedule', 'keys', 'photo', 'corridor', 'bag'], falseLeads: ['Начальник станции переносил отправку груза, но код ручного переключения принадлежит инженеру.'], connections: [['evidence-schedule', 'testimony-kirill-0'], ['evidence-photo', 'testimony-zoya-0'], ['evidence-case', 'evidence-corridor']] },
    },
  },
};
