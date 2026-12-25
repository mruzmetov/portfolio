/**
 * Saytdagi BARCHA ko'rinadigan matnlar (o'zbekcha) shu faylda. Komponentlar faqat shu fayldan o'qiydi.
 * Faqat blog maqolalari alohida: `src/posts/uz/*.md`.
 * Inglizcha nusxasi — `content.en.ts`: bu yerda matn o'zgarsa, u yerda ham yangilang.
 * Tilga bog'liq bo'lmagan narsalar (kontaktlar, sanalar, turlar) — `shared.ts`.
 *
 * Belgilar: oʻ va gʻ uchun ʻ (U+02BB), tutuq belgisi va qo'shimchalar uchun ʼ (U+02BC).
 * Bu fayl build vaqtida Node'da ham ishlaydi: brauzer API'laridan foydalanmang.
 */
import {
  avatarImage,
  BLOG_PATH,
  careerStartYear,
  contactLinks,
  currentYear,
  email,
  portraitImage,
  shot,
  sortPosts,
  yearsOfExperience,
  type ExperienceItem,
  type ImageAsset,
  type NavItem,
  type NowItem,
  type Post,
  type Project,
  type SectionMeta,
  type Service,
} from './shared';

export * from './shared';

// ---------------------------------------------------------------------------
// Til va manzillar
// ---------------------------------------------------------------------------

export const locale = {
  lang: 'uz',
  ogLocale: 'uz_UZ',
  /** React Router basename */
  basename: '/',
  /** Loyiha sahifasi yo'li: /loyiha/<slug> */
  projectSegment: 'loyiha',
  /** Boshqa til (almashtirgich va hreflang uchun) */
  other: { lang: 'en', prefix: '/en', projectSegment: 'project', short: 'EN', label: 'EN — English version' },
};

export const projectPath = (slug: string) => `/${locale.projectSegment}/${slug}`;

const YEARS = `${yearsOfExperience}+ yil`;

// ---------------------------------------------------------------------------
// SEO (sahifa HTML'iga build vaqtida qo'yiladi — src/seo.ts)
// ---------------------------------------------------------------------------

export const seo = {
  title: 'Mohirbek Ruzmetov — Full-stack dasturchi',
  titleTemplate: '{title} — Mohirbek Ruzmetov',
  postTitleTemplate: '{title} — {author}',
  description:
    'Mohirbek Ruzmetov — Xorazmdagi full-stack dasturchi. Veb-saytlar, React ilovalar, REST API va Telegram botlar yarataman, serverga joylab beraman.',
  siteName: 'Mohirbek Ruzmetov',
};

// ---------------------------------------------------------------------------
// Profil
// ---------------------------------------------------------------------------

export const profile = {
  fullName: 'Mohirbek Ruzmetov',
  logo: 'MR©',
  role: 'Full-stack dasturchi',
  roles: ['Full-stack dasturchi', 'React va Node.js', 'Telegram botlar'],
  tagline: 'Interfeysdan APIʼgacha: gʻoyani ishlaydigan mahsulotga aylantiraman.',
  location: 'Xorazm, Oʻzbekiston',
  status: 'Yangi loyihalarga ochiq',
  statusTitle: 'Ochiqman',
  statusNote: 'Yangi loyihalarga',
  statusShort: 'Loyihalarga ochiq',
};

export const contacts = { email, links: contactLinks };

// ---------------------------------------------------------------------------
// Blog (maqolalarning o'zi — src/posts/uz/*.md)
// ---------------------------------------------------------------------------

export const posts = sortPosts(import.meta.glob<Post | null>('../posts/uz/*.md', { eager: true, query: '?meta', import: 'default' }));

export const blog = {
  title: ['Blog'],
  note: 'Maqolalar',
  description: 'Mohirbek Ruzmetov saytida eʼlon qilingan maqolalar.',
  back: 'Barcha maqolalar',
  more: 'Boshqa maqolalar',
  views: 'Koʻrishlar soni',
  reading: 'Oʻqish vaqti',
  minutes: '{minutes} daqiqa',
  photo: 'Foto:',
  share: {
    title: 'Maqolani ulashish',
    share: 'Ulashish',
    telegram: 'Telegramda ulashish',
    facebook: 'Facebookda ulashish',
    copy: 'Havolani nusxalash',
    copied: 'Havola nusxalandi',
    copyError: 'Nusxalab boʻlmadi, havolani brauzerdan oling',
  },
  notFound: {
    code: '404',
    title: 'Maqola topilmadi',
    text: 'Bunday maqola mavjud emas yoki manzili oʻzgargan. Barcha maqolalar roʻyxatiga qayting.',
    cta: 'Barcha maqolalar',
  },
};

