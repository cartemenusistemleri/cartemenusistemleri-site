// COMEBACK. kamerayla tekrar sayma: sayaç kurallarının birim sınaması (yapay noktalarla hareket dizisi → tekrar sayısı)
// çalıştır: node .github/comeback-test/kamera-birim.mjs
import { Sayac, KURAL, HARITA, kameraBilgi, ogrenSifirla } from '../../comeback/kamera/sayac.js';
import { createRequire } from 'node:module';
const K = createRequire(import.meta.url)('../../comeback/kutuphane.js');
const rnd = (() => { let x = 7; return () => ((x = (x * 16807) % 2147483647) / 2147483647); })();
const bos = (vis = 1) => Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0 })).map((p) => ({ ...p, visibility: vis === 1 ? 0 : vis }));
const nk = (x, y, v = 1) => ({ x, y, visibility: v });
const g = (a, s = 6) => a + (rnd() - 0.5) * s;
const I = { lO: 11, rO: 12, lD: 13, rD: 14, lB: 15, rB: 16, lK: 23, rK: 24, lZ: 25, rZ: 26, lA: 27, rA: 28 };
// yandan ayakta gövde + bacak: diz açısı gd, kalça (gövde–uyluk) açısı gk
function yan({ diz = 175, kalca = 175, vis = 1 }) {
  const lm = bos(); const ayak = { x: 0.5, y: 0.95 }; const dz = { x: 0.5, y: 0.72 };
  const r = (180 - diz) * Math.PI / 180; const kl = { x: dz.x - Math.sin(r) * 0.23, y: dz.y - Math.cos(r) * 0.23 };
  // gövde: uyluk doğrultusuna göre kalca açısı kadar
  const uy = Math.atan2(dz.y - kl.y, dz.x - kl.x); const gv = uy + (kalca * Math.PI / 180); const om = { x: kl.x + Math.cos(gv) * 0.25, y: kl.y + Math.sin(gv) * 0.25 };
  for (const s of ['l', 'r']) { lm[I[s + 'A']] = nk(ayak.x, ayak.y, vis); lm[I[s + 'Z']] = nk(dz.x, dz.y, vis); lm[I[s + 'K']] = nk(kl.x, kl.y, vis); lm[I[s + 'O']] = nk(om.x, om.y, vis); }
  return lm;
}
// karşıdan squat / hamle: kalça iner, 2B diz açısı düz kalır. d: 0 ayakta, 1 kalça diz hizasında; tek: yalnız sol bacağın uyluğu kısalır (hamle)
function onden(d, tek) {
  const lm = bos(); const dizY = 0.72, kY = (dd) => dizY - 0.22 * (1 - dd) + (rnd() - 0.5) * 0.006;
  lm[I.lK] = nk(0.45, kY(d)); lm[I.rK] = nk(0.55, kY(tek ? d * 0.15 : d)); lm[I.lZ] = nk(0.44, dizY); lm[I.rZ] = nk(0.56, dizY); lm[I.lA] = nk(0.45, 0.95); lm[I.rA] = nk(0.55, 0.95);
  lm[I.lO] = nk(0.44, kY(d) - 0.25); lm[I.rO] = nk(0.56, kY(d) - 0.25); return lm;
}
// karşıdan kollar: dirsek açısı (curl/pres) ya da omuz açısı (yan). pres: dirsek omuz hizasında, ön kol yukarı
function kol(gl, gr, tur) {
  const lm = bos();
  for (const [s, a, ox, yon] of [['l', gl, 0.4, -1], ['r', gr, 0.6, 1]]) {
    lm[I[s + 'O']] = nk(ox, 0.35); lm[I[s + 'K']] = nk(ox, 0.7);
    if (tur === 'yan') { const r = a * Math.PI / 180; lm[I[s + 'D']] = nk(ox + yon * Math.sin(r) * 0.2, 0.35 + Math.cos(r) * 0.2); lm[I[s + 'B']] = nk(ox + yon * Math.sin(r) * 0.38, 0.35 + Math.cos(r) * 0.38); }
    else if (tur === 'pres') { // üst kol aşağı-yandan yukarı döner, dirsek açılır; ön kol hep yukarı bakan yönde
      const f = Math.max(0, Math.min(1, (a - 80) / 90)); const th = (-20 + 100 * f) * Math.PI / 180; const d = { x: ox + yon * Math.cos(th) * 0.16, y: 0.35 - Math.sin(th) * 0.16 };
      const ua = Math.atan2(0.35 - d.y, ox - d.x); const c = [1, -1].map((k) => { const fa = ua + k * (a * Math.PI / 180); return { x: d.x + Math.cos(fa) * 0.17, y: d.y + Math.sin(fa) * 0.17 }; }).sort((p, q) => p.y - q.y)[0];
      lm[I[s + 'D']] = nk(d.x, d.y); lm[I[s + 'B']] = nk(c.x, c.y); }
    else { lm[I[s + 'D']] = nk(ox, 0.55); const r = (180 - a) * Math.PI / 180; lm[I[s + 'B']] = nk(ox + yon * Math.sin(r) * 0.18, 0.55 + Math.cos(r) * 0.18); }
  }
  return lm;
}
// yandan yatay gövde (şınav / yerde): dirsek açısı; dik: true → ayakta (gövde dik)
function govdeDirsek(a, dik) {
  const lm = bos(); const om = dik ? nk(0.5, 0.3) : nk(0.3, 0.55); const kl = dik ? nk(0.5, 0.6) : nk(0.7, 0.58);
  const r = (180 - a) * Math.PI / 180; const dr = nk(om.x + 0.14 * Math.sin(r / 2), om.y + 0.14 * Math.cos(r / 2)); const bl = nk(dr.x - 0.14 * Math.sin(r / 2), dr.y + 0.14 * Math.cos(r / 2));
  lm[I.lO] = om; lm[I.lK] = kl; lm[I.lD] = dr; lm[I.lB] = bl; return lm;
}
const acilmaKare = (oran) => { const lm = bos(); lm[I.lO] = nk(0.42, 0.35); lm[I.rO] = nk(0.58, 0.35); lm[I.lB] = nk(0.5 - 0.08 * oran, 0.36); lm[I.rB] = nk(0.5 + 0.08 * oran, 0.36); return lm; };
const basamakKare = (yuk) => { const lm = bos(); for (const [s, x] of [['l', 0.46], ['r', 0.54]]) { lm[I[s + 'K']] = nk(x, 0.5 - yuk + (rnd() - 0.5) * 0.004); lm[I[s + 'Z']] = nk(x, 0.72 - yuk); } return lm; };
const dalga = (n, ust, alt, yarimKare, bekle = 3, bas = 12) => { const l = []; for (let i = 0; i < bas; i++) l.push(ust); for (let k = 0; k < n; k++) { for (let i = 1; i <= yarimKare; i++) l.push(ust - (ust - alt) * i / yarimKare); for (let i = 1; i <= yarimKare; i++) l.push(alt + (ust - alt) * i / yarimKare); for (let i = 0; i < bekle; i++) l.push(ust); } return l; };
let hep = true, n = 0;
function dene(ad, kural, mod, kareler, beklenen, o = {}) {
  if (!o.ogrenKalsin) ogrenSifirla(); const s = new Sayac(kural, mod, o.ek); let t = 0, yo = 0; for (const lm of kareler) { t += o.dt || 33; if (s.isle(lm, 1, t).yarim) yo++; }
  const sayi = s.taraflar ? s.taraflar : s.sayi; const ok = JSON.stringify(sayi) === JSON.stringify(beklenen) && (o.yarim == null || yo === o.yarim); n++;
  console.log((ok ? '✓ ' : '✗ ') + ad + ': ' + JSON.stringify(sayi) + (o.yarim != null ? ' · yarım ' + yo : '') + (ok ? '' : '  (beklenen ' + JSON.stringify(beklenen) + (o.yarim != null ? ' · yarım ' + o.yarim : '') + ')')); hep = hep && ok;
}
// squat
dene('squat yandan 10 (90°)', 'diz', 0, dalga(10, 172, 90, 15).map((a) => yan({ diz: g(a) })), 10);
dene('squat yandan 120° sayılır', 'diz', 0, dalga(6, 172, 120, 15).map((a) => yan({ diz: g(a) })), 6);
dene('squat yandan çeyrek (145°) sayılmaz, uyarı', 'diz', 0, dalga(4, 172, 145, 15).map((a) => yan({ diz: g(a) })), 0, { yarim: 4 });
dene('squat karşıdan paralele yakın sayılır', 'diz', 0, dalga(8, 0, 0.75, 15).map((d) => onden(d)), 8);
dene('squat karşıdan yarım sayılmaz, uyarı', 'diz', 0, dalga(5, 0, 0.45, 15).map((d) => onden(d)), 0, { yarim: 5 });
// hamle: yalnız ön bacak iner
dene('lunge karşıdan (tek uyluk kısalır) 8', 'hamle', 0, dalga(8, 0, 0.8, 14).map((d) => onden(d, true)), 8);
dene('lunge yandan 10', 'hamle', 0, dalga(10, 172, 95, 14).map((a) => yan({ diz: g(a) })), 10);
// menteşe
dene('RDL yandan 8 (kalça 100°)', 'mentese', 0, dalga(8, 172, 100, 16).map((a) => yan({ kalca: g(a) })), 8);
dene('RDL sığ (140°) sayılmaz, uyarı', 'mentese', 0, dalga(4, 172, 140, 16).map((a) => yan({ kalca: g(a, 4) })), 0, { yarim: 4 });
dene('deadlift yerden başlar (alttan) 5', 'mentese', 0, (() => { const l = []; for (let i = 0; i < 10; i++) l.push(85); for (let k = 0; k < 5; k++) { for (let i = 1; i <= 14; i++) l.push(85 + 87 * i / 14); for (let i = 0; i < 4; i++) l.push(172); for (let i = 1; i <= 14; i++) l.push(172 - 87 * i / 14); for (let i = 0; i < 3; i++) l.push(85); } return l.map((a) => yan({ kalca: g(a), diz: 150 })); })(), 5, { ek: { alttan: true } });
// köprü (ters): yerde 120° → tepe 172°
dene('glute bridge 10', 'kopru', 0, dalga(10, 120, 172, 12).map((a) => yan({ kalca: g(a, 4), diz: 90 })), 10);
dene('glute bridge yarım (150°) sayılmaz', 'kopru', 0, dalga(4, 120, 150, 12).map((a) => yan({ kalca: g(a, 3), diz: 90 })), 0, { yarim: 4 });
// şınav
dene('şınav hızlı (12 kare/sn) 10', 'sinav', 0, dalga(10, 170, 85, 4, 1).map((a) => govdeDirsek(g(a))), 10, { dt: 83 });
dene('şınav yavaş 6', 'sinav', 0, dalga(6, 170, 80, 25).map((a) => govdeDirsek(g(a))), 6);
dene('ayakta kol bükmek şınav sayılmaz', 'sinav', 0, dalga(5, 170, 80, 12).map((a) => govdeDirsek(g(a), true)), 0);
dene('bench dips 8', 'dips', 0, dalga(8, 170, 90, 12).map((a) => govdeDirsek(g(a), true)), 8);
// omuz pres (ters + el omuzun üstünde)
dene('omuz pres 8', 'pres', 0, dalga(8, 80, 170, 12).map((a) => kol(g(a), g(a), 'pres')), 8);
dene('omuz pres tam uzatmadan (135°) sayılmaz', 'pres', 0, dalga(4, 80, 135, 12).map((a) => kol(g(a, 4), g(a, 4), 'pres')), 0, { yarim: 4 });
dene('kollar yanda sarkarken pres sayılmaz', 'pres', 0, dalga(5, 170, 60, 12).map((a) => kol(g(a), g(a))), 0);
dene('omuz pres sağ-sol ayrı', 'pres', 'ayri', dalga(4, 80, 170, 12).map((a) => kol(g(a), 80, 'pres')).concat(dalga(6, 80, 170, 12).map((a) => kol(80, g(a), 'pres'))), { l: 4, r: 6 });
// göğüs pres: alttan başlar
dene('floor press alttan başlar 6', 'gogus', 0, (() => { const l = []; for (let i = 0; i < 10; i++) l.push(88); for (let k = 0; k < 6; k++) { for (let i = 1; i <= 12; i++) l.push(88 + 82 * i / 12); for (let i = 1; i <= 12; i++) l.push(170 - 82 * i / 12); for (let i = 0; i < 3; i++) l.push(88); } return l.map((a) => govdeDirsek(g(a))); })(), 6);
// curl
{ const l = []; for (let i = 0; i < 12; i++) l.push(kol(170, 170)); for (let k = 0; k < 6; k++) for (const tf of ['l', 'r']) for (const a of dalga(1, 170, 40, 10, 2, 0)) l.push(tf === 'l' ? kol(g(a), 170) : kol(170, g(a)));
  dene('curl sırayla 6+6 ayrı', 'curl', 'ayri', l, { l: 6, r: 6 }); dene('curl sırayla 6+6 birlikte', 'curl', 'birlikte', l, 12); }
