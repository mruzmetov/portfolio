/**
 * Inglizcha matnlar. `content.ts` ning aynan nusxasi: tuzilishi bir xil bo'lishi shart (parity.ts buni tekshiradi).
 * Build vaqtida `--mode en` bo'lsa, komponentlar `data/content` o'rniga shu faylni oladi (vite.config.ts).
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
  lang: 'en',
  ogLocale: 'en_US',
  basename: '/en',
  projectSegment: 'project',
  other: { lang: 'uz', prefix: '', projectSegment: 'loyiha', short: 'UZ', label: 'UZ — oʻzbekcha' },
};

export const projectPath = (slug: string) => `/${locale.projectSegment}/${slug}`;

const YEARS = `${yearsOfExperience}+ years`;

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------

export const seo = {
  title: 'Mohirbek Ruzmetov — Full-stack developer',
  titleTemplate: '{title} — Mohirbek Ruzmetov',
  postTitleTemplate: '{title} — {author}',
  description:
    'Mohirbek Ruzmetov is a full-stack developer from Khorezm, Uzbekistan. I build websites, React apps, REST APIs and Telegram bots, and deploy them to production.',
  siteName: 'Mohirbek Ruzmetov',
};

// ---------------------------------------------------------------------------
// Profil
// ---------------------------------------------------------------------------

export const profile = {
  fullName: 'Mohirbek Ruzmetov',
  logo: 'MR©',
  role: 'Full-stack developer',
  roles: ['Full-stack developer', 'React and Node.js', 'Telegram bots'],
  tagline: 'From interface to API: I turn ideas into working products.',
  location: 'Khorezm, Uzbekistan',
  status: 'Open to new projects',
  statusTitle: 'Available',
  statusNote: 'For new projects',
  statusShort: 'Open to work',
};

export const contacts = { email, links: contactLinks };

// ---------------------------------------------------------------------------
// Blog (maqolalarning o'zi — src/posts/en/*.md)
// ---------------------------------------------------------------------------

export const posts = sortPosts(import.meta.glob<Post | null>('../posts/en/*.md', { eager: true, query: '?meta', import: 'default' }));

export const blog = {
  title: ['Blog'],
  note: 'Articles',
  description: 'Articles published on Mohirbek Ruzmetov’s website.',
  back: 'All articles',
  more: 'More articles',
  views: 'Views',
  reading: 'Reading time',
  minutes: '{minutes} min',
  photo: 'Photo:',
  share: {
    title: 'Share this article',
    share: 'Share',
    telegram: 'Share on Telegram',
    facebook: 'Share on Facebook',
    copy: 'Copy link',
    copied: 'Link copied',
    copyError: 'Could not copy, please take the link from the address bar',
  },
  notFound: {
    code: '404',
    title: 'Article not found',
    text: 'This article does not exist or its address has changed. Go back to the list of articles.',
    cta: 'All articles',
  },
};

// ---------------------------------------------------------------------------
// Navigatsiya va umumiy UI matnlari
// ---------------------------------------------------------------------------

export const nav = {
  items: [
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    ...(posts.length > 0 ? [{ id: 'blog', label: 'Blog', to: BLOG_PATH }] : []),
    { id: 'contact', label: 'Contact' },
  ] as NavItem[],
  cta: 'Contact me',
  ctaTarget: 'contact',
  mainLabel: 'Main navigation',
  mobileLabel: 'Mobile navigation',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  menuTitle: 'Menu',
  menuSocials: 'Social links',
  menuTheme: 'Theme',
  logoLabel: 'MR — home page',
  skipToContent: 'Skip to main content',
};

export const ui = {
  clockPlace: 'Khorezm',
  clockZone: 'UTC+5',
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  imagePlaceholder: 'Image placeholder',
  externalHint: '(opens in a new tab)',
};

// ---------------------------------------------------------------------------
// Xizmatlar
// ---------------------------------------------------------------------------

export const servicesUi = {
  intro: 'Hand over a single part, or the whole project from start to finish.',
};

export const services: Service[] = [
  {
    id: 'web',
    title: 'Websites and web apps',
    text: 'Landing pages, company websites, admin panels and full web applications that work well on phones and desktops.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'api',
    title: 'REST API and backend',
    text: 'Databases, user sign-in and integrations with third-party services.',
    tech: ['Node.js', 'Express', 'PostgreSQL'],
  },
  {
    id: 'bot',
    title: 'Telegram bots',
    text: 'Bots for taking orders, managing queues, running surveys and day-to-day operations.',
    tech: ['Python', 'aiogram', 'PostgreSQL'],
  },
  {
    id: 'server',
    title: 'Servers and deployment',
    text: 'Domain, SSL, Cloudflare and VPS setup, so that your project keeps running 24/7.',
    tech: ['Linux', 'Cloudflare', 'VPS'],
  },
];

// ---------------------------------------------------------------------------
// Loyihalar
// ---------------------------------------------------------------------------

export const projectsUi = {
  intro: 'Websites that are live right now. Each one describes the task, the solution and the result, and links to the site itself.',
  cursorLabel: 'View',
  demoTitle: 'Samples',
  demoIntro: 'Demo sites for fictional brands, made to show different styles and features. You can open every one of them.',
};

const TOP_LEFT = '0% 0%';

export const projects: Project[] = [
  {
    slug: 'zinnuraxon',
    title: 'Zinnuraxon Education',
    type: 'Online learning platform',
    year: '2026',
    role: 'Full-stack developer',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'i18next', 'Telegram bot'],
    summary: 'A learning platform in Uzbek with video lessons, presentations, tests and virtual labs.',
    problem:
      'Watching a lesson is not enough: learners also need to review it, check themselves and try it in practice. The platform has to suit three groups: people learning a new profession, university applicants and teachers preparing for certification.',
    solution:
      'Every topic has four steps: video, presentation, test and simulation. Each step earns XP, and test answers are graded on the server. Sign-in is passwordless: a Telegram bot sends a one-time code. The calendar reminds learners about lessons and deadlines through Telegram. Students, teachers and administrators each have their own dashboard.',
    result:
      'The platform is available at zinnuraxon.uz and is currently running in test mode. The interface comes in Uzbek and Russian, with light and dark themes. Certificates with a QR code are the next step.',
    cover: shot('zinnuraxon', 'muqova', 'Zinnuraxon Education: platform home page', 268, 900, TOP_LEFT),
    gallery: [
      shot('zinnuraxon', 'galereya-1', 'Zinnuraxon Education: the four steps of a lab and XP points', 270, 900, '50% 60%'),
      shot('zinnuraxon', 'galereya-2', 'Zinnuraxon Education: passwordless sign-in with Telegram', 262, 1000, TOP_LEFT),
      shot('zinnuraxon', 'galereya-3', 'Zinnuraxon Education: mobile view', 275, 1000),
    ],
    links: { live: 'https://zinnuraxon.uz/' },
  },
  {
    slug: 'trymerge',
    title: 'Try Merge Development',
    type: 'Company website',
    year: '2026',
    role: 'Founder and developer',
    tech: ['HTML and CSS', 'JavaScript', 'Cloudflare Workers', 'Telegram bot'],
    summary: 'The official website of my company, which builds websites, POS, CRM and Telegram bots for businesses.',
    problem:
      'A business owner should understand within minutes, without technical jargon, what the company does, who it works with and how to get in touch. No enquiry should get lost either.',
    solution:
      'I arranged the page around the questions clients ask: who we work with, what we offer, completed projects, how we work and an FAQ. The enquiry form sends each request to a Cloudflare Worker, which stores it and sends a notification through a Telegram bot. The site uses no framework, just plain HTML, CSS and JavaScript.',
    result: 'The site is live at trymerge.uz. Services, projects and the enquiry form all sit on one page.',
    cover: shot('trymerge', 'muqova', 'Try Merge Development: website hero section', 262, 900, TOP_LEFT),
    gallery: [
      shot('trymerge', 'galereya-1', 'Try Merge Development: services section', 265, 900, '50% 50%'),
      shot('trymerge', 'galereya-2', 'Try Merge Development: completed projects section', 260, 900, TOP_LEFT),
      shot('trymerge', 'galereya-3', 'Try Merge Development: mobile view', 270, 1000),
    ],
    links: { live: 'https://trymerge.uz/' },
  },
  {
    slug: 'apex-study',
    title: 'APEX Study',
    type: 'Learning centre website',
    year: '2026',
    role: 'Full-stack developer',
    tech: ['React', 'React Router', 'CSS', 'Cloudflare Workers'],
    summary: 'A website for a learning centre in the Bogʻot district: courses, benefits, about the centre and contacts.',
    problem:
      'Students and parents need to find out quickly which courses are available, who they are for and how to contact the centre.',
    solution:
      'The home page presents the courses as cards: English, mathematics and university entrance preparation. The mission and values of the centre have their own page. Call and Telegram buttons let visitors get in touch straight away. The navy and gold palette matches the logo of the centre.',
    result: 'The site is live at apexstudy.uz and adapts to phone and desktop screens.',
    cover: shot('apex-study', 'muqova', 'APEX Study: learning centre website hero section', 42, 900, TOP_LEFT),
    gallery: [
      shot('apex-study', 'galereya-1', 'APEX Study: courses section', 44, 900, '50% 40%'),
      shot('apex-study', 'galereya-2', 'APEX Study: about section', 40, 900, '50% 60%'),
      shot('apex-study', 'galereya-3', 'APEX Study: mobile view', 46, 1000),
    ],
    links: { live: 'https://apexstudy.uz/' },
  },
  {
    slug: 'terra-bloom',
    title: 'Terra & Bloom',
    type: 'Online store · Demo',
    year: '2026',
    role: 'Full-stack developer',
    demo: true,
    tech: ['HTML and CSS', 'JavaScript', 'localStorage', 'Responsive design'],
    summary: 'A demo online store for a handmade candle brand: catalogue, filters and a working cart.',
    problem:
      'Demo brief: a small brand needs to show its products online. Shoppers should find the right product quickly, add it to the cart and always see the total.',
    solution:
      'I wrote the storefront in plain JavaScript: products are filtered by category, and the cart opens in a side panel and is saved in the browser (localStorage). When a quantity changes, the total and the amount left until free delivery update straight away.',
    result:
      'The flow from choosing a product to the cart works. The brand and products are fictional and payment is switched off. The server side (an API built with Fastify and Prisma, plus an admin panel) is written separately and is not connected to this live sample.',
    cover: shot('terra-bloom', 'muqova', 'Terra & Bloom: store home page', 28, 900, TOP_LEFT),
    gallery: [
      shot('terra-bloom', 'galereya-1', 'Terra & Bloom: product catalogue and filters', 30, 800, TOP_LEFT),
      shot('terra-bloom', 'galereya-2', 'Terra & Bloom: open cart with the order total', 24, 1000, TOP_LEFT),
      shot('terra-bloom', 'galereya-3', 'Terra & Bloom: mobile view', 28, 1000),
    ],
    links: { live: '/demo/terra-bloom/index.html' },
  },
  {
    slug: 'atelier-nord',
    title: 'Atelier Nord',
    type: 'Business website · Demo',
    year: '2026',
    role: 'Frontend developer',
    demo: true,
    tech: ['HTML and CSS', 'JavaScript', 'Responsive design'],
    summary: 'A demo business website for an interior design studio: services, work, about and contacts.',
    problem:
      'Demo brief: a service studio needs a website that introduces it. Clients should see at a glance what the studio does and quickly find how to get in touch.',
    solution:
      'I built a site with services, selected work, about and contact sections. The main button invites visitors to book a consultation. It is comfortable to use on a phone too: the menu and sections adapt to small screens.',
    result:
      'A clearly structured demo site on a single HTML page. The studio and its work are fictional, and the contact form does not send messages anywhere.',
    cover: shot('atelier-nord', 'muqova', 'Atelier Nord: website hero section', 170, 900, TOP_LEFT),
    gallery: [
      shot('atelier-nord', 'galereya-1', 'Atelier Nord: selected work section', 175, 800, TOP_LEFT),
      shot('atelier-nord', 'galereya-2', 'Atelier Nord: services section', 165, 1000, TOP_LEFT),
      shot('atelier-nord', 'galereya-3', 'Atelier Nord: mobile view', 180, 1000),
    ],
    links: { live: '/demo/atelier-nord/index.html' },
  },
  {
    slug: 'focusflow',
    title: 'FocusFlow',
    type: 'Landing page · Demo',
    year: '2026',
    role: 'Frontend developer',
    demo: true,
    tech: ['HTML and CSS', 'JavaScript', 'Responsive design'],
    summary: 'A demo landing page for a habit-tracking app: features, pricing and an FAQ.',
    problem:
      'Demo brief: a one-page site that introduces a mobile app. Visitors should quickly understand what the app offers and move on to downloading it or choosing a plan.',
    solution:
      'I made a hero section with a clear headline and a view of the app, followed by features, “How it works”, pricing and FAQ sections. The main buttons are repeated in several places on the page.',
    result: 'A demo landing page that reads well on both phones and desktops. The app, prices and figures are fictional.',
    cover: shot('focusflow', 'muqova', 'FocusFlow: landing page hero section', 255, 900, TOP_LEFT),
    gallery: [
      shot('focusflow', 'galereya-1', 'FocusFlow: features section', 250, 800, TOP_LEFT),
      shot('focusflow', 'galereya-2', 'FocusFlow: pricing section', 260, 1000, TOP_LEFT),
      shot('focusflow', 'galereya-3', 'FocusFlow: mobile view', 265, 1000),
    ],
    links: { live: '/demo/focusflow/index.html' },
  },
];

// ---------------------------------------------------------------------------
// Bosh ekran
// ---------------------------------------------------------------------------

export const hero = {
  rolesSrLabel: 'Focus areas:',
  primaryCta: { label: 'View projects', target: 'projects' },
  secondaryCta: { label: 'Get in touch', target: 'contact' },
  facts: [`${YEARS} of experience`, 'Khorezm', 'Working remotely'],
  factsLabel: 'At a glance',
  // Fiverr haqida izoh — content.ts da
  socialIds: ['telegram', 'github', 'linkedin', 'email'] as readonly string[],
  portrait: { ...avatarImage, alt: 'Portrait of Mohirbek Ruzmetov' } satisfies ImageAsset as ImageAsset,
  featuredSlug: 'trymerge',
  featuredLabel: 'Featured project',
};

export const marquee = {
  label: 'Technologies',
  items: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js', 'PostgreSQL', 'Python', 'aiogram', 'Docker', 'Git'],
  pause: 'Pause animation',
  play: 'Resume animation',
};

// ---------------------------------------------------------------------------
// Loyiha sahifasi va "topilmadi" holatlari
// ---------------------------------------------------------------------------

export const projectPage = {
  back: 'All projects',
  label: 'Project',
  demoLabel: 'Sample',
  meta: { role: 'Role', year: 'Year', tech: 'Technologies' },
  sections: { problem: 'Task', solution: 'Solution', result: 'Result' },
  galleryTitle: 'Gallery',
  linksTitle: 'Links',
  live: 'Live site',
  github: 'GitHub',
  next: 'Next project',
  counterSeparator: '/',
  lightbox: {
    label: 'Gallery image',
    open: 'Enlarge image',
    close: 'Close',
    prev: 'Previous image',
    next: 'Next image',
  },
  notFound: {
    code: '404',
    title: 'Project not found',
    text: 'This project does not exist or its address has changed. Go back to the list of projects.',
    cta: 'All projects',
  },
};

export const notFoundPage = {
  code: '404',
  title: 'Page not found',
  text: 'There is no page at this address. Go back to the home page and choose a section.',
  cta: 'Home page',
};

// ---------------------------------------------------------------------------
// Men haqimda va "Hozir"
// ---------------------------------------------------------------------------

export const about = {
  portrait: { ...portraitImage, alt: 'Portrait of Mohirbek Ruzmetov' } satisfies ImageAsset as ImageAsset,
  portraitCaption: 'Portrait · 4:5',
  bio: `I am a full-stack developer based in Khorezm, Uzbekistan. For ${YEARS} I have been building websites, web apps, REST APIs and Telegram bots for clients. I also work as a system administrator, so I take a project all the way from code to a server that runs 24/7. My main tools are React, TypeScript, Node.js and PostgreSQL. To me, a good product is one that solves the user’s problem simply, not one that only looks good.`,
  statsLabel: 'In numbers',
  stats: [
    { value: yearsOfExperience, suffix: '+', label: 'years of experience' },
    { value: services.length, suffix: '', label: 'service areas' },
    { value: 15, suffix: '+', label: 'technologies' },
  ],
};

export const now: NowItem[] = [
  {
    id: 'building',
    label: 'Building',
    title: 'Try Merge Development',
    text: 'Growing the company I founded.',
  },
  {
    id: 'freelance',
    label: 'Taking on',
    title: 'New projects',
    text: 'Websites, web apps, REST APIs and Telegram bots.',
  },
  {
    id: 'servers',
    label: 'Running',
    title: 'Servers and hosting',
    text: 'Keeping projects online 24/7 on Linux, Cloudflare and VPS.',
  },
];

// ---------------------------------------------------------------------------
// Ko'nikmalar
// ---------------------------------------------------------------------------

export const skills = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML and CSS', 'React Query'],
  },
  {
    title: 'Backend and bots',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'REST API', 'Python', 'aiogram', 'Telegram Bot API'],
  },
  {
    title: 'Servers and tools',
    items: ['Linux', 'Cloudflare', 'Docker', 'Git', 'GitHub', 'Vite', 'Figma', 'Postman'],
  },
];

export const skillsUi = {
  intro: 'The core stack and supporting tools I use every day.',
  countSuffix: 'items',
};

// ---------------------------------------------------------------------------
// Tajriba
// ---------------------------------------------------------------------------

export const experienceUi = {
  intro: `My own company, freelance work, servers and studies: ${YEARS} so far.`,
};

export const experience: ExperienceItem[] = [
  {
    company: 'Try Merge Development',
    role: 'Founder and developer',
    period: 'Now',
    place: 'My own company',
    description: 'The company builds websites, POS and CRM systems, Telegram bots and mobile apps for businesses.',
    href: 'https://trymerge.uz/',
  },
  {
    company: 'Freelance',
    role: 'Full-stack developer',
    period: `${careerStartYear} — now`,
    place: 'Remote',
    description: 'I build React web apps, REST APIs and Telegram bots for clients in different industries.',
  },
  {
    company: 'Servers and hosting',
    role: 'System administrator',
    period: 'Now',
    place: 'Linux, Cloudflare, VPS',
    description: 'I set up Linux servers, domains and SSL, Cloudflare and VPS so that projects run 24/7.',
  },
  {
    company: 'TUIT Urgench Branch',
    role: 'Software Engineering',
    period: 'Education',
    place: 'Bachelor’s programme',
    description: 'Tashkent University of Information Technologies, Urgench Branch, Software Engineering programme.',
  },
];

// ---------------------------------------------------------------------------
// Ish jarayoni
// ---------------------------------------------------------------------------

export const processUi = {
  intro: 'Every project goes through four stages. The bars show the approximate share and order of each stage.',
  scaleStart: 'Start',
  scaleEnd: 'Handover',
};

export const processSteps = [
  {
    index: '01',
    title: 'Discovery',
    description: 'We define the goal, the users and the requirements. You get a scope of work and a plan.',
    start: 0,
    length: 22,
  },
  {
    index: '02',
    title: 'Design',
    description: 'Page structure and interface mock-ups. We agree on the key screens in advance.',
    start: 16,
    length: 30,
  },
  {
    index: '03',
    title: 'Development',
    description: 'Frontend, backend and integrations. I show you a working version at every stage.',
    start: 38,
    length: 50,
  },
  {
    index: '04',
    title: 'Launch',
    description: 'Testing, deployment and handover. Further support is agreed separately.',
    start: 84,
    length: 16,
  },
];

// ---------------------------------------------------------------------------
// Savol-javob
// ---------------------------------------------------------------------------

export const faqUi = {
  intro: 'Common questions. If yours is not here, write to me through the Contact section.',
  askTitle: 'Still have a question?',
};

export const faq = [
  {
    question: 'What kind of projects do you take on?',
    answer:
      'Four areas: websites and web apps (including admin panels and CRM), REST API and backend, Telegram bots, and server setup and deployment.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'The price is agreed individually: it depends on the scope and requirements. We first clarify the task in a short conversation and then agree on the exact terms.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'The timeline depends on the scope and is agreed after the discovery stage. I regularly show interim results along the way.',
  },
  {
    question: 'Do you provide support after launch?',
    answer: 'Yes, I can help with fixing bugs and adding new features. The exact terms are agreed separately.',
  },
  {
    question: 'How do we start?',
    answer:
      'Fill in the form in the Contact section, or describe your idea briefly on Telegram or by email. I will then ask a few clarifying questions and we will plan the next steps together.',
  },
];

// ---------------------------------------------------------------------------
// Bo'limlar sarlavhalari
// ---------------------------------------------------------------------------

export const sections = {
  hero: { id: 'home', index: '(00)', label: 'Portfolio', note: `© ${currentYear}`, title: [] },
  projects: { id: 'projects', index: '(01)', label: 'Projects', note: 'Live websites', title: ['Selected', 'projects'] },
  services: { id: 'services', index: '(02)', label: 'Services', note: `${services.length} areas`, title: ['Services'] },
  about: { id: 'about', index: '(03)', label: 'About', note: 'Khorezm, Uzbekistan', title: ['About', 'me'] },
  skills: { id: 'skills', index: '(04)', label: 'Skills', note: 'Stack and tools', title: ['Skills'] },
  experience: { id: 'experience', index: '(05)', label: 'Experience', note: YEARS, title: ['Experience'] },
  process: { id: 'process', index: '(06)', label: 'Process', note: `${processSteps.length} stages`, title: ['How', 'I work'] },
  now: { id: 'now', index: '(07)', label: 'Now', note: 'These days', title: ['Now'] },
  blog: { id: 'blog', index: '(08)', label: 'Blog', note: blog.note, title: blog.title },
  faq: { id: 'faq', index: '(09)', label: 'FAQ', note: `${faq.length} questions`, title: ['Questions', 'and answers'] },
  contact: { id: 'contact', index: '(10)', label: 'Contact', note: 'Telegram or email', title: ['Have a', 'project?'] },
} satisfies Record<string, SectionMeta>;

// ---------------------------------------------------------------------------
// Aloqa
// ---------------------------------------------------------------------------

export const contact = {
  intro: 'Tell me briefly about your idea and we will find the right solution together. Price and timeline are agreed after discovery.',
  emailLabel: 'Email',
  copy: 'Copy email',
  copied: 'Copied',
  copyError: 'Could not copy, please select the email manually',
  socialsLabel: 'Or write to me here',
  form: {
    title: 'Send a message',
    note: 'The button opens Telegram or your email app with the text ready. You send the message yourself, and my reply arrives in the same place.',
    fields: {
      name: { label: 'Your name', placeholder: 'For example, Alex' },
      message: { label: 'About the project', placeholder: 'Briefly describe what you need' },
    },
    submit: 'Send on Telegram',
    submitEmail: 'Send by email',
    errors: {
      nameRequired: 'Please enter your name.',
      messageRequired: 'Please write a few words about the project.',
    },
    draft: 'Hello! My name is {name}.\n\n{message}',
    emailSubject: 'New project: {name}',
    opened: 'Telegram has opened in a new tab. If it did not, use the “Send by email” button or write to me directly:',
  },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footer = {
  lead: 'Let’s build your next project together.',
  socialsTitle: 'Social links',
  pagesTitle: 'Sections',
  copyright: `© ${currentYear} Mohirbek Ruzmetov`,
  madeIn: 'Made in Khorezm',
  backToTop: 'Back to top',
};
