import type { MouseEventHandler, ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { cn, isExternal } from '../../lib/utils';
import { ArrowRight, type IconType } from './Icons';

type Variant = 'primary' | 'outline';

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  /** `md` — 48px, `sm` — 44px */
  size?: 'md' | 'sm';
  /** Mobilda butun kenglikni egallaydi */
  fullWidthMobile?: boolean;
  icon?: IconType;
  className?: string;
  onClick?: MouseEventHandler<HTMLElement>;
};

type PillButtonProps = CommonProps &
  (
    | { to: To; href?: never; type?: never; disabled?: never; srHint?: never }
    | { href: string; to?: never; type?: never; disabled?: never; srHint?: string }
    | { to?: never; href?: never; type?: 'button' | 'submit'; disabled?: boolean; srHint?: never }
  );

/**
 * Pill tugma. Primary: gradient fon (hover'da background-position 0 → 100%, glow),
 * o'ngdagi qora aylanada strelka almashuvi. Outline: shaffof fon, border-strong chegara.
 */
export function PillButton(props: PillButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    fullWidthMobile = false,
    icon: Icon = ArrowRight,
    className,
    onClick,
  } = props;

  const classes = cn(
    'pill',
    variant === 'primary' ? 'pill-primary' : 'pill-outline',
    size === 'sm' && 'pill-sm',
    fullWidthMobile && 'w-full md:w-auto',
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className="pill-disc">
        <Icon size={16} className="pill-arrow pill-arrow-out" />
        <Icon size={16} className="pill-arrow pill-arrow-in" />
      </span>
    </>
  );

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (props.href !== undefined) {
    const external = isExternal(props.href);
    return (
      <a
        href={props.href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
        {props.srHint && <span className="sr-only"> {props.srHint}</span>}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      className={classes}
      onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
    >
      {content}
    </button>
  );
}