// ---------------------------------------------------------------------------
// Navigatsiya va umumiy UI matnlari
// ---------------------------------------------------------------------------

export const nav = {
  items: [
    { id: 'loyihalar', label: 'Loyihalar' },
    { id: 'xizmatlar', label: 'Xizmatlar' },
    { id: 'men-haqimda', label: 'Men haqimda' },
    { id: 'konikmalar', label: 'Koʻnikmalar' },
    { id: 'tajriba', label: 'Tajriba' },
    // Shu tilda maqola bo'lmasa, menyuda ham chiqmaydi
    ...(posts.length > 0 ? [{ id: 'blog', label: 'Blog', to: BLOG_PATH }] : []),
    { id: 'aloqa', label: 'Aloqa' },
  ] as NavItem[],
  cta: 'Bogʻlanish',
  ctaTarget: 'aloqa',
  mainLabel: 'Asosiy navigatsiya',
  mobileLabel: 'Mobil navigatsiya',
  menuOpen: 'Menyuni ochish',
  menuClose: 'Menyuni yopish',
  menuTitle: 'Menyu',
  menuSocials: 'Ijtimoiy tarmoqlar',
  menuTheme: 'Mavzu',
  logoLabel: 'MR — bosh sahifa',
  skipToContent: 'Asosiy kontentga oʻtish',
};

export const ui = {
  clockPlace: 'Xorazm, UZ',
  clockZone: 'UTC+5',
  theme: {
    toLight: 'Yorugʻ mavzuga oʻtish',
    toDark: 'Qorongʻi mavzuga oʻtish',
  },
  imagePlaceholder: 'Rasm joyi',
  externalHint: '(yangi oynada ochiladi)',
};

// ---------------------------------------------------------------------------
// Xizmatlar
// ---------------------------------------------------------------------------

export const servicesUi = {
  intro: 'Bitta yoʻnalishni alohida ham, butun loyihani boshidan oxirigacha ham topshirishingiz mumkin.',
};

export const services: Service[] = [
  {
    id: 'web',
    title: 'Sayt va veb-ilovalar',
    text: 'Landing page, kompaniya sayti, admin panel va toʻliq veb-ilovalar. Telefonda ham, kompyuterda ham qulay.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'api',
    title: 'REST API va backend',
    text: 'Maʼlumotlar bazasi, foydalanuvchi kirishi va tashqi xizmatlar bilan integratsiya.',
    tech: ['Node.js', 'Express', 'PostgreSQL'],
  },
  {
    id: 'bot',
    title: 'Telegram botlar',
    text: 'Buyurtma qabul qilish, navbat, soʻrovnoma va boshqaruv uchun botlar.',
    tech: ['Python', 'aiogram', 'PostgreSQL'],
  },
  {
    id: 'server',
    title: 'Server va joylash',
    text: 'Domen, SSL, Cloudflare va VPS sozlash. Loyiha 24/7 ishlab turishi uchun.',
    tech: ['Linux', 'Cloudflare', 'VPS'],
  },
];

// ---------------------------------------------------------------------------
// Loyihalar
// ---------------------------------------------------------------------------

export const projectsUi = {
  intro: 'Hozir internetda ochiq turgan saytlar. Har birida vazifa, yechim va natija yozilgan, jonli havolasi ham bor.',
  cursorLabel: 'Koʻrish',
  demoTitle: 'Namunalar',
  demoIntro: 'Toʻqima brendlar uchun yasalgan demo saytlar: uslub va imkoniyatlarni koʻrsatish uchun. Har birini ochib koʻrish mumkin.',
};

const TOP_LEFT = '0% 0%';

