import { projectPage, projects, projectsUi, sections, type Project } from '../../data/content';
import { TABLET_UP_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { cn, pad2 } from '../../lib/utils';
import { BentoCard, type CardGlow } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Chip, GlassChip } from '../ui/Chip';
import { ArrowUpRight } from '../ui/Icons';
import { Media } from '../ui/Media';

/** Har bir karta burchagidagi nur: p1 to'q sariq, p2 binafsha, p3 o'tish rangi, p4 to'q sariq, p5 binafsha */
const GLOWS: CardGlow['color'][] = ['orange', 'violet', 'pink', 'orange', 'violet'];
const NAMED_AREAS = 5;

function ViewLabel() {
  return (
    <span className="text-small flex shrink-0 items-center gap-2 font-medium text-text">
      {projectsUi.cursorLabel}
      <span aria-hidden="true" className="arrow-disc">
        <ArrowUpRight size={18} />
      </span>
    </span>
  );
}

type ProjectCardProps = { project: Project; index: number; total: number; wide: boolean };

/**
 * Loyiha kartasi (butunligicha havola). `wide` (1-loyiha, ≥768): chapda 58% media, o'ngda matn.
 * Oddiy variant: tepada inset media, pastda meta, sarlavha, qisqa tavsif, 3 ta chip + "+N".
 * Media dekorativ — havola nomi sarlavhadan olinadi.
 */
function ProjectCard({ project, index, total, wide }: ProjectCardProps) {
  const counter = `${pad2(index + 1)} ${projectPage.counterSeparator} ${pad2(total)}`;
  const extra = project.tech.length - 3;

  return (
    <BentoCard
      as="li"
      area={index < NAMED_AREAS ? `p${index + 1}` : undefined}
      to={`/loyiha/${project.slug}`}
      tilt
      pad="inset"
      size={index === 0 ? 'lg' : 'default'}
      glow={[{ color: GLOWS[index % GLOWS.length], at: 'br' }]}
      className={cn(wide && 'flex-row')}
    >
      {wide ? (
        <>
          <div className="relative min-h-[320px] w-[58%] shrink-0">
            <Media asset={project.cover} fill decorative className="rounded-(--r-media)" sizes="(min-width: 1024px) 45vw, 58vw" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 lg:p-6">
            <p className="label-mono flex items-center justify-between gap-3 text-muted">
              <span>{counter}</span>
              <span>{project.year}</span>
            </p>
            <h3 className="text-title-lg mt-2">{project.title}</h3>
            <p className="text-small text-muted">{project.type}</p>
            <p className="text-body">{project.summary}</p>
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-3">
              <ViewLabel />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="relative aspect-[16/10] md:aspect-[16/9]">
            <Media asset={project.cover} fill decorative className="rounded-(--r-media)" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw" />
            <GlassChip className="absolute left-3 top-3 font-mono">{counter}</GlassChip>
          </div>
          <div className="flex flex-col gap-2 px-3 pb-3 pt-4 lg:px-4 lg:pb-4">
            <p className="text-small text-muted">
              {project.type} <span aria-hidden="true">·</span> {project.year}
            </p>
            <h3 className="text-title">{project.title}</h3>
            <p className="text-body line-clamp-2 text-muted">{project.summary}</p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <ul className="flex min-w-0 flex-wrap gap-1.5">
                {project.tech.slice(0, 3).map((tech) => (
                  <li key={tech}>
                    <Chip>{tech}</Chip>
                  </li>
                ))}
                {extra > 0 && (
                  <li>
                    <Chip>{`+${extra}`}</Chip>
                  </li>
                )}
              </ul>
              <ViewLabel />
            </div>
          </div>
        </>
      )}
    </BentoCard>
  );
}

export function Projects() {
  const tabletUp = useMediaQuery(TABLET_UP_QUERY);

  return (
    <BlockSection meta={sections.projects} intro={projectsUi.intro}>
      <BentoGrid as="ul" className="bento-projects">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} total={projects.length} wide={i === 0 && tabletUp} />
        ))}
      </BentoGrid>
    </BlockSection>
  );
}
