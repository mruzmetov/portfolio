import { useRef } from 'react';
import { usePresence } from '../../hooks/usePresence';
import { gsap, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../lib/utils';
import { AlertCircle, Check } from './Icons';

type ToastProps = { message: string | null; tone?: 'success' | 'error' };

/**
 * Pastki markazdagi qisqa xabar (24px yuqorida). role="status" hududi doim DOM'da turadi,
 * shunda ekran o'quvchilar yangi xabarni e'lon qiladi.
 */
export function Toast({ message, tone = 'success' }: ToastProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { shown, leaving, remove } = usePresence(message);

  useGSAP(
    () => {
      if (!shown) return;
      const y = prefersReducedMotion() ? 0 : 24;
      if (leaving) gsap.to(ref.current, { opacity: 0, y, duration: 0.25, ease: 'power2.in', onComplete: remove });
      else gsap.fromTo(ref.current, { opacity: 0, y }, { opacity: 1, y: 0, duration: 0.5 });
    },
    { dependencies: [shown, leaving], revertOnUpdate: true },
  );

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
    >
      {shown && (
        <div
          ref={ref}
          className="text-small flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-surface-2 py-2 pl-2.5 pr-5 font-medium text-text shadow-(--shadow-card-hover)"
        >
          {tone === 'success' ? (
            <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-accent text-on-accent">
              <Check size={14} />
            </span>
          ) : (
            <AlertCircle size={20} className="text-danger" />
          )}
          {shown}
        </div>
      )}
    </div>
  );
}
