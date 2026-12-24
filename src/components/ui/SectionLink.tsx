import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type SectionLinkProps = {
  /** Bosh sahifadagi bo'lim id'si (masalan "loyihalar") */
  sectionId: string;
  /** Alohida sahifa (masalan "/blog"): berilsa, bo'lim o'rniga shu sahifaga olib boradi */
  to?: string;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  'aria-current'?: 'location' | undefined;
  tabIndex?: number;
};

/**
 * Bo'limga havola. Har qanday sahifadan `/#id` ga olib boradi;
 * scroll va fokusni ScrollManager boshqaradi.
 */
export function SectionLink({ sectionId, to, children, ...rest }: SectionLinkProps) {
  return (
    <Link to={to ?? { pathname: '/', hash: `#${sectionId}` }} {...rest}>
      {children}
    </Link>
  );
}
