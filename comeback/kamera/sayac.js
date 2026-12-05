/* COMEBACK. — kamerayla tekrar sayma
   Görüntü telefonda işlenir: hiçbir kare kaydedilmez, saklanmaz, sunucuya gitmez.
   Model: MediaPipe Pose Landmarker Lite (uygulamanın içinde, internetten indirilmez).

   Sayma: hareketi tanımaya gerek yok, sıradaki hareket programdan belli. Her hareket bir KURAL'a bağlanır;
   kural tek bir "ölçü" izler (çoğunlukla bir eklem açısı). Ölçü 180'e yakınken başlangıç duruşu, küçüldükçe hareketin zor ucu.
   İki eşik + histerezis: yukari'nın üstünden asagi'nın altına inip geri çıkmak bir tekrar.
   Yarım tekrar sayılmaz: yarim'in altına inip asagi'ya varmadan dönülürse "yarim" olayı çıkar (sesli uyarı için).
   Açının büyüdüğü hareketlerde (lateral raise, omuz pres, köprü) ölçü = 180 − açı alınır; böylece hepsi aynı makineyle sayılır. */

const N = { burun: 0, lOmuz: 11, rOmuz: 12, lDirsek: 13, rDirsek: 14, lBilek: 15, rBilek: 16, lKalca: 23, rKalca: 24, lDiz: 25, rDiz: 26, lAyak: 27, rAyak: 28 };
const GORUNUR = 0.5;
const MIN_TEKRAR_MS = 280; // iki tekrar arası en az (titreme çift saymasın; hızlı tekrar kaçmasın)

// eklem üçlüleri (taraf öneki l / r eklenir)
const UC = {
  dirsek: ['Omuz', 'Dirsek', 'Bilek'],
  diz: ['Kalca', 'Diz', 'Ayak'],
  kalca: ['Omuz', 'Kalca', 'Diz'], // gövde ile uyluk arası
  omuz: ['Kalca', 'Omuz', 'Dirsek'] // kol ile gövde arası
};

const YER = {
  karsi: 'Telefonu göğüs hizasına, karşına koy. Belden yukarısı görünsün.',
  yan: 'Telefonu bel hizasına, yanına koy. Yandan, tüm vücudun görünsün.',
  yer: 'Telefonu yere, yanına koy. Yandan, tüm vücudun görünsün.',
  her: 'Telefonu bel hizasına koy; karşından ya da yandan. Tüm vücudun görünsün.'
};

/* asagi: bu değerin altı tam tekrar · yukari: bu değerin üstü başlangıç/bitiş · yarim: buraya inip asagi'ya varmadan dönmek yarım tekrar
   bir: iki tarafı birleştirme (ort, min = en çok çalışan taraf, iyi = en iyi görünen taraf) · taraf: sağ ve sol ayrı sayılabilir
   kisalma: iki nokta arasındaki dikey mesafenin ayaktaki hâline oranı (karşıdan bakınca açı yanıltır; bu oran derinliği verir)
   alttan: hareket alt uçtan da başlayabilir (yerden deadlift, alttan başlayan pres) */
