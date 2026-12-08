import type { CSSProperties } from 'react';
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
};

/**
 * Rasm yoki neytral gradient placeholder. Joy aspect-ratio yoki grid bilan oldindan band qilinadi (CLS yo'q).
 * Hover'dagi kattalashishni karta boshqaradi (`.media-zoom`).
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
}: MediaProps) {
  const label = caption ?? ui.imagePlaceholder;

  return (
    <div
      className={cn(fill ? 'absolute inset-0' : 'relative', 'isolate overflow-hidden bg-surface-2', className)}
      style={ratio && !fill ? { aspectRatio: ratio } : undefined}
    >
      <div className="media-zoom h-full w-full">
        {asset.src ? (
          <img
            src={asset.src}
            alt={decorative ? '' : asset.alt}
            width={asset.width}
            height={asset.height}
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="h-full w-full object-cover"
            style={{ objectPosition: asset.position ?? objectPosition }}
          />
        ) : (
          <div
            className="ph h-full w-full"
            style={{ '--h': asset.hue } as CSSProperties}
            {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': asset.alt })}
          />
        )}
      </div>

      {!asset.src && (
        // TODO: o'zgartiring — haqiqiy rasm qo'shilganda (asset.src) bu belgi avtomatik yo'qoladi
        <GlassChip className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate">
          <span aria-hidden="true">{label}</span>
        </GlassChip>
      )}
    </div>
  );
}
