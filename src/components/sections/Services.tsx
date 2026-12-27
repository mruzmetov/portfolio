import { sections, services, servicesUi, type ServiceId } from '../../data/content';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Chip } from '../ui/Chip';
import { Bot, Browser, Code, Server, type IconType } from '../ui/Icons';

const ICONS: Record<ServiceId, IconType> = { web: Browser, api: Code, bot: Bot, server: Server };

/** Xizmatlar: 4 yo'nalish. "Men haqimda" dagi son va savol-javobdagi ro'yxat ham shu ma'lumotga mos. */
export function Services() {
  return (
    <BlockSection meta={sections.services} intro={servicesUi.intro}>
      <BentoGrid as="ul" className="bento-services">
        {services.map(({ id, title, text, tech }) => {
          const Icon = ICONS[id];
          return (
            <BentoCard as="li" key={id} area={id} className="gap-4">
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-(--r-tile) border border-border bg-surface-2">
                <Icon size={24} className="text-accent-ink" />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-title">{title}</h3>
                <p className="text-body max-w-[52ch] text-muted">{text}</p>
              </div>
              <ul data-stagger="" className="mt-auto flex flex-wrap gap-1.5 pt-1">
                {tech.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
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
