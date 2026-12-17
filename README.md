# Mohirbek Ruzmetov — Portfolio

Xorazmdagi full-stack dasturchi va Roadme.dev asoschisi Mohirbek Ruzmetovning shaxsiy portfolio sayti.

- **Sayt:** [ruzmetov.uz](https://ruzmetov.uz)
- **GitHub:** [@mruzmetov](https://github.com/mruzmetov)
- **LinkedIn:** [in/mohirbek-ruzmetov](https://www.linkedin.com/in/mohirbek-ruzmetov/)
- **Fiverr:** [duradgor1](https://www.fiverr.com/duradgor1)
- **Telegram:** [@mruzmetov](https://t.me/mruzmetov)

## Saytda nimalar bor

- **Bosh ekran:** Bento uslubidagi kartalar, portret, mahalliy vaqt va qisqa raqamlar.
- **Loyihalar:** 3 ta demo sayt, har biriga alohida sahifa (vazifa, yechim, natija va galereya):
  - Terra & Bloom — onlayn do'kon (frontend demo): katalog, filtrlar, savat;
  - Atelier Nord — biznes-sayt;
  - FocusFlow — landing page.
- **Boshqa bo'limlar:** Men haqimda va "Hozir", ko'nikmalar, tajriba, ish jarayoni, savol-javob va aloqa.
- **Mavzu va moslashuv:** qorong'i va yorug' mavzu; telefon, planshet va kompyuterga moslashgan.
- **Animatsiyalar:** Framer Motion. `prefers-reduced-motion` yoqilgan bo'lsa, animatsiyalar o'chadi.

Loyihalardagi brendlar (Terra & Bloom, Atelier Nord, FocusFlow) to'qima. Ular "Demo" deb belgilangan, saytlarning o'zi esa ishlaydi.

## Texnologiyalar

| Vazifa | Texnologiya |
|---|---|
| Ishlab chiqish va build | Vite |
| Interfeys | React, TypeScript |
| Uslublar | Tailwind CSS 4 |
| Animatsiyalar | Framer Motion |
| Sahifalar o'rtasida o'tish | React Router |

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ papkasiga yig'adi
```

## Matnlarni o'zgartirish

Saytdagi barcha matn va ma'lumotlar bitta faylda: `src/data/content.ts`. Bu fayl quyidagilarni boshqaradi:

- profil;
- kontaktlar;
- loyihalar;
- tajriba;
- savol-javob;
- SEO.

Komponentlar ma'lumotni faqat shu fayldan o'qiydi.

Loyiha rasmlari `public/images/loyihalar/<slug>/` papkasida.

## Joylash (Vercel)

`vercel.json` da quyidagilar sozlangan:

- **Freymvork:** Vite.
- **Build buyrug'i:** `npm run build`.
- **Natija papkasi:** `dist`.
- **SPA qayta yo'naltirish:** `/loyiha/...` sahifalari yangilanganda ham ochiladi.
