import { useCallback, useRef, useState, type CSSProperties } from 'react';
import type { ImageAsset } from '../../data/content';
import { ui } from '../../data/content';
import { useParallax } from '../../hooks/useReveal';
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
  /** Sahifa aylanganda rasm kartasidan sekinroq siljiydi (birinchi ekrandagi katta rasmlar) */
  parallax?: boolean;
};

/** muqova.webp (1600) + widths [480, 800] → "muqova-480.webp 480w, muqova-800.webp 800w, muqova.webp 1600w" */
function srcSet({ src, width, widths }: ImageAsset): string | undefined {
  if (!src || !width || !widths) return undefined;
  return [...widths.map((w) => `${src.replace(/\.(\w+)$/, `-${w}.$1`)} ${w}w`), `${src} ${width}w`].join(', ');
}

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
  const zoomRef = useRef<HTMLDivElement>(null);
  useParallax(zoomRef, parallax);
  // undefined — tayyor HTML (rasm oddiy holda ko'rinadi), false — yuklanmoqda (shaffof), true — ochilgan
  const [loaded, setLoaded] = useState<boolean>();

  // Yashirish faqat brauzerda, hali yuklanmagan rasm uchun; birinchi ekrandagi rasm kutdirmaydi
  const imgRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img) setLoaded(priority || (img.complete && img.naturalWidth > 0));
    },
    [priority],
  );

  return (
    <div
      className={cn(fill ? 'absolute inset-0' : 'relative', 'isolate overflow-hidden bg-surface-2', className)}
      style={ratio && !fill ? { aspectRatio: ratio } : undefined}
    >
      <div ref={zoomRef} className="media-zoom h-full w-full">
        {asset.src ? (
          <>
            <div aria-hidden="true" className="ph absolute inset-0" style={{ '--h': asset.hue } as CSSProperties} />
            <img
              ref={imgRef}
              src={asset.src}
              srcSet={srcSet(asset)}
              alt={decorative ? '' : asset.alt}
              width={asset.width}
              height={asset.height}
              sizes={asset.widths ? sizes : undefined}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
              data-loaded={loaded}
              className="media-img relative h-full w-full object-cover"
              style={{ objectPosition: asset.position ?? objectPosition }}
            />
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
        // Haqiqiy rasm qo'shilganda (asset.src) bu belgi avtomatik yo'qoladi
        <GlassChip className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate">
          <span aria-hidden="true">{label}</span>
        </GlassChip>
      )}
    </div>
  );
}
