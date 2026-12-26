export const levelIds = ['easy', 'normal', 'hard'];
export const categories = [
  'Кража',
  'Мошенничество',
  'Шантаж',
  'Страховое мошенничество',
  'Похищение животного',
  'Незаконный оборот наркотиков',
  'Налоговое мошенничество',
  'Отмывание денег',
  'Похищение человека',
  'Убийство',
  'Другое',
];
export const cloneDocument = (value) => JSON.parse(JSON.stringify(value));
export const makeId = () => crypto.randomUUID().replaceAll('-', '');
export const auditItems = [
  ['evidence', 'Улики подтверждают решение и объясняют ложные следы'],
  ['testimony', 'Показания, роли и вопросы согласованы'],
  ['time', 'Время событий и последовательность проверены'],
  ['map', 'Помещения, проходы и местонахождение совпадают с историей'],
  ['playthrough', 'Версия пройдена в предпросмотре без материалов других дел'],
];

export function newCaseDocument(number = 5) {
  const id = 'case-' + String(number).padStart(2, '0');
  const branches = ['display', 'schedule', 'photo'].map((key, index) => ({
    id: key,
    icon: ['⌑', '◷', '▧'][index],
    title: '',
    subtitle: '',
    resultTitle: '',
    result: '',
    detail: '',
  }));
  const variants = Object.fromEntries(
    levelIds.map((level) => [
      level,
      {
        culprit: '',
        reason: '',
        motive: '',
        solution: '',
        solutionDetails: '',
        hints: ['', '', ''],
        branchLeads: {},
        evidence: {},
        topics: {},
      },
    ]),
  );
  return {
    catalog: {
      id,
      number: String(number).padStart(3, '0'),
      title: '',
      location: '',
      category: 'Кража',
      summary: '',
      interviewNote: '',
      duration: '20–30 минут',
      objectName: '',
      objectLabel: '',
      objectSymbol: '✦',
      guests: '0',
      countLabel: 'участников',
      blackout: '0',
      pauseLabel: 'секунд',
      incidentTime: '20:00',
      interval: '20:00',
      sceneTitle: '',
      sceneLead: '',
      coverUrl: '',
    },
    levels: ['easy'],
    data: { people: [], evidence: [], branches, reasons: [], caseVariants: variants },
    features: {
      timeline: [],
      map: { title: '', customPlan: true, rooms: [], paths: [] },
      review: Object.fromEntries(
        levelIds.map((level) => [level, { keyEvidence: [], falseLeads: [], connections: [] }]),
      ),
    },
    translations: {},
  };
}

export function fromBuiltIn(item, features, translations = {}) {
  const { data, ...catalog } = item;
  return cloneDocument({
    catalog,
    levels: levelIds,
    data: {
      people: data.people,
      evidence: data.evidence,
      branches: data.branches,
      reasons: data.reasons,
      caseVariants: data.caseVariants,
    },
    features: features || {
      timeline: [],
      map: { title: catalog.location, rooms: [], paths: [] },
      review: {},
    },
    translations,
  });
}

export function playableCase(doc) {
  const data = doc.data;
  return {
    ...doc.catalog,
    availableDifficulties: doc.levels,
    peopleCount: data.people.length,
    evidenceCount: data.evidence.length,
    data: {
      ...data,
      witnesses: data.people.filter((p) => p.kind === 'witness'),
      suspects: data.people.filter((p) => p.kind === 'suspect'),
    },
  };
}

export function adjacentRooms(a, b) {
  if (!a?.plan || !b?.plan) return false;
  const p = a.plan,
    q = b.plan;
  const horizontal =
    (p.y + p.h === q.y || q.y + q.h === p.y) && Math.min(p.x + p.w, q.x + q.w) > Math.max(p.x, q.x);
  const vertical =
    (p.x + p.w === q.x || q.x + q.w === p.x) && Math.min(p.y + p.h, q.y + q.h) > Math.max(p.y, q.y);
  return horizontal || vertical;
}

