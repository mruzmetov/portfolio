import { useState } from 'react';
import { profile, ui } from '../../../data/content';
import { BentoCard } from '../../ui/BentoCard';
import { OnlineDot } from '../../ui/Status';

/** Online kartasi (1×1): yashil nuqta, "Online" va qisqa izoh; hover'da pulse bir marta qayta o'ynaydi */
export function StatusCard() {
  const [replay, setReplay] = useState(0);

  return (
    <BentoCard
      area="status"
      tone="glass"
      pad="sm"
      glow={[{ color: 'online', at: 'tl' }]}
      className="min-h-[140px] justify-between gap-4"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setReplay((n) => n + 1);
      }}
    >
      <p className="text-title flex items-center gap-2.5">
        <OnlineDot size={12} replay={replay} />
        {ui.online}
      </p>
      <p className="text-small text-text">{profile.statusNote}</p>
    </BentoCard>
  );
}
