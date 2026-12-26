import Icon from '../../components/Icon.jsx';
import { useEffect, useState } from 'react';

function TreasureMapIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className="treasure-map-icon"
    >
      <path d="M3.5 6.5 10 4l8 2 6.5-2v17.5L18 24l-8-2-6.5 2z" />
      <path d="M10 4v18m8-16v18M6.5 10c2-1 3.2.5 4.7-.2 1.7-.8 3.2-1 4.8.1 1.7 1.1 3.2 1.2 5-.1" />
      <path
        d="M7 15.5c2 1.3 3.7 1.4 5.7.2 2-1.3 4-1.1 6 .3"
        className="map-route-icon"
      />
      <path
        d="m18.3 13 1.2 2.3 2.5.4-1.8 1.7.4 2.5-2.3-1.2-2.2 1.2.4-2.5-1.9-1.7 2.6-.4z"
        className="map-treasure-icon"
      />
    </svg>
  );
}

export { TreasureMapIcon };

function clueLabel(count, language = 'ru') {
  if (language === 'en') return `${count} ${count === 1 ? 'clue' : 'clues'}`;
  const mod10 = count % 10;
  const mod100 = count % 100;
  const word =
    mod10 === 1 && mod100 !== 11
      ? 'улика'
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? 'улики'
        : 'улик';
  return `${count} ${word}`;
}