dene('curl birlikte 8', 'curl', 0, dalga(8, 170, 40, 10).map((a) => kol(g(a), g(a))), 8);
dene('curl yarım (100°) sayılmaz', 'curl', 0, dalga(4, 170, 100, 10).map((a) => kol(g(a), g(a))), 0, { yarim: 4 });
// triceps
dene('baş üstü triceps 8', 'uzatma', 0, dalga(8, 170, 60, 12).map((a) => govdeDirsek(g(a), true)), 8);
dene('pushdown 10 (ters)', 'itis', 0, dalga(10, 85, 170, 10).map((a) => govdeDirsek(g(a), true)), 10);
// lateral
dene('lateral raise 8', 'yan', 0, dalga(8, 15, 90, 12).map((a) => kol(g(a), g(a), 'yan')), 8);
dene('lateral raise yarım (55°) sayılmaz', 'yan', 0, dalga(4, 15, 55, 12).map((a) => kol(g(a), g(a), 'yan')), 0, { yarim: 4 });
dene('lateral raise ayrı sol 5 sağ 3', 'yan', 'ayri', dalga(5, 15, 90, 12).map((a) => kol(g(a), 15, 'yan')).concat(dalga(3, 15, 90, 12).map((a) => kol(15, g(a), 'yan'))), { l: 5, r: 3 });
// çekiş
dene('barfiks 6', 'cekDikey', 0, dalga(6, 170, 60, 14).map((a) => kol(g(a), g(a))), 6);
dene('row 10', 'cekYatay', 0, dalga(10, 168, 85, 12).map((a) => govdeDirsek(g(a))), 10);
// bacak kaldırma
dene('leg raise 10', 'bacakKaldir', 0, dalga(10, 172, 95, 14).map((a) => yan({ kalca: g(a) })), 10);
// pull-apart
dene('pull-apart 12', 'acilma', 0, dalga(12, 0.9, 3.3, 10).map((o) => acilmaKare(o + (rnd() - 0.5) * 0.1)), 12);
dene('pull-apart sığ açılış sayılmaz', 'acilma', 0, dalga(4, 0.9, 2.0, 10).map((o) => acilmaKare(o)), 0, { yarim: 4 });
// kişisel derinlik: aynı derinlikte iki 'neredeyse tam' tekrar → öğrenilir, ikisi de sayılır, sonrakiler sayılır
dene('pull-apart neredeyse tam ×4: 2. tekrarda öğrenir, 4 sayar', 'acilma', 0, dalga(4, 0.9, 2.3, 10).map((o) => acilmaKare(o)), 4);
dene('squat 138° ×5 (kural 130 ister): öğrenir, 5 sayar', 'diz', 0, dalga(5, 172, 138, 15).map((a) => yan({ diz: g(a) })), 5);
dene('öğrenilen derinlik sonraki sette de geçerli', 'diz', 0, dalga(3, 172, 139, 15).map((a) => yan({ diz: g(a) })), 3, { ogrenKalsin: true });
dene('squat dipleri tutarsız (135°/146°) öğrenilmez', 'diz', 0, [].concat(...[135, 146, 135, 146].map((d) => dalga(1, 172, d, 15))).map((a) => yan({ diz: g(a) })), 0, { yarim: 4 });
// tek karelik sıçrama sayılmaz; gerçek hızlı hareket sayılır
dene('tek karelik sıçrama (172→80→172) sayılmaz', 'diz', 0, [].concat(Array(10).fill(172), [80], Array(10).fill(172), [80], Array(10).fill(172)).map((a) => yan({ diz: a })), 0);
dene('hızlı şınav 10 (kare başına ~27°, 18 kare/sn)', 'sinav', 0, dalga(10, 170, 85, 3, 1).map((a) => govdeDirsek(g(a))), 10, { dt: 55 });
// step-up
dene('step-up 10 (30 cm ≈ uyluğun 0,65 katı)', 'basamak', 0, dalga(10, 0, 0.14, 12, 6, 30).map((y) => basamakKare(y)), 10);
dene('yerinde hafif sallanma step-up sayılmaz', 'basamak', 0, dalga(8, 0, 0.02, 10, 3, 30).map((y) => basamakKare(y)), 0);
{ const s = new Sayac('diz'); let t = 0; for (const a of dalga(5, 172, 90, 15)) { t += 33; s.isle(yan({ diz: a, vis: 0.2 }), 1, t); } n++; console.log((s.sayi === 0 ? '✓ ' : '✗ ') + 'noktalar görünmüyorken sayım yok'); hep = hep && s.sayi === 0; }
// ikinci tur kuralları
dene('leg press yandan 8 (165° → 85°)', 'bacakIt', 0, dalga(8, 165, 85, 14).map((a) => yan({ diz: g(a) })), 8);
dene('leg press sığ (145°) sayılmaz', 'bacakIt', 0, dalga(4, 165, 145, 14).map((a) => yan({ diz: g(a, 3) })), 0);
dene('leg curl 8 (172° → 80°)', 'bacakBuk', 0, dalga(8, 172, 80, 12).map((a) => yan({ diz: g(a) })), 8);
dene('leg extension 10 (90° → 170°)', 'bacakUzat', 0, dalga(10, 90, 170, 12).map((a) => yan({ diz: g(a, 4) })), 10);
dene('leg extension yarım (135°) sayılmaz', 'bacakUzat', 0, dalga(4, 90, 135, 12).map((a) => yan({ diz: g(a, 3) })), 0, { yarim: 4 });
dene('bird dog 8 (kalça 90° → 170°)', 'kalcaUzat', 0, dalga(8, 90, 170, 12).map((a) => yan({ kalca: g(a, 4), diz: 170 })), 8);
dene('kablo crunch 8 (160° → 95°)', 'karin', 0, dalga(8, 160, 95, 12).map((a) => yan({ kalca: g(a, 4), diz: 90 })), 8);
dene('düz kol pulldown 8 (125° → 15°)', 'kolIndir', 0, dalga(8, 125, 15, 12).map((a) => kol(g(a), g(a), 'yan')), 8);
dene('dambıl pullover 8 (90° → 165°)', 'pullover', 0, dalga(8, 90, 165, 12).map((a) => kol(g(a, 4), g(a, 4), 'yan')), 8);
dene('kablo crossover 10 (açık → kapalı)', 'kapanma', 0, dalga(10, 3.2, 0.5, 10).map((o) => acilmaKare(o + (rnd() - 0.5) * 0.1)), 10);
dene('kablo crossover yarım kapanış sayılmaz', 'kapanma', 0, dalga(4, 3.2, 1.9, 10).map((o) => acilmaKare(o)), 0, { yarim: 4 });
{ const dizKare = (oran) => { const lm = bos(); lm[I.lK] = nk(0.45, 0.6); lm[I.rK] = nk(0.55, 0.6); lm[I.lZ] = nk(0.5 - 0.05 * oran, 0.68); lm[I.rZ] = nk(0.5 + 0.05 * oran, 0.68); return lm; };
  dene('abduktor makinesi 8', 'dizAc', 0, dalga(8, 0.9, 2.8, 10).map((o) => dizKare(o + (rnd() - 0.5) * 0.08)), 8);
  dene('adduktor makinesi 8', 'dizKapa', 0, dalga(8, 2.8, 0.9, 10).map((o) => dizKare(o + (rnd() - 0.5) * 0.08)), 8); }
{ const bacak = (a) => { const lm = bos(); const r = a * Math.PI / 180; lm[I.lK] = nk(0.47, 0.55); lm[I.rK] = nk(0.53, 0.55); lm[I.lZ] = nk(0.47, 0.78); lm[I.rZ] = nk(0.53 + Math.sin(r) * 0.23, 0.55 + Math.cos(r) * 0.23); return lm; };
  dene('glute kickback 8 (3° → 38°)', 'bacakAc', 0, dalga(8, 3, 38, 10).map((a) => bacak(g(a, 3))), 8);
  dene('bacak hafif oynarken (15°) sayılmaz', 'bacakAc', 0, dalga(6, 3, 15, 10).map((a) => bacak(g(a, 2))), 0); }
{ const el = (v, yat) => { const lm = bos(); for (const [s, x] of [['l', 0.45], ['r', 0.55]]) { if (yat) { lm[I[s + 'O']] = nk(0.3, 0.6); lm[I[s + 'K']] = nk(0.6, 0.6); lm[I[s + 'B']] = nk(0.3, 0.6 - v * 0.3); } else { lm[I[s + 'O']] = nk(x, 0.3); lm[I[s + 'K']] = nk(x, 0.6); lm[I[s + 'B']] = nk(x, 0.3 - v * 0.3); } } return lm; };
  dene('sağlık topu yere vurma 6 (baş üstü → kalça altı)', 'yukaridanAsagi', 0, dalga(6, 0.5, -1.3, 6).map((v) => el(v)), 6);
  dene('woodchop alttan başlar 5', 'yukaridanAsagi', 0, (() => { const l = []; for (let i = 0; i < 10; i++) l.push(-1.2); for (let k = 0; k < 5; k++) { for (let i = 1; i <= 10; i++) l.push(-1.2 + 1.6 * i / 10); for (let i = 1; i <= 10; i++) l.push(0.4 - 1.6 * i / 10); } return l; })().map((v) => el(v)), 5);
  dene('dambıl fly yatarak 8', 'yatarakEl', 0, dalga(8, 1.2, 0.12, 12).map((v) => el(v + (rnd() - 0.5) * 0.04, true)), 8);
  dene('dambıl fly yarım iniş sayılmaz', 'yatarakEl', 0, dalga(4, 1.2, 0.5, 12).map((v) => el(v, true)), 0, { yarim: 4 }); }
{ const rot = (r, yan_) => { const lm = bos(); lm[I.lO] = nk(0.42, 0.3); lm[I.rO] = nk(0.58, 0.3); lm[I.lD] = nk(0.4, 0.5); lm[I.lB] = nk(0.4, 0.68); lm[I.rD] = nk(0.6, 0.5); lm[I.rB] = yan_ ? nk(0.6, 0.5 - r * 0.2) : nk(0.6 + r * 0.2, 0.5); return lm; };
  dene('dış rotasyon ayakta 8 (çalışmayan kol sarkıyor)', 'disRot', 0, dalga(8, -0.85, 0.5, 10).map((r) => rot(r + (rnd() - 0.5) * 0.05)), 8);
  dene('dış rotasyon yarım (kameraya kadar) sayılmaz', 'disRot', 0, dalga(4, -0.85, 0, 10).map((r) => rot(r)), 0, { yarim: 4 });
  dene('dış rotasyon yan yatarak 8', 'disRotYan', 0, dalga(8, -0.8, 0.6, 10).map((r) => { const lm = rot(r, true); lm[I.lD] = nk(0.4, 0.5, 0); lm[I.lB] = nk(0.4, 0.68, 0); return lm; }), 8); }
{ const silk = (k) => { const lm = bos(); lm[0] = nk(0.5, 0.22); lm[I.lO] = nk(0.38, 0.4 - k + (rnd() - 0.5) * 0.004); lm[I.rO] = nk(0.62, 0.4 - k + (rnd() - 0.5) * 0.004); return lm; };
  dene('shrug 8 (omuz 4 birim yükselir)', 'silkme', 0, dalga(8, 0, 0.04, 8, 3, 30).map((k) => silk(k)), 8);
  dene('omuz titrerken shrug sayılmaz', 'silkme', 0, dalga(8, 0, 0.006, 8, 3, 30).map((k) => silk(k)), 0); }
