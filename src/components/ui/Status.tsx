import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTashkentTime } from '../../hooks/useTashkentTime';
import { EASE } from '../../lib/motion';
import { cn } from '../../lib/utils';

type OnlineDotProps = {
  className?: string;
  /** Nuqta o'lchami (px) */
  size?: number;
  /** O'zgarganda pulse halqasi bir marta qayta o'ynaydi (masalan, karta hover'ida) */
  replay?: number;
};

/**
 * Yashil holat nuqtasi. Pulse halqasi (scale 1 → 2.6, opacity .5 → 0) mount paytida 2 marta o'ynaydi,
 * keyin statik qoladi (WCAG 2.2.2: 5 soniyadan kam). reduced-motion'da halqa yo'q.
 */
export function OnlineDot({ className, size = 10, replay = 0 }: OnlineDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative inline-flex shrink-0', className)}
      style={{ width: size, height: size }}
    >
      <span
        key={replay}
        className="pulse-ring absolute inset-0 rounded-full bg-online"
        style={{ animationIterationCount: replay > 0 ? 1 : 2 }}
      />
      <span className="relative inline-flex h-full w-full rounded-full bg-online" />
    </span>
  );
}

/** Loyihalarga ochiqlik holati: nuqta + matn */
export function AvailabilityStatus({ className }: { className?: string }) {
  return (
    <span className={cn('label-mono inline-flex items-center gap-2 text-text', className)}>
      <OnlineDot />
      <span>{profile.statusShort}</span>
    </span>
  );
}

/** Ixcham jonli soat (mobil menyu): "14:32:07" */
export function TashkentClock({ className }: { className?: string }) {
  const time = useTashkentTime();
  return (
    <time role="timer" dateTime={time} className={cn('font-mono text-sm font-medium tabular-nums text-text', className)}>
      {time}
    </time>
  );
}

/**
 * Katta soat (hero soat kartasi): o'zgargan raqam yangisi pastdan (y 40% → 0) + fade,
 * eskisi yuqoriga (-40%) chiqadi. Ekran o'quvchi uchun to'liq vaqt alohida (sr-only).
 */
export function ClockDigits({ time, className }: { time: string; className?: string }) {
  const reduce = useReducedMotion();

  return (
    <time role="timer" dateTime={time} className={cn('text-clock block whitespace-nowrap', className)}>
      <span className="sr-only">{time}</span>
      <span aria-hidden="true" className="inline-flex">
        {reduce
          ? time
          : time.split('').map((char, i) => (
              <span key={i} className="relative inline-grid overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={char}
                    className="col-start-1 row-start-1"
                    initial={{ y: '40%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-40%', opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    {char}
                  </motion.span>
                </AnimatePresence>
              </span>
            ))}
      </span>
    </time>
  );
}
