// COMEBACK. — FatSecret Platform API yardımcıları (ortak modül; uç değildir).
// Koşullar (platform.fatsecret.com/terms, 3 Aralık 2026'da okundu) kodu şöyle bağlar:
//   1.5  İçerik en geç 24 saatte silinir ya da yeniden istenir. Kalıcı saklanabilenler yalnız food_id ve serving_id.
//        → Bu modül hiçbir şeyi veritabanına yazmaz; yanıtlar en çok 1 saat, yalnız isteyen cihazda önbelleklenir.
//   1.3  İçeriğin göründüğü her yerde kaynak belirtilir (değiştirilmeden): ATIF.
//   1.7  İçerik beslenme ya da sağlık tavsiyesi üretmek için kullanılmaz → yapay zekâ uçlarına verilmez.
// Kimlik: OAuth 1.0 imzalı istek (IP kısıtı yok; Cloudflare'in çıkış adresi sabit olmadığı için asıl yol bu),
//         yoksa OAuth 2.0 (yalnız fatsecret hesabında izinli IP aralığı tanımlıysa çalışır).

export const ATIF = { yazi: 'Powered by fatsecret Platform API', adres: 'https://platform.fatsecret.com', kosullar: 'https://platform.fatsecret.com/terms' };
const UC = 'https://platform.fatsecret.com/rest/server.api';

