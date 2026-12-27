import { useEffect, useRef, useState, type RefObject } from 'react';
import { experience, experienceUi, processSteps, processUi, sections, ui } from '../../data/content';
import { canReveal, useReveal } from '../../hooks/useReveal';
import { gsap, reaches, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { cn, joinTitle, prefersReducedMotion } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { EyebrowChip } from '../ui/Chip';
import { Briefcase } from '../ui/Icons';

type NodeProps = { reached: boolean; current: boolean };

/** Timeline tuguni: oddiy → "yetib kelgan" (urg'u chegarasi, accent-ink ikonka); joriy element — urg'u foni */
function TimelineNode({ reached, current }: NodeProps) {
  return (
    <span aria-hidden="true" className="relative grid size-8 place-items-center rounded-full md:size-10">
      <span
        className={cn(
          'absolute inset-0 rounded-full border-2 bg-surface transition-colors duration-200',
          reached ? 'border-accent' : 'border-border',
        )}
      />
      {current && (
        <>
          {reached && (
            <span className="pulse-ring absolute inset-0 rounded-full bg-accent" style={{ animationIterationCount: 2 }} />
          )}
          <span className="absolute inset-0 rounded-full bg-accent" />
        </>
      )}
      <Briefcase
        size={18}
        className={cn(
          'relative transition-colors duration-200',
          current ? 'text-on-accent' : reached ? 'text-accent-ink' : 'text-muted',
        )}
      />
    </span>
  );
}

function PeriodChip({ period, current, className }: { period: string; current: boolean; className?: string }) {
  return <span className={cn('chip label-mono', current ? 'text-accent-ink' : 'text-text', className)}>{period}</span>;
}

type Geometry = { top: number; height: number; fractions: number[] };

/**
 * Chiziq geometriyasi: birinchi tugun markazidan oxirgisigacha; har bir tugunning chiziqdagi ulushi.
 * offsetTop bilan o'lchanadi: karta shu payt ochilish animatsiyasida (kichraygan) bo'lsa ham o'lcham to'g'ri chiqadi.
 */
function useTimelineGeometry(
  listRef: RefObject<HTMLOListElement | null>,
  nodeRefs: RefObject<(HTMLSpanElement | null)[]>,
) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const centers = (nodeRefs.current ?? [])
        .filter((node): node is HTMLSpanElement => Boolean(node))
        .map((node) => (node.offsetParent as HTMLElement).offsetTop + node.offsetTop + node.offsetHeight / 2);
      if (centers.length === 0) return;
      const top = centers[0];
      const height = Math.max(1, centers[centers.length - 1] - top);
      setGeometry({ top, height, fractions: centers.map((c) => (c - top) / height) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [listRef, nodeRefs]);

  return geometry;
}

/** Zigzag timeline (≥768) / chap chiziqli ro'yxat (≤767). Urg'u chizig'i scroll bilan chiziladi. */
function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const geometry = useTimelineGeometry(listRef, nodeRefs);
  /** Chiziq yetib borgan tugunlar soni */
  const [reached, setReached] = useState(0);
  useReveal(listRef, '[data-timeline-card]');

  useGSAP(
    () => {
      if (!geometry) return;
      const reach = ({ progress }: { progress: number }) =>
        setReached(progress > 0 ? geometry.fractions.filter((f) => progress >= f - 0.001).length : 0);
      if (prefersReducedMotion()) {
        reach({ progress: 1 });
        return;
      }
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: listRef.current,
            start: reaches(0.75),
            end: reaches(0.55, 'bottom'),
            scrub: true,
            onUpdate: reach,
            onRefresh: reach,
          },
        },
      );
    },
    { dependencies: [geometry], revertOnUpdate: true },
  );

  return (
    <ol ref={listRef} className="relative flex flex-col gap-6 md:gap-8">
      {geometry && (
        <>
          <span
            aria-hidden="true"
            className="absolute left-[19px] w-[2px] rounded-full bg-border md:left-[calc(50%-1px)]"
            style={{ top: geometry.top, height: geometry.height }}
          />
          <span
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-[19px] w-[2px] origin-top rounded-full bg-accent md:left-[calc(50%-1px)]"
            style={{ top: geometry.top, height: geometry.height }}
          />
        </>
      )}

      {experience.map((item, i) => {
        // Birinchi element — joriy ish
        const current = i === 0;
        const cardLeft = i % 2 === 0;

        return (
          <li
            key={`${item.company}-${item.period}`}
            className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:items-center md:gap-x-4"
          >
            <span
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              className="col-start-1 row-start-1 mt-4 justify-self-center self-start md:col-start-2 md:mt-0 md:self-center"
            >
              <TimelineNode reached={i < reached} current={current} />
            </span>

            <div
              className={cn(
                'hidden md:row-start-1 md:flex',
                cardLeft ? 'md:col-start-3 md:justify-start' : 'md:col-start-1 md:justify-end',
              )}
            >
              <PeriodChip period={item.period} current={current} />
            </div>

            <div
              data-timeline-card=""
              className={cn(
                'glass-2 col-start-2 row-start-1 flex flex-col rounded-(--r-tile) p-5',
                cardLeft ? 'md:col-start-1' : 'md:col-start-3',
              )}
            >
              <PeriodChip period={item.period} current={current} className="mb-3 self-start md:hidden" />
              <h3 className="text-title">{item.role}</h3>
              <p className="text-small mt-1 text-muted">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-medium text-text underline underline-offset-4">
                    {item.company}
                    <span className="sr-only"> {ui.externalHint}</span>
                  </a>
                ) : (
                  item.company
                )}{' '}
                <span aria-hidden="true">·</span> {item.place}
              </p>
              <p className="text-small mt-3 text-text">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Ish jarayoni kartasi: 4 bosqich, har birida umumiy o'qdagi o'z bo'lagi */
function ProcessCard() {
  const listRef = useRef<HTMLOListElement>(null);

  // Bosqich chiziqlari ko'ringanda navbat bilan chapdan o'ngga chiziladi
  useGSAP((_, contextSafe) => {
    const bars = Array.from(listRef.current!.querySelectorAll<HTMLElement>('[data-bar]')).filter(canReveal);
    if (bars.length === 0) return;
    gsap.set(bars, { scaleX: 0 });
    ScrollTrigger.batch(bars, {
      start: reaches(0.88),
      once: true,
      onEnter: contextSafe!((entered: Element[]) => {
        gsap.to(entered, { scaleX: 1, duration: 1.2, stagger: 0.12, delay: 0.2, clearProps: 'transform' });
      }),
    });
  });

  return (
    <BentoCard as="section" area="proc" id={sections.process.id} aria-labelledby="jarayon-sarlavha">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="jarayon-sarlavha" className="text-h2-card">
              {joinTitle(sections.process.title)}
            </h2>
            <EyebrowChip>{sections.process.note}</EyebrowChip>
          </div>
          <p className="text-small text-muted">{processUi.intro}</p>
        </div>

        <div aria-hidden="true" className="label-mono flex justify-between gap-3 border-b border-border pb-3 text-muted">
          <span>{processUi.scaleStart}</span>
          <span>{processUi.scaleEnd}</span>
        </div>

        <ol ref={listRef} className="flex flex-col gap-5">
          {processSteps.map((step) => {
            const length = Math.max(1, Math.min(100, step.length));
            return (
              <li key={step.index} className="flex flex-col gap-1.5">
                <div className="flex items-baseline gap-3">
                  <span className="label-mono text-accent-ink">{step.index}</span>
                  <h3 className="text-body font-semibold">{step.title}</h3>
                </div>
                <p className="text-small text-muted">{step.description}</p>
                <div aria-hidden="true" className="relative mt-1.5 h-2.5 rounded-full bg-surface-2">
                  <span
                    data-bar=""
                    className="absolute inset-y-0 origin-left rounded-full bg-accent"
                    style={{ left: `${step.start}%`, width: `${length}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </BentoCard>
  );
}

export function Experience() {
  return (
    <BlockSection meta={sections.experience} intro={experienceUi.intro}>
      <BentoGrid className="bento-experience">
        <BentoCard area="exp">
          <Timeline />
        </BentoCard>
        <ProcessCard />
      </BentoGrid>
    </BlockSection>
  );
}
