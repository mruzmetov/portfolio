// Maqolani tayyorlash: apostroflar, o'zbekcha bo'g'in ko'chirish, fayl boshidagi ma'lumotlar va HTML.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogPosts, fixUzbek, hyphenateUzbek, readFields } from './posts.ts';

const split = (text) => hyphenateUzbek(text).replaceAll('\u00AD', '-');

test('Apostroflar oʻ, gʻ va tutuq belgisiga aylanadi', () => {
  assert.equal(fixUzbek("O'zbekiston bo‘yicha ma’no, tog`, g’oya, san'at"), 'Oʻzbekiston boʻyicha maʼno, togʻ, gʻoya, sanʼat');
  assert.equal(fixUzbek('“odil sudlov” va ‘tarozi’'), '“odil sudlov” va ‘tarozi’');
  assert.equal(fixUzbek("‘blog’ va 'video' bo'limi"), '‘blog’ va \'video\' boʻlimi');
});

test('Uzun soʻzlar boʻgʻindan boʻlinadi, sh, ch, oʻ, gʻ va tutuq belgisi butun qoladi', () => {
  const words = [
    'hu-quq-shu-nos-lik',
    'de-mok-ra-tik',
    'mus-tah-kam-lash',
    'ins-ti-tut-si-o-nal',
    'taʼ-min-lash-ning',
    'sanʼ-at-shu-nos',
    'toʻq-na-shu-vi-ning',
    'elekt-ron',
  ];
  for (const word of words) assert.equal(split(word.replaceAll('-', '')), word);
});

test('Bitta harf yolgʻiz qolmaydi, qisqa soʻz va noaniq “ng” boʻlinmaydi', () => {
  assert.equal(split('sud qonun amalga aloqa'), 'sud qo-nun amal-ga alo-qa');
  assert.equal(split('abadiy mudofaa aʼzolari'), 'aba-diy mu-do-faa aʼzo-la-ri');
  assert.equal(split('uchun ushbu hokimiyat'), 'uchun ush-bu ho-ki-mi-yat');
  assert.equal(split('yangilik'), 'yangi-lik');
});

const HEAD = '---\ntitle: Sinov: yangi model\ncategory: Sinov\nauthor: Muallif\ndate: 2026-12-24\n';

/** Vite o'rniga plagin to'g'ridan-to'g'ri chaqiriladi: build rejimi, o'zbekcha maqola */
async function transform(part, source) {
  const context = { error: (message) => { throw new Error(message); } };
  const code = await blogPosts().transform.call(context, source, `/src/posts/uz/sinov.md?${part}`);
  return JSON.parse(code.replace('export default ', ''));
}

test('Fayl boshi: ikki nuqtali sarlavha qoʻshtirnoqsiz ham, rasm maʼlumotlari bilan ham oʻqiladi', () => {
  assert.deepEqual(readFields('title: Sud tizimi: yangi model\ndraft: true\nphoto:\n  src: /a.webp\n  alt: Haykal: tarozi'), {
    title: 'Sud tizimi: yangi model',
    draft: true,
    photo: { src: '/a.webp', alt: 'Haykal: tarozi' },
  });
  assert.throws(() => readFields('title: "yopilmagan'));
});

test('Maqola maʼlumotlari: sarlavha, qisqa matn, rasm muallifi; qoralama va xato fayl', async () => {
  const credit = "photo:\n  credit: 'Photo by Jane via <a href=\"https://example.com\">Commons</a>'\n";
  const post = await transform('meta', `${HEAD}${credit}---\n![rasm](https://example.com/a.jpg)\n\nBirinchi o'zbekcha gap.\n`);
  assert.equal(post.title, 'Sinov: yangi model');
  assert.equal(post.excerpt, 'Birinchi oʻzbekcha gap.');
  assert.equal(post.photoCredit, 'Jane via <a target="_blank" rel="noopener noreferrer" href="https://example.com">Commons</a>');
  assert.equal(await transform('meta', `${HEAD}draft: true\n---\nMatn\n`), null);
  await assert.rejects(transform('meta', '---\ntitle: Sinov\n---\nMatn\n'), /category/);
});

test('Maqola matni: bitta h1 qoladi, begona rasm tushib qoladi, jadval suriladi, tashqi havola yangi oynada', async () => {
  const html = await transform(
    'body',
    `${HEAD}---\n# Bosh\n\n![rasm](https://example.com/a.jpg)\n\n[sayt](https://example.com) va [ichki](/blog)\n\n| a | b |\n| - | - |\n| 1 | 2 |\n\n\`o'zgaruvchi\`\n`,
  );
  assert.match(html, /^<h2>Bosh<\/h2>/);
  assert.doesNotMatch(html, /<img|<figure/);
  assert.match(html, /<a target="_blank" rel="noopener noreferrer" href="https:\/\/example\.com">sayt<\/a> va <a href="\/blog">/);
  assert.match(html, /<div class="article-table" tabindex="0"><table>/);
  assert.match(html, /<code>o&#39;zgaruvchi<\/code>/);
});
