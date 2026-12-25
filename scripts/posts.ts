/**
 * Blog maqolalarini (src/posts/<til>/<slug>.md) build vaqtida tayyorlaydigan Vite plagini.
 * Maqola yozish tartibi — README.md.
 */
import { Lexer, lexer, Parser, Renderer, walkTokens, type Token, type Tokens } from 'marked';
import type { Plugin } from 'vite';
import { parse as parseYaml } from 'yaml';
import type { Post } from '../src/data/shared';
import { readPhoto, type Photo } from './photos.ts';

/**
 * Klaviaturada yoki Word'da yozilgan apostroflar -> oʻ, gʻ (U+02BB) va tutuq belgisi (U+02BC).
 * Qo'shtirnoq o'rnida kelgani ('blog', ‘video’) o'zgarmaydi.
 */
export const fixUzbek = (text: string) =>
  text
    .replace(/(?<=[oOgG])['‘’`ʼ](?=\p{L})/gu, 'ʻ')
    .replace(/(?<!['‘’`]\p{L}*)(?<=[gG])['‘’`ʼ](?!\p{L})/gu, 'ʻ')
    .replace(/(?<=\p{L})['‘’`](?=\p{L})/gu, 'ʼ');

const SOFT_HYPHEN = '\u00AD';
const VOWEL = /^(?:[aeiou]|oʻ)$/i;

/**
 * So'zlarga bo'g'in ko'chirish joylarini (ko'rinmas U+00AD) qo'yadi: brauzerlar o'zbekcha bo'g'inni bilmaydi,
 * bularsiz ikki chetga tekislangan matnda so'zlar orasi ochilib ketadi. sh, ch, oʻ, gʻ bo'linmaydi.
 * Imlo qoidasidagidek, bitta harf qatorda yolg'iz qolmaydi: "a-badiy" emas, "aba-diy".
 */
export function hyphenateUzbek(text: string): string {
  return text.replace(/[\p{L}ʻʼ]{5,}/gu, (word) => {
    const letters = word.match(/oʻ|gʻ|sh|ch|ng|ʼ|\p{L}/giu) ?? [];
    const vowels = letters.flatMap((letter, i) => (VOWEL.test(letter) ? [i] : []));
    const breaks = new Set<number>();

    for (const [i, vowel] of vowels.slice(1).entries()) {
      const start = vowels[i] + 1;
      const consonants = letters.slice(start, vowel);
      // "ya-ngi", lekin "in-son-ga": ng qayerda bo'linishi noaniq, tegmaymiz
      if (consonants.some((letter) => /^ng$/i.test(letter))) continue;
      // V-V, V-CV, VC-CV, VCC-CV; tutuq belgisi oldingi bo'g'inda qoladi
      let at = start + [0, 0, 1][consonants.length];
      if (consonants.length > 2) at = start + 2;
      if (letters[at] === 'ʼ') at += 1;
      const before = letters.slice(0, at).filter((letter) => letter !== 'ʼ').length;
      if (before >= 2 && letters.length - at >= 2) breaks.add(at);
    }
    return letters.map((letter, i) => (breaks.has(i) ? SOFT_HYPHEN + letter : letter)).join('');
  });
}

/** Rasm tavsifi matn hisoblanmaydi */
const plainText = (tokens: Token[]): string =>
  tokens
    .map((token) => {
      if (token.type === 'image') return ' ';
      if ('tokens' in token && token.tokens) return plainText(token.tokens);
      return 'text' in token ? token.text : ' ';
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

/** 160 belgidan uzun matnni so'z chegarasida qisqartiradi (meta description uchun) */
const shorten = (text: string) => (text.length <= 160 ? text : `${text.slice(0, 160).replace(/[\s,;:—-]+\S*$/, '')}…`);

/**
 * Fayl boshidagi ma'lumotlar (YAML). Qo'lda yozilganda ko'p uchraydigan `title: Sud tizimi: yangi model` YAML uchun
 * xato, shuning uchun u o'qilmasa, ichida ikki nuqta bor qiymatlar qo'shtirnoqqa olib qayta o'qiladi.
 */
export function readFields(head: string): Record<string, unknown> {
  try {
    return parseYaml(head) ?? {};
  } catch (error) {
    const quoted = head.replace(
      /^(\s*\w+):[ \t]+(?!["'[{>|])(.*:(?:\s.*)?)$/gm,
      (_, key: string, value: string) => `${key}: ${JSON.stringify(value)}`,
    );
    if (quoted === head) throw error;
    return parseYaml(quoted) ?? {};
  }
}

/** Markdown -> maqola HTML'i. Oddiy Markdown'dan farqi shu yerda. */
class ArticleRenderer extends Renderer {
  /** Sahifada bitta h1 bor (maqola sarlavhasi): matn ichidagilar h2 va h3 bo'ladi */
  override heading(token: Tokens.Heading) {
    return super.heading({ ...token, depth: Math.min(Math.max(token.depth, 2), 3) });
  }

  /** Alohida qatordagi rasm, izohi bilan: `![tavsif](/images/blog/rasm.webp "Foto: muallif")` */
  override paragraph(token: Tokens.Paragraph) {
    const [first, ...rest] = token.tokens;
    if (first?.type !== 'image' || rest.length > 0) return super.paragraph(token);
    const caption = first.title ? `<figcaption>${super.text({ type: 'text', raw: '', text: first.title })}</figcaption>` : '';
    return `<figure>${super.image({ ...(first as Tokens.Image), title: null })}${caption}</figure>\n`;
  }

  /** Telefonga sig'magan jadval va kod o'z ichida suriladi (tabindex — klaviatura bilan ham) */
  override table(token: Tokens.Table) {
    return `<div class="article-table" tabindex="0">${super.table(token)}</div>\n`;
  }

  override code(token: Tokens.Code) {
    return super.code(token).replace('<pre>', '<pre tabindex="0">');
  }
}

const toHtml = (tokens: Token[], inline = false): string => {
  const html = new Parser({ renderer: new ArticleRenderer() })[inline ? 'parseInline' : 'parse'](tokens);
  return html.replace(/<a (?=href="https?:)/g, '<a target="_blank" rel="noopener noreferrer" ');
};

/**
 * Rasmlarga o'lcham va kichik nusxalarini yozadi. Tahrirlagich HTML qilib saqlagan rasmlarga ham ishlaydi.
 * Boshqa saytdan nusxalangan matn bilan kelgan begona rasm (`https://...`) olib tashlanadi: u baribir ko'rinmaydi (CSP).
 */
async function sizeImages(html: string, photo: (src: string) => Promise<Photo>): Promise<string> {
  for (const tag of new Set(html.match(/<img\b[^>]*>/g))) {
    const attribute = (name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '';
    if (!attribute('src').startsWith('/')) {
      html = html.replaceAll(tag, '');
      continue;
    }
    const { src, width, height, widths } = await photo(attribute('src'));
    const set = [...widths.map((w) => `${src.replace(/\.(\w+)$/, `-${w}.$1`)} ${w}w`), `${src} ${width}w`].join(', ');
    const responsive = widths.length > 0 ? ` srcset="${set}" sizes="(min-width: 960px) 704px, 90vw"` : '';
    // Tik surat kompyuterda ekrandan baland bo'lib ketmasin
    const tall = height > width ? ` style="max-width:min(100%,${Math.round((85 * width) / height)}svh)"` : '';
    const sized = `<img src="${src}"${responsive} alt="${attribute('alt')}" width="${width}" height="${height}"${tall} loading="lazy" decoding="async">`;
    html = html.replaceAll(tag, () => sized);
  }
  return html.replace(/<(figure|p)><\/\1>\n?/g, '');
}

/** Maqola boshidagi `photo` (tahrirlagichdagi "Rasm" maydoni) */
type PhotoField = { src?: string; alt?: string; credit?: string; focus?: { x: number; y: number } | null };

/**
 * `x.md?meta` — ma'lumotlari (Post), `x.md?body` — matni (HTML).
 * Ikkiga bo'lingani uchun matn faqat maqola ochilganda yuklanadi. Qoralama (`draft: true`) — null, faqat dev'da ko'rinadi.
 */
export function blogPosts(): Plugin {
  let dev = false;

  return {
    name: 'blog-posts',
    configResolved(config) {
      dev = config.command === 'serve';
    },
    async transform(source, id) {
      const [, lang, slug, part] = id.match(/\/posts\/(\w+)\/([^/]+)\.md\?(meta|body)$/) ?? [];
      if (!part) return null;
      const fail = (message: string): never => this.error(`${slug}.md: ${message}`);

      const [, head, body] = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) ?? [];
      if (!head || !body?.trim()) fail(`boshida "---" orasida ma'lumotlar, keyin matn bo'lishi kerak`);
      if (!/^[a-z0-9-]+$/.test(slug)) fail(`fayl nomida faqat a-z, 0-9 va "-" bo'lsin (u manzilga aylanadi)`);

      let fields: Record<string, unknown> = {};
      try {
        fields = readFields(head);
      } catch (error) {
        fail(`boshidagi ma'lumotlar noto'g'ri yozilgan. ${(error as Error).message}`);
      }
      if (fields.draft === true && !dev) return 'export default null';

      const uzbek = lang === 'uz';
      const fix = uzbek ? fixUzbek : (text: string) => text;
      const line = (value: unknown) => fix(String(value ?? '').replace(/\s+/g, ' ').trim()) || undefined;
      const field = (name: string) => line(fields[name]);
      const photo = async (src: string): Promise<Photo> => {
        const found = await readPhoto(src).catch((error: Error) => fail(error.message));
        // Kichik nusxalar build oxirida yoziladi, dev'da asl rasm ko'rsatiladi
        return dev ? { ...found, widths: [] } : found;
      };
      /** Faqat oddiy matn tuzatiladi: kod va havolalardagi apostroflarga tegilmaydi */
      const fixTokens = (tokens: Token[], hyphenate = false) => {
        walkTokens(tokens, (token) => {
          if (token.type === 'text') token.text = hyphenate ? hyphenateUzbek(fix(token.text)) : fix(token.text);
          if (token.type === 'html') token.text = token.text.replace(/>[^<]+</g, (text: string) => fix(text));
          if (token.type === 'image') {
            token.text = fix(token.text);
            token.title &&= fix(token.title);
          }
        });
        return tokens;
      };

      const tokens = fixTokens(lexer(body), uzbek && part === 'body');

      if (part === 'body') {
        const html = toHtml(tokens)
          // Xatboshining oxirgi so'zi bo'linmasin: pastki qatorda yarimta so'z qolib ketmaydi
          .replace(/[^\s>]+(?=<\/p>)/g, (word) => word.replaceAll(SOFT_HYPHEN, ''));
        return `export default ${JSON.stringify(await sizeImages(html, photo))}`;
      }

      const title = field('title');
      const category = field('category');
      const author = field('author');
      const date = field('date');
      if (!title || !category || !author) return fail('title, category va author yozilishi shart');
      if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail(`date YYYY-MM-DD ko'rinishida yozilsin`);

      const excerpt = fix(tokens.map((token) => (token.type === 'paragraph' ? plainText(token.tokens ?? []) : '')).find(Boolean) ?? '');
      const { src, alt, credit, focus } = (typeof fields.photo === 'string' ? { src: fields.photo } : (fields.photo ?? {})) as PhotoField;
      const cover = src ? await photo(src) : undefined;
      const post: Post = {
        slug,
        title,
        category,
        author,
        authorRole: field('authorRole'),
        date,
        cover: cover && { alt: line(alt) ?? '', hue: 280, ...cover, position: focus ? `${focus.x}% ${focus.y}%` : undefined },
        // Tahrirlagich bepul suratlarga "Photo by Ism on Pexels" deb yozadi: sahifada oldida "Foto:" bor
        photoCredit: credit && toHtml(fixTokens(Lexer.lexInline(credit.replace(/^(<a [^>]*>)?Photo by /i, '$1'))), true),
        // Daqiqasiga taxminan 180 so'z o'qiladi
        minutes: Math.max(1, Math.round(body.trim().split(/\s+/).length / 180)),
        excerpt,
        description: shorten(excerpt),
      };
      return `export default ${JSON.stringify(post)}`;
    },
  };
}
