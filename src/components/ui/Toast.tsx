import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check } from './Icons';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type ToastProps = { message: string | null; tone?: 'success' | 'error' };

/**
 * Pastki markazdagi qisqa xabar (24px yuqorida). role="status" hududi doim DOM'da turadi,
 * shunda ekran o'quvchilar yangi xabarni e'lon qiladi.
 */
export function Toast({ message, tone = 'success' }: ToastProps) {
  const reduce = useReducedMotion();
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.3 }}
            className="text-small flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-surface-2 py-2 pl-2.5 pr-5 font-medium text-text shadow-(--shadow-card-hover)"
          >
            {tone === 'success' ? (
              <span
                aria-hidden="true"
                className="grid size-6 place-items-center rounded-full text-on-accent"
                style={{ backgroundImage: 'var(--grad-accent)' }}
              >
                <Check size={14} />
              </span>
            ) : (
              <AlertCircle size={20} className="text-danger" />
            )}
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