export const KURAL = {
  diz: { ad: 'Squat', uc: 'diz', bir: 'ort', kisalma: { cift: ['Kalca', 'Diz'], taban: 90 }, asagi: 130, yukari: 160, yarim: 150, uyari: 'Daha derin.', yer: YER.her },
  hamle: { ad: 'Lunge', uc: 'diz', bir: 'min', kisalma: { cift: ['Kalca', 'Diz'], taban: 90 }, asagi: 125, yukari: 160, yarim: 150, uyari: 'Daha derin.', yer: YER.yan },
  mentese: { ad: 'Deadlift / RDL', uc: 'kalca', bir: 'ort', kisalma: { cift: ['Omuz', 'Kalca'], taban: 10 }, asagi: 125, yukari: 160, yarim: 148, uyari: 'Kalçadan daha çok eğil.', yer: YER.yan },
  kopru: { ad: 'Köprü / hip thrust', uc: 'kalca', ters: true, bir: 'ort', asagi: 22, yukari: 45, yarim: 35, uyari: 'Kalçayı tam kaldır.', yer: YER.yer },
  sinav: { ad: 'Şınav', uc: 'dirsek', bir: 'iyi', kosul: 'dikDegil', kosulYazi: 'Şınav pozisyonuna geç.', asagi: 115, yukari: 145, yarim: 135, uyari: 'Daha aşağı.', yer: YER.yer },
  dips: { ad: 'Dips', uc: 'dirsek', bir: 'iyi', asagi: 110, yukari: 150, yarim: 135, uyari: 'Daha aşağı.', yer: YER.yan },
  pres: { ad: 'Omuz pres', uc: 'dirsek', ters: true, bir: 'min', taraf: true, elUstte: true, asagi: 35, yukari: 70, yarim: 52, uyari: 'Kolları tam uzat.', yer: YER.karsi },
  gogus: { ad: 'Göğüs pres', uc: 'dirsek', bir: 'iyi', alttan: true, asagi: 110, yukari: 150, yarim: 135, uyari: 'Daha aşağı indir.', yer: YER.yer },
  curl: { ad: 'Curl', uc: 'dirsek', bir: 'min', taraf: true, asagi: 70, yukari: 145, yarim: 115, uyari: 'Sonuna kadar kaldır.', yer: YER.karsi },
  uzatma: { ad: 'Triceps · baş üstü', uc: 'dirsek', bir: 'min', asagi: 95, yukari: 150, yarim: 125, uyari: 'Daha aşağı indir.', yer: YER.yan },
  itis: { ad: 'Triceps · aşağı itiş', uc: 'dirsek', ters: true, bir: 'min', asagi: 32, yukari: 65, yarim: 50, uyari: 'Kolu tam uzat.', yer: YER.yan },
  yan: { ad: 'Lateral raise', uc: 'omuz', ters: true, bir: 'min', taraf: true, asagi: 110, yukari: 145, yarim: 130, uyari: 'Omuz hizasına kadar.', yer: YER.karsi },
  cekDikey: { ad: 'Barfiks / pulldown', uc: 'dirsek', bir: 'ort', asagi: 100, yukari: 150, yarim: 130, uyari: 'Sonuna kadar çek.', yer: 'Telefonu karşına ya da arkana koy. Kolların ve gövden görünsün.' },
  cekYatay: { ad: 'Row', uc: 'dirsek', bir: 'min', asagi: 110, yukari: 150, yarim: 135, uyari: 'Sonuna kadar çek.', yer: YER.yan },
  bacakKaldir: { ad: 'Bacak kaldırma', uc: 'kalca', bir: 'ort', asagi: 120, yukari: 155, yarim: 140, uyari: 'Daha yukarı.', yer: YER.yan },
  acilma: { ad: 'Pull-apart / ters fly', ozel: 'acilma', asagi: 60, yukari: 140, yarim: 110, uyari: 'Sonuna kadar aç.', yer: YER.karsi },
  basamak: { ad: 'Step-up / kutu', ozel: 'yukselme', asagi: 70, yukari: 135, yarim: 110, uyari: 'Tam çık.', yer: YER.her }
};

/* Hareket → kural. durum: iyi = rahat okunması beklenir · dene = kural var, zor koşul (yerde yatış, alet ya da makine kapatması)
   sure = süre tutulur, sayım gerekmez · yok = tek kamerayla okunamaz (neden yazılır) · iki: iki taraf arka arkaya yapılır, sayılan toplamın yarısı set tekrarıdır */
