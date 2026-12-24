import { blog } from '../../data/content';
import { useCopy } from '../../hooks/useCopy';
import { cn } from '../../lib/utils';
import { IconButton } from './IconButton';
import { Check, Copy, Facebook, Telegram } from './Icons';
import { Toast } from './Toast';

/** Sahifani ulashish: Telegram, Facebook va havolani nusxalash */
export function ShareButtons({ url, title, className }: { url: string; title: string; className?: string }) {
  const t = blog.share;
  const { copy, copied, toast } = useCopy(url, t);
  const link = encodeURIComponent(url);

  return (
    <div role="group" aria-label={t.title} className={cn('flex gap-2.5', className)}>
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
