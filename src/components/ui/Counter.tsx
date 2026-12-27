import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../lib/utils';

type CounterProps = { value: number; suffix?: string; className?: string };

/** Ko'rinishga kirganda bir marta 0 dan qiymatgacha sanaydi. Tayyor HTML'da yakuniy qiymat. Suffiks urg'u rangida. */
export function Counter({ value, suffix = '', className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const number = ref.current;
      if (!number || prefersReducedMotion()) return;
      // Sahifa ochilganda ekranda turgan son scroll'ni kutmaydi: aks holda "0" bo'lib qotib turadi
      const onScreen = number.getBoundingClientRect().top < window.innerHeight;
      gsap.from(number, {
        textContent: 0,
        snap: { textContent: 1 },
        duration: 1.8,
        ease: 'expo.out',
        scrollTrigger: onScreen ? undefined : { trigger: number, start: 'top 92%', once: true },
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
