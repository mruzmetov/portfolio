import { sections, services, servicesUi, type ServiceId } from '../../data/content';
import { BentoCard, type CardGlow } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Chip } from '../ui/Chip';
import { Bot, Browser, Code, Server, type IconType } from '../ui/Icons';

const LOOKS: Record<ServiceId, { Icon: IconType; ink: string; glow: CardGlow }> = {
  web: { Icon: Browser, ink: 'text-accent-ink', glow: { color: 'orange', at: 'tr' } },
  api: { Icon: Code, ink: 'text-accent-2-ink', glow: { color: 'violet', at: 'tr' } },
  bot: { Icon: Bot, ink: 'text-accent-2-ink', glow: { color: 'violet', at: 'br' } },
  server: { Icon: Server, ink: 'text-accent-ink', glow: { color: 'orange', at: 'br' } },
};

/** Xizmatlar: 4 yo'nalish. "Men haqimda" dagi son va savol-javobdagi ro'yxat ham shu ma'lumotga mos. */
export function Services() {
  return (
    <BlockSection meta={sections.services} intro={servicesUi.intro}>
      <BentoGrid as="ul" className="bento-services">
        {services.map(({ id, title, text, tech }) => {
          const { Icon, ink, glow } = LOOKS[id];
          return (
            <BentoCard as="li" key={id} area={id} glow={[glow]} className="gap-4">
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-(--r-tile) border border-border bg-surface-2">
                <Icon size={24} className={ink} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-title">{title}</h3>
                <p className="text-body max-w-[52ch] text-muted">{text}</p>
              </div>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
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
