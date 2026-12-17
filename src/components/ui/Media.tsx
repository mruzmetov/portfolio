import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useCallback, useRef, useState, type CSSProperties } from 'react';
import type { ImageAsset } from '../../data/content';
import { ui } from '../../data/content';
import { cn } from '../../lib/utils';
import { GlassChip } from './Chip';

type MediaProps = {
  asset: ImageAsset;
  /** CSS aspect-ratio, masalan "16 / 10". `fill` bo'lsa berilmaydi. */
  ratio?: string;
  /** Ota elementni to'liq to'ldiradi (absolute inset-0) */
  fill?: boolean;
  /** Placeholder burchagidagi izoh (sukut: ui.imagePlaceholder) */
  caption?: string;
  className?: string;
  /** Birinchi ekrandagi rasm: lazy emas, fetchpriority="high" */
  priority?: boolean;
  sizes?: string;
  /** Rasm faqat bezak bo'lsa (masalan, havola kartasi ichida — nom sarlavhadan olinadi) */
  decorative?: boolean;
  /** object-position (sukut "50% 30%") */
  objectPosition?: string;
  /** Scroll'ga bog'langan yengil parallaks (rasm ramka ichida sekinroq siljiydi) */
  parallax?: boolean;
};

/** Parallaks siljishi (ramka balandligiga nisbatan, %) va shunga mos kattalashtirish */
const PARALLAX_SHIFT = 5;
const PARALLAX_SCALE = 1 + (PARALLAX_SHIFT * 2) / 100;

/**
 * Rasm yoki neytral gradient placeholder. Joy aspect-ratio yoki grid bilan oldindan band qilinadi (CLS yo'q).
 * Rasm yuklanguncha loyiha tusidagi gradient ko'rinadi, yuklangach rasm xiralikdan ochiladi (`.media-img`).
 * Hover'dagi kattalashish va yaltirashni karta boshqaradi (`.media-zoom`, `.media-shine`).
 */
export function Media({
  asset,
  ratio,
  fill = false,
  caption,
  className,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  decorative = false,
  objectPosition = '50% 30%',
  parallax = false,
}: MediaProps) {
  const label = caption ?? ui.imagePlaceholder;
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  // Keshdan kelgan rasm onLoad'dan oldin tayyor bo'lishi mumkin
  const imgRef = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${PARALLAX_SHIFT}%`, `${PARALLAX_SHIFT}%`]);
  const moving = parallax && !reduce && Boolean(asset.src);

  return (
    <div
      ref={frameRef}
      className={cn(fill ? 'absolute inset-0' : 'relative', 'isolate overflow-hidden bg-surface-2', className)}
      style={ratio && !fill ? { aspectRatio: ratio } : undefined}
    >
      <div className="media-zoom h-full w-full">
        {asset.src ? (
          <>
            <div aria-hidden="true" className="ph absolute inset-0" style={{ '--h': asset.hue } as CSSProperties} />
            <motion.div className="relative h-full w-full" style={moving ? { y, scale: PARALLAX_SCALE } : undefined}>
              <img
                ref={imgRef}
                src={asset.src}
                alt={decorative ? '' : asset.alt}
                width={asset.width}
                height={asset.height}
                sizes={sizes}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={priority ? 'high' : 'auto'}
                onLoad={() => setLoaded(true)}
                onError={() => setLoaded(true)}
                data-loaded={loaded}
                className="media-img h-full w-full object-cover"
                style={{ objectPosition: asset.position ?? objectPosition }}
              />
            </motion.div>
          </>
        ) : (
          <div
            className="ph h-full w-full"
            style={{ '--h': asset.hue } as CSSProperties}
            {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': asset.alt })}
          />
        )}
      </div>

      {asset.src && <span aria-hidden="true" className="media-shine" />}

      {!asset.src && (
        // TODO: o'zgartiring — haqiqiy rasm qo'shilganda (asset.src) bu belgi avtomatik yo'qoladi
        <GlassChip className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate">
          <span aria-hidden="true">{label}</span>
        </GlassChip>
      )}
    </div>
  );
}
