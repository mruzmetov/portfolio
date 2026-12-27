import { nav } from '../../data/content';
import { scrollToTarget } from '../../lib/scroll';

/** Klaviatura foydalanuvchilari uchun "Asosiy kontentga o'tish": focus'da yuqori chapda urg'u rangidagi pill */
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main')!;
        main.focus({ preventScroll: true });
        scrollToTarget(main, false);
      }}
      className="fixed left-3 top-3 z-[80] inline-flex min-h-11 -translate-y-[200%] items-center rounded-full bg-accent px-5 text-[15px] font-medium text-on-accent transition-transform focus:translate-y-0"
    >
      {nav.skipToContent}
    </a>
  );
}
