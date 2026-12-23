import { useEffect, useLayoutEffect, type RefObject } from 'react';
import { prefersReducedMotion } from '../lib/utils';

const STAGGER_MS = 60;
const MAX_DELAY_MS = 360;
/** Eng uzun ichki animatsiya (ko'nikma chiplari) ham tugaydigan vaqt */
const CLEANUP_MS = 1500;

/** Sahifa birinchi marta ochilyaptimi (tayyor HTML allaqachon ekranda) */
let firstLoad = true;

/** Ilova birinchi marta chizilgach chaqiriladi (App.tsx) */
export function useMarkLoaded() {
  useEffect(() => {
    firstLoad = false;
  }, []);
}

/**
 * Elementlarni scroll qilinganda navbat bilan ochadi (uslubi index.css dagi [data-reveal]).
 * Tayyor HTML'da hamma narsa ko'rinib turadi: JavaScript yuklanmasa ham sahifa o'qiladi.
 * Yashirish faqat shu yerda, brauzerda va ekrandan pastdagi elementlar uchun qo'yiladi.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, selector = ':scope > *', enabled = true) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !enabled || prefersReducedMotion()) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
      // Birinchi ochilishda ekranda turgan narsani yashirmaymiz — miltillab ketadi
      (el) => !firstLoad || el.getBoundingClientRect().top > window.innerHeight,
    );
    if (items.length === 0) return;
    items.forEach((el) => el.setAttribute('data-reveal', 'pending'));

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => items.indexOf(entry.target as HTMLElement));
        if (visible.length === 0) return;
        // Tez aylantirilganda kuzatuvchi ulgurmagan, yuqorida qolgan elementlar ham ochiladi
        items
          .slice(0, Math.max(...visible) + 1)
          .filter((el) => el.getAttribute('data-reveal') === 'pending')
          .forEach((el, i) => {
            const delay = Math.min(i * STAGGER_MS, MAX_DELAY_MS);
            observer.unobserve(el);
            el.style.setProperty('--reveal-delay', `${delay}ms`);
            el.setAttribute('data-reveal', 'in');
            timers.push(window.setTimeout(() => clear(el), delay + CLEANUP_MS));
          });
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    const clear = (el: HTMLElement) => {
      el.removeAttribute('data-reveal');
      el.style.removeProperty('--reveal-delay');
    };
    items.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      items.forEach(clear);
    };
  }, [ref, selector, enabled]);
}
