import { levelIds } from '../../lib/caseDocuments.js';
import { supplements } from './caseSupplements.js';

// A row can continue on the next line when it starts with ~ or |.
// The separators distinguish translations and columns.
const normalizeRows = (text) => text.replace(/\r?\n[ \t]*([~|])/g, '$1');
const lines = (text) => normalizeRows(text).trim().split('\n');
const rows = (text) =>
  lines(text).map((line) =>
    line
      .trim()
      .split('|')
      .map((cell) => cell.trim()),
  );
const profiles = [
  [
    32,
    '168 см~168 cm',
    '61 кг~61 kg',
    'Среднее телосложение~Average build',
    'Каштановые волосы до плеч~Shoulder-length chestnut hair',
  ],
  [
    45,
    '181 см~181 cm',
    '79 кг~79 kg',
    'Крепкое телосложение~Stocky build',
    'Короткие тёмные волосы~Short dark hair',
  ],
  [
    28,
    '173 см~173 cm',
    '66 кг~66 kg',
    'Худощавое телосложение~Slim build',
    'Русые волосы собраны в хвост~Light brown hair in a ponytail',
  ],
  [
    51,
    '176 см~176 cm',
    '82 кг~82 kg',
    'Широкие плечи~Broad shoulders',
    'Седые волосы, очки~Grey hair, glasses',
  ],
  [
    39,
    '170 см~170 cm',
    '65 кг~65 kg',
    'Стройное телосложение~Slender build',
    'Короткие каштановые волосы~Short chestnut hair',
  ],
  [
    36,
    '184 см~184 cm',
    '84 кг~84 kg',
    'Спортивное телосложение~Athletic build',
    'Тёмные волосы, короткая борода~Dark hair, short beard',
  ],
  [
    48,
    '164 см~164 cm',
    '70 кг~70 kg',
    'Плотное телосложение~Solid build',
    'Светлые волосы в пучке~Blond hair in a bun',
  ],
  [
    30,
    '178 см~178 cm',
    '72 кг~72 kg',
    'Среднее телосложение~Average build',
    'Волнистые тёмно-русые волосы~Wavy dark blond hair',
  ],
];
const reviewLinks = {
  5: [
    [1, 1],
    [2, 2],
    [3, 0],
    [5, 3],
  ],
  6: [
    [1, 1],
    [2, 2],
    [4, 3],
    [5, 3],
  ],
  7: [
    [1, 0],
    [1, 1],
    [2, 2],
    [4, 3],
  ],
  8: [
    [1, 0],
    [2, 2],
    [3, 1],
    [5, 3],
  ],
  9: [
    [4, 0],
    [1, 1],
    [2, 2],
    [5, 3],
  ],
  10: [
    [4, 0],
    [1, 1],
    [2, 2],
    [5, 3],
  ],
  11: [
    [1, 0],
    [2, 1],
    [4, 2],
    [0, 3],
  ],
  12: [
    [2, 0],
    [4, 1],
    [3, 2],
    [0, 3],
  ],
};

