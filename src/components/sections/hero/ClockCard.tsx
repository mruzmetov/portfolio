import { ui } from '../../../data/content';
import { useTashkentTime } from '../../../hooks/useTashkentTime';
import { BentoCard } from '../../ui/BentoCard';
import { MapPin, Moon, Sun } from '../../ui/Icons';
import { ClockDigits } from '../../ui/Status';

/** Soat kartasi (1×1): joy, jonli HH:MM:SS (Asia/Tashkent), vaqt zonasi va kun/tun ikonkasi */
export function ClockCard() {
  const time = useTashkentTime();
  const hour = Number(time.slice(0, 2));
  const DayIcon = hour >= 6 && hour < 18 ? Sun : Moon;

  return (
    <BentoCard area="clock" tone="glass" pad="sm" className="min-h-[140px] justify-between gap-4">
      {/* Joy bir qatorda: karta juda tor bo'lsa (≈1024–1060px) ikonka, oraliq va harf oralig'i ixchamlashadi */}
      <div className="@container">
        <p className="label-mono flex items-start gap-1.5 whitespace-nowrap text-muted @max-[6.5rem]:gap-1 @max-[6.5rem]:tracking-normal">
          <MapPin size={16} className="-mt-px shrink-0 @max-[6.5rem]:mt-0 @max-[6.5rem]:size-3.5" />
          <span className="min-w-0 truncate">{ui.clockPlace}</span>
        </p>
      </div>
      <div className="@container">
        <ClockDigits time={time} />
        <p className="text-small mt-2 flex items-center gap-1.5 text-muted">
          <span>{ui.clockZone}</span>
          <DayIcon size={16} />
        </p>
      </div>
    </BentoCard>
  );
}
