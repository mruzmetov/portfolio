import type { ComponentType, SVGProps } from 'react';
import type { ContactLinkId } from '../../data/content';
import { Briefcase, Facebook, GitHub, Instagram, LinkedIn, Mail, Telegram } from './Icons';

type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

/** Kontakt havolalari uchun ikonlar (content.ts dagi id bo'yicha). Fiverr — umumiy "frilans" belgisi (brend logosi emas). */
export const contactIcons: Record<ContactLinkId, IconType> = {
  telegram: Telegram,
  github: GitHub,
  linkedin: LinkedIn,
  fiverr: Briefcase,
  instagram: Instagram,
  facebook: Facebook,
  email: Mail,
};
