import { motion, useReducedMotion } from 'framer-motion';
import type { SectionMeta } from '../../data/content';
import { revealItem, revealItemReduced, viewportOnce } from '../../lib/motion';
import { cn, joinTitle } from '../../lib/utils';
import { EyebrowChip } from './Chip';

type BlockHeaderProps = {
  meta: SectionMeta;
  titleId: string;
  intro?: string;
  className?: string;
};

/**
 * Blok sarlavhasi: chapda eyebrow chip (meta.note) va h2 (meta.title);
 * ≥1024 da o'ngda intro matni (pastga tekislangan). meta.index va meta.label ko'rsatilmaydi.
 */
export function BlockHeader({ meta, titleId, intro, className }: BlockHeaderProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn(
        'mb-(--block-head-gap) flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12',
        className,
      )}
      variants={reduce ? revealItemReduced : revealItem}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className="flex min-w-0 flex-col items-start gap-4">
        <EyebrowChip>{meta.note}</EyebrowChip>
        <h2 id={titleId} className="text-h2">
          {joinTitle(meta.title)}
        </h2>
      </div>
      {intro && <p className="text-body max-w-[60ch] text-muted lg:max-w-[42ch] lg:pb-1">{intro}</p>}
    </motion.div>
  );
}