export const projects: Project[] = [
  // --- Haqiqiy loyihalar (Mohirbek aytgan, 2026-12-23). Texnologiyalar saytlarning ochiq kodidan olingan. ---
  {
    slug: 'zinnuraxon',
    title: 'Zinnuraxon Education',
    type: 'Onlayn taʼlim platformasi',
    year: '2026',
    role: 'Full-stack dasturchi',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'i18next', 'Telegram bot'],
    summary: 'Oʻzbek tilidagi taʼlim platformasi: video darslar, prezentatsiyalar, testlar va virtual laboratoriyalar.',
    problem:
      'Oʻquvchi darsni faqat koʻrib qoʻymay, uni takrorlashi, tekshirishi va amalda sinashi kerak. Platforma uch xil odamga mos boʻlishi lozim: yangi kasb oʻrganayotganlar, abituriyentlar va attestatsiyaga tayyorlanayotgan oʻqituvchilar.',
    solution:
      'Har bir mavzu toʻrt qadamdan iborat: video, prezentatsiya, test va simulyatsiya. Har bir qadam uchun XP ball beriladi, test javoblari serverda baholanadi. Kirish parolsiz: Telegram bot bir martalik kod yuboradi. Kalendar darslar va muddatlarni Telegram orqali eslatadi. Oʻquvchi, oʻqituvchi va administrator uchun alohida kabinetlar bor.',
    result:
      'Platforma zinnuraxon.uz manzilida ochiq va hozir sinov rejimida ishlayapti. Interfeys oʻzbek va rus tillarida, yorugʻ va qorongʻi mavzuda. Keyingi qadam — QR kodli sertifikatlar.',
    cover: shot('zinnuraxon', 'muqova', 'Zinnuraxon Education: platformaning bosh sahifasi', 268, 900, TOP_LEFT),
    gallery: [
      shot('zinnuraxon', 'galereya-1', 'Zinnuraxon Education: laboratoriyaning toʻrt qadami va XP ballar', 270, 900, '50% 60%'),
      shot('zinnuraxon', 'galereya-2', 'Zinnuraxon Education: Telegram orqali parolsiz kirish', 262, 1000, TOP_LEFT),
      shot('zinnuraxon', 'galereya-3', 'Zinnuraxon Education: telefondagi koʻrinish', 275, 1000),
    ],
    links: { live: 'https://zinnuraxon.uz/' },
  },
  {
    slug: 'trymerge',
    title: 'Try Merge Development',
    type: 'Kompaniya sayti',
    year: '2026',
    role: 'Asoschi va dasturchi',
    tech: ['HTML va CSS', 'JavaScript', 'Cloudflare Workers', 'Telegram bot'],
    summary: 'Biznes uchun sayt, POS, CRM va Telegram botlar yaratadigan kompaniyamning rasmiy sayti.',
    problem:
      'Biznes egasi texnik atamalarsiz, bir necha daqiqada tushunishi kerak: kompaniya nima qiladi, kimlar bilan ishlaydi va qanday bogʻlanish mumkin. Soʻrov ham yoʻqolib qolmasligi kerak.',
    solution:
      'Sahifani mijoz savollari tartibida qurdim: kimlar uchun ishlaymiz, qanday xizmatlar bor, bajarilgan loyihalar, ish bosqichlari va savol-javob. Soʻrov formasi arizani Cloudflare Workerʼga yuboradi: u arizani saqlaydi va Telegram bot orqali xabar beradi. Sayt freymvorksiz, sof HTML, CSS va JavaScriptʼda yozilgan.',
    result:
      'Sayt trymerge.uz manzilida ishlab turibdi. Xizmatlar, loyihalar va soʻrov formasi bitta sahifada jamlangan.',
    cover: shot('trymerge', 'muqova', 'Try Merge Development: saytning bosh ekrani', 262, 900, TOP_LEFT),
    gallery: [
      shot('trymerge', 'galereya-1', 'Try Merge Development: xizmatlar boʻlimi', 265, 900, '50% 50%'),
      shot('trymerge', 'galereya-2', 'Try Merge Development: bajarilgan loyihalar boʻlimi', 260, 900, TOP_LEFT),
      shot('trymerge', 'galereya-3', 'Try Merge Development: telefondagi koʻrinish', 270, 1000),
    ],
    links: { live: 'https://trymerge.uz/' },
  },
  {
    slug: 'apex-study',
    title: 'APEX Study',
    type: 'Oʻquv markaz sayti',
    year: '2026',
    role: 'Full-stack dasturchi',
    tech: ['React', 'React Router', 'CSS', 'Cloudflare Workers'],
    summary: 'Bogʻot tumanidagi oʻquv markaz uchun sayt: kurslar, afzalliklar, markaz haqida va aloqa.',
    problem:
      'Oʻquvchi va ota-ona qaysi kurslar borligini, ular kimga mosligini va markaz bilan qanday bogʻlanishni tez topishi kerak.',
    solution:
      'Bosh sahifada yoʻnalishlar kartalar bilan ajratilgan: ingliz tili, matematika va abituriyentlar kursi. Markazning maqsadi va qadriyatlari alohida sahifada. Qoʻngʻiroq va Telegram tugmalari orqali darhol bogʻlanish mumkin. Toʻq koʻk va oltin ranglar markaz logotipiga moslangan.',
    result: 'Sayt apexstudy.uz manzilida ishlab turibdi, telefon va kompyuter ekraniga moslashadi.',
    cover: shot('apex-study', 'muqova', 'APEX Study: oʻquv markaz saytining bosh ekrani', 42, 900, TOP_LEFT),
    gallery: [
      shot('apex-study', 'galereya-1', 'APEX Study: kurslar boʻlimi', 44, 900, '50% 40%'),
      shot('apex-study', 'galereya-2', 'APEX Study: markaz haqida boʻlimi', 40, 900, '50% 60%'),
      shot('apex-study', 'galereya-3', 'APEX Study: telefondagi koʻrinish', 46, 1000),
    ],
    links: { live: 'https://apexstudy.uz/' },
  },

  // --- Namunalar: kodi public/demo/<slug>/ da (statik HTML/CSS/JS), fotosuratlar manbasi public/demo/CREDITS.md ---
  {
    slug: 'terra-bloom',
    title: 'Terra & Bloom',
    type: 'Onlayn doʻkon · Demo',
    year: '2026',
    role: 'Full-stack dasturchi',
    demo: true,
    tech: ['HTML va CSS', 'JavaScript', 'localStorage', 'Responsive dizayn'],
    summary: 'Qoʻlda yasalgan sham brendi uchun demo onlayn doʻkon: katalog, filtrlar va ishlaydigan savat.',
    problem:
      'Demo vazifa: kichik brend mahsulotlarini onlayn koʻrsatishi kerak. Xaridor kerakli mahsulotni tez topishi, savatga qoʻshishi va jami summani doim koʻrib turishi kerak.',
    solution:
      'Doʻkon sahifasini sof JavaScriptʼda yozdim: mahsulotlar toifalar boʻyicha filtrlanadi, savat yon panelda ochiladi va brauzerda (localStorage) saqlanadi. Miqdor oʻzgarsa, jami summa va bepul yetkazishgacha qolgan summa darhol yangilanadi.',
    result:
      'Mahsulotni tanlashdan savatgacha boʻlgan jarayon ishlaydi. Brend va mahsulotlar toʻqima, toʻlov oʻchirilgan. Loyihaning server qismi (Fastify va Prismaʼdagi API, admin panel) alohida yozilgan va bu jonli namunaga ulanmagan.',
    cover: shot('terra-bloom', 'muqova', 'Terra & Bloom: doʻkonning bosh sahifasi', 28, 900, TOP_LEFT),
    gallery: [
      shot('terra-bloom', 'galereya-1', 'Terra & Bloom: mahsulotlar katalogi va filtrlar', 30, 800, TOP_LEFT),
      shot('terra-bloom', 'galereya-2', 'Terra & Bloom: ochiq savat va buyurtma summasi', 24, 1000, TOP_LEFT),
      shot('terra-bloom', 'galereya-3', 'Terra & Bloom: telefondagi koʻrinish', 28, 1000),
    ],
    links: { live: '/demo/terra-bloom/index.html' },
  },
  {
    slug: 'atelier-nord',
    title: 'Atelier Nord',
    type: 'Biznes-sayt · Demo',
    year: '2026',
    role: 'Frontend dasturchi',
    demo: true,
    tech: ['HTML va CSS', 'JavaScript', 'Responsive dizayn'],
    summary: 'Interyer dizayn studiyasi uchun demo biznes-sayt: xizmatlar, ishlar, studiya haqida va aloqa.',
    problem:
      'Demo vazifa: xizmat koʻrsatadigan studiyaga oʻzini tanishtiradigan sayt kerak. Mijoz bir qarashda studiya nima qilishini tushunishi va bogʻlanish yoʻlini tez topishi kerak.',
    solution:
      'Xizmatlar, tanlangan ishlar, studiya haqida va aloqa boʻlimlaridan iborat sayt yozdim. Asosiy tugma — konsultatsiyaga yozilish. Sayt telefonda ham qulay: menyu va boʻlimlar kichik ekranga moslashadi.',
    result:
      'Tuzilishi aniq, bitta HTML sahifadan iborat demo sayt. Studiya va uning ishlari toʻqima, aloqa formasi xabarni hech qayerga yubormaydi.',
    cover: shot('atelier-nord', 'muqova', 'Atelier Nord: saytning bosh ekrani', 170, 900, TOP_LEFT),
    gallery: [
      shot('atelier-nord', 'galereya-1', 'Atelier Nord: tanlangan ishlar boʻlimi', 175, 800, TOP_LEFT),
      shot('atelier-nord', 'galereya-2', 'Atelier Nord: xizmatlar boʻlimi', 165, 1000, TOP_LEFT),
      shot('atelier-nord', 'galereya-3', 'Atelier Nord: telefondagi koʻrinish', 180, 1000),
    ],
    links: { live: '/demo/atelier-nord/index.html' },
  },
  {
    slug: 'focusflow',
    title: 'FocusFlow',
    type: 'Landing page · Demo',
    year: '2026',
    role: 'Frontend dasturchi',
    demo: true,
    tech: ['HTML va CSS', 'JavaScript', 'Responsive dizayn'],
    summary: 'Odatlarni kuzatish ilovasi uchun demo landing page: imkoniyatlar, tariflar va savol-javob.',
    problem:
      'Demo vazifa: mobil ilovani tanishtiradigan bir sahifali sayt kerak. Tashrif buyuruvchi ilova nima berishini tez tushunib, uni yuklab olishga yoki tarif tanlashga oʻtishi kerak.',
    solution:
      'Aniq sarlavha va ilova koʻrinishi bilan bosh ekran, imkoniyatlar, “Qanday ishlaydi”, tariflar va savol-javob boʻlimlarini yasadim. Asosiy tugmalar sahifaning bir necha joyida takrorlanadi.',
    result:
      'Telefonda ham, kompyuterda ham qulay oʻqiladigan demo landing page. Ilova, tariflar va raqamlar toʻqima.',
    cover: shot('focusflow', 'muqova', 'FocusFlow: landing page bosh ekrani', 255, 900, TOP_LEFT),
    gallery: [
      shot('focusflow', 'galereya-1', 'FocusFlow: imkoniyatlar boʻlimi', 250, 800, TOP_LEFT),
      shot('focusflow', 'galereya-2', 'FocusFlow: tariflar boʻlimi', 260, 1000, TOP_LEFT),
      shot('focusflow', 'galereya-3', 'FocusFlow: telefondagi koʻrinish', 265, 1000),
    ],
    links: { live: '/demo/focusflow/index.html' },
  },
];

