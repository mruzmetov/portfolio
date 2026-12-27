import type Lenis from 'lenis';
import { useEffect } from 'react';
import { FINE_POINTER_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ScrollTrigger } from '../../lib/gsap';
import { setLenis } from '../../lib/scroll';

/**
 * Sichqoncha g'ildiragi va trekpad uchun silliq scroll (Lenis), GSAP ScrollTrigger bilan bir qadamda.
 * Barmoq bilan aylantirishni Lenis o'zgartirmaydi, shuning uchun telefonga yuklanmaydi ham.
 */
export function SmoothScroll() {
  const mouse = useMediaQuery(FINE_POINTER_QUERY);
  const reduce = useReducedMotion();
  const enabled = mouse && !reduce;

  useEffect(() => {
    if (!enabled) return;
    let lenis: Lenis | undefined;
    let cancelled = false;
    void import('lenis').then((module) => {
      if (cancelled) return;
      // allowNestedScroll: matn maydoni va maqoladagi jadvallar o'zicha aylanadi.
      // smoothKeyboard: Page Down, Home kabi tugmalar g'ildirak inersiyasi bilan to'qnashmaydi
      lenis = new module.default({ autoRaf: true, allowNestedScroll: true, smoothKeyboard: true });
      lenis.on('scroll', ScrollTrigger.update);
      setLenis(lenis);
    });
    return () => {
      cancelled = true;
      setLenis(null);
      lenis?.destroy();
    };
  }, [enabled]);

  // Sahifa bo'yi o'zgarsa (savol ochilsa, boshqa sahifaga o'tilsa) animatsiya nuqtalari qayta o'lchanadi
  useEffect(() => {
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
    });
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
