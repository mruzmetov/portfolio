import type { MouseEventHandler, ReactNode, Ref } from 'react';
import { cn, isExternal } from '../../lib/utils';

type CommonProps = {
  /** Ekran o'quvchi uchun nom (aria-label) */
  label: string;
  title?: string;
  /** `card` — karta ichida (surface-2 fon), `page` — sahifada (shaffof), `accent` — asosiy amal (urg'u fonida) */
  surface?: 'card' | 'page' | 'accent';
  className?: string;
  children: ReactNode;
};

type IconButtonProps = CommonProps &
  (
    | { href: string; onClick?: never; pressed?: never; disabled?: never; buttonRef?: never; controls?: never; expanded?: never }
    | {
        href?: never;
        onClick?: MouseEventHandler<HTMLButtonElement>;
        pressed?: boolean;
        disabled?: boolean;
        buttonRef?: Ref<HTMLButtonElement>;
        controls?: string;
        expanded?: boolean;
      }
  );

/** 44×44 dumaloq ikonka tugmasi yoki havolasi (mavzu, nusxalash, menyu, yopish, pauza, ijtimoiy) */
export function IconButton(props: IconButtonProps) {
  const { label, title, surface = 'page', className, children } = props;
  const classes = cn(
    'icon-btn',
    surface === 'card' && 'icon-btn-card',
    surface === 'accent' && 'icon-btn-accent',
    className,
  );

  if (props.href !== undefined) {
    const external = isExternal(props.href);
    return (
      <a
        href={props.href}
        aria-label={label}
        title={title}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={props.buttonRef}
      type="button"
      aria-label={label}
      title={title}
      aria-pressed={props.pressed}
      aria-controls={props.controls}
      aria-expanded={props.expanded}
      disabled={props.disabled}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
