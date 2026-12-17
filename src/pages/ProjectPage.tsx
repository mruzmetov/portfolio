import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BentoCard } from '../components/ui/BentoCard';
import { BentoGrid } from '../components/ui/BentoGrid';
import { Chip } from '../components/ui/Chip';
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHub } from '../components/ui/Icons';
import { Lightbox } from '../components/ui/Lightbox';
import { Media } from '../components/ui/Media';
import { PillButton } from '../components/ui/PillButton';
import { projectPage, projects, sections, seo, ui } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { EASE, revealItem, revealItemReduced, viewportOnce } from '../lib/motion';
import { cn, fillTemplate, isExternal, pad2 } from '../lib/utils';
import { NotFoundView } from './NotFoundPage';

const STORY_KEYS = ['problem', 'solution', 'result'] as const;
const backTo = { pathname: '/', hash: `#${sections.projects.id}` };

function ProjectDetail({ index }: { index: number }) {
  const project = projects[index];
  const nextIndex = (index + 1) % projects.length;
  const next = projects[nextIndex];
  const t = projectPage;
  const sep = t.counterSeparator;
  const total = pad2(projects.length);
  const reduce = useReducedMotion();
  const hasLinks = Boolean(project.links.live || project.links.github);
  const galleryCount = project.gallery.length;
  const [zoomed, setZoomed] = useState<number | null>(null);

  useDocumentMeta(fillTemplate(seo.titleTemplate, { title: project.title }), project.summary);

  return (
    <article aria-labelledby="loyiha-sarlavha" className="page-glow relative isolate pt-(--hero-top)">
      <div className="shell">
        {/* Orqaga havola va hisoblagich */}
        <motion.div
          className="mb-(--block-head-gap) flex items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <Link
            to={backTo}
            className="group/row inline-flex min-h-11 items-center gap-3 rounded-full border border-border-strong py-1.5 pl-1.5 pr-5 text-[15px] font-medium text-text transition-colors hover:bg-surface-2"
          >
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-surface-2">
              <ArrowLeft size={16} />
            </span>
            {t.back}
          </Link>
          <p className="label-mono text-muted">
            {pad2(index + 1)} {sep} {total}
          </p>
        </motion.div>

        {/* 1-grid: sarlavha, meta, muqova, muammo / yechim / natija */}
        <BentoGrid reveal="mount" className="bento-project">
          <BentoCard area="title" size="lg" glow={[{ color: 'orange', at: 'tl' }]} className="gap-5">
            <div className="flex flex-wrap gap-2">
              <Chip>{t.label}</Chip>
              <Chip>{project.type}</Chip>
            </div>
            <h1 id="loyiha-sarlavha" className="text-h-project">
              {project.title}
            </h1>
            <p className="text-body-lg max-w-[56ch] text-text">{project.summary}</p>
          </BentoCard>

          <BentoCard area="meta">
            <dl className="flex flex-col gap-5">
              <div>
                <dt className="label-mono text-muted">{t.meta.role}</dt>
                <dd className="text-body mt-1.5 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="label-mono text-muted">{t.meta.year}</dt>
                <dd className="mt-1.5 font-mono font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="label-mono text-muted">{t.meta.tech}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <li key={tech}>
                        <Chip>{tech}</Chip>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </BentoCard>

          <BentoCard area="cover" tone="media" size="lg" pad="none" className="aspect-[16/9] lg:aspect-[2/1]">
            <div className="card-media-fill">
              <Media asset={project.cover} fill priority parallax sizes="(min-width: 1440px) 1320px, 100vw" />
            </div>
          </BentoCard>

          {STORY_KEYS.map((key, i) => (
            <BentoCard
              key={key}
              area={key}
              tone={key === 'result' ? 'accent' : 'default'}
              glow={key === 'result' ? [{ color: 'violet', at: 'br' }] : undefined}
              className="gap-3"
            >
              <span className="chip label-mono self-start text-accent-ink">{pad2(i + 1)}</span>
              <h2 className="text-h2-card mt-1">{t.sections[key]}</h2>
              <p className="text-body">{project[key]}</p>
            </BentoCard>
          ))}
        </BentoGrid>
      </div>

      {/* Galereya */}
      {galleryCount > 0 && (
        <section aria-labelledby="galereya-sarlavha" className="shell pt-(--block-space)">
          <div className="mb-(--block-head-gap) flex items-baseline justify-between gap-4">
            <h2 id="galereya-sarlavha" className="text-h2">
              {t.galleryTitle}
            </h2>
            <p className="label-mono text-muted">{pad2(galleryCount)}</p>
          </div>
          <ul className="grid gap-(--bento-gap) md:grid-cols-2">
            {project.gallery.map((image, i) => {
              const wide = i === 0 && galleryCount % 2 === 1;
              return (
                <motion.li
                  key={image.alt}
                  className={cn(wide && 'md:col-span-2')}
                  variants={reduce ? revealItemReduced : revealItem}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <button
                    type="button"
                    aria-label={`${t.lightbox.open}: ${image.alt}`}
                    disabled={!image.src}
                    onClick={() => setZoomed(i)}
                    className={cn(
                      'gallery-btn card card-media card-lg block w-full',
                      wide ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3] md:aspect-[16/10]',
                    )}
                  >
                    <span className="card-media-fill block">
                      <Media
                        asset={image}
                        fill
                        decorative
                        parallax
                        caption={`${ui.imagePlaceholder} · ${pad2(i + 1)}`}
                        sizes={wide ? '(min-width: 1440px) 1320px, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                      />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </section>
      )}

      <Lightbox images={project.gallery} index={zoomed} onIndex={setZoomed} onClose={() => setZoomed(null)} />

      {/* 3-grid: havolalar + keyingi loyiha */}
      <div className="shell pt-(--block-space)">
        <BentoGrid className={hasLinks ? 'bento-project-end' : 'bento-project-end-solo'}>
          {hasLinks && (
            <BentoCard as="section" area="links" aria-labelledby="havolalar-sarlavha" className="gap-5">
              <h2 id="havolalar-sarlavha" className="text-h2-card">
                {t.linksTitle}
              </h2>
              <div className="mt-auto flex flex-col items-start gap-3">
                {project.links.live && (
                  <PillButton
                    href={project.links.live}
                    icon={ArrowUpRight}
                    srHint={isExternal(project.links.live) ? ui.externalHint : undefined}
                    fullWidthMobile
                  >
                    {t.live}
                  </PillButton>
                )}
                {project.links.github && (
                  <PillButton
                    href={project.links.github}
                    icon={GitHub}
                    variant="outline"
                    srHint={ui.externalHint}
                    fullWidthMobile
                  >
                    {t.github}
                  </PillButton>
                )}
              </div>
            </BentoCard>
          )}

          <BentoCard as="nav" area="next" aria-label={t.next} to={`/loyiha/${next.slug}`} className="flex-row gap-5">
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-8">
              <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                <span>{t.next}</span>
                <span>
                  {pad2(nextIndex + 1)} {sep} {total}
                </span>
              </p>
              <div className="flex items-end justify-between gap-4">
                <span className="text-title-lg min-w-0">{next.title}</span>
                <span aria-hidden="true" className="arrow-disc arrow-disc-lg">
                  <ArrowRight size={20} />
                </span>
              </div>
            </div>
            <div className="relative hidden aspect-[4/3] w-40 shrink-0 self-center md:block">
              <Media asset={next.cover} fill decorative className="rounded-(--r-media)" sizes="160px" />
            </div>
          </BentoCard>
        </BentoGrid>
      </div>
    </article>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    const nf = projectPage.notFound;
    return <NotFoundView code={nf.code} title={nf.title} text={nf.text} cta={nf.cta} to={backTo} />;
  }

  // key — boshqa loyihaga o'tilganda animatsiyalar qaytadan boshlanadi
  return <ProjectDetail key={slug} index={index} />;
}
