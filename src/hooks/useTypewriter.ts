import { useEffect, useState } from 'react';

interface Options {
  typeSpeed?: number;
  back?: number;
  hold?: number;
  enabled?: boolean;
}

/**
 * Cycles through `phrases`, typing and deleting each one.
 * Returns the current visible substring. Respects an `enabled` gate
 * so callers can wait for the loader to finish first.
 */
export function useTypewriter(
  phrases: string[],
  { typeSpeed = 55, back = 28, hold = 1400, enabled = true }: Options = {},
) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!enabled || phrases.length === 0) return;

    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const full = phrases[phrase];

      if (!deleting) {
        char++;
        if (char > full.length) {
          deleting = true;
          timer = setTimeout(step, hold);
          return;
        }
      } else {
        char--;
        if (char < 0) {
          deleting = false;
          phrase = (phrase + 1) % phrases.length;
          char = 0;
        }
      }

      setText(full.slice(0, Math.max(0, char)));
      timer = setTimeout(step, deleting ? back : typeSpeed);
    };

    step();
    return () => clearTimeout(timer);
  }, [phrases, typeSpeed, back, hold, enabled]);

  return text;
}
