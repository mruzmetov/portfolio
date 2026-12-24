import { useEffect, useRef, useState } from 'react';

type CopyToast = { message: string; tone: 'success' | 'error' };

/** Clipboard API, mavjud bo'lmasa — eski usul (textarea + copy) */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // quyidagi zaxira usulga o'tamiz
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/** Matnni nusxalaydi. Natija (`toast` — Toast uchun, `copied` — belgi uchun) 2,2 soniya turadi. */
export function useCopy(text: string, messages: { copied: string; copyError: string }) {
  const [toast, setToast] = useState<CopyToast | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    const ok = await copyText(text);
    setToast(ok ? { message: messages.copied, tone: 'success' } : { message: messages.copyError, tone: 'error' });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2200);
  };

  return { copy, toast, copied: toast?.tone === 'success' };
}
