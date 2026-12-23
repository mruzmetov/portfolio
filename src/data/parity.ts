/**
 * Faqat tur tekshiruvi (kodda ishlatilmaydi): `content.en.ts` tuzilishi `content.ts` bilan bir xil bo'lishi kerak.
 * Bitta faylga maydon qo'shib, ikkinchisini unutsangiz, `npm run typecheck` shu yerda xato beradi.
 */
import type * as En from './content.en';
import type * as Uz from './content';

type Shape<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends (...args: never[]) => unknown
      ? T
      : T extends readonly (infer Item)[]
        ? readonly Shape<Item>[]
        : { [Key in keyof T]: Shape<T[Key]> };

export const englishMatchesUzbek = (english: typeof En): Shape<typeof Uz> => english;
export const uzbekMatchesEnglish = (uzbek: typeof Uz): Shape<typeof En> => uzbek;
