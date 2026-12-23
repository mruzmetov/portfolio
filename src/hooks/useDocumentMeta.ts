import { useEffect } from 'react';
import { pageUrl } from '../lib/locale';

/**
 * Sahifalar o'rtasida o'tilganda sarlavha, tavsif va canonical'ni yangilaydi (brauzerdagi "Ulashish" canonical'ni oladi).
 * Qidiruv tizimlari uchun teglar HTML'da tayyor turadi — src/seo.ts.
 */
export function useDocumentMeta(title: string, description?: string, path?: string) {
  useEffect(() => {
    document.title = title;
    const set = (selector: string, attribute: string, value: string) =>
      document.querySelector(selector)?.setAttribute(attribute, value);
    if (description) set('meta[name="description"]', 'content', description);
    if (path) {
      set('link[rel="canonical"]', 'href', pageUrl(path));
      set('meta[property="og:url"]', 'content', pageUrl(path));
    }
  }, [title, description, path]);
}
