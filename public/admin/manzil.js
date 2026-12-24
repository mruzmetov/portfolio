// Maqola manzili (fayl nomi): "Bot qo'shish: to'g'ri yo'l" -> bot-qoshish-togri-yol
// Standart usul apostrof o'rniga chiziqcha qo'yadi (qo-shish), shuning uchun u oldindan olib tashlanadi.
// config.yml dagi `slug: '{{title | manzil}}'` shu funksiyani ishlatadi.
CMS.registerStringTransformation('manzil', (value) => {
  const words = String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f'’‘`ʻʼ]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  let slug = '';
  for (const word of words) {
    if (slug && slug.length + word.length > 70) break;
    slug += (slug && '-') + word;
  }
  return slug || 'maqola';
});
