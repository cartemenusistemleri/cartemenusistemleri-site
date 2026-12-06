// Görsel hata tanısı (tarayıcı gerekmez). denetle.mjs "çözülüyor mu"ya bakar; bu "göze batıyor mu"ya bakar:
//   dirsek / diz atlaması (bir karede ters yana dönme) · ip, bant, kablo gövdenin içinden geçiyor mu · eldeki ağırlık gövdeye, bacağa, kafaya giriyor mu · el, ön kol kafaya giriyor mu
//   kendi içine girme (el, ön kol, dirsek gövdeye ya da bacağa; ayak öbür bacağa) · gövde ekipmana giriyor mu (ped, kutu, sehpa, boru, kule)
//   node tani.mjs [tarif ...]      → sorunları büyükten küçüğe yazar (çıkış kodu hep 0; karar göz ile verilir)
import { bedenSec, olcu, iskelet, pozAl, toplamSure, kokUygula, ipAc, YUK } from './motor.js';
const YK = Math.max(1, Math.min(5, +process.env.YUK || 3)), DS = YUK.dambil[YK - 1][0], KS = YUK.kb[YK - 1], DU = 0.078 + 0.032 * YUK.dambil[YK - 1][1]; /* ağırlıklar taranan yük kademesinin ölçüsünde */
import { tarifler } from './hareketler.js';
bedenSec('nokta'); const o = olcu(), { L, R, KAFA } = o, T = tarifler(o);
const rad = (d) => d * Math.PI / 180, ADIM = 160;
const fark = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], (a[2] || 0) - (b[2] || 0));
const dogruUzak = (P, A, B) => { const ab = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], ap = [P[0] - A[0], P[1] - A[1], P[2] - A[2]], l2 = ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2 || 1e-9, s = Math.max(0, Math.min(1, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / l2)); return fark(P, [A[0] + ab[0] * s, A[1] + ab[1] * s, A[2] + ab[2] * s]); };
// gövde hacimleri: P noktası ne kadar içeride (artı: içinde, metre) ve hangi parçada
function icinde(k, P, haric = []) {
  let en = [-9, ''];
  const koy = (d, ad) => { if (!haric.includes(ad) && d > en[0]) en = [d, ad]; };
  { const t = rad(k.t), u = [Math.sin(t), Math.cos(t)], n = [Math.cos(t), -Math.sin(t)], dx = P[0] - k.kalca[0], dy = P[1] - k.kalca[1], a = dx * u[0] + dy * u[1], f = dx * n[0] + dy * n[1], d = rad(k.don || 0), z = P[2] || 0;
    const g = f * Math.cos(d) - z * Math.sin(d), w = f * Math.sin(d) + z * Math.cos(d); koy(Math.min((1 - Math.hypot(g / R.govde[0], w / R.govde[1])) * R.govde[0], a + 0.02, L.govde - a), 'gövde'); } // gövde eliptik silindir (çizimdeki gibi)
  koy((k.kafaYari || KAFA) - fark(P, k.kafa), 'kafa');
  for (const y of [1, -1]) { const b = k.bacaklar[y], c = k.kollar[y], ad = y === 1 ? 'yakın ' : 'uzak ';
    koy(R.uyluk[0] - dogruUzak(P, b.kalca, b.diz), ad + 'uyluk'); koy(R.baldir[0] - dogruUzak(P, b.diz, b.bilek), ad + 'baldır');
    koy(R.pazu[0] - dogruUzak(P, c.omuz, c.dirsek), ad + 'üst kol'); koy(R.onkol[0] - dogruUzak(P, c.dirsek, c.el), ad + 'ön kol'); }
  return en;
}
// bir ucun değdiği uzuvlar: ip oradan çıktığı için o uzvun içinden geçmesi hata sayılmaz
const degen = (k, P) => { const L_ = []; for (const y of [1, -1]) { const b = k.bacaklar[y], c = k.kollar[y], ad = y === 1 ? 'yakın ' : 'uzak ';
  if (dogruUzak(P, c.dirsek, c.el) < 0.1) L_.push(ad + 'ön kol'); if (fark(P, c.dirsek) < 0.1) L_.push(ad + 'üst kol'); if (dogruUzak(P, b.diz, b.bilek) < 0.12 || fark(P, b.parmak) < 0.14) L_.push(ad + 'baldır'); if (dogruUzak(P, b.kalca, b.diz) < 0.11) L_.push(ad + 'uyluk'); } if (fark(P, k.kalca) < 0.16 || fark(P, k.omuz) < 0.16) L_.push('gövde'); return L_; };
