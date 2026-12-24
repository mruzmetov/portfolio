import type { CSSProperties } from 'react';
import { sections, skills, skillsUi } from '../../data/content';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Chip } from '../ui/Chip';

const AREAS = ['fe', 'be', 'tools'];

export function Skills() {
  return (
    <BlockSection meta={sections.skills} intro={skillsUi.intro}>
      <BentoGrid className="bento-skills">
        {/* Birinchi guruh (frontend) — urg'u kartasi */}
        {skills.map((group, i) => (
          <BentoCard key={group.title} area={AREAS[i]} tone={i === 0 ? 'accent' : 'default'} className="gap-5">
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
        ))}
      </BentoGrid>
    </BlockSection>
  );
}