// ---------------------------------------------------------------------------
// Bosh ekran
// ---------------------------------------------------------------------------

export const hero = {
  rolesSrLabel: 'Yoʻnalishlar:',
  primaryCta: { label: 'Loyihalarni koʻrish', target: 'loyihalar' },
  secondaryCta: { label: 'Bogʻlanish', target: 'aloqa' },
  facts: [`${YEARS} tajriba`, 'Xorazm', 'Masofaviy ishlayman'],
  factsLabel: 'Qisqacha',
  // Bosh ekrandagi ikonkalar. Fiverr'da hozircha nashr qilingan gig yo'q — gig chiqqach 'fiverr' ni qaytaring.
  socialIds: ['telegram', 'github', 'linkedin', 'email'] as readonly string[],
  portrait: { ...avatarImage, alt: 'Mohirbek Ruzmetov portreti' } satisfies ImageAsset as ImageAsset,
  // Loyihalar ro'yxatining birinchi (katta) kartasidan boshqa loyiha: bir loyiha ketma-ket ikki marta chiqmasin
  featuredSlug: 'trymerge',
  featuredLabel: 'Tanlangan loyiha',
};

export const marquee = {
  label: 'Texnologiyalar',
  items: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js', 'PostgreSQL', 'Python', 'aiogram', 'Docker', 'Git'],
  pause: 'Harakatni toʻxtatish',
  play: 'Harakatni davom ettirish',
};

