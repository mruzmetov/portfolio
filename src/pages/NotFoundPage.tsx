import { motion, useReducedMotion } from 'framer-motion';
import type { To } from 'react-router-dom';
import { BentoCard } from '../components/ui/BentoCard';
import { PillButton } from '../components/ui/PillButton';
import { notFoundPage, seo } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { revealItem, revealItemReduced } from '../lib/motion';
import { fillTemplate } from '../lib/utils';

type NotFoundViewProps = { code: string; title: string; text: string; cta: string; to: To };

/** Umumiy "topilmadi" ko'rinishi (noma'lum sahifa va noma'lum loyiha uchun): markazda bitta karta */
export function NotFoundView({ code, title, text, cta, to }: NotFoundViewProps) {
  useDocumentMeta(fillTemplate(seo.titleTemplate, { title }));
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="topilmadi-sarlavha"
      className="page-glow relative isolate flex min-h-[80svh] items-center pb-(--block-space) pt-(--hero-top)"
    >
      <div className="shell flex justify-center">
        <motion.div
          className="w-full max-w-[720px]"
          variants={reduce ? revealItemReduced : revealItem}
          initial="hidden"
          animate="visible"
        >
          <BentoCard
            size="lg"
            glow={[
              { color: 'orange', at: 'tl' },
              { color: 'violet', at: 'br' },
            ]}
            className="items-start gap-5 md:p-10"
          >
            <span className="chip font-mono">
              <span className="text-gradient">{code}</span>
            </span>
            <h1 id="topilmadi-sarlavha" className="text-h-project">
              {title}
            </h1>
            <p className="text-body-lg max-w-[48ch] text-muted">{text}</p>
            <div className="mt-2 w-full md:w-auto">
              <PillButton to={to} fullWidthMobile>
                {cta}
              </PillButton>
            </div>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  );
}

export default function NotFoundPage() {
  return (
    <NotFoundView
      code={notFoundPage.code}
      title={notFoundPage.title}
      text={notFoundPage.text}
      cta={notFoundPage.cta}
      to="/"
    />
  );
}