export default function CaseMap({
  open,
  onClose,
  map,
  people,
  currentEvidence,
  studied,
  difficulty,
  t = (text) => text,
  language = 'ru',
}) {
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);
  useEffect(() => {
    if (open) setSelectedRoomId(map?.rooms?.[0]?.id || null);
  }, [open, map]);

  if (!open || !map) return null;
  const selectedRoom = map.rooms.find((room) => room.id === selectedRoomId) || map.rooms[0];
  const peopleById = new Map(people.map((person) => [person.id, person]));
  const evidenceById = new Map(currentEvidence.map((item) => [item.id, item]));
  const roomEvidenceIds = (room) => room.evidenceByDifficulty?.[difficulty] || room.evidenceIds;
  const discoveredEvidence = roomEvidenceIds(selectedRoom)
    .map((id) => evidenceById.get(id))
    .filter((item) => item && studied.includes(item.id));

  return (
    <div
      className="map-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="case-map-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-map-title"
      >
        <header className="feature-modal-header">
          <div>
            <span className="section-kicker">{t('ПЛАН ПОМЕЩЕНИЙ · ВИД СВЕРХУ')}</span>
            <h2 id="case-map-title">{t(map.title)}</h2>
            <p>
              {t(
                'Нажми на комнату, чтобы посмотреть, кто там находился и какие улики уже найдены.',
              )}
            </p>
          </div>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label={t('Закрыть карту')}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className="map-modal-content">
          <div
            className="map-sheet"
            role="group"
            aria-label={`${t('План помещений: ')}${t(map.title)}`}
          >
            <svg
              className="floorplan-svg"
              viewBox="0 0 1000 700"
              role="group"
              aria-label={`${t('Схематический план ')}${t(map.title)}`}
            >
              <defs>
                <pattern
                  id="floorplan-grid"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="#9b9a91"
                    strokeWidth=".8"
                    opacity=".24"
                  />
                </pattern>
              </defs>
              <rect
                x="0"
                y="0"
                width="1000"
                height="700"
                fill="#f7f6f0"
              />
              <rect
                x="0"
                y="0"
                width="1000"
                height="700"
                fill="url(#floorplan-grid)"
              />
              {map.outerPath ? (
                <path
                  d={map.outerPath}
                  fill="none"
                  stroke="#343a37"
                  strokeWidth="10"
                  strokeLinejoin="miter"
                />
              ) : (
                !map.customPlan && (
                  <rect
                    x="55"
                    y="70"
                    width="890"
                    height="550"
                    fill="none"
                    stroke="#343a37"
                    strokeWidth="10"
                  />
                )
              )}
              {map.rooms
                .filter((room) => room.planType === 'corridor')
                .map((room) => (
                  <rect
                    key={`base-${room.id}`}
                    x={room.plan.x}
                    y={room.plan.y}
                    width={room.plan.w}
                    height={room.plan.h}
                    fill="#ebeae3"
                  />
                ))}
              {map.rooms.map((room) => {
                const { x, y, w, h } = room.plan;
                const knownClues = roomEvidenceIds(room).filter((id) =>
                  studied.includes(id),
                ).length;
                const words = room.name.split(' ');
                const wrapsTitle = room.name.length > 18;
                const localizedName = t(room.name);
                const localizedWords = localizedName.split(' ');
                const lineOne = wrapsTitle
                  ? localizedWords.slice(0, Math.ceil(localizedWords.length / 2)).join(' ')
                  : localizedName;
                const lineTwo = wrapsTitle
                  ? localizedWords.slice(Math.ceil(localizedWords.length / 2)).join(' ')
                  : '';
                const clueX = room.planType === 'corridor' ? x + w - 112 : x + w / 2 - 52;
                const clueY = room.planType === 'corridor' ? y + 6 : y + h - 39;
                const selected = selectedRoom.id === room.id;
                return (
                  <g
                    key={room.id}
                    className={`floorplan-room${selected ? ' selected' : ''}${room.planType === 'corridor' ? ' corridor' : ''}`}
                    role="button"
                    tabIndex="0"
                    aria-label={`${localizedName}${knownClues ? `, ${t('изученных улик: ')}${knownClues}` : ''}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedRoomId(room.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedRoomId(room.id);
                      }
                    }}
                  >
                    <rect
                      className="floorplan-room-fill"
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                    />
                    <rect
                      className="floorplan-room-wall"
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                    />
                    <circle
                      className="floorplan-room-marker"
                      cx={x + 23}
                      cy={y + 28}
                      r="8"
                    />
                    {room.id !== 'connector' && (
                      <text
                        className="floorplan-room-title"
                        x={x + 42}
                        y={y + (lineTwo ? 27 : 34)}
                      >
                        {lineOne}
                        {lineTwo && (
                          <tspan
                            x={x + 42}
                            dy="22"
                          >
                            {lineTwo}
                          </tspan>
                        )}
                      </text>
                    )}
                    {knownClues > 0 && (
                      <g className="floorplan-clue-count">
                        <rect
                          x={clueX}
                          y={clueY}
                          width="104"
                          height="25"
                          rx="12"
                        />
                        <text
                          x={clueX + 52}
                          y={clueY + 17}
                        >
                          {clueLabel(knownClues, language)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
              {map.paths.map(([fromId, toId]) => {
                const fromRoom = map.rooms.find((room) => room.id === fromId);
                const toRoom = map.rooms.find((room) => room.id === toId);
                const from = fromRoom?.plan;
                const to = toRoom?.plan;
                const doorFill =
                  fromRoom?.planType === 'corridor' || toRoom?.planType === 'corridor'
                    ? '#eaeae4'
                    : '#f7f6f0';
                if (!from || !to) return null;
                const isHorizontalAdjacency =
                  Math.abs(from.y + from.h - to.y) < 2 || Math.abs(to.y + to.h - from.y) < 2;
                if (isHorizontalAdjacency) {
                  const boundaryY = Math.abs(from.y + from.h - to.y) < 2 ? to.y : from.y;
                  const overlapLeft = Math.max(from.x, to.x);
                  const overlapRight = Math.min(from.x + from.w, to.x + to.w);
                  if (overlapRight <= overlapLeft) return null;
                  const centerX = (overlapLeft + overlapRight) / 2;
                  return (
                    <g
                      className="floorplan-door"
                      key={`${fromId}-${toId}`}
                    >
                      <rect
                        x={centerX - 24}
                        y={boundaryY - 7}
                        width="48"
                        height="14"
                        style={{ fill: doorFill }}
                      />
                      <path
                        d={`M ${centerX - 24} ${boundaryY} A 24 24 0 0 1 ${centerX} ${boundaryY + 24}`}
                      />
                      <line
                        x1={centerX - 24}
                        y1={boundaryY}
                        x2={centerX - 24}
                        y2={boundaryY + 24}
                      />
                    </g>
                  );
                }
                const isVerticalAdjacency =
                  Math.abs(from.x + from.w - to.x) < 2 || Math.abs(to.x + to.w - from.x) < 2;
                if (!isVerticalAdjacency) return null;
                const boundaryX = Math.abs(from.x + from.w - to.x) < 2 ? to.x : from.x;
                const overlapTop = Math.max(from.y, to.y);
                const overlapBottom = Math.min(from.y + from.h, to.y + to.h);
                if (overlapBottom <= overlapTop) return null;
                const centerY = (overlapTop + overlapBottom) / 2;
                return (
                  <g
                    className="floorplan-door"
                    key={`${fromId}-${toId}`}
                  >
                    <rect
                      x={boundaryX - 7}
                      y={centerY - 24}
                      width="14"
                      height="48"
                      style={{ fill: doorFill }}
                    />
                    <path
                      d={`M ${boundaryX} ${centerY - 24} A 24 24 0 0 0 ${boundaryX + 24} ${centerY}`}
                    />
                    <line
                      x1={boundaryX}
                      y1={centerY - 24}
                      x2={boundaryX + 24}
                      y2={centerY - 24}
                    />
                  </g>
                );
              })}
              <text
                className="floorplan-north"
                x="912"
                y="84"
              >
                С ↑
              </text>
              <text
                className="floorplan-caption"
                x="55"
                y="667"
              >
                {t('ПЛАН ПОМЕЩЕНИЙ · СХЕМА НЕ В МАСШТАБЕ')}
              </text>
            </svg>
          </div>
          <aside className="map-room-details">
            <span className="section-kicker">{t('ВЫБРАННОЕ ПОМЕЩЕНИЕ')}</span>
            <h3>{t(selectedRoom.name)}</h3>
            <p>{t(selectedRoom.description)}</p>
            <div className="map-detail-section">
              <b>{t('ЛЮДИ')}</b>
              {selectedRoom.personIds.length ? (
                <ul>
                  {selectedRoom.personIds
                    .map((id) => peopleById.get(id))
                    .filter(Boolean)
                    .map((person) => (
                      <li key={person.id}>
                        <span>{person.initial}</span>
                        <div>
                          <strong>{person.name}</strong>
                          <small>{t(person.role)}</small>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : (
                <small>{t('Пока никто не отмечен.')}</small>
              )}
            </div>
            <div className="map-detail-section">
              <b>{t('ИЗУЧЕННЫЕ МАТЕРИАЛЫ')}</b>
              {discoveredEvidence.length ? (
                <ul>
                  {discoveredEvidence.map((item) => (
                    <li key={item.id}>
                      <span className="map-clue-icon">{item.icon}</span>
                      <div>
                        <strong>{t(item.title)}</strong>
                        <small>{t(item.time)}</small>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <small>{t('Улики из этой комнаты появятся здесь после изучения.')}</small>
              )}
            </div>
          </aside>
        </div>
        <footer className="feature-modal-footer">
          <span>{t('Комнаты можно осматривать в любом порядке')}</span>
          <button
            className="button button-dark"
            onClick={onClose}
          >
            {t('Вернуться к делу')}
          </button>
        </footer>
      </section>
    </div>
  );
}
