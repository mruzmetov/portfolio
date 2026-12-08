import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'mr-theme';

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * index.html dagi inline skript qo'ygan boshlang'ich mavzuni o'qiydi.
 * Sukut — doim qorong'i: tizim mavzusi (prefers-color-scheme) hisobga olinmaydi,
 * faqat foydalanuvchining localStorage'dagi tanlovi.
 */
function readInitialTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

/**
 * Mavzuni bir zumda va izchil almashtiradi. Almashish kadrida barcha CSS o'tishlari (transition)
 * `.theme-switching` klassi bilan o'chiriladi — aks holda har xil elementlar ranglarni turli tezlikda
 * almashtirib, bir soniyacha aralash holat (yorug' fon + oq matn) ko'rinadi.
 */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const changed = root.getAttribute('data-theme') !== theme;
  if (changed) root.classList.add('theme-switching');
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  // getComputedStyle — yangi ranglarni o'tishlarsiz darhol hisoblashga majburlaydi
  const bg = getComputedStyle(root).getPropertyValue('--c-bg').trim();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && bg) meta.setAttribute('content', bg);
  if (changed) {
    void document.body.offsetHeight;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  // useLayoutEffect: DOM'dagi mavzu React yangilagan elementlar (masalan, ikon, canvas) bilan bir kadrda almashadi
  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage yopiq bo'lsa ham mavzu React holatida saqlanadi
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme ThemeProvider ichida ishlatilishi kerak');
  return ctx;
}
