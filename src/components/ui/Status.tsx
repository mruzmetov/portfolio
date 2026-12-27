import { useState } from 'react';
import { profile } from '../../data/content';
import { useTashkentTime } from '../../hooks/useTashkentTime';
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

/** Bitta raqam: almashganda yangisi pastdan chiqadi, eskisi yuqoriga ketadi (.digit-in / .digit-out, index.css) */
function Digit({ char }: { char: string }) {
  const [{ now, old }, setPair] = useState({ now: char, old: '' });
  if (char !== now) setPair({ now: char, old: now });

  return (
    <span className="relative inline-grid overflow-hidden">
      {old && (
        <span key={`${old}-eski`} className="digit-out col-start-1 row-start-1">
          {old}
        </span>
      )}
      <span key={now} className={cn('col-start-1 row-start-1', old && 'digit-in')}>
        {now}
      </span>
    </span>
  );
}

/** Katta soat (hero soat kartasi). Ekran o'quvchi uchun to'liq vaqt alohida (sr-only). */
export function ClockDigits({ time, className }: { time: string; className?: string }) {
  return (
    <time role="timer" dateTime={time} className={cn('text-clock block whitespace-nowrap', className)}>
      <span className="sr-only">{time}</span>
      <span aria-hidden="true" className="inline-flex">
        {time.split('').map((char, i) => (
          <Digit key={i} char={char} />
        ))}
      </span>
    </time>
  );
}
