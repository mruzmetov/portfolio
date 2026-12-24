/**
 * Blog maqolalarini (src/posts/<til>/<slug>.md) build vaqtida tayyorlaydigan Vite plagini.
 * Maqola yozish tartibi — README.md.
 */
import { lexer, parser, walkTokens, type Token, type Tokens } from 'marked';
import type { Plugin } from 'vite';
import type { Post } from '../src/data/shared';

/** Word yoki boshqa saytdan ko'chirilgan apostroflar -> oʻ, gʻ (U+02BB) va tutuq belgisi (U+02BC) */
export const fixUzbek = (text: string) =>
  text.replace(/(?<=[oOgG])['‘’`]/g, 'ʻ').replace(/(?<=\p{L})['‘’`](?=\p{L})/gu, 'ʼ');

const SOFT_HYPHEN = '\u00AD';
const VOWEL = /^(?:[aeiou]|oʻ)$/i;

/**
 * Uzun so'zlarga bo'g'in ko'chirish joylarini (ko'rinmas U+00AD) qo'yadi: brauzerlar o'zbekcha bo'g'inni bilmaydi,
 * bularsiz ikki chetga tekislangan matnda so'zlar orasi ochilib ketadi. sh, ch, oʻ, gʻ bo'linmaydi.
 */
export function hyphenateUzbek(text: string): string {
  return text.replace(/[\p{L}ʻʼ]{6,}/gu, (word) => {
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
      if (at >= 3 && letters.length - at >= 2) breaks.add(at);
    }
    return letters.map((letter, i) => (breaks.has(i) ? SOFT_HYPHEN + letter : letter)).join('');
  });
}

const plainText = (tokens: Token[]): string =>
  tokens.map((token) => ('tokens' in token && token.tokens ? plainText(token.tokens) : 'text' in token ? token.text : ' ')).join('');

/** 160 belgidan uzun matnni so'z chegarasida qisqartiradi (meta description uchun) */
const shorten = (text: string) => (text.length <= 160 ? text : `${text.slice(0, 160).replace(/[\s,;:—-]+\S*$/, '')}…`);

/**
 * `x.md?meta` — ma'lumotlari (Post), `x.md?body` — matni (HTML).
 * Ikkiga bo'lingani uchun maqolalar matni bosh sahifa kodiga qo'shilmaydi.
 */
export function blogPosts(): Plugin {
  return {
    name: 'blog-posts',
    transform(source, id) {
      const [, lang, slug, part] = id.match(/\/posts\/(\w+)\/([^/]+)\.md\?(meta|body)$/) ?? [];
      if (!part) return null;

      const [, head, body] = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) ?? [];
      if (!head || !body?.trim()) this.error(`${slug}.md: boshida "---" orasida ma'lumotlar, keyin matn bo'lishi kerak`);
      if (!/^[a-z0-9-]+$/.test(slug)) this.error(`${slug}.md: fayl nomida faqat a-z, 0-9 va "-" bo'lsin (u manzilga aylanadi)`);

      const uzbek = lang === 'uz';
      const fix = uzbek ? fixUzbek : (text: string) => text;
      const tokens = lexer(body);
      // Faqat oddiy matn: kod va havolalardagi apostroflarga tegilmaydi
      walkTokens(tokens, (token) => {
        if (token.type !== 'text') return;
        token.text = fix(token.text);
        if (uzbek && part === 'body') token.text = hyphenateUzbek(token.text);
      });
      if (part === 'body') {
        // Xatboshining oxirgi so'zi bo'linmasin: pastki qatorda yarimta so'z qolib ketmaydi
        const html = parser(tokens).replace(/[^\s>]+(?=<\/p>)/g, (word) => word.replaceAll(SOFT_HYPHEN, ''));
        return `export default ${JSON.stringify(html)}`;
      }

      const fields: Record<string, string | undefined> = {};
      for (const line of head.split(/\r?\n/)) {
        const [, key, value] = line.match(/^(\w+):\s*(.+?)\s*$/) ?? [];
        if (key) fields[key] = fix(value);
      }
      const { title, category, author, authorRole, date, photoAlt, photoCredit } = fields;
      if (!title || !category || !author) this.error(`${slug}.md: title, category va author yozilishi shart`);
      if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) this.error(`${slug}.md: date YYYY-MM-DD ko'rinishida yozilsin`);

      const paragraph = tokens.find((token): token is Tokens.Paragraph => token.type === 'paragraph');
      const excerpt = plainText(paragraph?.tokens ?? []).replace(/\s+/g, ' ').trim();
      const post: Post = {
        slug,
        title,
        category,
        author,
        authorRole,
        date,
        photoAlt,
        photoCredit,
        // Daqiqasiga taxminan 180 so'z o'qiladi
        minutes: Math.max(1, Math.round(body.trim().split(/\s+/).length / 180)),
        excerpt,
        description: shorten(excerpt),
      };
      return `export default ${JSON.stringify(post)}`;
    },
  };
}
