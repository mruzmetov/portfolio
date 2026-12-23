import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { faq, faqUi, nav, sections } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE } from '../../lib/motion';
import { cn } from '../../lib/utils';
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
  const reduce = useReducedMotion();
  const baseId = `savol-${index + 1}`;

  // Silliq balandlik animatsiyasi; reduced-motion'da faqat opacity
  const panelMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { height: 0, opacity: 0 },
        animate: { height: 'auto', opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.35, ease: EASE },
      };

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
              'relative grid size-9 shrink-0 place-items-center rounded-full bg-surface-2 transition-colors duration-300',
              open ? 'text-on-accent' : 'text-text group-hover/faq:bg-border',
            )}
          >
            <span
              className={cn('absolute inset-0 rounded-full transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')}
              style={{ backgroundImage: 'var(--grad-accent)' }}
            />
            {/* "+" belgisi 45° burilib "×" ga aylanadi */}
            <motion.span
              className="relative grid place-items-center"
              initial={false}
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <Plus size={18} />
            </motion.span>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="javob"
            id={`${baseId}-javob`}
            role="region"
            aria-labelledby={`${baseId}-tugma`}
            className="overflow-hidden"
            {...panelMotion}
          >
            <p className="text-body max-w-[64ch] pb-5 text-muted">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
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
          glow={[{ color: 'violet', at: 'tr' }]}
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
