/**
 * Saytdagi BARCHA ko'rinadigan matn va ma'lumotlar shu faylda.
 * Komponentlar faqat shu fayldan o'qiydi.
 *
 * Apostrof: ko'rinadigan matnlarda faqat ’ (U+2019) ishlatiladi.
 * `// TODO: o'zgartiring` — namuna (placeholder) ma'lumot, haqiqiysi bilan almashtiring.
 * Bu fayl `vite.config.ts` da ham import qilinadi (index.html SEO teglari uchun),
 * shuning uchun bu yerda brauzer API'laridan foydalanmang.
 */

// ---------------------------------------------------------------------------
// Turlar
// ---------------------------------------------------------------------------

export type ImageAsset = {
  /** O'zbekcha alt matn */
  alt: string;
  /** Placeholder gradient tusi (0–360). Haqiqiy rasm qo'shilganda `src` ni to'ldiring. */
  hue: number;
  /** Haqiqiy rasm (AVIF/WebP tavsiya etiladi), masalan: '/images/portret.avif' */
  src?: string;
  width?: number;
  height?: number;
  /** object-position (masalan, sayt skrinshotlari uchun '0% 0%' — chap-tepasi (logo, sarlavha) ko'rinsin) */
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
  cover: ImageAsset;
  gallery: ImageAsset[];
  links: { live?: string; github?: string };
};

export type SectionMeta = {
  id: string;
  index: string;
  label: string;
  note: string;
  title: string[];
};

// ---------------------------------------------------------------------------
// SEO (index.html ga build vaqtida qo'yiladi)
// ---------------------------------------------------------------------------

// TODO: o'zgartiring
export const seo = {
  lang: 'uz',
  title: 'Mohirbek Ruzmetov — Full-stack dasturchi',
  titleTemplate: '{title} — Mohirbek Ruzmetov',
  description:
    'Mohirbek Ruzmetov — Xorazmdagi full-stack dasturchi. React, TypeScript va Node.js bilan tez va qulay veb-ilovalar, interfeyslar va API’lar yarataman.',
  ogTitle: 'Mohirbek Ruzmetov — Full-stack dasturchi',
  ogDescription: 'Interfeysdan API’gacha: g’oyani ishlaydigan mahsulotga aylantiraman. Loyihalar, tajriba va aloqa.',
  ogLocale: 'uz_UZ',
  ogType: 'website',
  siteName: 'Mohirbek Ruzmetov',
  noscript: 'Saytni to’liq ko’rish uchun brauzeringizda JavaScript’ni yoqing.',
};

// ---------------------------------------------------------------------------
// Profil
// ---------------------------------------------------------------------------

// TODO: o'zgartiring
export const profile = {
  firstName: 'MOHIRBEK',
  lastName: 'RUZMETOV',
  fullName: 'Mohirbek Ruzmetov',
  logo: 'MR©',
  role: 'Full-stack dasturchi',
  roles: ['Full-stack dasturchi', 'Frontend muhandis', 'React & Node.js'],
  tagline: 'Interfeysdan API’gacha: g’oyani ishlaydigan mahsulotga aylantiraman.',
  experience: '3 yil',
  location: 'Xorazm, O’zbekiston',
  status: 'Online — yangi loyihalarga ochiq',
  statusShort: 'Online',
  // TODO: o'zgartiring
  statusNote: 'Yangi loyihalarga ochiq',
};

// ---------------------------------------------------------------------------
// Kontaktlar
// ---------------------------------------------------------------------------

// Haqiqiy profillar va email (Mohirbek tasdiqlagan, 2026-12-09)
export const contacts = {
  email: 'm.ruzme1ov@gmail.com',
  links: [
    { id: 'telegram', label: 'Telegram', href: 'https://t.me/mruzmetov', handle: '@mruzmetov' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/mruzmetov', handle: 'github.com/mruzmetov' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohirbek-ruzmetov/', handle: 'in/mohirbek-ruzmetov' },
    { id: 'fiverr', label: 'Fiverr', href: 'https://www.fiverr.com/duradgor1', handle: 'fiverr.com/duradgor1' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/moh1rbek.r/', handle: '@moh1rbek.r' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/19uqAJ8XSb/', handle: 'Profilni ochish' },
    { id: 'email', label: 'Email', href: 'mailto:m.ruzme1ov@gmail.com', handle: 'm.ruzme1ov@gmail.com' },
  ],
} as const;

