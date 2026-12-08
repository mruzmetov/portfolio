import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type SectionLinkProps = {
  /** Bosh sahifadagi bo'lim id'si (masalan "loyihalar") */
  sectionId: string;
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
export function SectionLink({ sectionId, children, ...rest }: SectionLinkProps) {
  return (
    <Link to={{ pathname: '/', hash: `#${sectionId}` }} {...rest}>
      {children}
    </Link>
  );
}
