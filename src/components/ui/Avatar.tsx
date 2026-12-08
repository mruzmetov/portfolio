import type { CSSProperties } from 'react';
import type { ImageAsset } from '../../data/content';
import { cn } from '../../lib/utils';

/**
 * Dumaloq avatar: 2px gradient halqa + 3px surface oraliq.
 * Placeholder bo'lsa `role="img"` + alt, rasm bo'lsa `<img alt>`.
 */
export function Avatar({ asset, className }: { asset: ImageAsset; className?: string }) {
  return (
    <span
      className={cn('inline-block shrink-0 rounded-full p-[2px]', className)}
      style={{ backgroundImage: 'var(--grad-accent)' }}
    >
      <span className="block rounded-full bg-surface p-[3px]">
        {asset.src ? (
          <img
            src={asset.src}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            loading="eager"
            decoding="async"
            className="block size-[46px] rounded-full object-cover md:size-[62px]"
          />
        ) : (
          <span
            role="img"
            aria-label={asset.alt}
            className="ph block size-[46px] overflow-hidden rounded-full md:size-[62px]"
            style={{ '--h': asset.hue } as CSSProperties}
          />
        )}
      </span>
    </span>
  );
}
