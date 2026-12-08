import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { about } from '../../../data/content';
import { cn } from '../../../lib/utils';
import { BentoCard } from '../../ui/BentoCard';
import { Counter } from '../../ui/Counter';

/** "Raqamlarda" kartasi (2×1): 3 ustunli <dl>, raqamlar 50% ko'ringanda bir marta sanaladi */
export function StatsCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <BentoCard area="stats" tone="glass" className="justify-between gap-5">
      <p className="label-mono text-muted">{about.statsLabel}</p>
      <div ref={ref} className="@container">
        <dl className="grid grid-cols-3">
          {about.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn('flex min-w-0 flex-col-reverse justify-end gap-2 pr-2', i > 0 && 'border-l border-border pl-3 md:pl-4')}
            >
              <dt className="text-small text-muted">{stat.label}</dt>
              <dd className="text-stat">
                <Counter value={stat.value} suffix={stat.suffix} start={inView} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </BentoCard>
  );
}
