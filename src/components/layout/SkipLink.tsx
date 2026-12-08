import { nav } from '../../data/content';

/** Klaviatura foydalanuvchilari uchun "Asosiy kontentga o'tish": focus'da yuqori chapda gradient pill */
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main');
        main?.focus();
        main?.scrollIntoView({ block: 'start' });
      }}
      className="fixed left-3 top-3 z-[80] inline-flex min-h-11 -translate-y-[200%] items-center rounded-full px-5 text-[15px] font-medium text-on-accent transition-transform focus:translate-y-0"
      style={{ backgroundImage: 'var(--grad-accent)' }}
    >
      {nav.skipToContent}
    </a>
  );
}
