import { useLocation } from 'react-router-dom';
import { locale } from '../../data/content';
import { otherLanguagePath } from '../../lib/locale';
import { cn } from '../../lib/utils';

/** Shu sahifaning boshqa tildagi nusxasiga havola. Har bir til — alohida build, shuning uchun oddiy <a>. */
export function LanguageLink({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const { lang, short, label } = locale.other;
  return (
    <a
      href={otherLanguagePath(pathname)}
      lang={lang}
      hrefLang={lang}
      aria-label={label}
      title={label}
      className={cn('icon-btn text-[13px] font-semibold', className)}
    >
      {short}
    </a>
  );
}
