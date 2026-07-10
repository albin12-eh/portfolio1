import { useEffect, useRef } from 'react';

/**
 * A two-part custom cursor: an instant dot and a lagging ring.
 * The ring swells (`.hot`) over interactive elements. Hidden on touch.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      raf = requestAnimationFrame(loop);
    };

    const hot = () => ring.classList.add('hot');
    const cool = () => ring.classList.remove('hot');
    const targets = document.querySelectorAll('a, button, [data-hot]');
    targets.forEach((el) => {
      el.addEventListener('mouseenter', hot);
      el.addEventListener('mouseleave', cool);
    });

    window.addEventListener('mousemove', onMove);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      targets.forEach((el) => {
        el.removeEventListener('mouseenter', hot);
        el.removeEventListener('mouseleave', cool);
      });
    };
  }, []);

  return (
    <>
      <div className="cur-ring" ref={ringRef} aria-hidden="true" />
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
