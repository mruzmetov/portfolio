import { useRef } from 'react';
import type { SectionMeta } from '../../data/content';
import { useReveal, useTitleReveal } from '../../hooks/useReveal';
import { cn, joinTitle } from '../../lib/utils';
import { EyebrowChip } from './Chip';

type BlockHeaderProps = {
  meta: Pick<SectionMeta, 'note' | 'title'>;
  titleId: string;
  intro?: string;
  className?: string;
  /** Alohida sahifaning (Blog) asosiy sarlavhasi bo'lsa — h1 */
  as?: 'h1' | 'h2';
};

/**
 * Blok sarlavhasi: chapda eyebrow chip (meta.note) va h2 (meta.title);
 * ≥1024 da o'ngda intro matni (pastga tekislangan). meta.index va meta.label ko'rsatilmaydi.
 */
export function BlockHeader({ meta, titleId, intro, className, as: Title = 'h2' }: BlockHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  // Sahifa sarlavhasi (h1) darhol ko'rinib turadi: scroll animatsiyasi uni ochilishda bir lahza yashirib qo'yadi
  const animated = Title !== 'h1';
  useReveal(ref, 'p', animated);
  useTitleReveal(titleRef, animated);
  return (
    <div
      ref={ref}
      className={cn(
        'mb-(--block-head-gap) flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col items-start gap-4">
        <EyebrowChip>{meta.note}</EyebrowChip>
        <Title ref={titleRef} id={titleId} className="text-h2">
          {joinTitle(meta.title)}
        </Title>
      </div>
      {intro && <p className="text-body max-w-[60ch] text-muted lg:max-w-[42ch] lg:pb-1">{intro}</p>}
    </div>
  );
}
