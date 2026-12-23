import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { whenScrollUnlocked } from '../../hooks/useScrollLock';
import { prefersReducedMotion } from '../../lib/utils';

function focusMain() {
  document.getElementById('main')?.focus({ preventScroll: true });
}

/**
 * Marshrut o'zgarganda scroll va fokusni boshqaradi:
 * - `#hash` bo'lsa — o'sha bo'limga (bir sahifa ichida silliq, boshqa sahifadan kelganda darhol) o'tadi va fokusni ko'chiradi;
 * - "Orqaga/oldinga" (POP) — saqlangan holatni tiklaydi;
 * - aks holda sahifa yuqoridan ochiladi va fokus <main> ga o'tadi (body'ga tushib qolmasin).
 * Mobil menyu ochiq bo'lsa, scroll faqat sahifa bloki bo'shagandan keyin bajariladi.
 */
export function ScrollManager() {
  const location = useLocation();
  const navType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const prevPath = useRef<string | null>(null);
  const initialKey = useRef(location.key);
  const navigated = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  // Har bir tarix yozuvi uchun scroll holatini eslab qolamiz
  useEffect(() => {
    let frame = 0;
    const save = () => {
      frame = 0;
      positions.current.set(location.key, window.scrollY);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(save);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [location.key]);

  useLayoutEffect(() => {
    const samePage = prevPath.current === location.pathname;
    prevPath.current = location.pathname;
    // Sahifa birinchi ochilganda fokusni ko'chirmaymiz (StrictMode'dagi ikkinchi chaqiruv ham shu yerda to'xtaydi)
    if (location.key !== initialKey.current) navigated.current = true;
    const hasNavigated = navigated.current;
    const id = decodeURIComponent(location.hash.replace(/^#/, ''));

    // Birinchi ochilish: sahifa tayyor HTML, foydalanuvchi allaqachon scroll qilgan bo'lishi mumkin — faqat #bo'limga o'tamiz
    if (!hasNavigated) {
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }

    return whenScrollUnlocked(() => {
      if (navType === 'POP') {
        const saved = positions.current.get(location.key);
        if (saved !== undefined) {
          window.scrollTo({ top: saved, behavior: 'instant' });
          if (!samePage) focusMain();
          return;
        }
      }

      if (id) {
        const el = document.getElementById(id);
        if (el) {
          const behavior: ScrollBehavior = samePage && !prefersReducedMotion() ? 'smooth' : 'instant';
          el.scrollIntoView({ behavior, block: 'start' });
          if (el.hasAttribute('tabindex')) el.focus({ preventScroll: true });
          return;
        }
      }

      // Masalan, bosh sahifada logotip bosilganda — yuqoriga silliq; boshqa sahifadan kelganda — darhol
      const smoothTop = samePage && navType !== 'POP' && !prefersReducedMotion();
      window.scrollTo({ top: 0, behavior: smoothTop ? 'smooth' : 'instant' });
      if (navType !== 'POP' || !samePage) focusMain();
    });
  }, [location.pathname, location.hash, location.key, navType]);

  return null;
}
