// COMEBACK. hareket motoru. Figür Nokta: logodaki nokta kafa, tek blok gövde, boğumsuz dümdüz kol ve bacak, ayakkabı yok.
// Poz yan düzlemde yazılır (x ileri, y yukarı); motor sol ve sağ uzuvları z ekseninde açar.
// Ölçüler BEDEN'de durur; hareket tarifleri (hareketler.js) bu ölçülerden türetilir, sabit sayı taşımaz.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const L0 = { uyluk: 0.43, baldir: 0.42, ayak: 0.17, govde: 0.5, pazu: 0.29, onkol: 0.27, kalcaZ: 0.1, omuzZ: 0.18 };
const L = Object.assign({}, L0);
// R: her parça [başta, sonda] yarıçap; gövde [ön-arka, yan, uç yuvarlaklığı]. omuz: kolun gövde tepesinden ne kadar aşağıda başladığı.
const BEDEN = {
  // ilk denemedeki yüzsüz ince figür: yalnız tariflerin başka oranda da çalıştığını sınamak için duruyor
  ince: { L: {}, R: { govde: [0.12, 0.12, 0.12], uyluk: [0.07, 0.07], baldir: [0.056, 0.056], ayak: [0.045, 0.045], pazu: [0.053, 0.053], onkol: [0.045, 0.045], el: 0.05 }, kafa: 0.105, boyun: 0.07, elAcik: 0, omuz: 0.035 },
  // Nokta: boğum yok (Batu, 5 Aralık). Kol omuzdan ele, bacak kalçadan ayağa tek parça gibi iner ve hafifçe incelir;
  // eklemde iki parça aynı yarıçapta buluşur. Gövde yuvarlak köşeli tek blok; omuz ve kalça topu yok. El kolun ucudur.
  nokta: { L: { uyluk: 0.30, baldir: 0.29, ayak: 0.14, govde: 0.40, pazu: 0.23, onkol: 0.22, kalcaZ: 0.1, omuzZ: 0.248 }, R: { govde: [0.122, 0.196, 0.07], uyluk: [0.092, 0.085], baldir: [0.085, 0.078], ayak: [0.078, 0.07], pazu: [0.069, 0.065], onkol: [0.065, 0.061], el: 0.063 }, kafa: 0.22, boyun: 0.012, elAcik: 0.03, omuz: 0.069 },
  // Nokta yoldaş: beden tipi seçeneği (cinsiyet etiketi yok). Gövde R.govde[3]: omuz ucunun kalça ucuna oranı (1 düz).
  nokta_v: { L: { uyluk: 0.30, baldir: 0.29, ayak: 0.14, govde: 0.40, pazu: 0.23, onkol: 0.22, kalcaZ: 0.09, omuzZ: 0.274 }, R: { govde: [0.124, 0.168, 0.07, 1.3], uyluk: [0.088, 0.082], baldir: [0.082, 0.075], ayak: [0.076, 0.068], pazu: [0.072, 0.067], onkol: [0.067, 0.062], el: 0.064 }, kafa: 0.22, boyun: 0.012, elAcik: 0.03, omuz: 0.069 },
  nokta_a: { L: { uyluk: 0.30, baldir: 0.29, ayak: 0.14, govde: 0.40, pazu: 0.23, onkol: 0.22, kalcaZ: 0.122, omuzZ: 0.228 }, R: { govde: [0.12, 0.222, 0.07, 0.76], uyluk: [0.104, 0.088], baldir: [0.086, 0.076], ayak: [0.076, 0.068], pazu: [0.065, 0.061], onkol: [0.061, 0.057], el: 0.06 }, kafa: 0.22, boyun: 0.012, elAcik: 0.03, omuz: 0.069 },
  // aynı yüz, gerçek insan oranlı iskelet (kıyas ve sınama için)
  uzun: { L: { omuzZ: 0.24 }, R: { govde: [0.118, 0.19, 0.07], uyluk: [0.09, 0.083], baldir: [0.083, 0.074], ayak: [0.074, 0.066], pazu: [0.067, 0.063], onkol: [0.063, 0.059], el: 0.061 }, kafa: 0.232, boyun: 0.012, elAcik: 0.03, omuz: 0.067 }
};
let R, KAFA, BOYUN, EL_ACIK, OMUZ;
// beden seçimi: iskelet uzunlukları ve kalınlıklar. sahneKur çağırır; tarifler bundan sonra olcu() ile kurulur.
export function bedenSec(ad = 'nokta') { const bd = BEDEN[ad]; Object.assign(L, L0, bd.L); R = bd.R; KAFA = bd.kafa; BOYUN = bd.boyun; EL_ACIK = bd.elAcik; OMUZ = bd.omuz; return bd; }
bedenSec();
const rad = (d) => d * Math.PI / 180;
const asagi = (a, l) => [Math.sin(rad(a)) * l, -Math.cos(rad(a)) * l];
const yukari = (a, l) => [Math.sin(rad(a)) * l, Math.cos(rad(a)) * l];
const ekle = (p, v) => [p[0] + v[0], p[1] + v[1]];
const ara = (a, b, s) => a.map((v, i) => v + (b[i] - v) * s);

function ik(S, T, l1, l2, ipucu) {
  let dx = T[0] - S[0], dy = T[1] - S[1]; let d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 1e-4, dmin = Math.abs(l1 - l2) + 1e-4; const dd = Math.min(dmax, Math.max(dmin, d));
  const taban = Math.atan2(dy, dx); const ac = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))));
  const j1 = [S[0] + Math.cos(taban + ac) * l1, S[1] + Math.sin(taban + ac) * l1], j2 = [S[0] + Math.cos(taban - ac) * l1, S[1] + Math.sin(taban - ac) * l1];
  const skor = (j) => (j[0] - S[0]) * ipucu[0] + (j[1] - S[1]) * ipucu[1];
  const J = skor(j1) >= skor(j2) ? j1 : j2;
  const uc = d > dmax ? [S[0] + dx / d * dd, S[1] + dy / d * dd] : T;
  return [J, uc, Math.max(0, d - dmax)];
}

