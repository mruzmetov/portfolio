import { useState } from 'react';
import { marquee } from '../../../data/content';
import { cn } from '../../../lib/utils';
import { BentoCard } from '../../ui/BentoCard';
import { Chip } from '../../ui/Chip';
import { IconButton } from '../../ui/IconButton';
import { Pause, Play } from '../../ui/Icons';

/** Bitta marquee qatori: elementlar 2 marta takrorlangan "yarim" trek × 2 → -50% siljish uzluksiz */
function MarqueeRow({ items, reverse = false }: { items: readonly string[]; reverse?: boolean }) {
  const half = [...items, ...items];
  return (
    <div className="marquee-row">
      <div className={cn('marquee-track', reverse && 'marquee-track-reverse')}>
        {[0, 1].map((copy) => (
          <div key={copy} className={cn('flex shrink-0 gap-2 pr-2 motion-reduce:flex-wrap', copy === 1 && 'marquee-dup')}>
            {half.map((item, i) => (
              <Chip key={`${item}-${i}`} size="md" className={i >= items.length ? 'marquee-dup' : undefined}>
                {item}
              </Chip>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Texnologiyalar kartasi (2×1): ikki qator marquee qarama-qarshi yo'nalishda (40s / 46s).
 * Hover, focus-within va pauza tugmasi bilan to'xtaydi; reduced-motion'da statik chiplar.
 * Animatsiyali qatorlar aria-hidden — ekran o'quvchi uchun alohida sr-only ro'yxat.
 */
export function StackCard() {
  const [paused, setPaused] = useState(false);
  const split = Math.min(5, marquee.items.length);
  const first = marquee.items.slice(0, split);
  const second = marquee.items.slice(split);

  return (
    <BentoCard area="stack" tone="glass" className="marquee justify-between gap-4" data-paused={paused ? 'true' : 'false'}>
      <div className="flex items-center justify-between gap-3">
        <p className="label-mono text-muted">{marquee.label}</p>
        <span className="motion-reduce:hidden">
          <IconButton
            // Nom o'zgarmaydi, holat aria-pressed orqali; title joriy amalni ko'rsatadi
            label={marquee.pause}
            title={paused ? marquee.play : marquee.pause}
            pressed={paused}
            surface="card"
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </IconButton>
        </span>
      </div>

      <ul className="sr-only">
        {marquee.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div aria-hidden="true" className="-mx-1 flex flex-col gap-2">
        <MarqueeRow items={first} />
        {second.length > 0 && <MarqueeRow items={second} reverse />}
      </div>
    </BentoCard>
  );
}
