import type { To } from 'react-router-dom';
import { BentoCard } from '../components/ui/BentoCard';
import { PillButton } from '../components/ui/PillButton';
import { notFoundPage, seo } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { fillTemplate } from '../lib/utils';

type NotFoundViewProps = { code: string; title: string; text: string; cta: string; to: To };

/** Umumiy "topilmadi" ko'rinishi (noma'lum sahifa va noma'lum loyiha uchun): markazda bitta karta */
export function NotFoundView({ code, title, text, cta, to }: NotFoundViewProps) {
  useDocumentMeta(fillTemplate(seo.titleTemplate, { title }));

  return (
    <section
      aria-labelledby="topilmadi-sarlavha"
      className="relative isolate flex min-h-[80svh] items-center pb-(--block-space) pt-(--hero-top)"
    >
      <div className="shell bento-mount flex justify-center">
        <div className="w-full max-w-[720px]">
          <BentoCard size="lg" className="items-start gap-5 md:p-10">
            <span className="chip font-mono text-accent-ink">{code}</span>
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
        </div>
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
