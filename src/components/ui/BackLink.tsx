import type { ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { ArrowLeft } from './Icons';

/** Ichki sahifa tepasidagi "orqaga" havolasi (loyiha va maqola sahifalarida) */
export function BackLink({ to, children }: { to: To; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group/row inline-flex min-h-11 items-center gap-3 rounded-full border border-border-strong py-1.5 pl-1.5 pr-5 text-[15px] font-medium text-text transition-colors hover:bg-surface-2"
    >
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-surface-2">
        <ArrowLeft size={16} />
      </span>
      {children}
    </Link>
  );
}