const I = (kural, ek) => Object.assign({ kural, durum: 'iyi' }, ek);
const D = (kural, neden, ek) => Object.assign({ kural, durum: 'dene', neden }, ek);
const Y = (neden) => ({ durum: 'yok', neden });
const MAKINE = 'Makinenin kolları ve pedleri vücudu kapatır.';
const KUCUK = 'Hareket çok küçük; telefon kamerası güvenilir ayırt edemez.';
const DONME = 'Dönme hareketi; tek kameradan okunmaz.';
const SONRA = 'Kuralı henüz yazılmadı.';
export const HARITA = {
  // göğüs
  bench: D('gogus', 'Yatarak; bar ve sehpa kapatabilir. Yandan çek.'), db_bench: D('gogus', 'Yatarak; sehpa kapatabilir. Yandan çek.'), machine_chest: D('gogus', 'Makine; yandan dirsek görünmeli.'),
  db_floor: D('gogus', 'Yerde yatış; yandan çek.'), pushup: I('sinav'), pushup_incline: I('sinav'), park_pushup: I('sinav'), pushup_decline: I('sinav'), diamond: I('sinav'),
  smith_bench: D('gogus', 'Yatarak; makine kapatabilir.'), pec_deck: Y(MAKINE), cable_fly: Y(SONRA), db_fly: Y('Yatarak, kollar yana açılır; tek kameradan derinlik okunmaz.'), band_chest_press: D('gogus', 'Ayakta; yandan çek.'),
  incline_db: D('gogus', 'Eğimli sehpa; yandan çek.'), incline_bb: D('gogus', 'Eğimli sehpa; yandan çek.'), landmine: D('pres', 'Tek kol, öne doğru itiş.'), machine_incline: D('gogus', 'Makine; yandan dirsek görünmeli.'), smith_incline: D('gogus', 'Makine kapatabilir.'),
  // omuz
  ohp: I('pres'), db_ohp: I('pres'), arnold: I('pres'), kb_press: I('pres'), band_ohp: I('pres'), machine_shoulder: D('pres', 'Makine; karşıdan kollar görünmeli.'),
  pike_pushup: D('sinav', 'Kalça yukarıda; yandan çek.'), hs_pushup: Y('Baş aşağı duruşu model güvenilir okumaz.'), dips: D('dips', 'Paralel bar; yandan çek.'),
  lateral: I('yan'), band_lateral: I('yan'), cable_lateral: D('yan', 'Tek kol, kablo.'), machine_lateral: D('yan', 'Makine pedleri kolu kapatabilir.'), cable_upright: D('yan', 'Dirsek yükselişi izlenir.'),
  facepull: Y(SONRA), band_pullapart: D('acilma', 'Karşıdan; eller omuz hizasında.'), rear_fly: D('acilma', 'Öne eğik; karşıdan çek.'), ytw: Y('Yüzüstü yatış; kollar gövdenin arkasında kalır.'), rear_delt_machine: Y(MAKINE), cable_rear_fly: Y(SONRA),
  ext_rot: Y(DONME), prone_er: Y(DONME), db_ext_rot: Y(DONME),
  // triceps
  bench_dips: I('dips'), pushdown: D('itis', 'Kablo; karşıdan ya da yandan.'), band_pushdown: D('itis', 'Bant; karşıdan ya da yandan.'), rope_pushdown: D('itis', 'Kablo; karşıdan ya da yandan.'), db_kickback: D('itis', 'Öne eğik; yandan çek.', { iki: true }),
  oh_ext: D('uzatma', 'Yandan çek; ön kol başın arkasına iner.'), cable_oh_ext: D('uzatma', 'Yandan çek.'), skull: D('uzatma', 'Yatarak; yandan çek.'),
  machine_triceps: D('dips', 'Makine; yandan dirsek görünmeli.'), triceps_press_machine: D('dips', 'Makine; yandan dirsek görünmeli.'), triceps_machine: Y(MAKINE), close_bench: D('gogus', 'Yatarak; bar ve sehpa kapatabilir.'),
  // sırt
  row: D('cekYatay', 'Öne eğik; yandan çek.'), cs_row: D('cekYatay', 'Sehpa gövdeyi kapatabilir.'), cable_row: D('cekYatay', 'Oturarak; yandan çek.'), machine_row: D('cekYatay', 'Makine; yandan dirsek görünmeli.'),
  db_row: D('cekYatay', 'Tek kol; çalışan kol kameraya dönük.', { iki: true }), kb_row: D('cekYatay', 'Tek kol; çalışan kol kameraya dönük.', { iki: true }), inverted_row: D('cekYatay', 'Yandan çek.'), table_row: D('cekYatay', 'Masa gövdeyi kapatabilir.'), band_row: I('cekYatay'), tbar: D('cekYatay', 'Öne eğik; yandan çek.'),
  pullup: I('cekDikey'), chinup: I('cekDikey'), assisted_pullup: I('cekDikey'), negative_pullup: D('cekDikey', 'Yalnız iniş sayılır.'), band_pulldown: I('cekDikey'),
  lat: D('cekDikey', 'Makine; arkadan ya da karşıdan.'), close_lat: D('cekDikey', 'Makine; arkadan ya da karşıdan.'), machine_pulldown: D('cekDikey', 'Makine; arkadan ya da karşıdan.'), assisted_machine: D('cekDikey', 'Makine platformu bacakları kapatır; kollar görünmeli.'),
  straight_pulldown: Y(SONRA), machine_pullover: Y(MAKINE), db_pullover: Y('Yatarak, kollar başın arkasına gider.'), cable_pullover_rope: Y(SONRA),
  db_shrug: Y(KUCUK), bb_shrug: Y(KUCUK),
  // biceps
  curl: I('curl'), hammer: I('curl'), bb_curl: I('curl'), band_curl: I('curl'), cable_curl: D('curl', 'Kablo; karşıdan.'), rope_hammer: D('curl', 'Kablo; karşıdan.'), incline_curl: D('curl', 'Eğimli sehpa; yandan çek.'),
  preacher: Y('Ped kolu kapatır.'), machine_curl: Y(MAKINE),
  // bacak
  squat: I('diz'), front_squat: I('diz'), box_squat: I('diz'), goblet: I('diz'), goblet_box: I('diz'), bw_squat: I('diz'), chair_squat: I('diz'), kb_goblet: I('diz'), band_squat: I('diz'),
  smith_squat: D('diz', 'Makine çerçevesi kapatabilir.'), spanish_squat: D('diz', 'Geriye yaslanarak; yandan çek.'), squat_jump: D('diz', 'Hızlı; sıçrama.'), legpress: Y(MAKINE), hack: Y(MAKINE),
  split_squat: I('hamle', { iki: true }), bw_split: I('hamle', { iki: true }), rev_lunge: I('hamle', { iki: true }), lateral_lunge: D('hamle', 'Yana adım; karşıdan çek.', { iki: true }), lunge: D('hamle', 'Yürüyerek kadrajdan çıkılır; yerinde yap.', { iki: true }),
  step_up: D('basamak', 'Kalçanın yükselişi izlenir.', { iki: true }), bw_step_up: D('basamak', 'Kalçanın yükselişi izlenir.', { iki: true }), box_jump: D('basamak', 'Kutuya çıkış izlenir.'),
  deadlift: D('mentese', 'Plakalar bacağı kapatabilir; yandan çek.', { alttan: true }), sumo_deadlift: D('mentese', 'Plakalar bacağı kapatabilir; yandan çek.', { alttan: true }), kb_deadlift: I('mentese', { alttan: true }),
  rdl: D('mentese', 'Plakalar kapatabilir; yandan çek.'), db_rdl: I('mentese'), good_morning: D('mentese', 'Yandan çek.'), kb_swing: D('mentese', 'Hızlı, savurma.'), back_ext: D('mentese', 'Makine bacakları kapatır.'), cable_pullthrough: D('mentese', 'Kablo; yandan çek.'),
  sl_rdl: D('mentese', 'Tek bacak; yandan çek.', { iki: true }), sl_rdl_bw: D('mentese', 'Tek bacak; yandan çek.', { iki: true }),
  glute_bridge: D('kopru', 'Yerde yatış; yandan çek.'), sl_bridge: D('kopru', 'Yerde yatış; yandan çek.', { iki: true }), db_hipthrust: D('kopru', 'Yandan çek.'), hipthrust: D('kopru', 'Bar kalçayı kapatabilir; yandan çek.'),
  hipthrust_machine: Y(MAKINE), glute_kickback: Y(SONRA), glute_machine: Y(MAKINE),
  legcurl: Y(MAKINE), seated_legcurl: Y(MAKINE), legext: Y(SONRA), nordic: Y(SONRA), slider_curl: Y(SONRA),
  calf: Y(KUCUK), sl_calf: Y(KUCUK), seated_calf: Y(MAKINE), legpress_calf: Y(MAKINE), machine_calf: Y(MAKINE),
  copenhagen: Y(SONRA), copenhagen_kisa: Y(SONRA), adductor_machine: Y(MAKINE), band_walk: Y('Yana adımlar; kadraj dışına çıkılır.'), side_lying_abd: Y(SONRA), abductor_machine: Y(MAKINE), cable_abduction: Y(SONRA),
  // karın
  leg_raise: D('bacakKaldir', 'Yerde yatış; yandan çek.'), hanging_raise: D('bacakKaldir', 'Barda asılı; yandan çek.'), bar_leg_raise: D('bacakKaldir', 'Barda asılı; yandan çek.'),
  crunch: Y(KUCUK), deadbug: Y('Karşılıklı kol ve bacak; yerde yatış.'), birddog: Y('Karşılıklı kol ve bacak.'), cable_crunch: Y(SONRA), ab_machine: Y(MAKINE),
  pallof: Y('Hareket yok denecek kadar küçük; direnç tutulur.'), band_pallof: Y('Hareket yok denecek kadar küçük; direnç tutulur.'), woodchop: Y(DONME), band_woodchop: Y(DONME), russian_twist: Y(DONME), mb_rot_throw: Y(DONME),
  // sıçrama
  pogo: Y(KUCUK), drop_landing: Y('Tek iniş; sayılacak tekrar yok.'), broad_jump: Y('Öne sıçrama; kadrajdan çıkılır.'), lateral_bound: Y('Yana sıçrama; kadrajdan çıkılır.'), mb_chest_pass: Y('Top atışı.'), mb_slam: Y('Top atışı.')
};
// bir hareketin kamera bilgisi; tip: kütüphanedeki tip (s = süreli, k = koşu/kardiyo)
export function kameraBilgi(id, tip) {
  const kok = String(id).split('#')[0];
  if (tip === 's' || tip === 'k') return { durum: 'sure' };
  return HARITA[kok] || { durum: 'yok', neden: SONRA };
}