export type ContactLinkId = (typeof contacts.links)[number]['id'];

// ---------------------------------------------------------------------------
// Navigatsiya va umumiy UI matnlari
// ---------------------------------------------------------------------------

export const nav = {
  items: [
    { id: 'loyihalar', label: 'Loyihalar' },
    { id: 'men-haqimda', label: 'Men haqimda' },
    { id: 'konikmalar', label: 'Ko’nikmalar' },
    { id: 'tajriba', label: 'Tajriba' },
    { id: 'aloqa', label: 'Aloqa' },
  ],
  cta: 'Bog’lanish',
  ctaTarget: 'aloqa',
  mainLabel: 'Asosiy navigatsiya',
  mobileLabel: 'Mobil navigatsiya',
  menuOpen: 'Menyuni ochish',
  menuClose: 'Menyuni yopish',
  menuTitle: 'Menyu',
  menuSocials: 'Ijtimoiy tarmoqlar',
  menuTheme: 'Mavzu',
  logoLabel: 'Mohirbek Ruzmetov — bosh sahifa',
  skipToContent: 'Asosiy kontentga o’tish',
};

export const ui = {
  clockPlace: 'Xorazm, UZ',
  // TODO: o'zgartiring — vaqt zonasi yorlig'i (soat Asia/Tashkent bo'yicha ishlaydi)
  clockZone: 'UTC+5',
  online: 'Online',
  theme: {
    toLight: 'Yorug’ mavzuga o’tish',
    toDark: 'Qorong’i mavzuga o’tish',
    light: 'Yorug’',
    dark: 'Qorong’i',
  },
  imagePlaceholder: 'Rasm joyi',
  externalHint: '(yangi oynada ochiladi)',
};

// ---------------------------------------------------------------------------
// Bo'limlar sarlavhalari (label qatori: indeks, nom, o'ng tomondagi izoh)
// ---------------------------------------------------------------------------

export const sections = {
  hero: { id: 'bosh', index: '(00)', label: 'Portfolio', note: '© 2026', title: [] },
  projects: {
    id: 'loyihalar',
    index: '(01)',
    label: 'Loyihalar',
    note: 'Demo loyihalar · 2026',
    title: ['Tanlangan', 'loyihalar'],
  },
  about: {
    id: 'men-haqimda',
    index: '(02)',
    label: 'Men haqimda',
    note: 'Xorazm, O’zbekiston',
    title: ['Men', 'haqimda'],
  },
  skills: {
    id: 'konikmalar',
    index: '(03)',
    label: 'Ko’nikmalar',
    note: 'Stek va asboblar',
    title: ['Ko’nikmalar'],
  },
  experience: { id: 'tajriba', index: '(04)', label: 'Tajriba', note: '3 yil', title: ['Tajriba'] },
  process: { id: 'jarayon', index: '(05)', label: 'Ish jarayoni', note: '4 bosqich', title: ['Ish', 'jarayoni'] },
  // TODO: o'zgartiring — yangilanish sanasi
  now: { id: 'hozir', index: '(06)', label: 'Hozir', note: 'Yangilangan: dekabr, 2026', title: ['Hozir'] },
  faq: { id: 'savol-javob', index: '(07)', label: 'Savol-javob', note: '5 ta savol', title: ['Savol-', 'javob'] },
  contact: {
    id: 'aloqa',
    index: '(08)',
    label: 'Aloqa',
    note: 'Telegram yoki email',
    title: ['Loyihangiz', 'bormi?'],
  },
} satisfies Record<string, SectionMeta>;

// ---------------------------------------------------------------------------
// (00) Hero
// ---------------------------------------------------------------------------

