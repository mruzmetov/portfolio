import { animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_COUNT } from '../../lib/motion';

type CounterProps = {
  value: number;
  suffix?: string;
  /** true bo'lganda (bir marta) 0 dan qiymatgacha sanaydi */
  start: boolean;
  className?: string;
};

/** 0 → qiymat (1.4s); tayyor HTML'da va reduced-motion'da — yakuniy qiymat. Suffiks gradient matnda. */
export function Counter({ value, suffix = '', start, className }: CounterProps) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduce || !start) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: EASE_COUNT,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [start, reduce, value]);

  return (
    <span className={className}>
      {/* Ekran o'quvchilar uchun yakuniy qiymat; animatsiyali raqam vizual */}
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span aria-hidden="true" className="tabular-nums">
        {display}
        {suffix && <span className="text-gradient">{suffix}</span>}
      </span>
    </span>
  );
}
