import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ImageAsset } from '../../data/content';
import { projectPage } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollLock } from '../../hooks/useScrollLock';
import { EASE } from '../../lib/motion';
import { pad2 } from '../../lib/utils';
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
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const t = projectPage.lightbox;
  const many = images.length > 1;

  useScrollLock(open);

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

  const image = index === null ? null : images[index];

  // Tayyor HTML yasalayotganda (serverda) document yo'q; portal hydration'ga ta'sir qilmaydi
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {image && index !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.label}
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          onClick={onClose}
        >
          <div className="lightbox-bar" onClick={(event) => event.stopPropagation()}>
            <p className="label-mono" aria-live="polite">
              {pad2(index + 1)} {projectPage.counterSeparator} {pad2(images.length)}
            </p>
            <IconButton label={t.close} surface="card" buttonRef={closeRef} onClick={onClose}>
              <Close size={18} />
            </IconButton>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={image.src ?? image.alt}
              className="lightbox-figure"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="lightbox-img" />
              <figcaption className="text-small mt-3 text-center">{image.alt}</figcaption>
            </motion.figure>
          </AnimatePresence>

          {many && (
            <div className="lightbox-nav" onClick={(event) => event.stopPropagation()}>
              <IconButton
                label={t.prev}
                surface="card"
                onClick={() => onIndex((index - 1 + images.length) % images.length)}
              >
                <ArrowLeft size={18} />
              </IconButton>
              <IconButton label={t.next} surface="card" onClick={() => onIndex((index + 1) % images.length)}>
                <ArrowRight size={18} />
              </IconButton>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
