import { useEffect, useState } from 'react';

/** Maqola slug'i -> ko'rishlar soni. Hali bir marta ham o'qilmagan maqola bu yerda bo'lmaydi. */
type Views = Record<string, number>;

/** Oxirgi olingan sonlar: ro'yxatdan maqolaga o'tilganda raqam yo'qolib-paydo bo'lmasin */
let latest: Views | null = null;

/** Maqola shu tashrifda birinchi marta ochildimi: sahifa yangilansa, qayta sanalmaydi */
function isNewRead(slug: string): boolean {
  const key = `mr-read-${slug}`;
  try {
    if (window.sessionStorage.getItem(key)) return false;
    window.sessionStorage.setItem(key, '1');
  } catch {
    // sessionStorage yopiq bo'lsa, har ochilish alohida sanaladi
  }
  return true;
}

/**
 * Maqolalarning ko'rishlar soni (functions/views). `reading` berilsa, shu maqolaga bitta ko'rish qo'shiladi.
 * Javob kelguncha yoki hisoblagich ishlamasa — null: sahifada raqam chiqmaydi.
 */
export function useViews(reading?: string): Views | null {
  const [views, setViews] = useState(latest);

  useEffect(() => {
    const request =
      reading && isNewRead(reading) ? fetch(`/api/views?slug=${reading}`, { method: 'POST' }) : fetch('/api/views');
    request
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Views | null) => {
        if (!data) return;
        latest = data;
        setViews(data);
      })
      .catch(() => {});
  }, [reading]);

  return views;
}
