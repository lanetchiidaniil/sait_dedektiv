import { useRef } from 'react';

export default function AdminFloorPlan({ rooms, selectedId, onSelect, onChange }) {
  const svg = useRef(null);
  const drag = useRef(null);
  const point = (event) => {
    const p = svg.current.createSVGPoint();
    p.x = event.clientX;
    p.y = event.clientY;
    return p.matrixTransform(svg.current.getScreenCTM().inverse());
  };
  const start = (event, room, resize) => {
    event.stopPropagation();
    const p = point(event);
    drag.current = { id: room.id, x: p.x, y: p.y, plan: { ...room.plan }, resize };
    onSelect(room.id);
    svg.current.setPointerCapture(event.pointerId);
  };
  const move = (event) => {
    if (!drag.current) return;
    const p = point(event);
    const { id, x, y, plan, resize } = drag.current;
    const dx = Math.round(p.x - x),
      dy = Math.round(p.y - y);
    const next = resize
      ? {
          ...plan,
          w: Math.max(45, Math.min(1000 - plan.x, plan.w + dx)),
          h: Math.max(40, Math.min(700 - plan.y, plan.h + dy)),
        }
      : {
          ...plan,
          x: Math.max(0, Math.min(1000 - plan.w, plan.x + dx)),
          y: Math.max(0, Math.min(700 - plan.h, plan.y + dy)),
        };
    const others = rooms.filter((room) => room.id !== id).map((room) => room.plan);
    const snap = (value, candidates) =>
      candidates.reduce(
        (best, candidate) =>
          Math.abs(candidate - value) < Math.abs(best - value) && Math.abs(candidate - value) <= 14
            ? candidate
            : best,
        value + 15,
      );
    // Snap edges to nearby room edges so doors can share a wall.
    const snapEdge = (value, candidates) => {
      const nearest = snap(value, candidates);
      return Math.abs(nearest - value) <= 14 ? nearest : value;
    };
    const xs = others.flatMap((p) => [p.x, p.x + p.w]);
    const ys = others.flatMap((p) => [p.y, p.y + p.h]);
    if (resize) {
      const right = snapEdge(next.x + next.w, xs),
        bottom = snapEdge(next.y + next.h, ys);
      if (right - next.x >= 45) next.w = right - next.x;
      if (bottom - next.y >= 40) next.h = bottom - next.y;
    } else {
      const x = snapEdge(next.x, [...xs, ...xs.map((edge) => edge - next.w)]);
      const y = snapEdge(next.y, [...ys, ...ys.map((edge) => edge - next.h)]);
      next.x = Math.max(0, Math.min(1000 - next.w, x));
      next.y = Math.max(0, Math.min(700 - next.h, y));
    }
    onChange(id, next);
  };
  return (
    <svg
      ref={svg}
      className="admin-plan"
      viewBox="0 0 1000 700"
      aria-label="Редактор плана помещений"
      onPointerMove={move}
      onPointerUp={() => {
        drag.current = null;
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
    >
      {rooms.map((room) => (
        <g key={room.id}>
          <rect
            className={'admin-plan-room' + (room.id === selectedId ? ' selected' : '')}
            {...{ x: room.plan.x, y: room.plan.y, width: room.plan.w, height: room.plan.h }}
            onPointerDown={(event) => start(event, room, false)}
          />
          <text
            x={room.plan.x + 8}
            y={room.plan.y + 24}
            fontSize="19"
            fill="#30382f"
            pointerEvents="none"
          >
            {room.name || 'Комната'}
          </text>
          {room.id === selectedId && (
            <rect
              className="admin-plan-handle"
              x={room.plan.x + room.plan.w - 18}
              y={room.plan.y + room.plan.h - 18}
              width="18"
              height="18"
              onPointerDown={(event) => start(event, room, true)}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
