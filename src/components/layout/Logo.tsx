import { Link } from 'react-router-dom';
import { nav, profile } from '../../data/content';
import { cn } from '../../lib/utils';

/** Logotip: 10px gradient nuqta + profile.logo (Geist 600 18px), min balandlik 44px */
export function Logo({ onClick, className }: { onClick?: () => void; className?: string }) {
  return (
    <Link
      to="/"
      aria-label={nav.logoLabel}
      onClick={onClick}
      className={cn('inline-flex min-h-11 items-center gap-2.5 rounded-full px-2 text-lg font-semibold tracking-tight', className)}
    >
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundImage: 'var(--grad-accent)' }} />
      <span aria-hidden="true">{profile.logo}</span>
    </Link>
  );
}
