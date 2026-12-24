# Mohirbek Ruzmetov — Portfolio

Xorazmdagi full-stack dasturchi, Try Merge Development asoschisi Mohirbek Ruzmetovning shaxsiy portfolio sayti. Ikki tilda: o'zbekcha va inglizcha.

- **Sayt:** [ruzmetov.uz](https://ruzmetov.uz) · [ruzmetov.uz/en](https://ruzmetov.uz/en)
- **Telegram:** [@mruzmetov](https://t.me/mruzmetov)
- **GitHub:** [@mruzmetov](https://github.com/mruzmetov)
- **LinkedIn:** [Mohirbek Ruzmetov](https://www.linkedin.com/in/mohirbek-ruzmetov-00365a38b/)

## Saytda nimalar bor

- **Tanlangan loyihalar** — internetda ochiq turgan saytlar, har biriga alohida sahifa (vazifa, yechim, natija, galereya):
  - [Zinnuraxon Education](https://zinnuraxon.uz) — onlayn ta'lim platformasi;
  - [Try Merge Development](https://trymerge.uz) — kompaniya sayti;
  - [APEX Study](https://apexstudy.uz) — o'quv markaz sayti.
- **Namunalar** — to'qima brendlar uchun yasalgan uchta ishlaydigan demo: Terra & Bloom, Atelier Nord, FocusFlow.
- **Xizmatlar, Men haqimda, Ko'nikmalar, Tajriba, Ish jarayoni, Savol-javob, Aloqa.**
- **Blog** — maqolalar: [ruzmetov.uz/blog](https://ruzmetov.uz/blog). Kartada yo'nalish, sarlavha, muallif, qisqa matn, sana va ko'rishlar soni.
- **Xabar formasi** — Telegram yoki pochtani tayyor matn bilan ochadi. Yozilgan xabar saytda saqlanmaydi.
- **Mavzu** — sukut bo'yicha yorug'; tashrif buyuruvchi qorong'isini tanlasa, tanlovi eslab qolinadi.
- **Animatsiyalar** — `prefers-reduced-motion` yoqilgan bo'lsa, o'chadi. Matn JavaScript'siz ham ko'rinadi.

## Texnologiyalar

Vite, React, TypeScript, Tailwind CSS 4, Framer Motion, React Router. Maqolalar Markdown'da yoziladi (Marked). Shriftlar (Geist, maqola matni uchun Source Serif 4) saytning o'zidan yuklanadi.

## Ishga tushirish

Node.js 22.18 yoki yangirog'i kerak.

```bash
npm install
npm run dev       # o'zbekcha: http://localhost:5173
npm run dev:en    # inglizcha: http://localhost:5174/en
npm run build     # turlarni tekshiradi va dist/ ni yig'adi
npm run check     # dist/ dagi havola, rasm, SEO teglar va aloqa formasini tekshiradi
npm run preview   # tayyor dist/ ni ko'rish
```

## Matnlarni o'zgartirish

| Nima | Qayerda |
|---|---|
| O'zbekcha matnlar | `src/data/content.ts` |
| Inglizcha matnlar | `src/data/content.en.ts` |
| Blog maqolalari | `src/posts/uz/*.md` |
| Ikkala tilga umumiy: havolalar, tajriba boshlangan sana, rasm o'lchamlari | `src/data/shared.ts` |

Birida yangi maydon qo'shilib, ikkinchisida unutilsa, `npm run build` xato beradi (`src/data/parity.ts`).

Tajriba yillari `CAREER_START` dan, footer yili esa build sanasidan hisoblanadi.

### Loyiha qo'shish

1. Rasmlarni `public/images/loyihalar/<slug>/` ga qo'ying: `muqova.webp`, `galereya-1..3.webp` va har birining `-800`, `-480` variantlari.
2. Ulashish rasmi: `public/og/<slug>.jpg`, 1200×630.
3. Loyihani ikkala matn faylidagi `projects` ro'yxatiga qo'shing. To'qima ish bo'lsa, `demo: true` yozing.

Sahifa, sitemap va SEO teglar build vaqtida o'zi yaratiladi.

### Maqola qo'shish

`src/posts/uz/<slug>.md` faylini yarating. Fayl nomi manzilga aylanadi (`ruzmetov.uz/blog/<slug>`), shuning uchun unda faqat kichik lotin harflari, raqam va chiziqcha bo'lsin.

```markdown
---
title: Maqola sarlavhasi
category: Yo'nalish
author: Muallif
authorRole: Muallif lavozimi (ixtiyoriy, maqola oxiridagi imzoda chiqadi)
date: 2026-12-24
photoAlt: Rasmda nima borligi (ixtiyoriy)
photoCredit: Rasm muallifi / manbasi (ixtiyoriy)
---

Birinchi xatboshi. Kartadagi qisqa matn ham shundan olinadi.

Keyingi xatboshi. Orada bo'sh qator qoldiring.
```

- Karta, sahifa, sitemap va SEO teglar build vaqtida o'zi yaratiladi. Yangi maqola ro'yxatda birinchi turadi.
- Rasm qo'yish uchun `photoAlt` ni yozing va shu fayllarni qo'shing: `public/images/blog/<slug>.webp` (1600×900), uning `-800` va `-480` nusxalari, ulashish uchun `public/og/<slug>.jpg` (1200×630). Faqat o'zingizniki yoki erkin litsenziyali rasm oling. `photoAlt` yozilmasa, maqola rasmsiz chiqadi.
- Matnni Word'dan ko'chirsangiz ham bo'ladi: `o‘`, `g'`, `ma’no` kabi apostroflarni build o'zi to'g'rilaydi.
- Abzats, ikki chetga tekislash va bo'g'in ko'chirish avtomatik: xatboshi oldiga bo'sh joy yoki so'z ichiga chiziqcha qo'ymang.
- Markdown ishlaydi: `## kichik sarlavha`, ro'yxat, havola, iqtibos, rasm, kod.
- Inglizcha maqola `src/posts/en/` ga qo'yiladi. Birinchisi qo'shilganda inglizcha saytda ham Blog paydo bo'ladi.

## Build qanday ishlaydi

`scripts/build.mjs` har bir til uchun saytni yig'adi va har bir sahifani tayyor HTML qilib yozadi: `/`, `/loyiha/<slug>`, `/blog`, `/blog/<slug>`, `/en`, `/en/project/<slug>`, `404.html`. `sitemap.xml` va `robots.txt` ham shu yerda yaratiladi. Shuning uchun qidiruv tizimlari va ijtimoiy tarmoqlar matnni JavaScript'siz o'qiydi.

## Ko'rishlar soni

Maqola ochilganda brauzer `/api/views` ga murojaat qiladi, Vercel uni Neon'dagi funksiyaga uzatadi (`vercel.json`, `rewrites`). Funksiya ham, baza ham Neon'dagi `portfolio` loyihasida, kodi — `functions/views/index.mjs`.

- Har maqola uchun faqat bitta son saqlanadi, o'quvchi haqida hech narsa yozilmaydi.
- Bir tashrifda sahifa yangilansa ham bitta ko'rish sanaladi, qidiruv robotlari sanalmaydi.
- Hisoblagich javob bermasa, faqat raqam ko'rinmaydi, sahifa ishlayveradi.

Funksiya kodi o'zgarsa, uni alohida joylash kerak (Vercel buni qilmaydi):

```bash
npx neon functions deploy views --src functions/views/index.mjs --project-id flat-butterfly-42463574
```

## Joylash (Vercel)

`main` ga push qilinganda Vercel saytni o'zi yangilaydi. `vercel.json` da build buyrug'i, xavfsizlik sarlavhalari (CSP va boshqalar), kesh qoidalari va demo saytlar uchun yo'naltirish sozlangan. Har push'da GitHub Actions ham build va tekshiruvni ishga tushiradi (`.github/workflows/ci.yml`).
