import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'paper' | 'ink';

const THEME_STORAGE_KEY = 'zhou-theme';

function readInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'paper' || attr === 'ink') {
      return attr;
    }
  }
  return 'paper';
}

/**
 * Manages the active Paper/Ink editorial theme and synchronizes it to
 * both the root `data-theme` attribute and `localStorage`.
 */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'paper' ? 'ink' : 'paper'));
  }, []);

  return { theme, toggleTheme };
}
