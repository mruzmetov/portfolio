// Ko'rishlar hisoblagichi (functions/views): qachon sanaydi, qachon sanamaydi. Neon o'rnida — oddiy ro'yxat.
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import handler from '../functions/views/index.mjs';

process.env.DATABASE_URL = 'postgresql://user:parol@ep-sinov-pooler.eu-central-1.aws.neon.tech/neondb';
let table;

beforeEach(() => {
  table = { 'birinchi-maqola': 4 };
});

globalThis.fetch = async (url, { body }) => {
  assert.equal(url, 'https://api.eu-central-1.aws.neon.tech/sql');
  const { query, params } = JSON.parse(body);
  if (query.startsWith('insert')) table[params[0]] = (table[params[0]] ?? 0) + 1;
  return Response.json({ rows: Object.entries(table).map(([slug, views]) => ({ slug, views })) });
};

const call = (method, query = '', userAgent = 'Mozilla/5.0') =>
  handler.fetch(new Request(`https://ruzmetov.uz/api/views${query}`, { method, headers: { 'user-agent': userAgent } }));

test('GET hech narsa qo‘shmasdan sonlarni qaytaradi', async () => {
  const response = await call('GET', '?slug=birinchi-maqola');
  assert.deepEqual(await response.json(), { 'birinchi-maqola': 4 });
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

test('POST bitta ko‘rish qo‘shadi, yangi maqola 1 dan boshlanadi', async () => {
  assert.deepEqual(await (await call('POST', '?slug=birinchi-maqola')).json(), { 'birinchi-maqola': 5 });
  assert.deepEqual(await (await call('POST', '?slug=yangi')).json(), { 'birinchi-maqola': 5, yangi: 1 });
});

test('Qidiruv roboti sanalmaydi', async () => {
  const response = await call('POST', '?slug=birinchi-maqola', 'Mozilla/5.0 (compatible; Googlebot/2.1)');
  assert.deepEqual(await response.json(), { 'birinchi-maqola': 4 });
});

test('Noto‘g‘ri slug rad etiladi', async () => {
  for (const query of ['', '?slug=', '?slug=../x', '?slug=BOSH', `?slug=${'a'.repeat(101)}`]) {
    assert.equal((await call('POST', query)).status, 400, query);
  }
  assert.deepEqual(table, { 'birinchi-maqola': 4 });
});
