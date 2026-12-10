// COMEBACK. — hesap ve veri eşitleme
import { gmailGonder } from '../../eposta.js';
import { AI_KULLANIM_SQL } from '../ai-ortak.js';
import { isimHata } from '../suzgec.js';
//   POST /api/comeback/hesap/basvuru { ad, eposta, sifre, yetiskin, riza, saglikRiza, kaynak, json } → beta başvurusu (hesap + profil; onaylanınca giriş)
//   POST /api/comeback/hesap/kayit   { ad, eposta, sifre, yetiskin, riza, saglikRiza }
//   POST /api/comeback/hesap/sil     { sifre, neden? }  → hesap ve bütün kayıtlar kalıcı silinir (neden isimsiz görüş olarak kalır)
//   POST /api/comeback/hesap/sifre-degistir { eski, yeni } → şifre değişir, diğer oturumlar kapanır, eski adrese haber gider
//   POST /api/comeback/hesap/eposta-degistir { sifre, eposta } → yeni adrese 60 dk geçerli onay bağlantısı gider
//   POST /api/comeback/hesap/eposta-onay { token } → e-posta değişir (girişsiz de olur), eski adrese haber gider
//   POST /api/comeback/hesap/gorus   { tur, metin, ekran }  (girişsiz de olur)
//   POST /api/comeback/hesap/bekleme { ad, eposta, hedef, kaynak }  → kapalı beta bekleme listesi
//   POST /api/comeback/hesap/hata    { mesaj, yer, ekran, surum }  → istemci hata kaydı
//   POST ai-onay { onay } → yapay zekâ veri aktarımı onayı (ver / geri al)
//   GET|POST hoca-basvuru → hoca olmak için belge başvurusu (en az 2. kademe antrenörlük belgesi, spor bilimleri diploması ya da tanınmış sertifika)
//   POST sil-web { eposta, sifre, neden } → uygulama olmadan, web sayfasından hesap silme (Google Play şartı)
//   Yönetim (rol admin): GET yonetim/hoca-basvurular · GET yonetim/hoca-belge/<id> · POST yonetim/hoca-karar { id, karar, neden } · GET yonetim/ai · GET yonetim/kullanicilar?q=
//   Yönetim (rol admin): GET yonetim/ozet · GET yonetim/bekleme · POST yonetim/onay { eposta, durum } · GET yonetim/gorusler · GET yonetim/hatalar · GET yonetim/premium · POST yonetim/premium { eposta (ya da kullanıcı adı), gun (gün, -1 süresiz, 0 kaldır), neden }
//   Yönetim (rol admin): GET yonetim/hareket · POST yonetim/hareket { id, karar: 'onay'|'takma'|'red', veri? } · POST yonetim/hareket-kaldir { id }
//   POST hareket-talep { tur: 'yeni'|'ad', id, veri } → kullanıcının eklediği hareket ya da verdiği ad incelemeye düşer · GET hareket-ortak (girişsiz) → onaylanan hareketler ve arama adları
//   POST /api/comeback/hesap/giris   { eposta, sifre }
//   POST /api/comeback/hesap/cikis
//   POST /api/comeback/hesap/sifre-unuttum { eposta }        → (hesap varsa) 30 dk geçerli tek kullanımlık bağlantı e-postayla gider; cevap hep aynı
//   POST /api/comeback/hesap/sifre-yenile  { token, sifre }  → şifre değişir, bütün oturumlar kapanır, yeni oturum açılır
//   GET  /api/comeback/hesap/ben     → { kullanici }  (kadi = kullanıcı adı)
//   POST /api/comeback/hesap/kullanici-adi { ad } → { kadi }
//   GET  /api/comeback/hesap/veri    → { json, guncelleme }
//   PUT  /api/comeback/hesap/veri    { json, guncelleme }
// Veritabanı: D1 bağlaması COMEBACK_DB (tablolar: kullanicilar, oturumlar, veriler, giris_deneme)
// Şifreler PBKDF2-SHA256 (100.000 tur, kullanıcıya özel tuz); oturum çerezi HttpOnly, veritabanında yalnızca özeti tutulur.

const CEREZ = 'cb_oturum';
const OTURUM_SN = 60 * 60 * 24 * 30;
const TUR = 100000;

const json = (veri, durum = 200, ek = {}) => new Response(JSON.stringify(veri), {
  status: durum, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, ek)
});
const hata = (m, d) => json({ hata: m }, d);

const enc = new TextEncoder();
const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
const rastgele = (n) => { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; };
const b64url = (a) => btoa(String.fromCharCode.apply(null, a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ozet = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function sifreHash(sifre, tuzHex) {
  const tuz = new Uint8Array(tuzHex.match(/../g).map((h) => parseInt(h, 16)));
  const anahtar = await crypto.subtle.importKey('raw', enc.encode(sifre), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: tuz, iterations: TUR }, anahtar, 256));
}
function esit(a, b) { // sabit süreli karşılaştırma
  if (a.length !== b.length) return false;
  let f = 0; for (let i = 0; i < a.length; i++) f |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return f === 0;
}
function cerezOku(req) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(new RegExp('(?:^|;\\s*)' + CEREZ + '=([A-Za-z0-9_-]+)'));
  return m ? m[1] : null;
}
// Mağaza uygulaması (iOS/Android) isteklerini telefonun kendi HTTP katmanından gönderir ve 'x-cb-uygulama' başlığını ekler.
// O istemcide çerez tarayıcıda değil telefonun çerez kutusunda durur; farklı adresli uygulama sayfası yüzünden düşmesin diye SameSite=None.
// Web'den gelen girişler eskisi gibi SameSite=Lax.
const yerelIstemci = (r) => !!(r && /^(ios|android)$/.test(r.headers.get('x-cb-uygulama') || ''));
const cerezYaz = (token, sn, r) => CEREZ + '=' + token + '; Path=/; HttpOnly; Secure; SameSite=' + (yerelIstemci(r) ? 'None' : 'Lax') + '; Max-Age=' + sn;

