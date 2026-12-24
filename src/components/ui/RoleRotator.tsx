import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE } from '../../lib/motion';
import { cn } from '../../lib/utils';

type RoleRotatorProps = {
  roles: readonly string[];
  /** Ekran o'quvchi uchun yorliq (masalan, "Yo'nalishlar:") */
  srLabel: string;
  /** Birinchi almashinuvgacha kutish (ms) — h1 animatsiyasidan keyin */
  startDelay?: number;
  /** Almashinuv oralig'i (ms) */
  interval?: number;
  className?: string;
};

/**
 * Rol rotatori: roles[0] dan boshlab roles[1] → roles[2] → roles[0] ga almashadi
 * va bir aylanishdan keyin to'xtaydi (jami < 5 s, WCAG 2.2.2). reduced-motion'da statik roles[0].
 * Animatsiyali matn aria-hidden, ekran o'quvchi barcha rollarni bir marta eshitadi.
 */
export function RoleRotator({ roles, srLabel, startDelay = 1100, interval = 1600, className }: RoleRotatorProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || roles.length < 2) return;
    // Ketma-ketlik: 1, 2, ..., n-1, keyin yana 0 — va to'xtaydi
    const steps = roles.length;
    const timers: number[] = [];
    for (let step = 1; step <= steps; step += 1) {
      timers.push(
        window.setTimeout(() => setIndex(step % steps), startDelay + (step - 1) * interval),
      );
    }
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduce, roles.length, startDelay, interval]);

  const current = reduce ? 0 : index;

  return (
    <p className={cn('text-role', className)}>
      <span className="sr-only">{`${srLabel} ${roles.join(', ')}`}</span>
      {/* Barcha rollar bitta katakda: konteyner eng uzun rol kengligini oladi (siljish yo'q) */}
      <span aria-hidden="true" className="relative inline-grid overflow-hidden align-bottom">
        {roles.map((role) => (
          <span key={role} className="invisible col-start-1 row-start-1 whitespace-nowrap">
            {role}
          </span>
        ))}
        <AnimatePresence initial={false}>
          <motion.span
            key={current}
            className="text-accent-ink col-start-1 row-start-1 whitespace-nowrap"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {roles[current]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
