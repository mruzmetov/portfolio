import { useRef } from 'react';
import { about, hero, now, profile, sections } from '../../data/content';
import { useTextLight } from '../../hooks/useReveal';
import { joinTitle } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { EyebrowChip } from '../ui/Chip';
import { Briefcase, Hammer, Server, type IconType } from '../ui/Icons';
import { OnlineDot } from '../ui/Status';

const NOW_ICONS: Record<(typeof now)[number]['id'], { Icon: IconType; className: string }> = {
  building: { Icon: Hammer, className: 'text-accent-ink' },
  freelance: { Icon: Briefcase, className: 'text-accent-ink' },
  servers: { Icon: Server, className: 'text-text' },
};

/** "Men haqimda": bio (urg'u kartasi) + "Hozir" (section#hozir) */
export function About() {
  const bioRef = useRef<HTMLParagraphElement>(null);
  useTextLight(bioRef);

  return (
    <BlockSection meta={sections.about}>
      <BentoGrid className="bento-about">
        <BentoCard area="bio" tone="accent" className="justify-between gap-8">
          <p ref={bioRef} className="text-body-lg text-text">
            {about.bio}
          </p>
          <ul data-stagger="" aria-label={hero.factsLabel} className="flex flex-wrap gap-2">
            {hero.facts.map((fact) => (
              <li key={fact} className="chip chip-md">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-muted" />
                {fact}
              </li>
            ))}
            <li className="chip chip-md">
              <OnlineDot />
              {profile.status}
            </li>
          </ul>
        </BentoCard>

        <BentoCard as="section" area="now" id={sections.now.id} aria-labelledby="hozir-sarlavha" className="gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="hozir-sarlavha" className="text-h2-card">
              {joinTitle(sections.now.title)}
            </h2>
            <EyebrowChip>{sections.now.note}</EyebrowChip>
          </div>
          <ul data-stagger="" className="grid gap-3 md:grid-cols-3 lg:grid-cols-1">
            {now.map((item) => {
              const { Icon, className } = NOW_ICONS[item.id];
              return (
                <li key={item.id} className="flex flex-col items-start gap-2 rounded-(--r-tile) bg-surface-2 p-4">
                  <span className="chip bg-surface">
                    <Icon size={16} className={className} />
                    {item.label}
                  </span>
                  <h3 className="text-body mt-1 font-semibold">{item.title}</h3>
                  <p className="text-small text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </BentoCard>
      </BentoGrid>
    </BlockSection>
  );
}
