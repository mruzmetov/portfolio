import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn, prefersReducedMotion } from '../../lib/utils';

type RoleRotatorProps = {
  roles: readonly string[];
  /** Ekran o'quvchi uchun yorliq (masalan, "Yo'nalishlar:") */
  srLabel: string;
  className?: string;
};

/** Birinchi almashinuvgacha kutish — h1 animatsiyasidan keyin (soniya) */
const START_DELAY = 1.1;
/** Almashinuv oralig'i (soniya) */
const INTERVAL = 1.6;

/**
 * Rol rotatori: roles[0] dan boshlab roles[1] → roles[2] → roles[0] ga almashadi
 * va bir aylanishdan keyin to'xtaydi (jami < 5 s, WCAG 2.2.2). reduced-motion'da statik roles[0].
 * Animatsiyali matn aria-hidden, ekran o'quvchi barcha rollarni bir marta eshitadi.
 */
export function RoleRotator({ roles, srLabel, className }: RoleRotatorProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (roles.length < 2 || prefersReducedMotion()) return;
    const items = Array.from(ref.current!.children);
    const timeline = gsap.timeline({ delay: START_DELAY, defaults: { duration: 0.7 } });
    items.forEach((item, i) => {
      const next = items[(i + 1) % items.length];
      timeline
        .to(item, { yPercent: -100, autoAlpha: 0 }, i * INTERVAL)
        .fromTo(next, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, immediateRender: false }, '<');
    });
  });

  return (
    <p className={cn('text-role', className)}>
      <span className="sr-only">{`${srLabel} ${roles.join(', ')}`}</span>
      {/* Barcha rollar bitta katakda: konteyner eng uzun rol kengligini oladi (siljish yo'q) */}
      <span ref={ref} aria-hidden="true" className="relative inline-grid overflow-hidden align-bottom">
        {roles.map((role, i) => (
          <span key={role} className={cn('text-accent-ink col-start-1 row-start-1 whitespace-nowrap', i > 0 && 'invisible')}>
            {role}
          </span>
        ))}
      </span>
    </p>
  );
}
