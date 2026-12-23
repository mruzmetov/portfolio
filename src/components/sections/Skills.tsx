import type { CSSProperties } from 'react';
import { sections, skills, skillsUi } from '../../data/content';
import { BentoCard, type CardGlow, type CardTone } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Chip } from '../ui/Chip';

const AREAS = ['fe', 'be', 'tools'];
/** fe — urg'u kartasi (to'q sariq nur), be — oddiy + binafsha nur, tools — oddiy */
const LOOKS: Array<{ tone: CardTone; glow?: CardGlow[] }> = [
  { tone: 'accent', glow: [{ color: 'orange', at: 'tr' }] },
  { tone: 'default', glow: [{ color: 'violet', at: 'tr' }] },
  { tone: 'default' },
];

export function Skills() {
  return (
    <BlockSection meta={sections.skills} intro={skillsUi.intro}>
      <BentoGrid className="bento-skills">
        {skills.map((group, i) => {
          const look = LOOKS[i] ?? { tone: 'default' };
          return (
            <BentoCard key={group.title} area={AREAS[i]} tone={look.tone} glow={look.glow} className="gap-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-title">{group.title}</h3>
                <Chip className="shrink-0">{`${group.items.length} ${skillsUi.countSuffix}`}</Chip>
              </div>
              {/* Chiplar karta ochilganda navbat bilan chiqadi (index.css) */}
              <ul className="chip-stagger flex flex-wrap gap-2">
                {group.items.map((skill, n) => (
                  <li key={skill} style={{ '--i': n } as CSSProperties}>
                    <Chip size="md">{skill}</Chip>
                  </li>
                ))}
              </ul>
            </BentoCard>
          );
        })}
      </BentoGrid>
    </BlockSection>
  );
}
