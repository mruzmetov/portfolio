import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, type RefObject } from 'react';
import { contacts, nav, ui } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE } from '../../lib/motion';
import { cn } from '../../lib/utils';
import { contactIcons } from '../ui/contactIcons';
import { IconButton } from '../ui/IconButton';
import { ArrowRight, ArrowUpRight, Close } from '../ui/Icons';
import { SectionLink } from '../ui/SectionLink';
import { AvailabilityStatus, TashkentClock } from '../ui/Status';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Logo } from './Logo';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  activeId: string | null;
  /** Menyu yopilganda fokus qaytadigan tugma (hamburger) */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Mobil va planshet (<1024) uchun panel-menyu (dialog): overlay + yuqoridan tushadigan karta */
export function MobileMenu({ open, onClose, activeId, returnFocusRef }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Ochilganda fokusni menyu ichiga ko'chiramiz
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // Yopilganda fokus menyu ichida qolgan bo'lsa (Escape, yopish tugmasi, overlay, brauzer "Orqaga"), uni hamburger
  // tugmasiga qaytaramiz — aks holda menyu DOM'dan olinganda fokus body'ga tushib qoladi.
  // Bo'lim havolasi yoki logotip bosilganda fokusni ScrollManager oldinroq ko'chirgan bo'ladi.
  useEffect(() => {
    if (open) return;
    const dialog = dialogRef.current;
    if (!dialog || !dialog.contains(document.activeElement)) return;
    const button = returnFocusRef.current;
    if (button && button.offsetParent !== null) button.focus();
    else document.getElementById('main')?.focus({ preventScroll: true });
  }, [open, returnFocusRef]);

  // Escape bilan yopish va fokusni menyu ichida ushlab turish (focus trap)
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const socials = contacts.links.filter((link) => link.id !== 'email');

  const panelMotion = reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.25 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        initial: { opacity: 0, y: -8, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: EASE } },
        exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15, ease: EASE } },
      };

  const itemVariants = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }
    : { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } } };

  return (
    <AnimatePresence>
      {open && (
        <div key="mobil-menyu" className="fixed inset-0 z-[60] lg:hidden">
          <motion.div
            aria-hidden="true"
            className="menu-overlay absolute inset-0"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          />

          <motion.div
            ref={dialogRef}
            id="mobil-menyu"
            role="dialog"
            aria-modal="true"
            aria-label={nav.menuTitle}
            className="absolute inset-x-3 top-3 flex max-h-[calc(100svh-24px)] origin-top-right flex-col overflow-y-auto overscroll-contain rounded-(--r-card-lg) border border-border bg-surface p-3 shadow-(--shadow-card-hover) md:left-auto md:right-6 md:w-[400px]"
            {...panelMotion}
          >
            {/* 1. Logotip + yopish */}
            <div className="flex min-h-14 shrink-0 items-center justify-between pl-1">
              <Logo onClick={onClose} />
              <IconButton label={nav.menuClose} buttonRef={closeRef} onClick={onClose}>
                <Close size={20} />
              </IconButton>
            </div>

            {/* 2. Navigatsiya */}
            <nav aria-label={nav.mobileLabel} className="mt-2">
              <motion.ul
                className="flex flex-col gap-1"
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: reduce ? {} : { staggerChildren: 0.04, delayChildren: 0.05 } } }}
              >
                {nav.items.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li key={item.id} variants={itemVariants}>
                      <SectionLink
                        sectionId={item.id}
                        to={item.to}
                        onClick={onClose}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'group/row relative flex min-h-14 items-center justify-between gap-4 rounded-(--r-tile) px-4 py-2 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-text transition-colors hover:bg-surface-2 focus-visible:bg-surface-2',
                          isActive && 'bg-surface-2',
                        )}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-3 left-0 w-[3px] rounded-full"
                            style={{ backgroundImage: 'var(--grad-accent-y)' }}
                          />
                        )}
                        <span className="min-w-0">{item.label}</span>
                        <ArrowRight size={20} className="nudge nudge-x shrink-0 text-muted" />
                      </SectionLink>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            {/* 3. Ajratgich */}
            <div aria-hidden="true" className="mx-1 my-3 h-px shrink-0 bg-border" />

            {/* 4. Holat + soat | mavzu */}
            <div className="grid shrink-0 grid-cols-2 gap-2">
              <div className="flex min-h-14 flex-col justify-center gap-1 rounded-(--r-tile) bg-surface-2 px-4 py-2">
                <AvailabilityStatus />
                <TashkentClock />
              </div>
              <ThemeToggle withLabel />
            </div>

            {/* 5. Ijtimoiy havolalar */}
            <ul aria-label={nav.menuSocials} className="mt-3 flex shrink-0 flex-wrap gap-2">
              {socials.map((link) => {
                const Icon = contactIcons[link.id];
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip group/row min-h-11 gap-2 px-4 text-sm transition-colors hover:bg-border"
                    >
                      <Icon size={16} className="text-muted" />
                      {link.label}
                      <ArrowUpRight size={14} className="nudge nudge-ur text-muted" />
                      <span className="sr-only">{ui.externalHint}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
