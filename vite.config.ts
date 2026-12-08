import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { seo } from './src/data/content.ts';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * index.html dagi `%SEO_*%` belgilarini src/data/content.ts dagi `seo` qiymatlari bilan almashtiradi.
 * Shunda SEO matnlari ham yagona manbada (content.ts) turadi.
 */
function htmlSeo(): Plugin {
  const values: Record<string, string> = {
    SEO_LANG: seo.lang,
    SEO_TITLE: seo.title,
    SEO_DESCRIPTION: seo.description,
    SEO_OG_TITLE: seo.ogTitle,
    SEO_OG_DESCRIPTION: seo.ogDescription,
    SEO_OG_LOCALE: seo.ogLocale,
    SEO_OG_TYPE: seo.ogType,
    SEO_SITE_NAME: seo.siteName,
    SEO_NOSCRIPT: seo.noscript,
  };

  return {
    name: 'html-seo-from-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/%(SEO_[A-Z_]+)%/g, (match, key: string) =>
          key in values ? escapeHtml(values[key]) : match,
        );
      },
    },
  };
}

export default defineConfig({
  plugins: [htmlSeo(), react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Kutubxonalar alohida bo'laklarda: brauzer keshida uzoqroq saqlanadi, sayt kodi yengil qoladi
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
});