// ---------------------------------------------------------------------------
// Loyiha sahifasi va "topilmadi" holatlari
// ---------------------------------------------------------------------------

export const projectPage = {
  back: 'Barcha loyihalar',
  label: 'Loyiha',
  demoLabel: 'Namuna',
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
    text: 'Bunday loyiha mavjud emas yoki manzili oʻzgargan. Barcha loyihalar roʻyxatiga qayting.',
    cta: 'Barcha loyihalar',
  },
};

export const notFoundPage = {
  code: '404',
  title: 'Sahifa topilmadi',
  text: 'Bu manzil boʻyicha sahifa yoʻq. Bosh sahifaga qaytib, kerakli boʻlimni tanlang.',
  cta: 'Bosh sahifaga',
};

// ---------------------------------------------------------------------------
// Men haqimda va "Hozir"
// ---------------------------------------------------------------------------

export const about = {
  portrait: { ...portraitImage, alt: 'Mohirbek Ruzmetov portreti' } satisfies ImageAsset as ImageAsset,
  portraitCaption: 'Portret · 4:5',
  bio: `Men Xorazmda yashovchi full-stack dasturchiman. ${YEARS}dan beri mijozlar uchun saytlar, veb-ilovalar, REST API va Telegram botlar yarataman. Tizim administratori sifatida ham ishlayman, shuning uchun loyihani koddan 24/7 ishlaydigan servergacha olib boraman. Asosan React, TypeScript, Node.js va PostgreSQL bilan ishlayman. Men uchun yaxshi mahsulot chiroyli koʻrinishi bilan emas, foydalanuvchi muammosini sodda hal qilishi bilan qadrli.`,
  statsLabel: 'Raqamlarda',
  stats: [
    { value: yearsOfExperience, suffix: '+', label: 'yil tajriba' },
    { value: services.length, suffix: '', label: 'xizmat yoʻnalishi' },
    { value: 15, suffix: '+', label: 'texnologiya' },
  ],
};

