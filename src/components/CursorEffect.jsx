import { useEffect, useRef } from 'react';

/** Кольцо курсора и короткая вспышка при нажатии на интерактивных экранах. */
export default function CursorEffect() {
  const cursorRef = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    let pressTimer;
    let rippleTimer;

    const move = (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add('cursor-visible');
    };
    const down = (event) => {
      if (event.pointerType === 'touch') return;
      move(event);
      cursor.classList.add('cursor-pressed');
      cursor.classList.remove('cursor-clicked');
      void cursor.offsetWidth;
      cursor.classList.add('cursor-clicked');
      window.clearTimeout(pressTimer);
      window.clearTimeout(rippleTimer);
      pressTimer = window.setTimeout(() => cursor.classList.remove('cursor-pressed'), 240);
      rippleTimer = window.setTimeout(() => cursor.classList.remove('cursor-clicked'), 760);
    };
    const up = () => cursor.classList.remove('cursor-pressed');
    const leave = () => cursor.classList.remove('cursor-visible');

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down, { passive: true });
    window.addEventListener('mouseup', up, { passive: true });
    document.addEventListener('mouseleave', leave);
    window.addEventListener('blur', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
      window.removeEventListener('blur', leave);
      window.clearTimeout(pressTimer);
      window.clearTimeout(rippleTimer);
    };
  }, []);

  return <div className="cursor-effect" ref={cursorRef} aria-hidden="true"><span className="cursor-halo" /><span className="cursor-core" /></div>;
}