// Yük kademesi (Batu, 6 Aralık): 1–5; 3 varsayılan çizim. Kullanıcının kaldırdığı yüke göre Nokta'nın ağırlığı büyür ya da küçülür.
// dambil: başlığın [çap, boy] ölçeği (ağır dambıl dışa doğru uzar, kola yaklaşmaz) · kb: gövde ölçeği · kule: yığının kalkan payı · plaka: halterde yan başına plaka sayısı (1. kademede tek küçük plaka) · landmine: plaka kalınlığı çarpanı
export const YUK = { dambil: [[0.78, 0.75], [0.9, 0.9], [1, 1], [1.05, 1.15], [1.1, 1.3]], kb: [0.8, 0.9, 1, 1.1, 1.2], kule: [0.2, 0.32, 0.45, 0.62, 0.8], plaka: [1, 1, 2, 3, 4], landmine: [0.6, 0.8, 1, 1.5, 2] };
const YUK_ESIK = { halter: [50, 80, 120, 160], dambil: [8, 14, 22, 32], kettlebell: [10, 16, 24, 32], makine: [20, 40, 65, 95], plakali: [40, 80, 160, 240] }; /* kg: halterde bar dahil toplam, dambıl ve kettlebellde tek el, makinede yığın, plakalıda takılan toplam */
export const yukKademe = (kg, tur = 'halter') => { let k = 1; for (const x of YUK_ESIK[tur] || YUK_ESIK.halter) if (kg >= x) k++; return k; };
const yukNo = (v) => Math.max(1, Math.min(5, Math.round(v || 3)));
export function iskelet(p) {
  const t = p.govde || 0, ayakA = p.ayakAci == null ? 90 : p.ayakAci;
  let kalca, eksik = 0, e = 0; // eksik: el ya da ayak hedefine yetişmeyen en büyük mesafe (denetle.mjs okur)
  // bacakların yana açıklığı: ayakZ yakın, ayakZU uzak ayağın yeri (yoksa ayakAcik iki yana); diz dizAcik kadar dışa çıkar.
  // Bacak yana açıldıkça yan düzlemdeki boyu kısalır (kol için de böyle).
  const ac = p.ayakAcik || 0.12, zk = { 1: L.kalcaZ, [-1]: -L.kalcaZ }, zf = { 1: p.ayakZ == null ? ac : p.ayakZ, [-1]: p.ayakZU == null ? -ac : p.ayakZU }, zd = {}, Lu = {}, Lb = {};
  for (const y of [1, -1]) { zd[y] = (zk[y] + zf[y]) / 2 + (0.01 + ((y === -1 && p.dizAcikU != null ? p.dizAcikU : p.dizAcik) || 0)) * y; Lu[y] = Math.sqrt(Math.max(0.04 * L.uyluk * L.uyluk, L.uyluk * L.uyluk - (zd[y] - zk[y]) ** 2)); Lb[y] = Math.sqrt(Math.max(0.04 * L.baldir * L.baldir, L.baldir * L.baldir - (zf[y] - zd[y]) ** 2)); }
  // mil: gövde sabit bir noktanın çevresinde döner ([x, y, kalçadan uzaklık]); köprü, hip thrust gibi sırtın dayandığı hareketler
  const milKalca = p.mil ? [p.mil[0] - Math.sin(rad(t)) * p.mil[2], p.mil[1] - Math.cos(rad(t)) * p.mil[2]] : p.kalca;
  const B = {};
  if (p.bacakIk) { kalca = milKalca; const r = ik(kalca, p.bacakIk, Lu[1], Lb[1], p.dizYon || [1, 0]); B[1] = { diz: r[0], bilek: r[1] }; eksik = r[2]; }
  else {
    const u = asagi(p.uyluk || 0, Lu[1]), b = asagi(p.baldir || 0, Lb[1]);
    if (p.ayakSabit) { const bilek = p.ayakSabit, diz = [bilek[0] - b[0], bilek[1] - b[1]]; kalca = [diz[0] - u[0], diz[1] - u[1]]; B[1] = { diz, bilek }; }
    else { kalca = milKalca; const diz = ekle(kalca, u); B[1] = { diz, bilek: ekle(diz, b) }; }
  }
  // uzak bacak: ayrı hedef (bacakIkU) ya da ayrı açı (uylukU, baldirU) verilirse kalçadan ayrıca çözülür; yoksa yakın bacağın eşi
  const simetrik = zf[-1] === -zf[1] && zd[-1] === -zd[1];
  if (p.bacakIkU) { const r = ik(kalca, p.bacakIkU, Lu[-1], Lb[-1], p.dizYonU || p.dizYon || [1, 0]); B[-1] = { diz: r[0], bilek: r[1] }; eksik = Math.max(eksik, r[2]); }
  else if (p.uylukU != null || p.baldirU != null || (!simetrik && !p.bacakIk)) { const diz = ekle(kalca, asagi(p.uylukU == null ? (p.uyluk || 0) : p.uylukU, Lu[-1])); B[-1] = { diz, bilek: ekle(diz, asagi(p.baldirU == null ? (p.baldir || 0) : p.baldirU, Lb[-1])) }; }
  else if (!simetrik) { const r = ik(kalca, p.bacakIk, Lu[-1], Lb[-1], p.dizYon || [1, 0]); B[-1] = { diz: r[0], bilek: r[1] }; }
  else B[-1] = B[1];
  // omuzKalk: omuz ekleminin gövde boyunca yükselmesi (shrug)
  const boyunAlt = ekle(kalca, yukari(t, L.govde)); const omuz = ekle(kalca, yukari(t, L.govde - OMUZ + (p.omuzKalk || 0)));
  // kafaEgim: başın yana eğilmesi (derece; artı yakın tarafa)
  const ke = p.kafaEgim || 0, ks = p.kafaOlcek || 1, KY = KAFA * ks; let kafa = ekle(boyunAlt, yukari(t + (p.kafa || 0), (BOYUN + KY) * Math.cos(rad(ke)))), kafaGomuk = 0; // kafaOlcek: kafa o harekette küçülür (ağırlık, kol ya da yer kafaya değmesin; kol esnemesinin eşi)
  // kafaOn: kafanın gövdenin ön yüzü yönünde kayması; sırtüstü yatarken kafa da zemine otursun diye (KAFA - gövde yarı kalınlığı)
  if (p.kafaOn) { const ko = p.kafaOn - (KAFA - KY); kafa = [kafa[0] + Math.cos(rad(t)) * ko, kafa[1] - Math.sin(rad(t)) * ko]; }
  if (!p.kok && kafa[1] < KY * 0.97) { if (!p.kafaOn) kafaGomuk = KY * 0.97 - kafa[1]; kafa[1] = KY * 0.97; } // kafa yere gömülmez (yatarken zaten yerde durur; o sayılmaz)
  const c = { kalca, omuz, boyunAlt, t, kafa, diz: B[1].diz, bilek: B[1].bilek, dizU: B[-1].diz, bilekU: B[-1].bilek }; // el hedefi işlevlerine verilen bağlam
  // r yarıçaplı küre gövdeye ne kadar giriyor (artı: içinde). Gövde eliptik silindir; kendi ekseninde 'don' kadar dönmüş olabilir.
  const st = Math.sin(rad(t)), ct = Math.cos(rad(t)), cdn = Math.cos(rad(p.don || 0)), sdn = Math.sin(rad(p.don || 0));
  const uz = p.kolUzat || 1, don = p.don || 0, on = [Math.cos(rad(t)), -Math.sin(rad(t))], zo = p.kolZOran == null ? L.pazu / (L.pazu + L.onkol) : p.kolZOran, kollar = {};
  // ---- hiçbir şey gövdenin içine girmez (Batu, 6 Aralık 12:34) ----
  // Engeller: gövde (eliptik silindir), kafa (küre), iki uyluk ve iki baldır (kapsül). engel(P, r): r yarıçaplı küre en çok ne kadar giriyor ve hangi yöne itilmeli.
  const kafa3 = [kafa[0], kafa[1], Math.sin(rad(ke)) * (BOYUN + KY)], kaps = [];
  for (const y of [1, -1]) { const K3 = [kalca[0], kalca[1], zk[y]], D3 = [B[y].diz[0], B[y].diz[1], zd[y]], A3 = [B[y].bilek[0], B[y].bilek[1], zf[y]]; kaps.push([K3, D3, R.uyluk[0]], [D3, A3, R.baldir[0]]); }
  const engel = (P, rr) => { let en = -1, n = [0, 0, 0];
    { const dx = P[0] - kalca[0], dy = P[1] - kalca[1], a = dx * st + dy * ct; if (a > -0.02 && a < L.govde + 0.02) { const f = dx * ct - dy * st, g = f * cdn - P[2] * sdn, w = f * sdn + P[2] * cdn, e = Math.hypot(g / (R.govde[0] + rr), w / (R.govde[1] + rr)), pen = (1 - e) * (R.govde[0] + rr);
        if (pen > en) { let ng = g / (R.govde[0] + rr) ** 2, nw = w / (R.govde[1] + rr) ** 2; const nn = Math.hypot(ng, nw) || 1; ng /= nn; nw /= nn; if (nn === 1 && !g && !w) ng = 1; const nf = ng * cdn + nw * sdn, nz = -ng * sdn + nw * cdn; en = pen; n = [nf * ct, -nf * st, nz]; } } }
    { const d = Math.hypot(P[0] - kafa3[0], P[1] - kafa3[1], P[2] - kafa3[2]) || 1e-6, pen = KY + rr - d; if (pen > en) { en = pen; n = [(P[0] - kafa3[0]) / d, (P[1] - kafa3[1]) / d, (P[2] - kafa3[2]) / d]; } }
    for (const [A, Bq, rk] of kaps) { const ab = [Bq[0] - A[0], Bq[1] - A[1], Bq[2] - A[2]], t2 = Math.max(0, Math.min(1, ((P[0] - A[0]) * ab[0] + (P[1] - A[1]) * ab[1] + (P[2] - A[2]) * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2 || 1e-9))), Q = [A[0] + ab[0] * t2, A[1] + ab[1] * t2, A[2] + ab[2] * t2], d = Math.hypot(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]) || 1e-6, pen = rk + rr - d; if (pen > en) { en = pen; n = [(P[0] - Q[0]) / d, (P[1] - Q[1]) / d, (P[2] - Q[2]) / d]; } }
    return [en, n]; };
  const hh = p._h, eqL = hh ? hh.ekipman || [] : []; let itme = 0; // itme: elin hedefinden ne kadar dışarı itildiği (tani.mjs okur)
  for (const yan of [1, -1]) {
    // don: gövde kendi ekseninde döner; yakın omuz öne, uzak omuz geriye gider
    const ox = Math.sin(rad(don)) * L.omuzZ * yan, oz = Math.cos(rad(don)) * L.omuzZ * yan, om = [omuz[0] + on[0] * ox, omuz[1] + on[1] * ox];
    const uzak = yan === -1, kik = uzak && p.kolIkUzak ? p.kolIkUzak : p.kolIk, S3 = [om[0], om[1], oz]; let H3, kutup, boyAl;
    if (kik && !(uzak && p.pazuU != null)) {
      const hd = typeof kik === 'function' ? kik(c) : kik; H3 = [hd[0], hd[1], (hd[2] == null ? L.omuzZ : hd[2]) * yan];
      // kol esnemesi (Batu, 5 Aralık): Nokta'nın kolu baş üstüne yetişmez; hedef uzaktaysa kol en çok kolEsner katına kadar uzar. kolUzat sabit kat.
      boyAl = (d) => { const ku = Math.max(uz, Math.min(p.kolEsner || 1, d / ((L.pazu + L.onkol) * 0.985))); return [L.pazu * ku, L.onkol * ku]; };
      // Kutup: dirsekKutup [x, y, dışa] ya da dirsekYon [x, y] + dışa pay (dirsekAcik büyüdükçe dirsek dışa açılır; kolZOran 0: dışa pay yok, 1: dirsek tam yana).
      // İtişte kutup itiş yönünün tersidir: ön kol itiş çizgisinde kalır, el dirseğin hizasında olur (yoksa triceps hareketi gibi görünür).
      const zoV = uzak && p.kolZOranU != null ? p.kolZOranU : p.kolZOran, dy = (uzak && p.dirsekYonUzak) || p.dirsekYon || [-1, 0], dn = Math.hypot(dy[0], dy[1]) || 1, kt = (uzak && p.dirsekKutupUzak) || p.dirsekKutup;
      kutup = kt ? [kt[0], kt[1], kt[2] * yan] : zoV != null ? (zoV >= 0.99 ? [dy[0] / dn * 0.15, dy[1] / dn * 0.15, yan] : [dy[0] / dn, dy[1] / dn, zoV * 0.6 * yan]) : [dy[0] / dn, dy[1] / dn, (0.25 + 5 * (p.dirsekAcik == null ? 0.03 : p.dirsekAcik)) * yan];
    } else { // açıyla yazılan kol: önce açıdan dirsek ve el bulunur, sonra aynı çözücüden geçer (içeri giriyorsa dışarı itilsin diye)
      const pz = uzak && p.pazuU != null ? p.pazuU : (p.pazu || 0), ok = uzak && p.onkolU != null ? p.onkolU : (p.onkol || 0), ez = oz + (p.elAcik == null ? EL_ACIK : p.elAcik) * yan, d2 = ekle(om, asagi(pz, L.pazu * uz)), e2 = ekle(d2, asagi(ok, L.onkol * uz)), D0 = [d2[0], d2[1], oz + (ez - oz) / 2 + (p.dirsekAcik || 0.03) * yan];
      H3 = [e2[0], e2[1], ez]; const a0 = Math.hypot(D0[0] - S3[0], D0[1] - S3[1], D0[2] - S3[2]), b0 = Math.hypot(H3[0] - D0[0], H3[1] - D0[1], H3[2] - D0[2]); boyAl = () => [a0, b0]; kutup = [D0[0] - S3[0], D0[1] - S3[1], D0[2] - S3[2]];
    }
    // Dirsek üç boyutta çözülür: omuz–el ekseninin çevresindeki çemberde, kutup yönüne en yakın nokta. Kemik boyu korunur; dirsek bir karede ters yana atlamaz.
    // Dirsek ya da ön kol bir engelin içinde kalıyorsa dirsek eksen çevresinde engelden çıkana kadar döner (dirsekSerbest: 1 ise dokunulmaz).
    const coz = (H) => { const dv = [H[0] - S3[0], H[1] - S3[1], H[2] - S3[2]], d = Math.hypot(dv[0], dv[1], dv[2]) || 1e-6, [a, b] = boyAl(d), dmax = a + b - 1e-4, dd = Math.min(dmax, Math.max(Math.abs(a - b) + 1e-4, d)), u = dv.map((v) => v / d);
      const dik = (v) => { const s2 = v[0] * u[0] + v[1] * u[1] + v[2] * u[2]; return [v[0] - s2 * u[0], v[1] - s2 * u[1], v[2] - s2 * u[2]]; }, boy = (v) => Math.hypot(v[0], v[1], v[2]) || 1e-9;
      let q = dik(kutup); const qn = boy(q) / boy(kutup);
      if (qn < 0.3) { const q2 = dik([0, -0.25, yan]), w = 1 - qn / 0.3, n1 = boy(q), n2 = boy(q2); q = q.map((v, i) => v / n1 * (1 - w) + q2[i] / n2 * w); } // kutup eksene yaklaşınca dirsek dışa döner, atlamaz
      const qb = boy(q), x = (a * a - b * b + dd * dd) / (2 * dd), r = Math.sqrt(Math.max(0, a * a - x * x)), el = d > dmax ? [S3[0] + u[0] * dd, S3[1] + u[1] * dd, S3[2] + u[2] * dd] : H;
      let qq = q.map((v) => v / qb); const dAt = (v) => [S3[0] + u[0] * x + v[0] * r, S3[1] + u[1] * x + v[1] * r, S3[2] + u[2] * x + v[2] * r];
      if (!p.dirsekSerbest && r > 0.02) { const gir = (v) => { const D = dAt(v); return Math.max(engel(D, R.pazu[1])[0], engel(ara(D, el, 0.3), R.onkol[0])[0], engel(ara(D, el, 0.55), R.onkol[0])[0]) - 0.026; };
        if (gir(qq) > 0) { const w = [u[1] * qq[2] - u[2] * qq[1], u[2] * qq[0] - u[0] * qq[2], u[0] * qq[1] - u[1] * qq[0]], q0 = qq, cev = (fi) => q0.map((v, i) => v * Math.cos(fi) + w[i] * Math.sin(fi)), yn = gir(cev(0.35)) <= gir(cev(-0.35)) ? 1 : -1;
          let lo = 0, hi = 0, enIyi = [gir(qq), 0]; for (let s2 = 1; s2 <= 9; s2++) { hi = s2 * 0.2 * yn; const g = gir(cev(hi)); if (g < enIyi[0]) enIyi = [g, hi]; if (g <= 0) break; lo = hi; }
          if (enIyi[0] > 0) hi = enIyi[1]; else for (let it = 0; it < 6; it++) { const m = (lo + hi) / 2; if (gir(cev(m)) > 0) lo = m; else hi = m; }
          qq = cev(hi); } }
      return { dirsek: dAt(qq), el, eks: d - dmax }; };
    // Eldeki ağırlığın kapladığı küreler (el H'deyken): [merkez, yarıçap, hoşgörü, yana itilebilir mi]. İki elle ortadan tutulan ağırlık (tek dambıl, kettlebell, top) yana itilmez.
    const agirlik = (H, D) => { const Lq = []; if (!eqL.length) return Lq; const yi = yukNo(p._yuk) - 1, ds = YUK.dambil[yi][0], ks = YUK.kb[yi], du = 0.078 + 0.032 * YUK.dambil[yi][1]; const fx = H[0] - D[0], fy = H[1] - D[1], fn = Math.hypot(fx, fy) || 1, f = [fx / fn, fy / fn];
      if (eqL.includes('dambil') && (!hh.dambilEl || hh.dambilEl === yan)) { const ax = p.dambilAci != null ? [Math.sin(rad(p.dambilAci)), 0, Math.cos(rad(p.dambilAci))] : hh.dambilYon === 'on' ? [-f[1], f[0], 0] : hh.dambilYon === 'x' ? [1, 0, 0] : [0, 0, 1]; for (const s2 of [-du, du]) Lq.push([[H[0] + ax[0] * s2, H[1] + ax[1] * s2, H[2] + ax[2] * s2], 0.062 * ds, 0.01, 1]); }
      if (eqL.includes('dambilTek')) { const C = [H[0], H[1], 0]; let ax = [0, 1, 0]; if (hh.tekYon === 'z') ax = [0, 0, 1]; else if (hh.tekYon === 'asili') C[1] -= 0.13; else if (hh.tekYon === 'kol') { ax = [f[0], f[1], 0]; C[0] += f[0] * 0.09; C[1] += f[1] * 0.09; } for (const s2 of [-du, du]) Lq.push([[C[0] + ax[0] * s2, C[1] + ax[1] * s2, ax[2] * s2], 0.062 * ds, 0.01, 0]); }
      if (eqL.includes('kettlebell')) { const o = hh.kb || {}; if (!o.tek || yan === 1) { const n3 = o.yon3 ? Math.hypot(...o.yon3) : 1, d3 = o.yon3 ? o.yon3.map((v) => v / n3) : o.yon === 'kol' ? [f[0], f[1], 0] : [0, -1, 0], uk = (o.uzak || 0.135) + 0.085 * (ks - 1), e = o.tek ? [H[0], H[1], H[2] + (o.dis || 0)] : [H[0], H[1], 0]; Lq.push([[e[0] + d3[0] * uk, e[1] + d3[1] * uk, e[2] + d3[2] * uk], 0.085 * ks, 0.01, o.tek ? 1 : 0]); } }
      if (eqL.includes('top') && !p.top) Lq.push([[H[0], H[1], 0], 0.09, 0.01, 0]);
      return Lq; };
    // El ve eldeki ağırlık bir engelin içindeyse el hedefi dışarı itilir (elSerbest: 1 ise dokunulmaz). Değme serbest: el 2 cm, ağırlık 1 cm gömülebilir.
    let H = H3, cz = coz(H);
    if (!p.elSerbest) for (let it = 0; it < 5; it++) { let en = 0, dl = null; for (const [P, rr, tol, yana] of [[cz.el, R.el, 0.02, 1]].concat(agirlik(cz.el, cz.dirsek))) { const [pen, n] = engel(P, rr); if (pen - tol > en) { const v = yana ? n : [n[0], n[1], 0], vn = Math.hypot(v[0], v[1], v[2]); if (vn > 0.25) { en = pen - tol; dl = v.map((q) => q / vn); } } }
      if (!dl) break; H = [cz.el[0] + dl[0] * (en + 0.004), cz.el[1] + dl[1] * (en + 0.004), cz.el[2] + dl[2] * (en + 0.004)]; if (!p.kok) H[1] = Math.max(H[1], Math.min(H3[1], R.el)); /* el yerin altına itilmez */ cz = coz(H); }
    eksik = Math.max(eksik, cz.eks); itme = Math.max(itme, Math.hypot(cz.el[0] - H3[0], cz.el[1] - H3[1], cz.el[2] - H3[2]) - Math.max(0, cz.eks));
    kollar[yan] = { omuz: S3, dirsek: cz.dirsek, el: cz.el };
  }
  const bacaklar = {};
  for (const yan of [1, -1]) { const b = B[yan], pr = ekle(b.bilek, asagi(yan === -1 && p.ayakAciU != null ? p.ayakAciU : ayakA, L.ayak)); bacaklar[yan] = { kalca: [kalca[0], kalca[1], zk[yan]], diz: [b.diz[0], b.diz[1], zd[yan]], bilek: [b.bilek[0], b.bilek[1], zf[yan]], parmak: [pr[0], pr[1], zf[yan] + 0.02 * yan] }; }
  return { kalca: [kalca[0], kalca[1], 0], boyunAlt: [boyunAlt[0], boyunAlt[1], 0], omuz: [omuz[0], omuz[1], 0], kafa: [kafa[0], kafa[1], Math.sin(rad(ke)) * (BOYUN + KY)], kafaYari: KY, kafaOlcek: ks, kafaGomuk, kollar, bacaklar, itme, t, kafaAci: t + (p.kafa || 0), bakis: p.bakis, yuz: p.yuz, kafaEgim: ke, don, eksik, c };
}

