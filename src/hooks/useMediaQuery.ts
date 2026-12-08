import { useCallback, useSyncExternalStore } from 'react';

/** CSS media query holatini kuzatadi. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    [query],
  );
  const getSnapshot = () => window.matchMedia(query).matches;
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export const MOBILE_QUERY = '(max-width: 767.98px)';
export const TABLET_UP_QUERY = '(min-width: 768px)';
export const DESKTOP_QUERY = '(min-width: 1024px)';
/** Aniq pointer (sichqoncha) va hover imkoniyati */
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
/** Tilt va 60fps constellation: ≥1024 va aniq pointer */
export const DESKTOP_FINE_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 1024px)';
