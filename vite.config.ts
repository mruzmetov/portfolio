import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { lexer, parser, walkTokens, type Token, type Tokens } from 'marked';
import { defineConfig, type Plugin } from 'vite';
import type { Post } from './src/data/shared';

/** Inglizcha build (`--mode en`): `src/data/content.ts` o'rniga `content.en.ts` olinadi */
function contentLanguage(lang: string): Plugin {
  return {
    name: 'content-language',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (lang !== 'en' || !source.endsWith('data/content')) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      return resolved?.id.endsWith('content.ts') ? resolved.id.replace(/content\.ts$/, 'content.en.ts') : null;
    },
  };
}

/** index.html: til va (faqat dev'da) bosh sahifa teglari. Build'da teglarni har sahifa uchun scripts/build.mjs qo'yadi. */
function htmlShell(lang: string): Plugin {
  return {
    name: 'html-shell',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { server }) {
        const withLang = html.replace('%LANG%', lang);
        if (!server) return withLang;
        const { headTags } = await server.ssrLoadModule('/src/seo.ts');
        return withLang.replace('<!--seo-->', () => headTags({ kind: 'home' }));
      },
    },
  };
}

/** Word yoki boshqa saytdan ko'chirilgan apostroflar -> oʻ, gʻ (U+02BB) va tutuq belgisi (U+02BC) */
const fixUzbek = (text: string) =>
  text.replace(/(?<=[oOgG])['‘’`]/g, 'ʻ').replace(/(?<=\p{L})['‘’`](?=\p{L})/gu, 'ʼ');

const plainText = (tokens: Token[]): string =>
  tokens.map((token) => ('tokens' in token && token.tokens ? plainText(token.tokens) : 'text' in token ? token.text : ' ')).join('');

/** 160 belgidan uzun matnni so'z chegarasida qisqartiradi (meta description uchun) */
const shorten = (text: string) => (text.length <= 160 ? text : `${text.slice(0, 160).replace(/[\s,;:—-]+\S*$/, '')}…`);

/**
 * Blog maqolalari: src/posts/<til>/<slug>.md. `?meta` — ma'lumotlari (Post), `?body` — matni (HTML).
 * Ikkiga bo'lingani uchun maqolalar matni bosh sahifa kodiga qo'shilmaydi.
 */
function blogPosts(): Plugin {
  return {
    name: 'blog-posts',
    transform(source, id) {
      const [, lang, slug, part] = id.match(/\/posts\/(\w+)\/([^/]+)\.md\?(meta|body)$/) ?? [];
      if (!part) return null;

      const [, head, body] = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) ?? [];
      if (!head || !body?.trim()) this.error(`${slug}.md: boshida "---" orasida ma'lumotlar, keyin matn bo'lishi kerak`);
      if (!/^[a-z0-9-]+$/.test(slug)) this.error(`${slug}.md: fayl nomida faqat a-z, 0-9 va "-" bo'lsin (u manzilga aylanadi)`);

      const fix = lang === 'uz' ? fixUzbek : (text: string) => text;
      const tokens = lexer(body);
      // Faqat oddiy matn: kod va havolalardagi apostroflarga tegilmaydi
      walkTokens(tokens, (token) => {
        if (token.type === 'text') token.text = fix(token.text);
      });
      if (part === 'body') return `export default ${JSON.stringify(parser(tokens))}`;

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

export default defineConfig(({ mode, isSsrBuild }) => {
  const lang = mode === 'en' ? 'en' : 'uz';
  return {
    plugins: [contentLanguage(lang), blogPosts(), htmlShell(lang), react(), tailwindcss()],
    build: {
      rolldownOptions: isSsrBuild
        ? {}
        : {
            output: {
              // Kutubxonalar alohida bo'laklarda: brauzer keshida uzoqroq saqlanadi va ikkala tilga umumiy
              codeSplitting: {
                groups: [
                  {
                    name: 'react',
                    test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/,
                  },
                  { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
                ],
              },
            },
          },
    },
  };
});