async function oturumAc(db, kullaniciId) {
  const token = b64url(rastgele(32));
  const simdi = Date.now();
  await db.prepare('INSERT INTO oturumlar (token_hash, kullanici_id, bitis, olusturma) VALUES (?, ?, ?, ?)')
    .bind(await ozet(token), kullaniciId, simdi + OTURUM_SN * 1000, simdi).run();
  return token;
}
async function kimDir(db, req) {
  const token = cerezOku(req); if (!token) return null;
  const s = await db.prepare('SELECT k.id, k.ad, k.eposta, k.rol, k.kullanici_adi, k.foto_v, o.bitis FROM oturumlar o JOIN kullanicilar k ON k.id = o.kullanici_id WHERE o.token_hash = ?')
    .bind(await ozet(token)).first();
  if (!s || s.bitis < Date.now()) return null;
  return { id: s.id, ad: s.ad, eposta: s.eposta, rol: s.rol, kadi: s.kullanici_adi || null, foto: s.foto_v || 0 };
}
// basit sınır: anahtar başına pencere içinde en fazla n deneme
// tek ifadede artır-ve-oku: aynı anda gelen istekler sınırı aşamaz
async function sinir(db, R, anahtar, n, pencereSn) {
  const simdi = Date.now();
  const r = await db.prepare('INSERT INTO giris_deneme (anahtar, sayi, bitis) VALUES (?1, 1, ?2) ON CONFLICT(anahtar) DO UPDATE SET sayi = CASE WHEN bitis <= ?3 THEN 1 ELSE sayi + 1 END, bitis = CASE WHEN bitis <= ?3 THEN ?2 ELSE bitis END RETURNING sayi')
    .bind(anahtar, simdi + pencereSn * 1000, simdi).first();
  const ok = !!r && r.sayi <= n;
  if (!ok && R) { const b = await db.prepare('SELECT bitis FROM giris_deneme WHERE anahtar = ?').bind(anahtar).first(); R.s = { limit: n, pencere: pencereSn, yenilenme: b ? b.bitis : simdi }; }
  return ok;
}
// başka siteden gelen çerezli yazma isteklerini reddet (SameSite'a ek savunma)
function yabanciKaynak(req) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return false;
  const o = req.headers.get('origin'); if (!o) return false;
  try { return new URL(o).host !== new URL(req.url).host; } catch (e) { return true; }
}
// Tanıtım sitesi ayrı bir yerden (comebackglobal.com) sunulursa bekleme formu buraya başka kökenden gelir.
// Yalnız bu uç, yalnız bu kökenler; çerez kabul edilmez (credentials başlığı yok), yanıtta kişisel bilgi dönmez.
const SITE_KOKEN = ['https://comebackglobal.com', 'https://www.comebackglobal.com'];
function siteKoken(req, params) {
  const yol = (Array.isArray(params && params.yol) ? params.yol : [params && params.yol]).filter(Boolean).join('/');
  const o = req.headers.get('origin');
  return yol === 'bekleme' && SITE_KOKEN.indexOf(o) >= 0 ? o : '';
}
async function govde(req) {
  if ((req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase() !== 'application/json') return null;
  try { return await req.json(); } catch (e) { return null; }
}
// Bir kullanıcıya ait BÜTÜN kişisel kayıtları silen adımlar (hesap silme + demo silme aynı listeyi kullanır).
// Aydınlatma metnindeki "bütün kayıtların kalıcı olarak silinir" sözünü karşılar; geride yetim satır bırakmaz.
// gorusler ve ai_oy isimsizleştirilir (geliştirme için saklanır), gerisi tamamen silinir.
function hesapSilAdimlari(db, id) {
  return [
    db.prepare('DELETE FROM bekleme WHERE eposta = (SELECT eposta FROM kullanicilar WHERE id = ?)').bind(id),
    db.prepare('DELETE FROM uyelik WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM veriler WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM antrenman_gecmis WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM etkinlik_katilim WHERE kullanici_id = ? OR etkinlik_id IN (SELECT id FROM etkinlik WHERE kullanici_id = ?)').bind(id, id),
    db.prepare('DELETE FROM etkinlik WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM arkadas WHERE a = ? OR b = ?').bind(id, id),
    db.prepare('DELETE FROM yorum WHERE kullanici_id = ? OR gonderi_id IN (SELECT id FROM gonderi WHERE kullanici_id = ?)').bind(id, id),
    db.prepare('DELETE FROM dm WHERE a = ? OR b = ?').bind(id, id),
    db.prepare('DELETE FROM rapor WHERE eden = ? OR hedef_kullanici = ?').bind(id, id),
    db.prepare('DELETE FROM ceza WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM saygi WHERE kullanici_id = ? OR gonderi_id IN (SELECT id FROM gonderi WHERE kullanici_id = ?)').bind(id, id),
    db.prepare('DELETE FROM gonderi_gorsel WHERE gonderi_id IN (SELECT id FROM gonderi WHERE kullanici_id = ?)').bind(id),
    db.prepare('DELETE FROM gonderi WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM grup_durt WHERE kime = ? OR kimden = ?').bind(id, id),
    db.prepare('DELETE FROM grup_uye WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM grup WHERE id NOT IN (SELECT grup_id FROM grup_uye)'),
    db.prepare('UPDATE grup SET sahip = (SELECT kullanici_id FROM grup_uye WHERE grup_id = grup.id ORDER BY zaman LIMIT 1) WHERE sahip = ?').bind(id),
    db.prepare('DELETE FROM paylasim WHERE gonderen_id = ? OR alici_id = ?').bind(id, id),
    db.prepare('DELETE FROM skor WHERE kullanici_id = ?').bind(id),
    db.prepare('UPDATE ai_oy SET kullanici_id = NULL WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM jam_uye WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM mesajlar WHERE koc_id = ? OR ogrenci_id = ?').bind(id, id),
    db.prepare('DELETE FROM hoca_ogrenci WHERE koc_id = ? OR ogrenci_id = ?').bind(id, id),
    db.prepare('DELETE FROM hoca_kod WHERE koc_id = ?').bind(id),
    db.prepare('DELETE FROM atanan WHERE koc_id = ? OR ogrenci_id = ?').bind(id, id),
    db.prepare('DELETE FROM cevaplar WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM cevaplar WHERE konu_id IN (SELECT id FROM konular WHERE kullanici_id = ?)').bind(id),
    db.prepare('DELETE FROM konular WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM katilim WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM engel WHERE kullanici_id = ? OR engellenen_id = ?').bind(id, id),
    db.prepare('DELETE FROM sikayet WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM sablonlar WHERE koc_id = ?').bind(id),
    db.prepare('UPDATE gorusler SET kullanici_id = NULL WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM oturumlar WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM sifre_sifirla WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM eposta_degis WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM hatirlat WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM hoca_basvuru WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM ai_kullanim WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM hareket_talep WHERE kullanici_id = ?').bind(id),
    db.prepare('DELETE FROM kullanicilar WHERE id = ?').bind(id)
  ];
}
/* ---------- üyelik: askı, mazeret, Comeback ----------
   30 gün antrenman kaydı yoksa üyelik askıya alınır (veri durur; yapay zekâ ve topluluk kapanır).
   Ara vermeden önce mazeret: yılda en çok 2 kez, her biri en çok 14 gün; süre askı tarihine eklenir.
   Askıdan dönüş: Comeback'e başla, 7 gün içinde 2 antrenman yap, her şey açılır. Yönetici, koç ve demo muaf. */
const ASKI_GUN = 30, UYARI_GUN = 7, MAZERET_MAKS = 14, MAZERET_YIL = 2, CB_HEDEF = 2, CB_PENCERE = 7;
const MAZERET_TUR = { sakatlik: 'Sakatlık', hastalik: 'Hastalık', tatil: 'Tatil / seyahat', yogunluk: 'Sınav ya da iş yoğunluğu', diger: 'Başka bir neden' };
const MUAF = new Set(['admin', 'koc', 'demo']);
const bugunTR = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
const gunEkle = (t, n) => new Date(Date.parse(t + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const gunFark = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
const jsonOku = (s, v) => { try { const o = JSON.parse(s); return o == null ? v : o; } catch (e) { return v; } };
// isim, kullanıcı adı ve biyografi süzgeci (küfür, hakaret, resmi hesap taklidi) ortak modülde: ../suzgec.js
const ILETISIM_H = /((\+?90|0)?[\s.-]?5\d{2}[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}|\bTR\s?\d{2}(\s?\d{4}){5}\s?\d{2}\b|[^\s@]+@[^\s@]+\.[a-z]{2,})/i;
let uyelikHazir = false;
async function uyelikTablo(db) {
  if (uyelikHazir) return;
  await db.prepare('CREATE TABLE IF NOT EXISTS uyelik (kullanici_id TEXT PRIMARY KEY, son TEXT, tarihler TEXT, uzatma INTEGER NOT NULL DEFAULT 0, mazeret_bitis TEXT, mazeret_tur TEXT, mazeretler TEXT, askida TEXT, cb_bas TEXT, cb_soz INTEGER, guncelleme INTEGER)').run();
  // antrenman geçmişi: gün başına bir satır, o günün seansları set set (aylık/yıllık rapor da buradan okur)
  await db.prepare('CREATE TABLE IF NOT EXISTS etkinlik (id TEXT PRIMARY KEY, kullanici_id TEXT NOT NULL, brans TEXT NOT NULL, baslik TEXT NOT NULL, yer TEXT NOT NULL, zaman INTEGER NOT NULL, kontenjan INTEGER, aciklama TEXT, olusturma INTEGER NOT NULL, iptal INTEGER NOT NULL DEFAULT 0)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS etkinlik_katilim (etkinlik_id TEXT NOT NULL, kullanici_id TEXT NOT NULL, zaman INTEGER NOT NULL, PRIMARY KEY (etkinlik_id, kullanici_id))').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS antrenman_gecmis (kullanici_id TEXT NOT NULL, tarih TEXT NOT NULL, json TEXT NOT NULL, zaman INTEGER NOT NULL, PRIMARY KEY (kullanici_id, tarih))').run();
  // açık profil (23 Kasım): biyografi, ilgi alanları, öne çıkan rozet, unvan (kurucu/ekip; koç rolden gelir)
  // Grind (29 Kasım): yorum ve arkadaş mesajı tabloları hesap silmeden önce de var olsun (topluluk da kurar)
  await db.prepare('CREATE TABLE IF NOT EXISTS yorum (id INTEGER PRIMARY KEY AUTOINCREMENT, gonderi_id INTEGER NOT NULL, kullanici_id TEXT NOT NULL, metin TEXT NOT NULL, zaman INTEGER NOT NULL, gizli INTEGER NOT NULL DEFAULT 0)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS rapor (id INTEGER PRIMARY KEY AUTOINCREMENT, tur TEXT NOT NULL, eden TEXT NOT NULL, hedef_kullanici TEXT NOT NULL, neden TEXT, kanit TEXT, zaman INTEGER NOT NULL, durum TEXT NOT NULL DEFAULT \'acik\')').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS ceza (id INTEGER PRIMARY KEY AUTOINCREMENT, kullanici_id TEXT NOT NULL, tur TEXT NOT NULL, bitis INTEGER, neden TEXT, zaman INTEGER NOT NULL, goruldu INTEGER NOT NULL DEFAULT 0)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS dm (a TEXT NOT NULL, b TEXT NOT NULL, gonderen_id TEXT NOT NULL, metin TEXT NOT NULL, zaman INTEGER NOT NULL, okundu INTEGER NOT NULL DEFAULT 0)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS eposta_degis (token_hash TEXT PRIMARY KEY, kullanici_id TEXT NOT NULL, yeni TEXT NOT NULL, bitis INTEGER NOT NULL, olusturma INTEGER NOT NULL)').run();
  // hoca belge başvurusu (1 Aralık): belge görseli yalnızca karar verilene kadar tutulur, sonra silinir
  await db.prepare('CREATE TABLE IF NOT EXISTS hoca_basvuru (id INTEGER PRIMARY KEY AUTOINCREMENT, kullanici_id TEXT NOT NULL, tur TEXT NOT NULL, brans TEXT, kademe TEXT, kurum TEXT, belge_no TEXT, belge_ad TEXT, gorsel TEXT, durum TEXT NOT NULL DEFAULT \'bekliyor\', neden TEXT, zaman INTEGER NOT NULL, karar_zaman INTEGER)').run();
  await db.prepare(AI_KULLANIM_SQL).run();
  // kullanıcı hareketleri (10 Aralık): talep kullanıcıya bağlı (hesap silmede gider); onaylanan hareket ve arama adı ortak içeriktir, kimseye bağlı değil
  await db.prepare("CREATE TABLE IF NOT EXISTS hareket_talep (id INTEGER PRIMARY KEY AUTOINCREMENT, kullanici_id TEXT NOT NULL, tur TEXT NOT NULL, hareket_id TEXT NOT NULL, veri TEXT NOT NULL, durum TEXT NOT NULL DEFAULT 'bekliyor', zaman INTEGER NOT NULL, karar_zaman INTEGER)").run();
  await db.prepare('CREATE TABLE IF NOT EXISTS hareket_ortak (id TEXT PRIMARY KEY, veri TEXT NOT NULL, zaman INTEGER NOT NULL)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS hareket_takma (hareket_id TEXT NOT NULL, ad TEXT NOT NULL, zaman INTEGER NOT NULL, PRIMARY KEY (hareket_id, ad))').run();
  for (const kol of ['bio TEXT', 'ilgi TEXT', 'vitrin TEXT', 'unvan TEXT', 'acik TEXT', 'kosul_onay INTEGER', 'hoca_belge TEXT', 'ai_onay INTEGER', 'premium_bitis INTEGER', 'premium_not TEXT']) { try { await db.prepare('ALTER TABLE kullanicilar ADD COLUMN ' + kol).run(); } catch (e) { /* zaten var */ } }
  uyelikHazir = true;
}
const HOSGELDIN_GUN = 14;
function uyelikDurum(u, bugun) {
  const tarihler = jsonOku(u.tarihler, []);
  const mazeretler = jsonOku(u.mazeretler, []);
  const yil = bugun.slice(0, 4);
  const o = { durum: 'aktif', son: u.son, sonTarih: gunEkle(u.son, ASKI_GUN + (u.uzatma || 0)), mazeretHak: Math.max(0, MAZERET_YIL - mazeretler.filter((x) => String(x.bas || '').slice(0, 4) === yil).length), mazeretMaks: MAZERET_MAKS };
  o.kalan = gunFark(bugun, o.sonTarih);
  if (u.askida) {
    o.durum = 'askida'; o.askidaBas = u.askida;
    if (u.cb_bas) {
      const bitis = gunEkle(u.cb_bas, CB_PENCERE - 1);
      o.comeback = { bas: u.cb_bas, bitis, hedef: CB_HEDEF, soz: u.cb_soz || CB_HEDEF, yapilan: tarihler.filter((t) => t >= u.cb_bas && t <= bitis).length, kalan: gunFark(bugun, bitis) };
      if (o.comeback.kalan >= 0) o.durum = 'comeback';
    }
    return o;
  }
  if (u.mazeret_bitis && u.mazeret_bitis >= bugun) { o.durum = 'mazeret'; o.mazeret = { tur: u.mazeret_tur, ad: MAZERET_TUR[u.mazeret_tur] || 'Mazeret', bitis: u.mazeret_bitis }; return o; }
  if (o.kalan < 0) o.durum = 'askiya-gec';
  else if (o.kalan <= UYARI_GUN) o.durum = 'uyari';
  return o;
}
async function uyelikSatir(db, kim) {
  let u = await db.prepare('SELECT * FROM uyelik WHERE kullanici_id = ?').bind(kim.id).first();
  if (!u) { // ilk kez: süre bugünden başlar; yeni üyeye ilk antrenmana kadar HOSGELDIN_GUN ek süre (ilk antrenmanla sıfırlanır)
    const b = bugunTR();
    await db.prepare('INSERT OR IGNORE INTO uyelik (kullanici_id, son, tarihler, uzatma, guncelleme) VALUES (?, ?, ?, ?, ?)').bind(kim.id, b, '[]', HOSGELDIN_GUN, Date.now()).run();
    u = { kullanici_id: kim.id, son: b, tarihler: '[]', uzatma: HOSGELDIN_GUN };
  }
  return u;
}
async function uyelikOku(db, kim) {
  if (MUAF.has(kim.rol) || kim.rol === 'aday') return { durum: 'muaf' };
  const u = await uyelikSatir(db, kim); const bugun = bugunTR();
  let o = uyelikDurum(u, bugun);
  if (o.durum === 'askiya-gec') {
    await db.prepare('UPDATE uyelik SET askida = ?, cb_bas = NULL, guncelleme = ? WHERE kullanici_id = ? AND askida IS NULL').bind(bugun, Date.now(), kim.id).run();
    u.askida = bugun; u.cb_bas = null; o = uyelikDurum(u, bugun);
  } else if (o.durum === 'askida' && u.cb_bas) { // süresi geçen Comeback yeniden başlatılabilsin
    await db.prepare('UPDATE uyelik SET cb_bas = NULL WHERE kullanici_id = ? AND cb_bas = ?').bind(kim.id, u.cb_bas).run();
    u.cb_bas = null; o = uyelikDurum(u, bugun); o.comebackKacti = true;
  }
  return o;
}
// eşitlenen veriden antrenman günlerini çıkar; son antrenman ilerlerse mazeret uzatması biter; Comeback hedefi tutunca askı kalkar
async function uyelikIsle(db, kim, veri) {
  if (MUAF.has(kim.rol) || kim.rol === 'aday') return { durum: 'muaf' };
  const u = await uyelikSatir(db, kim); const bugun = bugunTR(); const yarin = gunEkle(bugun, 1);
  const gl = veri && typeof veri.gunluk === 'object' && veri.gunluk ? veri.gunluk : {};
  const yeni = Object.keys(gl).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && k <= yarin && gl[k] && gl[k].antrenman).sort().slice(-60);
  const eski = jsonOku(u.tarihler, []);
  const tarihler = Array.from(new Set(eski.concat(yeni))).sort().slice(-60);
  const enSon = tarihler.length ? tarihler[tarihler.length - 1] : null;
  const ilerledi = enSon && enSon > (u.son || '');
  const son = ilerledi ? enSon : u.son;
  let askida = u.askida, cbBas = u.cb_bas;
  if (askida && cbBas) {
    const bitis = gunEkle(cbBas, CB_PENCERE - 1);
    if (tarihler.filter((t) => t >= cbBas && t <= bitis).length >= CB_HEDEF) { askida = null; cbBas = null; }
  }
  const donus = !!u.askida && !askida;
  await db.prepare('UPDATE uyelik SET son = ?, tarihler = ?, uzatma = ?, askida = ?, cb_bas = ?, cb_soz = CASE WHEN ? IS NULL THEN NULL ELSE cb_soz END, guncelleme = ? WHERE kullanici_id = ?')
    .bind(son, JSON.stringify(tarihler), ilerledi || donus ? 0 : (u.uzatma || 0), askida, cbBas, cbBas, Date.now(), kim.id).run();
  const o = await uyelikOku(db, kim); if (donus) o.dondu = true;
  return o;
}
const OLAYLAR = new Set(['antrenman_bitti', 'ogun_foto', 'ogun_barkod', 'ogun_liste', 'ogun_elle', 'koc_mesaj', 'program_ozel', 'program_yorum', 'kurulum', 'su', 'paylas', 'off_gun', 'program_paylas', 'program_al', 'program_kur', 'antrenman_his', 'takviye', 'siralama', 'jam', 'bplan', 'gun_degis', 'haftaplan', 'kisa', 'giris_afis', 'giris_wa', 'giris_ig', 'giris_qr', 'gidisat', 'istatistik']);
// Hesap güvenliği bildirimi (şifre / e-posta değişti). Gönderilemezse işlem yine tamamlanır.
async function bilgiPostasi(env, kime, ad0, konu, metin) {
  try {
    const ad = String(ad0 || '').replace(/[<>&"]/g, '');
    const html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#16161A">' +
      '<p style="font-size:26px;font-weight:900;letter-spacing:-1px;margin:0 0 20px">COMEBACK<span style="color:#2E4BFF">.</span></p>' +
      '<p style="font-size:16px;line-height:1.5">Merhaba ' + ad + ',</p><p style="font-size:16px;line-height:1.5">' + String(metin).replace(/[<>&]/g, '') + '</p></div>';
    await gmailGonder(env, { to: kime, subject: konu, html, text: 'Merhaba ' + ad + ',\n\n' + metin + '\n\nCOMEBACK.', name: 'COMEBACK.' });
  } catch (e) { /* bildirim gitmese de işlem tamam */ }
}
// Belgesi doğrulanmamış eski hocalara süre (1 Aralık 2026 kararı: 30 gün)
const HOCA_SON_GUN = '2027-01-01';
// Yapay zekâ fiyatı (milyon jeton başına $, girdi/çıktı). COMEBACK_AI_FIYAT ortam değişkeniyle JSON olarak değiştirilebilir: {"model":[girdi,cikti]}
const AI_FIYAT = { 'claude-haiku-5-5': [0.10, 0.50] };
function aiFiyat(env, model) {
  let ek = {}; try { ek = JSON.parse(env.COMEBACK_AI_FIYAT || '{}') || {}; } catch (e) { /* bozuk */ }
  const t = Object.assign({}, AI_FIYAT, ek); const m = String(model || '');
  const k = Object.keys(t).sort((a, b) => b.length - a.length).find((x) => m === x || m.indexOf(x) === 0);
  return k ? t[k] : null;
}
// kullanıcı hareketi: istemcideki biçimin aynısı (comeback/app.js → heTam); burada yalnızca süzülür
const HE_KAS = ['gogus', 'sirt_kanat', 'sirt_orta', 'omuz_on', 'omuz_yan', 'omuz_arka', 'rotator', 'biceps', 'triceps', 'onkol', 'on_bacak', 'arka_bacak', 'kalca', 'kalca_yan', 'adduktor', 'baldir', 'karin', 'yan_karin', 'bel', 'boyun', 'trapez', 'kardiyo', 'esneme'];
const HE_EKIP = ['barbell', 'dambil', 'kablo', 'makine', 'bench', 'barfiks', 'paralel', 'kutu', 'bant', 'kettlebell', 'top', 'alan', 'vucut'];
const HE_ID = /^u_[a-z0-9]{6,16}$/;
const heYazi = (v, n) => String(v || '').replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
function heSuz(v, id) {
  const ad = heYazi(v && v.ad, 40); if (ad.length < 2) return null;
  if (isimHata(ad) === 'Bu ifade kullanılamaz.') return null;
  const kas = HE_KAS.indexOf(v.kas) >= 0 ? v.kas : null; if (!kas) return null;
  const ekipman = (Array.isArray(v.ekipman) ? v.ekipman : []).filter((e, i, a) => HE_EKIP.indexOf(e) >= 0 && a.indexOf(e) === i).slice(0, 4);
  const ipucu = heYazi(v.ipucu, 200); if (ipucu && isimHata(ipucu) === 'Bu ifade kullanılamaz.') return null;
  return { id, ad, kas, ekipman: ekipman.length ? ekipman : ['vucut'], birim: ['tekrar', 'sn', 'dk'].indexOf(v.birim) >= 0 ? v.birim : 'tekrar', ipucu };
}
const EPOSTA = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

async function onRequestIc(ctx, R) {
  const { request: req, env, params } = ctx;
  const db = env.COMEBACK_DB;
  if (!db) return hata('Hesap sistemi şu an kapalı.', 503);
  const yol = (Array.isArray(params.yol) ? params.yol : [params.yol]).filter(Boolean).join('/');
  const ip = req.headers.get('cf-connecting-ip') || 'yok';
  const m = req.method;
  if (yabanciKaynak(req) && !siteKoken(req, params)) return hata('İzin verilmeyen kaynak.', 403);

  try {
    await uyelikTablo(db);
    // Kayıt: hesap + profil tek seferde. Normal uygulamada (COMEBACK_KAYIT=acik) hesap doğrudan açılır ve oturum başlar.
    // Değişken yokken (bu adresteki deneme dönemi) onay gelene kadar rol 'aday' kalır; onaylanınca aynı şifreyle girilir, profil hazırdır.
    const kayitAcik = env.COMEBACK_KAYIT === 'acik';
    if (yol === 'basvuru' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const ad = String(g.ad || '').trim().replace(/[<>]/g, '').slice(0, 40);
      if (isimHata(ad, false)) return hata('Bu isim kullanılamaz. Gerçek adını yaz.', 400);
      const eposta = String(g.eposta || '').trim().toLowerCase();
      const sifre = String(g.sifre || '');
      const kisa = (v, n) => String(v || '').trim().replace(/[<>]/g, '').slice(0, n);
      if (ad.length < 2) return hata('Adını yaz.', 400);
      if (!EPOSTA.test(eposta)) return hata('Geçerli bir e-posta adresi yaz.', 400);
      if (sifre.length < 8 || sifre.length > 200) return hata('Şifre en az 8 karakter olmalı.', 400);
      if (g.yetiskin !== true) return hata('COMEBACK. 18 yaş ve üstü içindir.', 400);
      if (g.riza !== true) return hata('Verilerinin hesabında saklanması için onay kutusunu işaretle.', 400);
      if (g.saglikRiza !== true) return hata('Sağlık verilerin için açık rıza kutusunu işaretle.', 400);
      if (g.kosul !== true) return hata('Kullanım koşullarını kabul etmen gerekiyor.', 400);
      if (typeof g.json !== 'string' || g.json.length > 200000) return hata('Profil bilgilerin eksik.', 400);
      let st; try { st = JSON.parse(g.json); } catch (e) { return hata('Profil bilgilerin eksik.', 400); }
      if (!st || !st.profil || !st.program) return hata('Profil bilgilerin eksik.', 400);
      if (!(await sinir(db, R, 'basvuru:' + ip, 5, 3600))) return hata('Çok fazla deneme yapıldı. Bir saat sonra tekrar dene.', 429);
      const var_ = await db.prepare('SELECT id, rol FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
      if (var_) return hata(var_.rol === 'aday' ? 'Bu e-postayla başvurun zaten alındı. Onaylanınca giriş yapabilirsin.' : 'Bu e-postayla zaten bir hesap var. Giriş yap.', 409);
      const simdi = Date.now();
      await db.prepare('INSERT OR IGNORE INTO bekleme (eposta, ad, hedef, kaynak, durum, zaman) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(eposta, ad, kisa(st.profil.hedef, 40), kisa(g.kaynak, 60), 'bekliyor', simdi).run();
      await db.prepare('UPDATE bekleme SET ad = ?, kaynak = COALESCE(NULLIF(?, \'\'), kaynak) WHERE eposta = ?').bind(ad, kisa(g.kaynak, 60), eposta).run();
      const b = await db.prepare('SELECT durum FROM bekleme WHERE eposta = ?').bind(eposta).first();
      if (b && b.durum === 'reddedildi') return hata('Bu e-postayla yapılan başvuru şu an onaylanmadı.', 403);
      const onayli = kayitAcik || (b && b.durum === 'onayli');
      if (kayitAcik) await db.prepare("UPDATE bekleme SET durum = 'onayli', onay_zamani = ? WHERE eposta = ? AND durum = 'bekliyor'").bind(simdi, eposta).run();
      const id = crypto.randomUUID(); const tuz = hex(rastgele(16));
      await db.batch([
        db.prepare('INSERT INTO kullanicilar (id, eposta, ad, sifre_hash, tuz, rol, onay_zamani, saglik_onay, olusturma) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
          .bind(id, eposta, ad, await sifreHash(sifre, tuz), tuz, onayli ? 'uye' : 'aday', simdi, simdi, simdi),
        db.prepare('INSERT INTO veriler (kullanici_id, json, guncelleme) VALUES (?, ?, ?)').bind(id, g.json, simdi),
        db.prepare('UPDATE kullanicilar SET kosul_onay = ? WHERE id = ?').bind(simdi, id)
      ]);
      if (!onayli) {
        const s1 = await db.prepare("SELECT COUNT(*) n FROM bekleme WHERE durum = 'bekliyor' AND zaman <= (SELECT zaman FROM bekleme WHERE eposta = ?)").bind(eposta).first();
        const s2 = await db.prepare("SELECT COUNT(*) n FROM bekleme WHERE durum = 'bekliyor'").first();
        return json({ ok: true, durum: 'bekliyor', sira: s1 ? s1.n : null, toplam: s2 ? s2.n : null }, 201);
      }
      const token = await oturumAc(db, id);
      return json({ ok: true, durum: 'onayli', kullanici: { id, ad, eposta, rol: 'uye' } }, 201, { 'set-cookie': cerezYaz(token, OTURUM_SN, req) });
    }

    if (yol === 'kayit' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const ad = String(g.ad || '').trim().replace(/[<>]/g, '').slice(0, 40);
      if (isimHata(ad, false)) return hata('Bu isim kullanılamaz. Gerçek adını yaz.', 400);
      const eposta = String(g.eposta || '').trim().toLowerCase();
      const sifre = String(g.sifre || '');
      if (ad.length < 2) return hata('Adını yaz.', 400);
      if (!EPOSTA.test(eposta)) return hata('Geçerli bir e-posta adresi yaz.', 400);
      if (sifre.length < 8 || sifre.length > 200) return hata('Şifre en az 8 karakter olmalı.', 400);
      if (g.yetiskin !== true) return hata('COMEBACK. 18 yaş ve üstü içindir.', 400);
      if (g.riza !== true) return hata('Verilerinin hesabında saklanması için onay kutusunu işaretle.', 400);
      if (g.saglikRiza !== true) return hata('Sağlık verilerin için açık rıza kutusunu işaretle.', 400);
      if (g.kosul !== true) return hata('Kullanım koşullarını kabul etmen gerekiyor.', 400);
      if (!(await sinir(db, R, 'kayit:' + ip, 5, 3600))) return hata('Çok fazla deneme yapıldı. Bir saat sonra tekrar dene.', 429);
      const beta = await db.prepare('SELECT durum FROM bekleme WHERE eposta = ?').bind(eposta).first();
      if (kayitAcik && beta && beta.durum === 'reddedildi') return hata('Bu e-postayla kayıt şu an açılamıyor.', 403);
      if (!kayitAcik && (!beta || beta.durum !== 'onayli')) return json({ hata: beta ? 'Başvurun alındı, onaylanınca kayıt olabileceksin.' : 'Kayıt şu an sırayla açılıyor. Önce bekleme listesine katıl.', beta: beta ? 'bekliyor' : 'yok' }, 403);
      const var_ = await db.prepare('SELECT id FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
      if (var_) return hata('Bu e-postayla zaten bir hesap var. Giriş yapmayı dene.', 409);
      const id = crypto.randomUUID(); const tuz = hex(rastgele(16)); const simdi = Date.now();
      await db.prepare('INSERT INTO kullanicilar (id, eposta, ad, sifre_hash, tuz, rol, onay_zamani, saglik_onay, olusturma) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(id, eposta, ad, await sifreHash(sifre, tuz), tuz, 'uye', simdi, simdi, simdi).run();
      await db.prepare('UPDATE kullanicilar SET kosul_onay = ? WHERE id = ?').bind(simdi, id).run();
      const token = await oturumAc(db, id);
      return json({ kullanici: { id, ad, eposta, rol: 'uye' } }, 201, { 'set-cookie': cerezYaz(token, OTURUM_SN, req) });
    }

    // Web'den hesap silme: uygulamayı silmiş biri de hesabını ve bütün verisini kaldırabilsin (Google Play şartı)
    if (yol === 'sil-web' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const eposta = String(g.eposta || '').trim().toLowerCase(); const sifre = String(g.sifre || '');
      if (!(await sinir(db, R, 'silweb:' + ip, 5, 3600)) || !(await sinir(db, R, 'silweb-e:' + eposta, 5, 3600))) return hata('Çok fazla deneme. Bir saat sonra tekrar dene.', 429);
      const k = await db.prepare('SELECT id, rol, sifre_hash, tuz FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
      if (!k || !esit(await sifreHash(sifre, k.tuz), k.sifre_hash)) return hata('E-posta ya da şifre hatalı.', 401);
      if (k.rol === 'admin') return hata('Yönetici hesabı buradan silinmez.', 403);
      const neden = String(g.neden || '').trim().replace(/[<>]/g, '').slice(0, 600);
      if (neden) { try { await db.prepare('INSERT INTO gorusler (kullanici_id, tur, metin, ekran, cihaz, zaman) VALUES (NULL, ?, ?, ?, ?, ?)').bind('diger', 'Hesabını web\'den sildi · ' + neden, 'hesap-sil-web', '', Date.now()).run(); } catch (e) { /* görüş yazılamasa da silme sürer */ } }
      await db.batch(hesapSilAdimlari(db, k.id));
      return json({ ok: true }, 200, { 'set-cookie': cerezYaz('', 0, req) });
    }

    if (yol === 'giris' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const eposta = String(g.eposta || '').trim().toLowerCase(); const sifre = String(g.sifre || '');
      if (!(await sinir(db, R, 'giris:' + ip, 10, 900)) || !(await sinir(db, R, 'giris-e:' + eposta, 8, 900))) return hata('Çok fazla hatalı deneme. 15 dakika sonra tekrar dene.', 429);
      const k = await db.prepare('SELECT id, ad, eposta, rol, kullanici_adi, sifre_hash, tuz FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
      if (!k || !esit(await sifreHash(sifre, k.tuz), k.sifre_hash)) return hata('E-posta ya da şifre hatalı.', 401);
      if (k.rol === 'aday') {
        const b = await db.prepare('SELECT durum FROM bekleme WHERE eposta = ?').bind(eposta).first();
        if (!b || b.durum !== 'onayli') return json({ hata: b && b.durum === 'reddedildi' ? 'Başvurun şu an onaylanmadı.' : 'Başvurun inceleniyor. Onaylanınca bu e-posta ve şifreyle giriş yapabileceksin.', beta: 'bekliyor' }, 403);
        await db.prepare("UPDATE kullanicilar SET rol = 'uye' WHERE id = ? AND rol = 'aday'").bind(k.id).run(); k.rol = 'uye';
      }
      // kendi deneme sayacını sıfırla + süresi dolmuş sayaçları temizle (tablo sınırsız büyümesin)
      await db.prepare('DELETE FROM giris_deneme WHERE anahtar = ? OR bitis < ?').bind('giris-e:' + eposta, Date.now()).run();
      await db.prepare('DELETE FROM oturumlar WHERE kullanici_id = ? AND bitis < ?').bind(k.id, Date.now()).run();
      const token = await oturumAc(db, k.id);
      return json({ kullanici: { id: k.id, ad: k.ad, eposta: k.eposta, rol: k.rol, kadi: k.kullanici_adi || null } }, 200, { 'set-cookie': cerezYaz(token, OTURUM_SN, req) });
    }

    // Şifre sıfırlama: hesabın var olup olmadığı dışarıya sızmasın diye cevap her durumda aynı
    if (yol === 'sifre-unuttum' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const eposta = String(g.eposta || '').trim().toLowerCase();
      if (!EPOSTA.test(eposta)) return hata('Geçerli bir e-posta adresi yaz.', 400);
      if (!(await sinir(db, R, 'sifirla:' + ip, 5, 3600)) || !(await sinir(db, R, 'sifirla-e:' + eposta, 3, 3600))) return hata('Çok fazla istek yapıldı. Bir saat sonra tekrar dene.', 429);
      const tamam = json({ ok: true, mesaj: 'Bu e-postayla bir hesap varsa şifre yenileme bağlantısı gönderdik. Gelen kutunu ve gereksiz klasörünü kontrol et.' });
      const k = await db.prepare("SELECT id, ad, rol FROM kullanicilar WHERE eposta = ? AND rol != 'demo'").bind(eposta).first();
      if (!k) return tamam;
      const token = b64url(rastgele(32)); const simdi = Date.now();
      await db.batch([
        db.prepare('DELETE FROM sifre_sifirla WHERE kullanici_id = ? OR bitis < ?').bind(k.id, simdi),
        db.prepare('INSERT INTO sifre_sifirla (token_hash, kullanici_id, bitis, olusturma) VALUES (?, ?, ?, ?)').bind(await ozet(token), k.id, simdi + 30 * 60 * 1000, simdi)
      ]);
      const baglanti = new URL(req.url).origin + '/comeback/#/sifre/' + token;
      const ad = String(k.ad || '').replace(/[<>&"]/g, '');
      const html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#16161A">' +
        '<p style="font-size:26px;font-weight:900;letter-spacing:-1px;margin:0 0 20px">COMEBACK<span style="color:#2E4BFF">.</span></p>' +
        '<p style="font-size:16px;line-height:1.5">Merhaba ' + ad + ',</p><p style="font-size:16px;line-height:1.5">Şifreni yenilemek için aşağıdaki düğmeye dokun. Bağlantı 30 dakika geçerli ve tek kullanımlık.</p>' +
        '<p style="margin:24px 0"><a href="' + baglanti + '" style="display:inline-block;background:#2E4BFF;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:26px">Şifremi yenile</a></p>' +
        '<p style="font-size:13px;line-height:1.5;color:#6B6A66">Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin; şifren değişmez.</p></div>';
      const text = 'Merhaba ' + ad + ',\n\nŞifreni yenilemek için bu bağlantıyı aç (30 dakika geçerli, tek kullanımlık):\n' + baglanti + '\n\nBu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.\n\nCOMEBACK.';
      await gmailGonder(env, { to: eposta, subject: 'COMEBACK. şifre yenileme', html, text, name: 'COMEBACK.' });
      return tamam;
    }

    if (yol === 'sifre-yenile' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const token = String(g.token || ''); const sifre = String(g.sifre || '');
      if (!/^[A-Za-z0-9_-]{30,60}$/.test(token)) return hata('Bağlantı geçersiz. Yeni bir bağlantı iste.', 400);
      if (sifre.length < 8 || sifre.length > 200) return hata('Şifre en az 8 karakter olmalı.', 400);
      if (!(await sinir(db, R, 'yenile:' + ip, 6, 3600))) return hata('Çok fazla deneme yapıldı. Bir saat sonra tekrar dene.', 429);
      const th = await ozet(token);
      const t = await db.prepare('SELECT kullanici_id, bitis FROM sifre_sifirla WHERE token_hash = ?').bind(th).first();
      if (!t || t.bitis < Date.now()) return hata('Bağlantının süresi dolmuş ya da kullanılmış. Yeni bir bağlantı iste.', 400);
      const k = await db.prepare('SELECT id, ad, eposta, rol, kullanici_adi FROM kullanicilar WHERE id = ?').bind(t.kullanici_id).first();
      if (!k) return hata('Bağlantı geçersiz.', 400);
      const tuz = hex(rastgele(16));
      await db.batch([
        db.prepare('UPDATE kullanicilar SET sifre_hash = ?, tuz = ? WHERE id = ?').bind(await sifreHash(sifre, tuz), tuz, k.id),
        db.prepare('DELETE FROM sifre_sifirla WHERE kullanici_id = ?').bind(k.id),
        db.prepare('DELETE FROM oturumlar WHERE kullanici_id = ?').bind(k.id)
      ]);
      if (k.rol === 'aday') return json({ ok: true, durum: 'bekliyor' });
      const yeni = await oturumAc(db, k.id);
      return json({ ok: true, kullanici: { id: k.id, ad: k.ad, eposta: k.eposta, rol: k.rol, kadi: k.kullanici_adi || null } }, 200, { 'set-cookie': cerezYaz(yeni, OTURUM_SN, req) });
    }

    if (yol === 'cikis' && m === 'POST') {
      const token = cerezOku(req);
      if (token) await db.prepare('DELETE FROM oturumlar WHERE token_hash = ?').bind(await ozet(token)).run();
      return json({ ok: true }, 200, { 'set-cookie': cerezYaz('', 0, req) });
    }

    if (yol === 'bekleme' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const eposta = String(g.eposta || '').trim().toLowerCase();
      if (!EPOSTA.test(eposta)) return hata('Geçerli bir e-posta adresi yaz.', 400);
      if (!(await sinir(db, R, 'bekleme:' + ip, 5, 3600))) return hata('Çok fazla deneme yapıldı. Biraz sonra tekrar dene.', 429);
      const kisa = (v, n) => String(v || '').trim().replace(/[<>]/g, '').slice(0, n);
      await db.prepare('INSERT OR IGNORE INTO bekleme (eposta, ad, hedef, kaynak, durum, zaman) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(eposta, kisa(g.ad, 40), kisa(g.hedef, 40), kisa(g.kaynak, 60), 'bekliyor', Date.now()).run();
      const r = await db.prepare('SELECT durum, zaman FROM bekleme WHERE eposta = ?').bind(eposta).first();
      // sıra: senden önce başvurup hâlâ bekleyenler + sen; toplam: bekleyenler (kişisel bilgi dönmez, yalnızca sayı)
      let sira = null, toplam = null;
      if (r && r.durum === 'bekliyor') {
        const s1 = await db.prepare("SELECT COUNT(*) n FROM bekleme WHERE durum = 'bekliyor' AND zaman <= ?").bind(r.zaman).first();
        const s2 = await db.prepare("SELECT COUNT(*) n FROM bekleme WHERE durum = 'bekliyor'").first();
        sira = s1 ? s1.n : null; toplam = s2 ? s2.n : null;
      }
      return json({ ok: true, durum: r ? r.durum : 'bekliyor', sira, toplam }, 201);
    }

    // E-posta değişikliği onayı: bağlantıyı yeni adrese gelen kişi açar; giriş gerekmez
    if (yol === 'eposta-onay' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const token = String(g.token || '');
      if (!/^[A-Za-z0-9_-]{30,60}$/.test(token)) return hata('Bağlantı geçersiz.', 400);
      if (!(await sinir(db, R, 'eonay:' + ip, 10, 3600))) return hata('Çok fazla deneme yapıldı. Bir saat sonra tekrar dene.', 429);
      const t = await db.prepare('SELECT kullanici_id, yeni, bitis FROM eposta_degis WHERE token_hash = ?').bind(await ozet(token)).first();
      if (!t || t.bitis < Date.now()) return hata('Bağlantının süresi dolmuş ya da kullanılmış. Uygulamadan yeniden iste.', 400);
      const k = await db.prepare('SELECT id, ad, eposta FROM kullanicilar WHERE id = ?').bind(t.kullanici_id).first();
      if (!k) return hata('Bağlantı geçersiz.', 400);
      const dolu = await db.prepare('SELECT id FROM kullanicilar WHERE eposta = ? AND id != ?').bind(t.yeni, k.id).first();
      if (dolu) { await db.prepare('DELETE FROM eposta_degis WHERE kullanici_id = ?').bind(k.id).run(); return hata('Bu e-postayla başka bir hesap açılmış. Başka bir adres dene.', 409); }
      await db.batch([
        db.prepare('UPDATE kullanicilar SET eposta = ? WHERE id = ?').bind(t.yeni, k.id),
        db.prepare('UPDATE bekleme SET eposta = ? WHERE eposta = ? AND NOT EXISTS (SELECT 1 FROM bekleme WHERE eposta = ?)').bind(t.yeni, k.eposta, t.yeni),
        db.prepare('DELETE FROM eposta_degis WHERE kullanici_id = ?').bind(k.id),
        db.prepare('DELETE FROM sifre_sifirla WHERE kullanici_id = ?').bind(k.id)
      ]);
      await bilgiPostasi(env, k.eposta, k.ad, 'COMEBACK. e-posta adresin değişti', 'Hesabının e-posta adresi ' + t.yeni + ' olarak değiştirildi. Bunu sen yapmadıysan hemen bize uygulamadaki Görüş bildir ekranından yaz.');
      return json({ ok: true, eposta: t.yeni });
    }

    const kim = await kimDir(db, req);

    if (yol === 'olay' && m === 'POST') {
      // kişisel veri olmadan günlük özellik sayaçları
      const g = await govde(req); const olay = String((g && g.olay) || '');
      if (!/^[a-z_]{2,30}$/.test(olay) || !OLAYLAR.has(olay)) return hata('Geçersiz.', 400);
      if (!(await sinir(db, R, 'olay:' + (kim ? kim.id : ip), 120, 3600))) return json({ ok: true });
      await db.prepare('INSERT INTO sayac (gun, olay, adet) VALUES (?, ?, 1) ON CONFLICT(gun, olay) DO UPDATE SET adet = adet + 1').bind(new Date().toISOString().slice(0, 10), olay).run();
      return json({ ok: true });
    }

    if (yol === 'hata' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      if (!(await sinir(db, R, 'hata:' + (kim ? kim.id : ip), 20, 3600))) return json({ ok: true });
      const k = (v, n) => String(v || '').slice(0, n);
      await db.prepare('INSERT INTO hatalar (kullanici_id, mesaj, yer, ekran, surum, cihaz, zaman) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(kim ? kim.id : null, k(g.mesaj, 500), k(g.yer, 300), k(g.ekran, 60), k(g.surum, 20), k(req.headers.get('user-agent'), 200), Date.now()).run();
      return json({ ok: true }, 201);
    }

    if (yol.startsWith('yonetim/')) {
      if (!kim || kim.rol !== 'admin') return hata('Yetkin yok.', 403);
      const alt = yol.slice(8);
      const hafta = Date.now() - 7 * 864e5;
      if (alt === 'ozet' && m === 'GET') {
        const say = async (sql, ...b) => ((await db.prepare(sql).bind(...b).first()) || {}).n || 0;
        return json({
          kullanici: await say("SELECT COUNT(*) n FROM kullanicilar WHERE rol != 'aday'"),
          yeniKullanici: await say("SELECT COUNT(*) n FROM kullanicilar WHERE rol != 'aday' AND olusturma > ?", hafta),
          aktif: await say('SELECT COUNT(*) n FROM veriler WHERE guncelleme > ?', hafta),
          bekleyen: await say("SELECT COUNT(*) n FROM bekleme WHERE durum = 'bekliyor'"),
          onayli: await say("SELECT COUNT(*) n FROM bekleme WHERE durum = 'onayli'"),
          gorus: await say('SELECT COUNT(*) n FROM gorusler WHERE zaman > ?', hafta),
          hata: await say('SELECT COUNT(*) n FROM hatalar WHERE zaman > ?', hafta),
          hocaBasvuru: await say("SELECT COUNT(*) n FROM hoca_basvuru WHERE durum = 'bekliyor'"),
          hareketTalep: await say("SELECT COUNT(*) n FROM hareket_talep WHERE durum = 'bekliyor'"),
          // ikinci hafta dönüşü: 7–28 gün önce kayıt olanlardan, kayıttan 7 gün sonra hâlâ veri yazanlar
          donusAday: await say('SELECT COUNT(*) n FROM kullanicilar WHERE olusturma < ? AND olusturma > ?', hafta, Date.now() - 28 * 864e5),
          donus: await say('SELECT COUNT(*) n FROM kullanicilar k JOIN veriler v ON v.kullanici_id = k.id WHERE k.olusturma < ? AND k.olusturma > ? AND v.guncelleme > k.olusturma + 7 * 86400000', hafta, Date.now() - 28 * 864e5),
          olaylar: ((await db.prepare('SELECT olay, SUM(adet) adet FROM sayac WHERE gun >= ? GROUP BY olay ORDER BY adet DESC').bind(new Date(hafta).toISOString().slice(0, 10)).all()).results || []),
          aiOy: ((await db.prepare('SELECT tur, SUM(CASE WHEN oy > 0 THEN 1 ELSE 0 END) iyi, SUM(CASE WHEN oy < 0 THEN 1 ELSE 0 END) kotu FROM ai_oy WHERE zaman > ? GROUP BY tur').bind(Date.now() - 30 * 864e5).all()).results || []),
          aiKotu: ((await db.prepare('SELECT tur, ornek, zaman FROM ai_oy WHERE oy < 0 AND zaman > ? ORDER BY zaman DESC LIMIT 15').bind(Date.now() - 30 * 864e5).all()).results || [])
        });
      }
      if (alt === 'yedek' && m === 'GET') {
        // yönetici için tam dışa aktarma (şifre özetleri ve oturumlar hariç)
        const t = async (sql) => (await db.prepare(sql).all()).results || [];
        const veri = {
          zaman: new Date().toISOString(),
          kullanicilar: await t('SELECT id, eposta, ad, rol, onay_zamani, saglik_onay, olusturma FROM kullanicilar'),
          veriler: await t('SELECT kullanici_id, json, guncelleme FROM veriler'),
          bekleme: await t('SELECT * FROM bekleme'), gorusler: await t('SELECT * FROM gorusler'), sayac: await t('SELECT * FROM sayac'),
          sablonlar: await t('SELECT * FROM sablonlar')
        };
        return new Response(JSON.stringify(veri), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'content-disposition': 'attachment; filename="comeback-yedek-' + veri.zaman.slice(0, 10) + '.json"' } });
      }
      if (alt === 'bekleme' && m === 'GET') {
        const r = await db.prepare('SELECT b.eposta, b.ad, b.hedef, b.kaynak, b.durum, b.zaman, b.onay_zamani, (SELECT CASE WHEN k.rol = \'aday\' THEN 2 ELSE 1 END FROM kullanicilar k WHERE k.eposta = b.eposta) kayitli FROM bekleme b ORDER BY CASE b.durum WHEN \'bekliyor\' THEN 0 ELSE 1 END, b.zaman DESC LIMIT 500').all();
        return json({ liste: r.results || [] });
      }
      if (alt === 'onay' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        const eposta = String(g.eposta || '').trim().toLowerCase();
        const durum = ['onayli', 'bekliyor', 'reddedildi'].includes(g.durum) ? g.durum : null;
        if (!EPOSTA.test(eposta) || !durum) return hata('Geçersiz istek.', 400);
        const once = await db.prepare('SELECT durum, ad FROM bekleme WHERE eposta = ?').bind(eposta).first();
        await db.prepare('INSERT INTO bekleme (eposta, durum, zaman, onay_zamani) VALUES (?, ?, ?, ?) ON CONFLICT(eposta) DO UPDATE SET durum = excluded.durum, onay_zamani = excluded.onay_zamani')
          .bind(eposta, durum, Date.now(), durum === 'onayli' ? Date.now() : null).run();
        if (durum === 'onayli') await db.prepare("UPDATE kullanicilar SET rol = 'uye' WHERE eposta = ? AND rol = 'aday'").bind(eposta).run();
        // ilk kez onaylanınca haber ver: hesabı varsa giriş, yoksa kayıt bağlantısı
        if (durum === 'onayli' && (!once || once.durum !== 'onayli')) {
          const k = await db.prepare('SELECT ad FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
          const site = new URL(req.url).origin + '/comeback/#/' + (k ? 'giris' : 'kayit');
          await bilgiPostasi(env, eposta, (k && k.ad) || (once && once.ad) || '', 'COMEBACK. · içeridesin', 'Başvurun onaylandı. ' + (k ? 'Başvururken belirlediğin e-posta ve şifreyle giriş yapabilirsin: ' : 'Bu e-postayla hesabını oluşturabilirsin: ') + site + ' · Make the COMEBACK.');
        }
        return json({ ok: true });
      }
      // Premium hediye (yönetici atar). Mağaza satın alması gelince ikisi birlikte okunur; hediye olan satın almayı ezmez.
      if (alt === 'hareket' && m === 'GET') {
        const r = await db.prepare("SELECT t.id, t.tur, t.hareket_id, t.veri, t.zaman, k.ad, k.kullanici_adi FROM hareket_talep t LEFT JOIN kullanicilar k ON k.id = t.kullanici_id WHERE t.durum = 'bekliyor' ORDER BY t.zaman DESC LIMIT 200").all();
        const o = await db.prepare('SELECT id, veri, zaman FROM hareket_ortak ORDER BY zaman DESC LIMIT 300').all();
        const tk = await db.prepare('SELECT hareket_id, ad, zaman FROM hareket_takma ORDER BY zaman DESC LIMIT 300').all();
        return json({ liste: (r.results || []).map((x) => Object.assign(x, { veri: jsonOku(x.veri, {}) })), ortak: (o.results || []).map((x) => Object.assign(jsonOku(x.veri, {}), { zaman: x.zaman })), takma: tk.results || [] });
      }
      if (alt === 'hareket' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        const t = await db.prepare('SELECT * FROM hareket_talep WHERE id = ?').bind(Number(g.id) || 0).first();
        if (!t) return hata('Talep bulunamadı.', 404);
        const simdi = Date.now(); const karar = String(g.karar || '');
        if (karar === 'onay') {
          if (t.tur !== 'yeni') return hata('Bu talep hareket değil.', 400);
          const v = heSuz(Object.assign({}, jsonOku(t.veri, {}), g.veri || {}), t.hareket_id); if (!v || !HE_ID.test(t.hareket_id)) return hata('Hareket bilgisi eksik ya da uygunsuz.', 400);
          await db.batch([
            db.prepare('INSERT OR REPLACE INTO hareket_ortak (id, veri, zaman) VALUES (?, ?, ?)').bind(t.hareket_id, JSON.stringify(v), simdi),
            db.prepare("UPDATE hareket_talep SET durum = 'onay', karar_zaman = ? WHERE id = ?").bind(simdi, t.id)
          ]);
          return json({ ok: true, hareket: v });
        }
        if (karar === 'takma') {
          if (t.tur !== 'ad') return hata('Bu talep ad değil.', 400);
          const ad = heYazi((g.veri && g.veri.ad) || jsonOku(t.veri, {}).ad, 40); if (ad.length < 2) return hata('Ad eksik.', 400);
          await db.batch([
            db.prepare('INSERT OR IGNORE INTO hareket_takma (hareket_id, ad, zaman) VALUES (?, ?, ?)').bind(t.hareket_id, ad, simdi),
            db.prepare("UPDATE hareket_talep SET durum = 'onay', karar_zaman = ? WHERE id = ?").bind(simdi, t.id)
          ]);
          return json({ ok: true });
        }
        if (karar === 'red') { await db.prepare("UPDATE hareket_talep SET durum = 'red', karar_zaman = ? WHERE id = ?").bind(simdi, t.id).run(); return json({ ok: true }); }
        return hata('Geçersiz karar.', 400);
      }
      if (alt === 'hareket-kaldir' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        if (g.takma) await db.prepare('DELETE FROM hareket_takma WHERE hareket_id = ? AND ad = ?').bind(String(g.id || ''), String(g.takma)).run();
        else await db.prepare('DELETE FROM hareket_ortak WHERE id = ?').bind(String(g.id || '')).run();
        return json({ ok: true });
      }
      if (alt === 'premium' && m === 'GET') {
        const r = await db.prepare('SELECT ad, eposta, kullanici_adi, premium_bitis bitis, premium_not neden FROM kullanicilar WHERE premium_bitis > ? ORDER BY premium_bitis DESC LIMIT 200').bind(Date.now()).all();
        return json({ liste: (r.results || []).map((x) => Object.assign(x, { bitis: x.bitis >= PREMIUM_SURESIZ ? null : x.bitis })) });
      }
      if (alt === 'premium' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        const kimlik = String(g.eposta || '').trim().toLowerCase().replace(/^@/, '');
        if (!kimlik) return hata('E-posta ya da kullanıcı adı yaz.', 400);
        const k = await db.prepare('SELECT id, ad, eposta, premium_bitis FROM kullanicilar WHERE eposta = ? OR LOWER(kullanici_adi) = ?').bind(kimlik, kimlik).first();
        if (!k) return hata('Bu e-posta ya da kullanıcı adıyla hesap yok.', 404);
        const gun = Number(g.gun);
        if (gun === 0) { await db.prepare('UPDATE kullanicilar SET premium_bitis = NULL, premium_not = NULL WHERE id = ?').bind(k.id).run(); return json({ ok: true, kaldirildi: true, ad: k.ad }); }
        if (!(gun === -1 || (gun >= 1 && gun <= 3660))) return hata('Süre geçersiz.', 400);
        // süre, hâlâ süren hediyenin üstüne eklenir; süresiz -1
        const tab = k.premium_bitis && k.premium_bitis > Date.now() && k.premium_bitis < PREMIUM_SURESIZ ? k.premium_bitis : Date.now();
        const bitis = gun === -1 ? PREMIUM_SURESIZ : tab + gun * 864e5;
        await db.prepare('UPDATE kullanicilar SET premium_bitis = ?, premium_not = COALESCE(?, premium_not) WHERE id = ?').bind(bitis, String(g.neden || '').trim().slice(0, 80) || null, k.id).run();
        return json({ ok: true, ad: k.ad, eposta: k.eposta, bitis: gun === -1 ? null : bitis });
      }
      if (alt === 'rol' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        const eposta = String(g.eposta || '').trim().toLowerCase(); const rol = g.rol === 'koc' ? 'koc' : 'uye';
        const k = await db.prepare('SELECT id, rol FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
        if (!k) return hata('Bu e-postayla hesap yok. Önce hesap açmalı.', 404);
        if (k.rol === 'admin') return hata('Yönetici rolü değiştirilemez.', 400);
        await db.prepare('UPDATE kullanicilar SET rol = ? WHERE id = ?').bind(rol, k.id).run();
        return json({ ok: true, rol });
      }
      // Demo hesabı: Google Play / App Store incelemesi ya da yardım alınan geliştiriciler için. Şifreyi yönetici belirler.
      if (alt === 'demo' && m === 'GET') {
        const r = await db.prepare("SELECT k.ad, k.eposta, k.olusturma, (SELECT guncelleme FROM veriler v WHERE v.kullanici_id = k.id) son FROM kullanicilar k WHERE k.rol = 'demo' ORDER BY k.olusturma DESC").all();
        return json({ liste: r.results || [] });
      }
      if (alt === 'demo' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        const eposta = String(g.eposta || '').trim().toLowerCase(); const sifre = String(g.sifre || '');
        const ad = String(g.ad || 'Demo Kullanıcı').trim().replace(/[<>]/g, '').slice(0, 40) || 'Demo Kullanıcı';
        if (!EPOSTA.test(eposta)) return hata('Geçerli bir e-posta yaz.', 400);
        const k = await db.prepare('SELECT id, rol FROM kullanicilar WHERE eposta = ?').bind(eposta).first();
        if (k && k.rol !== 'demo') return hata('Bu e-posta gerçek bir hesaba ait; demo yapılamaz.', 409);
        if (g.sifirla && k) { await db.prepare('DELETE FROM veriler WHERE kullanici_id = ?').bind(k.id).run(); return json({ ok: true, sifirlandi: true }); }
        if (g.sil && k) {
          await db.batch(hesapSilAdimlari(db, k.id));
          return json({ ok: true, silindi: true });
        }
        if (sifre.length < 8 || sifre.length > 200) return hata('Şifre en az 8 karakter olmalı.', 400);
        const tuz = hex(rastgele(16)); const simdi = Date.now(); const hs = await sifreHash(sifre, tuz);
        if (k) await db.prepare('UPDATE kullanicilar SET sifre_hash = ?, tuz = ?, ad = ? WHERE id = ?').bind(hs, tuz, ad, k.id).run();
        else await db.prepare('INSERT INTO kullanicilar (id, eposta, ad, sifre_hash, tuz, rol, onay_zamani, saglik_onay, olusturma) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(crypto.randomUUID(), eposta, ad, hs, tuz, 'demo', simdi, simdi, simdi).run();
        return json({ ok: true, yeni: !k });
      }
      if (alt === 'hocalar' && m === 'GET') {
        const r = await db.prepare("SELECT k.ad, k.eposta, (SELECT COUNT(*) FROM hoca_ogrenci ho WHERE ho.koc_id = k.id AND ho.durum = 'aktif') ogrenci FROM kullanicilar k WHERE k.rol = 'koc' ORDER BY k.ad").all();
        return json({ liste: r.results || [] });
      }
      if (alt === 'gorusler' && m === 'GET') {
        const r = await db.prepare('SELECT g.id, g.tur, g.metin, g.ekran, g.zaman, k.ad, k.eposta FROM gorusler g LEFT JOIN kullanicilar k ON k.id = g.kullanici_id ORDER BY g.zaman DESC LIMIT 200').all();
        return json({ liste: r.results || [] });
      }
      if (alt === 'hatalar' && m === 'GET') {
        const r = await db.prepare('SELECT mesaj, yer, ekran, surum, COUNT(*) adet, MAX(zaman) son, COUNT(DISTINCT kullanici_id) kisi FROM hatalar GROUP BY mesaj, yer ORDER BY son DESC LIMIT 100').all();
        return json({ liste: r.results || [] });
      }
      // hoca belge başvuruları: bekleyenler + son kararlar + belgesi olmayan eski hocalar
      if (alt === 'hoca-basvurular' && m === 'GET') {
        const r = await db.prepare("SELECT b.id, b.tur, b.brans, b.kademe, b.kurum, b.belge_no, b.belge_ad, b.durum, b.neden, b.zaman, b.karar_zaman, (b.gorsel IS NOT NULL) gorsel_var, k.ad, k.eposta, k.kullanici_adi, k.rol FROM hoca_basvuru b JOIN kullanicilar k ON k.id = b.kullanici_id ORDER BY CASE b.durum WHEN 'bekliyor' THEN 0 ELSE 1 END, b.zaman DESC LIMIT 200").all();
        const e = await db.prepare("SELECT k.ad, k.eposta, k.kullanici_adi, k.olusturma, (SELECT COUNT(*) FROM hoca_ogrenci ho WHERE ho.koc_id = k.id AND ho.durum = 'aktif') ogrenci FROM kullanicilar k WHERE k.rol = 'koc' AND k.hoca_belge IS NULL ORDER BY k.ad").all();
        return json({ liste: r.results || [], belgesiz: e.results || [], sonGun: HOCA_SON_GUN });
      }
      if (alt.indexOf('hoca-belge/') === 0 && m === 'GET') {
        const b = await db.prepare('SELECT gorsel FROM hoca_basvuru WHERE id = ?').bind(parseInt(alt.slice(11), 10) || 0).first();
        const gm = b && /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(b.gorsel || '');
        if (!gm) return hata('Belge görseli yok (karar verildiyse silinmiştir).', 404);
        const bin = Uint8Array.from(atob(gm[2]), (c) => c.charCodeAt(0));
        return new Response(bin, { headers: { 'content-type': gm[1], 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
      }
      if (alt === 'hoca-karar' && m === 'POST') {
        const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
        const id = parseInt(g.id, 10) || 0; const karar = g.karar === 'onay' ? 'onay' : g.karar === 'ret' ? 'ret' : null;
        if (!id || !karar) return hata('Geçersiz istek.', 400);
        const b = await db.prepare('SELECT b.*, k.ad, k.eposta, k.rol FROM hoca_basvuru b JOIN kullanicilar k ON k.id = b.kullanici_id WHERE b.id = ?').bind(id).first();
        if (!b) return hata('Başvuru bulunamadı.', 404);
        const neden = String(g.neden || '').replace(/[<>]/g, '').trim().slice(0, 300);
        const simdi = Date.now();
        if (karar === 'onay') {
          const belge = JSON.stringify({ tur: b.tur, brans: b.brans || '', kademe: b.kademe || '', kurum: b.kurum || '', zaman: simdi });
          const adim = [
            db.prepare("UPDATE hoca_basvuru SET durum = 'onayli', gorsel = NULL, neden = ?, karar_zaman = ? WHERE id = ?").bind(neden || null, simdi, id),
            db.prepare('UPDATE kullanicilar SET hoca_belge = ? WHERE id = ?').bind(belge, b.kullanici_id)
          ];
          if (b.rol === 'uye') adim.push(db.prepare("UPDATE kullanicilar SET rol = 'koc' WHERE id = ?").bind(b.kullanici_id));
          await db.batch(adim);
          await bilgiPostasi(env, b.eposta, b.ad, 'COMEBACK. · hoca başvurun onaylandı', 'Belgen doğrulandı. Artık COMEBACK.\'te doğrulanmış hocasın. Profil\'inde Hoca paneli açıldı; öğrencilerine kodunu gönderebilirsin. Make the COMEBACK.');
        } else {
          if (!neden) return hata('Reddetme nedenini yaz; kullanıcıya gider.', 400);
          await db.prepare("UPDATE hoca_basvuru SET durum = 'reddedildi', gorsel = NULL, neden = ?, karar_zaman = ? WHERE id = ?").bind(neden, simdi, id).run();
          await bilgiPostasi(env, b.eposta, b.ad, 'COMEBACK. · hoca başvurun hakkında', 'Hoca başvurun şu an onaylanmadı. Neden: ' + neden + ' Eksikleri tamamlayıp uygulamadan yeniden başvurabilirsin.');
        }
        return json({ ok: true });
      }
      // yapay zekâ kullanımı ve tahmini maliyet: son 30 gün günlük, bu ay türe göre, bu ay en çok kullanan 10 hesap
      if (alt === 'ai' && m === 'GET') {
        const bugun = bugunTR(); const ay = bugun.slice(0, 7); const otuz = gunEkle(bugun, -29);
        const mal = (x) => { const f = aiFiyat(env, x.model); return f ? (x.girdi * f[0] + x.cikti * f[1]) / 1e6 : null; };
        const topla = (liste, anahtar) => {
          const o = {}; for (const x of liste) { const k = x[anahtar]; const v = o[k] || (o[k] = { [anahtar]: k, istek: 0, girdi: 0, cikti: 0, maliyet: 0, fiyatsiz: false }); v.istek += x.istek; v.girdi += x.girdi; v.cikti += x.cikti; const c = mal(x); if (c == null) v.fiyatsiz = true; else v.maliyet += c; }
          return Object.values(o);
        };
        const gunluk = (await db.prepare('SELECT gun, model, SUM(istek) istek, SUM(girdi) girdi, SUM(cikti) cikti FROM ai_kullanim WHERE gun >= ? GROUP BY gun, model').bind(otuz).all()).results || [];
        const tur = (await db.prepare('SELECT tur, model, SUM(istek) istek, SUM(girdi) girdi, SUM(cikti) cikti FROM ai_kullanim WHERE gun >= ? GROUP BY tur, model').bind(ay + '-01').all()).results || [];
        const kisi = (await db.prepare('SELECT a.kullanici_id, a.model, SUM(a.istek) istek, SUM(a.girdi) girdi, SUM(a.cikti) cikti FROM ai_kullanim a WHERE a.gun >= ? GROUP BY a.kullanici_id, a.model').bind(ay + '-01').all()).results || [];
        const kisiT = topla(kisi, 'kullanici_id').sort((a, b) => b.maliyet - a.maliyet || b.istek - a.istek);
        const ilk = kisiT.slice(0, 10);
        for (const x of ilk) { const k = await db.prepare('SELECT ad, kullanici_adi, rol FROM kullanicilar WHERE id = ?').bind(x.kullanici_id).first(); x.ad = k ? (k.kullanici_adi ? '@' + k.kullanici_adi : k.ad) : 'Silinmiş'; x.rol = k ? k.rol : ''; }
        const ayT = topla(tur, 'tur');
        const toplam = ayT.reduce((a, x) => ({ istek: a.istek + x.istek, maliyet: a.maliyet + x.maliyet, girdi: a.girdi + x.girdi, cikti: a.cikti + x.cikti }), { istek: 0, maliyet: 0, girdi: 0, cikti: 0 });
        return json({ gunluk: topla(gunluk, 'gun').sort((a, b) => (a.gun < b.gun ? -1 : 1)), tur: ayT.sort((a, b) => b.maliyet - a.maliyet), kisi: ilk, ay: toplam, kisiSay: kisiT.length, ortalama: kisiT.length ? toplam.maliyet / kisiT.length : 0, fiyat: AI_FIYAT });
      }
      // kullanıcı arama (e-posta, ad, kullanıcı adı)
      if (alt === 'kullanicilar' && m === 'GET') {
        // tara=1: bütün kullanıcılar süzgeçten geçer, yalnızca uygunsuz adı, ismi ya da biyografisi olanlar döner
        const sp = new URL(req.url).searchParams; const tara = sp.get('tara') === '1';
        const q = (sp.get('q') || '').trim().toLowerCase().replace(/[%_]/g, '').slice(0, 60); const L = '%' + q + '%';
        const SEC = "SELECT k.id, k.ad, k.eposta, k.kullanici_adi, k.bio, k.rol, k.olusturma, k.hoca_belge, k.ai_onay, (SELECT guncelleme FROM veriler v WHERE v.kullanici_id = k.id) son, (SELECT COUNT(*) FROM ceza c WHERE c.kullanici_id = k.id AND c.tur != 'not') ceza, (SELECT COUNT(*) FROM ceza c WHERE c.kullanici_id = k.id AND c.tur IN ('uzak', 'kalici') AND (c.bitis IS NULL OR c.bitis > ?3)) kisitli FROM kullanicilar k ";
        const r = tara
          ? await db.prepare(SEC + "WHERE ?1 = ?1 AND ?2 = ?2 ORDER BY k.olusturma DESC LIMIT 5000").bind(q, L, Date.now()).all()
          : await db.prepare(SEC + "WHERE ?1 = '' OR lower(k.eposta) LIKE ?2 OR lower(k.ad) LIKE ?2 OR lower(coalesce(k.kullanici_adi, '')) LIKE ?2 ORDER BY k.olusturma DESC LIMIT 100").bind(q, L, Date.now()).all();
        const sorunlar = (x) => { if (x.rol === 'admin') return []; const o = []; if (x.kullanici_adi && isimHata(x.kullanici_adi, true)) o.push('kadi'); if (isimHata(x.ad, false)) o.push('ad'); if (x.bio && isimHata(x.bio, false)) o.push('bio'); return o; };
        let liste = (r.results || []).map((x) => { const sorun = sorunlar(x); return Object.assign(x, { hoca_belge: jsonOku(x.hoca_belge, null), ai_onay: !!x.ai_onay, sorun, bio: sorun.indexOf('bio') >= 0 ? x.bio : undefined }); });
        if (tara) liste = liste.filter((x) => x.sorun.length).slice(0, 300);
        return json({ liste, tara });
      }
      return hata('Bulunamadı.', 404);
    }

    // yapay zekâ cevabına oy: yararlı (+1) / değil (-1); örnek olarak yalnızca cevabın başı saklanır
    if (yol === 'ai-oy' && m === 'POST') {
      if (!kim) return hata('Giriş yapılmamış.', 401);
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const tur = String(g.tur || ''); if (['koc', 'yorum', 'yemek', 'foto', 'kur', 'bplan'].indexOf(tur) < 0) return hata('Geçersiz.', 400);
      if (!(await sinir(db, R, 'aioy:' + kim.id, 40, 3600))) return hata('Çok fazla oy.', 429);
      // "Bildir": uygunsuz/tehlikeli yapay zekâ cevabı (Apple 1.2: yapay zekâ çıktısı da şikâyet edilebilir) → yönetimde öne çıkar
      const ornek = (g.bildir ? 'BİLDİRİLDİ · ' + String(g.neden || '').replace(/[<>]/g, '').slice(0, 200) + ' — ' : '') + String(g.ornek || '').replace(/[<>]/g, '').slice(0, 300);
      await db.prepare('INSERT INTO ai_oy (kullanici_id, tur, oy, ornek, zaman) VALUES (?, ?, ?, ?, ?)').bind(kim.id, tur, g.bildir ? -2 : Number(g.oy) > 0 ? 1 : -1, ornek.slice(0, 520), Date.now()).run();
      return json({ ok: true });
    }

    if (yol === 'gorus' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const metin = String(g.metin || '').trim().slice(0, 2000);
      if (metin.length < 3) return hata('Birkaç kelime yaz.', 400);
      const tur = ['oneri', 'hata', 'begeni', 'diger'].includes(g.tur) ? g.tur : 'diger';
      if (!(await sinir(db, R, 'gorus:' + (kim ? kim.id : ip), 10, 3600))) return hata('Çok fazla mesaj gönderildi. Biraz sonra tekrar dene.', 429);
      await db.prepare('INSERT INTO gorusler (kullanici_id, tur, metin, ekran, cihaz, zaman) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(kim ? kim.id : null, tur, metin, String(g.ekran || '').slice(0, 60), String(req.headers.get('user-agent') || '').slice(0, 200), Date.now()).run();
      return json({ ok: true }, 201);
    }

    // onaylanan kullanıcı hareketleri ve arama adları: herkese (girişsiz de) açık, 5 dk önbellek
    if (yol === 'hareket-ortak' && m === 'GET') {
      const o = await db.prepare('SELECT veri, zaman FROM hareket_ortak ORDER BY zaman LIMIT 2000').all();
      const tk = await db.prepare('SELECT hareket_id, ad, zaman FROM hareket_takma ORDER BY zaman LIMIT 5000').all();
      const takma = {}; let surum = 0;
      (tk.results || []).forEach((x) => { (takma[x.hareket_id] = takma[x.hareket_id] || []).push(x.ad); surum = Math.max(surum, x.zaman); });
      const hareketler = (o.results || []).map((x) => { surum = Math.max(surum, x.zaman); return jsonOku(x.veri, null); }).filter(Boolean);
      return json({ hareketler, takma, surum: surum + hareketler.length + (tk.results || []).length }, 200, { 'cache-control': 'public, max-age=300' });
    }
    if (yol === 'hareket-talep' && m === 'POST') {
      if (!kim) return hata('Giriş yapılmamış.', 401);
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const tur = g.tur === 'ad' ? 'ad' : g.tur === 'yeni' ? 'yeni' : ''; const hid = String(g.id || '');
      if (!tur || !/^[a-z0-9_]{2,40}$/.test(hid)) return hata('Geçersiz.', 400);
      let veri;
      if (tur === 'yeni') { if (!HE_ID.test(hid)) return hata('Geçersiz.', 400); veri = heSuz(g.veri || {}, hid); if (!veri) return hata('Hareket adı ya da bilgisi uygun değil.', 400); }
      else { const ad = heYazi(g.veri && g.veri.ad, 40); if (ad.length < 2 || isimHata(ad) === 'Bu ifade kullanılamaz.') return hata('Bu ad kullanılamaz.', 400); veri = { ad, asil: heYazi(g.veri && g.veri.asil, 60) }; }
      if (!(await sinir(db, R, 'htalep:' + kim.id, 40, 3600))) return hata('Çok fazla talep. Biraz sonra dene.', 429);
      // aynı kişinin aynı hareket için bekleyen talebi güncellenir, yenisi açılmaz
      const var0 = await db.prepare("SELECT id FROM hareket_talep WHERE kullanici_id = ? AND tur = ? AND hareket_id = ? AND durum = 'bekliyor'").bind(kim.id, tur, hid).first();
      if (var0) await db.prepare('UPDATE hareket_talep SET veri = ?, zaman = ? WHERE id = ?').bind(JSON.stringify(veri), Date.now(), var0.id).run();
      else await db.prepare('INSERT INTO hareket_talep (kullanici_id, tur, hareket_id, veri, zaman) VALUES (?, ?, ?, ?, ?)').bind(kim.id, tur, hid, JSON.stringify(veri), Date.now()).run();
      return json({ ok: true }, 201);
    }
    if (yol === 'ben' && m === 'GET') {
      if (!kim) return hata('Giriş yapılmamış.', 401);
      let ek = {}; try { const p = await db.prepare('SELECT bio, ilgi, vitrin, unvan, ai_onay, hoca_belge, premium_bitis FROM kullanicilar WHERE id = ?').bind(kim.id).first(); if (p) ek = { bio: p.bio || '', ilgi: jsonOku(p.ilgi, []), vitrin: p.vitrin || '', unvan: p.unvan || (kim.rol === 'koc' ? 'koc' : ''), aiOnay: !!p.ai_onay, hocaBelge: jsonOku(p.hoca_belge, null), premium: p.premium_bitis && p.premium_bitis > Date.now() ? { bitis: p.premium_bitis >= PREMIUM_SURESIZ ? null : p.premium_bitis, kaynak: 'hediye' } : null }; } catch (e) { /* sütunlar henüz yok */ }
      return json({ kullanici: Object.assign({}, kim, ek, { uyelik: await uyelikOku(db, kim) }) });
    }
    if (!kim) return hata('Giriş yapılmamış.', 401);

    // Üyelik: 30 gün antrenman yoksa askı; ara vermeden önce mazeret; askıdan Comeback ile dönülür
    if (yol === 'uyelik' && m === 'GET') return json({ uyelik: await uyelikOku(db, kim) });

    // Yapay zekâ onayı: veriler Anthropic'e gitmeden önce kullanıcı açıkça onaylar; Profil'den geri alınabilir
    if (yol === 'ai-onay' && m === 'POST') {
      const g = await govde(req) || {};
      await db.prepare('UPDATE kullanicilar SET ai_onay = ? WHERE id = ?').bind(g.onay ? Date.now() : null, kim.id).run();
      return json({ ok: true, aiOnay: !!g.onay });
    }

    // Hoca başvurusu: belge doğrulanmadan hoca rolü verilmez (Batu kararı, 1 Aralık 2026)
    if (yol === 'hoca-basvuru' && m === 'GET') {
      const b = await db.prepare('SELECT tur, brans, kademe, kurum, durum, neden, zaman, karar_zaman FROM hoca_basvuru WHERE kullanici_id = ? ORDER BY zaman DESC LIMIT 1').bind(kim.id).first();
      const p = await db.prepare('SELECT hoca_belge FROM kullanicilar WHERE id = ?').bind(kim.id).first();
      return json({ basvuru: b || null, belge: jsonOku(p && p.hoca_belge, null), sonGun: HOCA_SON_GUN });
    }
    if (yol === 'hoca-basvuru' && m === 'POST') {
      if (kim.rol === 'demo') return hata('Demo hesapla başvuru yapılmaz.', 403);
      if (!(await sinir(db, R, 'hocab:' + kim.id, 4, 86400))) return hata('Bugün yeterince başvuru gönderdin. Yarın tekrar dene.', 429);
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const tur = ['antrenor', 'diploma', 'sertifika'].indexOf(g.tur) >= 0 ? g.tur : null;
      const t = (v, n) => String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n);
      const brans = t(g.brans, 60), kurum = t(g.kurum, 80), belgeNo = t(g.belgeNo, 60), belgeAd = t(g.belgeAd, 80); const kademe = t(g.kademe, 2);
      if (!tur) return hata('Belge türünü seç.', 400);
      if (!belgeAd) return hata('Belgedeki adını soyadını yaz.', 400);
      if (tur === 'antrenor' && ['2', '3', '4', '5'].indexOf(kademe) < 0) return hata('Antrenörlük belgesi en az 2. kademe (Temel Antrenör) olmalı.', 400);
      if (!brans && tur !== 'diploma') return hata('Branşını yaz (ör. Fitness, Vücut Geliştirme).', 400);
      if (!kurum) return hata(tur === 'diploma' ? 'Mezun olduğun üniversiteyi yaz.' : 'Belgeyi veren kurumu yaz.', 400);
      const gm = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.exec(String(g.gorsel || ''));
      if (!gm) return hata('Belgenin fotoğrafını ya da ekran görüntüsünü ekle.', 400);
      if (String(g.gorsel).length > 1400000) return hata('Görsel çok büyük. Daha küçük bir fotoğraf dene.', 413);
      // bekleyen eski başvuru varsa yenisiyle değişir
      await db.batch([
        db.prepare("DELETE FROM hoca_basvuru WHERE kullanici_id = ? AND durum = 'bekliyor'").bind(kim.id),
        db.prepare('INSERT INTO hoca_basvuru (kullanici_id, tur, brans, kademe, kurum, belge_no, belge_ad, gorsel, durum, zaman) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(kim.id, tur, brans, tur === 'antrenor' ? kademe : '', kurum, belgeNo, belgeAd, String(g.gorsel), 'bekliyor', Date.now())
      ]);
      return json({ ok: true });
    }
    if (yol === 'uyelik/mazeret' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      if (MUAF.has(kim.rol)) return hata('Hesabın için gerekmiyor.', 400);
      const tur = String(g.tur || ''); if (!MAZERET_TUR[tur]) return hata('Bir neden seç.', 400);
      const gun = Math.round(Number(g.gun)); if (!(gun >= 1 && gun <= MAZERET_MAKS)) return hata('Mazeret en fazla ' + MAZERET_MAKS + ' gün olabilir.', 400);
      const u0 = await uyelikOku(db, kim);
      if (u0.durum === 'askida' || u0.durum === 'comeback') return hata('Üyeliğin askıda. Geri dönmek için Comeback\'e başla.', 409);
      if (u0.durum === 'mazeret') return hata('Zaten bir mazeretin açık.', 409);
      if (u0.mazeretHak <= 0) return hata('Bu yılki mazeret hakların doldu.', 409);
      const bugun = bugunTR(); const bitis = gunEkle(bugun, gun);
      const r = await db.prepare('SELECT mazeretler FROM uyelik WHERE kullanici_id = ?').bind(kim.id).first();
      const l = jsonOku(r && r.mazeretler, []); l.push({ bas: bugun, gun, tur }); 
      await db.prepare('UPDATE uyelik SET mazeret_bitis = ?, mazeret_tur = ?, uzatma = uzatma + ?, mazeretler = ?, guncelleme = ? WHERE kullanici_id = ?').bind(bitis, tur, gun, JSON.stringify(l.slice(-20)), Date.now(), kim.id).run();
      return json({ uyelik: await uyelikOku(db, kim) });
    }
    if (yol === 'uyelik/comeback' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const u0 = await uyelikOku(db, kim);
      if (u0.durum !== 'askida') return hata(u0.durum === 'comeback' ? 'Comeback\'in zaten başladı.' : 'Üyeliğin askıda değil.', 409);
      const soz = Math.max(CB_HEDEF, Math.min(7, Math.round(Number(g.soz)) || CB_HEDEF));
      await db.prepare('UPDATE uyelik SET cb_bas = ?, cb_soz = ?, guncelleme = ? WHERE kullanici_id = ?').bind(bugunTR(), soz, Date.now(), kim.id).run();
      return json({ uyelik: await uyelikOku(db, kim) });
    }

    // Profil resmi: istemci 192×192 JPEG'e küçültüp data URL olarak yollar
    if (yol === 'foto' && m === 'POST') {
      const g = await govde(req); const f = String(g && g.foto || '');
      if (!/^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(f) || f.length > 60000) return hata('Resim okunamadı ya da çok büyük.', 400);
      if (!(await sinir(db, R, 'foto:' + kim.id, 6, 3600))) return hata('Çok sık değiştirdin. Biraz sonra tekrar dene.', 429);
      const v = Date.now();
      await db.prepare('UPDATE kullanicilar SET foto = ?, foto_v = ? WHERE id = ?').bind(f, v, kim.id).run();
      return json({ foto: v });
    }
    if (yol === 'foto' && m === 'DELETE') {
      await db.prepare('UPDATE kullanicilar SET foto = NULL, foto_v = 0 WHERE id = ?').bind(kim.id).run();
      return json({ foto: 0 });
    }
    if (yol === 'kullanici-adi' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const ad = String(g.ad || '').trim().replace(/^@/, '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c');
      if (!/^[a-z0-9_.]{3,20}$/.test(ad) || /^[._]|[._]$/.test(ad)) return hata('Kullanıcı adı 3–20 karakter olmalı; harf, rakam, nokta ve alt çizgi kullanabilirsin.', 400);
      if (['admin', 'comeback', 'destek', 'yonetim', 'hoca', 'koc', 'resmi', 'official', 'grind', 'mod'].indexOf(ad) >= 0) return hata('Bu kullanıcı adı ayrılmış, başka bir tane dene.', 409);
      if (isimHata(ad, true) && kim.rol !== 'admin') return hata(isimHata(ad, true), 400);
      if (!(await sinir(db, R, 'kadi:' + kim.id, 5, 3600))) return hata('Çok fazla deneme. Biraz sonra tekrar dene.', 429);
      const var_ = await db.prepare('SELECT id FROM kullanicilar WHERE kullanici_adi = ? AND id != ?').bind(ad, kim.id).first();
      if (var_) return hata('Bu kullanıcı adı alınmış.', 409);
      await db.prepare('UPDATE kullanicilar SET kullanici_adi = ? WHERE id = ?').bind(ad, kim.id).run();
      return json({ kadi: ad });
    }

    // Şifre değiştirme (girişliyken): mevcut şifre şart; bu oturum açık kalır, diğer cihazlardaki oturumlar kapanır
    if (yol === 'sifre-degistir' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      if (kim.rol === 'demo') return hata('Demo hesabın şifresi buradan değişmez.', 403);
      const eski = String(g.eski || ''); const yeni = String(g.yeni || '');
      if (yeni.length < 8 || yeni.length > 200) return hata('Yeni şifre en az 8 karakter olmalı.', 400);
      if (yeni === eski) return hata('Yeni şifre eskisiyle aynı olamaz.', 400);
      if (!(await sinir(db, R, 'sdegis:' + kim.id, 5, 900))) return hata('Çok fazla deneme. 15 dakika sonra tekrar dene.', 429);
      const k = await db.prepare('SELECT sifre_hash, tuz FROM kullanicilar WHERE id = ?').bind(kim.id).first();
      if (!k || !esit(await sifreHash(eski, k.tuz), k.sifre_hash)) return hata('Mevcut şifren hatalı.', 401);
      const tuz = hex(rastgele(16)); const bu = await ozet(cerezOku(req) || '');
      await db.batch([
        db.prepare('UPDATE kullanicilar SET sifre_hash = ?, tuz = ? WHERE id = ?').bind(await sifreHash(yeni, tuz), tuz, kim.id),
        db.prepare('DELETE FROM oturumlar WHERE kullanici_id = ? AND token_hash != ?').bind(kim.id, bu),
        db.prepare('DELETE FROM sifre_sifirla WHERE kullanici_id = ?').bind(kim.id)
      ]);
      await bilgiPostasi(env, kim.eposta, kim.ad, 'COMEBACK. şifren değişti', 'Hesabının şifresi az önce değiştirildi ve diğer cihazlardaki oturumların kapatıldı. Bunu sen yapmadıysan girişteki "Şifremi unuttum" ile şifreni hemen yenile.');
      return json({ ok: true });
    }

    // E-posta değiştirme: şifreyle onay; değişiklik yeni adrese gelen bağlantı açılınca olur (adres gerçekten senin mi)
    if (yol === 'eposta-degistir' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      if (kim.rol === 'demo') return hata('Demo hesabın e-postası değişmez.', 403);
      const yeni = String(g.eposta || '').trim().toLowerCase();
      if (!EPOSTA.test(yeni)) return hata('Geçerli bir e-posta adresi yaz.', 400);
      if (yeni === kim.eposta) return hata('Bu zaten şu anki e-postan.', 400);
      if (!(await sinir(db, R, 'edegis:' + kim.id, 4, 3600))) return hata('Çok fazla deneme. Bir saat sonra tekrar dene.', 429);
      const k = await db.prepare('SELECT sifre_hash, tuz FROM kullanicilar WHERE id = ?').bind(kim.id).first();
      if (!k || !esit(await sifreHash(String(g.sifre || ''), k.tuz), k.sifre_hash)) return hata('Şifre hatalı.', 401);
      const dolu = await db.prepare('SELECT id FROM kullanicilar WHERE eposta = ?').bind(yeni).first();
      if (dolu) return hata('Bu e-postayla başka bir hesap var.', 409);
      const token = b64url(rastgele(32)); const simdi = Date.now();
      await db.batch([
        db.prepare('DELETE FROM eposta_degis WHERE kullanici_id = ? OR bitis < ?').bind(kim.id, simdi),
        db.prepare('INSERT INTO eposta_degis (token_hash, kullanici_id, yeni, bitis, olusturma) VALUES (?, ?, ?, ?, ?)').bind(await ozet(token), kim.id, yeni, simdi + 60 * 60 * 1000, simdi)
      ]);
      const baglanti = new URL(req.url).origin + '/comeback/#/eposta/' + token;
      const ad = String(kim.ad || '').replace(/[<>&"]/g, '');
      const html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#16161A">' +
        '<p style="font-size:26px;font-weight:900;letter-spacing:-1px;margin:0 0 20px">COMEBACK<span style="color:#2E4BFF">.</span></p>' +
        '<p style="font-size:16px;line-height:1.5">Merhaba ' + ad + ',</p><p style="font-size:16px;line-height:1.5">COMEBACK. hesabının e-postasını bu adres yapmak için aşağıdaki düğmeye dokun. Bağlantı 60 dakika geçerli ve tek kullanımlık.</p>' +
        '<p style="margin:24px 0"><a href="' + baglanti + '" style="display:inline-block;background:#2E4BFF;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:26px">E-postamı onayla</a></p>' +
        '<p style="font-size:13px;line-height:1.5;color:#6B6A66">Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin; hiçbir şey değişmez.</p></div>';
      const text = 'Merhaba ' + ad + ',\n\nCOMEBACK. hesabının e-postasını bu adres yapmak için bağlantıyı aç (60 dakika geçerli, tek kullanımlık):\n' + baglanti + '\n\nBu isteği sen yapmadıysan yok sayabilirsin.\n\nCOMEBACK.';
      await gmailGonder(env, { to: yeni, subject: 'COMEBACK. e-posta onayı', html, text, name: 'COMEBACK.' });
      return json({ ok: true, mesaj: yeni + ' adresine onay bağlantısı gönderdik. Bağlantıyı açınca e-postan değişir.' });
    }

    if (yol === 'sil' && m === 'POST') {
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      if (!(await sinir(db, R, 'sil:' + kim.id, 5, 900))) return hata('Çok fazla deneme. 15 dakika sonra tekrar dene.', 429);
      const k = await db.prepare('SELECT sifre_hash, tuz FROM kullanicilar WHERE id = ?').bind(kim.id).first();
      if (!k || !esit(await sifreHash(String(g.sifre || ''), k.tuz), k.sifre_hash)) return hata('Şifre hatalı.', 401);
      // ayrılma nedeni isteğe bağlı; isimsiz görüş olarak kalır (kimseyle eşleşmez)
      const neden = String(g.neden || '').trim().replace(/[<>]/g, '').slice(0, 600);
      if (neden) { try { await db.prepare('INSERT INTO gorusler (kullanici_id, tur, metin, ekran, cihaz, zaman) VALUES (NULL, ?, ?, ?, ?, ?)').bind('diger', 'Hesabını sildi · ' + neden, 'hesap-sil', '', Date.now()).run(); } catch (e) { /* görüş yazılamasa da silme sürer */ } }
      await db.batch(hesapSilAdimlari(db, kim.id));
      return json({ ok: true }, 200, { 'set-cookie': cerezYaz('', 0, req) });
    }

    // Antrenman geçmişi: cihaz son 120 günü kendinde tutar, hepsi burada saklanır
    // Açık profil: başkalarının göreceği kısım. Rozet kimliği biçimce denetlenir (kazanılıp kazanılmadığı cihazdaki kayıtlardan gelir).
    if (yol === 'profil-acik' && m === 'PUT') {
      if (!(await sinir(db, R, 'profilacik:' + kim.id, 40, 3600))) return hata('Çok sık değiştirdin. Biraz sonra tekrar dene.', 429);
      const g = await govde(req); if (!g) return hata('Geçersiz istek.', 400);
      const bio = String(g.bio || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 160);
      if (bio && isimHata(bio, false)) return hata('Biyografide uygunsuz ifade var.', 400);
      if (bio && ILETISIM_H.test(bio)) return hata('Biyografiye telefon, IBAN ya da e-posta yazma; kendini korumak için.', 400);
      const ILGI = ['fitness', 'kalistenik', 'crossfit', 'kosu', 'yuruyus', 'bisiklet', 'yuzme', 'futbol', 'basketbol', 'voleybol', 'tenis', 'padel', 'boks', 'kickboks', 'dovus', 'yoga', 'pilates', 'hiit', 'tirmanis', 'kayak'];
      const ilgi = (Array.isArray(g.ilgi) ? g.ilgi : []).map(String).filter((x, i, a) => ILGI.indexOf(x) >= 0 && a.indexOf(x) === i).slice(0, 6);
      const vitrin = /^[a-z0-9_]{1,24}$/.test(String(g.vitrin || '')) ? String(g.vitrin) : '';
      // açık özet: kazanılan rozetler ve tarihleri, antrenman/seri/rekor sayıları (profil sayfasında görünür)
      const rz = {}; if (g.rozet && typeof g.rozet === 'object') Object.keys(g.rozet).slice(0, 80).forEach((k) => { if (/^[a-z0-9_]{1,24}$/.test(k)) rz[k] = /^\d{4}-\d{2}-\d{2}$/.test(String(g.rozet[k])) ? String(g.rozet[k]) : ''; });
      const oz = {}; ['antr', 'seri', 'rekor'].forEach((k) => { const n = Math.floor(Number(g.ozet && g.ozet[k])); if (n >= 0 && n < 100000) oz[k] = n; });
      await db.prepare('UPDATE kullanicilar SET bio = ?, ilgi = ?, vitrin = ?, acik = ? WHERE id = ?').bind(bio || null, ilgi.length ? JSON.stringify(ilgi) : null, vitrin || null, JSON.stringify({ rozet: rz, ozet: oz }), kim.id).run();
      return json({ ok: true });
    }
    if (yol === 'gecmis' && m === 'PUT') {
      if (!(await sinir(db, R, 'gecmis:' + kim.id, 120, 3600))) return hata('Çok fazla kayıt gönderildi. Biraz sonra tekrar dene.', 429);
      const g = await govde(req); if (!g || !/^\d{4}-\d{2}-\d{2}$/.test(String(g.tarih || '')) || !Array.isArray(g.seanslar)) return hata('Geçersiz istek.', 400);
      const j = JSON.stringify(g.seanslar.slice(0, 6)); if (j.length > 40000) return hata('Kayıt çok büyük.', 413);
      await db.prepare('INSERT INTO antrenman_gecmis (kullanici_id, tarih, json, zaman) VALUES (?, ?, ?, ?) ON CONFLICT(kullanici_id, tarih) DO UPDATE SET json = excluded.json, zaman = excluded.zaman')
        .bind(kim.id, g.tarih, j, Date.now()).run();
      return json({ ok: true });
    }
    if (yol === 'gecmis' && m === 'GET') {
      const u = new URL(req.url); const ay = u.searchParams.get('ay') || ''; const t = u.searchParams.get('tarih') || '';
      let r;
      if (/^\d{4}-\d{2}-\d{2}$/.test(t)) r = await db.prepare('SELECT tarih, json FROM antrenman_gecmis WHERE kullanici_id = ? AND tarih = ?').bind(kim.id, t).all();
      else if (/^\d{4}-\d{2}$/.test(ay)) r = await db.prepare('SELECT tarih, json FROM antrenman_gecmis WHERE kullanici_id = ? AND tarih >= ? AND tarih <= ? ORDER BY tarih DESC').bind(kim.id, ay + '-01', ay + '-31').all();
      else return hata('Geçersiz istek.', 400);
      return json({ liste: (r.results || []).map((x) => ({ tarih: x.tarih, seanslar: jsonOku(x.json, []) })) });
    }
    if (yol === 'veri' && m === 'GET') {
      const v = await db.prepare('SELECT json, guncelleme FROM veriler WHERE kullanici_id = ?').bind(kim.id).first();
      return json(v ? { json: v.json, guncelleme: v.guncelleme } : { json: null, guncelleme: 0 });
    }
    if (yol === 'veri' && m === 'PUT') {
      const g = await govde(req); if (!g || typeof g.json !== 'string') return hata('Geçersiz istek.', 400);
      if (g.json.length > 500000) return hata('Veri çok büyük.', 413);
      let veri; try { veri = JSON.parse(g.json); } catch (e) { return hata('Geçersiz veri.', 400); }
      const zaman = Math.min(Number(g.guncelleme) || Date.now(), Date.now() + 60000);
      await db.prepare('INSERT INTO veriler (kullanici_id, json, guncelleme) VALUES (?, ?, ?) ON CONFLICT(kullanici_id) DO UPDATE SET json = excluded.json, guncelleme = excluded.guncelleme')
        .bind(kim.id, g.json, zaman).run();
      return json({ ok: true, guncelleme: zaman, uyelik: await uyelikIsle(db, kim, veri) });
    }
    return hata('Bulunamadı.', 404);
  } catch (e) {
    return hata('Sunucuda bir sorun oluştu. Biraz sonra tekrar dene.', 500);
  }
}

// sınıra takılınca istemciye ne kadar sonra yenileneceğini bildir (uygulama bilgilendirme kartı gösterir)
// süresiz Premium hediyesi: 9999 yılı
const PREMIUM_SURESIZ = 253370764800000;

export async function onRequest(ctx) {
  const R = {};
  const sk = siteKoken(ctx.request, ctx.params);
  if (sk && ctx.request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': sk, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' } });
  const ic = await onRequestIc(ctx, R);
  // tanıtım sitesinin formu: tarayıcı yanıtı okuyabilsin
  const yanit = sk ? (() => { const h = new Headers(ic.headers); h.set('access-control-allow-origin', sk); h.set('vary', 'origin'); return new Response(ic.body, { status: ic.status, headers: h }); })() : ic;
  if (yanit.status !== 429 || !R.s) return yanit;
  let g = {}; try { g = await yanit.clone().json(); } catch (e) { /* boş */ }
  return new Response(JSON.stringify(Object.assign(g, { sinir: R.s })), { status: 429, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'retry-after': String(Math.max(1, Math.ceil((R.s.yenilenme - Date.now()) / 1000))) }, sk ? { 'access-control-allow-origin': sk, vary: 'origin' } : {}) });
}