function aci(a, b, c, en) {
  const abx = (a.x - b.x) * en, aby = a.y - b.y, cbx = (c.x - b.x) * en, cby = c.y - b.y;
  let g = Math.abs((Math.atan2(aby, abx) - Math.atan2(cby, cbx)) * 180 / Math.PI); if (g > 180) g = 360 - g; return g;
}
const gor = (p) => (p ? (p.visibility == null ? 1 : p.visibility) : 0);
const kis = (v) => Math.max(0, Math.min(1, v));

// tek ölçü için durum makinesi
class Makine {
  constructor(h) { this.h = h; this.sayi = 0; this.yarimSayi = 0; this.durum = 'bekle'; this.y = null; this.enAz = 999; this.sonTekrar = -1e9; }
  isle(g, t) {
    const h = this.h; this.y = this.y == null ? g : this.y * 0.3 + g * 0.7; const y = this.y; const o = { yeni: false, yarim: false };
    if (this.durum === 'bekle') { if (y > h.yukari) this.durum = 'ust'; else if (h.alttan && y < h.asagi) { this.durum = 'alt'; this.enAz = y; } return o; }
    if (this.durum === 'ust') { if (y < h.yarim) { this.durum = 'iniyor'; this.enAz = y; } return o; }
    this.enAz = Math.min(this.enAz, y);
    if (this.durum === 'iniyor' && y < h.asagi) this.durum = 'alt';
    if (y > h.yukari) {
      if (this.durum === 'alt') { if (t - this.sonTekrar >= MIN_TEKRAR_MS) { this.sayi++; o.yeni = true; this.sonTekrar = t; } }
      else { this.yarimSayi++; o.yarim = true; }
      this.durum = 'ust';
    }
    return o;
  }
}

