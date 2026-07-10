import { createElement, useCallback, useEffect, useRef, useState, type JSX } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useTransitionSafe } from './TransitionProvider';

interface Props {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  /**
   * If set, the scramble re-fires whenever a section wipe arrives at this id.
   * Should match the enclosing <section id="...">.
   */
  sectionId?: string;
  /** Extra props passed through to the rendered element. */
  [key: string]: unknown;
}

const CHARS = '!<>-_\\/[]{}=+*^?#01ABCXYZ%$';

interface Slot {
  from: string;
  to: string;
  start: number;
  end: number;
  char: string | null;
}

/**
 * Scrambles then resolves `text` the first time it scrolls into view, and
 * again each time a wipe transition lands on `sectionId`. Falls back to plain
 * text under reduced motion.
 */
export default function DecryptText({ text, as = 'span', className, sectionId, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  const rafRef = useRef(0);
  const [html, setHtml] = useState(text);
  const reduced = usePrefersReducedMotion();
  const transition = useTransitionSafe();

  // The core scramble animation, reusable for both triggers.
  const run = useCallback(() => {
    cancelAnimationFrame(rafRef.current);

    const slots: Slot[] = [];
    for (let i = 0; i < text.length; i++) {
      const start = Math.floor(Math.random() * 30);
      const end = start + Math.floor(Math.random() * 30) + 10;
      slots.push({ from: '', to: text[i], start, end, char: null });
    }

    let frame = 0;
    const update = () => {
      let out = '';
      let complete = 0;
      for (const s of slots) {
        if (frame >= s.end) {
          complete++;
          out += s.to;
        } else if (frame >= s.start) {
          if (!s.char || Math.random() < 0.28) {
            s.char = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
          out += `<span style="color:var(--amber-dim)">${s.char}</span>`;
        } else {
          out += s.from;
        }
      }
      setHtml(out);
      if (complete !== slots.length) {
        frame++;
        rafRef.current = requestAnimationFrame(update);
      }
    };
    update();
  }, [text]);

  // First reveal: scramble once when scrolled into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) {
      setHtml(text);
      return;
    }

    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            run();
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [text, reduced, run]);

  // Re-fire when a wipe transition arrives at this section.
  useEffect(() => {
    if (reduced || !sectionId || !transition) return;
    if (transition.arrival === sectionId) run();
    // arrivalNonce ensures repeat visits to the same section re-trigger.
  }, [transition?.arrival, transition?.arrivalNonce, sectionId, reduced, run, transition]);

  const Tag = as as keyof JSX.IntrinsicElements;
  return createElement(Tag, {
    ref: ref as never,
    className,
    'data-decrypt': '',
    dangerouslySetInnerHTML: { __html: html },
    ...rest,
  });
}
