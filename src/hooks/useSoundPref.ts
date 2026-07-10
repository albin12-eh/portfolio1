import { useCallback, useEffect, useState } from 'react';

const KEY = 'aj-sound-muted';

/**
 * Persists the user's sound on/off choice in localStorage.
 * Defaults to muted so nothing plays until the user opts in (respects
 * the "no surprise audio" expectation).
 */
export function useSoundPref() {
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved !== null) setMuted(saved === '1');
    } catch {
      /* localStorage unavailable; keep default */
    }
  }, []);

  const toggle = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      try {
        localStorage.setItem(KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { muted, toggle };
}
