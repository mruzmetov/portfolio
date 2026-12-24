import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { nav, sections } from '../../data/content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { DESKTOP_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrolled } from '../../hooks/useScrolled';
import { useScrollLock } from '../../hooks/useScrollLock';
import { cn } from '../../lib/utils';
import { IconButton } from '../ui/IconButton';
import { LanguageLink } from '../ui/LanguageLink';
import { PillButton } from '../ui/PillButton';
import { SectionLink } from '../ui/SectionLink';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/** Faol bo'limni aniqlash faqat blok id'lari bo'yicha ("hozir" va "jarayon" kirmaydi) */
const SECTION_IDS = [
  sections.hero.id,
  sections.projects.id,
  sections.services.id,
  sections.about.id,
  sections.skills.id,
  sections.experience.id,
  sections.blog.id,
  sections.faq.id,
  sections.contact.id,
];

/*
 * Eslatma: `hidden` klassini `inline-flex`/`inline-grid` bazasi bor komponentlarga (PillButton, IconButton)
 * className orqali bermang — ko'rinish/yashirish alohida o'ram elementlarda.
 */
export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const scrolled = useScrolled(8);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const section = useActiveSection(SECTION_IDS, isHome);
  // Bosh sahifada — ko'rinib turgan bo'lim, boshqa joyda — shu sahifaning bandi (Blog)
  const activeId = isHome ? section : (nav.items.find(({ to }) => to && location.pathname.startsWith(to))?.id ?? null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Menyu qaysi tarix yozuvida ochilgan bo'lsa, faqat o'shanda ochiq: marshrut o'zgarsa
  // (havola yoki brauzer "Orqaga") yoki desktop kengligiga o'tilsa, menyu o'zi yopiladi.
  const [menuKey, setMenuKey] = useState<string | null>(null);
  const menuOpen = menuKey === location.key && !isDesktop;

  useScrollLock(menuOpen);

  useEffect(() => {
    if (isDesktop) setMenuKey(null);
  }, [isDesktop]);

  const closeMenu = useCallback(() => setMenuKey(null), []);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled ? 'true' : 'false'}>
        <div className="grid h-full grid-cols-[1fr_auto] items-center gap-3 pl-2 pr-[5px] lg:grid-cols-[1fr_auto_1fr]">
          <div className="justify-self-start">
            <Logo />
          </div>

          <nav aria-label={nav.mainLabel} className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {nav.items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id} className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="nav-faol"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-surface-2"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <SectionLink
                      sectionId={item.id}
                      to={item.to}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-sm xl:px-3.5 font-medium text-text transition-colors',
                        !isActive && 'hover:bg-surface-2/60',
                      )}
                    >
                      {item.label}
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <LanguageLink />
            <ThemeToggle />
            <div className="hidden lg:flex">
              <PillButton to={{ pathname: '/', hash: `#${nav.ctaTarget}` }} size="sm">
                {nav.cta}
              </PillButton>
            </div>
            <div className="flex lg:hidden">
              <IconButton
                label={nav.menuOpen}
                buttonRef={menuButtonRef}
                expanded={menuOpen}
                controls="mobil-menyu"
                onClick={() => setMenuKey(location.key)}
              >
                <span aria-hidden="true" className="flex w-[18px] flex-col gap-[5px]">
                  <span className="block h-[1.5px] w-full rounded bg-current" />
                  <span className="block h-[1.5px] w-3/5 self-end rounded bg-current" />
                </span>
              </IconButton>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        activeId={activeId}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
