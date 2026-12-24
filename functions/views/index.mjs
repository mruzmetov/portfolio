/**
 * Maqolalarning ko'rishlar soni. Neon Function: baza yonida ishlaydi, DATABASE_URL ni Neon o'zi beradi.
 * Saytdagi manzili — /api/views (vercel.json, rewrites). Chaqiradigan joy — src/hooks/useViews.ts.
 *
 *   GET  /api/views              -> {"<slug>": 12, ...}
 *   POST /api/views?slug=<slug>  -> shu maqolaga bitta ko'rish qo'shadi, javobi xuddi shunday
 *
 * Jadval: create table post_views (slug text primary key, views integer not null default 0);
 */

/** Neon'ning HTTP orqali SQL manzili (@neondatabase/serverless ham shundan foydalanadi) */
async function sql(query, params = []) {
  const connection = process.env.DATABASE_URL;
  const host = new URL(connection).hostname.replace(/^[^.]+/, 'api');
  const response = await fetch(`https://${host}/sql`, {
    method: 'POST',
    headers: { 'Neon-Connection-String': connection },
    body: JSON.stringify({ query, params }),
  });
  if (!response.ok) throw new Error(`SQL ${response.status}: ${await response.text()}`);
  return (await response.json()).rows;
}

const handler = {
  async fetch(request) {
    if (request.method === 'POST') {
      const slug = new URL(request.url).searchParams.get('slug') ?? '';
      if (!/^[a-z0-9-]{1,100}$/.test(slug)) return new Response(null, { status: 400 });

      // Qidiruv robotlari o'quvchi emas
      if (!/bot|crawl|spider/i.test(request.headers.get('user-agent') ?? '')) {
        await sql(
          'insert into post_views (slug, views) values ($1, 1) on conflict (slug) do update set views = post_views.views + 1',
          [slug],
        );
      }
    }

    // limit: kimdir yo'q slug'larni yuborib jadvalni to'ldirsa ham, javob kattalashib ketmaydi
    const rows = await sql('select slug, views from post_views order by views desc limit 1000');
    const views = Object.fromEntries(rows.map((row) => [row.slug, Number(row.views)]));
    return Response.json(views, { headers: { 'cache-control': 'no-store' } });
  },
};

export default handler;
