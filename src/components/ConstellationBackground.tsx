import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Particle {
  x: number; y: number; vx: number; vy: number; r: number;
}

const LINK = 130;

/** Full-viewport canvas of drifting nodes linked by lines, reactive to the cursor. */
export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let parts: Particle[] = [];
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.width = window.innerWidth * dpr;
      h = cv.height = window.innerHeight * dpr;
      cv.style.width = window.innerWidth + 'px';
      cv.style.height = window.innerHeight + 'px';
      const count = Math.min(110, Math.floor((window.innerWidth * window.innerHeight) / 14000));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25 * dpr,
        vy: (Math.random() - 0.5) * 0.25 * dpr,
        r: (Math.random() * 1.4 + 0.4) * dpr,
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const link = LINK * dpr;

      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 160 * dpr && md > 0) {
          const f = (160 * dpr - md) / (160 * dpr);
          p.x += (mdx / md) * f * 2.4;
          p.y += (mdy / md) * f * 2.4;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'oklch(82% 0.15 78 / 0.55)';
        ctx.fill();
      }

      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            const o = (1 - d / link) * 0.5;
            ctx.strokeStyle = `oklch(70% 0.13 72 / ${o.toFixed(3)})`;
            ctx.lineWidth = dpr * 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(parts[i].x - mouse.x, parts[i].y - mouse.y);
        if (dm < link * 1.4) {
          const o = (1 - dm / (link * 1.4)) * 0.6;
          ctx.strokeStyle = `oklch(82% 0.15 78 / ${o.toFixed(3)})`;
          ctx.lineWidth = dpr * 0.7;
          ctx.beginPath();
          ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; };
    const onOut = () => { mouse.x = -9999; mouse.y = -9999; };

    size();
    window.addEventListener('resize', size);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onOut);

    if (reduced) {
      tick();               // draw a single static frame
      cancelAnimationFrame(raf);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onOut);
    };
  }, [reduced]);

  return <canvas id="constellation" ref={canvasRef} aria-hidden="true" />;
}
