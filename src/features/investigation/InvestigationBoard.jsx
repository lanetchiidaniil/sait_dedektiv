import Icon from '../../components/Icon.jsx';
import { useEffect, useMemo, useRef, useState } from 'react';
import { hasDuplicateConnection } from '../../lib/boardUtils.js';

const COLORS = [
  { id: 'red', label: 'Красная', value: '#c65b4b' },
  { id: 'blue', label: 'Синяя', value: '#5682ad' },
  { id: 'gold', label: 'Золотая', value: '#c5a451' },
  { id: 'green', label: 'Зелёная', value: '#6b9873' },
  { id: 'white', label: 'Белая', value: '#ded7c4' },
];

function readBoard(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    if (value && Array.isArray(value.items) && Array.isArray(value.threads)) return value;
  } catch {
    /* A damaged local board starts empty. */
  }
  return { items: [], threads: [] };
}

function getTextHash(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1)
    hash = ((hash << 5) - hash + value.charCodeAt(index)) | 0;
  return Math.abs(hash).toString(36);
}

export default function InvestigationBoard({
  open,
  onClose,
  caseId,
  playerId,
  materials,
  sharedBoards = [],
  onShare,
  sharing = false,
  shareMessage = '',
  t = (text) => text,
}) {
  const storageKey = `dedektiv-board-${caseId}-${playerId || 'solo'}`;
  const seenStorageKey = `dedektiv-board-seen-${caseId}-${playerId || 'solo'}`;
  const [board, setBoard] = useState(() => readBoard(storageKey));
  const [loadedKey, setLoadedKey] = useState(storageKey);
  const [selectedColor, setSelectedColor] = useState(COLORS[0].id);
  const [mobileToolsView, setMobileToolsView] = useState('tools');
  const [threadMode, setThreadMode] = useState(false);
  const [threadStart, setThreadStart] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteTitleDraft, setNoteTitleDraft] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const [threadNoteId, setThreadNoteId] = useState(null);
  const [threadNoteDraft, setThreadNoteDraft] = useState('');
  const [draggingThread, setDraggingThread] = useState(null);
  const [boardToast, setBoardToast] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const [viewingBoard, setViewingBoard] = useState(null);
  const [seenShares, setSeenShares] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(seenStorageKey) || '{}');
    } catch {
      return {};
    }
  });
  const [draggingCard, setDraggingCard] = useState(null);
  const canvasRef = useRef(null);
  const dragRef = useRef(null);
  const threadDragRef = useRef(null);
  const boardRef = useRef(board);
  const historyRef = useRef({ past: [], future: [] });
  const toastTimerRef = useRef(null);
  const [historyTick, setHistoryTick] = useState(0);
  const saveTimerRef = useRef(null);
  const closeBoard = () => {
    if (!viewingBoard) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(boardRef.current));
      } catch {
        /* Local saving is optional. */
      }
    }
    onClose();
  };

  useEffect(() => {
    const nextBoard = readBoard(storageKey);
    boardRef.current = nextBoard;
    setBoard(nextBoard);
    historyRef.current = { past: [], future: [] };
    setHistoryTick((tick) => tick + 1);
    setLoadedKey(storageKey);
    setViewingBoard(null);
    setThreadStart(null);
    setThreadMode(false);
    setThreadNoteId(null);
    setConfirmClear(false);
  }, [storageKey]);

  useEffect(() => {
    if (loadedKey === storageKey) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = window.setTimeout(() => {
        try {
          localStorage.setItem(storageKey, JSON.stringify(board));
        } catch {
          /* Local saving is optional. */
        }
      }, 140);
    }
    return () => window.clearTimeout(saveTimerRef.current);
  }, [board, loadedKey, storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(seenStorageKey, JSON.stringify(seenShares));
    } catch {
      /* Local notification state is optional. */
    }
  }, [seenShares, seenStorageKey]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (confirmClear) setConfirmClear(false);
        else if (threadNoteId) setThreadNoteId(null);
        else if (viewingBoard) setViewingBoard(null);
        else if (threadStart) setThreadStart(null);
        else closeBoard();
        return;
      }
      if (viewingBoard || !(event.ctrlKey || event.metaKey)) return;
      const target = event.target;
      if (target?.closest?.('input,textarea,select,[contenteditable="true"]')) return;
      if (event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      } else if (event.key.toLowerCase() === 'y') {
        event.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, threadStart, viewingBoard, confirmClear, threadNoteId, storageKey]);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  const onBoard = Boolean(viewingBoard);
  const displayed = viewingBoard?.board || board;
  const shelfItems = onBoard ? displayed.items : materials;
  const itemMap = useMemo(
    () => new Map(displayed.items.map((item) => [item.id, item])),
    [displayed.items],
  );
  const currentMaterialIds = useMemo(
    () => new Set(board.items.map((item) => item.id)),
    [board.items],
  );
  const color = COLORS.find((item) => item.id === selectedColor) || COLORS[0];
  const hasBoardContent = board.items.length > 0 || board.threads.length > 0;
  const canUndo = historyTick >= 0 && historyRef.current.past.length > 0;
  const canRedo = historyTick >= 0 && historyRef.current.future.length > 0;

  const showBoardToast = (message) => {
    setBoardToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setBoardToast(''), 2800);
  };

  const rememberBoard = (snapshot) => {
    historyRef.current = {
      past: [...historyRef.current.past, snapshot].slice(-80),
      future: [],
    };
    setHistoryTick((tick) => tick + 1);
  };

  const updateBoard = (change) => {
    const previous = boardRef.current;
    const next = typeof change === 'function' ? change(previous) : change;
    if (next === previous || JSON.stringify(next) === JSON.stringify(previous)) return false;
    rememberBoard(previous);
    boardRef.current = next;
    setBoard(next);
    return true;
  };

  const undo = () => {
    const past = historyRef.current.past;
    if (!past.length) return;
    const previous = past[past.length - 1];
    historyRef.current = {
      past: past.slice(0, -1),
      future: [boardRef.current, ...historyRef.current.future].slice(0, 80),
    };
    boardRef.current = previous;
    setBoard(previous);
    setHistoryTick((tick) => tick + 1);
  };

  const redo = () => {
    const future = historyRef.current.future;
    if (!future.length) return;
    const next = future[0];
    historyRef.current = {
      past: [...historyRef.current.past, boardRef.current].slice(-80),
      future: future.slice(1),
    };
    boardRef.current = next;
    setBoard(next);
    setHistoryTick((tick) => tick + 1);
  };

  if (!open) return null;

  const commitCardDrag = (initialBoard) => {
    if (initialBoard && JSON.stringify(initialBoard) !== JSON.stringify(boardRef.current))
      rememberBoard(initialBoard);
  };

  const addMaterial = (material, point) => {
    if (onBoard || currentMaterialIds.has(material.id)) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    const x =
      point && rect
        ? Math.max(10, Math.min(90, ((point.x - rect.left) / rect.width) * 100))
        : 25 + (board.items.length % 3) * 25;
    const y =
      point && rect
        ? Math.max(12, Math.min(88, ((point.y - rect.top) / rect.height) * 100))
        : 25 + (Math.floor(board.items.length / 3) % 3) * 22;
    updateBoard((current) => ({ ...current, items: [...current.items, { ...material, x, y }] }));
  };

  const addNote = () => {
    const title = noteTitleDraft.trim();
    const body = noteDraft.trim();
    if (!title || !body) return;
    const id = `note-${Date.now()}-${getTextHash(`${title}:${body}`)}`;
    addMaterial({ id, type: 'Заметка на доске', title, body }, null);
    setNoteDraft('');
    setNoteTitleDraft('');
    setNoteOpen(false);
  };

  const startCardMove = (event, item) => {
    if (onBoard || threadMode || event.button !== 0) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      rect,
      moved: false,
      initialBoard: boardRef.current,
    };
    setDraggingCard(item.id);
  };

  const moveCard = (event) => {
    const activeThread = threadDragRef.current;
    if (activeThread && activeThread.pointerId === event.pointerId) {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      const target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest?.('[data-board-item-id]');
      activeThread.targetId = target?.dataset.boardItemId || null;
      setDraggingThread({ ...activeThread, x, y, targetId: activeThread.targetId });
      return;
    }
    const active = dragRef.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const x = Math.max(
      8,
      Math.min(92, ((event.clientX - active.rect.left) / active.rect.width) * 100),
    );
    const y = Math.max(
      9,
      Math.min(91, ((event.clientY - active.rect.top) / active.rect.height) * 100),
    );
    if (Math.abs(event.movementX) + Math.abs(event.movementY) > 1) active.moved = true;
    const next = {
      ...boardRef.current,
      items: boardRef.current.items.map((item) =>
        item.id === active.id ? { ...item, x, y } : item,
      ),
    };
    boardRef.current = next;
    setBoard(next);
  };

  const stopCardMove = (event) => {
    const activeThread = threadDragRef.current;
    if (activeThread?.pointerId === event.pointerId) {
      const targetId = activeThread.targetId;
      const { threadId, end, initialBoard } = activeThread;
      threadDragRef.current = null;
      setDraggingThread(null);
      const current = boardRef.current;
      const thread = current.threads.find((item) => item.id === threadId);
      if (!thread) return;
      if (!targetId) {
        updateBoard((value) => ({
          ...value,
          threads: value.threads.filter((item) => item.id !== threadId),
        }));
        return;
      }
      const from = end === 'from' ? targetId : thread.from;
      const to = end === 'to' ? targetId : thread.to;
      const duplicate = hasDuplicateConnection(current.threads, from, to, threadId);
      if (duplicate) {
        showBoardToast(t('Эти доказательства уже связаны'));
        return;
      }
      updateBoard((value) => ({
        ...value,
        threads: value.threads.map((item) =>
          item.id === threadId ? { ...item, [end]: targetId } : item,
        ),
      }));
      if (initialBoard && JSON.stringify(initialBoard) !== JSON.stringify(boardRef.current)) {
        const latest = historyRef.current.past.at(-1);
        if (latest) historyRef.current.past[historyRef.current.past.length - 1] = initialBoard;
      }
      return;
    }
    if (dragRef.current?.pointerId !== event.pointerId) return;
    commitCardDrag(dragRef.current.initialBoard);
    dragRef.current = null;
    setDraggingCard(null);
  };

  const startThreadEndDrag = (event, thread, end) => {
    if (onBoard || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const current = boardRef.current;
    const drag = {
      threadId: thread.id,
      end,
      pointerId: event.pointerId,
      targetId: null,
      initialBoard: current,
    };
    threadDragRef.current = drag;
    canvasRef.current?.setPointerCapture(event.pointerId);
    setDraggingThread({ ...drag, x: 0, y: 0 });
  };

  const handleMaterialDrop = (event) => {
    event.preventDefault();
    if (onBoard) return;
    const id = event.dataTransfer.getData('text/material-id');
    const material = materials.find((item) => item.id === id);
    if (material) addMaterial(material, { x: event.clientX, y: event.clientY });
  };

  const handleCardClick = (item) => {
    if (!threadMode || onBoard) return;
    if (!threadStart) {
      setThreadStart(item.id);
      return;
    }
    if (threadStart === item.id) {
      setThreadStart(null);
      return;
    }
    const duplicate = hasDuplicateConnection(boardRef.current.threads, threadStart, item.id);
    if (duplicate) {
      showBoardToast(t('Эти доказательства уже связаны'));
      setThreadStart(null);
      setThreadMode(false);
      return;
    }
    updateBoard((current) => ({
      ...current,
      threads: [
        ...current.threads,
        { id: `thread-${Date.now()}`, from: threadStart, to: item.id, color: selectedColor },
      ],
    }));
    setThreadStart(null);
    setThreadMode(false);
  };

  const markShareSeen = (share) => {
    setViewingBoard(share);
    setSeenShares((current) => ({ ...current, [share.user_id]: share.updated_at }));
  };

  const isUnseen = (share) => seenShares[share.user_id] !== share.updated_at;
  const shareSnapshot = () =>
    onShare?.({ case_id: caseId, items: board.items, threads: board.threads });

  const linePoints = (item) => {
    const from = itemMap.get(item.from);
    const to = itemMap.get(item.to);
    if (!from || !to) return null;
    const points = { x1: from.x * 10, y1: from.y * 7, x2: to.x * 10, y2: to.y * 7 };
    if (draggingThread?.threadId === item.id) {
      if (draggingThread.end === 'from') {
        points.x1 = draggingThread.x * 10;
        points.y1 = draggingThread.y * 7;
      } else {
        points.x2 = draggingThread.x * 10;
        points.y2 = draggingThread.y * 7;
      }
    }
    return points;
  };

  return (
    <div
      className="board-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeBoard();
      }}
    >
      <section
        className="investigation-board-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="investigation-board-title"
      >
        <header className="board-topbar">
          <div>
            <span className="section-kicker">
              {t('ДЕЛО')} {String(Number(caseId.slice(-2))).padStart(3, '0')} ·{' '}
              {t('ЛИЧНЫЕ ЗАМЕТКИ')}
            </span>
            <h2 id="investigation-board-title">
              {viewingBoard ? (
                <>
                  {t('Доска')} <em>{viewingBoard.nickname}</em>
                </>
              ) : (
                t('Доска расследования')
              )}
            </h2>
          </div>
          {viewingBoard && <span className="board-readonly-label">{t('ТОЛЬКО ПРОСМОТР')}</span>}
          <button
            className="modal-close board-close"
            onClick={closeBoard}
            aria-label={t('Закрыть доску')}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className="board-layout">
          <aside className="board-materials">
            <div className="board-side-heading board-materials-heading">
              <span>{t('ОТКРЫТЫЕ МАТЕРИАЛЫ')}</span>
            </div>
            <div className="board-materials-scroll">
              {shelfItems.length === 0 ? (
                <p className="board-empty-tray">
                  {t(
                    onBoard
                      ? 'Участник пока не разместил карточки на доске.'
                      : 'Изучи улику или открой показание — они появятся здесь.',
                  )}
                </p>
              ) : (
                shelfItems.map((item) => {
                  const added = onBoard || currentMaterialIds.has(item.id);
                  return (
                    <button
                      key={item.id}
                      className={`board-material-tile${added ? ' added' : ''}`}
                      draggable={!added && !onBoard}
                      onDragStart={(event) =>
                        event.dataTransfer.setData('text/material-id', item.id)
                      }
                      onClick={() => addMaterial(item)}
                      disabled={added || onBoard}
                    >
                      <span className="board-material-icon">
                        {item.type === 'Заметка на доске' ? (
                          <Icon
                            name="file-pen"
                            size={15}
                          />
                        ) : (
                          item.icon || (item.type === 'Показание' ? '“' : '✦')
                        )}
                      </span>
                      <span>
                        <small>{t(item.type)}</small>
                        <b>{t(item.title)}</b>
                      </span>
                      <span className="board-add-mark">{added ? '✓' : '+'}</span>
                    </button>
                  );
                })
              )}
              {!onBoard && (
                <button
                  className="board-add-note"
                  onClick={() => setNoteOpen((value) => !value)}
                >
                  ＋ {t('Добавить заметку')}
                </button>
              )}
              {noteOpen && (
                <div className="board-note-form">
                  <input
                    value={noteTitleDraft}
                    onChange={(event) => setNoteTitleDraft(event.target.value)}
                    placeholder={t('Название заметки')}
                    aria-label={t('Название заметки')}
                    autoFocus
                  />
                  <textarea
                    value={noteDraft}
                    onChange={(event) => setNoteDraft(event.target.value)}
                    placeholder={t('Содержание заметки…')}
                    aria-label={t('Содержание заметки')}
                  />
                  <button
                    onClick={addNote}
                    disabled={!noteTitleDraft.trim() || !noteDraft.trim()}
                  >
                    {t('Прикрепить к доске')}
                  </button>
                </div>
              )}
            </div>
          </aside>

          <div
            className={`board-canvas${threadMode ? ' thread-mode' : ''}`}
            ref={canvasRef}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleMaterialDrop}
            onPointerMove={moveCard}
            onPointerUp={stopCardMove}
            onPointerCancel={stopCardMove}
          >
            <div className="board-canvas-grain" />
            {boardToast && (
              <div
                className="board-toast"
                role="status"
              >
                {boardToast}
              </div>
            )}
            {displayed.items.length === 0 && (
              <div className="board-canvas-empty">
                <span>✳</span>
                <b>
                  {t(viewingBoard ? 'На доске пока нет карточек' : 'Начни собирать свою версию')}
                </b>
                <small>{t('Перетащи материал сюда или выбери его в списке слева.')}</small>
              </div>
            )}
            <svg
              className="board-threads"
              viewBox="0 0 1000 700"
              preserveAspectRatio="none"
              role="group"
              aria-label={t('Связи между материалами')}
            >
              {displayed.threads.map((thread) => {
                const p = linePoints(thread);
                if (!p) return null;
                const threadColor =
                  COLORS.find((entry) => entry.id === thread.color)?.value || COLORS[0].value;
                const middleX = (p.x1 + p.x2) / 2;
                const middleY = (p.y1 + p.y2) / 2;
                return (
                  <g key={thread.id}>
                    <line
                      x1={p.x1}
                      y1={p.y1}
                      x2={p.x2}
                      y2={p.y2}
                      stroke={threadColor}
                      strokeWidth="2.1"
                      strokeDasharray="8 5"
                      opacity=".92"
                    />
                    <circle
                      cx={p.x1}
                      cy={p.y1}
                      r="4"
                      fill={threadColor}
                    />
                    <circle
                      cx={p.x2}
                      cy={p.y2}
                      r="4"
                      fill={threadColor}
                    />
                    {!onBoard && (
                      <>
                        <circle
                          className="thread-end-handle"
                          cx={p.x1}
                          cy={p.y1}
                          r="10"
                          fill={threadColor}
                          role="button"
                          tabIndex="0"
                          aria-label={t('Переместить начало связи')}
                          onPointerDown={(event) => startThreadEndDrag(event, thread, 'from')}
                        />
                        <circle
                          className="thread-end-handle"
                          cx={p.x2}
                          cy={p.y2}
                          r="10"
                          fill={threadColor}
                          role="button"
                          tabIndex="0"
                          aria-label={t('Переместить конец связи')}
                          onPointerDown={(event) => startThreadEndDrag(event, thread, 'to')}
                        />
                        <foreignObject
                          x={middleX - 14}
                          y={middleY - 14}
                          width="28"
                          height="28"
                        >
                          <button
                            xmlns="http://www.w3.org/1999/xhtml"
                            className={`thread-note-trigger${thread.note ? ' has-note' : ''}`}
                            title={t(
                              thread.note ? 'Изменить заметку к связи' : 'Добавить заметку к связи',
                            )}
                            aria-label={t(
                              thread.note ? 'Изменить заметку к связи' : 'Добавить заметку к связи',
                            )}
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={(event) => {
                              event.stopPropagation();
                              setThreadNoteId(thread.id);
                              setThreadNoteDraft(thread.note || '');
                            }}
                          >
                            <span>
                              <Icon
                                name={thread.note ? 'file-pen' : 'plus'}
                                size={14}
                              />
                            </span>
                          </button>
                        </foreignObject>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
            {displayed.items.map((item) => {
              const linkedThread =
                draggingThread &&
                board.threads.find((thread) => thread.id === draggingThread.threadId);
              const fixedEnd =
                linkedThread &&
                (draggingThread.end === 'from' ? linkedThread.to : linkedThread.from);
              const availableTarget = Boolean(draggingThread && item.id !== fixedEnd);
              return (
                <article
                  key={item.id}
                  data-board-item-id={item.id}
                  className={[
                    'board-card',
                    threadStart === item.id && 'thread-start',
                    draggingCard === item.id && 'dragging',
                    availableTarget && 'board-card-drop-target',
                    item.type === 'Показание' && 'testimony-board-card',
                    item.type.startsWith('Заметка') && 'note-board-card',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  onPointerDown={(event) => startCardMove(event, item)}
                  onClick={() => handleCardClick(item)}
                >
                  <span className="board-card-type">{t(item.type)}</span>
                  {!viewingBoard && !threadMode && (
                    <button
                      className="board-card-remove"
                      aria-label={t('Убрать карточку')}
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => {
                        event.stopPropagation();
                        updateBoard((current) => ({
                          ...current,
                          items: current.items.filter((card) => card.id !== item.id),
                          threads: current.threads.filter(
                            (thread) => thread.from !== item.id && thread.to !== item.id,
                          ),
                        }));
                      }}
                    >
                      <Icon
                        name="x"
                        size={13}
                      />
                    </button>
                  )}
                  <strong>{t(item.title)}</strong>
                  <p>{t(item.body)}</p>
                </article>
              );
            })}
          </div>

          <aside
            className={`board-tools${mobileToolsView === 'links' ? ' mobile-links-view' : ''}`}
          >
            <div className="board-side-heading">
              <div className="board-tools-heading-copy">
                <span>{t(mobileToolsView === 'links' ? 'СВЯЗИ НА ДОСКЕ' : 'НИТКИ')}</span>
                <small>
                  {t(mobileToolsView === 'links' ? 'Созданные связи' : 'Выбери цвет нитки')}
                </small>
              </div>
              <button
                type="button"
                className="board-mobile-links-toggle"
                onClick={() => setMobileToolsView((view) => (view === 'links' ? 'tools' : 'links'))}
              >
                {t(mobileToolsView === 'links' ? 'К нитям' : 'Связи')} ({displayed.threads.length})
              </button>
            </div>
            <div
              className="thread-colors"
              role="group"
              aria-label={t('Цвет нити')}
            >
              {COLORS.map((item) => (
                <button
                  key={item.id}
                  className={`thread-color${selectedColor === item.id ? ' selected' : ''}`}
                  style={{ '--thread-color': item.value }}
                  aria-label={`${t(item.label)} ${t('нить')}`}
                  title={`${t(item.label)} ${t('нить')}`}
                  onClick={() => setSelectedColor(item.id)}
                />
              ))}
            </div>
            {!viewingBoard && (
              <div className="board-history-actions">
                <button
                  disabled={!canUndo}
                  onClick={undo}
                  title={t('Отменить (Ctrl/⌘ Z)')}
                  aria-label={t('Отменить действие')}
                >
                  ↶ Undo
                </button>
                <button
                  disabled={!canRedo}
                  onClick={redo}
                  title={t('Повторить (Ctrl/⌘ Shift Z)')}
                  aria-label={t('Повторить действие')}
                >
                  ↷ Redo
                </button>
                <button
                  disabled={!hasBoardContent}
                  onClick={() => setConfirmClear(true)}
                  title={t('Очистить всю доску')}
                >
                  {t('Очистить')}
                </button>
              </div>
            )}
            {!viewingBoard && (
              <button
                className={`thread-mode-button${threadMode ? ' active' : ''}`}
                disabled={board.items.length < 2}
                onClick={() => {
                  setThreadMode((value) => !value);
                  setThreadStart(null);
                }}
              >
                <span>⌁</span>
                {t(threadMode ? 'Выбери две карточки' : 'Связать ниткой')}
              </button>
            )}
            {threadStart && (
              <p className="thread-instruction">
                {t('Теперь нажми на карточку, которую хочешь связать с выбранной.')}
              </p>
            )}
            {threadNoteId && !viewingBoard && (
              <div className="thread-note-editor">
                <b>{t('Заметка к линии')}</b>
                <textarea
                  value={threadNoteDraft}
                  onChange={(event) => setThreadNoteDraft(event.target.value)}
                  placeholder={t('Почему эти материалы связаны?')}
                />
                <div>
                  <button
                    onClick={() => {
                      updateBoard((current) => ({
                        ...current,
                        threads: current.threads.map((item) =>
                          item.id === threadNoteId
                            ? { ...item, note: threadNoteDraft.trim() || undefined }
                            : item,
                        ),
                      }));
                      setThreadNoteId(null);
                    }}
                  >
                    {t('Сохранить')}
                  </button>
                  {board.threads.find((thread) => thread.id === threadNoteId)?.note && (
                    <button
                      onClick={() => {
                        updateBoard((current) => ({
                          ...current,
                          threads: current.threads.map((item) =>
                            item.id === threadNoteId ? { ...item, note: undefined } : item,
                          ),
                        }));
                        setThreadNoteId(null);
                      }}
                    >
                      {t('Удалить')}
                    </button>
                  )}
                </div>
              </div>
            )}
            <div className="thread-list">
              {displayed.threads.length === 0 && (
                <p className="board-empty-threads">{t('Пока нет созданных связей.')}</p>
              )}
              {displayed.threads.map((thread) => {
                const from = itemMap.get(thread.from);
                const to = itemMap.get(thread.to);
                if (!from || !to) return null;
                const threadColor =
                  COLORS.find((item) => item.id === thread.color)?.value || COLORS[0].value;
                return (
                  <div
                    className="thread-list-row"
                    key={thread.id}
                  >
                    <i style={{ background: threadColor }} />
                    <span title={thread.note || ''}>
                      {t(from.title)} ↔ {t(to.title)}
                      {thread.note ? ` · ${t('заметка')}` : ''}
                    </span>
                    {!viewingBoard && (
                      <>
                        <button
                          aria-label={t(
                            thread.note ? 'Изменить заметку к связи' : 'Добавить заметку к связи',
                          )}
                          onClick={() => {
                            setThreadNoteId(thread.id);
                            setThreadNoteDraft(thread.note || '');
                          }}
                        >
                          <Icon
                            name={thread.note ? 'file-pen' : 'plus'}
                            size={14}
                          />
                        </button>
                        <button
                          aria-label={t('Удалить нить')}
                          onClick={() =>
                            updateBoard((current) => ({
                              ...current,
                              threads: current.threads.filter((item) => item.id !== thread.id),
                            }))
                          }
                        >
                          <Icon
                            name="x"
                            size={13}
                          />
                        </button>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {sharedBoards.length > 0 && (
              <div className="shared-boards-section">
                <div className="board-side-heading">
                  <span>{t('ДОСКИ КОМАНДЫ')}</span>
                  <small>{t('Полученные')}</small>
                </div>
                <div className="shared-board-icons">
                  {sharedBoards
                    .filter(
                      (share) => share.user_id !== playerId && share.board?.case_id === caseId,
                    )
                    .map((share) => (
                      <button
                        key={share.user_id}
                        className={`shared-board-avatar${isUnseen(share) ? ' unseen' : ''}`}
                        title={`${t('Открыть доску: ')}${share.nickname}`}
                        aria-label={`${t('Открыть доску участника ')}${share.nickname}`}
                        onClick={() => markShareSeen(share)}
                      >
                        <span>{share.nickname?.slice(0, 1).toUpperCase() || '?'}</span>
                        {isUnseen(share) && <i />}
                      </button>
                    ))}
                </div>
              </div>
            )}
            {!viewingBoard && hasBoardContent && onShare && (
              <button
                className="board-share-button"
                disabled={sharing}
                onClick={shareSnapshot}
              >
                {!sharing && <Icon name="arrow-up-right" />}{' '}
                {t(sharing ? 'Отправляем…' : '↗ Поделиться доской').replace(/^↗\s*/, '')}
              </button>
            )}
            {shareMessage && (
              <p
                className={`board-share-message${shareMessage.includes('не удалось') || shareMessage.includes('слишком') ? ' error' : ''}`}
              >
                {t(shareMessage)}
              </p>
            )}
            {!onBoard && (
              <p className="board-private-note">
                {t('Твоя доска личная. Остальные участники увидят её только после отправки.')}
              </p>
            )}
            {viewingBoard && (
              <button
                className="button board-return-button"
                onClick={() => setViewingBoard(null)}
              >
                {t('Вернуться к своей доске')}
              </button>
            )}
          </aside>
        </div>
        {confirmClear && (
          <div className="board-confirm-backdrop">
            <section
              className="board-confirm-dialog"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="board-clear-title"
            >
              <h3 id="board-clear-title">
                {t('Вы действительно хотите полностью очистить доску?')}
              </h3>
              <p>
                {t(
                  'Материалы дела останутся в расследовании. Очистятся только карточки и связи на этой доске.',
                )}
              </p>
              <div>
                <button onClick={() => setConfirmClear(false)}>{t('Отмена')}</button>
                <button
                  onClick={() => {
                    updateBoard({ items: [], threads: [] });
                    setConfirmClear(false);
                  }}
                >
                  {t('Да, очистить')}
                </button>
              </div>
            </section>
          </div>
        )}
      </section>
    </div>
  );
}
