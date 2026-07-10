import { useCallback, useEffect, useState } from 'react';

const KEY = 'aj-theme';
type Theme = 'dark' | 'light';

export function useThemePref() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved);
        return;
      }
    } catch {
      /* localStorage unavailable; keep default */
    }

    const root = document.documentElement;
    root.dataset.theme = 'dark';
    root.style.colorScheme = 'dark';
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggle };
}
