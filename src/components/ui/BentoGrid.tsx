import { useRef, type ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { useSpotlight } from '../../hooks/useSpotlight';
import { cn } from '../../lib/utils';

type BentoGridProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'ol';
  /** `view` — kartalar ko'rinishga kirganda chiqadi (bloklar), `mount` — sahifa ochilganda (CSS, JavaScript'ni kutmaydi) */
  reveal?: 'view' | 'mount' | 'none';
  'aria-label'?: string;
};

/** Bento grid: ustunlar/zonalar (CSS), spotlight (bitta pointermove) va kartalar reveal'i */
export function BentoGrid({ children, className, as: Tag = 'div', reveal = 'view', ...rest }: BentoGridProps) {
  const ref = useRef<HTMLElement>(null);
  useSpotlight(ref);
  useReveal(ref, undefined, reveal === 'view');

  return (
    <Tag
      // Tag turli element turlarini bildiradi — ref umumiy HTMLElement
      ref={ref as never}
      className={cn('bento', reveal === 'mount' && 'bento-mount', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
