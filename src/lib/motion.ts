import type { Transition, Variants } from 'framer-motion';

/** Spetsifikatsiyadagi asosiy easing: [0.22, 1, 0.36, 1] */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Raqamlar (Counter) uchun easing */
export const EASE_COUNT = [0.16, 1, 0.3, 1] as const;

export const DURATION = 0.6;
export const STAGGER = 0.06;
/** Blok kartalarining maksimal kechikishi (soniya) */
export const MAX_DELAY = 0.36;

export const baseTransition: Transition = { duration: DURATION, ease: EASE };

/** Scroll reveal: bolalar navbat bilan chiqadi */
export const revealContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: STAGGER, delayChildren: 0.05 },
  },
};

/** Karta reveal'i: opacity + y 16 + scale .98 */
export const revealItem: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: baseTransition },
};

/** Kamaytirilgan harakat: faqat opacity .2s, stagger'siz */
export const revealItemReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

/** whileInView uchun umumiy viewport sozlamasi (bir marta, 15%) */
export const viewportOnce = { once: true, amount: 0.15 } as const;
