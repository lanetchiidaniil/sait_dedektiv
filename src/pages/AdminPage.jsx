import Icon from '../components/Icon.jsx';
import { useEffect, useState } from 'react';
import {
  auditItems,
  categories,
  cloneDocument,
  fromBuiltIn,
  levelIds,
  makeId,
  newCaseDocument,
  nextRoomPlan,
  removeTopic,
  validateCase,
} from '../lib/caseDocuments.js';
import {
  cmsOnline,
  getAdminSession,
  loadDrafts,
  publishDocument,
  saveDraft,
  sendAdminLink,
  signOutAdmin,
  unpublishDocument,
  uploadCaseImage,
  watchAdminSession,
} from '../services/caseService.js';
import { extraCases } from '../data/cases/extraCases.js';
import AdminFloorPlan from '../components/AdminFloorPlan.jsx';

const levelNames = { easy: 'Лёгкий', normal: 'Средний', hard: 'Сложный' };
const tabs = [
  'Основное',
  'Сложности',
  'Персонажи',
  'Улики',
  'Зацепки',
  'Карта',
  'Хронология',
  'Решение',
  'Проверка',
];
const catalogFields = [
  ['title', 'Название дела'],
  ['location', 'Место'],
  ['summary', 'Описание для каталога'],
  ['interviewNote', 'Заметка у списка свидетелей'],
  ['duration', 'Продолжительность'],
  ['objectName', 'Объект дела'],
  ['objectLabel', 'Подпись объекта'],
  ['sceneTitle', 'Заголовок места происшествия'],
  ['sceneLead', 'Вводная на месте'],
  ['incidentTime', 'Время обнаружения'],
  ['interval', 'Интервал события'],
  ['guests', 'Число участников'],
  ['countLabel', 'Подпись числа'],
  ['blackout', 'Длительность события в секундах'],
  ['pauseLabel', 'Подпись длительности'],
];