export const now: NowItem[] = [
  {
    id: 'building',
    label: 'Quryapman',
    title: 'Try Merge Development',
    text: 'Oʻzim asos solgan kompaniyani rivojlantiryapman.',
  },
  {
    id: 'freelance',
    label: 'Qabul qilyapman',
    title: 'Yangi loyihalar',
    text: 'Sayt, veb-ilova, REST API va Telegram botlar boʻyicha.',
  },
  {
    id: 'servers',
    label: 'Yuritaman',
    title: 'Serverlar va hosting',
    text: 'Linux, Cloudflare va VPSʼda loyihalarni 24/7 ishlatib turaman.',
  },
];

// ---------------------------------------------------------------------------
// Ko'nikmalar
// ---------------------------------------------------------------------------

export const skills = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML va CSS', 'React Query'],
  },
  {
    title: 'Backend va botlar',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'REST API', 'Python', 'aiogram', 'Telegram Bot API'],
  },
  {
    title: 'Server va asboblar',
    items: ['Linux', 'Cloudflare', 'Docker', 'Git', 'GitHub', 'Vite', 'Figma', 'Postman'],
  },
];

export const skillsUi = {
  intro: 'Har kuni ishlatadigan asosiy stek va yordamchi vositalar.',
  countSuffix: 'ta',
};

// ---------------------------------------------------------------------------
// Tajriba
// ---------------------------------------------------------------------------

