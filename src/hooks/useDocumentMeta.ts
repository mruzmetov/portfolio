import { useEffect } from 'react';

/** Sahifa sarlavhasi va meta description'ni marshrutga qarab yangilaydi. */
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (!description) return;
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute('content') ?? null;
    meta?.setAttribute('content', description);
    return () => {
      if (meta && previous !== null) meta.setAttribute('content', previous);
    };
  }, [title, description]);
}
