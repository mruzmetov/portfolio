import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../lib/utils';

type CounterProps = { value: number; suffix?: string; className?: string };

/** Ko'rinishga kirganda bir marta 0 dan qiymatgacha sanaydi. Tayyor HTML'da yakuniy qiymat. Suffiks urg'u rangida. */
export function Counter({ value, suffix = '', className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(ref.current, {
        textContent: 0,
        snap: { textContent: 1 },
        duration: 1.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      });
    },
    { dependencies: [value], revertOnUpdate: true },
  );

  return (
    <span className={className}>
      {/* Ekran o'quvchilar uchun yakuniy qiymat; animatsiyali raqam vizual */}
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span aria-hidden="true" className="tabular-nums">
        <span ref={ref}>{value}</span>
        {suffix && <span className="text-accent-ink">{suffix}</span>}
      </span>
    </span>
  );
}
