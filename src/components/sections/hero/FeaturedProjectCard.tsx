import { hero, projects } from '../../../data/content';
import { BentoCard } from '../../ui/BentoCard';
import { GlassChip } from '../../ui/Chip';
import { ArrowUpRight } from '../../ui/Icons';
import { Media } from '../../ui/Media';

/** Tanlangan loyiha (interaktiv): hero.featuredSlug bo'yicha, topilmasa birinchi loyiha */
export function FeaturedProjectCard() {
  const project = projects.find((item) => item.slug === hero.featuredSlug) ?? projects[0];
  if (!project) return null;

  return (
    <BentoCard
      area="project"
      tone="glass"
      size="lg"
      pad="inset"
      to={`/loyiha/${project.slug}`}
      tilt
    >
      <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[160px] md:flex-1">
        <Media asset={project.cover} fill decorative className="rounded-(--r-media)" />
        <GlassChip className="absolute left-3 top-3">{hero.featuredLabel}</GlassChip>
      </div>
      <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-4 lg:px-4 lg:pb-4">
        <div className="min-w-0">
          <p className="text-small text-muted">
            {project.type} <span aria-hidden="true">·</span> {project.year}
          </p>
          <h2 className="text-title mt-1">{project.title}</h2>
        </div>
        <span aria-hidden="true" className="arrow-disc">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </BentoCard>
  );
}
