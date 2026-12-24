import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type ChipProps = {
  children: ReactNode;
  /** `sm` — 28px, `md` — 32px balandlik */
  size?: 'sm' | 'md';
  className?: string;
  as?: 'span' | 'li' | 'p';
};

/** Statik chip (interaktiv emas): surface-2 fon, 1px chegara, 13px 500 */
export function Chip({ children, size = 'sm', className, as: Tag = 'span' }: ChipProps) {
  return <Tag className={cn('chip', size === 'md' && 'chip-md', className)}>{children}</Tag>;
}

/** Eyebrow chip: mono yorliq (muted) va 6px urg'u nuqtasi */
export function EyebrowChip({ children, className, as: Tag = 'p' }: Omit<ChipProps, 'size'>) {
  return (
    <Tag className={cn('chip chip-eyebrow', className)}>
      <span aria-hidden="true" className="accent-dot" />
      {children}
    </Tag>
  );
}

/** Rasm ustidagi shisha chip */
export function GlassChip({ children, className, as: Tag = 'span' }: Omit<ChipProps, 'size'>) {
  return <Tag className={cn('chip chip-glass', className)}>{children}</Tag>;
}