export default function AdminPage({
  header,
  builtIns,
  features,
  published,
  onRefresh,
  onPreview,
  onClose,
}) {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [drafts, setDrafts] = useState([]);
  const [doc, setDoc] = useState(null);
  const [tab, setTab] = useState('Основное');
  const [level, setLevel] = useState('easy');
  const [personId, setPersonId] = useState('');
  const [evidenceId, setEvidenceId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [checks, setChecks] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [search, setSearch] = useState('');

  const refresh = async () => {
    const next = await getAdminSession();
    setSession(next);
    if (next.authorized) setDrafts(await loadDrafts());
  };
  useEffect(() => {
    let active = true;
    const update = async () => {
      try {
        const next = await getAdminSession();
        const saved = next.authorized ? await loadDrafts() : [];
        if (!active) return;
        setSession(next);
        setDrafts(saved);
        if (!next.authorized) {
          setDoc(null);
          setDirty(false);
        }
      } catch (error) {
        if (!active) return;
        setSession({ authorized: false, email: '' });
        setDoc(null);
        setMessage(error.message);
      }
    };
    void update();
    const unsubscribe = watchAdminSession(() => {
      void update();
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  const close = () => {
    if (!dirty || window.confirm('Выйти без сохранения изменений?')) onClose();
  };
  const run = async (action) => {
    setBusy(true);
    setMessage('');
    try {
      await action();
    } catch (error) {
      setMessage(error.message || 'Не удалось выполнить действие.');
    } finally {
      setBusy(false);
    }
  };
  const edit = (action) => {
    setDoc((current) => {
      const next = cloneDocument(current);
      action(next);
      next.audit = {};
      return next;
    });
    setDirty(true);
    setChecks(null);
  };
  const open = (document) => {
    setDoc(cloneDocument(document));
    setLevel(document.levels[0] || 'easy');
    setTab('Основное');
    setPersonId(document.data.people[0]?.id || '');
    setEvidenceId(document.data.evidence[0]?.id || '');
    setRoomId(document.features?.map?.rooms?.[0]?.id || '');
    setChecks(null);
    setDirty(false);
    setMessage('');
  };
  const liveList = new Map(
    builtIns.map((item) => [
      item.id,
      fromBuiltIn(
        item,
        features[item.id],
        extraCases.find((entry) => entry.catalog.id === item.id)?.translations,
      ),
    ]),
  );
  for (const item of published) liveList.set(item.catalog.id, item);
  const list = new Map(liveList);
  for (const item of drafts) list.set(item.catalog.id, item);
  const add = () => {
    const number =
      Math.max(0, ...[...list.values()].map((item) => Number(item.catalog.number) || 0)) + 1;
    open(newCaseDocument(number));
    setDirty(true);
  };
  const save = async () => {
    await saveDraft(doc);
    setDrafts((old) => [...old.filter((d) => d.catalog.id !== doc.catalog.id), cloneDocument(doc)]);
    setDirty(false);
    setMessage('Черновик сохранён.');
  };
  const validate = () => {
    const errors = validateCase(doc);
    setChecks(errors);
    setTab('Проверка');
    return errors.length === 0;
  };
  const publish = async () => {
    if (!validate()) return;
    if (doc.levels.some((id) => auditItems.some(([key]) => !doc.audit?.[id]?.[key]))) {
      setChecks(['Завершите ручную проверку каждой доступной сложности перед публикацией.']);
      return;
    }
    await publishDocument(doc);
    await saveDraft(doc);
    await onRefresh();
    setDrafts((old) => [...old.filter((d) => d.catalog.id !== doc.catalog.id), cloneDocument(doc)]);
    setDirty(false);
    setMessage(cmsOnline ? 'Дело опубликовано.' : 'Дело опубликовано в этом браузере.');
  };
  const field = (label, value, change, multiline = false, translate = true) => (
    <div
      className="admin-field"
      key={label}
    >
      <label>
        {label}
        {multiline ? (
          <textarea
            value={value ?? ''}
            onChange={(event) => change(event.target.value)}
            rows="3"
          />
        ) : (
          <input
            value={value ?? ''}
            onChange={(event) => change(event.target.value)}
          />
        )}
      </label>
      {translate && value && (
        <details>
          <summary>Перевод на английский</summary>
          <input
            aria-label={'English: ' + label}
            value={doc.translations?.[value] || ''}
            onChange={(event) =>
              edit((d) => {
                d.translations ||= {};
                d.translations[value] = event.target.value;
              })
            }
          />
        </details>
      )}
    </div>
  );
  const select = (label, value, options, change) => (
    <label className="admin-field">
      {label}
      <select
        value={value ?? ''}
        onChange={(event) => change(event.target.value)}
      >
        <option value="">Выберите</option>
        {options.map(([id, name]) => (
          <option
            key={id}
            value={id}
          >
            {name}
          </option>
        ))}
      </select>
    </label>
  );
  const upload = (label, change) => (
    <label className="admin-field">
      {label}
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        disabled={busy}
        onChange={(event) => {
          const file = event.target.files[0];
          if (file)
            void run(async () => {
              const url = await uploadCaseImage(file);
              edit((d) => change(d, url));
              setMessage('Изображение добавлено в черновик.');
            });
        }}
      />
    </label>
  );
  const person = doc?.data.people.find((p) => p.id === personId);
  const clue = doc?.data.evidence.find((e) => e.id === evidenceId);
  const room = doc?.features?.map?.rooms.find((r) => r.id === roomId);
  const variant = doc?.data.caseVariants[level];
  const personOptions = doc?.data.people.map((p) => [p.id, p.name || 'Без имени']) || [];
  const clueOptions = doc?.data.evidence.map((e) => [e.id, e.title || 'Без названия']) || [];
  const nodeOptions = doc
    ? [
        ...doc.data.evidence.map((e) => ['evidence-' + e.id, 'Улика · ' + (e.title || e.id)]),
        ...doc.data.people.flatMap((p) =>
          p.topics.map((q, i) => [
            'testimony-' + p.id + '-' + i,
            (p.name || p.id) + ' · ' + (q.title || i + 1),
          ]),
        ),
      ]
    : [];
  const toggleLevel = (id) =>
    edit((d) => {
      d.levels = d.levels.includes(id) ? d.levels.filter((x) => x !== id) : [...d.levels, id];
    });
  const toggleItem = (values, id) =>
    values.includes(id) ? values.filter((x) => x !== id) : [...values, id];

  return (
    <div className="page page-paper">
      <header className="site-header site-header-light">
        <button
          className="brand"
          onClick={close}
        >
          <span className="brand-mark">Д</span>
          <span>
            ДЕДЕКТИВ<span className="brand-dot">.</span>
            <small>БЮРО НЕРАСКРЫТЫХ ДЕЛ</small>
          </span>
        </button>
      </header>
      <main className="admin-page">
        <div className="admin-heading">
          <div>
            <span className="section-kicker">УПРАВЛЕНИЕ САЙТОМ</span>
            <h1>Редактор дел</h1>
          </div>
          <button
            className="button button-quiet"
            onClick={close}
          >
            На главную
          </button>
        </div>
        {!cmsOnline && (
          <p className="admin-notice">
            Вход и редактирование отключены до подключения Supabase. Настройка описана в
            ADMIN_SETUP.md.
          </p>
        )}
        {message && (
          <p
            className="admin-notice"
            role="status"
          >
            {message}
          </p>
        )}
        {!session ? (
          <p>Проверяем вход…</p>
        ) : !session.authorized ? (
          <section className="admin-panel">
            <h2>Вход администратора</h2>
            <p>
              {session.email
                ? 'У этого аккаунта нет доступа к редактору.'
                : 'Получите ссылку для входа на почту администратора.'}
            </p>
            {cmsOnline && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void run(async () => {
                    await sendAdminLink(email);
                    setMessage(
                      'Если адрес зарегистрирован, ссылка для входа придёт на почту. Откройте её в этом браузере.',
                    );
                  });
                }}
              >
                <label className="admin-field">
                  Электронная почта администратора
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <button
                  className="button button-dark"
                  disabled={busy}
                >
                  Отправить ссылку
                </button>
                <p>После перехода по ссылке права на редактирование проверяются в базе.</p>
              </form>
            )}
            {session.email && (
              <button
                className="button button-quiet"
                onClick={() =>
                  void run(async () => {
                    await signOutAdmin();
                    await refresh();
                  })
                }
              >
                Выйти
              </button>
            )}
          </section>
        ) : !doc ? (
          <section className="admin-panel">
            <div className="admin-row">
              <h2>Все дела</h2>
              <button
                className="button button-dark"
                onClick={add}
              >
                Добавить дело
              </button>
            </div>
            <p>
              Выберите существующее дело, чтобы изменить его. Черновик не меняет опубликованную
              версию до публикации.
            </p>
            <label className="admin-field">
              Поиск по названию или номеру
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            {[...list.values()]
              .sort((a, b) => Number(a.catalog.number) - Number(b.catalog.number))
              .filter((item) =>
                (item.catalog.number + ' ' + item.catalog.title)
                  .toLowerCase()
                  .includes(search.trim().toLowerCase()),
              )
              .map((item) => {
                const hasDraft = drafts.some((draft) => draft.catalog.id === item.catalog.id);
                const live = liveList.get(item.catalog.id);
                return (
                  <div
                    className="admin-list-row"
                    key={item.catalog.id}
                  >
                    <div>
                      <strong>
                        № {item.catalog.number} · {item.catalog.title || 'Без названия'}
                      </strong>
                      <small>{hasDraft ? 'Есть черновик' : 'Опубликовано'}</small>
                    </div>
                    <div className="admin-list-actions">
                      <button
                        className="button button-quiet"
                        onClick={() => open(item)}
                      >
                        {hasDraft ? 'Редактировать черновик' : 'Редактировать'}
                      </button>
                      {hasDraft && live && (
                        <button
                          className="button button-quiet"
                          onClick={() => open(live)}
                        >
                          Открыть опубликованную версию
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            {cmsOnline && (
              <button
                className="button button-quiet"
                onClick={() =>
                  void run(async () => {
                    await signOutAdmin();
                    await refresh();
                  })
                }
              >
                Выйти · {session.email}
              </button>
            )}
          </section>
        ) : (
          <>
            <div className="admin-row">
              <button
                className="button button-quiet"
                onClick={() => {
                  if (!dirty || window.confirm('Закрыть редактор без сохранения?')) {
                    setDoc(null);
                    setDirty(false);
                    setMessage('');
                  }
                }}
              >
                <Icon name="arrow-left" /> Все дела
              </button>
              <strong>
                № {doc.catalog.number} · {doc.catalog.title || 'Новое дело'}
              </strong>
            </div>
            <nav className="admin-tabs">
              {tabs.map((name) => (
                <button
                  key={name}
                  className={tab === name ? 'active' : ''}
                  onClick={() => setTab(name)}
                >
                  {name}
                </button>
              ))}
            </nav>
            <section className="admin-panel">
              <h2>{tab}</h2>
              {tab === 'Основное' && (
                <div className="admin-fields">
                  {catalogFields.map(([key, label]) =>
                    field(
                      label,
                      doc.catalog[key],
                      (value) =>
                        edit((d) => {
                          d.catalog[key] = value;
                        }),
                      ['summary', 'interviewNote', 'sceneLead'].includes(key),
                    ),
                  )}
                  <label className="admin-field">
                    Категория преступления
                    <input
                      list="admin-categories"
                      value={doc.catalog.category}
                      onChange={(event) =>
                        edit((d) => {
                          d.catalog.category = event.target.value;
                        })
                      }
                    />
                    <datalist id="admin-categories">
                      {categories.map((category) => (
                        <option
                          key={category}
                          value={category}
                        />
                      ))}
                    </datalist>
                  </label>
                  {field(
                    'Символ дела',
                    doc.catalog.objectSymbol,
                    (value) =>
                      edit((d) => {
                        d.catalog.objectSymbol = value;
                      }),
                    false,
                    false,
                  )}
                  {upload('Обложка дела', (d, url) => {
                    d.catalog.coverUrl = url;
                  })}
                  {doc.catalog.coverUrl && (
                    <img
                      className="admin-thumb"
                      src={doc.catalog.coverUrl}
                      alt="Обложка"
                    />
                  )}
                </div>
              )}
              {tab === 'Сложности' && (
                <>
                  <p>
                    Выберите доступные версии дела. У каждой версии свои улики, подсказки и решение.
                  </p>
                  {levelIds.map((id) => (
                    <label
                      className="admin-check"
                      key={id}
                    >
                      <input
                        type="checkbox"
                        checked={doc.levels.includes(id)}
                        onChange={() => toggleLevel(id)}
                      />{' '}
                      {levelNames[id]}
                    </label>
                  ))}
                  <button
                    className="button button-quiet"
                    onClick={() => {
                      const target = window.prompt(
                        'Скопировать текущую версию в easy, normal или hard?',
                        'normal',
                      );
                      if (levelIds.includes(target) && target !== level)
                        edit((d) => {
                          d.data.caseVariants[target] = cloneDocument(d.data.caseVariants[level]);
                        });
                    }}
                  >
                    Копировать версию
                  </button>
                </>
              )}
              {['Персонажи', 'Улики', 'Зацепки', 'Карта', 'Хронология', 'Решение'].includes(
                tab,
              ) && (
                <div className="admin-level">
                  <span>Редактируемая сложность</span>
                  {levelIds.map((id) => (
                    <button
                      key={id}
                      className={level === id ? 'active' : ''}
                      onClick={() => setLevel(id)}
                    >
                      {levelNames[id]}
                    </button>
                  ))}
                </div>
              )}
              {tab === 'Персонажи' && (
                <>
                  {select('Персонаж', personId, personOptions, setPersonId)}
                  <button
                    className="button button-quiet"
                    onClick={() => {
                      const id = makeId();
                      edit((d) =>
                        d.data.people.push({
                          id,
                          kind: 'witness',
                          name: '',
                          role: '',
                          age: 30,
                          height: '170 см',
                          weight: '70 кг',
                          build: '',
                          hair: '',
                          outfit: '',
                          location: '',
                          accent: 'teal',
                          initial: 'Д',
                          topics: [],
                        }),
                      );
                      setPersonId(id);
                    }}
                  >
                    Добавить персонажа
                  </button>
                  {person && (
                    <>
                      <div className="admin-fields">
                        {[
                          ['name', 'Имя'],
                          ['role', 'Профессия'],
                          ['height', 'Рост'],
                          ['weight', 'Вес'],
                          ['build', 'Телосложение'],
                          ['hair', 'Внешность'],
                          ['outfit', 'Одежда'],
                          ['location', 'Где находился'],
                        ].map(([key, label]) =>
                          field(
                            label,
                            person[key],
                            (value) =>
                              edit((d) => {
                                d.data.people.find((p) => p.id === personId)[key] = value;
                              }),
                            ['outfit', 'location'].includes(key),
                          ),
                        )}
                        {field(
                          'Возраст',
                          person.age,
                          (value) =>
                            edit((d) => {
                              d.data.people.find((p) => p.id === personId).age = Number(value);
                            }),
                          false,
                          false,
                        )}
                        {select(
                          'Роль в расследовании',
                          person.kind,
                          [
                            ['witness', 'Свидетель'],
                            ['suspect', 'Подозреваемый'],
                          ],
                          (value) =>
                            edit((d) => {
                              d.data.people.find((p) => p.id === personId).kind = value;
                            }),
                        )}
                        {upload('Портрет', (d, url) => {
                          d.data.people.find((p) => p.id === personId).imageUrl = url;
                        })}
                      </div>
                      <h3>Вопросы и показания</h3>
                      {person.topics.map((topic, index) => (
                        <div
                          className="admin-subpanel"
                          key={index}
                        >
                          {field('Вопрос ' + (index + 1), topic.title, (value) =>
                            edit((d) => {
                              d.data.people.find((p) => p.id === personId).topics[index].title =
                                value;
                            }),
                          )}
                          {field(
                            'Ответ ' + (index + 1),
                            topic.answer,
                            (value) =>
                              edit((d) => {
                                d.data.people.find((p) => p.id === personId).topics[index].answer =
                                  value;
                              }),
                            true,
                          )}
                          {field('Короткая метка', topic.tag, (value) =>
                            edit((d) => {
                              d.data.people.find((p) => p.id === personId).topics[index].tag =
                                value;
                            }),
                          )}
                          {['title', 'answer'].map((key, i) =>
                            field(
                              (i ? 'Ответ' : 'Вопрос') + ' · ' + levelNames[level],
                              variant.topics?.[personId]?.[index]?.[key] ?? topic[key],
                              (value) =>
                                edit((d) => {
                                  const v = d.data.caseVariants[level];
                                  v.topics ||= {};
                                  v.topics[personId] ||= [];
                                  v.topics[personId][index] = {
                                    ...(v.topics[personId][index] || {}),
                                    [key]: value,
                                  };
                                }),
                              Boolean(i),
                            ),
                          )}
                          <button
                            className="button button-quiet"
                            onClick={() =>
                              edit((d) => {
                                if (d.data.caseVariants[level].topics?.[personId])
                                  d.data.caseVariants[level].topics[personId][index] = null;
                              })
                            }
                          >
                            Использовать общий текст
                          </button>
                          <button
                            className="button button-quiet"
                            onClick={() =>
                              edit((d) => {
                                removeTopic(d, personId, index);
                              })
                            }
                          >
                            Удалить вопрос
                          </button>
                        </div>
                      ))}
                      <button
                        className="button button-quiet"
                        onClick={() =>
                          edit((d) =>
                            d.data.people
                              .find((p) => p.id === personId)
                              .topics.push({ title: '', answer: '', tag: '' }),
                          )
                        }
                      >
                        Добавить вопрос
                      </button>
                      <button
                        className="button button-quiet"
                        onClick={() => {
                          if (
                            window.confirm(
                              'Удалить персонажа? Связанные материалы потребуется исправить.',
                            )
                          ) {
                            edit((d) => {
                              d.data.people = d.data.people.filter((p) => p.id !== personId);
                            });
                            setPersonId('');
                          }
                        }}
                      >
                        Удалить персонажа
                      </button>
                    </>
                  )}
                </>
              )}
              {tab === 'Улики' && (
                <>
                  {select('Улика', evidenceId, clueOptions, setEvidenceId)}
                  <button
                    className="button button-quiet"
                    onClick={() => {
                      const id = makeId();
                      edit((d) =>
                        d.data.evidence.push({
                          id,
                          icon: '⌑',
                          type: 'Осмотр',
                          title: '',
                          summary: '',
                          time: '',
                        }),
                      );
                      setEvidenceId(id);
                    }}
                  >
                    Добавить улику
                  </button>
                  {clue && (
                    <>
                      <div className="admin-fields">
                        {[
                          ['title', 'Название'],
                          ['type', 'Тип'],
                          ['summary', 'Описание карточки'],
                          ['time', 'Время'],
                        ].map(([key, label]) =>
                          field(
                            label,
                            clue[key],
                            (value) =>
                              edit((d) => {
                                d.data.evidence.find((e) => e.id === evidenceId)[key] = value;
                              }),
                            key === 'summary',
                          ),
                        )}
                        {upload('Фотография улики', (d, url) => {
                          d.data.evidence.find((e) => e.id === evidenceId).imageUrl = url;
                        })}
                        {clue.imageUrl && (
                          <img
                            className="admin-thumb"
                            src={clue.imageUrl}
                            alt="Улика"
                          />
                        )}
                        {['details', 'conclusion'].map((key) =>
                          field(
                            key === 'details' ? 'Подробности' : 'Наблюдение',
                            variant.evidence[evidenceId]?.[key] ??
                              (typeof clue[key] === 'object' ? clue[key]?.[level] : clue[key]),
                            (value) =>
                              edit((d) => {
                                const v = d.data.caseVariants[level];
                                v.evidence[evidenceId] = {
                                  ...(v.evidence[evidenceId] || {}),
                                  [key]: value,
                                };
                              }),
                            true,
                          ),
                        )}
                      </div>
                      <button
                        className="button button-quiet"
                        onClick={() => {
                          if (window.confirm('Удалить улику?')) {
                            edit((d) => {
                              d.data.evidence = d.data.evidence.filter((e) => e.id !== evidenceId);
                            });
                            setEvidenceId('');
                          }
                        }}
                      >
                        Удалить улику
                      </button>
                    </>
                  )}
                </>
              )}
              {tab === 'Зацепки' &&
                doc.data.branches.map((branch, index) => (
                  <div
                    className="admin-subpanel"
                    key={branch.id}
                  >
                    <h3>Начальный выбор {index + 1}</h3>
                    {['title', 'subtitle', 'resultTitle', 'result', 'detail'].map((key, i) =>
                      field(
                        ['Название', 'Подпись', 'Заголовок результата', 'Результат', 'Пояснение'][
                          i
                        ],
                        branch[key],
                        (value) =>
                          edit((d) => {
                            d.data.branches[index][key] = value;
                          }),
                        i > 2,
                      ),
                    )}
                    {select(
                      'Связанный персонаж',
                      variant.branchLeads[branch.id]?.personId,
                      personOptions,
                      (value) =>
                        edit((d) => {
                          d.data.caseVariants[level].branchLeads[branch.id] = {
                            personId: value,
                            topicIndex: 0,
                            title: '',
                          };
                        }),
                    )}
                    {select(
                      'Вопрос',
                      String(variant.branchLeads[branch.id]?.topicIndex ?? ''),
                      (
                        doc.data.people.find(
                          (p) => p.id === variant.branchLeads[branch.id]?.personId,
                        )?.topics || []
                      ).map((q, i) => [String(i), q.title]),
                      (value) =>
                        edit((d) => {
                          const lead = d.data.caseVariants[level].branchLeads[branch.id];
                          if (lead) lead.topicIndex = Number(value);
                        }),
                    )}
                    {field(
                      'Название открытой зацепки',
                      variant.branchLeads[branch.id]?.title,
                      (value) =>
                        edit((d) => {
                          const lead = d.data.caseVariants[level].branchLeads[branch.id];
                          if (lead) lead.title = value;
                        }),
                    )}
                  </div>
                ))}
              {tab === 'Карта' && (
                <>
                  {field('Название карты', doc.features.map.title, (value) =>
                    edit((d) => {
                      d.features.map.title = value;
                    }),
                  )}
                  <p>
                    Перетащите помещение на плане. Для изменения размера потяните за квадрат в его
                    правом нижнем углу.
                  </p>
                  <AdminFloorPlan
                    rooms={doc.features.map.rooms}
                    selectedId={roomId}
                    onSelect={setRoomId}
                    onChange={(id, plan) =>
                      edit((d) => {
                        d.features.map.rooms.find((r) => r.id === id).plan = plan;
                        delete d.features.map.outerPath;
                        d.features.map.customPlan = true;
                      })
                    }
                  />
                  {select(
                    'Помещение',
                    roomId,
                    doc.features.map.rooms.map((r) => [r.id, r.name || 'Без названия']),
                    setRoomId,
                  )}
                  <button
                    className="button button-quiet"
                    onClick={() => {
                      const id = makeId();
                      edit((d) => {
                        delete d.features.map.outerPath;
                        d.features.map.customPlan = true;
                        d.features.map.rooms.push({
                          id,
                          name: '',
                          plan: nextRoomPlan(d.features.map.rooms),
                          description: '',
                          personIds: [],
                          evidenceIds: [],
                        });
                      });
                      setRoomId(id);
                    }}
                  >
                    Добавить помещение
                  </button>
                  {room && (
                    <>
                      <div className="admin-fields">
                        {['name', 'description'].map((key) =>
                          field(
                            key === 'name' ? 'Название помещения' : 'Описание помещения',
                            room[key],
                            (value) =>
                              edit((d) => {
                                d.features.map.rooms.find((r) => r.id === roomId)[key] = value;
                              }),
                            key === 'description',
                          ),
                        )}
                        {['x', 'y', 'w', 'h'].map((key) => (
                          <label
                            className="admin-field"
                            key={key}
                          >
                            {{ x: 'Позиция X', y: 'Позиция Y', w: 'Ширина', h: 'Высота' }[key]}
                            <input
                              type="number"
                              value={room.plan[key]}
                              onChange={(event) =>
                                edit((d) => {
                                  d.features.map.rooms.find((r) => r.id === roomId).plan[key] =
                                    Number(event.target.value);
                                  delete d.features.map.outerPath;
                                  d.features.map.customPlan = true;
                                })
                              }
                            />
                          </label>
                        ))}
                        <label className="admin-check">
                          <input
                            type="checkbox"
                            checked={room.planType === 'corridor'}
                            onChange={(event) =>
                              edit((d) => {
                                d.features.map.rooms.find((r) => r.id === roomId).planType = event
                                  .target.checked
                                  ? 'corridor'
                                  : '';
                              })
                            }
                          />{' '}
                          Коридор
                        </label>
                      </div>
                      <h3>Люди в помещении</h3>
                      {personOptions.map(([id, name]) => (
                        <label
                          className="admin-check"
                          key={id}
                        >
                          <input
                            type="checkbox"
                            checked={(room.personIds || []).includes(id)}
                            onChange={() =>
                              edit((d) => {
                                const r = d.features.map.rooms.find((x) => x.id === roomId);
                                r.personIds = toggleItem(r.personIds || [], id);
                              })
                            }
                          />{' '}
                          {name}
                        </label>
                      ))}
                      <h3>Улики в помещении</h3>
                      {clueOptions.map(([id, name]) => (
                        <label
                          className="admin-check"
                          key={id}
                        >
                          <input
                            type="checkbox"
                            checked={(
                              room.evidenceByDifficulty?.[level] ||
                              room.evidenceIds ||
                              []
                            ).includes(id)}
                            onChange={() =>
                              edit((d) => {
                                const r = d.features.map.rooms.find((x) => x.id === roomId);
                                r.evidenceByDifficulty ||= {};
                                r.evidenceByDifficulty[level] = toggleItem(
                                  r.evidenceByDifficulty[level] || r.evidenceIds || [],
                                  id,
                                );
                              })
                            }
                          />{' '}
                          {name}
                        </label>
                      ))}
                      <button
                        className="button button-quiet"
                        onClick={() => {
                          if (window.confirm('Удалить помещение?')) {
                            edit((d) => {
                              d.features.map.rooms = d.features.map.rooms.filter(
                                (r) => r.id !== roomId,
                              );
                              d.features.map.paths = d.features.map.paths.filter(
                                (pair) => !pair.includes(roomId),
                              );
                              delete d.features.map.outerPath;
                              d.features.map.customPlan = true;
                            });
                            setRoomId('');
                          }
                        }}
                      >
                        Удалить помещение
                      </button>
                    </>
                  )}
                  <h3>Проходы между помещениями</h3>
                  {doc.features.map.paths.map((pair, index) => (
                    <div
                      className="admin-row"
                      key={index}
                    >
                      <span>
                        {pair
                          .map((id) => doc.features.map.rooms.find((r) => r.id === id)?.name || id)
                          .join(' ↔ ')}
                      </span>
                      <button
                        className="button button-quiet"
                        onClick={() => edit((d) => d.features.map.paths.splice(index, 1))}
                      >
                        Удалить
                      </button>
                    </div>
                  ))}
                  <form
                    className="admin-row"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const form = new FormData(event.currentTarget);
                      const pair = [form.get('from'), form.get('to')];
                      if (pair[0] !== pair[1]) edit((d) => d.features.map.paths.push(pair));
                    }}
                  >
                    <select
                      name="from"
                      required
                    >
                      {doc.features.map.rooms.map((r) => (
                        <option
                          key={r.id}
                          value={r.id}
                        >
                          {r.name}
                        </option>
                      ))}
                    </select>
                    <select
                      name="to"
                      required
                    >
                      {doc.features.map.rooms.map((r) => (
                        <option
                          key={r.id}
                          value={r.id}
                        >
                          {r.name}
                        </option>
                      ))}
                    </select>
                    <button className="button button-quiet">Добавить проход</button>
                  </form>
                </>
              )}
              {tab === 'Хронология' && (
                <>
                  {doc.features.timeline.map((event, index) => (
                    <div
                      className="admin-subpanel"
                      key={event.id}
                    >
                      <h3>Событие {index + 1}</h3>
                      {field(
                        'Время',
                        event.time,
                        (value) =>
                          edit((d) => {
                            d.features.timeline[index].time = value;
                          }),
                        false,
                        false,
                      )}
                      {select(
                        'Источник',
                        event.source,
                        [
                          ['evidence', 'Улика'],
                          ['testimony', 'Показание'],
                        ],
                        (value) =>
                          edit((d) => {
                            d.features.timeline[index] = {
                              id: event.id,
                              time: event.time,
                              source: value,
                            };
                          }),
                      )}
                      {event.source === 'evidence' ? (
                        select('Улика', event.evidenceId, clueOptions, (value) =>
                          edit((d) => {
                            d.features.timeline[index].evidenceId = value;
                          }),
                        )
                      ) : (
                        <>
                          {select('Персонаж', event.personId, personOptions, (value) =>
                            edit((d) => {
                              d.features.timeline[index].personId = value;
                              d.features.timeline[index].topicIndex = 0;
                            }),
                          )}
                          {select(
                            'Показание',
                            String(event.topicIndex ?? ''),
                            (
                              doc.data.people.find((p) => p.id === event.personId)?.topics || []
                            ).map((q, i) => [String(i), q.title]),
                            (value) =>
                              edit((d) => {
                                d.features.timeline[index].topicIndex = Number(value);
                              }),
                          )}
                        </>
                      )}
                      <button
                        className="button button-quiet"
                        onClick={() => edit((d) => d.features.timeline.splice(index, 1))}
                      >
                        Удалить событие
                      </button>
                    </div>
                  ))}
                  <button
                    className="button button-quiet"
                    onClick={() =>
                      edit((d) =>
                        d.features.timeline.push({
                          id: makeId(),
                          time: '20:00',
                          source: 'evidence',
                        }),
                      )
                    }
                  >
                    Добавить событие
                  </button>
                </>
              )}
              {tab === 'Решение' && (
                <>
                  {select(
                    'Преступник',
                    variant.culprit,
                    doc.data.people.filter((p) => p.kind === 'suspect').map((p) => [p.id, p.name]),
                    (value) =>
                      edit((d) => {
                        d.data.caseVariants[level].culprit = value;
                        d.data.caseVariants[level].reason = '';
                      }),
                  )}
                  <h3>Версии обвинения</h3>
                  {doc.data.reasons.map((reason, index) => (
                    <div
                      className="admin-subpanel"
                      key={reason.id}
                    >
                      {select(
                        'Подозреваемый',
                        reason.suspect,
                        doc.data.people
                          .filter((p) => p.kind === 'suspect')
                          .map((p) => [p.id, p.name]),
                        (value) =>
                          edit((d) => {
                            d.data.reasons[index].suspect = value;
                          }),
                      )}
                      {field(
                        'Текст версии',
                        reason.text,
                        (value) =>
                          edit((d) => {
                            d.data.reasons[index].text = value;
                          }),
                        true,
                      )}
                      <button
                        className="button button-quiet"
                        onClick={() =>
                          edit((d) => {
                            d.data.reasons.splice(index, 1);
                          })
                        }
                      >
                        Удалить версию
                      </button>
                    </div>
                  ))}
                  <button
                    className="button button-quiet"
                    onClick={() =>
                      edit((d) =>
                        d.data.reasons.push({
                          id: makeId(),
                          suspect: variant.culprit || '',
                          text: '',
                        }),
                      )
                    }
                  >
                    Добавить версию
                  </button>
                  {select(
                    'Правильное обоснование',
                    variant.reason,
                    doc.data.reasons
                      .filter((r) => r.suspect === variant.culprit)
                      .map((r) => [r.id, r.text || 'Без текста']),
                    (value) =>
                      edit((d) => {
                        d.data.caseVariants[level].reason = value;
                      }),
                  )}
                  {['motive', 'solution', 'solutionDetails'].map((key, i) =>
                    field(
                      ['Мотив', 'Правильная версия', 'Объяснение улик'][i],
                      variant[key],
                      (value) =>
                        edit((d) => {
                          d.data.caseVariants[level][key] = value;
                        }),
                      true,
                    ),
                  )}
                  {variant.hints.map((hint, index) =>
                    field(
                      'Подсказка ' + (index + 1),
                      hint,
                      (value) =>
                        edit((d) => {
                          d.data.caseVariants[level].hints[index] = value;
                        }),
                      true,
                    ),
                  )}
                  <h3>Разбор после дела</h3>
                  {clueOptions.map(([id, name]) => (
                    <label
                      className="admin-check"
                      key={id}
                    >
                      <input
                        type="checkbox"
                        checked={(doc.features.review[level]?.keyEvidence || []).includes(id)}
                        onChange={() =>
                          edit((d) => {
                            d.features.review[level] ||= {
                              keyEvidence: [],
                              falseLeads: [],
                              connections: [],
                            };
                            const r = d.features.review[level];
                            r.keyEvidence = toggleItem(r.keyEvidence, id);
                          })
                        }
                      />{' '}
                      {name}
                    </label>
                  ))}
                  {field(
                    'Ложные следы',
                    (doc.features.review[level]?.falseLeads || []).join('\n'),
                    (value) =>
                      edit((d) => {
                        d.features.review[level] ||= { keyEvidence: [], connections: [] };
                        d.features.review[level].falseLeads = value.split('\n');
                      }),
                    true,
                  )}
                  <h3>Связи на доске для разбора</h3>
                  {(doc.features.review[level]?.connections || []).map((pair, index) => (
                    <div
                      className="admin-subpanel"
                      key={index}
                    >
                      {[0, 1].map((side) => (
                        <div key={side}>
                          {select(
                            side ? 'Вторая карточка' : 'Первая карточка',
                            pair[side],
                            nodeOptions,
                            (value) =>
                              edit((d) => {
                                d.features.review[level].connections[index][side] = value;
                              }),
                          )}
                        </div>
                      ))}
                      <button
                        className="button button-quiet"
                        onClick={() =>
                          edit((d) => d.features.review[level].connections.splice(index, 1))
                        }
                      >
                        Удалить связь
                      </button>
                    </div>
                  ))}
                  <button
                    className="button button-quiet"
                    onClick={() =>
                      edit((d) => {
                        d.features.review[level] ||= {
                          keyEvidence: [],
                          falseLeads: [],
                          connections: [],
                        };
                        d.features.review[level].connections.push(['', '']);
                      })
                    }
                  >
                    Добавить связь
                  </button>
                </>
              )}
              {tab === 'Проверка' && (
                <>
                  <p>
                    Проверка находит пропущенные поля и неверные ссылки. Логику сюжета нужно
                    дополнительно проверить в предпросмотре.
                  </p>
                  <button
                    className="button button-dark"
                    onClick={validate}
                  >
                    Проверить снова
                  </button>
                  {checks &&
                    (checks.length ? (
                      <ul className="admin-errors">
                        {checks.map((error) => (
                          <li key={error}>{error}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>Все структурные проверки пройдены.</p>
                    ))}
                  {doc.levels.map((id) => (
                    <div
                      className="admin-subpanel"
                      key={id}
                    >
                      <h3>{levelNames[id]}</h3>
                      <button
                        className="button button-quiet"
                        disabled={busy}
                        onClick={() => {
                          const errors = validateCase(doc);
                          setChecks(errors);
                          if (!errors.length)
                            void run(async () => {
                              await saveDraft(doc);
                              onPreview(cloneDocument(doc), id);
                            });
                        }}
                      >
                        Сохранить и открыть предпросмотр
                      </button>
                      {auditItems.map(([key, label]) => (
                        <label
                          className="admin-check"
                          key={key}
                        >
                          <input
                            type="checkbox"
                            checked={Boolean(doc.audit?.[id]?.[key])}
                            onChange={(event) => {
                              const checked = event.target.checked;
                              setDoc((current) => {
                                const next = cloneDocument(current);
                                next.audit ||= {};
                                next.audit[id] ||= {};
                                next.audit[id][key] = checked;
                                return next;
                              });
                              setDirty(true);
                            }}
                          />{' '}
                          {label}
                        </label>
                      ))}
                    </div>
                  ))}
                </>
              )}
            </section>
            <div className="admin-actions">
              <button
                className="button button-quiet"
                disabled={busy}
                onClick={() => void run(save)}
              >
                Сохранить черновик
              </button>
              <button
                className="button button-quiet"
                onClick={validate}
              >
                Проверить
              </button>
              <button
                className="button button-dark"
                disabled={busy}
                onClick={() => void run(publish)}
              >
                Опубликовать
              </button>
              {published.some((d) => d.catalog.id === doc.catalog.id) && (
                <button
                  className="button button-quiet"
                  disabled={busy}
                  onClick={() => {
                    if (window.confirm('Снять опубликованную версию?'))
                      void run(async () => {
                        await unpublishDocument(doc.catalog.id);
                        await onRefresh();
                        setMessage('Публикация снята.');
                      });
                  }}
                >
                  Снять с публикации
                </button>
              )}
              {dirty && <span>Есть несохранённые изменения</span>}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