export const hero = {
  rolesSrLabel: 'Yo’nalishlar:',
  primaryCta: { label: 'Loyihalarni ko’rish', target: 'loyihalar' },
  secondaryCta: { label: 'Bog’lanish', target: 'aloqa' },
  facts: ['3 yil tajriba', 'Xorazm', 'Online'],
  factsLabel: 'Qisqacha',
  // Bosh ekrandagi ikonkalar — faqat ish uchun kanallar (360 px da bir qatorga sig'adi).
  // Instagram va Facebook Aloqa bo'limi, mobil menyu va footer'da qoladi.
  socialIds: ['telegram', 'github', 'linkedin', 'fiverr', 'email'] as readonly string[],
  // Avatar (ism yonidagi dumaloq rasm), 240×240
  portrait: {
    alt: 'Mohirbek Ruzmetov portreti',
    hue: 30,
    src: '/images/mohirbek-avatar.jpg',
    width: 240,
    height: 240,
  } satisfies ImageAsset,
  portraitCaption: 'Portret · 4:5',
  // TODO: o'zgartiring — bosh ekrandagi loyiha (projects[].slug); topilmasa birinchi loyiha ko'rsatiladi
  featuredSlug: 'terra-bloom',
  // TODO: o'zgartiring
  featuredLabel: 'Tanlangan loyiha',
};

// ---------------------------------------------------------------------------
// Marquee
// ---------------------------------------------------------------------------

export const marquee = {
  label: 'Texnologiyalar',
  items: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js', 'PostgreSQL', 'REST API', 'Docker', 'Git'],
  // TODO: o'zgartiring — pauza tugmasi aria-label matni
  pause: 'Harakatni to’xtatish',
  // TODO: o'zgartiring
  play: 'Harakatni davom ettirish',
};

// ---------------------------------------------------------------------------
// (01) Loyihalar
// ---------------------------------------------------------------------------

export const projectsUi = {
  intro: 'Kichik biznes saytlari qanday bo’lishini ko’rsatadigan demo loyihalar. Brendlar to’qima, lekin saytlar to’liq ishlaydi. Har birida — vazifa, yechim va natija.',
  columns: { index: '№', title: 'Loyiha', type: 'Turi', year: 'Yil' },
  cursorLabel: 'Ko’rish',
  open: 'Loyihani ochish',
  previewLabel: 'Tanlangan loyiha rasmi',
};

