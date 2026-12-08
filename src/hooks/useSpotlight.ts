import { useEffect, type RefObject } from 'react';

const FINE = '(hover: hover) and (pointer: fine)';

/**
 * Bento grid uchun spotlight: gridda bitta `pointermove` tinglovchi (rAF bilan cheklangan, React state'siz).
 * Har bir `[data-bento-card]` ga lokal `--mx` / `--my` (px), gridning o'ziga `--spot-on: 1` qo'yadi;
 * `pointerleave` da `--spot-on` 0 ga qaytadi. Nur kursor yaqinidagi qo'shni kartalar chegarasiga ham tushadi.
 * Faqat sichqoncha (aniq pointer) bilan ishlaydi — touch qurilmalarda hover effekti yo'q.
 */
export function useSpotlight(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const grid = ref.current;
    if (!grid || !enabled) return;
    const mq = window.matchMedia(FINE);

    let frame = 0;
    let x = 0;
    let y = 0;
    let on = false;
    let cards: HTMLElement[] = [];

    const update = () => {
      frame = 0;
      // Avval hamma o'lchamlarni o'qiymiz, keyin yozamiz (layout thrashing bo'lmasin)
      const rects = cards.map((card) => card.getBoundingClientRect());
      for (let i = 0; i < cards.length; i += 1) {
        cards[i].style.setProperty('--mx', `${Math.round(x - rects[i].left)}px`);
        cards[i].style.setProperty('--my', `${Math.round(y - rects[i].top)}px`);
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const activate = () => {
      cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-bento-card]'));
      grid.style.setProperty('--spot-on', '1');
      on = true;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !mq.matches) return;
      if (!on) activate();
      x = event.clientX;
      y = event.clientY;
      schedule();
    };

    const onLeave = () => {
      on = false;
      grid.style.setProperty('--spot-on', '0');
    };

    // Sichqoncha qimirlamasa ham scroll paytida kartalar kursorga nisbatan siljiydi
    const onScroll = () => {
      if (on) schedule();
    };

    grid.addEventListener('pointermove', onMove, { passive: true });
    grid.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      grid.removeEventListener('pointermove', onMove);
      grid.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      grid.style.removeProperty('--spot-on');
    };
  }, [ref, enabled]);
}
