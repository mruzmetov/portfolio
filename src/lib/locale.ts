import { locale, SITE_URL } from '../data/content';

const prefix = locale.basename === '/' ? '' : locale.basename;

/** Shu tildagi sahifaning to'liq manzili: '/' -> https://ruzmetov.uz/ yoki https://ruzmetov.uz/en */
export function pageUrl(path: string): string {
  return SITE_URL + (path === '/' ? prefix || '/' : prefix + path);
}

/** Shu sahifaning boshqa tildagi yo'li: '/loyiha/x' -> '/en/project/x' (basename'siz yo'l beriladi) */
export function otherLanguagePath(path: string): string {
  const { prefix: otherPrefix, projectSegment } = locale.other;
  const slug = path.match(new RegExp(`^/${locale.projectSegment}/([^/]+)`))?.[1];
  return slug ? `${otherPrefix}/${projectSegment}/${slug}` : otherPrefix || '/';
}
