import { use } from 'react';
import { locale } from '../data/content';

/** Maqolalar matni (HTML): har biri alohida bo'lak, faqat o'sha maqola ochilganda yuklanadi */
const files = import.meta.glob<string>('../posts/*/*.md', { query: '?body', import: 'default' });

const ready = new Map<string, string>();
const loading = new Map<string, Promise<string>>();

export function loadPostBody(slug: string): Promise<string> {
  let promise = loading.get(slug);
  if (!promise) {
    promise = files[`../posts/${locale.lang}/${slug}.md`]().then((html) => {
      ready.set(slug, html);
      return html;
    });
    // Internet uzilgan bo'lsa, keyingi urinishda qaytadan yuklanadi
    promise.catch(() => loading.delete(slug));
    loading.set(slug, promise);
  }
  return promise;
}

/** Yuklangan matn darhol qaytadi, aks holda Suspense kutib turadi */
export const usePostBody = (slug: string): string => ready.get(slug) ?? use(loadPostBody(slug));
