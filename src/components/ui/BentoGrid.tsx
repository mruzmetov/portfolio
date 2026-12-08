import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { createContext, useContext, useRef, type ReactNode } from 'react';
import { MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { useSpotlight } from '../../hooks/useSpotlight';
import { revealItem, revealItemReduced, STAGGER, viewportOnce } from '../../lib/motion';
import { cn } from '../../lib/utils';

/**
 * Reveal rejimi:
 * - `parent` — grid o'zi boshqaradi (kartalar navbat bilan, stagger .06s);
 * - `self` — har bir karta o'zi ko'rinishga kirganda chiqadi (mobil);
 * - `none` — animatsiyasiz.
 */
type RevealMode = 'parent' | 'self' | 'none';

const RevealContext = createContext<RevealMode>('none');

/** BentoCard (va boshqa grid elementlari) uchun reveal props'lari */
export function useRevealProps() {
  const mode = useContext(RevealContext);
  const reduce = useReducedMotion();
  const variants = reduce ? revealItemReduced : revealItem;
  if (mode === 'parent') return { variants };
  if (mode === 'self') {
    return { variants, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce } as const;
  }
  return {};
}

type BentoGridProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'ol';
  /** `view` — 15% ko'rinishga kirganda (bloklar), `mount` — sahifa yuklanganda (hero) */
  reveal?: 'view' | 'mount' | 'none';
  delayChildren?: number;
  spotlight?: boolean;
  'aria-label'?: string;
};

/** Bento grid: ustunlar/zonalar (CSS), spotlight (bitta pointermove) va kartalar reveal'i */
export function BentoGrid({
  children,
  className,
  as = 'div',
  reveal = 'view',
  delayChildren = 0.05,
  spotlight = true,
  ...rest
}: BentoGridProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery(MOBILE_QUERY);
  useSpotlight(ref, spotlight);

  const container: Variants = {
    hidden: {},
    visible: { transition: reduce ? {} : { staggerChildren: STAGGER, delayChildren } },
  };

  let mode: RevealMode = 'none';
  let motionProps = {};
  if (reveal === 'mount') {
    mode = 'parent';
    motionProps = { variants: container, initial: 'hidden', animate: 'visible' };
  } else if (reveal === 'view') {
    if (isMobile) {
      mode = 'self';
    } else {
      mode = 'parent';
      motionProps = { variants: container, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce };
    }
  }

  const Component = motion[as];

  return (
    <RevealContext.Provider value={mode}>
      <Component
        // motion[as] turli element turlarini qaytaradi — ref umumiy HTMLElement
        ref={ref as never}
        className={cn('bento', className)}
        {...motionProps}
        {...rest}
      >
        {children}
      </Component>
    </RevealContext.Provider>
  );
}