export const experienceUi = {
  intro: `Oʻz kompaniyam, frilans, serverlar va taʼlim: ${YEARS}lik yoʻl.`,
};

// Birinchi yozuv — joriy ish
export const experience: ExperienceItem[] = [
  {
    company: 'Try Merge Development',
    role: 'Asoschi va dasturchi',
    period: 'Hozir',
    place: 'Oʻz kompaniyam',
    description: 'Kompaniya biznes uchun saytlar, POS va CRM tizimlari, Telegram botlar va mobil ilovalar yaratadi.',
    href: 'https://trymerge.uz/',
  },
  {
    company: 'Frilans',
    role: 'Full-stack dasturchi',
    period: `${careerStartYear} — hozir`,
    place: 'Masofaviy',
    description: 'Turli sohadagi mijozlar uchun React veb-ilovalar, REST API va Telegram botlar yarataman.',
  },
  {
    company: 'Serverlar va hosting',
    role: 'Tizim administratori',
    period: 'Hozir',
    place: 'Linux, Cloudflare, VPS',
    description: 'Linux serverlar, domen va SSL, Cloudflare va VPS sozlayman: loyihalar 24/7 ishlashi uchun.',
  },
  {
    company: 'TATU Urganch filiali',
    role: 'Dasturiy injiniring',
    period: 'Taʼlim',
    place: 'Bakalavriat',
    description: 'Toshkent axborot texnologiyalari universiteti Urganch filiali, “Dasturiy injiniring” yoʻnalishi.',
  },
];

// ---------------------------------------------------------------------------
// Ish jarayoni
// ---------------------------------------------------------------------------

export const processUi = {
  intro: 'Har bir loyiha toʻrt bosqichdan oʻtadi. Chiziqlar bosqichlarning taxminiy ulushi va ketma-ketligini koʻrsatadi.',
  scaleStart: 'Boshlanish',
  scaleEnd: 'Topshirish',
};

/** start/length — trekdagi foiz (0–100). Faqat vizual nisbat, muddat va'dasi emas. */
export const processSteps = [
  {
    index: '01',
    title: 'Tahlil',
    description: 'Maqsad, foydalanuvchilar va talablarni aniqlaymiz. Natijada ish hajmi va reja tayyor boʻladi.',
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
    description: 'Frontend, backend va integratsiyalar. Har bosqichda ishlaydigan versiyani koʻrsatib boraman.',
    start: 38,
    length: 50,
  },
  {
    index: '04',
    title: 'Ishga tushirish',
    description: 'Test, serverga joylash va topshirish. Keyingi qoʻllab-quvvatlash shartlari alohida kelishiladi.',
    start: 84,
    length: 16,
  },
];

// ---------------------------------------------------------------------------
// Savol-javob
// ---------------------------------------------------------------------------

export const faqUi = {
  intro: 'Koʻp soʻraladigan savollar. Javob topilmasa, Aloqa boʻlimi orqali yozing.',
  askTitle: 'Savolingiz qoldimi?',
};

export const faq = [
  {
    question: 'Qanday loyihalar bilan ishlaysiz?',
    answer:
      'Toʻrt yoʻnalishda: sayt va veb-ilovalar (admin panel va CRM ham shu yerda), REST API va backend, Telegram botlar hamda server sozlash va joylash.',
  },
  {
    question: 'Loyiha narxi qancha turadi?',
    answer:
      'Narx kelishiladi: u loyiha hajmi va talablarga bogʻliq. Avval qisqa suhbatda vazifani aniqlashtiramiz, keyin aniq shartlarni kelishamiz.',
  },
  {
    question: 'Loyiha qancha vaqt oladi?',
    answer:
      'Muddat ish hajmiga bogʻliq va tahlil bosqichidan keyin kelishiladi. Ish davomida oraliq natijalarni muntazam koʻrsatib boraman.',
  },
  {
    question: 'Ishga tushirilgandan keyin qoʻllab-quvvatlaysizmi?',
    answer:
      'Ha, xatolarni tuzatish va yangi funksiyalar qoʻshish boʻyicha yordam bera olaman. Aniq shartlar alohida kelishiladi.',
  },
  {
    question: 'Qayerdan boshlaymiz?',
    answer:
      'Aloqa boʻlimidagi formani toʻldiring yoki Telegram va email orqali gʻoyangizni qisqacha yozing. Shundan soʻng aniqlashtiruvchi savollarimni beraman va keyingi qadamlarni birga belgilaymiz.',
  },
];

