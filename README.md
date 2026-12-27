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
- **Blog** — maqolalar: [ruzmetov.uz/blog](https://ruzmetov.uz/blog). Kartada yo'nalish, sarlavha, muallif, qisqa matn, sana va ko'rishlar soni. So'nggi uchtasi bosh sahifada ham chiqadi. Maqolalar brauzerdagi tahrirlagichda yoziladi: [ruzmetov.uz/admin](https://ruzmetov.uz/admin).
- **Xabar formasi** — Telegram yoki pochtani tayyor matn bilan ochadi. Yozilgan xabar saytda saqlanmaydi.
- **Mavzu** — sukut bo'yicha yorug'; tashrif buyuruvchi qorong'isini tanlasa, tanlovi eslab qolinadi.
- **Animatsiyalar** — GSAP bilan, kompyuterda sahifa silliq aylanadi (Lenis). `prefers-reduced-motion` yoqilgan bo'lsa, hammasi o'chadi. Matn JavaScript'siz ham ko'rinadi.

## Texnologiyalar

Vite, React, TypeScript, Tailwind CSS 4, GSAP, Lenis, React Router. Maqolalar Markdown'da saqlanadi (Marked), tahrirlagichi — Sveltia CMS, rasmlarni Sharp tayyorlaydi. Shriftlar (Geist, maqola matni uchun Source Serif 4) saytning o'zidan yuklanadi.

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

**[ruzmetov.uz/admin](https://ruzmetov.uz/admin)** ni oching. Kod yozish shart emas, telefondan ham ishlaydi.

Birinchi marta kirish (keyin brauzer eslab qoladi):

1. "Войти с помощью токена доступа" ("Sign In with Token") tugmasini bosing.
2. Ochilgan oynadagi GitHub havolasiga o'ting. Kerakli ruxsat (Contents: Read and write) oldindan belgilangan bo'ladi.
3. **Repository access** da *Only select repositories* ni tanlab, faqat `portfolio` ni belgilang va tokenni yarating.
4. Tokenni nusxalab, tahrirlagichga qo'ying. U faqat shu brauzerda saqlanadi. Tokenni hech kimga yubormang: u bilan saytni o'zgartirish mumkin.

Maqola yozish:

1. **Maqolalar → Создать**. Sarlavha, yo'nalish, muallif va sanani to'ldiring.
2. **Asosiy rasm**: kompyuterdan yuklang yoki **Wikimedia Commons**, **Pexels**, **Pixabay** dan qidiring (Wikimedia kalitsiz ishlaydi, qolgan ikkitasi bepul kalit so'raydi). Bepul suratning muallifi o'zi yoziladi. **Muhim joyi** da kesilmasligi kerak bo'lgan nuqtani bosing.
3. **Maqola matni**: Word'dan nusxalab qo'yish mumkin. Boshqa saytdan nusxalangan matn ichidagi rasmlar ko'chmaydi, ularni "Изображение" tugmasi bilan yuklang. Izohini "Подпись" ga yozing, masalan: `Foto: Ism Familiya / Unsplash`.
4. **Сохранить** ni bosing. Maqola 1–2 daqiqada saytda chiqadi. Hali tayyor bo'lmasa, **Qoralama** ni yoqing: saqlanadi, lekin saytda ko'rinmaydi.

Build o'zi qiladigan ishlar: karta, sahifa, sitemap va SEO teglar, rasmning telefon uchun kichik nusxalari, Telegram va Facebook uchun ulashish rasmi (1200×630), `o'`, `g'`, `ma'no` kabi apostroflar, ikki chetga tekislash va bo'g'in ko'chirish.

Faqat o'zingizniki yoki erkin litsenziyali rasm oling. Birinchi inglizcha maqola ("Inglizcha maqolalar" bo'limi) chiqqanda ruzmetov.uz/en da ham Blog paydo bo'ladi.

#### Fayl orqali

Tahrirlagich har bir maqolani `src/posts/uz/<slug>.md` faylida saqlaydi, uni qo'lda yozish ham mumkin. Fayl nomi manzilga aylanadi (`ruzmetov.uz/blog/<slug>`), unda faqat kichik lotin harflari, raqam va chiziqcha bo'lsin.

```markdown
---
title: Maqola sarlavhasi
category: Yo'nalish
author: Muallif
authorRole: Muallif lavozimi (ixtiyoriy, maqola oxiridagi imzoda chiqadi)
date: 2026-12-24
photo:
  src: /images/blog/rasm.webp
  alt: Rasmda nima borligi
  credit: Rasm muallifi / manbasi
draft: false
---

Birinchi xatboshi. Kartadagi qisqa matn ham shundan olinadi.

## Kichik sarlavha

![Rasmda nima borligi](/images/blog/ikkinchi.webp "Foto: muallif")
```

- Rasmlarni `public/images/blog/` ga qo'ying, bittadan yetadi. `photo` yozilmasa, maqola rasmsiz chiqadi.
- Ulashish rasmini o'zingiz tayyorlagan bo'lsangiz, `public/og/<slug>.jpg` ga qo'ying (1200×630), build unga tegmaydi.
- Faylda xato bo'lsa, build sababini yozib to'xtaydi, jonli saytda oldingi versiya qoladi.

#### Tahrirlagichni yangilash

Sozlamasi — `public/admin/config.yml`. Versiyasi `public/admin/index.html` da aniq yozilgan va xeshi bilan himoyalangan. Yangilashda versiyani almashtiring va yangi xeshni qo'ying:

```bash
curl -s https://unpkg.com/@sveltia/cms@<versiya>/dist/sveltia-cms.js | openssl dgst -sha384 -binary | openssl base64 -A
```

## Build qanday ishlaydi

`scripts/build.mjs` har bir til uchun saytni yig'adi va har bir sahifani tayyor HTML qilib yozadi: `/`, `/loyiha/<slug>`, `/blog`, `/blog/<slug>`, `/en`, `/en/project/<slug>`, `404.html`. `sitemap.xml`, `robots.txt` va maqola rasmlarining nusxalari ham shu yerda yaratiladi. Shuning uchun qidiruv tizimlari va ijtimoiy tarmoqlar matnni JavaScript'siz o'qiydi.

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

`main` ga push qilinganda Vercel saytni o'zi yangilaydi. `vercel.json` da build buyrug'i, xavfsizlik sarlavhalari (CSP va boshqalar, `/admin` uchun alohida), kesh qoidalari va demo saytlar uchun yo'naltirish sozlangan. Har push'da GitHub Actions ham build va tekshiruvni ishga tushiradi (`.github/workflows/ci.yml`).
