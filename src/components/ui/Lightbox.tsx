import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ImageAsset } from '../../data/content';
import { projectPage } from '../../data/content';
import { usePresence } from '../../hooks/usePresence';
import { useScrollLock } from '../../hooks/useScrollLock';
import { gsap, useGSAP } from '../../lib/gsap';
import { pad2, prefersReducedMotion } from '../../lib/utils';
import { IconButton } from './IconButton';
import { ArrowLeft, ArrowRight, Close } from './Icons';

type LightboxProps = {
  images: ImageAsset[];
  /** Ochiq rasm indeksi; `null` — yopiq */
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
};

/**
 * Galereya rasmini to'liq ekranda ko'rsatadi. Esc — yopish, ← → — varaqlash,
 * fonni bosish — yopish. Yopilganda fokus ochgan tugmaga qaytadi.
 */
export function Lightbox({ images, index, onIndex, onClose }: LightboxProps) {
  const open = index !== null;
  const { shown, leaving, remove } = usePresence(index);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const t = projectPage.lightbox;
  const many = images.length > 1;

  useScrollLock(open);

  const mounted = shown !== null;

  // Oynaning o'zi: ochilish va yopilish
  useGSAP(
    () => {
      if (!mounted) return;
      if (leaving) gsap.to(dialogRef.current, { opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: remove });
      else gsap.from(dialogRef.current, { opacity: 0, duration: 0.3, ease: 'none' });
    },
    { dependencies: [mounted, leaving], revertOnUpdate: true },
  );

  // Rasm: varaqlanganda ham har safar yengil kattalashib chiqadi
  useGSAP(
    () => {
      if (shown === null) return;
      const from = prefersReducedMotion() ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 };
      gsap.from(figureRef.current, { ...from, duration: 0.6, clearProps: 'transform' });
    },
    { dependencies: [shown], revertOnUpdate: true },
  );

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    return () => opener?.focus();
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const step = (delta: number) => onIndex((index + delta + images.length) % images.length);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight' && many) step(1);
      else if (event.key === 'ArrowLeft' && many) step(-1);
      else if (event.key === 'Tab') {
        // Fokus dialog ichida aylanadi
        const items = dialogRef.current?.querySelectorAll<HTMLElement>('button');
        if (!items || items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, images.length, many, onClose, onIndex]);

  if (shown === null) return null;
  const image = images[shown];

  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={t.label} className="lightbox" onClick={onClose}>
      <div className="lightbox-bar" onClick={(event) => event.stopPropagation()}>
        <p className="label-mono" aria-live="polite">
          {pad2(shown + 1)} {projectPage.counterSeparator} {pad2(images.length)}
        </p>
        <IconButton label={t.close} surface="card" buttonRef={closeRef} onClick={onClose}>
          <Close size={18} />
        </IconButton>
      </div>

      <figure ref={figureRef} key={image.src ?? image.alt} className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="lightbox-img" />
        <figcaption className="text-small mt-3 text-center">{image.alt}</figcaption>
      </figure>

      {many && (
        <div className="lightbox-nav" onClick={(event) => event.stopPropagation()}>
          <IconButton label={t.prev} surface="card" onClick={() => onIndex((shown - 1 + images.length) % images.length)}>
            <ArrowLeft size={18} />
          </IconButton>
          <IconButton label={t.next} surface="card" onClick={() => onIndex((shown + 1) % images.length)}>
            <ArrowRight size={18} />
          </IconButton>
        </div>
      )}
    </div>,
    document.body,
  );
}