export function nextRoomPlan(rooms) {
  for (let y = 70; y <= 540; y += 70)
    for (let x = 55; x <= 785; x += 70) {
      const plan = { x, y, w: 200, h: 140 };
      if (
        rooms.every(
          ({ plan: p }) =>
            !p || x >= p.x + p.w || x + plan.w <= p.x || y >= p.y + p.h || y + plan.h <= p.y,
        )
      )
        return plan;
    }
  return { x: 55, y: 70, w: 200, h: 140 };
}

export function removeTopic(doc, personId, index) {
  doc.data.people.find((p) => p.id === personId).topics.splice(index, 1);
  for (const variant of Object.values(doc.data.caseVariants)) {
    variant.topics?.[personId]?.splice(index, 1);
    for (const lead of Object.values(variant.branchLeads || {}))
      if (lead.personId === personId) {
        if (lead.topicIndex === index) lead.topicIndex = -1;
        else if (lead.topicIndex > index) lead.topicIndex -= 1;
      }
  }
  for (const event of doc.features.timeline)
    if (event.source === 'testimony' && event.personId === personId) {
      if (event.topicIndex === index) event.topicIndex = -1;
      else if (event.topicIndex > index) event.topicIndex -= 1;
    }
  const prefix = 'testimony-' + personId + '-';
  for (const review of Object.values(doc.features.review || {})) {
    review.connections = (review.connections || []).map((pair) =>
      pair.map((node) => {
        if (!node.startsWith(prefix)) return node;
        const oldIndex = Number(node.slice(prefix.length));
        return oldIndex === index ? '' : prefix + (oldIndex > index ? oldIndex - 1 : oldIndex);
      }),
    );
  }
}

