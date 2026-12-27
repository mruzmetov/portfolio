import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';

/** Sahifa tepasidagi ingichka chiziq: qancha o'qilganini ko'rsatadi (bezak, ekran o'quvchidan yashirin) */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(ref.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  });

  return <div ref={ref} aria-hidden="true" className="scroll-progress" />;
}