export class Sayac {
  // kuralAd: KURAL anahtarı · mod: 'birlikte' | 'ayri' (yalnız taraf: true kurallarda) · ek: { alttan }
  constructor(kuralAd, mod, ek) { this.ayar(kuralAd, mod, ek); }
  ayar(kuralAd, mod, ek) {
    this.kuralAd = KURAL[kuralAd] ? kuralAd : 'diz'; this.ek = ek || {};
    this.h = Object.assign({}, KURAL[this.kuralAd], this.ek.alttan ? { alttan: true } : {});
    this.mod = this.h.taraf && mod === 'ayri' ? 'ayri' : 'birlikte';
    this.m = this.mod === 'ayri' ? { l: new Makine(this.h), r: new Makine(this.h) } : { t: new Makine(this.h) };
    this.hazir = false; this.kosulTamam = true; this.taban = {};
  }
  sifirla() { this.ayar(this.kuralAd, this.mod, this.ek); }
  get sayi() { return Object.values(this.m).reduce((a, x) => a + x.sayi, 0); }
  get yarim() { return Object.values(this.m).reduce((a, x) => a + x.yarimSayi, 0); }
  get taraflar() { return this.mod === 'ayri' ? { l: this.m.l.sayi, r: this.m.r.sayi } : null; }
  get durum() { return Object.values(this.m).map((x) => x.durum).join('/'); }
  get dinlenik() { return Object.values(this.m).every((x) => x.durum === 'bekle' || x.durum === 'ust'); }
  // bir karenin noktaları → { yeni, yarim, olcu, hazir, kosul, taraf }
  isle(lm, en, t) {
    const h = this.h; const P = (ad) => lm[N[ad]];
    const var_ = (ad) => { const p = P(ad); return gor(p) >= GORUNUR && p.x > -0.02 && p.x < 1.02 && p.y > -0.02 && p.y < 1.02; };
    const sonuc = { yeni: false, yarim: false, olcu: null, hazir: false, kosul: true };
    const dinlenik = this.dinlenik;
    const olc = { l: null, r: null }; const gv = { l: 0, r: 0 }; let tek = null;
    if (h.ozel === 'acilma') {
      // bilekler arası mesafenin omuz genişliğine oranı: 1 = eller önde, ~3,2 = kollar yana açık
      if (['lOmuz', 'rOmuz', 'lBilek', 'rBilek'].every(var_)) {
        const og = Math.abs(P('lOmuz').x - P('rOmuz').x) * en; const bg = Math.hypot((P('lBilek').x - P('rBilek').x) * en, P('lBilek').y - P('rBilek').y);
        if (og > 0.04) tek = 180 - 180 * kis((bg / og - 1) / 2.2);
      }
    } else if (h.ozel === 'yukselme') {
      // kalçanın ayaktaki yüksekliğine göre yükselişi, uyluk boyuna oranla
      const yl = ['l', 'r'].filter((s) => var_(s + 'Kalca') && var_(s + 'Diz'));
      if (yl.length) {
        const ky = yl.reduce((a, s) => a + P(s + 'Kalca').y, 0) / yl.length; const uy = yl.reduce((a, s) => a + (P(s + 'Diz').y - P(s + 'Kalca').y), 0) / yl.length;
        const T = this.taban; if (dinlenik) { T.y = T.y == null ? ky : T.y * 0.97 + ky * 0.03; T.u = Math.max((T.u || 0) * 0.995, uy); }
        if (T.y != null && T.u > 0.03) tek = 180 - 180 * kis((T.y - ky) / (0.6 * T.u));
      }
    } else {
      const u = UC[h.uc];
      ['l', 'r'].forEach((s) => {
        const ad = u.map((x) => s + x); if (!ad.every(var_)) return;
        let g = aci(P(ad[0]), P(ad[1]), P(ad[2]), en); if (h.ters) g = 180 - g;
        // omuz pres: el omuzdan aşağıdaysa (kollar yanda sarkıyor) uzatma sayılmaz
        if (h.elUstte && P(s + 'Bilek').y > P(s + 'Omuz').y + 0.02) g = 180;
        olc[s] = g; gv[s] = Math.min.apply(null, ad.map((x) => gor(P(x))));
      });
      if (h.kisalma && this.mod !== 'ayri') {
        const c = h.kisalma.cift; const T = this.taban;
        ['l', 'r'].forEach((s) => {
          if (!var_(s + c[0]) || !var_(s + c[1])) return; const dy = P(s + c[1]).y - P(s + c[0]).y;
          if (dinlenik) T[s] = Math.max((T[s] || 0) * 0.995, dy);
          if (T[s] > 0.03) { const k = h.kisalma.taban + (180 - h.kisalma.taban) * kis(dy / T[s]); olc[s] = olc[s] == null ? k : Math.min(olc[s], k); }
        });
      }
    }
    const lst = ['l', 'r'].filter((s) => olc[s] != null);
    this.hazir = tek != null || lst.length > 0;
    // koşul: şınavda gövde dik duruyorsa (ayakta, diz üstü) sayma
    if (h.kosul === 'dikDegil' && this.hazir) {
      const s = gv.l >= gv.r ? 'l' : 'r';
      if (var_(s + 'Kalca') && var_(s + 'Omuz')) { const dy = P(s + 'Kalca').y - P(s + 'Omuz').y; const dx = Math.abs(P(s + 'Kalca').x - P(s + 'Omuz').x) * en; if (dy > 0.12 && dx < 0.6 * dy) { this.kosulTamam = false; sonuc.kosul = false; return sonuc; } }
    }
    this.kosulTamam = true; sonuc.hazir = this.hazir;
    if (!this.hazir) return sonuc;
    const isleM = (m, g, taraf) => { if (g == null) return; const o = m.isle(g, t); if (o.yeni && taraf) sonuc.taraf = taraf; sonuc.yeni = sonuc.yeni || o.yeni; sonuc.yarim = sonuc.yarim || o.yarim; };
    if (tek != null) { sonuc.olcu = tek; isleM(this.m.t, tek); return sonuc; }
    if (this.mod === 'ayri') { isleM(this.m.l, olc.l, 'l'); isleM(this.m.r, olc.r, 'r'); sonuc.olcu = Math.min.apply(null, lst.map((s) => olc[s])); return sonuc; }
    let g;
    if (h.bir === 'min') g = Math.min.apply(null, lst.map((s) => olc[s]));
    else if (h.bir === 'iyi') g = olc[lst.reduce((a, s) => (gv[s] > gv[a] ? s : a), lst[0])];
    else g = lst.reduce((a, s) => a + olc[s], 0) / lst.length;
    sonuc.olcu = g; isleM(this.m.t, g); return sonuc;
  }
}

