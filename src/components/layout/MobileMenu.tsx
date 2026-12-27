import { useEffect, useRef, type RefObject } from 'react';
import { contacts, nav, ui } from '../../data/content';
import { usePresence } from '../../hooks/usePresence';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn, prefersReducedMotion } from '../../lib/utils';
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
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { shown, leaving, remove } = usePresence(open ? 'open' : null);

  useGSAP(
    () => {
      if (!shown) return;
      const still = prefersReducedMotion();
      const hidden = { opacity: 0, y: still ? 0 : -16, scale: still ? 1 : 0.96 };
      if (leaving) {
        gsap
          .timeline({ defaults: { duration: 0.2, ease: 'power2.in' }, onComplete: remove })
          .to('.menu-overlay', { opacity: 0 }, 0)
          .to(dialogRef.current, hidden, 0);
        return;
      }
      gsap
        .timeline()
        .from('.menu-overlay', { opacity: 0, duration: 0.3, ease: 'none' }, 0)
        .from(dialogRef.current, { ...hidden, duration: 0.5, clearProps: 'transform' }, 0)
        .from('[data-menu-row]', { opacity: 0, y: still ? 0 : 20, duration: 0.6, stagger: 0.045, clearProps: 'transform' }, 0.08);
    },
    { dependencies: [shown, leaving], scope: rootRef, revertOnUpdate: true },
  );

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

  if (!shown) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[60] lg:hidden">
      <div aria-hidden="true" className="menu-overlay absolute inset-0" onClick={onClose} />

      {/* data-lenis-prevent: past ekranda menyuning o'zi aylanadi, ostidagi sahifa emas */}
      <div
        ref={dialogRef}
        id="mobil-menyu"
        role="dialog"
        aria-modal="true"
        aria-label={nav.menuTitle}
        data-lenis-prevent=""
        className="absolute inset-x-3 top-3 flex max-h-[calc(100svh-24px)] origin-top-right flex-col overflow-y-auto overscroll-contain rounded-(--r-card-lg) border border-border bg-surface p-3 shadow-(--shadow-card-hover) md:left-auto md:right-6 md:w-[400px]"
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
          <ul className="flex flex-col gap-1">
            {nav.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} data-menu-row="">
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
                      <span aria-hidden="true" className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-accent" />
                    )}
                    <span className="min-w-0">{item.label}</span>
                    <ArrowRight size={20} className="nudge nudge-x shrink-0 text-muted" />
                  </SectionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 3. Ajratgich */}
        <div aria-hidden="true" className="mx-1 my-3 h-px shrink-0 bg-border" />

        {/* 4. Holat + soat | mavzu */}
        <div data-menu-row="" className="grid shrink-0 grid-cols-2 gap-2">
          <div className="flex min-h-14 flex-col justify-center gap-1 rounded-(--r-tile) bg-surface-2 px-4 py-2">
            <AvailabilityStatus />
            <TashkentClock />
          </div>
          <ThemeToggle withLabel />
        </div>

        {/* 5. Ijtimoiy havolalar */}
        <ul data-menu-row="" aria-label={nav.menuSocials} className="mt-3 flex shrink-0 flex-wrap gap-2">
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
      </div>
    </div>
  );
}