// Loyihalar — 3 ta demo sayt, kodi public/demo/<slug>/ da (statik HTML/CSS/JS). Brendlar to'qima, har biri "Demo" deb belgilangan.
// Rasmlar: public/images/loyihalar/<slug>/ — demo saytlarning skrinshotlari. Fotosuratlar manbasi: public/demo/CREDITS.md.
export const projects: Project[] = [
  {
    slug: 'terra-bloom',
    title: 'Terra & Bloom',
    type: 'Onlayn do’kon · Demo',
    year: '2026',
    role: 'Full-stack dasturchi',
    tech: ['JavaScript', 'HTML va CSS', 'Node.js', 'Fastify', 'Prisma', 'SQLite'],
    summary: 'Qo’lda yasalgan sham brendi uchun demo onlayn do’kon: katalog, savat, buyurtma va admin panel.',
    problem:
      'Demo vazifa: kichik brend mahsulotlarini onlayn sotishi kerak. Mahsulotlar, narxlar va qoldiqlar bitta joyda yuritilishi, buyurtmalar esa yo’qolmasligi kerak.',
    solution:
      'Do’kon sahifasini oddiy JavaScript’da yozdim: mahsulotlar API’dan yuklanadi, savat brauzerda saqlanadi. Orqa qismi — Fastify va Prisma’dagi REST API: buyurtma summasi serverda hisoblanadi, qoldiq tekshiriladi. Mahsulot va buyurtmalarni boshqarish uchun token bilan kiriladigan admin panel qo’shdim.',
    result:
      'Mahsulotni tanlashdan buyurtmagacha bo’lgan butun jarayon ishlaydi. Brend va mahsulotlar to’qima, to’lov demo rejimida — haqiqiy mijoz va ko’rsatkichlar yo’q.',
    cover: { alt: 'Terra & Bloom: do’konning bosh sahifasi', hue: 28, src: '/images/loyihalar/terra-bloom/muqova.webp', width: 1600, height: 900, position: '0% 0%' },
    gallery: [
      { alt: 'Terra & Bloom: mahsulotlar katalogi va filtrlar', hue: 30, src: '/images/loyihalar/terra-bloom/galereya-1.webp', width: 1600, height: 800, position: '0% 0%' },
      { alt: 'Terra & Bloom: ochiq savat va buyurtma summasi', hue: 24, src: '/images/loyihalar/terra-bloom/galereya-2.webp', width: 1600, height: 1000, position: '0% 0%' },
      { alt: 'Terra & Bloom: admin paneldagi mahsulotlar ro’yxati', hue: 36, src: '/images/loyihalar/terra-bloom/galereya-3.webp', width: 1600, height: 1000 },
      { alt: 'Terra & Bloom: telefondagi ko’rinish', hue: 28, src: '/images/loyihalar/terra-bloom/galereya-4.webp', width: 1600, height: 1000 },
    ],
    links: { live: '/demo/terra-bloom/index.html' },
  },
  {
    slug: 'atelier-nord',
    title: 'Atelier Nord',
    type: 'Biznes-sayt · Demo',
    year: '2026',
    role: 'Frontend dasturchi',
    tech: ['HTML va CSS', 'JavaScript', 'Responsive dizayn'],
    summary: 'Interyer dizayn studiyasi uchun demo biznes-sayt: xizmatlar, ishlar, studiya haqida va aloqa.',
    problem:
      'Demo vazifa: xizmat ko’rsatadigan studiyaga o’zini tanishtiradigan sayt kerak. Mijoz bir qarashda studiya nima qilishini tushunishi va bog’lanish yo’lini tez topishi kerak.',
    solution:
      'Xizmatlar, tanlangan ishlar, studiya haqida va aloqa bo’limlaridan iborat sayt yozdim. Asosiy tugma — konsultatsiyaga yozilish. Sayt telefonda ham qulay: menyu va bo’limlar kichik ekranga moslashadi.',
    result:
      'Tuzilishi aniq, tez yuklanadigan demo sayt. Studiya va uning ishlari to’qima, aloqa formasi xabarni hech qayerga yubormaydi.',
    cover: { alt: 'Atelier Nord: saytning bosh ekrani', hue: 170, src: '/images/loyihalar/atelier-nord/muqova.webp', width: 1600, height: 900, position: '0% 0%' },
    gallery: [
      { alt: 'Atelier Nord: tanlangan ishlar bo’limi', hue: 175, src: '/images/loyihalar/atelier-nord/galereya-1.webp', width: 1600, height: 800, position: '0% 0%' },
      { alt: 'Atelier Nord: xizmatlar bo’limi', hue: 165, src: '/images/loyihalar/atelier-nord/galereya-2.webp', width: 1600, height: 1000, position: '0% 0%' },
      { alt: 'Atelier Nord: telefondagi ko’rinish', hue: 180, src: '/images/loyihalar/atelier-nord/galereya-3.webp', width: 1600, height: 1000 },
    ],
    links: { live: '/demo/atelier-nord/index.html' },
  },
  {
    slug: 'focusflow',
    title: 'FocusFlow',
    type: 'Landing page · Demo',
    year: '2026',
    role: 'Frontend dasturchi',
    tech: ['HTML va CSS', 'JavaScript', 'Responsive dizayn'],
    summary: 'Odatlarni kuzatish ilovasi uchun demo landing page: imkoniyatlar, tariflar va savol-javob.',
    problem:
      'Demo vazifa: mobil ilovani tanishtiradigan bir sahifali sayt kerak. Tashrif buyuruvchi ilova nima berishini tez tushunib, uni yuklab olishga yoki tarif tanlashga o’tishi kerak.',
    solution:
      'Aniq sarlavha va ilova ko’rinishi bilan bosh ekran, imkoniyatlar, “Qanday ishlaydi”, tariflar va savol-javob bo’limlarini yasadim. Asosiy tugmalar sahifaning bir necha joyida takrorlanadi.',
    result:
      'Telefonda ham, kompyuterda ham qulay o’qiladigan demo landing page. Ilova, tariflar va raqamlar to’qima.',
    cover: { alt: 'FocusFlow: landing page bosh ekrani', hue: 255, src: '/images/loyihalar/focusflow/muqova.webp', width: 1600, height: 900, position: '0% 0%' },
    gallery: [
      { alt: 'FocusFlow: imkoniyatlar bo’limi', hue: 250, src: '/images/loyihalar/focusflow/galereya-1.webp', width: 1600, height: 800, position: '0% 0%' },
      { alt: 'FocusFlow: tariflar bo’limi', hue: 260, src: '/images/loyihalar/focusflow/galereya-2.webp', width: 1600, height: 1000, position: '0% 0%' },
      { alt: 'FocusFlow: telefondagi ko’rinish', hue: 265, src: '/images/loyihalar/focusflow/galereya-3.webp', width: 1600, height: 1000 },
    ],
    links: { live: '/demo/focusflow/index.html' },
  },
];

