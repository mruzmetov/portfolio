import { sections } from '../../../data/content';
import { BentoGrid } from '../../ui/BentoGrid';
import { ConstellationCanvas } from '../../ui/ConstellationCanvas';
import { ClockCard } from './ClockCard';
import { CtaCard } from './CtaCard';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { PhotoCard } from './PhotoCard';
import { ProfileCard } from './ProfileCard';
import { StackCard } from './StackCard';
import { StatsCard } from './StatsCard';
import { StatusCard } from './StatusCard';

/**
 * Birinchi ekran bentosi (8 karta). Orqada: atrof nuri (section::before) va constellation canvas.
 * DOM tartibi: intro, photo, clock, status, stats, project, stack, cta (= mobil vizual tartib).
 */
export function Hero() {
  return (
    <section
      id={sections.hero.id}
      aria-labelledby="bosh-sarlavha"
      tabIndex={-1}
      data-focus-target
      className="page-glow relative isolate pt-(--hero-top)"
    >
      <ConstellationCanvas />
      <div className="shell">
        <BentoGrid reveal="mount" delayChildren={0.1} className="bento-hero">
          <ProfileCard />
          <PhotoCard />
          <ClockCard />
          <StatusCard />
          <StatsCard />
          <FeaturedProjectCard />
          <StackCard />
          <CtaCard />
        </BentoGrid>
      </div>
    </section>
  );
}
