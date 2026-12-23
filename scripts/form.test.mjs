// Aloqa formasi: tayyor matn Telegram va pochta havolasiga buzilmasdan tushishini tekshiradi.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { email, emailDraftUrl, telegramDraftUrl } from '../src/data/shared.ts';

const text = 'Assalomu alaykum! Men Oʻgʻiloy.\n\nDoʻkon uchun sayt & bot kerak? 100% #tez';

test('Telegram havolasi matnni to‘liq saqlaydi', () => {
  const url = new URL(telegramDraftUrl(text));
  assert.equal(url.origin + url.pathname, 'https://t.me/mruzmetov');
  assert.equal(url.searchParams.get('text'), text);
});

test('Email havolasi mavzu va matnni to‘liq saqlaydi', () => {
  const url = new URL(emailDraftUrl('Yangi loyiha: A&B', text));
  assert.equal(url.protocol + url.pathname, `mailto:${email}`);
  assert.equal(url.searchParams.get('subject'), 'Yangi loyiha: A&B');
  assert.equal(url.searchParams.get('body'), text);
});

for (const page of ['index.html', 'en/index.html']) {
  test(`${page}: forma JavaScript'siz ham Telegramga olib boradi`, () => {
    const html = readFileSync(new URL(`../dist/${page}`, import.meta.url), 'utf8');
    const form = html.match(/<form[\s\S]*?<\/form>/)?.[0] ?? '';
    assert.match(form, /action="https:\/\/t\.me\/mruzmetov"/);
    for (const name of ['name', 'text']) {
      const id = form.match(new RegExp(`<(?:input|textarea)[^>]*\\bid="([^"]+)"[^>]*\\bname="${name}"|<(?:input|textarea)[^>]*\\bname="${name}"[^>]*\\bid="([^"]+)"`));
      assert.ok(id, `${name} maydoni topilmadi`);
      assert.ok(form.includes(`for="${id[1] ?? id[2]}"`), `${name} maydonining yorlig'i yo'q`);
    }
  });
}