const secili = process.argv.slice(2), rapor = [];
for (const [ad, h] of Object.entries(T)) {
  if (secili.length && !secili.includes(ad)) continue;
  const top = toplamSure(h), eq = h.ekipman || [], S = {}; let once = null;
  const yaz = (ne, v, ek) => { if (!S[ne] || v > S[ne][0]) S[ne] = [v, ek || '']; };
  for (let i = 0; i <= ADIM; i++) {
    const zaman = top * i / ADIM, p = pozAl(h, zaman); if (process.env.YUK) p._yuk = +process.env.YUK; /* YUK=1..5: o yük kademesinde tara */ const k = iskelet(p);
    // 1) atlama: eklem, komşu uçlardan çok daha hızlı yer değiştiriyorsa ters yana dönmüştür
    if (once) for (const y of [1, -1]) { const c = k.kollar[y], c0 = once.kollar[y], b = k.bacaklar[y], b0 = once.bacaklar[y];
      const dk = fark(c.dirsek, c0.dirsek) - Math.max(fark(c.omuz, c0.omuz), fark(c.el, c0.el)); if (dk > 0.05) yaz((y === 1 ? 'yakın' : 'uzak') + ' dirsek atlıyor', dk, 't=' + zaman.toFixed(2));
      const dd = fark(b.diz, b0.diz) - Math.max(fark(b.kalca, b0.kalca), fark(b.bilek, b0.bilek)); if (dd > 0.05) yaz((y === 1 ? 'yakın' : 'uzak') + ' diz atlıyor', dd, 't=' + zaman.toFixed(2)); }
    once = k;
    // açıyla yazılan kolda dirsek ters bükülüyor mu (ön kol üst kolun gerisine düşerse)
    if (!p.kolIk && p.pazu != null && (p.onkol || 0) - (p.pazu || 0) < -6) yaz('dirsek ters bükülüyor (derece)', (p.pazu || 0) - (p.onkol || 0), 't=' + zaman.toFixed(2));
    const kw = kokUygula(k, p).kw;
    // 5) kendi içine girme (yerel koordinatta): el, ön kol ortası, dirsek gövdeye ve bacaklara; bilek ve ayak ucu öbür bacağa
    for (const y of [1, -1]) { const c = k.kollar[y], b = k.bacaklar[y], bu = y === 1 ? 'yakın ' : 'uzak ', ob = y === 1 ? 'uzak ' : 'yakın ', kol = [bu + 'üst kol', bu + 'ön kol', ob + 'üst kol', ob + 'ön kol', 'kafa'];
      const bak = (P, r, ne, esik, haric) => { const [d, parca] = icinde(k, P, haric); if (d + r > esik) yaz(bu + ne + ' ' + parca + ' içine giriyor', d + r, 't=' + zaman.toFixed(2)); };
      bak(c.el, R.el, 'el', 0.042, kol); bak(c.dirsek.map((v, j) => (v + c.el[j]) / 2), R.onkol[0], 'ön kol', 0.04, kol); bak(c.dirsek.map((v, j) => v + (c.el[j] - v) * 0.25), R.onkol[0], 'ön kol', 0.04, kol); bak(c.dirsek, R.pazu[1], 'dirsek', 0.045, kol);
      const bacak = [bu + 'uyluk', bu + 'baldır', 'gövde', 'kafa', ...kol]; bak(b.bilek, R.ayak[0], 'bilek', 0.055, bacak); bak(b.parmak, R.ayak[1], 'ayak ucu', 0.055, bacak); bak(b.diz, R.baldir[0], 'diz', 0.06, [...bacak, ob + 'uyluk']); }
    // 6) gövde ekipmana giriyor mu: ped ve kutular (duran + hareketli), borular, kule
    { const nok = [[kw.kafa, k.kafaYari || KAFA, 'kafa'], [kw.kalca, R.govde[0], 'kalça'], [kw.boyunAlt.map((v, j) => (v + kw.kalca[j]) / 2), R.govde[0], 'gövde'], [kw.omuz, R.govde[0], 'göğüs']];
      for (const y of [1, -1]) { const c = kw.kollar[y], b = kw.bacaklar[y], bu = y === 1 ? 'yakın ' : 'uzak '; nok.push([c.el, R.el, bu + 'el'], [c.dirsek, R.pazu[1], bu + 'dirsek'], [b.diz, R.baldir[0], bu + 'diz'], [b.bilek, R.ayak[0], bu + 'bilek'], [b.parmak, R.ayak[1], bu + 'ayak ucu'], [b.kalca.map((v, j) => (v + b.diz[j]) / 2), R.uyluk[1], bu + 'uyluk'], [b.diz.map((v, j) => (v + b.bilek[j]) / 2), R.baldir[1], bu + 'baldır']); }
      const kutuDal = (P, C, ex, hx, hy, hz) => { const dx = P[0] - C[0], dy = P[1] - C[1], l = [dx * ex[0] + dy * ex[1], -dx * ex[1] + dy * ex[0], (P[2] || 0) - (C[2] || 0)], hh = [hx, hy, hz], q = l.map((v, j) => Math.abs(v) - hh[j]); return q.every((v) => v < 0) ? Math.max(...q) : Math.hypot(...q.map((v) => Math.max(v, 0))); }; // işaretli uzaklık (eksi: içinde)
      for (const q of (h.ped || []).concat(h.hped ? h.hped(kw, p) : [])) { const dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], w = Math.hypot(dx, dy) || 1e-6;
        for (const [P, r, ne] of nok) { const d = r - kutuDal(P, [(q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2, q.zc || 0], [dx / w, dy / w], w / 2, (q.kalin || 0.07) / 2, q.z || 0.3); if (d > 0.04) yaz(ne + ' pede/kutuya giriyor', d, 't=' + zaman.toFixed(2)); } }
      for (const q of h.direk || []) for (const [P, r, ne] of nok) { if (ne.endsWith(' el')) continue; /* el boruyu tutar */ const d = r + (q.r || 0.018) - dogruUzak(P, [q.a[0], q.a[1], q.a[2] || 0], [q.b[0], q.b[1], q.b[2] || 0]); if (d > 0.04) yaz(ne + ' boruya giriyor', d, 't=' + zaman.toFixed(2)); }
      for (const q of h.kule || []) for (const [P, r, ne] of nok) { const rx = P[0] - q.x, rz = (P[2] || 0) - (q.z || 0), lx = rx * q.dir[0] + rz * q.dir[1], lz = -rx * q.dir[1] + rz * q.dir[0], d = r - kutuDal([lx, P[1], lz], [0.19, q.h / 2, 0], [1, 0], 0.19, q.h / 2, 0.06); if (d > 0.03) yaz(ne + ' kuleye giriyor', d, 't=' + zaman.toFixed(2)); } }
    // 2) ip, bant, kablo, makine kolu
    if (h.ip && !(p.kok && p.kok.don && p.kok.don.some((v) => Math.abs(v) > 1))) for (const [A, B] of ipAc(h.ip(kw, p))) { /* yatırılmış figürde ip denetimi yapılmaz (gövde ölçümü yerel) */ let hA = degen(kw, A), hB = degen(kw, B); const kisa = fark(A, B) < 0.17; if (kisa) hA = hB = hA.concat(hB); // kısa parça (tutamak, ped kolu) değdiği uzvun içinden geçebilir
      for (let s = 1; s < 12; s++) { const f = s / 12, P = [0, 1, 2].map((j) => (A[j] || 0) + ((B[j] || 0) - (A[j] || 0)) * f), [d, ne] = icinde(kw, P, kisa || f < 0.3 ? hA : f > 0.7 ? hB : []); if (d > 0.012) yaz('ip ' + ne + ' içinden geçiyor', d, 't=' + zaman.toFixed(2) + ' parça ' + [A, B].map((q) => q.map((v) => (v || 0).toFixed(2)).join(',')).join('>')); } }
    // 3) eldeki ağırlık
    const el = [1, -1].map((y) => k.kollar[y].el), orta = [0, 1, 2].map((j) => (el[0][j] + el[1][j]) / 2), kure = [];
    if (eq.includes('halter')) for (const z of [-0.2, -0.1, 0, 0.1, 0.2]) kure.push([[orta[0], orta[1], z], 0.016, 'halter', ['yakın ön kol', 'uzak ön kol']]);
    if (eq.includes('dambil')) [1, -1].forEach((y, j) => { if (h.dambilEl && h.dambilEl !== y) return; const c = k.kollar[y], C = c.el; let yon = [0, 0, 1];
      if (h.dambilYon === 'x') yon = [1, 0, 0]; else if (h.dambilYon === 'on') { const fx = c.el[0] - c.dirsek[0], fy = c.el[1] - c.dirsek[1], n = Math.hypot(fx, fy) || 1; yon = [-fy / n, fx / n, 0]; }
      for (const s of [-DU, DU]) kure.push([[C[0] + yon[0] * s, C[1] + yon[1] * s, C[2] + yon[2] * s], 0.05 * DS, 'dambıl', [(y === 1 ? 'yakın ' : 'uzak ') + 'ön kol']]); });
    if (eq.includes('dambilTek')) { let yon = [0, 1, 0]; if (h.tekYon === 'z') yon = [0, 0, 1]; for (const s of [-DU, DU]) kure.push([[orta[0] + yon[0] * s, orta[1] + yon[1] * s, orta[2] + yon[2] * s], 0.05 * DS, 'dambıl', ['yakın ön kol', 'uzak ön kol']]); }
    if (eq.includes('kettlebell')) { const kb = h.kb || {}, e = kb.tek ? el[0] : orta, c = k.kollar[1]; let y2 = [0, -1]; if (kb.yon === 'kol') { const fx = c.el[0] - c.dirsek[0], fy = c.el[1] - c.dirsek[1], n = Math.hypot(fx, fy) || 1; y2 = [fx / n, fy / n]; } const d3 = kb.yon3 ? kb.yon3.map((v) => v / Math.hypot(...kb.yon3)) : [y2[0], y2[1], 0], uzk = (kb.uzak || 0.135) + 0.085 * (KS - 1); kure.push([[e[0] + d3[0] * uzk, e[1] + d3[1] * uzk, e[2] + (kb.dis || 0) + d3[2] * uzk], 0.085 * KS, 'kettlebell', ['yakın ön kol', 'uzak ön kol']]); }
    if (eq.includes('top')) { const tp = p.top ? (typeof p.top === 'function' ? p.top(k.c) : p.top) : orta; kure.push([[tp[0], tp[1], tp[2] == null ? (p.top ? 0 : orta[2]) : tp[2]], 0.09, 'top', ['yakın ön kol', 'uzak ön kol']]); }
    for (const [C, r, ne, haric] of kure) { const [d, parca] = icinde(k, C, haric || []); if (ne === 'dambıl' && parca.endsWith('üst kol') && d + r < 0.04) continue; /* dambıl kendi koluna değebilir */ if (d + r > 0.022) yaz(ne + ' ' + parca + ' içine giriyor', d + r, 't=' + zaman.toFixed(2)); }
    // 4) el ve ön kol kafaya giriyor mu
    for (const y of [1, -1]) { const c = kw.kollar[y], d = (k.kafaYari || KAFA) + R.onkol[1] - dogruUzak(kw.kafa, c.dirsek, c.el); if (d > 0.03) yaz((y === 1 ? 'yakın' : 'uzak') + ' ön kol kafaya giriyor', d, 't=' + zaman.toFixed(2)); }
  }
  for (const [ne, [v, ek]] of Object.entries(S)) rapor.push([v, ad, ne, ek]);
}
rapor.sort((a, b) => b[0] - a[0]);
const grup = {}; for (const [v, ad, ne, ek] of rapor) { const tur = ne.includes('atlıyor') || ne.includes('ters') ? 'ATLAMA' : ne.startsWith('ip') ? 'İP' : ne.includes('kafaya') ? 'KAFA' : / (pede|boruya|kuleye)/.test(ne) ? 'EKİPMAN' : /^(yakın|uzak) (el|ön kol|dirsek|bilek|ayak ucu|diz) /.test(ne) ? 'KENDİ' : 'AĞIRLIK'; (grup[tur] = grup[tur] || []).push(`${ad.padEnd(22)} ${ne.padEnd(34)} ${v.toFixed(3)} ${ek}`); }
for (const [tur, sat] of Object.entries(grup)) { console.log(`\n== ${tur} (${sat.length}) ==`); console.log(sat.join('\n')); }
console.log(`\n${rapor.length} bulgu, ${new Set(rapor.map((r) => r[1])).size} tarifte.`);
