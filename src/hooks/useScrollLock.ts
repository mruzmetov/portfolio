import { useLayoutEffect } from 'react';
import { holdScroll } from '../lib/scroll';

let locks = 0;
const waiting = new Set<() => void>();

/**
 * Sahifa scroll bloki bo'shagach funksiyani chaqiradi (blok bo'lmasa — darhol).
 * Qaytgan funksiya kutishni bekor qiladi.
 */
export function whenScrollUnlocked(callback: () => void): () => void {
  if (locks === 0) {
    callback();
    return () => {};
  }
  waiting.add(callback);
  return () => {
    waiting.delete(callback);
  };
}

/**
 * Faol bo'lganda sahifa scroll'ini bloklaydi (mobil menyu uchun).
 * useLayoutEffect: blok yopilish commit'ining o'zida, boshqa komponentlar (ScrollManager)
 * scroll qilishidan oldin bo'shaydi.
 */
export function useScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const body = document.body;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPadding: body.style.paddingRight,
    };
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    locks += 1;
    holdScroll(true);

    return () => {
      html.style.overflow = prev.htmlOverflow;
      body.style.overflow = prev.bodyOverflow;
      body.style.paddingRight = prev.bodyPadding;
      locks -= 1;
      if (locks > 0) return;
      holdScroll(false);
      const callbacks = Array.from(waiting);
      waiting.clear();
      callbacks.forEach((callback) => callback());
    };
  }, [locked]);
}
