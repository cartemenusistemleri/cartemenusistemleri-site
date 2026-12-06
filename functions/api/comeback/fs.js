// COMEBACK. — FatSecret vekili (ABD besin verisi). Anahtarlar yalnız sunucuda; içerik hiçbir yere yazılmaz.
//   GET /api/comeback/fs?durum=1                → { acik, kimlik }   (anahtar değeri dönmez; giriş gerekmez)
//   GET /api/comeback/fs?ara=greek+yogurt       → { liste: [gida], atif }      (giriş gerekli)
//   GET /api/comeback/fs?id=33691               → { gida, atif }
//   GET /api/comeback/fs?barkod=016000275287    → { gida, atif } | 404
//   gida: { fid, ad, marka, tur: 'marka'|'genel', porsiyon: [{ sid, ad, gram, birim, k, p, kh, y, lif, seker, varsayilan }] }
// Saklama kuralı: istemci yalnız fid ve sid değerlerini kalıcı tutabilir; ad ve besin değerleri en çok 24 saat (bkz. fs-ortak.js).
// Ortam değişkenleri (Cloudflare, Batu girer): FATSECRET_CLIENT_ID + FATSECRET_CONSUMER_SECRET (OAuth 1.0) ya da FATSECRET_CLIENT_SECRET (OAuth 2.0).
import { ATIF, ayarli, kimlikTuru, ara, getirGida, barkodBul, gtin13 } from './fs-ortak.js';

const json = (v, d = 200, onbellek = 0) => new Response(JSON.stringify(v), { status: d, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': onbellek ? 'private, max-age=' + onbellek : 'no-store' } });
const hata = (m, d, ek) => json(Object.assign({ hata: m }, ek || {}), d);
const ozet = async (s) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))).map((b) => b.toString(16).padStart(2, '0')).join('');
async function kimDir(db, req) {
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)cb_oturum=([A-Za-z0-9_-]+)/); if (!m) return null;
  const s = await db.prepare('SELECT k.id, o.bitis FROM oturumlar o JOIN kullanicilar k ON k.id = o.kullanici_id WHERE o.token_hash = ?').bind(await ozet(m[1])).first();
  return s && s.bitis > Date.now() ? { id: s.id } : null;
}
// kullanıcı başına saatte en çok n istek (anahtar kötüye kullanılmasın, fatsecret'e makul hacim gitsin)
async function sinir(db, anahtar, n, pencereSn) {
  const simdi = Date.now();
  const r = await db.prepare('INSERT INTO giris_deneme (anahtar, sayi, bitis) VALUES (?1, 1, ?2) ON CONFLICT(anahtar) DO UPDATE SET sayi = CASE WHEN bitis <= ?3 THEN 1 ELSE sayi + 1 END, bitis = CASE WHEN bitis <= ?3 THEN ?2 ELSE bitis END RETURNING sayi')
    .bind(anahtar, simdi + pencereSn * 1000, simdi).first();
  return !!r && r.sayi <= n;
}

export async function onRequestGet(ctx) {
  const { env, request } = ctx; const u = new URL(request.url); const s = u.searchParams;
  if (s.get('durum')) { const b = (v) => { const t = String(v || ''); return t ? { uzunluk: t.trim().length, bosluk: t !== t.trim(), onaltilik: /^[0-9a-f]+$/i.test(t.trim()) } : null; }; return json({ acik: ayarli(env), kimlik: kimlikTuru(env), bicim: { kimlik: b(env.FATSECRET_CLIENT_ID), gizli: b(env.FATSECRET_CONSUMER_SECRET) } }); }
  if (!ayarli(env)) return hata('Bu besin kaynağı henüz açık değil.', 503, { acik: false });
  const db = env.COMEBACK_DB; if (!db) return hata('Kapalı.', 503);
  const kim = await kimDir(db, request); if (!kim) return hata('Giriş yapılmamış.', 401);
  if (!(await sinir(db, 'fs:' + kim.id, 240, 3600))) return hata('Çok sık arama yaptın. Biraz sonra tekrar dene.', 429);
  const getir = ctx.fsGetir || fetch;   // sınamada sahte ağ
  try {
    const id = (s.get('id') || '').replace(/\D/g, '').slice(0, 12);
    if (id) { const gida = await getirGida(env, id, getir); return gida ? json({ gida, atif: ATIF }, 200, 3600) : hata('Besin bulunamadı.', 404); }
    if (s.get('barkod')) {
      const kod = gtin13(s.get('barkod')); if (!kod) return hata('Geçersiz barkod.', 400);
      const gida = await barkodBul(env, kod, getir); return gida ? json({ gida, atif: ATIF }, 200, 3600) : hata('Bu barkodla ürün bulunamadı.', 404);
    }
    const q = (s.get('ara') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    if (q.length < 2) return hata('En az iki harf yaz.', 400);
    return json({ liste: await ara(env, q, getir), atif: ATIF }, 200, 3600);
  } catch (e) {
    // 21: izinli olmayan IP (OAuth 2.0) · 13/14: jeton ya da kapsam · 5/8: anahtar ya da imza · 11/12: sınır
    // 503: Cloudflare 502 yanıtını kendi hata sayfasıyla değiştiriyor, gövdedeki kod kayboluyordu. ayrinti: fatsecret'in hata iletisi (anahtar içermez)
    return hata('Besin kaynağına şu an ulaşılamıyor.', 503, { kod: e && e.kod !== undefined ? e.kod : 'ag', ayrinti: e && e.ayrinti !== undefined ? String(e.ayrinti).slice(0, 120) : String((e && e.message) || '').slice(0, 120) });
  }
}
