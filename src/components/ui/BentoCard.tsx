import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { DESKTOP_FINE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn } from '../../lib/utils';

/** `accent` — urg'u rangidagi chegara, `fill` — urg'u rangidagi fon */
export type CardTone = 'default' | 'glass' | 'accent' | 'fill' | 'media';

const TONE_CLASS: Record<CardTone, string> = {
  default: '',
  glass: 'card-glass',
  accent: 'card-accent',
  fill: 'card-fill',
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
  const ref = useRef<HTMLElement>(null);
  const fine = useMediaQuery(DESKTOP_FINE_QUERY);
  const reduce = useReducedMotion();
  const active = enabled && fine && !reduce;

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !active) return;
      type Turn = (value: number) => void;
      let turn: { x: Turn; y: Turn } | undefined;

      const onMove = contextSafe!((event: PointerEvent) => {
        // Karta hali ochilayotgan bo'lsa (useReveal) kutamiz: ikkalasi bitta transform'ni yozadi
        if (event.pointerType !== 'mouse' || el.style.opacity) return;
        if (!turn) {
          gsap.set(el, { transformPerspective: 1000, x: 0, y: 0, scale: 1 });
          const spring = { duration: 0.6, ease: 'power3.out' };
          turn = { x: gsap.quickTo(el, 'rotationX', spring), y: gsap.quickTo(el, 'rotationY', spring) };
        }
        const rect = el.getBoundingClientRect();
        turn.y(((event.clientX - rect.left) / rect.width - 0.5) * 2 * TILT_MAX);
        turn.x(((event.clientY - rect.top) / rect.height - 0.5) * -2 * TILT_MAX);
      });
      const onLeave = () => {
        turn?.x(0);
        turn?.y(0);
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    },
    { dependencies: [active], revertOnUpdate: true },
  );

  return ref;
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
 * tashqi o'ram grid elementi bo'ladi (reveal — useReveal, tilt — shu yerda), ichidagi havola esa karta (hover, focus, spotlight).
 * Karta overflow olmaydi — ichki focus halqalari kesilmaydi.
 */
export function BentoCard({
  children,
  tone = 'default',
  area,
  as: Wrapper = 'div',
  size = 'default',
  pad = 'default',
  className,
  wrapperClassName,
  style,
  to,
  href,
  tilt = false,
  ...rest
}: BentoCardProps) {
  const tiltRef = useTilt(tilt);
  const interactive = to !== undefined || href !== undefined;

  const cardClass = cn(
    'card',
    TONE_CLASS[tone],
    size === 'lg' && 'card-lg',
    PAD_CLASS[pad],
    interactive && 'card-link',
    className,
  );

  if (!interactive) {
    return (
      <Wrapper data-bento-card="" className={cardClass} style={{ gridArea: area, ...style }} {...rest}>
        {children}
      </Wrapper>
    );
  }

  const inner = (
    <>
      {tone !== 'fill' && <span aria-hidden="true" className="card-ring" />}
      {children}
    </>
  );

  return (
    <Wrapper
      // Wrapper turli element turlarini bildiradi — ref umumiy HTMLElement
      ref={tiltRef as never}
      className={cn('flex min-w-0 flex-col', wrapperClassName)}
      style={{ gridArea: area }}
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
