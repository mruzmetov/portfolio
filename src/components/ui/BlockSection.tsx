import type { ReactNode } from 'react';
import type { SectionMeta } from '../../data/content';
import { cn } from '../../lib/utils';
import { BlockHeader } from './BlockHeader';

type BlockSectionProps = {
  meta: SectionMeta;
  children: ReactNode;
  className?: string;
  /** BlockHeader o'ng tomonidagi matn */
  intro?: string;
  /** false — BlockHeader chiqmaydi (masalan, Aloqa bloki: sarlavha kartaning ichida) */
  header?: boolean;
};

/**
 * Blok qobig'i: `section#id` (aria-labelledby, dasturiy fokus uchun tabIndex=-1),
 * konteyner, BlockHeader va bento grid. Bloklar orasidagi masofa — `--block-space`.
 */
export function BlockSection({ meta, children, className, intro, header = true }: BlockSectionProps) {
  const titleId = `${meta.id}-sarlavha`;
  return (
    <section
      id={meta.id}
      aria-labelledby={titleId}
      tabIndex={-1}
      data-focus-target
      className={cn('pt-(--block-space)', className)}
    >
      <div className="shell">
        {header && <BlockHeader meta={meta} titleId={titleId} intro={intro} />}
        {children}
      </div>
    </section>
  );
}
