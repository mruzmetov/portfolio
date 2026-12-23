import { Fragment, type CSSProperties } from 'react';
import { contacts, hero, nav, profile, sections, ui } from '../../../data/content';
import { isExternal } from '../../../lib/utils';
import { Avatar } from '../../ui/Avatar';
import { BentoCard } from '../../ui/BentoCard';
import { EyebrowChip } from '../../ui/Chip';
import { contactIcons } from '../../ui/contactIcons';
import { IconButton } from '../../ui/IconButton';
import { PillButton } from '../../ui/PillButton';
import { RoleRotator } from '../../ui/RoleRotator';

/** h1: har bir so'z alohida qatorda, niqob ichidan ko'tariladi (CSS .name-word, stagger .08s) */
function KineticName() {
  const words = profile.fullName.split(' ');

  return (
    <h1 id="bosh-sarlavha" className="text-display">
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
            <span className="name-word block" style={{ '--i': i } as CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </h1>
  );
}

/** Profil kartasi (intro): avatar, eyebrow, h1, rol rotatori, tagline, CTA va ijtimoiy ikonkalar */
export function ProfileCard() {
  return (
    <BentoCard
      area="intro"
      tone="glass"
      size="lg"
      glow={[
        { color: 'orange', at: 'tl' },
        { color: 'violet', at: 'br' },
      ]}
      className="gap-5 md:gap-6"
    >
      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        <Avatar asset={hero.portrait} />
        <EyebrowChip>
          {sections.hero.label}
          <span aria-hidden="true">·</span>
          {sections.hero.note}
        </EyebrowChip>
      </div>

      <div className="flex flex-col gap-3">
        <KineticName />
        <RoleRotator roles={profile.roles} srLabel={hero.rolesSrLabel} />
      </div>

      <p className="text-body-lg max-w-[34ch] text-text">{profile.tagline}</p>

      <div className="mt-auto flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <PillButton to={{ pathname: '/', hash: `#${hero.primaryCta.target}` }} fullWidthMobile>
          {hero.primaryCta.label}
        </PillButton>
        <ul aria-label={nav.menuSocials} className="flex flex-wrap gap-2">
          {contacts.links.filter((link) => hero.socialIds.includes(link.id)).map((link) => {
            const Icon = contactIcons[link.id];
            return (
              <li key={link.id}>
                <IconButton
                  href={link.href}
                  label={isExternal(link.href) ? `${link.label} ${ui.externalHint}` : link.label}
                  title={link.handle}
                  surface="card"
                >
                  <Icon size={18} />
                </IconButton>
              </li>
            );
          })}
        </ul>
      </div>
    </BentoCard>
  );
}
