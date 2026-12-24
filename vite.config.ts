import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { blogPosts } from './scripts/posts.ts';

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