dene('calf raise 10 (kalça uyluğun 0,14 katı yükselir)', 'topuk', 0, dalga(10, 0, 0.03, 8, 3, 30).map((y) => basamakKare(y)), 10);
dene('yerinde durma calf raise sayılmaz', 'topuk', 0, dalga(8, 0, 0.003, 8, 3, 30).map((y) => basamakKare(y)), 0);
{ const tw = (d) => { const lm = bos(); lm[I.lO] = nk(0.42, 0.35); lm[I.rO] = nk(0.58, 0.35); lm[I.lB] = nk(0.5 + d * 0.16 - 0.02, 0.5); lm[I.rB] = nk(0.5 + d * 0.16 + 0.02, 0.5); return lm; };
  const sal = (n, gen, kare) => { const l = []; for (let i = 0; i < 10; i++) l.push(0); let y = 0; for (let k = 0; k < n; k++) { const h = k % 2 ? -gen : gen; for (let i = 1; i <= kare; i++) l.push(y + (h - y) * i / kare); y = h; l.push(h, h); } return l; };
  dene('Russian twist 12 dokunuş', 'donus', 0, sal(12, 1, 10).map((d) => tw(d + (rnd() - 0.5) * 0.06)), 12);
  dene('Russian twist hızlı (12 kare/sn) 10', 'donus', 0, sal(10, 1, 3).map((d) => tw(d)), 10, { dt: 83 });
  dene('eller ortada oynarken twist sayılmaz', 'donus', 0, sal(10, 0.25, 6).map((d) => tw(d)), 0); }
