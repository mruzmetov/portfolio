import { blog } from '../../data/content';
import { useCopy } from '../../hooks/useCopy';
import { cn } from '../../lib/utils';
import { IconButton } from './IconButton';
import { Check, Copy, Facebook, Share, Telegram } from './Icons';
import { PillButton } from './PillButton';
import { Toast } from './Toast';

type ShareButtonsProps = {
  url: string;
  title: string;
  /** Maqola yonidagi tor ustun: "Ulashish" ham ikonka bo'lib turadi */
  vertical?: boolean;
  className?: string;
};

/** Maqolani ulashish: qurilmadagi istalgan ilova, Telegram, Facebook va havolani nusxalash */
export function ShareButtons({ url, title, vertical = false, className }: ShareButtonsProps) {
  const t = blog.share;
  const { copy, copied, toast } = useCopy(url, t);
  const link = encodeURIComponent(url);

  /** Qurilmaning o'z ulashish oynasi (WhatsApp, Instagram, SMS...). Brauzerda u bo'lmasa, havola nusxalanadi. */
  const share = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url });
    } catch (error) {
      // Oynani yopish yoki tugmani ikki marta bosish — xato emas
      if (!['AbortError', 'InvalidStateError'].includes((error as Error).name)) await copy();
    }
  };

  return (
    <div role="group" aria-label={t.title} className={cn('flex', vertical ? 'flex-col gap-2.5' : 'flex-wrap gap-2', className)}>
      {vertical ? (
        <IconButton label={t.share} title={t.share} surface="accent" onClick={share}>
          <Share size={20} />
        </IconButton>
      ) : (
        <PillButton size="sm" icon={Share} onClick={share} className="grow gap-2 pl-4 md:grow-0">
          {t.share}
        </PillButton>
      )}
      <IconButton
        label={t.telegram}
        title={t.telegram}
        surface="card"
        href={`https://t.me/share/url?url=${link}&text=${encodeURIComponent(title)}`}
      >
        <Telegram size={20} />
      </IconButton>
      <IconButton label={t.facebook} title={t.facebook} surface="card" href={`https://www.facebook.com/sharer/sharer.php?u=${link}`}>
        <Facebook size={20} />
      </IconButton>
      <IconButton label={t.copy} title={t.copy} surface="card" onClick={copy}>
        {copied ? <Check size={18} /> : <Copy size={18} />}
      </IconButton>
      <Toast message={toast?.message ?? null} tone={toast?.tone} />
    </div>
  );
}