// ---------------------------------------------------------------------------
// Loyiha sahifasi (/loyiha/:slug) va "topilmadi" holatlari
// ---------------------------------------------------------------------------

export const projectPage = {
  back: 'Barcha loyihalar',
  label: 'Loyiha',
  meta: { role: 'Rol', year: 'Yil', tech: 'Texnologiyalar' },
  sections: { problem: 'Vazifa', solution: 'Yechim', result: 'Natija' },
  galleryTitle: 'Galereya',
  linksTitle: 'Havolalar',
  live: 'Jonli sayt',
  github: 'GitHub',
  next: 'Keyingi loyiha',
  counterSeparator: '/',
  lightbox: {
    label: 'Galereya rasmi',
    open: 'Rasmni kattalashtirish',
    close: 'Yopish',
    prev: 'Oldingi rasm',
    next: 'Keyingi rasm',
  },
  notFound: {
    code: '404',
    title: 'Loyiha topilmadi',
    text: 'Bunday loyiha mavjud emas yoki manzili o’zgargan. Barcha loyihalar ro’yxatiga qayting.',
    cta: 'Barcha loyihalar',
  },
};

export const notFoundPage = {
  code: '404',
  title: 'Sahifa topilmadi',
  text: 'Bu manzil bo’yicha sahifa yo’q. Bosh sahifaga qaytib, kerakli bo’limni tanlang.',
  cta: 'Bosh sahifaga',
};

// ---------------------------------------------------------------------------
// (02) Men haqimda
// ---------------------------------------------------------------------------

// TODO: o'zgartiring
export const about = {
  // Bosh ekrandagi katta foto kartasi, 4:5 (714×892)
  portrait: {
    alt: 'Mohirbek Ruzmetov portreti',
    hue: 220,
    src: '/images/mohirbek-portret.jpg',
    width: 714,
    height: 892,
  } satisfies ImageAsset,
  portraitCaption: 'Portret · 4:5',
  bio: 'Men Xorazmda yashovchi full-stack dasturchi va Roadme.dev asoschisiman. 3 yildan beri frilans sifatida turli sohadagi mijozlar uchun veb-ilovalar, REST API va Telegram botlar yarataman. Tizim administratori sifatida ham ishlayman, shuning uchun loyihani koddan 24/7 ishlaydigan servergacha olib boraman. Asosiy yo’nalishim — React va TypeScript’da tez, qulay interfeyslar; backend tomonda Node.js va PostgreSQL bilan ishlayman. Men uchun yaxshi mahsulot chiroyli ko’rinishi bilan emas, foydalanuvchi muammosini sodda hal qilishi bilan qadrli.',
  statsLabel: 'Raqamlarda',
  stats: [
    { value: 3, suffix: '+', label: 'yil tajriba' },
    { value: 4, suffix: '', label: 'xizmat yo’nalishi' },
    { value: 15, suffix: '+', label: 'texnologiya' },
  ],
};

// ---------------------------------------------------------------------------
// (03) Ko'nikmalar
// ---------------------------------------------------------------------------

// TODO: o'zgartiring
export const skills = [
  {
    title: 'Frontend (asosiy)',
    items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML va CSS', 'React Query'],
  },
  {
    title: 'Backend (qo’shimcha)',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'REST API', 'Telegram Bot API'],
  },
  {
    title: 'Asboblar',
    items: ['Git', 'GitHub', 'Docker', 'Figma', 'Vite', 'Linux', 'Postman'],
  },
];

export const skillsUi = {
  intro: 'Har kuni ishlatadigan asosiy stek va yordamchi vositalar.',
  countSuffix: 'ta',
};

// ---------------------------------------------------------------------------
// (04) Tajriba
// ---------------------------------------------------------------------------

export const experienceUi = {
  intro: 'Frilans, o’z loyiham, serverlar va ta’lim — 3 yillik yo’l.',
};

