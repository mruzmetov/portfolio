/**
 * Har bir sahifa uchun <head> teglari. Build vaqtida (scripts/build.mjs) tayyor HTML'ga,
 * dev rejimida (vite.config.ts) index.html dagi `<!--seo-->` o'rniga qo'yiladi.
 */
import {
  blog,
  BLOG_PATH,
  contacts,
  locale,
  notFoundPage,
  portraitImage,
  postPath,
  posts,
  profile,
  projectPath,
  projects,
  seo,
  services,
  SITE_URL,
} from './data/content';
import { otherLanguagePath, pageUrl } from './lib/locale';
import { fillTemplate, joinTitle } from './lib/utils';

type ContentPage = { kind: 'home' } | { kind: 'project'; slug: string } | { kind: 'blog' } | { kind: 'post'; slug: string };
export type Page = ContentPage | { kind: 'not-found' };

export const pages: Page[] = [
  { kind: 'home' },
  ...projects.map(({ slug }): Page => ({ kind: 'project', slug })),
  // Shu tilda maqola bo'lmasa, blog sahifasi ham yaratilmaydi
  ...(posts.length > 0 ? [{ kind: 'blog' } as const] : []),
  ...posts.map(({ slug }): Page => ({ kind: 'post', slug })),
  { kind: 'not-found' },
];

/** Sahifaning shu tildagi yo'li (basename'siz) */
export function pagePath(page: Page): string {
  switch (page.kind) {
    case 'home':
      return '/';
    case 'project':
      return projectPath(page.slug);
    case 'blog':
      return BLOG_PATH;
    case 'post':
      return postPath(page.slug);
    case 'not-found':
      return '/404';
  }
}

/** Sahifa qachon yangilangani (sitemap uchun). Faqat aniq ma'lum bo'lsa, ya'ni blogda: qolgan sahifalarda sana yozilmaydi. */
export function pageDate(page: Page): string | undefined {
  if (page.kind === 'blog') return posts[0]?.date;
  return page.kind === 'post' ? posts.find(({ slug }) => slug === page.slug)?.date : undefined;
}

/** Sahifaning ikkala tildagi manzili (hreflang va sitemap uchun). Maqolalar tarjima qilinmaydi: blogda bo'sh. */
export function alternates(page: Page): { lang: string; url: string }[] {
  if (page.kind === 'blog' || page.kind === 'post') return [];
  const path = pagePath(page);
  return [
    { lang: locale.lang, url: pageUrl(path) },
    { lang: locale.other.lang, url: SITE_URL + otherLanguagePath(path) },
  ];
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const withSiteName = (title: string) => fillTemplate(seo.titleTemplate, { title });

const ogImage = (name: string) => `${SITE_URL}/og/${name}.jpg`;

const person = () => ({
  '@type': 'Person',
  '@id': `${SITE_URL}/#mohirbek`,
  name: profile.fullName,
  url: `${SITE_URL}/`,
  image: SITE_URL + portraitImage.src,
  jobTitle: profile.role,
  address: { '@type': 'PostalAddress', addressRegion: 'Xorazm', addressCountry: 'UZ' },
  knowsAbout: services.map((service) => service.title),
  worksFor: { '@type': 'Organization', name: 'Try Merge Development', url: 'https://trymerge.uz/' },
  sameAs: contacts.links.filter(({ id }) => id !== 'email' && id !== 'facebook').map(({ href }) => href),
});

type PageMeta = {
  title: string;
  description: string;
  author: string;
  type: 'website' | 'article';
  image: string;
  /** Maqola sanasi */
  published?: string;
  /** schema.org ma'lumoti */
  graph: object;
};

/** Sahifa turiga qarab o'zgaradigan ma'lumotlar */
function describe(page: ContentPage): PageMeta {
  const url = pageUrl(pagePath(page));
  const author = profile.fullName;

  switch (page.kind) {
    case 'home':
      return { title: seo.title, description: seo.description, author, type: 'website', image: ogImage('home'), graph: person() };

    case 'project': {
      const project = projects.find(({ slug }) => slug === page.slug)!;
      const image = ogImage(project.slug);
      return {
        title: withSiteName(project.title),
        description: project.summary,
        author,
        type: 'article',
        image,
        graph: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          url,
          image,
          inLanguage: locale.lang,
          author: person(),
          ...(project.links.live ? { sameAs: new URL(project.links.live, SITE_URL).href } : {}),
        },
      };
    }

    case 'blog': {
      const title = withSiteName(joinTitle(blog.title));
      return {
        title,
        description: blog.description,
        author,
        type: 'website',
        image: ogImage('blog'),
        graph: { '@type': 'Blog', name: title, description: blog.description, url, inLanguage: locale.lang, publisher: person() },
      };
    }

    case 'post': {
      const post = posts.find(({ slug }) => slug === page.slug)!;
      const image = ogImage(post.cover ? post.slug : 'blog');
      return {
        title: fillTemplate(seo.postTitleTemplate, { title: post.title, author: post.author }),
        description: post.description,
        author: post.author,
        type: 'article',
        image,
        published: post.date,
        graph: {
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          url,
          image,
          inLanguage: locale.lang,
          datePublished: post.date,
          articleSection: post.category,
          author: post.author === profile.fullName ? person() : { '@type': 'Person', name: post.author, jobTitle: post.authorRole },
          publisher: person(),
        },
      };
    }
  }
}

export function headTags(page: Page): string {
  const meta = (name: string, content: string) => `<meta name="${name}" content="${escapeHtml(content)}" />`;
  const og = (property: string, content: string) => `<meta property="og:${property}" content="${escapeHtml(content)}" />`;
  const basicTags = (title: string, description: string, author: string) => [
    `<title>${escapeHtml(title)}</title>`,
    meta('description', description),
    meta('author', author),
  ];

  if (page.kind === 'not-found') {
    const tags = basicTags(withSiteName(notFoundPage.title), notFoundPage.text, profile.fullName);
    return [...tags, meta('robots', 'noindex')].join('\n    ');
  }

  const { title, description, author, type, image, published, graph } = describe(page);
  const url = pageUrl(pagePath(page));
  const languages = alternates(page);
  const uzbek = languages.find(({ lang }) => lang === 'uz');

  return [
    ...basicTags(title, description, author),
    `<link rel="canonical" href="${url}" />`,
    ...languages.map(({ lang, url: href }) => `<link rel="alternate" hreflang="${lang}" href="${href}" />`),
    ...(uzbek ? [`<link rel="alternate" hreflang="x-default" href="${uzbek.url}" />`] : []),
    og('type', type),
    og('site_name', seo.siteName),
    og('title', title),
    og('description', description),
    og('locale', locale.ogLocale),
    og('url', url),
    og('image', image),
    og('image:width', '1200'),
    og('image:height', '630'),
    ...(published ? [`<meta property="article:published_time" content="${published}" />`] : []),
    meta('twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
