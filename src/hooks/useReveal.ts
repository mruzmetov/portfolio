import { useEffect, type RefObject } from 'react';
import { gsap, reaches, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap';
import { prefersReducedMotion } from '../lib/utils';

type Target = RefObject<HTMLElement | null>;

/** Sahifa birinchi marta ochilyaptimi (tayyor HTML allaqachon ekranda) */
let firstLoad = true;

/** Ilova birinchi marta chizilgach chaqiriladi (App.tsx) */
export function useMarkLoaded() {
  useEffect(() => {
    firstLoad = false;
  }, []);
}

/**
 * Elementni scroll animatsiyasi uchun yashirish mumkinmi.
 * Tayyor HTML'da hamma narsa ko'rinib turadi: JavaScript yuklanmasa ham sahifa o'qiladi.
 * Birinchi ochilishda ekranda turgan narsa ham yashirilmaydi — miltillab ketadi.
 */
export function canReveal(el: Element): boolean {
  return !prefersReducedMotion() && (!firstLoad || el.getBoundingClientRect().top > window.innerHeight);
}

/** Sahifa pastdan ochilgan (bo'lim havolasi, "Orqaga") yoki tez o'tib ketilgan: element tepada qolgan, uni hech kim ko'rmaydi */
const isPassed = (el: Element) => el.getBoundingClientRect().bottom < 0;

// willChange — animatsiya paytida element alohida qatlamda: brauzer uni har kadrda qaytadan chizmaydi
const HIDDEN = { opacity: 0, y: 56, scale: 0.97 };
const MOVING = { willChange: 'transform, opacity' };
const CLEAR = 'opacity,transform,willChange';

/**
 * Kartalar scroll qilinganda navbat bilan pastdan ko'tariladi. Karta ichida:
 * rasm yaqindan o'z o'lchamiga qaytadi, [data-stagger] ro'yxat qatorlari ortidan bittalab chiqadi.
 * [data-reveal] — hali yashirin (chop etishda ochiq bo'lsin, index.css).
 */
export function useReveal(ref: Target, selector = ':scope > *', enabled = true) {
  useGSAP(
    (_, contextSafe) => {
      const root = ref.current;
      if (!root || !enabled) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(canReveal);
      if (items.length === 0) return;

      const show = contextSafe!((entered: Element[]) => {
        const passed = entered.filter(isPassed);
        const cards = entered.filter((el) => !passed.includes(el));
        const within = (inner: string) => cards.map((el) => Array.from(el.querySelectorAll(inner)));
        const images = within('.media-zoom');
        const rows = within('[data-stagger] > *');

        // Avval hammasini bir yo'la tayyorlaymiz, keyin harakatga keltiramiz: brauzer joylashuvni bir marta hisoblaydi
        entered.forEach((el) => el.removeAttribute('data-reveal'));
        gsap.set(passed, { clearProps: CLEAR });
        gsap.set(cards, MOVING);
        gsap.set(images.flat(), { scale: 1.2, willChange: 'transform' });
        gsap.set(rows.flat(), { opacity: 0, y: 16, ...MOVING });

        const timeline = gsap.timeline();
        cards.forEach((card, i) => {
          const at = i * 0.09;
          timeline
            .to(card, { opacity: 1, y: 0, scale: 1, duration: 1, clearProps: CLEAR }, at)
            .to(images[i], { scale: 1, duration: 1.5, ease: 'power3.out', clearProps: CLEAR }, at)
            .to(rows[i], { opacity: 1, y: 0, duration: 0.7, stagger: 0.04, clearProps: CLEAR }, at + 0.2);
        });
      });

      gsap.set(items, { ...HIDDEN, attr: { 'data-reveal': '' } });
      ScrollTrigger.batch(items, { start: reaches(0.92), once: true, onEnter: show });
    },
    { dependencies: [selector, enabled], revertOnUpdate: true },
  );
}

/** Sarlavha qatorlari niqob ichidan bittalab ko'tariladi. Oxirida matn asl holiga qaytadi. */
export function useTitleReveal(ref: Target, enabled = true) {
  useGSAP(
    (_, contextSafe) => {
      const title = ref.current;
      if (!title || !enabled || !canReveal(title)) return;

      gsap.set(title, { opacity: 0, attr: { 'data-reveal': '' } });
      ScrollTrigger.create({
        trigger: title,
        start: reaches(0.9),
        once: true,
        onEnter: contextSafe!(() => {
          title.removeAttribute('data-reveal');
          gsap.set(title, { clearProps: 'opacity' });
          if (isPassed(title)) return;
          const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
          gsap.from(split.lines, { yPercent: 115, duration: 1.1, stagger: 0.12, onComplete: () => split.revert() });
        }),
      });
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );
}

/** Matn so'zlari scroll bilan birga, o'qish tartibida yorishadi. Oxiriga yetgach matn asl holiga qaytadi. */
export function useTextLight(ref: Target) {
  useGSAP(() => {
    const text = ref.current;
    if (!text || !canReveal(text) || isPassed(text)) return;

    // span va aria: 'none' — ekran o'quvchi matnni so'zma-so'z emas, yaxlit o'qiydi
    const split = SplitText.create(text, { type: 'words', tag: 'span', wordsClass: 'light-word', aria: 'none' });
    gsap.fromTo(
      split.words,
      { opacity: 0.2 },
      {
        opacity: 1,
        duration: 0.4,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: {
          trigger: text,
          start: reaches(0.82),
          end: reaches(0.62, 'bottom'),
          scrub: 0.4,
          onLeave: (self) => {
            // Animatsiyaning o'zi tirik qoladi: oxirgi so'zlar ham silliq yorishib oladi
            self.kill(false, true);
            gsap.delayedCall(0.5, () => split.revert());
          },
        },
      },
    );
  });
}

/** Katta rasm sahifadan sekinroq siljiydi va biroz yaqinlashadi (ramkada bo'sh joy ochilmaydi) */
export function useParallax(ref: Target, enabled: boolean) {
  useGSAP(
    () => {
      const image = ref.current;
      if (!image || !enabled || prefersReducedMotion()) return;
      gsap.fromTo(
        image,
        { yPercent: 0, scale: 1, willChange: 'transform' },
        {
          yPercent: 7,
          scale: 1.15,
          ease: 'none',
          // clamp: birinchi ekrandagi rasm sahifa boshida tayyor HTML'dagidek turadi
          scrollTrigger: { trigger: image.parentElement, start: 'clamp(top bottom)', end: 'bottom top', scrub: true },
        },
      );
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );
}
