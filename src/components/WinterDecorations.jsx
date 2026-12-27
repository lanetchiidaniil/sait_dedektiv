import { useRef, useState } from 'react';

const lightColors = ['#f05a55', '#f1d34b', '#57d596', '#a970e8', '#55a9f5', '#ef78c5'];

export function WinterPullSwitch({ enabled, onToggle, t }) {
  const startY = useRef(null);
  const suppressClick = useRef(false);
  const returnTimer = useRef(null);
  const [pullDistance, setPullDistance] = useState(0);
  const label = t(enabled ? 'Выключить зимнее оформление' : 'Включить зимнее оформление');

  const releaseAfterBeat = () => {
    window.clearTimeout(returnTimer.current);
    returnTimer.current = window.setTimeout(() => setPullDistance(0), 130);
  };

  const endPull = (event) => {
    if (startY.current === null) return;
    const distance = Math.max(0, event.clientY - startY.current);
    startY.current = null;
    if (distance >= 20) {
      suppressClick.current = true;
      setPullDistance(Math.min(54, Math.max(34, distance)));
      onToggle();
      releaseAfterBeat();
    } else {
      setPullDistance(0);
    }
  };

  return (
    <button
      className={`winter-pull-switch${enabled ? ' is-on' : ''}`}
      type="button"
      aria-label={label}
      aria-pressed={enabled}
      title={label}
      style={{ '--pull-distance': `${pullDistance}px` }}
      onPointerDown={(event) => {
        startY.current = event.clientY;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (startY.current !== null) {
          setPullDistance(Math.min(54, Math.max(0, event.clientY - startY.current)));
        }
      }}
      onPointerUp={endPull}
      onPointerCancel={() => {
        startY.current = null;
        setPullDistance(0);
      }}
      onClick={(event) => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        // Pointer users pull the cord; keyboard users can activate the button.
        if (event.detail !== 0) return;
        setPullDistance(38);
        onToggle();
        releaseAfterBeat();
      }}
    >
      <span className="winter-pull-cord" />
      <span className="winter-pull-handle" />
      <span className="sr-only">{label}</span>
    </button>
  );
}

export default function WinterEffects({ enabled, snowing }) {
  if (!enabled) return null;
  const bulbCount = 22;
  const flakesPerSide = 24;

  return (
    <>
      <div
        className="winter-lights"
        aria-hidden="true"
      >
        <svg
          className="winter-light-wire"
          viewBox="0 0 1000 20"
          preserveAspectRatio="none"
        >
          <path d="M0 2 Q125 15 250 10 T500 12 T750 10 T1000 2" />
        </svg>
        {Array.from({ length: bulbCount }, (_, index) => (
          <span
            className="winter-bulb"
            key={index}
            style={{
              left: `${((index + 0.5) / bulbCount) * 100}%`,
              top: `${1 + 6 * (1 - Math.abs((index / (bulbCount - 1)) * 2 - 1))}px`,
              '--bulb-color': lightColors[index % lightColors.length],
              animationDelay: `${-(index % 6) * 0.28}s`,
            }}
          />
        ))}
      </div>
      {snowing && (
        <div
          className="winter-snow"
          aria-hidden="true"
        >
          {['left', 'right'].map((side) => (
            <div
              className={`winter-snow-edge ${side}`}
              key={side}
            >
              {Array.from({ length: flakesPerSide }, (_, index) => (
                <span
                  className="winter-flake"
                  key={index}
                  style={{
                    left: `${(index * 37 + (side === 'right' ? 19 : 0)) % 100}%`,
                    '--flake-position': `${(index * 29) % 100}vh`,
                    animationDelay: `${-((index * 2.3) % 16)}s`,
                    animationDuration: `${10 + ((index * 7) % 9)}s`,
                    '--flake-size': `${3 + (index % 3)}px`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
