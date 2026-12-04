import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Locale = 'zh' | 'en';
export type Theme = 'light' | 'dark';

interface AppContextValue {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (zh: string, en: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

const read = <T extends string>(key: string, fallback: T): T => {
  try {
    return (localStorage.getItem(key) as T) || fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => read<Locale>('acme-locale', 'zh'));
  const [theme, setThemeState] = useState<Theme>(() => read<Theme>('acme-theme', 'light'));

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    try {
      localStorage.setItem('acme-locale', locale);
    } catch {
      /* storage is optional */
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('acme-theme', theme);
    } catch {
      /* storage is optional */
    }
  }, [theme]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((current) => (current === 'light' ? 'dark' : 'light')),
    [],
  );
  const t = useCallback((zh: string, en: string) => (locale === 'zh' ? zh : en), [locale]);

  const value = useMemo(
    () => ({ locale, theme, setLocale, setTheme, toggleTheme, t }),
    [locale, theme, setLocale, setTheme, toggleTheme, t],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
