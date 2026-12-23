import { useRef } from 'react';
import { projectPage, projectPath, projects, projectsUi, sections, type Project } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { useSpotlight } from '../../hooks/useSpotlight';
import { cn, pad2 } from '../../lib/utils';
import { BentoCard, type CardGlow } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Chip } from '../ui/Chip';
import { ArrowUpRight } from '../ui/Icons';
import { Media } from '../ui/Media';

/** Har bir karta burchagidagi nur: p1 to'q sariq, p2 binafsha, p3 o'tish rangi */
const GLOWS: CardGlow['color'][] = ['orange', 'violet', 'pink'];
const NAMED_AREAS = 3;

const realProjects = projects.filter((project) => !project.demo);
const demoProjects = projects.filter((project) => project.demo);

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

/**
 * Loyiha kartasi (butunligicha havola): tepada rasm, pastda meta, sarlavha, tavsif va chiplar.
 * Birinchi loyiha ≥768 da to'liq kenglikda: chapda 58% rasm, o'ngda matn.
 * Rasm dekorativ — havola nomi sarlavhadan olinadi. Rasm ustiga hech narsa qo'yilmaydi — sayt skrinshoti to'liq ko'rinsin.
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const lead = index === 0;
  const tech = lead ? project.tech : project.tech.slice(0, 3);
  const extra = project.tech.length - tech.length;

  return (
    <BentoCard
      as="li"
      area={index < NAMED_AREAS ? `p${index + 1}` : undefined}
      to={projectPath(project.slug)}
      tilt
      pad="inset"
      size={lead ? 'lg' : 'default'}
      glow={[{ color: GLOWS[index % GLOWS.length], at: 'br' }]}
      className={lead ? 'md:flex-row' : undefined}
    >
      <div
        className={cn(
          'relative aspect-[16/9]',
          lead && 'md:aspect-auto md:min-h-[320px] md:w-[58%] md:shrink-0',
        )}
      >
        <Media
          asset={project.cover}
          fill
          decorative
          className="rounded-(--r-media)"
          sizes={lead ? '(min-width: 768px) 56vw, 92vw' : '(min-width: 768px) 46vw, 92vw'}
        />
      </div>
      <div className={cn('flex flex-1 flex-col gap-2 px-3 pb-3 pt-4 lg:px-4 lg:pb-4', lead && 'md:min-w-0 md:gap-3 lg:px-6 lg:pt-6')}>
        <p className="text-small flex items-baseline justify-between gap-3 text-muted">
          <span>
            {project.type} <span aria-hidden="true">·</span> {project.year}
          </span>
          <span className="label-mono shrink-0">
            {`${pad2(index + 1)} ${projectPage.counterSeparator} ${pad2(realProjects.length)}`}
          </span>
        </p>
        <h3 className={lead ? 'text-title-lg' : 'text-title'}>{project.title}</h3>
        <p className={lead ? 'text-body' : 'text-body text-muted'}>{project.summary}</p>
        <div className={cn('mt-auto flex justify-between gap-3 pt-2', lead ? 'flex-col items-start gap-5' : 'items-end')}>
          <ul className="flex min-w-0 flex-wrap gap-1.5">
            {tech.map((item) => (
              <li key={item}>
                <Chip>{item}</Chip>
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
    </BentoCard>
  );
}

/** Namunalar (to'qima brendlar): haqiqiy loyihalardan pastda, ixcham kartalar */
function DemoProjects() {
  const ref = useRef<HTMLUListElement>(null);
  useReveal(ref);
  useSpotlight(ref);

  return (
    <section aria-labelledby="namunalar-sarlavha" className="mt-10 md:mt-12">
      <div className="mb-5 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h3 id="namunalar-sarlavha" className="text-h2-card">
          {projectsUi.demoTitle}
        </h3>
        <p className="text-small max-w-[60ch] text-muted">{projectsUi.demoIntro}</p>
      </div>
      <ul ref={ref} className="grid gap-(--bento-gap) md:grid-cols-3">
        {demoProjects.map((project) => (
          <BentoCard as="li" key={project.slug} to={projectPath(project.slug)} pad="inset" className="flex-row items-center md:flex-col md:items-stretch">
            <div className="relative aspect-[4/3] w-2/5 shrink-0 md:aspect-[16/9] md:w-auto">
              <Media asset={project.cover} fill decorative className="rounded-(--r-media)" sizes="(min-width: 768px) 30vw, 38vw" />
            </div>
            <div className="flex min-w-0 flex-1 items-end justify-between gap-3 px-3 py-2 md:pb-3 md:pt-4">
              <div className="min-w-0">
                <p className="text-small text-muted">{project.type}</p>
                <h4 className="text-body mt-1 font-semibold">{project.title}</h4>
              </div>
              <span aria-hidden="true" className="arrow-disc hidden md:grid">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </BentoCard>
        ))}
      </ul>
    </section>
  );
}

export function Projects() {
  return (
    <BlockSection meta={sections.projects} intro={projectsUi.intro}>
      <BentoGrid as="ul" className="bento-projects">
        {realProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </BentoGrid>
      {demoProjects.length > 0 && <DemoProjects />}
    </BlockSection>
  );
}
