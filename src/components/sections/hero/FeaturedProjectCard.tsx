import { hero, projectPath, projects } from '../../../data/content';
import { BentoCard } from '../../ui/BentoCard';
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
      to={projectPath(project.slug)}
      tilt
    >
      <div className="relative aspect-[16/9] md:aspect-auto md:min-h-[160px] md:flex-1">
        <Media
          asset={project.cover}
          fill
          decorative
          className="rounded-(--r-media)"
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
        />
      </div>
      <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-4 lg:px-4 lg:pb-4">
        <div className="min-w-0">
          <p className="text-small text-muted">
            {hero.featuredLabel} <span aria-hidden="true">·</span> {project.type}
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
