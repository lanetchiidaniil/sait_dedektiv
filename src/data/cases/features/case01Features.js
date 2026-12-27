// Map, timeline, and review data for case-01.
export const case01Features = {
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
      {
        id: 'office',
        name: 'Кабинет хранителя',
        x: 20,
        y: 20,
        plan: { x: 55, y: 70, w: 285, h: 215 },
        description: 'Рабочий кабинет рядом с залом.',
        personIds: ['vera'],
        evidenceIds: ['keys'],
      },
      {
        id: 'hall',
        name: 'Главный зал',
        x: 65,
        y: 20,
        plan: { x: 340, y: 70, w: 605, h: 215 },
        description: 'Здесь проходил показ и стояла витрина.',
        personIds: ['liza', 'elena', 'timur', 'anton', 'pavel', 'mark'],
        evidenceIds: ['case', 'photo', 'schedule'],
      },
      {
        id: 'corridor',
        name: 'Служебный коридор',
        x: 50,
        y: 48,
        plan: { x: 55, y: 285, w: 890, h: 100 },
        description: 'Проход связывает зал и служебные помещения.',
        personIds: ['sofia'],
        evidenceIds: ['corridor'],
        planType: 'corridor',
      },
      {
        id: 'storage',
        name: 'Подсобка',
        x: 25,
        y: 78,
        plan: { x: 55, y: 385, w: 405, h: 235 },
        description: 'Помещение для чехлов и оборудования.',
        personIds: [],
        evidenceIds: ['bag'],
      },
      {
        id: 'foyer',
        name: 'Фойе',
        x: 75,
        y: 78,
        plan: { x: 460, y: 385, w: 485, h: 235 },
        description: 'Входная зона и билетный стол.',
        personIds: ['daria'],
        evidenceIds: [],
      },
    ],
    paths: [
      ['office', 'corridor'],
      ['hall', 'corridor'],
      ['storage', 'corridor'],
      ['foyer', 'corridor'],
    ],
  },
  review: {
    easy: {
      keyEvidence: ['schedule', 'keys', 'photo', 'bag'],
      falseLeads: [
        'Коллекционер интересовался компасом, но его сумку проверили — предмета там не было.',
      ],
      connections: [
        ['evidence-keys', 'testimony-vera-0'],
        ['evidence-photo', 'testimony-timur-0'],
        ['evidence-bag', 'evidence-schedule'],
      ],
    },
    normal: {
      keyEvidence: ['schedule', 'keys', 'photo', 'corridor'],
      falseLeads: [
        'Марк предлагал купить компас, но находка и служебный маршрут не ведут к его месту.',
      ],
      connections: [
        ['evidence-schedule', 'testimony-elena-0'],
        ['evidence-photo', 'testimony-pavel-0'],
        ['evidence-corridor', 'testimony-sofia-0'],
      ],
    },
    hard: {
      keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'],
      falseLeads: [
        'Вера имела основной ключ, но запись системы и следы оборудования ведут в другую сторону.',
      ],
      connections: [
        ['evidence-schedule', 'testimony-elena-1'],
        ['evidence-keys', 'testimony-anton-1'],
        ['evidence-photo', 'testimony-timur-0'],
      ],
    },
  },
};