// ---------------------------------------------------------------------------
// Boʻlimlar sarlavhalari
// ---------------------------------------------------------------------------

export const sections = {
  hero: { id: 'bosh', index: '(00)', label: 'Portfolio', note: `© ${currentYear}`, title: [] },
  projects: { id: 'loyihalar', index: '(01)', label: 'Loyihalar', note: 'Jonli saytlar', title: ['Tanlangan', 'loyihalar'] },
  services: {
    id: 'xizmatlar',
    index: '(02)',
    label: 'Xizmatlar',
    note: `${services.length} yoʻnalish`,
    title: ['Xizmatlar'],
  },
  about: { id: 'men-haqimda', index: '(03)', label: 'Men haqimda', note: 'Xorazm, Oʻzbekiston', title: ['Men', 'haqimda'] },
  skills: { id: 'konikmalar', index: '(04)', label: 'Koʻnikmalar', note: 'Stek va asboblar', title: ['Koʻnikmalar'] },
  experience: { id: 'tajriba', index: '(05)', label: 'Tajriba', note: YEARS, title: ['Tajriba'] },
  process: {
    id: 'jarayon',
    index: '(06)',
    label: 'Ish jarayoni',
    note: `${processSteps.length} bosqich`,
    title: ['Ish', 'jarayoni'],
  },
  now: { id: 'hozir', index: '(07)', label: 'Hozir', note: 'Shu kunlarda', title: ['Hozir'] },
  blog: { id: 'blog', index: '(08)', label: 'Blog', note: blog.note, title: blog.title },
  faq: { id: 'savol-javob', index: '(09)', label: 'Savol-javob', note: `${faq.length} ta savol`, title: ['Savol-', 'javob'] },
  contact: { id: 'aloqa', index: '(10)', label: 'Aloqa', note: 'Telegram yoki email', title: ['Loyihangiz', 'bormi?'] },
} satisfies Record<string, SectionMeta>;

// ---------------------------------------------------------------------------
// Aloqa
// ---------------------------------------------------------------------------

export const contact = {
  intro:
    'Gʻoyangizni qisqacha yozing, birga eng toʻgʻri yechimni topamiz. Narx va muddat loyiha tahlilidan keyin kelishiladi.',
  emailLabel: 'Email',
  copy: 'Emailni nusxalash',
  copied: 'Nusxalandi',
  copyError: 'Nusxalab boʻlmadi, emailni qoʻlda belgilang',
  socialsLabel: 'Yoki yozing',
  form: {
    title: 'Xabar yozing',
    note: 'Tugma Telegram yoki pochtangizni tayyor matn bilan ochadi. Xabarni oʻzingiz yuborasiz, javob ham oʻsha yerga keladi.',
    fields: {
      name: { label: 'Ismingiz', placeholder: 'Masalan, Aziz' },
      message: { label: 'Loyiha haqida', placeholder: 'Nima kerakligini qisqacha yozing' },
    },
    submit: 'Telegramda yuborish',
    submitEmail: 'Email orqali',
    errors: {
      nameRequired: 'Ismingizni kiriting.',
      messageRequired: 'Loyiha haqida qisqacha yozing.',
    },
    /** Telegram va emailga tushadigan tayyor matn */
    draft: 'Assalomu alaykum! Men {name}.\n\n{message}',
    emailSubject: 'Yangi loyiha: {name}',
    opened: 'Telegram yangi oynada ochildi. Ochilmagan boʻlsa, “Email orqali” tugmasini bosing yoki toʻgʻridan-toʻgʻri yozing:',
  },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footer = {
  lead: 'Keyingi loyihani birga quramiz.',
  socialsTitle: 'Ijtimoiy tarmoqlar',
  pagesTitle: 'Sahifalar',
  copyright: `© ${currentYear} Mohirbek Ruzmetov`,
  madeIn: 'Xorazmda yaratilgan',
  backToTop: 'Yuqoriga qaytish',
};
