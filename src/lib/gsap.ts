import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Serverda (tayyor HTML yasalayotganda) animatsiya yo'q, plaginlarga esa brauzer kerak
if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
  // power4.out — CSS'dagi --ease-out-expo ning o'zi: GSAP va CSS animatsiyalari bir xil tuyuladi
  gsap.defaults({ ease: 'power4.out', duration: 0.8 });
  // Kartada rasm yoki ro'yxat bo'lmasligi mumkin (useReveal) — bu xato emas, konsolga yozilmasin
  gsap.config({ nullTargetWarn: false });
}

/**
 * ScrollTrigger nuqtasi: elementning boshi (yoki oxiri) ekran balandligining shu ulushiga yetganda.
 * Oddiy 'top 90%' o'rniga ishlatiladi: ochilishini kutayotgan karta pastga surilgan (transform) turadi,
 * offsetTop esa uning asl joyini beradi. Sahifa oxiridagi element ham albatta yetib boradi (maxScroll).
 */
export function reaches(share: number, edge: 'top' | 'bottom' = 'top') {
  return ({ trigger }: ScrollTrigger) => {
    let el = trigger as HTMLElement | null;
    let y = edge === 'bottom' ? el!.offsetHeight : 0;
    for (; el; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
    return Math.min(y - window.innerHeight * share, ScrollTrigger.maxScroll(window));
  };
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