export function makeStory(spec) {
  const translations = {};
  const L = (value = '') => {
    const [ru, en] = String(value).split('~');
    if (ru && en) translations[ru] = en;
    return ru;
  };
  const pair = (ru, en) => L(ru + '~' + en);
  const roomNames = spec.rooms.split('|').map(L);
  const people = [...rows(spec.witnesses), ...rows(spec.suspects)].map(
    ([name, role, outfit, room, routine, alternative], index) => {
      const profile = profiles[(index + spec.number) % profiles.length];
      const kind = index < 4 ? 'witness' : 'suspect';
      const id = kind === 'witness' ? 'w' + index : 's' + (index - 4);
      const fullName = L(name);
      return {
        id,
        kind,
        name: fullName,
        role: L(role),
        outfit: L(outfit),
        location: roomNames[Number(room)],
        age: profile[0],
        height: L(profile[1]),
        weight: L(profile[2]),
        build: L(profile[3]),
        hair: L(profile[4]),
        accent: ['teal', 'navy', 'ochre', 'slate', 'wine', 'green', 'rust', 'blue'][index],
        initial: fullName
          .split(' ')
          .map((word) => word[0])
          .join(''),
        topics: [
          {
            title:
              kind === 'witness'
                ? pair('Что вы заметили?', 'What did you notice?')
                : pair('Где вы были?', 'Where were you?'),
            answer: '',
            tag: L(role),
          },
          {
            title: pair('Расскажите о своей работе', 'Tell me about your work'),
            answer: L(routine),
            tag: L(role),
          },
        ],
        alternative: alternative ? L(alternative) : '',
      };
    },
  );
  const evidence = rows(spec.clues).map(([title, time, room, summary], index) => ({
    id: 'clue' + index,
    title: L(title),
    time,
    room: Number(room),
    summary: L(summary),
    type: pair('Материал дела', 'Case material'),
    icon: ['⌑', '◷', '⌘', '▧', '⇢', '▰'][index],
  }));
  const supplement = supplements[spec.number];
  rows(supplement.clues).forEach(([title, time, room, summary], index) =>
    evidence.push({
      id: 'clue' + (index + 6),
      title: L(title),
      time,
      room: Number(room),
      summary: L(summary),
      type: pair('Материал дела', 'Case material'),
      icon: ['▤', '⌘'][index],
      levels: index === 0 ? ['normal', 'hard'] : ['hard'],
    }),
  );
  const initialTestimony = lines(spec.versions[0].testimony);
  const initialAlibis = lines(spec.versions[0].alibis);
  people.forEach((person, i) => {
    person.topics[0].answer = L((i < 4 ? initialTestimony[i] : initialAlibis[i - 4]).trim());
  });
  const reasons = people
    .filter((p) => p.kind === 'suspect')
    .map((p, i) => ({ id: 'alternative-' + i, suspect: p.id, text: p.alternative }));
  const caseVariants = {};
  const review = {};
  for (const [index, level] of levelIds.entries()) {
    const v = spec.versions[index];
    const testimony = lines(v.testimony).map((line) => L(line.trim()));
    const alibis = lines(v.alibis).map((line) => L(line.trim()));
    const clues = [...rows(v.clues), ...rows(supplement.versions[index])].map(
      ([detail, conclusion]) => ({ details: L(detail), conclusion: L(conclusion) }),
    );
    const visible = evidence
      .map((e, i) => (!e.levels || e.levels.includes(level) ? i : -1))
      .filter((i) => i >= 0);
    const topics = {};
    people.forEach((person, i) => {
      topics[person.id] = [{ answer: i < 4 ? testimony[i] : alibis[i - 4] }];
    });
    const culprit = 's' + v.culprit;
    const reason = 'correct-' + level;
    reasons.push({ id: reason, suspect: culprit, text: L(v.charge) });
    const branchLeads = Object.fromEntries(
      ['display', 'schedule', 'photo'].map((id, i) => [
        id,
        { personId: 'w' + i, topicIndex: 0, title: people[i].role },
      ]),
    );
    const hints = [2, 3, 5].map((i) =>
      pair(
        'Сопоставь «' + evidence[i].title + '» с показаниями и другими материалами.',
        'Compare “' +
          (translations[evidence[i].title] || evidence[i].title) +
          '” with testimony and other materials.',
      ),
    );
    const explanation = visible.map((i) => clues[i].conclusion).join(' ');
    translations[explanation] = visible
      .map((i) => translations[clues[i].conclusion] || clues[i].conclusion)
      .join(' ');
    caseVariants[level] = {
      culprit,
      reason,
      motive: L(v.motive),
      solution: L(v.solution),
      solutionDetails: explanation,
      hints,
      branchLeads,
      topics,
      evidence: Object.fromEntries(evidence.map((e, i) => [e.id, clues[i]])),
    };
    review[level] = {
      keyEvidence: visible.map((i) => evidence[i].id),
      falseLeads: [L(v.falseLead)],
      connections: (v.links || spec.links || reviewLinks[spec.number]).map(([clue, witness]) => [
        'evidence-clue' + clue,
        'testimony-w' + witness + '-0',
      ]),
    };
  }
  const branches = ['display', 'schedule', 'photo'].map((id, i) => ({
    id,
    icon: ['⌑', '◷', '▧'][i],
    title: evidence[i].title,
    subtitle: evidence[i].summary,
    resultTitle: evidence[i].title,
    result: evidence[i].summary,
    detail: pair(
      'Сопоставь этот материал с показаниями свидетелей.',
      'Compare this material with witness testimony.',
    ),
  }));
  const plans = [
    { x: 55, y: 70, w: 295, h: 185 },
    { x: 350, y: 70, w: 300, h: 185 },
    { x: 650, y: 70, w: 295, h: 185 },
    { x: 55, y: 255, w: 890, h: 95 },
    { x: 55, y: 350, w: 890, h: 270 },
  ];
  const rooms = roomNames.map((name, i) => ({
    id: 'room' + i,
    name,
    plan: plans[i],
    x: 0,
    y: 0,
    ...(i === 3 ? { planType: 'corridor' } : {}),
    description: pair(
      'Помещение: ' + name + '.',
      'Location: ' + (translations[name] || name) + '.',
    ),
    personIds: people.filter((p) => p.location === name).map((p) => p.id),
    evidenceIds: evidence.filter((e) => e.room === i).map((e) => e.id),
  }));
  const catalog = {
    id: 'case-' + String(spec.number).padStart(2, '0'),
    number: String(spec.number).padStart(3, '0'),
    title: L(spec.title),
    location: L(spec.location),
    category: L(spec.category),
    summary: L(spec.summary),
    interviewNote: L(spec.note),
    duration: pair('25–40 минут', '25–40 minutes'),
    peopleCount: people.length,
    evidenceCount: evidence.length,
    objectName: L(spec.object),
    objectLabel: L(spec.object),
    objectSymbol: spec.symbol,
    guests: spec.guests || '8',
    countLabel: pair('участников события', 'people involved'),
    blackout: '0',
    metric: spec.metric || '6',
    metricLabel: L(spec.metricLabel),
    incidentTime: spec.incidentTime,
    interval: spec.interval,
    sceneTitle: L(spec.sceneTitle),
    sceneLead: L(spec.sceneLead),
  };
  const features = {
    timeline: evidence.map((e, i) => ({
      id: 'event' + i,
      time: e.time,
      source: 'evidence',
      evidenceId: e.id,
    })),
    map: {
      title: catalog.location,
      customPlan: true,
      rooms,
      paths: [0, 1, 2, 4].map((i) => ['room' + i, 'room3']),
    },
    review,
  };
  return {
    catalog,
    data: {
      people,
      witnesses: people.slice(0, 4),
      suspects: people.slice(4),
      evidence,
      branches,
      reasons,
      caseVariants,
    },
    features,
    translations,
  };
}
