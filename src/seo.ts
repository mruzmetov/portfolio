/**
 * Har bir sahifa uchun <head> teglari. Build vaqtida (scripts/build.mjs) tayyor HTML'ga,
 * dev rejimida (vite.config.ts) index.html dagi `<!--seo-->` o'rniga qo'yiladi.
 */
import { contacts, locale, notFoundPage, portraitImage, profile, projectPath, projects, seo, services, SITE_URL } from './data/content';
import { otherLanguagePath, pageUrl } from './lib/locale';
import { fillTemplate } from './lib/utils';

export type Page = { kind: 'home' } | { kind: 'project'; slug: string } | { kind: 'not-found' };

export const pages: Page[] = [{ kind: 'home' }, ...projects.map(({ slug }): Page => ({ kind: 'project', slug })), { kind: 'not-found' }];

/** Sahifaning shu tildagi yo'li (basename'siz) */
export function pagePath(page: Page): string {
  if (page.kind === 'project') return projectPath(page.slug);
  return page.kind === 'home' ? '/' : '/404';
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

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

export function headTags(page: Page): string {
  const project = page.kind === 'project' ? projects.find(({ slug }) => slug === page.slug) : undefined;
  const pageTitle = project?.title ?? (page.kind === 'not-found' ? notFoundPage.title : undefined);
  const title = pageTitle ? fillTemplate(seo.titleTemplate, { title: pageTitle }) : seo.title;
  const description = project?.summary ?? (page.kind === 'not-found' ? notFoundPage.text : seo.description);

  const meta = (name: string, content: string) => `<meta name="${name}" content="${escapeHtml(content)}" />`;
  const og = (property: string, content: string) => `<meta property="og:${property}" content="${escapeHtml(content)}" />`;
  const tags = [`<title>${escapeHtml(title)}</title>`, meta('description', description), meta('author', profile.fullName)];

  if (page.kind === 'not-found') return [...tags, meta('robots', 'noindex')].join('\n    ');

  const path = pagePath(page);
  const url = pageUrl(path);
  const otherUrl = SITE_URL + otherLanguagePath(path);
  const image = `${SITE_URL}/og/${project?.slug ?? 'home'}.jpg`;
  const graph = project
    ? {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.summary,
        url,
        image,
        inLanguage: locale.lang,
        author: person(),
        ...(project.links.live ? { sameAs: new URL(project.links.live, SITE_URL).href } : {}),
      }
    : person();

  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="${locale.lang}" href="${url}" />`,
    `<link rel="alternate" hreflang="${locale.other.lang}" href="${otherUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${locale.lang === 'uz' ? url : otherUrl}" />`,
    og('type', project ? 'article' : 'website'),
    og('site_name', seo.siteName),
    og('title', title),
    og('description', description),
    og('locale', locale.ogLocale),
    og('url', url),
    og('image', image),
    og('image:width', '1200'),
    og('image:height', '630'),
    meta('twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
