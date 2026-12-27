import type Lenis from 'lenis';
import { prefersReducedMotion } from './utils';

/** Silliq scroll (SmoothScroll.tsx). Telefonda va harakat kamaytirilganda yo'q — brauzerning o'zi aylantiradi. */
let lenis: Lenis | null = null;
let held = false;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
  if (held) lenis?.stop();
}

/** Menyu yoki galereya rasmi ochiq turganda ostidagi sahifa g'ildirak bilan ham aylanmaydi */
export function holdScroll(hold: boolean) {
  held = hold;
  if (hold) lenis?.stop();
  else lenis?.start();
}

/** Uzoqdagi bo'limga ham ko'pi bilan 1.6 soniyada yetib boradi */
const travelTime = (distance: number) => Math.min(1.6, Math.max(0.9, Math.abs(distance) / 3000));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Elementga (`null` — sahifa boshiga) o'tadi. Harakat kamaytirilganda har doim darhol. */
export function scrollToTarget(target: HTMLElement | null, smooth: boolean) {
  const animate = smooth && !prefersReducedMotion();
  if (animate && lenis) {
    lenis.resize();
    const distance = target ? target.getBoundingClientRect().top : window.scrollY;
    lenis.scrollTo(target ?? 0, { duration: travelTime(distance), easing: easeInOut });
    return;
  }
  // G'ildirakdan qolgan inersiya yangi joydan davom etib ketmasin
  lenis?.reset();
  const behavior: ScrollBehavior = animate ? 'smooth' : 'instant';
  if (target) target.scrollIntoView({ behavior, block: 'start' });
  else window.scrollTo({ top: 0, behavior });
}

/** Saqlangan joyga darhol qaytadi (brauzer "Orqaga") */
export function restoreScroll(top: number) {
  lenis?.reset();
  window.scrollTo({ top, behavior: 'instant' });
}