function karistir(a, b, s) {
  const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[k] === undefined ? b[k] : a[k], y = b[k] === undefined ? x : b[k];
    if (typeof x === 'function' || typeof y === 'function') {
      // el hedefi gibi işlevler: iki pozun sonucu karede hesaplanıp karıştırılır (biri sabit nokta da olabilir)
      if (x === y) o[k] = x; else { const fx = typeof x === 'function' ? x : () => x, fy = typeof y === 'function' ? y : () => y; o[k] = (c) => { const A = fx(c), B = fy(c); return A.map((v, i) => v + ((B[i] == null ? v : B[i]) - v) * s); }; }
    } else if (k === 'kok' && x && y) { const kr = (u, v) => (u || [0, 0, 0]).map((q, i) => q + (((v || u || [0, 0, 0])[i]) - q) * s); o[k] = { don: kr(x.don, y.don), yer: kr(x.yer, y.yer), egim: (x.egim || 0) + ((y.egim || 0) - (x.egim || 0)) * s }; // kök dönüşü de yumuşak geçer
    } else if (typeof x === 'number') o[k] = x + (y - x) * s; else if (Array.isArray(x) && typeof x[0] === 'number') o[k] = x.map((v, i) => v + ((y[i] == null ? v : y[i]) - v) * s); else o[k] = s < 0.5 ? x : (y === undefined ? x : y);
  }
  return o;
}
// adım eğrileri: yumusak (varsayılan), hizlan (yavaş başlar), yavasla (hızlı başlar), dogrusal
const EGRI = { yumusak: (s) => 0.5 - 0.5 * Math.cos(Math.PI * s), hizlan: (s) => s * s, yavasla: (s) => 1 - (1 - s) * (1 - s), dogrusal: (s) => s };
// Kafa ölçeği (Batu, 6 Aralık): ağırlık, bar, ön kol ya da yer kafaya değiyorsa kafa yalnız o harekette küçülür. Tarif başına bir kez bulunur; tarif `kafaOlcek` verirse o geçerlidir.
function kafaBul(h) {
  if (h.kafaOlcek) { h._ko = h.kafaOlcek; return; }
  const top = h.adim.reduce((a, x) => a + x.sure, 0), eq = h.ekipman || [], N = 40, uz = (P, A, B) => { const ab = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], s = Math.max(0, Math.min(1, ((P[0] - A[0]) * ab[0] + (P[1] - A[1]) * ab[1] + (P[2] - A[2]) * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2 || 1e-9))); return Math.hypot(P[0] - A[0] - ab[0] * s, P[1] - A[1] - ab[1] * s, P[2] - A[2] - ab[2] * s); };
  for (const s of [1, 0.95, 0.9, 0.86]) { h._ko = s; let kotu = 0; // en çok %14: daha fazlası gerekiyorsa tarif düzeltilir
    for (let i = 0; i < N && kotu <= 0.012; i++) { const k = iskelet(pozAl(h, top * i / N)), r = k.kafaYari, K = k.kafa; kotu = Math.max(kotu, k.kafaGomuk);
      for (const y of [1, -1]) { const c = k.kollar[y], e7 = c.dirsek.map((v, j) => v + (c.el[j] - v) * 0.7); kotu = Math.max(kotu, r + R.onkol[1] - uz(K, c.dirsek, e7), r + R.pazu[1] - uz(K, c.omuz.map((v, j) => v + (c.dirsek[j] - v) * 0.5), c.dirsek));
        if (eq.includes('dambil')) kotu = Math.max(kotu, r + 0.05 - Math.hypot(c.el[0] - K[0], c.el[1] - K[1], c.el[2] - K[2])); }
      const a = k.kollar[1].el, b = k.kollar[-1].el; if (eq.includes('halter')) kotu = Math.max(kotu, r + 0.02 - Math.hypot((a[0] + b[0]) / 2 - K[0], (a[1] + b[1]) / 2 - K[1]));
      for (const q of h.direk || []) if (q.a[0] === q.b[0] && q.a[1] === q.b[1] && Math.min(q.a[2], q.b[2]) < 0 && Math.max(q.a[2], q.b[2]) > 0) kotu = Math.max(kotu, r + (q.r || 0.018) - Math.hypot(q.a[0] - K[0], q.a[1] - K[1])); }
    if (kotu <= 0.012) return; }
}
// Koşu: bekleme adımları arasındaki, art arda gelen hareket adımları. İki ve daha çok adımlı koşular tek eğriyle oynar; tek adımlı koşu kendi eğrisini kullanır.
// Başta yumuşama: ilk adımın eğrisi yumusak ya da hizlan ise. Sonda yumuşama: son adımın eğrisi yumusak ya da yavasla ise. Hiç bekleme yoksa döngü kapalıdır (hız sabit).
function kosuKur(h) { if (h.keskin) return new Array(h.adim.length).fill(null); /* keskin: 1 → adımlar kendi eğrisiyle oynar (sıçrama, iniş, adım: yere değme anı yumuşatılmaz) */ const A = h.adim, n = A.length, K = new Array(n).fill(null), hic = !A.some((a) => a.bekle), yum = (e) => e === undefined || e === 'yumusak';
  for (let b = 0; b < n; b++) { if (A[b].bekle || !(hic ? b === 0 : A[(b - 1 + n) % n].bekle)) continue; const ix = []; for (let j = b, c = 0; c < n && !A[j].bekle; j = (j + 1) % n, c++) ix.push(j); if (ix.length < 2) continue;
    const e0 = A[ix[0]].egri, e1 = A[ix[ix.length - 1]].egri, r = { ix, D: ix.reduce((s, j) => s + A[j].sure, 0), giris: !hic && (yum(e0) || e0 === 'hizlan'), cikis: !hic && (yum(e1) || e1 === 'yavasla'), kapali: hic, poz: ix.map((j) => A[j].poz).concat([A[(ix[ix.length - 1] + 1) % n].poz]) };
    let t0 = 0; for (const j of ix) { K[j] = { r, t0 }; t0 += A[j].sure; } }
  return K; }
// ip listesi: [A, B, r, stil] düz parça; { yol: [P…], r, kose, kapali } köşeleri yuvarlatılmış bant (Batu, 6 Aralık: bantlar köşeli durmasın, ayağı sarsın).
// Bant düz kısımlarda gergin kalır, döndüğü yerde 'kose' yarıçapıyla kıvrılır. Çizim ve tani.mjs bu açılmış hâli kullanır.
export function ipAc(L) { const out = [], v3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t], uz = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] || 0) - (a[2] || 0)) || 1e-9;
  for (const q of L) { if (Array.isArray(q)) { out.push(q); continue; } const P = q.yol, n = P.length, kr = q.kose == null ? 0.07 : q.kose, pts = [];
    for (let i = 0; i < n; i++) { if (!q.kapali && (i === 0 || i === n - 1)) { pts.push(P[i]); continue; } const A = P[(i - 1 + n) % n], B = P[(i + 1) % n], la = uz(P[i], A), lb = uz(P[i], B), a = v3(P[i], A, Math.min(kr, la / 2) / la), b = v3(P[i], B, Math.min(kr, lb / 2) / lb); for (let s = 0; s <= 7; s++) { const t = s / 7; pts.push(v3(v3(a, P[i], t), v3(P[i], b, t), t)); } }
    if (q.kapali) pts.push(pts[0]); for (let i = 0; i < pts.length - 1; i++) out.push([pts[i], pts[i + 1], q.r || 0.012]); }
  return out; }
export function pozAl(h, zaman) {
  if (h._ko === undefined) { h._ko = 1; kafaBul(h); }
  const top = h.adim.reduce((a, x) => a + x.sure, 0); let t = ((zaman % top) + top) % top; const fz = t / top; /* döngünün neresindeyiz (0–1): dönen volan, akan bant bunu okur */
  if (!h._kosu) h._kosu = kosuKur(h);
  for (let i = 0; i < h.adim.length; i++) { const a = h.adim[i]; if (t <= a.sure) { const ks = a.bekle ? null : h._kosu[i];
    if (ks) { // Akıcı geçiş (Batu, 6 Aralık): art arda gelen hareket adımları tek koşudur. Hız koşunun yalnız başında ve sonunda yumuşar; ara pozlardan durmadan, köşe yapmadan (Catmull-Rom) geçilir.
      const r = ks.r, u = Math.min(1, (ks.t0 + t) / r.D), w = r.giris && r.cikis ? 0.5 - 0.5 * Math.cos(Math.PI * u) : r.giris ? 1 - Math.cos(Math.PI * u / 2) : r.cikis ? Math.sin(Math.PI * u / 2) : u, m = r.ix.length;
      let s = w * r.D, k = 0; while (k < m - 1 && s > h.adim[r.ix[k]].sure) { s -= h.adim[r.ix[k]].sure; k++; } const f = Math.max(0, Math.min(1, s / h.adim[r.ix[k]].sure));
      const P = (j) => Object.assign({}, h.ortak, r.poz[r.kapali ? ((j % m) + m) % m : Math.max(0, Math.min(m, j))]), p0 = P(k - 1), p1 = P(k), p2 = P(k + 1), p3 = P(k + 2);
      const A1 = karistir(p0, p1, f + 1), A2 = karistir(p1, p2, f), A3 = karistir(p2, p3, f - 1), B1 = karistir(A1, A2, (f + 1) / 2), B2 = karistir(A2, A3, f / 2), C = karistir(B1, B2, f);
      for (const an of Object.keys(A2)) if (typeof A2[an] !== 'number' && typeof A2[an] !== 'function' && !(Array.isArray(A2[an]) && typeof A2[an][0] === 'number') && an !== 'kok') C[an] = A2[an]; // sayı olmayan alanlar yakın pozdan
      return kafaEkle(h, C, fz); }
    const b = h.adim[(i + 1) % h.adim.length]; return kafaEkle(h, karistir(Object.assign({}, h.ortak, a.poz), Object.assign({}, h.ortak, b.poz), a.bekle ? 0 : EGRI[a.egri || 'yumusak'](t / a.sure)), fz); } t -= a.sure; }
  return kafaEkle(h, Object.assign({}, h.ortak, h.adim[0].poz), fz);
}
const kafaEkle = (h, o, fz) => { if (h._ko && h._ko !== 1 && o.kafaOlcek == null) o.kafaOlcek = h._ko; o._h = h; if (fz != null) o._u = fz; return o; }; // _h: iskelet eldeki ağırlığı tariften öğrenir
// kök dönüşü: { don: [x, y, z] derece, yer: [x, y, z], egim: derece }. egim: dönüşten sonra sahnenin z ekseninde yatırma (yan plank).
// kw: iskeletin sahnedeki yeri (ip, hareketli ped, yığın ve tani.mjs bunu kullanır); q, yer: figür grubunun dönüşü ve konumu
export function kokUygula(k, p) {
  if (!p.kok) return { kw: k, q: null, yer: null };
  const d = p.kok.don || [0, 0, 0], y = p.kok.yer || [0, 0, 0], q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rad(d[0]), rad(d[1]), rad(d[2])));
  if (p.kok.egim) q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rad(p.kok.egim)));
  const m = new THREE.Matrix4().compose(new THREE.Vector3(y[0], y[1], y[2]), q, new THREE.Vector3(1, 1, 1)), dn = (v) => new THREE.Vector3(v[0], v[1], v[2] || 0).applyMatrix4(m).toArray(), uzuv = (o) => Object.fromEntries(Object.entries(o).map(([a, v]) => [a, dn(v)]));
  return { kw: Object.assign({}, k, { kalca: dn(k.kalca), boyunAlt: dn(k.boyunAlt), omuz: dn(k.omuz), kafa: dn(k.kafa), kollar: { 1: uzuv(k.kollar[1]), [-1]: uzuv(k.kollar[-1]) }, bacaklar: { 1: uzuv(k.bacaklar[1]), [-1]: uzuv(k.bacaklar[-1]) } }), q, yer: y };
}
export const olcu = () => ({ L: Object.assign({}, L), R, KAFA, BOYUN, OMUZ });
export const toplamSure = (h) => h.adim.reduce((a, x) => a + x.sure, 0);

// ---------- görünüm ----------
const TEMA = {
  gunduz: { zemin: 0xECECE8, izgara: 0xC9C9C3, golge: 0.16, govde: 0x2E2E33, yakin: 0xDADAD5, uzak: 0x9B9B96, ekipman: 0x232327, plaka: 0x2A2A2F, bank: 0xBDBDB7, minder: 0x2E2E33 },
  gece: { zemin: 0x0B0B0D, izgara: 0x26262B, golge: 0.5, govde: 0x55555C, yakin: 0xE8E8E3, uzak: 0x8E8E8A, ekipman: 0x9A9AA2, plaka: 0x3A3A42, bank: 0x2F2F35, minder: 0x45454C }
};
const KOBALT = 0x2E4BFF, GRAFIT = 0x26262B, BEYAZ = 0xF6F5F0, LIMON = 0xD9F05A;
// ten: [yakın, uzak] (uzak taraf koyu: sağ ve sol uzuv ayrışsın)
const TEN = {
  kobalt: { gunduz: [0x2742E6, 0x182BB0], gece: [0x3F58F5, 0x2439C8] },
  acik: { gunduz: [0xDADAD5, 0x9B9B96], gece: [0xE8E8E3, 0x8E8E8A] },
  grafit: { gunduz: [0x34343A, 0x1C1C20], gece: [0x6C6C76, 0x45454C] },
  // Nokta beden rengi denemesi (6 Aralık): kafa kobalt kalır, gövde ve uzuvlar bu renkte
  beyaz: { gunduz: [0xF2F1EC, 0xC9C8C2], gece: [0xE8E8E3, 0xA9A8A2] }, kum: { gunduz: [0xDCCFB8, 0xB3A68F], gece: [0xCFC3AD, 0x9E937F] },
  gece: { gunduz: [0x232850, 0x151938], gece: [0x3A4170, 0x262B50] }, zeytin: { gunduz: [0x6A7852, 0x4A5638], gece: [0x7C8A62, 0x56623F] },
  bordo: { gunduz: [0x7A2838, 0x551A26], gece: [0x8E3446, 0x62222F] }, buz: { gunduz: [0xD2E1EF, 0xA6B8C9], gece: [0xC4D4E4, 0x92A4B6] },
  kiremit: { gunduz: [0xBE5E43, 0x8E432F], gece: [0xC96A4F, 0x984A35] }, tas: { gunduz: [0x9A9892, 0x6E6C67], gece: [0xA8A6A0, 0x7A7873] }
};
// Kıyafet (Nokta yoldaş, 6 Aralık): her parça gövdenin üstünde çok ince bir kat; kabarıklık yok.
// ust: atlet | tisort | uzunkol | crop · alt: sort | uzunSort | kisaTayt | tayt | uzun · kafa: bant | bere | kep
// ustRenk, altRenk, kafaRenk, serit (kol ve paça ağzında ince şerit), kemer (renk), eldiven (renk), bileklik (renk), logo: true | 'acik' | 'koyu', numara: '7'
export const RENK = { grafit: GRAFIT, beyaz: BEYAZ, kum: 0xD8CDBA, tas: 0x8C8A84, gece: 0x1E2342, zeytin: 0x5C6946, bordo: 0x6A2231, buz: 0xC9DAEA, kiremit: 0xB0533A, limon: LIMON };
export const KIYAFET = {
  sade: {},
  sort: { alt: 'sort' },
  spor: { ust: 'atlet', alt: 'sort' },
  tisort: { ust: 'tisort', ustRenk: BEYAZ, alt: 'sort', logo: true },
  kapuson: { ust: 'uzunkol', alt: 'sort', logo: true },
  bant: { ust: 'atlet', alt: 'sort', kafa: 'bant', kafaRenk: GRAFIT, bileklik: BEYAZ },
  esofman: { ust: 'uzunkol', alt: 'uzun', logo: true },
  rekor: { ust: 'atlet', alt: 'sort', kafa: 'bant', kafaRenk: LIMON, bileklik: LIMON }
};
export const MASKOT = {
  eski: { beden: 'ince' },
  // ayakkabı yok (Batu, 5 Aralık): ayak da gövdeyle aynı kobalt
  nokta: { beden: 'nokta', ten: 'kobalt', yuz: true },
  uzun: { beden: 'uzun', ten: 'kobalt', yuz: true }
};

function logoDoku(acik) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
  const yaz = () => { x.clearRect(0, 0, 512, 128); x.font = "900 84px 'Schibsted Grotesk', system-ui, sans-serif"; x.textBaseline = 'middle'; try { x.letterSpacing = '-3px'; } catch (e) { /* eski tarayıcı */ }
    const w = x.measureText('COMEBACK').width, n = x.measureText('.').width, x0 = (512 - w - n) / 2;
    x.fillStyle = acik ? '#FFFFFF' : '#16161A'; x.fillText('COMEBACK', x0, 66); x.fillStyle = acik ? '#8FA0FF' : '#2E4BFF'; x.fillText('.', x0 + w, 66); };
  yaz(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  // yazı tipi sonradan yüklenirse yazı yeniden çizilir (ilk çizim sistem yazısıyla kalmasın)
  try { if (document.fonts && document.fonts.load) document.fonts.load("900 84px 'Schibsted Grotesk'").then(() => { yaz(); t.needsUpdate = true; }).catch(() => {}); } catch (e) { /* yok */ }
  return t;
}

