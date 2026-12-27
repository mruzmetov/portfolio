import { about } from '../../../data/content';
import { BentoCard } from '../../ui/BentoCard';
import { Media } from '../../ui/Media';

/** Foto kartasi: ish jarayonidagi surat (yuklanishda darhol, fetchpriority="high") */
export function PhotoCard() {
  return (
    <BentoCard area="photo" tone="media" size="lg" pad="none" className="min-h-[292px] md:min-h-0">
      <div className="card-media-fill">
        <Media
          asset={about.portrait}
          fill
          priority
          parallax
          objectPosition="50% 25%"
          caption={about.portraitCaption}
          sizes="(min-width: 1024px) 30vw, 50vw"
        />
      </div>
    </BentoCard>
  );
}
