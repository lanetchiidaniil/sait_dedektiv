import { useEffect, useRef } from 'react';

/** Кольцо курсора и короткая вспышка при нажатии на интерактивных экранах. */
export default function CursorEffect() {
  const cursorRef = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    let rippleTimer;
    let frame = 0;

    const move = (event) => {
      const x = event.clientX;
      const y = event.clientY;
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        frame = 0;
      });
      cursor.classList.add('cursor-visible');
    };
    const down = (event) => {
      if (event.pointerType === 'touch') return;
      if (event.button !== 0) return;
      move(event);
      cursor.classList.add('cursor-pressed');
      cursor.classList.remove('cursor-clicked');
      void cursor.offsetWidth;
      cursor.classList.add('cursor-clicked');
      window.clearTimeout(rippleTimer);
      rippleTimer = window.setTimeout(() => cursor.classList.remove('cursor-clicked'), 760);
    };
    const up = (event) => {
      if (event.pointerType !== 'touch') cursor.classList.remove('cursor-pressed');
    };
    const leave = () => {
      cursor.classList.remove('cursor-visible', 'cursor-pressed');
    };

    window.addEventListener('pointermove', move, { passive: true });
    // Native HTML drag suppresses pointermove in many browsers; follow drag events too.
    window.addEventListener('drag', move, { passive: true });
    window.addEventListener('dragover', move, { passive: true });
    window.addEventListener('wheel', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('pointercancel', up, { passive: true });
    document.addEventListener('mouseleave', leave);
    window.addEventListener('blur', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('drag', move);
      window.removeEventListener('dragover', move);
      window.removeEventListener('wheel', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      document.removeEventListener('mouseleave', leave);
      window.removeEventListener('blur', leave);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(rippleTimer);
    };
  }, []);

  return (
    <div
      className="cursor-effect"
      ref={cursorRef}
      aria-hidden="true"
    >
      <span className="cursor-halo" />
      <span className="cursor-core" />
      <svg
        className="cursor-pointer"
        viewBox="0 0 24 30"
        aria-hidden="true"
      >
        <path d="M1 1v25l7-7 5 10 4-2-5-10h10L1 1Z" />
      </svg>
    </div>
  );
}