// çizgi figür: kobalt kafa, kobalt çizgiler; görünmeyen noktalar çizilmez
const BAG = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];
export function ciz(ctx, lm, w, h, ayna, hazir) {
  ctx.clearRect(0, 0, w, h); if (!lm) return;
  const X = (p) => (ayna ? 1 - p.x : p.x) * w, Y = (p) => p.y * h;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = hazir ? '#4A63FF' : 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(3, w / 90);
  BAG.forEach(([a, b]) => { const p = lm[a], q = lm[b]; if (gor(p) < GORUNUR || gor(q) < GORUNUR) return; ctx.beginPath(); ctx.moveTo(X(p), Y(p)); ctx.lineTo(X(q), Y(q)); ctx.stroke(); });
  const bas = lm[0]; if (gor(bas) >= GORUNUR) { ctx.fillStyle = hazir ? '#4A63FF' : 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(X(bas), Y(bas), Math.max(8, w / 34), 0, Math.PI * 2); ctx.fill(); }
}

// model: önce GPU, olmazsa CPU
let modelSoz = null;
export function modelYukle(kok) {
  if (modelSoz) return modelSoz;
  modelSoz = (async () => {
    const v = await import(kok + 'vision_bundle.js');
    const fs = await v.FilesetResolver.forVisionTasks(kok.replace(/\/$/, ''));
    const kur = (delegate) => v.PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: kok + 'pose_landmarker_lite.task', delegate }, runningMode: 'VIDEO', numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
    try { return { lm: await kur('GPU'), islemci: 'GPU' }; } catch (e) { return { lm: await kur('CPU'), islemci: 'CPU' }; }
  })();
  modelSoz.catch(() => { modelSoz = null; });
  return modelSoz;
}
