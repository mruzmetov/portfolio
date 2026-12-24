/**
 * Saytni yig'adi: `npm run build` (oldin `tsc -b` turlarni tekshiradi).
 *
 * 1. Har bir til uchun ikkita build: brauzer uchun va HTML tayyorlash uchun (src/entry-server.tsx).
 * 2. Har bir sahifa alohida tayyor HTML fayl bo'ladi: dist/index.html, dist/loyiha/<slug>/index.html,
 *    dist/blog/<slug>/index.html, dist/en/...
 * 3. Maqola rasmlarining kichik nusxalari va ulashish rasmlari yasaladi (scripts/photos.ts).
 * 4. 404.html, sitemap.xml va robots.txt yoziladi.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { writePhotos, writeShareImage } from './photos.ts';

process.env.NODE_ENV = 'production';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
// node_modules ichida: yig'ilgan server kodi react va boshqa paketlarni shu yerdan topadi
const temp = join(root, 'node_modules', '.cache', 'portfolio');
const LANGS = ['uz', 'en'];

rmSync(temp, { recursive: true, force: true });
rmSync(dist, { recursive: true, force: true });

await Promise.all(
  LANGS.flatMap((lang) => {
    const shared = { root, mode: lang === 'uz' ? 'production' : lang, logLevel: 'warn' };
    return [
      build({ ...shared, build: { outDir: join(temp, `client-${lang}`), copyPublicDir: false } }),
      build({
        ...shared,
        build: { outDir: join(temp, `server-${lang}`), copyPublicDir: false, ssr: 'src/entry-server.tsx' },
      }),
    ];
  }),
);

cpSync(join(root, 'public'), dist, { recursive: true });
await writePhotos(dist);

const year = new Date().getUTCFullYear();
const sitemap = [];
let count = 0;

for (const lang of LANGS) {
  const client = join(temp, `client-${lang}`);
  // Fayl nomlarida kontent xeshi bor: ikki tilga umumiy bo'laklar ustma-ust tushadi, farqlilari yonma-yon turadi
  cpSync(join(client, 'assets'), join(dist, 'assets'), { recursive: true });

  const preloadFont = (family) => {
    const font = readdirSync(join(client, 'assets')).find((name) => name.startsWith(`${family}-latin-wght-normal-`));
    return `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`;
  };
  // Izohlar shablondan olib tashlanadi. React yozgan HTML ichidagi <!-- --> belgilariga tegilmaydi (ular kerak)
  const template = readFileSync(join(client, 'index.html'), 'utf8')
    .replace('<!--seo-->', '%HEAD%')
    .replace(/\s*<!--[\s\S]*?-->/g, '');

  const app = await import(pathToFileURL(join(temp, `server-${lang}`, 'entry-server.js')).href);

  for (const page of app.pages) {
    // 404 sahifasi bitta: Vercel har qanday topilmagan manzilda dist/404.html ni beradi
    if (page.kind === 'not-found' && lang !== 'uz') continue;

    // Maqola matni alohida shriftda (index.css, .article)
    const fonts = page.kind === 'post' ? ['geist', 'source-serif-4'] : ['geist'];
    const slug = page.kind === 'post' ? ` data-slug="${page.slug}"` : '';
    const content = await app.render(page);
    const html = template
      .replace('%HEAD%', () => [app.headTags(page), ...fonts.map(preloadFont)].join('\n    '))
      .replace(
        '<div id="root"></div>',
        () => `<div id="root" data-page="${page.kind}"${slug} data-year="${year}">${content}</div>`,
      );

    const path = app.pagePath(page);
    const file =
      page.kind === 'not-found' ? '404.html' : join(app.locale.basename.slice(1), path.slice(1), 'index.html');
    mkdirSync(dirname(join(dist, file)), { recursive: true });
    writeFileSync(join(dist, file), html);
    count += 1;

    if (page.kind !== 'not-found') {
      sitemap.push({ url: app.pageUrl(path), date: app.pageDate(page), alternates: app.alternates(page) });
    }
  }

  // Ulashish rasmi maqola rasmidan yasaladi. public/og/<slug>.jpg qo'lda tayyorlangan bo'lsa, o'sha qoladi
  for (const { slug, cover } of app.posts) {
    const image = join(dist, 'og', `${slug}.jpg`);
    if (cover && !existsSync(image)) await writeShareImage(cover.src, image, cover.position);
  }
}

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap
  .map(
    ({ url, date, alternates }) => `  <url>
    <loc>${url}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ''}${alternates
      .map((alternate) => `\n    <xhtml:link rel="alternate" hreflang="${alternate.lang}" href="${alternate.url}"/>`)
      .join('')}
  </url>`,
  )
  .join('\n')}
</urlset>
`,
);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', sitemap[0].url)}\n`);

console.log(`dist/ tayyor: ${count} ta HTML sahifa, sitemap.xml da ${sitemap.length} ta manzil.`);
