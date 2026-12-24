import { useId } from 'react';
import { contacts, footer, nav, profile, ui } from '../../data/content';
import { TABLET_UP_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { isExternal, prefersReducedMotion } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { ConstellationCanvas } from '../ui/ConstellationCanvas';
import { contactIcons } from '../ui/contactIcons';
import { ArrowRight, ArrowUp, ArrowUpRight, MapPin } from '../ui/Icons';
import { PillButton } from '../ui/PillButton';
import { SectionLink } from '../ui/SectionLink';

function backToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  document.getElementById('main')?.focus({ preventScroll: true });
}

/**
 * Pastdagi gradient ism (bezak). SVG textLength bilan kenglikka aniq sig'adi — gorizontal scroll bo'lmaydi.
 * ≤767 da ikki qator (ism / familiya), aks holda bitta qator. Pastga qarab 100% → 10% xiralashadi.
 */
function Wordmark() {
  const id = useId().replace(/:/g, '');
  const [first, ...restWords] = profile.fullName.split(' ');
  const rest = restWords.join(' ');

  const gradient = (gradientId: string) => (
    <defs>
      <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--grad-stop-1)' }} />
        <stop offset="0.5" style={{ stopColor: 'var(--grad-stop-2)' }} />
        <stop offset="1" style={{ stopColor: 'var(--grad-stop-3)' }} />
      </linearGradient>
    </defs>
  );

  const textProps = {
    x: 0,
    textLength: 1000,
    lengthAdjust: 'spacingAndGlyphs' as const,
    fontWeight: 600,
    style: { fontFamily: 'var(--font-sans)' },
  };

  return (
    <div
      aria-hidden="true"
      className="select-none pb-6 pt-8 md:pb-10 md:pt-12"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, #000, rgb(0 0 0 / 0.1))',
        maskImage: 'linear-gradient(to bottom, #000, rgb(0 0 0 / 0.1))',
      }}
    >
      <svg viewBox="0 0 1000 372" className="block h-auto w-full md:hidden">
        {gradient(`${id}-m`)}
        <text {...textProps} y={162} fontSize={212} fill={`url(#${id}-m)`}>
          {first}
        </text>
        {rest && (
          <text {...textProps} y={352} fontSize={212} fill={`url(#${id}-m)`}>
            {rest}
          </text>
        )}
      </svg>
      <svg viewBox="0 0 1000 116" className="hidden h-auto w-full md:block">
        {gradient(`${id}-d`)}
        <text {...textProps} y={92} fontSize={122} fill={`url(#${id}-d)`}>
          {profile.fullName}
        </text>
      </svg>
    </div>
  );
}

/** Footer: shisha karta (lead + CTA, ijtimoiy tarmoqlar, sahifalar, pastki qator) va gradient ism */
export function Footer() {
  const tabletUp = useMediaQuery(TABLET_UP_QUERY);

  return (
    <footer className="relative isolate pt-(--block-space)">
      {/* Constellation: faqat ≥768, 50% zichlik, footer ko'ringandagina ishlaydi */}
      {tabletUp && <ConstellationCanvas density={0.5} className="constellation-footer" />}

      <div className="shell">
        <BentoCard tone="glass" size="lg" className="p-7 md:p-8 lg:p-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col items-start gap-6 md:col-span-2 lg:col-span-6">
              <p className="text-title-lg max-w-[20ch]">{footer.lead}</p>
              <PillButton to={{ pathname: '/', hash: `#${nav.ctaTarget}` }} fullWidthMobile>
                {nav.cta}
              </PillButton>
            </div>

            <nav aria-labelledby="footer-ijtimoiy" className="lg:col-span-3">
              <h2 id="footer-ijtimoiy" className="label-mono text-muted">
                {footer.socialsTitle}
              </h2>
              <ul className="mt-3 flex flex-col">
                {contacts.links.map((link) => {
                  const Icon = contactIcons[link.id];
                  const external = isExternal(link.href);
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group/row inline-flex min-h-11 items-center gap-3 text-body"
                      >
                        <Icon size={18} className="shrink-0 text-muted" />
                        <span>{link.label}</span>
                        {external && (
                          <>
                            <ArrowUpRight size={14} className="nudge nudge-ur shrink-0 text-muted" />
                            <span className="sr-only">{ui.externalHint}</span>
                          </>
                        )}
                      </a>
                    </li>
                  );
                })}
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
              <span aria-hidden="true">·</span>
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

        <Wordmark />
      </div>
    </footer>
  );
}