export function sahneKur(tuval, temaAd, olcek, sec = {}) {
  const T = TEMA[temaAd]; const sk = Object.assign({}, MASKOT[sec.maskot || 'nokta'], sec.ten ? { ten: sec.ten } : {}, sec.beden ? { beden: sec.beden } : {}); bedenSec(sk.beden); const ky = sk.beden === 'ince' ? {} : (typeof sec.kiyafet === 'object' && sec.kiyafet ? sec.kiyafet : (KIYAFET[sec.kiyafet || 'sade'] || {}));
  const r = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, preserveDrawingBuffer: true, alpha: !!sec.seffaf });
  r.setPixelRatio(olcek || 1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.outputColorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Scene(); if (sec.seffaf) r.setClearColor(0x000000, 0); else s.background = new THREE.Color(sec.zemin == null ? T.zemin : sec.zemin);
  const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = temaAd === 'gece' ? 0.25 : 0.42;
  const kam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  s.add(new THREE.HemisphereLight(0xffffff, temaAd === 'gece' ? 0x222228 : 0xBFBFB8, temaAd === 'gece' ? 1.1 : 1.45));
  const isik = new THREE.DirectionalLight(0xffffff, temaAd === 'gece' ? 2.0 : 1.8); isik.position.set(1.6, 4.2, 2.4); isik.castShadow = true;
  isik.shadow.mapSize.set(2048, 2048); const c = isik.shadow.camera; c.left = -2.2; c.right = 2.2; c.top = 2.2; c.bottom = -2.2; c.near = 0.5; c.far = 10; isik.shadow.radius = 6; isik.shadow.bias = -0.0005; s.add(isik);
  const kenar = new THREE.DirectionalLight(0xC8D2FF, temaAd === 'gece' ? 1.1 : 0.5); kenar.position.set(-2.5, 2, -2); s.add(kenar);
  const zemin = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: sec.seffaf ? 0.2 : T.golge })); zemin.rotation.x = -Math.PI / 2; zemin.receiveShadow = true; s.add(zemin);
  const iz = new THREE.GridHelper(3.2, 16, T.izgara, T.izgara); iz.material.transparent = true; iz.material.opacity = 0.55; iz.position.y = 0.001; iz.visible = !sec.seffaf && sec.izgara !== false; s.add(iz);
  // temas gölgesi (Batu, 6 Aralık: "gölge güzel"): figürün altında yumuşak koyu leke; kalçanın izdüşümünü izler, figür yere basıyor gibi durur
  const temas = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128), a0 = temaAd === 'gece' ? 0.45 : 0.2; for (let i = 0; i <= 8; i++) { const u = i / 8, w = u * u * (3 - 2 * u); gr.addColorStop(u, 'rgba(0,0,0,' + (a0 * (1 - w)).toFixed(3) + ')'); } g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false })); d.rotation.x = -Math.PI / 2; d.position.y = 0.0016; d.renderOrder = 2; s.add(d); return d; })();
  const mat = (renk, puruz = 0.62, metal = 0.02) => new THREE.MeshStandardMaterial({ color: renk, roughness: puruz, metalness: metal });
  const koyu = (renk, k = 0.68) => new THREE.Color(renk).multiplyScalar(k);
  const ten = sk.ten ? TEN[sk.ten][temaAd] : [T.yakin, T.uzak];
  const gece = temaAd === 'gece', kumasRenk = gece ? 0x3A3A42 : GRAFIT, kumas = (r) => (r == null ? kumasRenk : gece && r === GRAFIT ? 0x3A3A42 : r);
  const ustRenk = kumas(ky.ustRenk), altRenk = kumas(ky.altRenk);
  const M = {
    govde: mat(sk.ten ? ten[0] : T.govde, sk.ten ? 0.42 : 0.62), ten: { 1: mat(ten[0], sk.ten ? 0.42 : 0.62), [-1]: mat(ten[1], sk.ten ? 0.42 : 0.62) }, kafa: sec.vinil ? new THREE.MeshPhysicalMaterial({ color: sec.kafaRenk != null ? sec.kafaRenk : temaAd === 'gece' ? 0x4A63FF : KOBALT, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.25, sheen: 0.3 }) : mat(sec.kafaRenk != null ? sec.kafaRenk : temaAd === 'gece' ? 0x4A63FF : KOBALT, 0.3),
    ust: { 0: mat(ustRenk, 0.78), 1: mat(ustRenk, 0.78), [-1]: mat(koyu(ustRenk), 0.78) }, alt: { 0: mat(altRenk, 0.78), 1: mat(altRenk, 0.78), [-1]: mat(koyu(altRenk), 0.78) },
    goz: mat(0x0B0F33, 0.12), ak: new THREE.MeshBasicMaterial({ color: 0xffffff }), yanak: mat(temaAd === 'gece' ? 0x8FA0FF : 0x7D92FF, 0.9),
    ekipman: mat(T.ekipman, 0.38, 0.35), plaka: mat(T.plaka, 0.5, 0.25), bank: mat(T.bank), minder: mat(T.minder, 0.55),
    krom: mat(gece ? 0xD2D2DA : 0xB4B4BC, 0.24, 0.85), kablo: mat(gece ? 0xB5B5BD : 0x2A2A2E, 0.5, 0.1), lastik: mat(gece ? 0x2A2A2F : 0x151517, 0.85, 0), kobalt: mat(gece ? 0x4A63FF : KOBALT, 0.4)
  };
  // foto mekân (Batu, 7 Aralık: "etrafını daha gerçekçi"): Dreamina'da üretilen gerçek mekân fotoğrafı arka plan olur; Nokta görünmez zemine gölge düşürür, ışık fotoğraftaki güneşle aynı yönden gelir, kamera sabit
  const FOTO = { ev: { isik: [-3.2, 3.4, 0.9], renk: 0xFFE6C8, gok: 0xFFF1E0, golge: 0.27, h: 0.9, d: 6.4, x: 0.08, v: 2, pan: true, oran: 1.778 }, salon: { isik: [-2.2, 3.8, 2.4], renk: 0xF4F6FF, gok: 0xEEF1FF, golge: 0.4, h: 0.86, d: 7.2, x: 0.0, v: 3, pan: true, oran: 1.778, yon: [1, 0.06, 0.6] /* 8 Aralık: büyük salon fotoğrafı, ufuk daha yüksek (göz hizası) */ }, park: { isik: [-2.6, 3.6, 1.6], renk: 0xFFEBCF, gok: 0xEAF4FF, golge: 0.3, h: 0.86, d: 6.6, x: 0.0, v: 2, pan: true, oran: 1.778 }, studyo: { isik: [-1.8, 4.2, 2.2], renk: 0xF2F3FF, gok: 0xE6EAFF, golge: 0.32, h: 0.84, d: 6.2, x: 0.0, v: 2, pan: true, oran: 1.778 } };
  const fotoAyar = sec.mekan && sec.foto !== false && FOTO[sec.mekan] ? Object.assign({ url: new URL('g/f_' + sec.mekan + (temaAd === 'gece' ? '_gece' : '') + '.webp' + (FOTO[sec.mekan].v ? '?v=' + FOTO[sec.mekan].v : ''), import.meta.url).href }, FOTO[sec.mekan], typeof sec.foto === 'object' ? sec.foto : {}) : null;
  // MEKÂN (Nokta yoldaş denemesi): Nokta'nın sayfasında arka plan. Çerçeveleme yalnız Nokta'ya bakar; mekân çerçeveye girmez.
  const MEKAN = [];
  if (sec.mekan && !fotoAyar) {
    const mg = (geo, m, p, r, sc) => { const o = new THREE.Mesh(geo, m); o.castShadow = true; o.receiveShadow = true; if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (sc) o.scale.set(...sc); s.add(o); MEKAN.push(o); return o; };
    const kt = (w, h, d, m, p, rr = 0.03) => mg(new RoundedBoxGeometry(w, h, d, 3, Math.min(rr, w / 2, h / 2, d / 2)), m, p);
    const sl = (r1, r2, h, m, p, n = 40) => mg(new THREE.CylinderGeometry(r1, r2, h, n), m, p);
    const kr = (r, m, p, sc) => mg(new THREE.SphereGeometry(r, 40, 24), m, p, null, sc);
    const duz = (w, h, m, p, r) => mg(new THREE.PlaneGeometry(w, h), m, p, r);
    const gc = temaAd === 'gece'; const ac = (g, n) => (gc ? n : g);
    zemin.visible = false; iz.visible = false;
    const duvar = (renk, yanYok) => { const dm = mat(renk, 0.95); duz(6, 4, dm, [-1.15, 2, 0], [0, Math.PI / 2, 0]); if (!yanYok) duz(6, 4, mat(koyu(renk, 0.9), 0.95), [1.85, 2, -1.75], [0, 0, 0]); };
    const taban = (renk, pz = 0.9) => duz(12, 12, mat(renk, pz), [0, 0, 0], [-Math.PI / 2, 0, 0]);
    const tur = sec.mekan;
    if (tur === 'studyo') { s.background = new THREE.Color(ac(0xE6EAFF, 0x10131F)); duvar(ac(0xCDD5F5, 0x141828)); taban(ac(0xB3BCE0, 0x181C2C), 0.95); sl(0.62, 0.64, 0.05, mat(ac(0xFFFFFF, 0x262B40), 0.5), [0, 0.025, 0]); }
    if (tur === 'salon') {
      s.background = new THREE.Color(ac(0xDAD9D3, 0x16161A)); duvar(ac(0xDAD9D3, 0x1C1C21)); taban(ac(0x2E2E33, 0x121215), 0.85);
      const yz = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.375), new THREE.MeshStandardMaterial({ map: logoDoku(gc), transparent: true, roughness: 0.8 })); yz.position.set(-1.14, 1.55, -0.2); yz.rotation.y = Math.PI / 2; s.add(yz); MEKAN.push(yz);
      const raf = mat(ac(0x232327, 0x2F2F35), 0.4, 0.4), plk = mat(ac(0x2A2A2F, 0x3A3A42), 0.5, 0.25), krm = mat(0xB4B4BC, 0.25, 0.85);
      kt(0.34, 0.05, 1.3, raf, [-0.88, 0.32, -1.05]); kt(0.34, 0.05, 1.3, raf, [-0.95, 0.62, -1.05]); for (const z of [-1.68, -0.42]) kt(0.06, 0.66, 0.06, raf, [-0.95, 0.33, z]);
      for (let i = 0; i < 5; i++) for (const [x, y] of [[-0.88, 0.4], [-0.95, 0.7]]) { const z = -1.55 + i * 0.25, rr = 0.045 + (y > 0.5 ? 0.008 : 0.016) + i * 0.004; mg(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 12), krm, [x, y, z], [Math.PI / 2, 0, 0]); for (const dz of [-0.075, 0.075]) mg(new THREE.CylinderGeometry(rr, rr, 0.05, 6), plk, [x, y, z + dz], [Math.PI / 2, 0, 0]); }
      kt(0.34, 0.07, 1.0, mat(ac(0x2E2E33, 0x45454C), 0.55), [-0.25, 0.42, 1.05], 0.03); for (const z of [0.7, 1.4]) kt(0.06, 0.38, 0.22, raf, [-0.25, 0.19, z]);
      kr(0.11, plk, [0.55, 0.11, 0.85], [1, 0.95, 1]); mg(new THREE.TorusGeometry(0.065, 0.016, 10, 28), plk, [0.55, 0.24, 0.85]);
      sl(0.24, 0.24, 0.045, plk, [-0.95, 0.0225, 0.55]); sl(0.2, 0.2, 0.045, plk, [-0.95, 0.07, 0.55]);
    }
    if (tur === 'ev') {
      s.background = new THREE.Color(ac(0xE9E2D6, 0x14151C)); duvar(ac(0xE9E2D6, 0x1B1D27)); taban(ac(0xA88B66, 0x3A3026), 0.75);
      sl(0.75, 0.75, 0.012, mat(ac(0xDCE2FF, 0x2B3352), 0.95), [0, 0.006, 0]);
      kt(0.06, 1.0, 0.95, mat(ac(0xFFFFFF, 0x2A2C38), 0.6), [-1.12, 1.45, 0.55], 0.02);
      duz(0.82, 0.86, new THREE.MeshStandardMaterial({ color: ac(0xC9DAEA, 0x1E2342), emissive: ac(0xB9CCE4, 0x111633), emissiveIntensity: ac(0.5, 0.6), roughness: 0.3 }), [-1.085, 1.45, 0.55], [0, Math.PI / 2, 0]);
      if (gc) kr(0.07, new THREE.MeshBasicMaterial({ color: 0xF3F1EC }), [-1.075, 1.68, 0.78], [0.2, 1, 1]);
      kt(0.06, 0.03, 0.95, mat(ac(0xFFFFFF, 0x2A2C38), 0.6), [-1.1, 1.0, 0.55], 0.01);
      sl(0.15, 0.12, 0.3, mat(0xB0533A, 0.8), [-0.82, 0.15, -1.25]); const yp = mat(ac(0x5C6946, 0x3E4A30), 0.85); kr(0.17, yp, [-0.82, 0.48, -1.25], [1, 1.25, 1]); kr(0.12, yp, [-0.75, 0.68, -1.15]); kr(0.11, yp, [-0.9, 0.62, -1.38]);
      sl(0.06, 0.06, 0.62, mat(KOBALT, 0.6), [-1.0, 0.31, -0.55]);
      kt(0.46, 0.34, 0.46, mat(ac(0xD8CDBA, 0x4A4238), 0.95), [0.35, 0.17, -1.15], 0.12);
    }
    if (tur === 'park') {
      s.background = new THREE.Color(ac(0xC9DAEA, 0x0E1222)); taban(ac(0x9AA878, 0x26301F), 0.95);
      duz(12, 0.95, mat(ac(0xB0533A, 0x5A2C22), 0.9), [-0.75, 0.003, 0], [-Math.PI / 2, 0, 0]);
      for (const x of [-1.05, -0.45]) duz(12, 0.02, mat(0xF6F5F0, 0.6), [x, 0.005, 0], [-Math.PI / 2, 0, 0]);
      const gv = mat(ac(0x6A5440, 0x2E261E), 0.9), ty = mat(ac(0x5C6946, 0x2F3A26), 0.9);
      for (const [x, z, k] of [[-2.0, -1.4, 1], [-2.4, 0.4, 1.2], [-1.9, 1.9, 0.9], [0.9, -2.2, 1.1], [-3.2, -0.6, 1.3]]) { sl(0.06 * k, 0.07 * k, 0.6 * k, gv, [x, 0.3 * k, z], 16); kr(0.38 * k, ty, [x, 0.85 * k, z], [1, 1.15, 1]); }
      kt(0.36, 0.05, 1.1, mat(ac(0xB89B74, 0x4A3E30), 0.8), [-1.6, 0.42, 1.1]); for (const z of [0.65, 1.55]) kt(0.3, 0.42, 0.05, mat(0x26262B, 0.5, 0.3), [-1.6, 0.21, z]);
    }
  }
  const sil = new THREE.CylinderGeometry(1, 1, 1, 28), kure = new THREE.SphereGeometry(1, 48, 32);
  // figür tek grupta durur: tarif 'kok' verirse bütün figür döner ve taşınır (yan yatış, yan plank). Elde taşınan ekipman da bu gruptadır.
  // KG (8 Aralık, Nokta'nın salonu): figür, elindeki ve önündeki ekipman ve temas gölgesi tek kökte durur; yönetmen bu kökü odada bir yere taşıyıp döndürür (yer()). Işıklar, zemin ve mekân yerinde kalır.
  const KG = new THREE.Group(); s.add(KG); KG.add(temas);
  const FG = new THREE.Group(); KG.add(FG); let ebeveyn = FG;
  const golgeli = (m, ust = ebeveyn) => { m.castShadow = true; m.receiveShadow = true; ust.add(m); return m; };
  function kapsul(malz) { const g = golgeli(new THREE.Mesh(sil, malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, rr) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.scale.set(rr, l, rr); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); a.position.copy(P); b.position.copy(Q); a.scale.setScalar(rr); b.scale.setScalar(rr); g.visible = a.visible = b.visible = true; }, gor(v) { g.visible = a.visible = b.visible = v; }, malz(m) { g.material = a.material = b.material = m; } }; }

  const Y = new THREE.Vector3(0, 1, 0);
  // incelen parça: P'de r1, Q'da r1 * oran
  function koni(malz, oran) { const g = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(oran, 1, 1, 32), malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, r1) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.scale.set(r1, l, r1); g.quaternion.setFromUnitVectors(Y, d.normalize()); a.position.copy(P); b.position.copy(Q); a.scale.setScalar(r1); b.scale.setScalar(r1 * oran); } }; }
  // yassı gövde: ön-arka rx, yan rz, uçlar rc kadar yuvarlak
  function kapsulE(malz, oran = 1) { const g = golgeli(new THREE.Mesh(oran === 1 ? sil : new THREE.CylinderGeometry(oran, 1, 1, 28), malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, rx, rz, rc, don = 0) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.quaternion.setFromUnitVectors(Y, d.normalize()); if (don) g.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(Y, rad(don))); g.scale.set(rx, l, rz); for (const [m, c, f] of [[a, P, 1], [b, Q, oran]]) { m.position.copy(c); m.quaternion.copy(g.quaternion); m.scale.set(rx * f, rc, rz * f); } } }; }

  // ---- kafa: Nokta'nın kendisi ----
  const kafaG = new THREE.Group(); FG.add(kafaG);
  const top = golgeli(new THREE.Mesh(kure, M.kafa), kafaG); top.scale.setScalar(KAFA);
  const yon = (yaw, pitch) => new THREE.Vector3(Math.cos(rad(pitch)) * Math.cos(rad(yaw)), Math.sin(rad(pitch)), Math.cos(rad(pitch)) * Math.sin(rad(yaw)));
  const yuzey = (geo, malz, yaw, pitch, sx, sy, sz, cik = 0.99, don = 0) => { const m = new THREE.Mesh(geo, malz); const d = yon(yaw, pitch); m.position.copy(d).multiplyScalar(KAFA * cik); m.lookAt(d.clone().multiplyScalar(4)); if (don) m.rotateZ(don); m.scale.set(sx, sy, sz); kafaG.add(m); return m; };
  const YUZ = {}, GOZ = []; let anaIfade = 'normal';
  if (sk.yuz) {
    // yüz: sec.yuz 'eski' (5 Aralık) ya da 'tatli' (6 Aralık önerisi); sec.ifade: normal | mutlu | efor | dinlen | rekor
    const hc = new THREE.Color(M.kafa.color), lum = 0.2126 * hc.r + 0.7152 * hc.g + 0.0722 * hc.b, koyuKafa = lum < 0.045;
    const gozM = koyuKafa ? mat(0xF6F5F0, 0.2) : M.goz, akM = koyuKafa ? new THREE.MeshBasicMaterial({ color: 0x16161A }) : M.ak;
    const yanakM = sec.yuz === 'tatli' ? mat(sec.yanak != null ? sec.yanak : new THREE.Color(hc).lerp(new THREE.Color(0xFFB8D0), 0.55), 0.95) : M.yanak;
    const T2 = sec.yuz === 'tatli' ? { gy: 17.5, gp: -2, gw: 0.158, gh: 0.215, yy: 40, yp: -15, yw: 0.16, yh: 0.095, ap: -16, ar: 0.06 } : { gy: 20, gp: 4, gw: 0.135, gh: 0.19, yy: 42, yp: -13, yw: 0.13, yh: 0.075, ap: -15, ar: 0.085 };
    // canlı yüz (Batu, 7 Aralık: "robot gibi"): her ifade kendi grubunda kurulur; tarif adım adım 'surat' verirse yüz o ana geçer, normal gözler kırpılır
    const yuzKur = (ifade) => { const n0 = kafaG.children.length;
    const yay = (yaw, pitch, r, yukari, kal = 0.024) => { const t = new THREE.Mesh(new THREE.TorusGeometry(KAFA * r, KAFA * kal, 10, 28, Math.PI), gozM); const d = yon(yaw, pitch); t.position.copy(d).multiplyScalar(KAFA * 0.998); t.lookAt(d.clone().multiplyScalar(4)); if (!yukari) t.rotateZ(Math.PI); kafaG.add(t); return t; };
    const cubukY = (yaw, pitch, aci, uz) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(KAFA * 0.034, KAFA * uz, 6, 12), gozM); const d = yon(yaw, pitch); c.position.copy(d).multiplyScalar(KAFA * 1.0); c.lookAt(d.clone().multiplyScalar(4)); c.rotateZ(aci); kafaG.add(c); };
    const yildiz = (yaw, pitch, r) => { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? sh.lineTo(x, y) : sh.moveTo(x, y); } const g = new THREE.ExtrudeGeometry(sh, { depth: KAFA * 0.03, bevelEnabled: true, bevelThickness: KAFA * 0.01, bevelSize: KAFA * 0.008, bevelSegments: 2 }); const m = new THREE.Mesh(g, mat(LIMON, 0.35)); const d = yon(yaw, pitch); m.position.copy(d).multiplyScalar(KAFA * 0.99); m.lookAt(d.clone().multiplyScalar(4)); kafaG.add(m); };
    for (const y of [1, -1]) {
      const gy = T2.gy * y;
      if (ifade === 'normal') {
        const gz = yuzey(kure, gozM, gy, T2.gp, KAFA * T2.gw, KAFA * T2.gh, KAFA * 0.05);
        const b1 = sec.yuz === 'tatli' ? 0.062 : 0.05, b2 = sec.yuz === 'tatli' ? 0.03 : 0.022;
        const p1 = new THREE.Mesh(kure, akM); p1.position.copy(yon(gy + 4.5 * (sec.yuz === 'tatli' ? 1 : 1), T2.gp + 7)).multiplyScalar(KAFA * 1.036); p1.scale.setScalar(KAFA * b1); kafaG.add(p1);
        const p2 = new THREE.Mesh(kure, akM); p2.position.copy(yon(gy - 4, T2.gp - 6)).multiplyScalar(KAFA * 1.032); p2.scale.setScalar(KAFA * b2); kafaG.add(p2); GOZ.push({ m: gz, p1, p2, sy: gz.scale.y });
      }
      if (ifade === 'mutlu') yay(gy, T2.gp - 3, 0.095, true, 0.034);
      if (ifade === 'dinlen') yay(gy, T2.gp - 2, 0.09, false, 0.03);
      if (ifade === 'efor') { cubukY(gy + 3 * y, T2.gp + 4, y * 0.6, 0.12); cubukY(gy + 3 * y, T2.gp - 6, -y * 0.6, 0.12); }
      if (ifade === 'rekor') yildiz(gy, T2.gp, KAFA * 0.15);
      yuzey(kure, yanakM, T2.yy * y, T2.yp, KAFA * T2.yw, KAFA * T2.yh, KAFA * 0.02, 0.992);
    }
    if (sec.kirpik) for (const y of [1, -1]) for (const [ya, pi, ac, uz] of [[6, 14.5, -30, 1], [10.5, 12, -55, 0.85]]) { const ks = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.5, 1, 10), M.goz); const d0 = yon(20 * y + y * ya, pi); ks.position.copy(d0).multiplyScalar(KAFA * 1.035); ks.lookAt(d0.clone().multiplyScalar(4)); ks.rotateX(Math.PI / 2); ks.rotateZ(y * rad(ac)); ks.translateY(KAFA * 0.03); ks.scale.set(KAFA * 0.02, KAFA * 0.07 * uz, KAFA * 0.02); kafaG.add(ks); }
    const d = yon(0, T2.ap);
    if (ifade === 'mutlu' || ifade === 'rekor') { const ag = new THREE.Mesh(new THREE.CircleGeometry(KAFA * 0.085, 32, Math.PI, Math.PI), mat(0x1A1E4A, 0.6)); ag.position.copy(d).multiplyScalar(KAFA * 1.004); ag.lookAt(d.clone().multiplyScalar(4)); ag.translateY(KAFA * 0.035); kafaG.add(ag); const dil = new THREE.Mesh(new THREE.CircleGeometry(KAFA * 0.04, 24, Math.PI, Math.PI), mat(0xFF8FB0, 0.7)); dil.position.copy(d).multiplyScalar(KAFA * 1.006); dil.lookAt(d.clone().multiplyScalar(4)); dil.translateY(KAFA * -0.02); kafaG.add(dil); }
    else if (ifade === 'efor' || ifade === 'dinlen') { const ag = yuzey(kure, gozM, 0, T2.ap - 1, KAFA * (ifade === 'efor' ? 0.055 : 0.04), KAFA * (ifade === 'efor' ? 0.03 : 0.05), KAFA * 0.02, 0.995); }
    else { const agiz = new THREE.Mesh(new THREE.TorusGeometry(KAFA * T2.ar, KAFA * 0.017, 10, 24, Math.PI * 0.8), gozM); agiz.position.copy(d).multiplyScalar(KAFA * 0.995); agiz.lookAt(d.clone().multiplyScalar(4)); agiz.rotateZ(-0.9 * Math.PI); kafaG.add(agiz); }
      const g = new THREE.Group(); for (const c of kafaG.children.slice(n0)) g.add(c); kafaG.add(g); return g; };
    anaIfade = sec.ifade || 'normal'; YUZ[anaIfade] = yuzKur(anaIfade);
    if (sec.canli) for (const i of ['normal', 'mutlu']) if (!YUZ[i]) { YUZ[i] = yuzKur(i); YUZ[i].visible = false; }
    if (sec.yuz === 'tatli' && sec.kafaBuyut) kafaG.scale.setScalar(sec.kafaBuyut);
  }
  // alın bandı: kafanın üstünde ince bir kuşak (düğüm ve kabarıklık yok)
  // kafa giysisi: bant (ince kuşak), bere (tepeyi örten ince kat + kıvrık ağız), kep (ince tepe + öne bakan siper). Kafa yine kobalt görünür.
  const kafaRenk = kumas(ky.kafaRenk);
  if (ky.kafa === 'bant') { const kusak = golgeli(new THREE.Mesh(new THREE.SphereGeometry(1, 72, 6, 0, Math.PI * 2, rad(61), rad(13)), mat(kafaRenk, 0.8)), kafaG); kusak.scale.setScalar(KAFA * 1.022); }
  if (ky.kafa === 'bere') { const tepe = golgeli(new THREE.Mesh(new THREE.SphereGeometry(1, 64, 24, 0, Math.PI * 2, 0, rad(56)), mat(kafaRenk, 0.92)), kafaG); tepe.scale.setScalar(KAFA * 1.03); tepe.rotation.z = rad(-12);
    const agiz = golgeli(new THREE.Mesh(new THREE.SphereGeometry(1, 72, 6, 0, Math.PI * 2, rad(47), rad(11)), mat(ky.serit != null ? kumas(ky.serit) : koyu(kafaRenk, 0.86), 0.92)), kafaG); agiz.scale.setScalar(KAFA * 1.045); agiz.rotation.z = rad(-12); }
  if (ky.kafa === 'kep') { const tepe = golgeli(new THREE.Mesh(new THREE.SphereGeometry(1, 64, 24, 0, Math.PI * 2, 0, rad(54)), mat(kafaRenk, 0.75)), kafaG); tepe.scale.setScalar(KAFA * 1.026); tepe.rotation.z = rad(-6);
    const siper = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, false, 0, Math.PI), mat(ky.serit != null ? kumas(ky.serit) : kafaRenk, 0.75)), kafaG); siper.scale.set(KAFA * 1.38, KAFA * 0.06, KAFA * 0.8); siper.position.set(KAFA * 0.06, KAFA * 0.64, 0); siper.rotation.z = rad(-9); }

  // ---- gövde: boğumsuz ----
  const OG = R.govde[3] || 1, gF = (u) => 1 + (OG - 1) * u / L.govde; // gövde u yüksekliğinde ne kadar geniş (incelen gövde)
  const F = { govde: kapsulE(M.govde, OG) };
  for (const yan of [1, -1]) { const m = M.ten[yan]; for (const ad of ['pazu', 'onkol', 'uyluk', 'baldir', 'ayak']) F[ad + yan] = koni(m, R[ad][1] / R[ad][0]); F['el' + yan] = golgeli(new THREE.Mesh(kure, m)); }
  // kıyafet: gövdeyle aynı biçimde, üstünde çok ince bir kat; kabarıklık yok
  const INCE = 1.035, INCE_UST = 1.046, INCE_TAYT = 1.022; const K = {}; const GK = [];
  const ortu = (malz, ad, s0, s1, kat = INCE) => { const r0 = R[ad][0] + (R[ad][1] - R[ad][0]) * s0, r1 = R[ad][0] + (R[ad][1] - R[ad][0]) * s1; const kn = koni(malz, r1 / r0); return { kur(p, q) { kn.kur(ara(p, q, s0), ara(p, q, s1), r0 * kat); } }; };
  // gövde parçası: u0 → u1 arası (kalçadan yukarı), kat kalınlığında
  const govdeOrtu = (malz, u0, u1, kat) => { const o = kapsulE(malz, gF(u1) / gF(u0)); GK.push({ o, u0, u1, kat }); };
  const serit = ky.serit != null ? mat(kumas(ky.serit), 0.8) : null, seritU = ky.serit != null ? mat(koyu(kumas(ky.serit)), 0.8) : null;
  const ust = ky.ust, alt = ky.alt;
  if (ust) { const u0 = ust === 'crop' ? L.govde * 0.5 : alt ? 0.07 : 0; govdeOrtu(M.ust[0], u0, L.govde, INCE_UST);
    for (const yan of [1, -1]) {
      if (ust === 'tisort') { K['kol' + yan] = ortu(M.ust[yan], 'pazu', 0, 0.5, INCE_UST); if (serit) K['ks' + yan] = ortu(yan === 1 ? serit : seritU, 'pazu', 0.43, 0.5, INCE_UST + 0.008); }
      if (ust === 'uzunkol') { K['kol' + yan] = ortu(M.ust[yan], 'pazu', 0, 1, INCE_UST); K['onk' + yan] = ortu(M.ust[yan], 'onkol', 0, 0.86, INCE_UST); if (serit) K['os' + yan] = ortu(yan === 1 ? serit : seritU, 'onkol', 0.78, 0.86, INCE_UST + 0.008); } } }
  if (alt) { const tayt = alt === 'tayt' || alt === 'kisaTayt', kat = tayt ? INCE_TAYT : INCE; govdeOrtu(M.alt[0], 0, 0.07, kat);
    const ub = { sort: 0.5, uzunSort: 0.8, kisaTayt: 0.74, tayt: 1, uzun: 1 }[alt] || 0.5;
    for (const yan of [1, -1]) { K['pac' + yan] = ortu(M.alt[yan], 'uyluk', 0, ub, kat); if (alt === 'tayt' || alt === 'uzun') K['bal' + yan] = ortu(M.alt[yan], 'baldir', 0, alt === 'tayt' ? 0.93 : 0.9, kat);
      if (serit && ub < 1) K['ps' + yan] = ortu(yan === 1 ? serit : seritU, 'uyluk', ub - 0.07, ub, kat + 0.008); } }
  if (ky.kemer != null) { const km = mat(kumas(ky.kemer), 0.7); govdeOrtu(km, 0.035, 0.15, 1.085); K.toka = golgeli(new THREE.Mesh(yuvarlakKutu(), M.krom)); }
  if (ky.bileklik) for (const yan of [1, -1]) K['bilek' + yan] = ortu(mat(yan === 1 ? ky.bileklik : koyu(ky.bileklik, 0.72), 0.8), 'onkol', 0.66, 0.88, 1.05);
  // boks eldiveni: elin yerinde yuvarlak eldiven + bilekte ince manşet
  if (ky.eldiven != null) { const em = { 1: mat(kumas(ky.eldiven), 0.45), [-1]: mat(koyu(kumas(ky.eldiven), 0.75), 0.45) }; for (const yan of [1, -1]) { K['eld' + yan] = golgeli(new THREE.Mesh(kure, em[yan])); K['man' + yan] = ortu(serit ? (yan === 1 ? serit : seritU) : M.ust[yan], 'onkol', 0.8, 0.96, 1.12); } }
  function yuvarlakKutu() { return new RoundedBoxGeometry(1, 1, 1, 2, 0.2); }
  let logo = null;
  const acikMi = (r) => { const c = new THREE.Color(r); return c.r * 0.299 + c.g * 0.587 + c.b * 0.114 < 0.55; };
  if (ky.logo && ust) { const ac = 1.05; ky.logo = ky.logo === true ? (acikMi(ustRenk) ? 'acik' : 'koyu') : ky.logo; }
  let numara = null;
  if (ky.numara && ust) { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); const yaz = () => { x.clearRect(0, 0, 256, 256); x.font = "900 200px 'Schibsted Grotesk', system-ui, sans-serif"; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = ky.numaraRenk != null ? '#' + new THREE.Color(ky.numaraRenk).getHexString() : (acikMi(ustRenk) ? '#F6F5F0' : '#16161A'); x.fillText(String(ky.numara), 128, 140); };
    yaz(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; try { document.fonts.load("900 200px 'Schibsted Grotesk'").then(() => { yaz(); t.needsUpdate = true; }); } catch (e) { /* yok */ }
    numara = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true, Math.PI / 2 - 0.5, 1.0), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 })); FG.add(numara); }
  if (ky.logo && ust) { const ac = 1.05; const g = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true, Math.PI / 2 - ac / 2, ac); logo = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: logoDoku(ky.logo === 'acik'), transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 })); FG.add(logo); }

  // ---- ekipman: sade parçalar ----
  // Elde taşınanlar: halter, dambıl (iki elde ya da tek), kettlebell, top, landmine çubuğu.
  // Sabitler tarifte liste olarak gelir: ped (düz levha: sehpa, kutu, duvar), direk (çubuk: bar, ayak). ip her karede iskeletten hesaplanır (bant, askı).
  const havuz = (yap) => { const d = []; return { al(i) { while (d.length <= i) d.push(yap()); return d[i]; }, gizle(n) { for (let i = n; i < d.length; i++) d[i].gor(false); } }; };
  const kutuGeo = new THREE.BoxGeometry(1, 1, 1);
  // yuvarlak köşeli kutu (ped, minder, plaka, makine gövdesi): ölçüye göre bir kez üretilir, havuzda durur
  const yuvHavuz = new Map();
  const yuvarlak = (w, hh, d, rr) => { const an = [w, hh, d, rr].map((v) => Math.round(v * 500)).join('|'); let g = yuvHavuz.get(an); if (!g) { if (yuvHavuz.size > 500) { for (const x of yuvHavuz.values()) x.dispose(); yuvHavuz.clear(); } g = new RoundedBoxGeometry(w, hh, d, 3, Math.max(0.001, Math.min(rr, w / 2 - 1e-4, hh / 2 - 1e-4, d / 2 - 1e-4))); yuvHavuz.set(an, g); } return g; };
  // ped: a → b boyunca uzanan levha. renk: minder (döşeme, varsayılan) | acik (kutu, basamak, duvar) | govde (makine gövdesi) | plaka. yuv: köşe yarıçapı (0: keskin; ölçüsü her karede değişen levhalar için)
  const pedYap = () => { const m = golgeli(new THREE.Mesh(kutuGeo, M.minder)); return { kur(q) { const dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], w = Math.hypot(dx, dy), hh = q.kalin || 0.07, d = (q.z || 0.3) * 2, acik = q.renk === 'acik', yv = q.yuv != null ? q.yuv : acik ? 0.014 : 0.026;
    if (yv > 0) { m.geometry = yuvarlak(w, hh, d, yv); m.scale.set(1, 1, 1); } else { m.geometry = kutuGeo; m.scale.set(w, hh, d); }
    m.position.set((q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2, q.zc || 0); m.rotation.set(0, 0, Math.atan2(dy, dx)); m.material = acik ? M.bank : q.renk === 'govde' ? M.ekipman : q.renk === 'plaka' ? M.plaka : M.minder; m.visible = true; }, gor(v) { m.visible = v; } }; };
  // teker: disk (makara, mil yatağı, plaka, volan, düğme). c: merkez, r, kalin, eksen: z (varsayılan) | x | y, renk: ekipman | plaka | krom | kobalt | lastik
  const sil48 = new THREE.CylinderGeometry(1, 1, 1, 48);
  const tekerYap = () => { const m = golgeli(new THREE.Mesh(sil48, M.ekipman)); return { kur(q) { m.position.set(q.c[0], q.c[1], q.c[2] || 0); m.scale.set(q.r, q.kalin || 0.03, q.r); m.rotation.set(q.eksen === 'x' || q.eksen === 'y' ? 0 : Math.PI / 2, 0, q.eksen === 'x' ? Math.PI / 2 : 0); m.material = M[q.renk] || M.ekipman; m.visible = true; }, gor(v) { m.visible = v; } }; };
  // küçük "COMEBACK." yazısı: makinenin ve plakanın üstünde, zarif ve küçük (Batu, 6 Aralık). Koyu yüzeyde açık, açık yüzeyde koyu yazı.
  const yaziDoku = {}; const yaziYap = (acik, w) => { const d = yaziDoku[acik] || (yaziDoku[acik] = logoDoku(acik)); return new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshStandardMaterial({ map: d, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); };
  // ağırlık kulesi: taban, ön direk, arka direk, üst köprü, iki krom kılavuz, plaka yığını (üst plakalar yükle kalkar), kobalt seçici pim, makara ve taşıyıcısı.
  // Kule kendi ekseninde durur: yerel +x yığının direğe göre yönü (dir), yerel z yan.
  const kuleYap = () => { const g = new THREE.Group(); KG.add(g); const eski = ebeveyn; ebeveyn = g; const kt = (malz) => golgeli(new THREE.Mesh(kutuGeo, malz)), sl = (malz) => golgeli(new THREE.Mesh(sil48, malz));
    const P = { taban: kt(M.ekipman), direk: kt(M.ekipman), arka: kt(M.ekipman), kopru: kt(M.ekipman), tasiyici: kt(M.ekipman), ray: [sl(M.krom), sl(M.krom)], plaka: Array.from({ length: 12 }, () => kt(M.plaka)), mil: sl(M.krom), halat: sl(M.kablo), pim: sl(M.kobalt), pimTop: golgeli(new THREE.Mesh(kure, M.kobalt)), makara: sl(M.plaka), gobek: sl(M.krom), yazi: [0, 1].map(() => { const y = yaziYap(!gece, 0.2); g.add(y); return y; }) };
    ebeveyn = eski; const kk = (m, w, hh, d, x, y, rr = 0.012) => { m.geometry = yuvarlak(w, hh, d, rr); m.position.set(x, y, 0); };
    return { kur(q, kalk, Mw, oran) { const H = q.h, dx = q.dir[0], dz = q.dir[1]; g.position.set(q.x, 0, q.z || 0); g.rotation.y = -Math.atan2(dz, dx); g.visible = true;
      kk(P.taban, 0.5, 0.03, 0.34, 0.19, 0.015, 0.01); kk(P.direk, 0.07, H, 0.09, 0.045, H / 2); kk(P.arka, 0.045, H, 0.09, 0.345, H / 2); kk(P.kopru, 0.4, 0.075, 0.12, 0.19, H + 0.02, 0.02);
      P.ray.forEach((m, i) => { m.position.set(0.2, H / 2, i ? -0.055 : 0.055); m.scale.set(0.007, H, 0.007); });
      const N = Math.max(5, Math.min(12, Math.floor((H - 0.4) / 0.032))), sec = Math.max(1, Math.round(N * (oran || 0.45))), y0 = 0.048, tepe = y0 + (N - 1) * 0.032 + 0.0135 + kalk;
      P.plaka.forEach((m, i) => { m.visible = i < N; if (i < N) kk(m, 0.2, 0.027, 0.19, 0.2, y0 + i * 0.032 + (i >= N - sec ? kalk : 0), 0.006); });
      P.mil.position.set(0.2, tepe + 0.05, 0); P.mil.scale.set(0.01, 0.1, 0.01); const hb = Math.max(0.01, H - tepe - 0.1); P.halat.position.set(0.2, tepe + 0.1 + hb / 2, 0); P.halat.scale.set(0.004, hb, 0.004);
      const py = y0 + (N - sec) * 0.032 + kalk; P.pim.position.set(0.2, py, 0.115); P.pim.rotation.set(Math.PI / 2, 0, 0); P.pim.scale.set(0.008, 0.05, 0.008); P.pimTop.position.set(0.2, py, 0.142); P.pimTop.scale.setScalar(0.015);
      P.makara.visible = P.gobek.visible = P.tasiyici.visible = !!Mw;
      if (Mw) { const rx = Mw[0] - q.x, rz = (Mw[2] || 0) - (q.z || 0), lx = rx * dx + rz * dz, lz = -rx * dz + rz * dx; for (const [m, rr, kl] of [[P.makara, 0.045, 0.024], [P.gobek, 0.016, 0.034]]) { m.position.set(lx, Mw[1], lz); m.rotation.set(Math.PI / 2, 0, 0); m.scale.set(rr, kl, rr); }
        const w = Math.max(0.1, 0.09 - lx); kk(P.tasiyici, w, 0.11, 0.115, 0.09 - w / 2, Mw[1], 0.016); P.tasiyici.position.z = lz * 0.5; }
      P.yazi.forEach((y, i) => { y.position.set(0.19, H + 0.02, i ? -0.0606 : 0.0606); y.rotation.set(0, i ? Math.PI : 0, 0); }); }, gor(v) { g.visible = v; } }; };
  // dambıl: krom sap, altıgen başlık
  const dambilYap = () => ({ sap: kapsul(M.krom), u: [0, 1].map(() => golgeli(new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.064, 6), M.plaka))) });
  // elde: matara (su), shaker (takviye), kase (öğün). Yoldaş anları için; ağırlık değil.
  const ELDE = { govde: golgeli(new THREE.Mesh(sil48, mat(gece ? 0xE8E8E3 : 0xF6F5F0, 0.35))), kapak: golgeli(new THREE.Mesh(sil48, M.kobalt)), kase: golgeli(new THREE.Mesh(new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(gece ? 0xE8E8E3 : 0xF6F5F0, 0.45))), ic: golgeli(new THREE.Mesh(new THREE.CircleGeometry(1, 40), mat(0xC9A46A, 0.8))) };
  ELDE.kase.material.side = THREE.DoubleSide;
  // ek eşyalar (yoldaş denemesi): galon ve fincan sapı, elma, kase içeriği rengi
  Object.assign(ELDE, { sap: golgeli(new THREE.Mesh(new THREE.TorusGeometry(1, 0.22, 12, 32), M.kobalt)), elma: golgeli(new THREE.Mesh(kure, mat(0xB0533A, 0.45))), cop: golgeli(new THREE.Mesh(sil, mat(0x5C4632, 0.8))), yaprak: golgeli(new THREE.Mesh(kure, mat(0x5C6946, 0.7))) });
  for (const o of ['sap', 'elma', 'cop', 'yaprak']) ELDE[o].visible = false;
  const ESYA = { matara: { uz: 0.24, rr: 0.045, kp: 0.62 }, shaker: { uz: 0.2, rr: 0.062, kp: 1.02 }, galon: { uz: 0.3, rr: 0.072, kp: 0.42, sap: true }, cam: { uz: 0.25, rr: 0.042, kp: 0.66, cam: true }, termos: { uz: 0.27, rr: 0.041, kp: 1.0, metal: true }, vitamin: { uz: 0.09, rr: 0.038, kp: 1.06 }, fincan: { uz: 0.095, rr: 0.046, kp: 0, sap: true, fincan: true } };
  const E = {
    bar: kapsul(M.krom), plaka: [0, 1, 2, 3, 4, 5, 6, 7].map(() => golgeli(new THREE.Mesh(sil48, M.plaka))), kovan: [0, 1].map(() => golgeli(new THREE.Mesh(sil48, M.krom))), bilezik: [0, 1, 2, 3].map(() => golgeli(new THREE.Mesh(sil48, M.krom))), barYazi: [0, 1].map(() => { const y = yaziYap(true, 0.15); FG.add(y); return y; }),
    lmBar: kapsul(M.ekipman), lmPlaka: golgeli(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 40), M.plaka)),
    dambil: [dambilYap(), dambilYap()],
    kb: (() => { const g = new THREE.Group(); FG.add(g); const ek = (geo) => golgeli(new THREE.Mesh(geo, M.plaka), g); /* kettlebell: gövde, düz taban, iki yanda düz yüz ve küçük yazı */
      ek(kure).scale.setScalar(0.085); const taban = ek(sil48); taban.rotation.z = Math.PI / 2; taban.scale.set(0.046, 0.02, 0.046); taban.position.x = 0.074; const yuz = ek(sil48); yuz.rotation.x = Math.PI / 2; yuz.scale.set(0.048, 0.149, 0.048);
      [1, -1].forEach((sy) => { const y = yaziYap(true, 0.072); g.add(y); y.position.set(0, 0, sy * 0.0752); y.rotation.set(0, sy > 0 ? 0 : Math.PI, sy > 0 ? Math.PI / 2 : -Math.PI / 2); });
      return { govde: g, sap: golgeli(new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.012, 10, 28), M.ekipman)) }; })(),
    top: golgeli(new THREE.Mesh(kure, M.plaka)),
    ped: havuz(pedYap), direk: havuz(() => kapsul(M.ekipman)), ip: havuz(() => kapsul(M.ekipman)), teker: havuz(tekerYap), kule: havuz(kuleYap),
    // yazi: makine gövdesinde küçük "COMEBACK." yazısı. { c: [x, y, z], w: genişlik, yon: 'z' | '-z' | 'x' | '-x' (baktığı yön), egim: derece }
    yazi: havuz(() => { const m = yaziYap(!gece, 1); KG.add(m); return { kur(q) { m.position.set(q.c[0], q.c[1], q.c[2] || 0); m.scale.setScalar(q.w || 0.16); m.rotation.set(0, q.yon === '-z' ? Math.PI : q.yon === 'x' ? Math.PI / 2 : q.yon === '-x' ? -Math.PI / 2 : 0, rad(q.egim || 0)); m.visible = true; }, gor(v) { m.visible = v; } }; })
  };
  ebeveyn = KG; // bundan sonra oluşanlar (ped, direk, ip) kökte durur (8 Aralık: salonda kökle birlikte taşınsın diye; kök normalde yerinde)
  E.top.scale.setScalar(0.09);

  // Yığının yüksekliği. Tarif 'surucu' verirse: nokta ise dinlenme yerinden (döngünün başı) uzaklığı, sayı ise döngüdeki en küçük değerinden farkı.
  // Vermezse kuleye en yakın makaradan çıkan halatın boyundaki artış. surucu: 'el' | 'dirsek' | 'bilek' | 'diz' | 'omuz' | 'kalca' | (kw, p) => nokta ya da sayı
  const uz3 = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1], (B[2] || 0) - (A[2] || 0));
  const surucuNok = (h, kw, p) => { const sv = h.surucu; if (!sv) return null; if (typeof sv === 'function') return sv(kw, p); return sv === 'el' ? kw.kollar[1].el : sv === 'dirsek' ? kw.kollar[1].dirsek : sv === 'bilek' ? kw.bacaklar[1].bilek : sv === 'diz' ? kw.bacaklar[1].diz : kw[sv]; };
  const halatBul = (q, ipL) => { let en = null, ed = 0.3; for (const sg of ipL) { const d = Math.hypot(sg[0][0] - q.x, (sg[0][2] || 0) - (q.z || 0)); if (d < ed) { ed = d; en = sg; } } return en; };
  function yukHazirla(h) { const top = toplamSure(h), o = h._yuk = { min: h.kule.map(() => Infinity), rest: null };
    for (let i = 0; i < 40; i++) { const p = pozAl(h, top * i / 40), kw = kokUygula(iskelet(p), p).kw, sv = surucuNok(h, kw, p);
      if (sv != null && typeof sv !== 'number') { if (i === 0) o.rest = sv.slice(); continue; }
      const ipL = sv == null && h.ip ? ipAc(h.ip(kw, p)) : []; h.kule.forEach((q, j) => { const sg = sv == null ? halatBul(q, ipL) : null, v = sv != null ? sv : sg ? uz3(sg[0], sg[1]) : 0; o.min[j] = Math.min(o.min[j], v); }); } }
  function yukBul(h, j, kw, p, ipL) { const q = h.kule[j], o = h._yuk, sv = surucuNok(h, kw, p), sg = q.makarasiz ? null : halatBul(q, ipL); let v = 0;
    if (sv != null) v = typeof sv === 'number' ? sv - o.min[j] : uz3(sv, o.rest); else if (sg) v = uz3(sg[0], sg[1]) - o.min[j];
    return { kalk: Math.max(0, Math.min(0.24, v * (h.yukOran || 0.55))), Mw: sg ? sg[0] : null }; }

  function eldeCiz(h, k, p) {
    const el = h.elde ? (sec.elde ? Object.assign({}, h.elde, sec.elde) : h.elde) : null;
    for (const o of ['govde', 'kapak', 'kase', 'ic', 'sap', 'elma', 'cop', 'yaprak']) ELDE[o].visible = false; if (!el) return;
    const a = k.kollar[1];
    if (el.tur === 'kase') { const o = ara(k.kollar[1].el, k.kollar[-1].el, 0.5); ELDE.kase.visible = ELDE.ic.visible = true; if (el.renk != null) ELDE.kase.material.color.set(el.renk); if (el.icRenk != null) ELDE.ic.material.color.set(el.icRenk); ELDE.kase.position.set(o[0] + 0.03, o[1] + 0.085, o[2]); ELDE.kase.scale.set(0.15, 0.1, 0.15); ELDE.ic.position.set(o[0] + 0.03, o[1] + 0.07, o[2]); ELDE.ic.rotation.set(-Math.PI / 2, 0, 0); ELDE.ic.scale.setScalar(0.135); return; }
    const hedef = typeof el.yon === 'function' ? el.yon(k) : el.yon || [0, 1, 0];
    const d = new THREE.Vector3(...hedef).normalize(); const C = new THREE.Vector3(...a.el);
    if (el.tur === 'elma') { const r0 = 0.058; ELDE.elma.visible = ELDE.cop.visible = ELDE.yaprak.visible = true; ELDE.elma.position.copy(C).addScaledVector(d, 0.05); ELDE.elma.scale.set(r0, r0 * 0.92, r0); ELDE.cop.position.copy(ELDE.elma.position).add(new THREE.Vector3(0, r0 * 0.95, 0)); ELDE.cop.scale.set(0.006, 0.03, 0.006); ELDE.yaprak.position.copy(ELDE.cop.position).add(new THREE.Vector3(0.014, 0.008, 0)); ELDE.yaprak.scale.set(0.018, 0.006, 0.01); return; }
    const E0 = ESYA[el.tur] || ESYA.matara; const uz = E0.uz, rr = E0.rr;
    ELDE.govde.visible = true; ELDE.kapak.visible = E0.kp > 0;
    const gm = ELDE.govde.material; gm.color.set(el.renk != null ? el.renk : (E0.metal ? 0xC9C9CF : (gece ? 0xE8E8E3 : 0xF6F5F0))); gm.metalness = E0.metal ? 0.8 : 0; gm.roughness = E0.metal ? 0.25 : 0.35; gm.transparent = !!E0.cam; gm.opacity = E0.cam ? 0.55 : 1; if (E0.cam && el.renk == null) gm.color.set(0xBFD6EA);
    ELDE.kapak.material.color.set(el.kapak != null ? el.kapak : (gece ? 0x4A63FF : KOBALT));
    ELDE.govde.position.copy(C).addScaledVector(d, uz * 0.18); ELDE.govde.quaternion.setFromUnitVectors(Y, d); ELDE.govde.scale.set(rr, uz, rr);
    ELDE.kapak.position.copy(C).addScaledVector(d, uz * 0.18 + uz / 2 + 0.018); ELDE.kapak.quaternion.copy(ELDE.govde.quaternion); ELDE.kapak.scale.set(rr * E0.kp, 0.036, rr * E0.kp);
    if (E0.sap) { ELDE.sap.visible = true; ELDE.sap.material = E0.fincan ? gm : ELDE.kapak.material; const yan = new THREE.Vector3(0, 0, 1).cross(d).normalize(); if (yan.lengthSq() < 0.01) yan.set(1, 0, 0);
      ELDE.sap.position.copy(ELDE.govde.position).addScaledVector(d, E0.fincan ? 0 : uz * 0.18).addScaledVector(yan, -rr * 1.15); { const nn = new THREE.Vector3().crossVectors(yan, d).normalize(); ELDE.sap.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(yan, d, nn)); } const sr = E0.fincan ? uz * 0.28 : uz * 0.22; ELDE.sap.scale.set(sr, sr, sr); }
  }
  // göz kırpma: 4,1 sn'de bir, arada bir çift kırpma; 0,15 sn'de kapanıp açılır
  const kirp = (t) => { const u = (t + 1.3) % 4.1, v = (t + 0.4) % 9.7, w = u < 0.15 ? u : (v > 0.45 && v < 0.6 ? v - 0.45 : -1); if (w < 0) return 1; const x = Math.abs(w / 0.075 - 1); return 0.08 + 0.92 * x * x; };
  function ciz(h, zaman) {
    const ykd = yukNo(sec.yuk), p = pozAl(h, zaman); p._yuk = ykd; const k = iskelet(p); const eq = h.ekipman || []; const t = rad(k.t);
    const ust2 = [Math.sin(t), Math.cos(t), 0], on2 = [Math.cos(t), -Math.sin(t), 0];
    const govdeNok = (u, o = 0, z = 0) => [k.kalca[0] + ust2[0] * u + on2[0] * o, k.kalca[1] + ust2[1] * u + on2[1] * o, z];
    // kafa: öne eğilince yüz yarı yarıya kalkar; tarif 'yuz' verirse o açı kullanılır (amut gibi ters duruşlar)
    kafaG.position.set(...k.kafa); kafaG.scale.setScalar(k.kafaOlcek || 1); const fa = k.yuz != null ? k.yuz : (k.kafaAci >= 0 ? k.kafaAci * 0.55 : k.kafaAci); kafaG.rotation.set(rad(k.kafaEgim), -rad(k.bakis == null ? (sec.bakis == null ? 50 : sec.bakis) : k.bakis), -rad(fa), 'ZYX');
    F.govde.kur(k.kalca, k.boyunAlt, R.govde[0], R.govde[1], R.govde[2], k.don);
    // kök dönüşü: { don: [x, y, z] derece, yer: [x, y, z], egim: derece }. egim: dönüşten sonra sahnenin z ekseninde yatırma (yan plank). İp ve hareketli ped için iskeletin sahnedeki yeri (kw) ayrıca hesaplanır.
    const kk = kokUygula(k, p), kw = kk.kw;
    if (kk.q) { FG.quaternion.copy(kk.q); FG.position.set(kk.yer[0], kk.yer[1], kk.yer[2]); } else { FG.quaternion.identity(); FG.position.set(0, 0, 0); }
    for (const yan of [1, -1]) {
      const a = k.kollar[yan], b = k.bacaklar[yan];
      F['pazu' + yan].kur(a.omuz, a.dirsek, R.pazu[0]); F['onkol' + yan].kur(a.dirsek, a.el, R.onkol[0]); F['el' + yan].position.set(...a.el); F['el' + yan].scale.setScalar(R.el);
      F['uyluk' + yan].kur(b.kalca, b.diz, R.uyluk[0]); F['baldir' + yan].kur(b.diz, b.bilek, R.baldir[0]); F['ayak' + yan].kur(b.bilek, b.parmak, R.ayak[0]);
      if (K['kol' + yan]) K['kol' + yan].kur(a.omuz, a.dirsek); if (K['onk' + yan]) K['onk' + yan].kur(a.dirsek, a.el); if (K['bilek' + yan]) K['bilek' + yan].kur(a.dirsek, a.el);
      if (K['pac' + yan]) K['pac' + yan].kur(b.kalca, b.diz); if (K['bal' + yan]) K['bal' + yan].kur(b.diz, b.bilek);
    }
    for (const g of GK) g.o.kur(govdeNok(g.u0), govdeNok(g.u1), R.govde[0] * g.kat * gF(g.u0), R.govde[1] * g.kat * gF(g.u0), R.govde[2] * g.kat, k.don);
    for (const yan of [1, -1]) { const a = k.kollar[yan], b = k.bacaklar[yan];
      for (const [ad, p0, q0] of [['ks', a.omuz, a.dirsek], ['os', a.dirsek, a.el], ['ps', b.kalca, b.diz], ['man', a.dirsek, a.el]]) if (K[ad + yan]) K[ad + yan].kur(p0, q0);
      if (K['eld' + yan]) { const e = K['eld' + yan], fx = a.el[0] - a.dirsek[0], fy = a.el[1] - a.dirsek[1], n = Math.hypot(fx, fy) || 1; e.position.set(a.el[0] + fx / n * 0.03, a.el[1] + fy / n * 0.03, a.el[2]); e.scale.set(R.el * 1.75, R.el * 1.5, R.el * 1.55); e.rotation.set(0, 0, Math.atan2(fy, fx)); F['el' + yan].visible = false; } }
    if (K.toka) { const tk = govdeNok(0.092, R.govde[0] * 1.09 * gF(0.092) + 0.004, 0); K.toka.position.set(...tk); K.toka.scale.set(0.012, 0.05, 0.06); K.toka.rotation.set(0, 0, -t); }
    if (numara) { const rr = R.govde[0] * INCE_UST * gF(L.govde * 0.6) + 0.003; numara.position.set(...govdeNok(L.govde * 0.6)); numara.scale.set(rr, 0.15, R.govde[1] * INCE_UST * gF(L.govde * 0.6) + 0.003); numara.rotation.set(0, 0, -t); }
    if (logo) { const lu = L.govde * (numara ? 0.86 : 0.66); logo.position.set(...govdeNok(lu)); logo.scale.set(R.govde[0] * INCE_UST * gF(lu) + 0.003, numara ? 0.04 : 0.056, R.govde[1] * INCE_UST * gF(lu) + 0.003); logo.rotation.set(0, 0, -t); }
    eldeCiz(h, k, p);
    const elO = ara(k.kollar[1].el, k.kollar[-1].el, 0.5), yk = k.kollar[1];
    const onkolYon = () => { const fx = yk.el[0] - yk.dirsek[0], fy = yk.el[1] - yk.dirsek[1], n = Math.hypot(fx, fy) || 1; return [fx / n, fy / n]; };
    const halter = eq.includes('halter'); E.bar.gor(halter); for (const m of [...E.plaka, ...E.kovan, ...E.bilezik, ...E.barYazi]) m.visible = halter;
    if (halter) { const disk = (m, z, rr, kl) => { m.position.set(elO[0], elO[1], z); m.rotation.set(Math.PI / 2, 0, 0); m.scale.set(rr, kl, rr); };
      E.bar.kur([elO[0], elO[1], -0.72], [elO[0], elO[1], 0.72], 0.015);
      [1, -1].forEach((y, i) => { disk(E.kovan[i], y * 0.87, 0.024, 0.3); disk(E.bilezik[i * 2], y * 0.715, 0.036, 0.022); const np = YUK.plaka[ykd - 1], pr = ykd === 1 ? 0.125 : 0.17; for (let j = 0; j < 4; j++) { const pm_ = E.plaka[i * 4 + j]; pm_.visible = j < np; if (j < np) disk(pm_, y * (0.755 + j * 0.051), pr, 0.042); } disk(E.bilezik[i * 2 + 1], y * (0.755 + (np - 1) * 0.051 + 0.036), 0.05, 0.012);
        E.barYazi[i].position.set(elO[0], elO[1] + 0.105 * pr / 0.17, y * (0.755 + (np - 1) * 0.051 + 0.0225)); E.barYazi[i].rotation.set(0, y === 1 ? 0 : Math.PI, 0); }); }
    // landmine: bir ucu yerde sabit çubuk, öbür ucu ellerde; plaka ellerden 'plaka' kadar ötede (eksi: sabit uca doğru)
    const lm = eq.includes('landmine'); E.lmBar.gor(lm); E.lmPlaka.visible = lm;
    if (lm) { const P0 = new THREE.Vector3(h.landmine.x, 0.03, 0), P1 = new THREE.Vector3(elO[0], elO[1], 0), d = P1.clone().sub(P0).normalize(); E.lmBar.kur(P0.toArray(), P1.clone().addScaledVector(d, (h.landmine.uc == null ? 0.1 : h.landmine.uc) + Math.max(0, 0.05 * (h.landmine.kalin || 1) * (YUK.landmine[ykd - 1] - 1))).toArray(), 0.02); E.lmPlaka.position.copy(P1).addScaledVector(d, h.landmine.plaka + 0.025 * (h.landmine.kalin || 1) * (YUK.landmine[ykd - 1] - 1)); E.lmPlaka.quaternion.setFromUnitVectors(Y, d); const pr = (h.landmine.r || 0.15) / 0.15 * (ykd === 1 ? 0.85 : 1); E.lmPlaka.scale.set(pr, (h.landmine.kalin || 1) * YUK.landmine[ykd - 1], pr); } // landmine.r: plaka yarıçapı (varsayılan 0,15)
    // dambıl: iki elde birer tane (ekseni yana; dambilYon 'on' ise ön kola dik, öne doğru) ya da iki elle tutulan tek dambıl (dik; tekYon 'kol' ise ön kol yönünde, 'z' ise yana yatık)
    const cift = eq.includes('dambil'), tek = eq.includes('dambilTek');
    E.dambil.forEach((d, i) => {
      const gor = (cift && (!h.dambilEl || (h.dambilEl === 1) === (i === 0))) || (tek && i === 0); /* dambilEl: 1 yalnız yakın elde, -1 yalnız uzak elde */ d.sap.gor(gor); d.u.forEach((u) => { u.visible = gor; }); if (!gor) return;
      let C, yon;
      if (tek) { C = new THREE.Vector3(elO[0], elO[1], elO[2]); if (h.tekYon === 'z') yon = new THREE.Vector3(0, 0, 1); else if (h.tekYon === 'asili') { yon = new THREE.Vector3(0, 1, 0); C.y -= 0.13; } else if (h.tekYon === 'kol') { const f = onkolYon(); yon = new THREE.Vector3(f[0], f[1], 0); C.addScaledVector(yon, 0.09); } else yon = new THREE.Vector3(0, 1, 0); }
      else { const a = k.kollar[i ? -1 : 1]; C = new THREE.Vector3(...a.el); if (h.dambilYon === 'on') { const fx = a.el[0] - a.dirsek[0], fy = a.el[1] - a.dirsek[1], n = Math.hypot(fx, fy) || 1; yon = new THREE.Vector3(-fy / n, fx / n, 0); } else if (h.dambilYon === 'x') yon = new THREE.Vector3(1, 0, 0); else yon = new THREE.Vector3(0, 0, 1); if (p.dambilAci != null) yon = new THREE.Vector3(Math.sin(rad(p.dambilAci)), 0, Math.cos(rad(p.dambilAci))); }
      const A = C.clone().addScaledVector(yon, -0.11), B = C.clone().addScaledVector(yon, 0.11); d.sap.kur(A.toArray(), B.toArray(), 0.017); const ds = YUK.dambil[ykd - 1], uc = 0.078 + 0.032 * ds[1]; d.u.forEach((u, j) => { u.position.copy(C).addScaledVector(yon, j ? uc : -uc); u.scale.set(ds[0], ds[1], ds[0]); u.quaternion.setFromUnitVectors(Y, yon); });
    });
    // kettlebell: iki elde (ya da kb.tek ise yakın elde); gövdesi aşağı sarkar, kb.yon 'kol' ise ön kol yönünde uzar (savurma)
    const kb = eq.includes('kettlebell'); E.kb.govde.visible = E.kb.sap.visible = kb;
    // kb.yon3 [x, y, z]: sap avuçta kalır, gövde bu yöne yaslanır (omuz press: gövde bileğin dışında)
    if (kb) { const o = h.kb || {}; const e0 = o.tek ? yk.el : elO, e = [e0[0], e0[1], e0[2] + (o.dis || 0)]; const y2 = o.yon === 'kol' ? onkolYon() : [0, -1];
      const d = new THREE.Vector3(...(o.yon3 || [y2[0], y2[1], 0])).normalize(), yan3 = Math.abs(d.z) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1), n = new THREE.Vector3().crossVectors(d, yan3).normalize(), b = new THREE.Vector3().crossVectors(n, d);
      E.kb.sap.position.set(e[0], e[1], e[2]).addScaledVector(d, 0.035); E.kb.sap.setRotationFromMatrix(new THREE.Matrix4().makeBasis(d, b, n)); const ks = YUK.kb[ykd - 1]; E.kb.govde.position.set(e[0], e[1], e[2]).addScaledVector(d, (o.uzak || 0.135) + 0.085 * (ks - 1)); E.kb.govde.scale.setScalar(ks); E.kb.govde.quaternion.copy(E.kb.sap.quaternion); }
    // top: ellerde; poz 'top' verirse (nokta ya da işlev) orada (atış, yere vurma)
    const top = eq.includes('top'); E.top.visible = top;
    if (top) { const tp = p.top ? (typeof p.top === 'function' ? p.top(k.c) : p.top) : elO; E.top.position.set(tp[0], tp[1], tp[2] == null ? (p.top ? 0 : elO[2]) : tp[2]); }
    // hped: iskeletle birlikte hareket eden levhalar (makine pedi, platform, basamak)
    // ağırlık yığını (Batu, 6 Aralık): kablo çekildikçe seçili plakalar kalkar. Ölçü: ilk ip parçasının (makara → tutamak) boyundaki artış.
    const ipL = ipAc(h.ip ? h.ip(kw, p) : []);
    const pedL = (h.ped || []).concat(h.hped ? h.hped(kw, p) : []); pedL.forEach((q, i) => E.ped.al(i).kur(q)); E.ped.gizle(pedL.length);
    const drkL = h.direk || []; drkL.forEach((q, i) => E.direk.al(i).kur(q.a, q.b, q.r || 0.018)); E.direk.gizle(drkL.length);
    // ip parçası [A, B, r, stil]: ince olan (r ≤ 0,012) halat ya da bant, kalın olan makine kolu; stil 'tut' lastik tutamak, 'krom' parlak mil
    ipL.forEach((q, i) => { const o = E.ip.al(i), rr = q[2] || 0.008; o.malz(q[3] === 'tut' ? M.lastik : q[3] === 'krom' ? M.krom : rr <= 0.012 ? M.kablo : M.ekipman); o.kur(q[0], q[1], rr); }); E.ip.gizle(ipL.length);
    const tkL = (h.teker || []).concat(h.hteker ? h.hteker(kw, p) : []).filter((q) => !q.yuk || q.yuk <= ykd).map((q) => (q.kucuk && ykd === 1 ? Object.assign({}, q, { r: q.r * 0.76 }) : q)); /* yuk: plaka en az bu kademede görünür */ tkL.forEach((q, i) => E.teker.al(i).kur(q)); E.teker.gizle(tkL.length);
    // ağırlık kulesi (Batu, 6 Aralık): kablo çekildikçe ya da makine kolu itildikçe seçili plakalar kalkar
    const yzL = h.yazi || []; yzL.forEach((q, i) => E.yazi.al(i).kur(q)); E.yazi.gizle(yzL.length);
    const kuleL = h.kule || []; if (kuleL.length && !h._yuk) yukHazirla(h);
    kuleL.forEach((q, i) => { const y = yukBul(h, i, kw, p, ipL); E.kule.al(i).kur(q, y.kalk, y.Mw, YUK.kule[ykd - 1]); }); E.kule.gizle(kuleL.length);
    // yol: figür yerinde durur, zemin ızgarası geriye kayar (ileri sıçrama; döngü kesintisiz olsun diye)
    iz.position.x = p.yol ? -(p.yol % 0.2) : 0; temas.position.set(kw.kalca[0], 0.0016, kw.kalca[2] || 0);
    temas.scale.setScalar(Math.max(0.55, 1 - (kk.yer ? kk.yer[1] : 0) * 3)); // zıplarken gölge küçülür
    // canlı katman (Batu, 7 Aralık: "robot gibi"): ifade adıma göre değişir, normal gözler kırpılır, yoldaş anlarında nefes
    if (sec.canli) { const yz = YUZ[p.surat] ? p.surat : anaIfade; for (const ad in YUZ) YUZ[ad].visible = ad === yz;
      const kr = kirp(zaman); for (const g of GOZ) { g.m.scale.y = g.sy * kr; g.p1.visible = g.p2.visible = kr > 0.5; } }
    if (sec.canli && h.nefes) { const n = Math.sin(2 * Math.PI * zaman / 3.4); FG.scale.set(1 - 0.003 * n, 1 + 0.008 * n, 1 - 0.003 * n); } else FG.scale.set(1, 1, 1);
    return k;
  }
  let fotoDoku = null;
  if (fotoAyar) { iz.visible = false; zemin.material.opacity = fotoAyar.golge; if (fotoAyar.pan) { c.left = -4.5; c.right = 4.5; c.top = 4.5; c.bottom = -4.5; c.far = 14; c.updateProjectionMatrix(); } s.background = new THREE.Color(temaAd === 'gece' ? 0x16161A : 0xD9D6CF);
    isik.position.set(...fotoAyar.isik); if (temaAd !== 'gece') isik.color.set(fotoAyar.renk);
    s.traverse((o) => { if (o.isHemisphereLight && temaAd !== 'gece') o.color.set(fotoAyar.gok); });
    new THREE.TextureLoader().load(fotoAyar.url, (t) => { t.colorSpace = THREE.SRGBColorSpace; fotoDoku = t; kapla(); s.background = t; if (typeof sec.yenile === 'function') sec.yenile(); }); }
  // fotoğraf tuvali tam kaplar (kare değilse kenarlardan kırpılır)
  // panorama (8 Aralık, Batu: "kamera da Nokta'yı izlesin", "parmağınla kaydırıp bakabilsin"): fotoğraf tuvalden geniş; kamera tam kareyi (fotoğraf oranında) görür,
  // tuval bu karenin bir penceresini gösterir. Pencere kaydıkça fotoğraf ve 3B aynı kesitten çizilir (setViewOffset), Nokta fotoğrafla birlikte kayar.
  const PAN = fotoAyar && fotoAyar.pan ? { cx: (fotoAyar.kirp || [0.5])[0], cy: fotoAyar.kirp ? fotoAyar.kirp[1] : (fotoAyar.cy || 0.5), z: fotoAyar.kirp ? fotoAyar.kirp[2] : (fotoAyar.z || 1), a: 1, ww: 1, wh: 1 } : null;
  const panOran = () => (fotoDoku && fotoDoku.image ? fotoDoku.image.width / fotoDoku.image.height : fotoAyar.oran || 1.78);
  function panUygula() {
    const ia = panOran(), FW = 1000 * ia, FH = 1000; let z = Math.max(PAN.z, PAN.a / ia);
    PAN.ww = PAN.a / ia / z; PAN.wh = 1 / z;
    PAN.cx = Math.min(1 - PAN.ww / 2, Math.max(PAN.ww / 2, PAN.cx)); PAN.cy = Math.min(1 - PAN.wh / 2, Math.max(PAN.wh / 2, PAN.cy));
    kam.aspect = ia; kam.setViewOffset(FW, FH, (PAN.cx - PAN.ww / 2) * FW, (PAN.cy - PAN.wh / 2) * FH, PAN.ww * FW, PAN.wh * FH); kam.updateProjectionMatrix();
    if (fotoDoku) { fotoDoku.matrixAutoUpdate = true; fotoDoku.repeat.set(PAN.ww, PAN.wh); fotoDoku.offset.set(PAN.cx - PAN.ww / 2, 1 - PAN.cy - PAN.wh / 2); }
  }
  const kapla = () => { if (PAN) { panUygula(); return; } if (!fotoDoku || !fotoDoku.image) return; const a = kam.aspect, ia = fotoDoku.image.width / fotoDoku.image.height; fotoDoku.matrixAutoUpdate = true; let rx = 1, ry = 1, ox = 0, oy = 0; if (a > ia) { ry = ia / a; oy = (1 - ry) / 2; } else { rx = a / ia; ox = (1 - rx) / 2; }
    // kırpma (ana sayfadaki kare kart): fotoğraf da kamera da aynı dikdörtgene yakınlaşır, ölçek bozulmaz
    const kp = fotoAyar && fotoAyar.kirp; if (kp) { const [cx, cy, z] = kp; ox += rx * (cx - 0.5 / z); oy += ry * ((1 - cy) - 0.5 / z); rx /= z; ry /= z; }
    fotoDoku.repeat.set(rx, ry); fotoDoku.offset.set(ox, oy); };
  const kirpKamera = () => { if (PAN) { panUygula(); return; } const kp = fotoAyar && fotoAyar.kirp; if (!kp) { kam.clearViewOffset(); return; } const [cx, cy, z] = kp, W = kam.aspect, H = 1; kam.setViewOffset(W * z, H * z, cx * W * z - W / 2, cy * H * z - H / 2, W, H); };
  const sabit = new Set([zemin, iz, temas, ...MEKAN]);
  function cercevele(h) {
    if (fotoAyar) { const f = fotoAyar, yn = new THREE.Vector3(...(f.yon || sec.kamera || [1, 0.3, 0.6])).normalize(), hd = new THREE.Vector3(f.x || 0, f.h, 0); kam.position.copy(hd).addScaledVector(yn, f.d); kam.lookAt(hd); kirpKamera(); kam.updateProjectionMatrix(); return; }
    const nok = []; const top = toplamSure(h); const kutu = new THREE.Box3(); const b = new THREE.Box3();
    for (let i = 0; i < 16; i++) { ciz(h, top * i / 16); s.updateMatrixWorld(true); s.traverse((o) => { if (!o.isMesh || !o.visible || sabit.has(o) || o === logo) return; b.setFromObject(o); kutu.union(b); for (let q = 0; q < 8; q++) nok.push(new THREE.Vector3(q & 1 ? b.max.x : b.min.x, q & 2 ? b.max.y : b.min.y, q & 4 ? b.max.z : b.min.z)); }); }
    const hedef = kutu.getCenter(new THREE.Vector3()); const yn = new THREE.Vector3(...(sec.kamera || h.kamera || [0.32, 0.36, 1])).normalize();
    let D = kutu.getSize(new THREE.Vector3()).length() * 1.6; const v = new THREE.Vector3(); const sag = new THREE.Vector3(), ust = new THREE.Vector3();
    for (let it = 0; it < 5; it++) {
      kam.position.copy(hedef).addScaledVector(yn, D); kam.lookAt(hedef); kam.updateMatrixWorld(); kam.updateProjectionMatrix();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const q of nok) { v.copy(q).project(kam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
      const yy = D * Math.tan(rad(kam.fov / 2)); sag.setFromMatrixColumn(kam.matrixWorld, 0); ust.setFromMatrixColumn(kam.matrixWorld, 1);
      hedef.addScaledVector(sag, (x0 + x1) / 2 * yy * kam.aspect).addScaledVector(ust, (y0 + y1) / 2 * yy);
      D *= Math.max((x1 - x0) / 2, (y1 - y0) / 2) / (sec.doluluk || h.doluluk || 0.8);
    }
    kam.position.copy(hedef).addScaledVector(yn, D); kam.lookAt(hedef); kam.updateProjectionMatrix();
  }
  return { foto: !!fotoAyar, ciz(h, t) { ciz(h, t); r.render(s, kam); }, yuk(k) { sec.yuk = yukNo(k); }, cercevele, yer(x, z, don) { KG.position.set(x, 0, z); KG.rotation.set(0, don || 0, 0); }, boyut(w, hh) { r.setSize(w, hh, false); kam.aspect = w / hh; if (PAN) PAN.a = w / hh; if (fotoAyar) kirpKamera(); kam.updateProjectionMatrix(); kapla(); },
    // panorama: pencereyi kaydır (tam karede 0..1), Nokta'nın tam karedeki yeri, pencere bilgisi
    pan: PAN ? (cx, cy) => { if (cx != null) PAN.cx = cx; if (cy != null) PAN.cy = cy; panUygula(); return PAN; } : null,
    noktaKare() { if (!PAN) return null; const v = new THREE.Vector3(); temas.getWorldPosition(v); v.y = 0.55; v.project(kam); return [(PAN.cx - PAN.ww / 2) + (v.x + 1) / 2 * PAN.ww, (PAN.cy - PAN.wh / 2) + (1 - v.y) / 2 * PAN.wh]; }, kapat() { pm.dispose(); r.dispose(); r.forceContextLoss(); } };
}
