import { motion, useInView, useMotionValueEvent, useScroll, type MotionValue } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { experience, experienceUi, processSteps, processUi, sections, ui } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useReveal } from '../../hooks/useReveal';
import { EASE } from '../../lib/motion';
import { cn, joinTitle } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { EyebrowChip } from '../ui/Chip';
import { Briefcase } from '../ui/Icons';

const GRAD_BORDER: CSSProperties = {
  border: '1px solid transparent',
  background: 'linear-gradient(var(--c-surface), var(--c-surface)) padding-box, var(--grad-accent) border-box',
};

type NodeProps = { reached: boolean; current: boolean; pulse: boolean };

/** Timeline tuguni: oddiy → "yetib kelgan" (gradient chegara, accent-ink ikonka); joriy element — gradient fon */
function TimelineNode({ reached, current, pulse }: NodeProps) {
  return (
    <span aria-hidden="true" className="relative grid size-8 place-items-center rounded-full md:size-10">
      <span className="absolute inset-0 rounded-full border border-border bg-surface" />
      <span
        className={cn('absolute inset-0 rounded-full transition-opacity duration-200', reached ? 'opacity-100' : 'opacity-0')}
        style={GRAD_BORDER}
      />
      {current && (
        <>
          {pulse && (
            <span className="pulse-ring absolute inset-0 rounded-full" style={{ backgroundImage: 'var(--grad-accent)', animationIterationCount: 2 }} />
          )}
          <span className="absolute inset-0 rounded-full" style={{ backgroundImage: 'var(--grad-accent)' }} />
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

/** Chiziq geometriyasi: birinchi tugun markazidan oxirgisigacha; har bir tugunning chiziqdagi ulushi */
function useTimelineGeometry(
  listRef: RefObject<HTMLOListElement | null>,
  nodeRefs: RefObject<(HTMLSpanElement | null)[]>,
) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const listTop = list.getBoundingClientRect().top;
      const centers = (nodeRefs.current ?? [])
        .filter((node): node is HTMLSpanElement => Boolean(node))
        .map((node) => {
          const rect = node.getBoundingClientRect();
          return rect.top - listTop + rect.height / 2;
        });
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

/** Scroll progress tugun ulushidan o'tgan sari "yetib kelgan" tugunlar soni */
function useReachedCount(progress: MotionValue<number>, fractions: number[] | undefined, reduce: boolean) {
  const [count, setCount] = useState(0);
  const compute = (value: number) => {
    if (!fractions) return;
    const next = fractions.filter((f) => value >= f - 0.001).length;
    setCount((prev) => (prev === next ? prev : next));
  };
  useMotionValueEvent(progress, 'change', compute);
  useEffect(() => {
    compute(progress.get());
  }, [fractions]); // compute har renderda yangi — faqat geometriya o'zgarganda qayta hisoblaymiz
  return reduce ? (fractions?.length ?? experience.length) : count;
}

/** Zigzag timeline (≥768) / chap chiziqli ro'yxat (≤767). Gradient chiziq scroll bilan chiziladi. */
function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduce = useReducedMotion();
  useReveal(listRef, '[data-timeline-card]');
  const inView = useInView(listRef, { once: true, amount: 0.2 });
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const geometry = useTimelineGeometry(listRef, nodeRefs);
  const reached = useReachedCount(scrollYProgress, geometry?.fractions, reduce);

  return (
    <ol ref={listRef} className="relative flex flex-col gap-6 md:gap-8">
      {geometry && (
        <>
          <span
            aria-hidden="true"
            className="absolute left-[19px] w-[2px] rounded-full bg-border md:left-[calc(50%-1px)]"
            style={{ top: geometry.top, height: geometry.height }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute left-[19px] w-[2px] origin-top rounded-full md:left-[calc(50%-1px)]"
            style={{
              top: geometry.top,
              height: geometry.height,
              backgroundImage: 'var(--grad-accent-y)',
              scaleY: reduce ? 1 : scrollYProgress,
            }}
          />
        </>
      )}

      {experience.map((item, i) => {
        // Birinchi element — joriy ish
        const current = i === 0;
        const cardLeft = i % 2 === 0;
        const isReached = i < reached;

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
              <TimelineNode reached={isReached} current={current} pulse={inView && !reduce} />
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

/** Ish jarayoni kartasi: 4 bosqich, har birida umumiy gradientning shu qadamga tegishli bo'lagi */
function ProcessCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lastRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const cardInView = useInView(wrapRef, { once: true, amount: 0.6 });
  // Juda past ekranlarda karta 60% ko'rinmasligi mumkin — oxirgi qadam to'liq ko'ringanda ham boshlanadi
  const lastInView = useInView(lastRef, { once: true, amount: 1 });
  const play = cardInView || lastInView;

  return (
    <BentoCard as="section" area="proc" id={sections.process.id} aria-labelledby="jarayon-sarlavha">
      <div ref={wrapRef} className="flex flex-col gap-5">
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

        <ol className="flex flex-col gap-5">
          {processSteps.map((step, i) => {
            const length = Math.max(1, Math.min(100, step.length));
            const segment: CSSProperties = {
              left: `${step.start}%`,
              width: `${length}%`,
              backgroundImage: 'var(--grad-accent)',
              backgroundSize: `${(100 / length) * 100}% 100%`,
              backgroundPositionX: length >= 100 ? '0%' : `${(step.start / (100 - length)) * 100}%`,
            };
            return (
              <li key={step.index} ref={i === processSteps.length - 1 ? lastRef : undefined} className="flex flex-col gap-1.5">
                <div className="flex items-baseline gap-3">
                  <span className="label-mono text-accent-ink">{step.index}</span>
                  <h3 className="text-body font-semibold">{step.title}</h3>
                </div>
                <p className="text-small text-muted">{step.description}</p>
                <div aria-hidden="true" className="relative mt-1.5 h-2.5 rounded-full bg-surface-2">
                  <motion.span
                    className="absolute inset-y-0 origin-left rounded-full"
                    style={segment}
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={reduce || play ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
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
        <BentoCard
          area="exp"
          glow={[
            { color: 'orange-soft', at: 'tl' },
            { color: 'violet-soft', at: 'br' },
          ]}
        >
          <Timeline />
        </BentoCard>
        <ProcessCard />
      </BentoGrid>
    </BlockSection>
  );
}
