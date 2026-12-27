// Map, timeline, and review data for case-02.
export const case02Features = {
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
      {
        id: 'archive',
        name: 'Радиоархив',
        x: 18,
        y: 20,
        plan: { x: 55, y: 70, w: 275, h: 215 },
        description: 'Здесь хранилась мастер-катушка.',
        personIds: ['dmitri', 'irina'],
        evidenceIds: ['case', 'keys'],
      },
      {
        id: 'control',
        name: 'Аппаратная',
        x: 50,
        y: 20,
        plan: { x: 330, y: 70, w: 320, h: 215 },
        description: 'Комната микшера, оборудования и запасных ключей.',
        personIds: ['mikhail'],
        evidenceIds: ['schedule', 'keys'],
      },
      {
        id: 'studio',
        name: 'Студия эфира',
        x: 82,
        y: 20,
        plan: { x: 650, y: 70, w: 295, h: 215 },
        description: 'Микрофон ведущей и эфирный пульт.',
        personIds: ['nadya'],
        evidenceIds: ['schedule'],
      },
      {
        id: 'corridor',
        name: 'Служебный коридор',
        x: 50,
        y: 48,
        plan: { x: 55, y: 285, w: 890, h: 100 },
        description: 'Проход к архиву, аппаратной и подсобным комнатам.',
        personIds: ['alisa', 'rosa'],
        evidenceIds: ['photo', 'corridor'],
        planType: 'corridor',
      },
      {
        id: 'foyer',
        name: 'Фойе',
        x: 50,
        y: 78,
        plan: { x: 55, y: 385, w: 890, h: 235 },
        description: 'Вход и стойка регистрации гостей.',
        personIds: ['boris', 'viktor'],
        evidenceIds: ['bag'],
      },
    ],
    paths: [
      ['archive', 'corridor'],
      ['control', 'corridor'],
      ['studio', 'corridor'],
      ['foyer', 'corridor'],
    ],
  },
  review: {
    easy: {
      keyEvidence: ['schedule', 'keys', 'photo', 'bag'],
      falseLeads: [
        'Виктор предлагал купить запись, но в зале оставался среди гостей; катушка найдена в другом месте.',
      ],
      connections: [
        ['evidence-schedule', 'testimony-nadya-0'],
        ['evidence-photo', 'testimony-alisa-0'],
        ['evidence-bag', 'testimony-boris-1'],
      ],
    },
    normal: {
      keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'],
      falseLeads: [
        'Архивариус имела ключи, но перезапуск камер и место тайника связывают охранный пост.',
      ],
      connections: [
        ['evidence-schedule', 'testimony-oleg-0'],
        ['evidence-photo', 'testimony-alisa-0'],
        ['evidence-bag', 'evidence-corridor'],
      ],
    },
    hard: {
      keyEvidence: ['schedule', 'keys', 'photo', 'corridor', 'bag'],
      falseLeads: [
        'Предложение коллекционера выглядит мотивом, но записи пульта указывают на внутренний доступ.',
      ],
      connections: [
        ['evidence-schedule', 'testimony-mikhail-0'],
        ['evidence-keys', 'testimony-dmitri-0'],
        ['evidence-photo', 'testimony-alisa-0'],
      ],
    },
  },
};
