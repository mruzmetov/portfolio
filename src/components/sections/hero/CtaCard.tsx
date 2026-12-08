import { hero, sections } from '../../../data/content';
import { joinTitle } from '../../../lib/utils';
import { BentoCard } from '../../ui/BentoCard';
import { ArrowRight } from '../../ui/Icons';

/** Bog'lanish kartasi (gradient, interaktiv) → Aloqa bloki */
export function CtaCard() {
  return (
    <BentoCard
      area="cta"
      tone="gradient"
      to={{ pathname: '/', hash: `#${hero.secondaryCta.target}` }}
      className="min-h-[140px] justify-between gap-6"
    >
      <p className="text-[15px] font-medium leading-snug">{joinTitle(sections.contact.title)}</p>
      <div className="flex items-end justify-between gap-4">
        <span className="text-title-lg">{hero.secondaryCta.label}</span>
        <span aria-hidden="true" className="cta-arrow">
          <ArrowRight size={20} />
        </span>
      </div>
    </BentoCard>
  );
}
