import { useMediaQuery } from './useMediaQuery';

/**
 * Foydalanuvchi harakatni kamaytirishni so'raganmi.
 * framer-motion'dagi shu nomli hook o'rniga: bunisi birinchi renderda serverdagi HTML bilan bir xil (false) qaytaradi,
 * shuning uchun tayyor HTML'ga ulanishda (hydration) nomuvofiqlik bo'lmaydi.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