// Checks references used by the game. Narrative consistency still requires a human playthrough.
export function validateCase(doc) {
  const errors = [];
  const requireText = (value, label) => {
    if (typeof value !== 'string' || !value.trim()) errors.push(label + ' — заполните поле.');
  };
  const catalog = doc?.catalog || {};
  const {
    people = [],
    evidence = [],
    branches = [],
    reasons = [],
    caseVariants = {},
  } = doc?.data || {};
  const levels = doc?.levels || [];
  if (!/^case-\d{2,}$/.test(catalog.id || '')) errors.push('Некорректный номер дела.');
  for (const key of [
    'title',
    'location',
    'category',
    'summary',
    'interviewNote',
    'sceneTitle',
    'sceneLead',
    'objectName',
    'incidentTime',
    'interval',
  ])
    requireText(catalog[key], 'Основное · ' + key);
  if (!levels.length || levels.some((level) => !levelIds.includes(level)))
    errors.push('Выберите хотя бы одну сложность.');
  const checkIds = (items, label) => {
    const ids = items.map((item) => item.id);
    if (ids.some((id) => !id) || new Set(ids).size !== ids.length)
      errors.push(label + ' — идентификаторы должны быть уникальны.');
    return new Set(ids);
  };
  const personIds = checkIds(people, 'Персонажи');
  const evidenceIds = checkIds(evidence, 'Улики');
  checkIds(reasons, 'Версии');
  const witnesses = people.filter((p) => p.kind === 'witness');
  const suspects = people.filter((p) => p.kind === 'suspect');
  const suspectIds = new Set(suspects.map((p) => p.id));
  if (!witnesses.length || !suspects.length) errors.push('Нужны свидетели и подозреваемые.');
  if (!evidence.length) errors.push('Добавьте хотя бы одну улику.');
  if (branches.length !== 3) errors.push('Нужны три начальные зацепки.');
  checkIds(branches, 'Зацепки');
  for (const p of people) {
    for (const key of ['name', 'role', 'outfit', 'location', 'build', 'hair'])
      requireText(p[key], 'Персонаж ' + (p.name || p.id) + ' · ' + key);
    if (!['witness', 'suspect'].includes(p.kind)) errors.push('Неизвестная роль персонажа.');
    if (!p.topics?.length) errors.push((p.name || p.id) + ' — добавьте вопрос.');
    for (const topic of p.topics || []) {
      requireText(topic.title, 'Вопрос');
      requireText(topic.answer, 'Ответ');
    }
  }
  for (const e of evidence) {
    requireText(e.title, 'Название улики');
    requireText(e.summary, 'Описание улики');
  }
  for (const b of branches)
    for (const key of ['title', 'subtitle', 'resultTitle', 'result', 'detail'])
      requireText(b[key], 'Зацепка · ' + key);
  for (const reason of reasons)
    if (!suspectIds.has(reason.suspect))
      errors.push('Версия ссылается на неизвестного подозреваемого.');
  for (const level of levels) {
    const v = caseVariants[level];
    if (!v) {
      errors.push(level + ' — нет версии.');
      continue;
    }
    if (!suspectIds.has(v.culprit)) errors.push(level + ' — выберите преступника.');
    if (!reasons.some((r) => r.id === v.reason && r.suspect === v.culprit))
      errors.push(level + ' — правильное обоснование должно принадлежать преступнику.');
    for (const key of ['motive', 'solution', 'solutionDetails'])
      requireText(v[key], level + ' · ' + key);
    if (v.hints?.length !== 3 || v.hints.some((hint) => typeof hint !== 'string' || !hint.trim()))
      errors.push(level + ' — заполните три подсказки.');
    for (const e of evidence.filter((item) => !item.levels || item.levels.includes(level))) {
      requireText(v.evidence?.[e.id]?.details, level + ' · ' + e.title);
      requireText(v.evidence?.[e.id]?.conclusion, level + ' · наблюдение ' + e.title);
    }
    for (const b of branches) {
      const lead = v.branchLeads?.[b.id];
      const p = people.find((person) => person.id === lead?.personId);
      if (!p || !p.topics?.[lead?.topicIndex])
        errors.push(level + ' · ' + b.title + ' — выберите существующий вопрос.');
    }
    for (const id of doc.features?.review?.[level]?.keyEvidence || [])
      if (!evidenceIds.has(id)) errors.push(level + ' — неизвестная улика в разборе.');
    const nodes = new Set([...evidenceIds].map((id) => 'evidence-' + id));
    for (const p of people)
      (p.topics || []).forEach((_, index) => nodes.add('testimony-' + p.id + '-' + index));
    for (const pair of doc.features?.review?.[level]?.connections || [])
      if (pair.length !== 2 || pair.some((id) => !nodes.has(id)))
        errors.push(level + ' — неверная связь в разборе.');
  }
  const rooms = doc.features?.map?.rooms || [];
  if (!rooms.length) errors.push('Добавьте хотя бы одно помещение на карту.');
  requireText(doc.features?.map?.title, 'Название карты');
  const roomIds = checkIds(rooms, 'Помещения');
  for (const room of rooms) {
    requireText(room.name, 'Название помещения');
    if (
      !room.plan ||
      ['x', 'y', 'w', 'h'].some((key) => !Number.isFinite(room.plan[key])) ||
      room.plan.w <= 0 ||
      room.plan.h <= 0 ||
      room.plan.x < 0 ||
      room.plan.y < 0 ||
      room.plan.x + room.plan.w > 1000 ||
      room.plan.y + room.plan.h > 700
    )
      errors.push((room.name || 'Комната') + ' — неверные размеры на карте.');
    if (
      (room.personIds || []).some((id) => !personIds.has(id)) ||
      [...(room.evidenceIds || []), ...Object.values(room.evidenceByDifficulty || {}).flat()].some(
        (id) => !evidenceIds.has(id),
      )
    )
      errors.push((room.name || 'Комната') + ' — неизвестный персонаж или улика.');
  }
  for (const pair of doc.features?.map?.paths || []) {
    if (pair.length !== 2 || pair.some((id) => !roomIds.has(id)))
      errors.push('Карта — неизвестное помещение в проходе.');
    else if (
      doc.features.map.customPlan &&
      !adjacentRooms(...pair.map((id) => rooms.find((r) => r.id === id)))
    )
      errors.push('Проход должен соединять соседние помещения.');
  }
  if (!doc.features?.timeline?.length) errors.push('Добавьте события в хронологию.');
  for (const event of doc.features?.timeline || []) {
    if (
      event.source === 'evidence'
        ? !evidenceIds.has(event.evidenceId)
        : !people.find((p) => p.id === event.personId)?.topics?.[event.topicIndex]
    )
      errors.push('Хронология — неизвестный источник события.');
  }
  return [...new Set(errors)];
}
