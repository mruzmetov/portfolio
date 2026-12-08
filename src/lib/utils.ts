/** Class nomlarini birlashtiradi (false/undefined qiymatlar tashlab yuboriladi). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** '{title}' kabi belgilarni qiymat bilan almashtiradi. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** 1 -> "01" */
export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Sarlavha qatorlarini bitta matnga yig'adi: qatorlar bo'sh joy bilan qo'shiladi,
 * qator `-` bilan tugasa bo'sh joy qo'yilmaydi (['Savol-', 'javob'] -> "Savol-javob").
 */
export function joinTitle(lines: readonly string[]): string {
  return lines.reduce((acc, line) => {
    if (!acc) return line;
    return acc.endsWith('-') ? `${acc}${line}` : `${acc} ${line}`;
  }, '');
}

/** Tashqi (yangi oynada ochiladigan) havolami */
export function isExternal(href: string): boolean {
  return /^https?:/.test(href);
}

/** Foydalanuvchi harakatni kamaytirishni so'raganmi (hook'siz joylar uchun). */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Sahifadagi bo'limga silliq (yoki reduced-motion'da darhol) o'tish va fokusni ko'chirish. */
export function scrollToId(id: string, behavior?: ScrollBehavior): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: behavior ?? (prefersReducedMotion() ? 'instant' : 'smooth'), block: 'start' });
  if (el.hasAttribute('tabindex')) {
    el.focus({ preventScroll: true });
  }
  return true;
}
