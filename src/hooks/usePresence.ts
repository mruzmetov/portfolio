import { useCallback, useState } from 'react';

/**
 * Yopilish animatsiyasi uchun: `value` null bo'lgandan keyin ham oxirgi qiymat DOM'da turaveradi (`leaving`).
 * Animatsiya tugagach `remove()` chaqiriladi va element olib tashlanadi.
 */
export function usePresence<T>(value: T | null) {
  const [shown, setShown] = useState(value);
  if (value !== null && value !== shown) setShown(value);
  const remove = useCallback(() => setShown(null), []);
  return { shown, leaving: value === null && shown !== null, remove };
}
