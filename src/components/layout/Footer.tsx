import { useRef } from 'react';
import { contacts, footer, nav, profile, ui } from '../../data/content';
import { TABLET_UP_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { useReveal, useTitleReveal } from '../../hooks/useReveal';
import { scrollToTarget } from '../../lib/scroll';
import { isExternal } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { ConstellationCanvas } from '../ui/ConstellationCanvas';
import { contactIcons } from '../ui/contactIcons';
import { ArrowRight, ArrowUp, ArrowUpRight, MapPin } from '../ui/Icons';
import { PillButton } from '../ui/PillButton';
import { SectionLink } from '../ui/SectionLink';
import { OnlineDot } from '../ui/Status';

function backToTop() {
  scrollToTarget(null, true);
  document.getElementById('main')?.focus({ preventScroll: true });
}

type ContactLink = (typeof contacts.links)[number];

/** To'g'ridan-to'g'ri aloqa: manzilning o'zi ko'rinadi, shuning uchun ijtimoiy tarmoqlar ro'yxatida takrorlanmaydi */
const isDirect = ({ id }: ContactLink) => id === 'telegram' || id === 'email';

/** Bitta kontakt qatori. `showHandle` — nom o'rniga manzil (@foydalanuvchi, email) */
function ContactRow({ link, showHandle = false }: { link: ContactLink; showHandle?: boolean }) {
  const Icon = contactIcons[link.id];
  const external = isExternal(link.href);

  return (
    <li>
      <a
        href={link.href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group/row inline-flex min-h-11 items-center gap-3 text-body"
      >
        <Icon size={18} className="shrink-0 text-muted" />
        {showHandle ? (
          <span>
            <span className="sr-only">{link.label}: </span>
            {link.handle}
          </span>
        ) : (
          <span>{link.label}</span>
        )}
        {external && (
          <>
            <ArrowUpRight size={14} className="nudge nudge-ur shrink-0 text-muted" />
            <span className="sr-only">{ui.externalHint}</span>
          </>
        )}
      </a>
    </li>
  );
}

/** Footer: bitta shisha karta — lead, CTA va kontaktlar, ijtimoiy tarmoqlar, sahifalar, pastki qator */
export function Footer() {
  const tabletUp = useMediaQuery(TABLET_UP_QUERY);
  const ref = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  useReveal(ref);
  useTitleReveal(leadRef);

  return (
    <footer className="relative isolate pb-4 pt-(--block-space) md:pb-8">
      {/* Constellation: faqat ≥768, 50% zichlik, footer ko'ringandagina ishlaydi */}
      {tabletUp && <ConstellationCanvas density={0.5} className="constellation-footer" />}

      <div ref={ref} className="shell">
        <BentoCard tone="glass" size="lg" className="p-7 md:p-8 lg:p-10">
          <div data-stagger="" className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col items-start gap-6 md:col-span-2 lg:col-span-6">
              <p ref={leadRef} className="text-title-lg max-w-[20ch]">
                {footer.lead}
              </p>
              <PillButton to={{ pathname: '/', hash: `#${nav.ctaTarget}` }} fullWidthMobile>
                {nav.cta}
              </PillButton>
              <ul className="flex flex-col md:flex-row md:flex-wrap md:gap-x-7 lg:mt-auto lg:flex-col">
                {contacts.links.filter(isDirect).map((link) => (
                  <ContactRow key={link.id} link={link} showHandle />
                ))}
                <li className="inline-flex min-h-11 items-center gap-3 text-body">
                  <span className="grid size-[18px] shrink-0 place-items-center">
                    <OnlineDot />
                  </span>
                  {profile.status}
                </li>
              </ul>
            </div>

            <nav aria-labelledby="footer-ijtimoiy" className="lg:col-span-3">
              <h2 id="footer-ijtimoiy" className="label-mono text-muted">
                {footer.socialsTitle}
              </h2>
              <ul className="mt-3 flex flex-col">
                {contacts.links
                  .filter((link) => !isDirect(link))
                  .map((link) => (
                    <ContactRow key={link.id} link={link} />
                  ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-sahifalar" className="lg:col-span-3">
              <h2 id="footer-sahifalar" className="label-mono text-muted">
                {footer.pagesTitle}
              </h2>
              <ul className="mt-3 flex flex-col">
                {nav.items.map((item) => (
                  <li key={item.id}>
                    <SectionLink
                      sectionId={item.id}
                      to={item.to}
                      className="group/row inline-flex min-h-11 items-center gap-2 text-body"
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={14} className="nudge nudge-x shrink-0 text-muted" />
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="text-small mt-10 flex flex-col gap-3 border-t border-border pt-4 text-muted md:flex-row md:items-center md:justify-between">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{footer.copyright}</span>
              {/* Telefonda ikkinchi qism yangi qatorga tushadi — nuqta osilib qolmasin */}
              <span aria-hidden="true" className="hidden md:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} className="shrink-0" />
                {footer.madeIn}
              </span>
            </p>
            <button
              type="button"
              onClick={backToTop}
              className="group/row inline-flex min-h-11 items-center gap-3 self-start rounded-full text-text md:self-auto"
            >
              <span>{footer.backToTop}</span>
              <span aria-hidden="true" className="icon-btn icon-btn-card group-hover/row:border-border-strong">
                <ArrowUp size={18} />
              </span>
            </button>
          </div>
        </BentoCard>
      </div>
    </footer>
  );
}
