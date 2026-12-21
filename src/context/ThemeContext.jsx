import { createContext, useContext, useState, useEffect, useLayoutEffect, useCallback, useMemo } from 'react';

const ThemeContext = createContext();
const THEME_STORAGE_KEY = 'metro-theme';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
  } catch {
    // Ignore storage access errors and fall back to system preference.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyThemeToDocument = (theme) => {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.classList.toggle('dark', theme === 'dark');

  const browserThemeColor = theme === 'dark' ? '#0b0b0d' : '#ffffff';
  const appleStatusBarStyle = theme === 'dark' ? 'black-translucent' : 'default';
  const themeColorMeta = document.querySelector("meta[name='theme-color']");
  const tileColorMeta = document.querySelector("meta[name='msapplication-TileColor']");
  const appleStatusBarMeta = document.querySelector("meta[name='apple-mobile-web-app-status-bar-style']");

  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', browserThemeColor);
  }

  if (tileColorMeta) {
    tileColorMeta.setAttribute('content', browserThemeColor);
  }

  if (appleStatusBarMeta) {
    appleStatusBarMeta.setAttribute('content', appleStatusBarStyle);
  }
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Always start on 'light' for SSR hydration parity; switch synchronously before paint.
  const [theme, setTheme] = useState('light');
  const [isHydrated, setIsHydrated] = useState(false);

  useLayoutEffect(() => {
    const preferred = getInitialTheme();
    setTheme(preferred);
    applyThemeToDocument(preferred);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    applyThemeToDocument(theme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors (private browsing, strict settings, etc.).
    }
  }, [theme, isHydrated]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let hasSavedPreference = false;
    try {
      hasSavedPreference = !!window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      hasSavedPreference = false;
    }

    if (hasSavedPreference) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (event) => {
      setTheme(event.matches ? 'dark' : 'light');
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    }

    mediaQuery.addListener(handleSystemThemeChange);
    return () => mediaQuery.removeListener(handleSystemThemeChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const contextValue = useMemo(
    () => ({ theme, isDark: theme === 'dark', toggleTheme }),
    [theme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
