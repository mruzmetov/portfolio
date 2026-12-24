// Maqola matnini tayyorlash: apostroflar va o'zbekcha bo'g'in ko'chirish.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fixUzbek, hyphenateUzbek } from './posts.ts';

const split = (text) => hyphenateUzbek(text).replaceAll('\u00AD', '-');

test('Apostroflar oʻ, gʻ va tutuq belgisiga aylanadi', () => {
  assert.equal(fixUzbek("O'zbekiston bo‘yicha ma’no, tog`, g’oya, san'at"), 'Oʻzbekiston boʻyicha maʼno, togʻ, gʻoya, sanʼat');
  assert.equal(fixUzbek('“odil sudlov” va ‘tarozi’'), '“odil sudlov” va ‘tarozi’');
});

test('Uzun soʻzlar boʻgʻindan boʻlinadi, sh, ch, oʻ, gʻ va tutuq belgisi butun qoladi', () => {
  const words = [
    'huquq-shu-nos-lik',
    'demok-ra-tik',
    'mus-tah-kam-lash',
    'ins-ti-tut-si-o-nal',
    'taʼ-min-lash-ning',
    'sanʼ-at-shu-nos',
    'toʻq-na-shu-vi-ning',
    'elekt-ron',
  ];
  for (const word of words) assert.equal(split(word.replaceAll('-', '')), word);
});

test('Qisqa soʻz va noaniq “ng” boʻlinmaydi, qator boshida kamida ikki, oxirida uch harf qoladi', () => {
  assert.equal(split('sud qonun amalga aloqa'), 'sud qonun amal-ga aloqa');
  assert.equal(split('hokimiyat'), 'hoki-mi-yat');
  assert.equal(split('yangilik'), 'yangi-lik');
});
