import { motion, useReducedMotion } from 'framer-motion';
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
  const reduce = useReducedMotion();
  // Chiplar karta ko'ringanda navbat bilan chiqadi (variant kartadan meros)
  const list = { hidden: {}, visible: { transition: reduce ? {} : { staggerChildren: 0.03, delayChildren: 0.15 } } };
  const item = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }
    : { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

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
              <motion.ul variants={list} className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <motion.li key={skill} variants={item}>
                    <Chip size="md">{skill}</Chip>
                  </motion.li>
                ))}
              </motion.ul>
            </BentoCard>
          );
        })}
      </BentoGrid>
    </BlockSection>
  );
}
