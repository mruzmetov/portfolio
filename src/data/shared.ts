/**
 * Tilga bog'liq bo'lmagan ma'lumotlar: turlar, manzillar, kontaktlar, sanalar va rasmlar.
 * Matnlar: `content.ts` (o'zbekcha) va `content.en.ts` (inglizcha) — ikkalasi shu faylga tayanadi.
 * Bu fayl build vaqtida Node'da ham ishlaydi: brauzer API'laridan foydalanmang.
 */

/** Saytning asosiy manzili (canonical, og:url, sitemap). www.ruzmetov.uz shu manzilga yo'naltirilishi kerak. */
export const SITE_URL = 'https://ruzmetov.uz';

// ---------------------------------------------------------------------------
// Turlar
// ---------------------------------------------------------------------------

export type ImageAsset = {
  /** Alt matn */
  alt: string;
  /** Rasm yuklanguncha ko'rinadigan gradient tusi (0–360) */
  hue: number;
  src?: string;
  width?: number;
  height?: number;
  /** Kichik nusxalar kengligi: `muqova.webp` yonida `muqova-480.webp`, `muqova-800.webp` turadi (srcset uchun) */
  widths?: readonly number[];
  /** object-position (sayt skrinshotlari uchun '0% 0%': logotip va sarlavha ko'rinib tursin) */
  position?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  role: string;
  tech: string[];
  summary: string;
  problem: string;
  solution: string;
  result: string;
  /** true — to'qima brendli namuna; haqiqiy loyihalardan pastda, alohida ro'yxatda chiqadi */
  demo?: boolean;
  cover: ImageAsset;
  gallery: ImageAsset[];
  links: { live?: string; github?: string };
};

/** Blog maqolasi: src/posts/<til>/<slug>.md boshidagi ma'lumotlar (o'qiydigan plagin — vite.config.ts) */
export type Post = {
  slug: string;
  title: string;
  category: string;
  author: string;
  /** Lavozimi: maqola oxiridagi imzoda chiqadi */
  authorRole?: string;
  /** YYYY-MM-DD */
  date: string;
  /** Rasm tavsifi (alt). Yozilgan bo'lsa, rasm public/images/blog/<slug>.webp da turadi */
  photoAlt?: string;
  /** Rasm muallifi va manbasi */
  photoCredit?: string;
  /** O'qish vaqti, daqiqa */
  minutes: number;
  /** Birinchi xatboshi (kartadagi qisqa matn) */
  excerpt: string;
  /** Uning qisqartirilgani (meta description) */
  description: string;
};

/** Menyu bandi: bosh sahifadagi bo'lim (`/#<id>`) yoki `to` berilsa — alohida sahifa */
export type NavItem = { id: string; label: string; to?: string };

export type SectionMeta = {
  id: string;
  index: string;
  label: string;
  note: string;
  title: string[];
};

export type ServiceId = 'web' | 'api' | 'bot' | 'server';

export type Service = { id: ServiceId; title: string; text: string; tech: string[] };

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  place: string;
  description: string;
  /** Kompaniya sayti */
  href?: string;
};

export type NowItem = { id: 'building' | 'freelance' | 'servers'; label: string; title: string; text: string };

// ---------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------

export const BLOG_PATH = '/blog';

export const postPath = (slug: string) => `${BLOG_PATH}/${slug}`;

/** Maqola rasmi: public/images/blog/<slug>.webp (1600×900) va uning 480/800 px nusxalari */
export const postCover = ({ slug, photoAlt }: Post): ImageAsset | undefined =>
  photoAlt
    ? { alt: photoAlt, hue: 280, src: `/images/blog/${slug}.webp`, width: 1600, height: 900, widths: [480, 800] }
    : undefined;

/** import.meta.glob natijasi -> maqolalar ro'yxati, yangisi birinchi */
export const sortPosts = (files: Record<string, Post>): Post[] =>
  Object.values(files).sort((a, b) => b.date.localeCompare(a.date));

// ---------------------------------------------------------------------------
// Sanalar
// ---------------------------------------------------------------------------

/** Dasturchi sifatida ish boshlangan sana (yil, oy). Saytdagi barcha "N yil" shundan hisoblanadi. */
const CAREER_START = { year: 2023, month: 1 };

const today = new Date();

export const currentYear = today.getUTCFullYear();

/** To'liq o'tgan yillar soni */
export const yearsOfExperience =
  currentYear - CAREER_START.year - (today.getUTCMonth() + 1 < CAREER_START.month ? 1 : 0);

export const careerStartYear = CAREER_START.year;

// ---------------------------------------------------------------------------
// Kontaktlar (Mohirbek tasdiqlagan, 2026-12-09; LinkedIn manzili 2026-12-23 dagi tekshiruvdan)
// ---------------------------------------------------------------------------

export const email = 'm.ruzme1ov@gmail.com';

const TELEGRAM_USERNAME = 'mruzmetov';

/** Telegram chatini tayyor matn bilan ochadigan havola */
export const telegramDraftUrl = (text: string) => `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;

export const emailDraftUrl = (subject: string, body: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const contactLinks = [
  { id: 'telegram', label: 'Telegram', href: `https://t.me/${TELEGRAM_USERNAME}`, handle: `@${TELEGRAM_USERNAME}` },
  { id: 'github', label: 'GitHub', href: 'https://github.com/mruzmetov', handle: 'github.com/mruzmetov' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohirbek-ruzmetov-00365a38b/',
    handle: 'Mohirbek Ruzmetov',
  },
  { id: 'fiverr', label: 'Fiverr', href: 'https://www.fiverr.com/duradgor1', handle: 'fiverr.com/duradgor1' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/moh1rbek.r/', handle: '@moh1rbek.r' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/19uqAJ8XSb/', handle: 'facebook.com' },
  { id: 'email', label: 'Email', href: `mailto:${email}`, handle: email },
] as const;

export type ContactLinkId = (typeof contactLinks)[number]['id'];

// ---------------------------------------------------------------------------
// Rasmlar
// ---------------------------------------------------------------------------

/** Loyiha skrinshoti: public/images/loyihalar/<slug>/<name>.webp (1600 px) va uning 480/800 px nusxalari */
export function shot(slug: string, name: string, alt: string, hue: number, height: number, position?: string): ImageAsset {
  return {
    alt,
    hue,
    src: `/images/loyihalar/${slug}/${name}.webp`,
    width: 1600,
    height,
    widths: [480, 800],
    position,
  };
}

/** Bosh ekrandagi katta foto kartasi, 4:5 */
export const portraitImage = {
  hue: 220,
  src: '/images/mohirbek-portret.webp',
  width: 714,
  height: 892,
  widths: [480],
};

/** Ism yonidagi dumaloq rasm */
export const avatarImage = { hue: 30, src: '/images/mohirbek-avatar.jpg', width: 240, height: 240 };
