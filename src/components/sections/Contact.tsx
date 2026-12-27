import { Fragment, useRef } from 'react';
import { contact, contacts, profile, sections, ui } from '../../data/content';
import { useCopy } from '../../hooks/useCopy';
import { useTitleReveal } from '../../hooks/useReveal';
import { joinTitle } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { EyebrowChip } from '../ui/Chip';
import { contactIcons } from '../ui/contactIcons';
import { IconButton } from '../ui/IconButton';
import { ArrowUpRight, Check, Copy } from '../ui/Icons';
import { OnlineDot } from '../ui/Status';
import { Toast } from '../ui/Toast';
import { ContactForm } from './ContactForm';

/**
 * Handle'da "/" dan keyin yumshoq bo'linish nuqtasi (<wbr>): tor plitkada
 * "github.com/username" so'z o'rtasidan emas, "/" dan keyin bo'linadi.
 * `overflow-wrap: anywhere` faqat juda uzun bo'lak uchun zaxira bo'lib qoladi.
 */
function breakAfterSlash(handle: string) {
  const parts = handle.split('/');
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <>
          /<wbr />
        </>
      )}
    </Fragment>
  ));
}

/** Aloqa bloki (BlockHeader'siz): sarlavha kartasi, email, ijtimoiy tarmoqlar va forma */
export function Contact() {
  const { copy, copied, toast } = useCopy(contacts.email, contact);
  const socials = contacts.links.filter((link) => link.id !== 'email');
  const titleRef = useRef<HTMLHeadingElement>(null);
  useTitleReveal(titleRef);

  return (
    <BlockSection meta={sections.contact} header={false}>
      <BentoGrid className="bento-contact">
        <BentoCard
          area="head"
          size="lg"
          className="justify-between gap-8"
        >
          <div className="flex flex-col items-start gap-5">
            <EyebrowChip>{sections.contact.note}</EyebrowChip>
            <h2 ref={titleRef} id={`${sections.contact.id}-sarlavha`} className="text-h-contact text-accent-ink">
              {joinTitle(sections.contact.title)}
            </h2>
            <p className="text-body-lg max-w-[46ch] text-muted">{contact.intro}</p>
          </div>
          <p className="text-small flex items-center gap-2.5 text-text">
            <OnlineDot />
            {profile.status}
          </p>
        </BentoCard>

        <BentoCard area="email" className="justify-between gap-4">
          <p className="label-mono text-muted">{contact.emailLabel}</p>
          <div className="flex items-center justify-between gap-3">
            <a
              href={`mailto:${contacts.email}`}
              className="text-link inline-flex min-h-11 min-w-0 items-center py-2 text-[clamp(1.125rem,0.9rem+1vw,1.625rem)] font-medium leading-tight [overflow-wrap:anywhere]"
            >
              {contacts.email}
            </a>
            <IconButton label={contact.copy} title={contact.copy} surface="card" onClick={copy}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </IconButton>
          </div>
        </BentoCard>

        <BentoCard area="soc" className="gap-4">
          <p className="label-mono text-muted">{contact.socialsLabel}</p>
          {/* lg dan kichikda ro'yxat, lg+ da to'liq kenglikdagi kartada 3 ustun */}
          <ul data-stagger="" className="grid gap-2 lg:grid-cols-3">
            {socials.map((link) => {
              const Icon = contactIcons[link.id];
              return (
                <li key={link.id} className="min-w-0">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/row flex h-full min-h-14 items-center gap-3 rounded-(--r-tile) bg-surface-2 px-4 py-3 transition-colors hover:bg-border"
                  >
                    <Icon size={20} className="shrink-0 text-muted" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-body font-medium">{link.label}</span>
                      <span className="text-small text-muted [overflow-wrap:anywhere]">{breakAfterSlash(link.handle)}</span>
                    </span>
                    <ArrowUpRight size={16} className="nudge nudge-ur shrink-0 text-muted" />
                    <span className="sr-only">{ui.externalHint}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </BentoCard>

        <BentoCard area="form" size="lg">
          <ContactForm />
        </BentoCard>
      </BentoGrid>
      <Toast message={toast?.message ?? null} tone={toast?.tone} />
    </BlockSection>
  );
}