// Tajriba — Mohirbek tasdiqlagan (eski sayt va README asosida). Birinchi yozuv — joriy.
export const experience = [
  {
    company: 'Roadme.dev',
    role: 'Asoschi',
    period: 'Hozir',
    place: 'O’z loyiham',
    description: 'O’zim asos solgan Roadme.dev loyihasini rivojlantiraman.',
  },
  {
    company: 'Frilans',
    role: 'Full-stack dasturchi',
    period: '2023 — hozir',
    place: 'Masofaviy',
    description:
      'Turli sohadagi mijozlar uchun React veb-ilovalar, REST API va Telegram botlar yarataman. Buyurtmalarni Fiverr orqali ham qabul qilaman.',
  },
  {
    company: 'Serverlar va hosting',
    role: 'Tizim administratori',
    period: 'Hozir',
    place: 'Linux, Cloudflare, VPS',
    description: 'Linux serverlar, domen va SSL, Cloudflare va VPS sozlayman — loyihalar 24/7 ishlashi uchun.',
  },
  {
    company: 'TATU Urganch filiali',
    role: 'Dasturiy injiniring',
    period: 'Ta’lim',
    place: 'Bakalavriat',
    description: 'Toshkent axborot texnologiyalari universiteti Urganch filiali, “Dasturiy injiniring” yo’nalishi.',
  },
];

// ---------------------------------------------------------------------------
// (05) Ish jarayoni
// ---------------------------------------------------------------------------

export const processUi = {
  intro: 'Har bir loyiha to’rt bosqichdan o’tadi. Chiziqlar — bosqichlarning taxminiy ulushi va ketma-ketligi.',
  scaleStart: 'Boshlanish',
  scaleEnd: 'Topshirish',
};

/** start/length — trekdagi foiz (0–100). Faqat vizual nisbat, muddat va'dasi emas. */
export const processSteps = [
  {
    index: '01',
    title: 'Tahlil',
    description: 'Maqsad, foydalanuvchilar va talablarni aniqlaymiz. Natijada ish hajmi va reja tayyor bo’ladi.',
    start: 0,
    length: 22,
  },
  {
    index: '02',
    title: 'Dizayn',
    description: 'Sahifalar tuzilmasi va interfeys maketlari. Muhim ekranlarni oldindan kelishib olamiz.',
    start: 16,
    length: 30,
  },
  {
    index: '03',
    title: 'Dasturlash',
    description: 'Frontend, backend va integratsiyalar. Har bosqichda ishlaydigan versiyani ko’rsatib boraman.',
    start: 38,
    length: 50,
  },
  {
    index: '04',
    title: 'Ishga tushirish',
    description: 'Test, serverga joylash va topshirish. Keyingi qo’llab-quvvatlash shartlari alohida kelishiladi.',
    start: 84,
    length: 16,
  },
];

// ---------------------------------------------------------------------------
// (06) Hozir
// ---------------------------------------------------------------------------

// "Hozir" — tasdiqlangan faktlar (Roadme.dev, Fiverr, serverlar)
export const now = [
  {
    id: 'building',
    label: 'Quryapman',
    title: 'Roadme.dev',
    text: 'O’zim asos solgan loyihani rivojlantiryapman.',
  },
  {
    id: 'freelance',
    label: 'Qabul qilyapman',
    title: 'Fiverr’dagi buyurtmalar',
    text: 'React veb-ilovalar, REST API va Telegram botlar bo’yicha.',
  },
  {
    id: 'servers',
    label: 'Yuritaman',
    title: 'Serverlar va hosting',
    text: 'Linux, Cloudflare va VPS’da loyihalarni 24/7 ishlatib turaman.',
  },
] as const;

// ---------------------------------------------------------------------------
// (07) Savol-javob
// ---------------------------------------------------------------------------

export const faqUi = {
  intro: 'Ko’p so’raladigan savollar. Javob topilmasa — Aloqa bo’limi orqali yozing.',
  // TODO: o'zgartiring
  askTitle: 'Savolingiz qoldimi?',
};

