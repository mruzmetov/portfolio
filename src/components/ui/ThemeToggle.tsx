import { AnimatePresence, motion } from 'framer-motion';
import { nav, ui } from '../../data/content';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../lib/utils';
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

  const icon = (
    <span className="relative grid size-5 place-items-center overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.25 }}
          className="grid place-items-center"
        >
          {isDark ? <Moon size={18} /> : <Sun size={18} />}
        </motion.span>
      </AnimatePresence>
    </span>
  );

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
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
      onClick={toggleTheme}
      aria-label={action}
      title={action}
      className={cn('icon-btn', className)}
    >
      {icon}
    </button>
  );
}
