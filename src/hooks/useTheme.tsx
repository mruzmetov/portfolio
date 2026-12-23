import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from 'react';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'mr-theme';

type ThemeContextValue = { theme: Theme; toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextValue | null>(null);

/*
 * Mavzuning yagona manbasi — <html data-theme>. Uni React yuklanishidan oldin index.html dagi inline skript qo'yadi:
 * sukut — yorug', qorong'i faqat foydalanuvchi o'zi tanlagan bo'lsa (localStorage). Tizim mavzusiga qaralmaydi.
 */
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getTheme = (): Theme => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
const getServerTheme = (): Theme => 'light';

/**
 * Mavzuni bir zumda va izchil almashtiradi. Almashish kadrida barcha CSS o'tishlari (transition)
 * `.theme-switching` klassi bilan o'chiriladi — aks holda har xil elementlar ranglarni turli tezlikda
 * almashtirib, bir soniyacha aralash holat (yorug' fon + oq matn) ko'rinadi.
 */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add('theme-switching');
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  // getComputedStyle — yangi ranglarni o'tishlarsiz darhol hisoblashga majburlaydi
  const bg = getComputedStyle(root).getPropertyValue('--c-bg').trim();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && bg) meta.setAttribute('content', bg);
  void document.body.offsetHeight;
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => root.classList.remove('theme-switching'));
  });
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // localStorage yopiq bo'lsa, tanlov shu sahifa yopilguncha saqlanadi
  }
  listeners.forEach((listener) => listener());
}

const toggleTheme = () => applyTheme(getTheme() === 'dark' ? 'light' : 'dark');

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme ThemeProvider ichida ishlatilishi kerak');
  return ctx;
}
