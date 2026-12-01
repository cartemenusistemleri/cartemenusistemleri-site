// Takvim. — kişisel takvim, görevler ve listeler (cartemenusistemleri.com.tr/takvim).
// Faith. ve Grind. ile aynı yapı: istemci şifreden PBKDF2 ile 64 haneli bir anahtar türetir ve
// x-takvim-key başlığıyla gönderir. Burada yalnızca anahtarın SHA-256'sı saklanır;
// şifre de anahtar da veritabanına yazılmaz.
// Tek kişilik: tabloda bir hesap varsa yeni hesap açılamaz.
//   GET  /api/takvim                        → { ok, v, data } | 404
//   PUT  /api/takvim  (x-takvim-create: 1)  → yeni hesap; hesap varsa 409/403
//   PUT  /api/takvim  body { v, data }      → v eşleşirse yazar; eşleşmezse 409 + güncel veri
// Veri: D1 carte-istatistik (env.ISTATISTIK), tablo takvim. data = { S, E, T, L }.

const H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const json = (b, s) => new Response(JSON.stringify(b), { status: s || 200, headers: H });
const MAX = 1900000;

async function sha(t) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return Array.from(new Uint8Array(d), x => x.toString(16).padStart(2, '0')).join('');
}
export async function kimlik(request) {
  const k = (request.headers.get('x-takvim-key') || '').trim();
  if (!/^[a-f0-9]{64}$/.test(k)) return null;
  return sha('takvim:' + k);
}
export async function tablo(env) {
  const db = env.ISTATISTIK;
  if (!db) return null;
  await db.prepare('CREATE TABLE IF NOT EXISTS takvim (id TEXT PRIMARY KEY, data TEXT NOT NULL, v INTEGER NOT NULL, guncel INTEGER NOT NULL)').run();
  return db;
}
const nesne = x => typeof x === 'object' && x !== null && !Array.isArray(x);

export async function onRequestGet({ request, env }) {
  const id = await kimlik(request);
  if (!id) return json({ ok: false, error: 'Anahtar geçersiz' }, 400);
  const db = await tablo(env);
  if (!db) return json({ ok: false, error: 'Veritabanı bağlı değil' }, 503);
  const r = await db.prepare('SELECT data, v FROM takvim WHERE id = ?1').bind(id).first();
  if (!r) return json({ ok: false, error: 'Hesap bulunamadı' }, 404);
  return json({ ok: true, v: r.v, data: JSON.parse(r.data) });
}

export async function onRequestPut({ request, env }) {
  const id = await kimlik(request);
  if (!id) return json({ ok: false, error: 'Anahtar geçersiz' }, 400);
  const db = await tablo(env);
  if (!db) return json({ ok: false, error: 'Veritabanı bağlı değil' }, 503);
  const txt = await request.text();
  if (txt.length > MAX) return json({ ok: false, error: 'Kayıt çok büyük' }, 413);
  let b;
  try { b = JSON.parse(txt); } catch (e) { return json({ ok: false, error: 'Geçersiz istek' }, 400); }
  const d = b && b.data;
  if (!nesne(d) || !nesne(d.S) || !nesne(d.E) || !nesne(d.T) || !nesne(d.L)) {
    return json({ ok: false, error: 'Geçersiz veri' }, 400);
  }
  const data = JSON.stringify({ S: d.S, E: d.E, T: d.T, L: d.L });
  const now = Date.now();

  if (request.headers.get('x-takvim-create') === '1') {
    const n = await db.prepare('SELECT COUNT(*) AS n FROM takvim').first();
    if (n && n.n > 0) {
      const mine = await db.prepare('SELECT 1 FROM takvim WHERE id = ?1').bind(id).first();
      return mine
        ? json({ ok: false, error: 'Bu şifreyle hesap zaten var. "Giriş yap"ı kullan.' }, 409)
        : json({ ok: false, error: 'Bu uygulamada zaten bir hesap var; yalnızca o hesapla giriş yapılabilir.' }, 403);
    }
    const r = await db.prepare('INSERT INTO takvim (id, data, v, guncel) VALUES (?1, ?2, 1, ?3) ON CONFLICT(id) DO NOTHING').bind(id, data, now).run();
    if (!r.meta || !r.meta.changes) return json({ ok: false, error: 'Bu şifreyle hesap zaten var' }, 409);
    return json({ ok: true, v: 1 });
  }

  const v = parseInt(b.v, 10) || 0;
  const r = await db.prepare('UPDATE takvim SET data = ?2, v = v + 1, guncel = ?3 WHERE id = ?1 AND v = ?4').bind(id, data, now, v).run();
  if (r.meta && r.meta.changes) return json({ ok: true, v: v + 1 });
  const cur = await db.prepare('SELECT data, v FROM takvim WHERE id = ?1').bind(id).first();
  if (!cur) return json({ ok: false, error: 'Hesap bulunamadı' }, 404);
  return json({ ok: false, conflict: true, v: cur.v, data: JSON.parse(cur.data) }, 409);
}
