import { useRef, useState } from 'react';
import { faq, faqUi, nav, sections } from '../../data/content';
import { usePresence } from '../../hooks/usePresence';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { BentoCard } from '../ui/BentoCard';
import { BentoGrid } from '../ui/BentoGrid';
import { BlockSection } from '../ui/BlockSection';
import { Plus } from '../ui/Icons';
import { PillButton } from '../ui/PillButton';

type FaqItemProps = {
  question: string;
  answer: string;
  index: number;
  open: boolean;
  onToggle: () => void;
};

function FaqItem({ question, answer, index, open, onToggle }: FaqItemProps) {
  const baseId = `savol-${index + 1}`;
  const panelRef = useRef<HTMLDivElement>(null);
  const { shown, leaving, remove } = usePresence(open ? answer : null);
  const ready = useRef(false);

  // Javob balandligi silliq ochiladi va yopiladi; reduced-motion'da darhol
  useGSAP(
    () => {
      // Sahifa ochilganda birinchi javob ochiq turadi — uni qaytadan ochib o'tirmaymiz
      if (!ready.current) {
        ready.current = true;
        return;
      }
      if (!shown) return;
      const duration = prefersReducedMotion() ? 0 : 0.5;
      if (leaving) gsap.to(panelRef.current, { height: 0, opacity: 0, duration, overwrite: true, onComplete: remove });
      else gsap.fromTo(panelRef.current, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration, overwrite: true });
    },
    [shown, leaving],
  );

  return (
    <li className="border-b border-border last:border-b-0">
      <h3>
        <button
          type="button"
          id={`${baseId}-tugma`}
          aria-expanded={open}
          aria-controls={open ? `${baseId}-javob` : undefined}
          onClick={onToggle}
          className="group/faq flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="text-body-lg font-medium">{question}</span>
          <span
            aria-hidden="true"
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300',
              open ? 'bg-accent text-on-accent' : 'bg-surface-2 text-text group-hover/faq:bg-border',
            )}
          >
            {/* "+" belgisi 45° burilib "×" ga aylanadi */}
            <Plus size={18} className={cn('transition-[rotate] duration-500 ease-out-expo', open && 'rotate-45')} />
          </span>
        </button>
      </h3>
      {shown && (
        <div
          ref={panelRef}
          id={`${baseId}-javob`}
          role="region"
          aria-labelledby={`${baseId}-tugma`}
          className="overflow-hidden"
        >
          <p className="text-body max-w-[64ch] pb-5 text-muted">{shown}</p>
        </div>
      )}
    </li>
  );
}

/** Savol-javob: akkordeon kartasi (1-savol ochiq) + "Savolingiz qoldimi?" yon kartasi */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <BlockSection meta={sections.faq}>
      <BentoGrid className="bento-faq">
        <BentoCard area="faq" className="py-1 md:py-2">
          <ul>
            {faq.map((item, i) => (
              <FaqItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex((current) => (current === i ? null : i))}
              />
            ))}
          </ul>
        </BentoCard>

        <BentoCard
          area="ask"
          tone="accent"
          className="gap-4 lg:sticky lg:top-24 lg:self-start"
        >
          <h3 className="text-title">{faqUi.askTitle}</h3>
          <p className="text-body text-muted">{faqUi.intro}</p>
          <div className="mt-2">
            <PillButton to={{ pathname: '/', hash: `#${nav.ctaTarget}` }} fullWidthMobile>
              {nav.cta}
            </PillButton>
          </div>
        </BentoCard>
      </BentoGrid>
    </BlockSection>
  );
}