// TODO: o'zgartiring
export const faq = [
  {
    question: 'Qanday loyihalar bilan ishlaysiz?',
    answer:
      'Veb-saytlar, veb-ilovalar, admin panellar, CRM tizimlar va Telegram botlar. Asosan React, TypeScript va Node.js stekida ishlayman.',
  },
  {
    question: 'Loyiha narxi qancha turadi?',
    answer:
      'Narx kelishiladi: u loyiha hajmi va talablarga bog’liq. Avval qisqa suhbatda vazifani aniqlashtiramiz, keyin aniq shartlarni kelishamiz.',
  },
  {
    question: 'Loyiha qancha vaqt oladi?',
    answer:
      'Muddat ish hajmiga bog’liq va tahlil bosqichidan keyin kelishiladi. Ish davomida oraliq natijalarni muntazam ko’rsatib boraman.',
  },
  {
    question: 'Ishga tushirilgandan keyin qo’llab-quvvatlaysizmi?',
    answer:
      'Ha, xatolarni tuzatish va yangi funksiyalar qo’shish bo’yicha yordam bera olaman. Aniq shartlar alohida kelishiladi.',
  },
  {
    question: 'Qayerdan boshlaymiz?',
    answer:
      // TODO: o'zgartiring — backend ulangach, "Aloqa formasi" ni ham qayta qo'shing.
      'Telegram yoki email orqali g’oyangizni qisqacha yozing. Shundan so’ng aniqlashtiruvchi savollarimni beraman va keyingi qadamlarni birga belgilaymiz.',
  },
];

// ---------------------------------------------------------------------------
// (08) Aloqa
// ---------------------------------------------------------------------------

export const contact = {
  intro:
    'G’oyangizni qisqacha yozing — birga eng to’g’ri yechimni topamiz. Narx va muddat loyiha tahlilidan keyin kelishiladi.',
  emailLabel: 'Email',
  copy: 'Emailni nusxalash',
  copied: 'Nusxalandi',
  copyError: 'Nusxalab bo’lmadi — emailni qo’lda belgilang',
  socialsLabel: 'Yoki yozing',
  form: {
    title: 'Xabar qoldiring',
    requiredNote: '* — majburiy maydonlar',
    // TODO: o'zgartiring — backend ulangach, bu izohni olib tashlang.
    demoNote:
      'Forma hozircha demo rejimida: xabarlar hech qayerga yuborilmaydi. Javob olish uchun Telegram yoki email orqali yozing.',
    fields: {
      name: { label: 'Ism', placeholder: 'Ismingiz' },
      contact: { label: 'Email yoki Telegram', placeholder: 'ism@example.com yoki @username' },
      message: { label: 'Xabar', placeholder: 'Loyiha haqida qisqacha yozing' },
    },
    submit: 'Xabar yuborish',
    sending: 'Yuborilmoqda…',
    submitError: 'Xabarni yuborib bo’lmadi. Iltimos, qayta urinib ko’ring yoki email orqali yozing.',
    errorSummary: 'Formada xatolar bor. Iltimos, belgilangan maydonlarni tekshiring.',
    errors: {
      nameRequired: 'Ismingizni kiriting.',
      nameShort: 'Ism kamida 2 ta harfdan iborat bo’lsin.',
      contactRequired: 'Email yoki Telegram manzilingizni kiriting.',
      contactInvalid: 'To’g’ri email (ism@example.com) yoki Telegram (@username) kiriting.',
      messageRequired: 'Xabar matnini yozing.',
      messageShort: 'Xabar kamida 10 ta belgidan iborat bo’lsin.',
    },
    // TODO: o'zgartiring — backend ulanmagan, forma hozircha hech qayerga yubormaydi.
    // Backend ulangach matnni almashtiring, masalan: 'Xabaringiz qabul qilindi. Ko’rsatgan kontaktingiz orqali javob yozaman.'
    success: {
      title: 'Forma demo rejimida',
      text: 'Xabar hech qayerga yuborilmadi. Iltimos, email yoki Telegram orqali yozing.',
      again: 'Yana xabar yozish',
    },
  },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footer = {
  lead: 'Keyingi loyihani birga quramiz.',
  socialsTitle: 'Ijtimoiy tarmoqlar',
  pagesTitle: 'Sahifalar',
  copyright: '© 2026 Mohirbek Ruzmetov',
  madeIn: 'Xorazmda yaratilgan',
  backToTop: 'Yuqoriga qaytish',
};
