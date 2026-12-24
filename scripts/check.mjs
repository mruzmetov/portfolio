/**
 * Yig'ilgan saytni tekshiradi: `npm run build && npm run check`.
 * Brauzersiz: HTML teglari, ichki havolalar, rasmlar, sitemap va tillar mosligi. Xato bo'lsa, kod 1 bilan tugaydi.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/ topilmadi. Avval `npm run build` ni ishga tushiring.');
  process.exit(1);
}

const errors = [];
const htmlFiles = readdirSync(dist, { recursive: true })
  .map(String)
  .filter((name) => name.endsWith('.html'))
  .map((name) => name.replaceAll('\\', '/'));

const read = (name) => readFileSync(join(dist, name), 'utf8');
const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"');

/** Sayt ichidagi yo'l -> dist dagi fayl (papka bo'lsa index.html) */
function resolveFile(path, from) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  const target = clean.startsWith('/') ? join(dist, clean) : join(dist, dirname(from), clean);
  if (existsSync(target) && statSync(target).isFile()) return target;
  const index = join(target, 'index.html');
  return existsSync(index) ? index : null;
}

const canonicals = new Map();
const siteUrl = matches(read('index.html'), /<link rel="canonical" href="(https:\/\/[^/"]+)/g)[0];

for (const file of htmlFiles) {
  const html = read(file);
  const fail = (message) => errors.push(`${file}: ${message}`);
  // Demo saytlar va blog tahrirlagichi: alohida sahifalar, ularda faqat havola va fayllar tekshiriladi
  const isSeparate = /^(demo|admin)\//.test(file);
  const markup = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');

  // Ichki havolalar va fayllar
  const links = [
    ...matches(markup, /\s(?:href|src|poster)="([^"]*)"/g),
    ...matches(html, /<script[^>]*\ssrc="([^"]+)"/g),
    ...matches(markup, /\ssrcset="([^"]+)"/gi).flatMap((set) => set.split(',').map((part) => part.trim().split(/\s+/)[0])),
  ].map(decode);
  for (const link of links) {
    const local = link.startsWith(`${siteUrl}/`) || link === siteUrl ? link.slice(siteUrl.length) || '/' : link;
    if (/^(https?:|mailto:|tel:|data:)/.test(local)) continue;
    const [path, hash] = local.split('#');
    const target = path ? resolveFile(path, file) : join(dist, file);
    if (!target) fail(`fayl topilmadi: ${link}`);
    else if (hash && !readFileSync(target, 'utf8').includes(`id="${hash}"`)) fail(`#${hash} bo'limi yo'q: ${link}`);
  }

  if (isSeparate) continue;

  // Asosiy teglar
  const title = matches(html, /<title>([^<]+)<\/title>/g);
  if (title.length !== 1) fail(`<title> soni: ${title.length}`);
  if (matches(html, /<meta name="description" content="([^"]+)"/g).length !== 1) fail('description yo‘q yoki ortiqcha');
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail('h1 bitta bo‘lishi kerak');
  if (!/<html lang="(uz|en)" data-theme="light">/.test(html)) fail('<html> tili yoki yorug‘ mavzu noto‘g‘ri');
  // Kod bo'laklari hisobga olinmaydi: dasturlash haqidagi maqolada "undefined" ham, oddiy apostrof ham bo'lishi mumkin
  const prose = markup.replace(/<(pre|code)[\s>][\s\S]*?<\/\1>/g, ' ');
  if (/TODO|undefined|\[object Object\]|%[A-Z_]{3,}%/.test(prose)) fail('sahifada qoralama matn qolgan');
  const ids = matches(markup, /\sid="([^"]+)"/g);
  const repeated = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (repeated.length) fail(`takror id: ${[...new Set(repeated)].join(', ')}`);

  if (file === '404.html') {
    if (!html.includes('<meta name="robots" content="noindex"')) fail('noindex yo‘q');
    continue;
  }

  const canonical = matches(html, /<link rel="canonical" href="([^"]+)"/g)[0];
  if (!canonical) fail('canonical yo‘q');
  else canonicals.set(canonical, file);
  const image = matches(html, /<meta property="og:image" content="([^"]+)"/g)[0];
  if (!image || !resolveFile(new URL(image).pathname, file)) fail('og:image fayli yo‘q');
  for (const json of matches(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);

  // O'zbekcha matnda oʻ/gʻ va tutuq belgisi bir xil yozilsin (ʻ va ʼ)
  if (html.includes('<html lang="uz"')) {
    const text = decode(prose.replace(/<[^>]+>/g, ' ')).replace(/&#(x27|39);/g, "'");
    const wrong = text.match(/\p{L}+['’‘`]\p{L}+/gu);
    if (wrong) fail(`apostrof ʻ yoki ʼ bo‘lishi kerak: ${[...new Set(wrong)].join(', ')}`);
  }
}

// hreflang juftlari bir-birini ko'rsatsin
for (const [url, file] of canonicals) {
  const html = read(file);
  const alternates = [...html.matchAll(/hreflang="(uz|en)" href="([^"]+)"/g)];
  // Maqolalar tarjima qilinmaydi: blog sahifalarida boshqa til ko'rsatilmaydi
  if (/^(en\/)?blog\//.test(file) && alternates.length === 0) continue;
  if (alternates.length !== 2) errors.push(`${file}: hreflang soni ${alternates.length}`);
  for (const [, , href] of alternates) {
    const other = canonicals.get(href);
    if (!other) errors.push(`${file}: hreflang sahifasi yo'q: ${href}`);
    else if (!read(other).includes(`href="${url}"`)) errors.push(`${other}: ${url} ga qaytish havolasi yo'q`);
  }
}

// sitemap.xml sahifalar bilan bir xil bo'lsin
const listed = matches(read('sitemap.xml'), /<loc>([^<]+)<\/loc>/g);
for (const url of listed) if (!canonicals.has(url)) errors.push(`sitemap.xml: bunday sahifa yo'q: ${url}`);
for (const url of canonicals.keys()) if (!listed.includes(url)) errors.push(`sitemap.xml: ${url} qo'shilmagan`);

if (errors.length) {
  console.error(`${errors.length} ta xato:\n- ${[...new Set(errors)].join('\n- ')}`);
  process.exit(1);
}
console.log(`Tekshirildi: ${htmlFiles.length} ta HTML fayl, xato yo'q (${relative(process.cwd(), dist) || dist}).`);
