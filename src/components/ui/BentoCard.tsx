import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { DESKTOP_FINE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/utils';
import { useRevealProps } from './BentoGrid';

export type CardTone = 'default' | 'glass' | 'accent' | 'gradient' | 'media';

/** Burchak nuri: rang tokeni va burchak */
export type CardGlow = {
  color: 'orange' | 'violet' | 'pink' | 'orange-soft' | 'violet-soft' | 'online';
  at: 'tl' | 'tr' | 'bl' | 'br';
};

const GLOW_COLOR: Record<CardGlow['color'], string> = {
  orange: 'var(--tint-1)',
  violet: 'var(--tint-2)',
  pink: 'var(--tint-3)',
  'orange-soft': 'var(--tint-1-soft)',
  'violet-soft': 'var(--tint-2-soft)',
  online: 'var(--tint-online)',
};

const GLOW_AT: Record<CardGlow['at'], string> = {
  tl: '0% 0%',
  tr: '100% 0%',
  bl: '0% 100%',
  br: '100% 100%',
};

function glowBackground(glows: CardGlow[]): string {
  return glows
    .map((g) => `radial-gradient(75% 85% at ${GLOW_AT[g.at]}, ${GLOW_COLOR[g.color]}, transparent 70%)`)
    .join(', ');
}

const TONE_CLASS: Record<CardTone, string> = {
  default: '',
  glass: 'card-glass',
  accent: 'card-accent',
  gradient: 'card-gradient',
  media: 'card-media',
};

const PAD_CLASS = {
  default: '',
  sm: 'card-pad-sm',
  inset: 'card-inset',
  none: 'p-0',
} as const;

const TILT_MAX = 2.5;

/** Loyiha kartalari uchun yengil 3D egilish (≥1024, aniq pointer, reduced-motion o'chiq) */
function useTilt(enabled: boolean) {
  const fine = useMediaQuery(DESKTOP_FINE_QUERY);
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 });
  const active = enabled && fine && !reduce;

  if (!active) return { style: undefined, handlers: {} };

  return {
    style: { rotateX: springX, rotateY: springY, transformPerspective: 1000 },
    handlers: {
      onPointerMove: (event: ReactPointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rotateY.set(px * 2 * TILT_MAX);
        rotateX.set(-py * 2 * TILT_MAX);
      },
      onPointerLeave: () => {
        rotateX.set(0);
        rotateY.set(0);
      },
    },
  };
}

type BentoCardProps = {
  children: ReactNode;
  tone?: CardTone;
  /** grid-area nomi */
  area?: string;
  as?: 'div' | 'section' | 'li' | 'article' | 'nav';
  /** `lg` — katta radius (profil, foto, tanlangan loyiha, forma, footer va h.k.) */
  size?: 'default' | 'lg';
  pad?: keyof typeof PAD_CLASS;
  glow?: CardGlow[];
  /** Karta elementining o'ziga (interaktivda — havolaga) */
  className?: string;
  /** Faqat interaktiv kartada: tashqi o'ram (grid elementi) uchun */
  wrapperClassName?: string;
  style?: CSSProperties;
  /** Karta butunligicha ichki havola */
  to?: To;
  /** Karta butunligicha tashqi havola */
  href?: string;
  tilt?: boolean;
  id?: string;
  'aria-labelledby'?: string;
  'aria-label'?: string;
  onPointerEnter?: (event: ReactPointerEvent<HTMLElement>) => void;
  /** Qo'shimcha data-* atributlari (tashqi elementga) */
  [key: `data-${string}`]: string | undefined;
};

/**
 * Bento karta primitivi. Statik kartada element o'zi karta; interaktiv kartada (to/href)
 * tashqi o'ram grid elementi bo'ladi (reveal va tilt), ichidagi havola esa karta (hover, focus, spotlight).
 * Karta overflow olmaydi — ichki focus halqalari kesilmaydi.
 */
export function BentoCard({
  children,
  tone = 'default',
  area,
  as = 'div',
  size = 'default',
  pad = 'default',
  glow,
  className,
  wrapperClassName,
  style,
  to,
  href,
  tilt = false,
  ...rest
}: BentoCardProps) {
  const reveal = useRevealProps();
  const tiltProps = useTilt(tilt);
  const Wrapper = motion[as];
  const interactive = to !== undefined || href !== undefined;

  const cardClass = cn(
    'card',
    TONE_CLASS[tone],
    size === 'lg' && 'card-lg',
    PAD_CLASS[pad],
    interactive && 'card-link',
    className,
  );

  const glowLayer = glow?.length ? (
    <span aria-hidden="true" className="card-glow" style={{ backgroundImage: glowBackground(glow) }} />
  ) : null;

  if (!interactive) {
    return (
      <Wrapper data-bento-card="" className={cardClass} style={{ gridArea: area, ...style }} {...reveal} {...rest}>
        {glowLayer}
        {children}
      </Wrapper>
    );
  }

  const inner = (
    <>
      {tone !== 'gradient' && <span aria-hidden="true" className="card-ring" />}
      {glowLayer}
      {children}
    </>
  );

  return (
    <Wrapper
      className={cn('flex min-w-0 flex-col', wrapperClassName)}
      style={{ gridArea: area, ...tiltProps.style }}
      {...reveal}
      {...tiltProps.handlers}
      {...rest}
    >
      {to !== undefined ? (
        <Link to={to} data-bento-card="" className={cn(cardClass, 'flex-1')} style={style}>
          {inner}
        </Link>
      ) : (
        <a href={href} data-bento-card="" className={cn(cardClass, 'flex-1')} style={style}>
          {inner}
        </a>
      )}
    </Wrapper>
  );
}