dene('amut şınavı 5 (dirsek 170° → 85°)', 'amut', 0, dalga(5, 170, 85, 14).map((a) => { const lm = govdeDirsek(g(a), true); lm.forEach((p) => { p.y = 1 - p.y; }); return lm; }), 5);
// harita bütünlüğü
{ const ids = Object.keys(K.HAREKET); const say = { iyi: 0, dene: 0, sure: 0, yok: 0 }; let sorun = [];
  ids.forEach((id) => { const b = kameraBilgi(id, K.HAREKET[id].tip); say[b.durum]++; if (b.kural && !KURAL[b.kural]) sorun.push(id + ': kural yok ' + b.kural); if (b.durum !== 'sure' && !HARITA[id]) sorun.push(id + ': haritada yok'); });
  Object.keys(HARITA).forEach((id) => { if (!K.HAREKET[id]) sorun.push(id + ': kütüphanede yok'); });
  n++; const ok = !sorun.length; hep = hep && ok; console.log((ok ? '✓ ' : '✗ ') + 'harita: ' + ids.length + ' hareket · ' + JSON.stringify(say) + (ok ? '' : ' · ' + sorun.join('; '))); }
console.log(hep ? n + ' sınama geçti.' : 'HATA VAR'); process.exit(hep ? 0 : 1);
