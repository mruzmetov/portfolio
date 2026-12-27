import { useRef } from 'react';
import { nav, ui } from '../../data/content';
import { useTheme } from '../../hooks/useTheme';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { Moon, Sun } from './Icons';

type ThemeToggleProps = {
  className?: string;
  /** Mobil menyu plitkasi: butun plitka tugma, ichida `nav.menuTheme` yorlig'i */
  withLabel?: boolean;
};

/** Qorong'i / yorug' mavzu almashtirgichi: qorong'ida Moon, yorug'da Sun */
export function ThemeToggle({ className, withLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const action = isDark ? ui.theme.toLight : ui.theme.toDark;
  const iconRef = useRef<HTMLSpanElement>(null);
  const { contextSafe } = useGSAP();

  const handleClick = contextSafe(() => {
    toggleTheme();
    if (prefersReducedMotion()) return;
    gsap.fromTo(iconRef.current, { y: 20, rotation: -90 }, { y: 0, rotation: 0, duration: 0.6, clearProps: 'transform' });
  });

  const icon = (
    <span className="relative grid size-5 place-items-center overflow-hidden" aria-hidden="true">
      <span ref={iconRef} className="grid place-items-center">
        {isDark ? <Moon size={18} /> : <Sun size={18} />}
      </span>
    </span>
  );

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={handleClick}
        // Ko'rinadigan yorliq ("Mavzu") nomning boshida turadi (WCAG 2.5.3)
        aria-label={`${nav.menuTheme}: ${action}`}
        title={action}
        className={cn(
          'flex min-h-14 w-full items-center justify-between gap-3 rounded-(--r-tile) bg-surface-2 px-4 text-left text-text transition-colors hover:bg-border',
          className,
        )}
      >
        <span className="text-small font-medium">{nav.menuTheme}</span>
        <span className="grid size-9 place-items-center rounded-full border border-border-strong">{icon}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={action}
      title={action}
      className={cn('icon-btn', className)}
    >
      {icon}
    </button>
  );
}