// RFC 3986 yüzde kodlaması (OAuth 1.0 imzası bunu ister)
export const kodla = (s) => encodeURIComponent(String(s)).replace(/[!*'()]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

// OAuth 1.0 HMAC-SHA1 imzası. params: istek + oauth parametreleri (oauth_signature hariç). Dönüş: base64 imza.
export async function imzala(yontem, adres, params, tuketiciGizli, belirtecGizli = '') {
  const sirali = Object.keys(params).map((k) => [kodla(k), kodla(params[k])]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
  const taban = yontem.toUpperCase() + '&' + kodla(adres) + '&' + kodla(sirali.map((x) => x[0] + '=' + x[1]).join('&'));
  const anahtar = await crypto.subtle.importKey('raw', new TextEncoder().encode(kodla(tuketiciGizli) + '&' + kodla(belirtecGizli)), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const imza = new Uint8Array(await crypto.subtle.sign('HMAC', anahtar, new TextEncoder().encode(taban)));
  let s = ''; for (const b of imza) s += String.fromCharCode(b);
  return btoa(s);
}

export const ayarli = (env) => !!(env && env.FATSECRET_CLIENT_ID && (env.FATSECRET_CONSUMER_SECRET || env.FATSECRET_CLIENT_SECRET));
export const kimlikTuru = (env) => (!ayarli(env) ? 'yok' : env.FATSECRET_CONSUMER_SECRET ? 'oauth1' : 'oauth2');

let jeton = null;   // OAuth 2.0 erişim jetonu (yalnız bellek; süresi dolunca yenilenir)
async function jetonAl(env, getir) {
  if (jeton && jeton.bitis > Date.now() + 60000) return jeton.deger;
  const r = await getir('https://oauth.fatsecret.com/connect/token', { method: 'POST', headers: { authorization: 'Basic ' + btoa(env.FATSECRET_CLIENT_ID + ':' + env.FATSECRET_CLIENT_SECRET), 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials&scope=' + kodla('premier barcode') });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw Object.assign(new Error('fatsecret jeton'), { kod: 'jeton', ayrinti: j.error || r.status });
  jeton = { deger: j.access_token, bitis: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
  return jeton.deger;
}

// yöntem çağrısı: { method: 'foods.search.v6', ... } → JSON. Hata: Error { kod: fatsecret hata kodu }
export async function cagir(env, params, getir = fetch) {
  // panelden yapıştırırken baştaki ya da sondaki boşluk ve satır sonu imzayı bozar; kırpılır
  env = Object.assign({}, env, { FATSECRET_CLIENT_ID: String(env.FATSECRET_CLIENT_ID || '').trim(), FATSECRET_CONSUMER_SECRET: env.FATSECRET_CONSUMER_SECRET ? String(env.FATSECRET_CONSUMER_SECRET).trim() : env.FATSECRET_CONSUMER_SECRET, FATSECRET_CLIENT_SECRET: env.FATSECRET_CLIENT_SECRET ? String(env.FATSECRET_CLIENT_SECRET).trim() : env.FATSECRET_CLIENT_SECRET });
  const p = Object.assign({ format: 'json' }, params); let r;
  if (env.FATSECRET_CONSUMER_SECRET) {
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(12))).map((b) => b.toString(16).padStart(2, '0')).join('');
    Object.assign(p, { oauth_consumer_key: env.FATSECRET_CLIENT_ID, oauth_signature_method: 'HMAC-SHA1', oauth_timestamp: String(Math.floor(Date.now() / 1000)), oauth_nonce: nonce, oauth_version: '1.0' });
    p.oauth_signature = await imzala('POST', UC, p, env.FATSECRET_CONSUMER_SECRET);
    r = await getir(UC, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: Object.keys(p).map((k) => kodla(k) + '=' + kodla(p[k])).join('&') });
  } else {
    r = await getir(UC, { method: 'POST', headers: { authorization: 'Bearer ' + (await jetonAl(env, getir)), 'content-type': 'application/x-www-form-urlencoded' }, body: Object.keys(p).map((k) => kodla(k) + '=' + kodla(p[k])).join('&') });
  }
  const j = await r.json().catch(() => null);
  if (!j) throw Object.assign(new Error('fatsecret yanıt'), { kod: 'yanit', ayrinti: r.status });
  if (j.error) throw Object.assign(new Error('fatsecret hata'), { kod: Number(j.error.code) || 0, ayrinti: String(j.error.message || '').slice(0, 120) });
  return j;
}

const dizi = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);
const sayi = (v) => { const x = Number(v); return isFinite(x) && x >= 0 ? Math.round(x * 10) / 10 : 0; };

// fatsecret food nesnesi → uygulamanın biçimi. Porsiyonlar olduğu gibi (porsiyon başına değerler); 100 g karşılığı hesaplanabiliyorsa eklenir.
export function duzenle(f) {
  if (!f || !f.food_id) return null;
  const porsiyon = dizi(f.servings && f.servings.serving).map((s) => {
    const k = Number(s.calories); if (!isFinite(k)) return null;
    const mik = Number(s.metric_serving_amount); const birim = String(s.metric_serving_unit || '').toLowerCase();
    return { sid: String(s.serving_id || ''), ad: String(s.serving_description || '').slice(0, 60), gram: isFinite(mik) && mik > 0 && (birim === 'g' || birim === 'ml') ? Math.round(mik * 10) / 10 : 0, birim: birim === 'ml' ? 'ml' : 'g',
      k: Math.round(k), p: sayi(s.protein), kh: sayi(s.carbohydrate), y: sayi(s.fat), lif: sayi(s.fiber), seker: sayi(s.sugar), varsayilan: String(s.is_default) === '1' };
  }).filter((x) => x && x.sid);
  if (!porsiyon.length) return null;
  return { fid: String(f.food_id), ad: String(f.food_name || '').slice(0, 80), marka: String(f.brand_name || '').slice(0, 40), tur: String(f.food_type || '').toLowerCase() === 'brand' ? 'marka' : 'genel', porsiyon };
}

// barkod → 13 haneli GTIN (UPC-A başına 0; EAN-8 başına 5 sıfır). Geçersizse ''.
export function gtin13(kod) {
  const s = String(kod || '').replace(/\D/g, '');
  if (s.length === 13) return s; if (s.length === 12) return '0' + s; if (s.length === 8) return '00000' + s; if (s.length === 14 && s[0] === '0') return s.slice(1);
  return '';
}

export async function ara(env, q, getir) {
  const j = await cagir(env, { method: 'foods.search.v6', search_expression: q, max_results: '20', flag_default_serving: 'true' }, getir);
  return dizi(j.foods_search && j.foods_search.results && j.foods_search.results.food).map(duzenle).filter(Boolean);
}
export async function getirGida(env, fid, getir) {
  let j;
  try { j = await cagir(env, { method: 'food.get.v6', food_id: fid, flag_default_serving: 'true' }, getir); }
  catch (e) { if (e.kod !== 10) throw e; j = await cagir(env, { method: 'food.get.v5', food_id: fid, flag_default_serving: 'true' }, getir); }   // 10: bilinmeyen yöntem
  return duzenle(j.food);
}
export async function barkodBul(env, kod, getir) {
  try { const j = await cagir(env, { method: 'food.find_id_for_barcode.v3', barcode: kod, flag_default_serving: 'true' }, getir); return duzenle(j.food); }
  catch (e) { if (e.kod === 211) return null; throw e; }   // 211: ürün bulunamadı
}
