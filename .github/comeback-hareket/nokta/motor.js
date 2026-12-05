// COMEBACK. hareket motoru + Nokta (deneme): aynı iskelet ve aynı hareket tarifleri, üstüne maskot gövdesi.
// İskelet uzunlukları (L) değişmez; yalnız kalınlık, kafa, el, ayak, yüz ve kıyafet değişir. Bu yüzden hareket tarifleri olduğu gibi çalışır.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const L0 = { uyluk: 0.43, baldir: 0.42, ayak: 0.17, govde: 0.5, pazu: 0.29, onkol: 0.27, kalcaZ: 0.1, omuzZ: 0.18 };
const L = Object.assign({}, L0);
// R: her parça [başta, sonda] yarıçap; gövde [ön-arka, yan, uç yuvarlaklığı]. omuz: kolun gövde tepesinden ne kadar aşağıda başladığı.
const BEDEN = {
  // eski yüzsüz figür
  ince: { L: {}, R: { govde: [0.12, 0.12, 0.12], uyluk: [0.07, 0.07], baldir: [0.056, 0.056], ayak: [0.045, 0.045], pazu: [0.053, 0.053], onkol: [0.045, 0.045], el: 0.05 }, kafa: 0.105, boyun: 0.07, elAcik: 0, omuz: 0.035 },
  // Nokta: boğum yok (Batu, 5 Aralık). Kol omuzdan ele, bacak kalçadan ayağa tek parça gibi iner ve hafifçe incelir;
  // eklemde iki parça aynı yarıçapta buluşur. Gövde yuvarlak köşeli tek blok; omuz ve kalça topu yok. El kolun ucudur.
  nokta: { L: { uyluk: 0.30, baldir: 0.29, ayak: 0.14, govde: 0.40, pazu: 0.23, onkol: 0.22, kalcaZ: 0.1, omuzZ: 0.248 }, R: { govde: [0.122, 0.196, 0.07], uyluk: [0.092, 0.085], baldir: [0.085, 0.078], ayak: [0.078, 0.07], pazu: [0.069, 0.065], onkol: [0.065, 0.061], el: 0.063 }, kafa: 0.235, boyun: 0.012, elAcik: 0.03, omuz: 0.069 },
  // aynı yüz, gerçek insan oranlı iskelet (kıyas için)
  uzun: { L: { omuzZ: 0.24 }, R: { govde: [0.118, 0.19, 0.07], uyluk: [0.09, 0.083], baldir: [0.083, 0.074], ayak: [0.074, 0.066], pazu: [0.067, 0.063], onkol: [0.063, 0.059], el: 0.061 }, kafa: 0.232, boyun: 0.012, elAcik: 0.03, omuz: 0.067 }
};
let R = BEDEN.ince.R, KAFA = 0.105, BOYUN = 0.07, EL_ACIK = 0, OMUZ = 0.035;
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
  return [J, uc];
}

export function iskelet(p) {
  const t = p.govde || 0, ayakA = p.ayakAci == null ? 90 : p.ayakAci;
  let kalca, diz, bilek;
  if (p.bacakIk) { kalca = p.kalca; [diz, bilek] = ik(kalca, p.bacakIk, L.uyluk, L.baldir, p.dizYon || [1, 0]); }
  else {
    const u = asagi(p.uyluk || 0, L.uyluk), b = asagi(p.baldir || 0, L.baldir);
    if (p.ayakSabit) { bilek = p.ayakSabit; diz = [bilek[0] - b[0], bilek[1] - b[1]]; kalca = [diz[0] - u[0], diz[1] - u[1]]; }
    else { kalca = p.kalca; diz = ekle(kalca, u); bilek = ekle(diz, b); }
  }
  const parmak = ekle(bilek, asagi(ayakA, L.ayak));
  const boyunAlt = ekle(kalca, yukari(t, L.govde)); const omuz = ekle(kalca, yukari(t, L.govde - OMUZ));
  const kafa = ekle(boyunAlt, yukari(t + (p.kafa || 0), BOYUN + KAFA));
  const kollar = {};
  for (const yan of [1, -1]) {
    const oz = L.omuzZ * yan; let dirsek, el, ez;
    const kik = yan === -1 && p.kolIkUzak ? p.kolIkUzak : p.kolIk;
    if (kik) {
      const hd = typeof kik === 'function' ? kik({ kalca, omuz, boyunAlt, t }) : kik;
      ez = (hd[2] == null ? L.omuzZ : hd[2]) * yan; const dz = (ez - oz) / 2;
      const l1 = Math.sqrt(Math.max(0.01, L.pazu * L.pazu - dz * dz)), l2 = Math.sqrt(Math.max(0.01, L.onkol * L.onkol - dz * dz));
      [dirsek, el] = ik(omuz, hd, l1, l2, (yan === -1 && p.dirsekYonUzak) || p.dirsekYon || [-1, 0]);
    } else { ez = oz + (p.elAcik == null ? EL_ACIK : p.elAcik) * yan; dirsek = ekle(omuz, asagi(p.pazu || 0, L.pazu)); el = ekle(dirsek, asagi(p.onkol || 0, L.onkol)); }
    const dzOut = (p.dirsekAcik || 0.03) * yan;
    kollar[yan] = { omuz: [omuz[0], omuz[1], oz], dirsek: [dirsek[0], dirsek[1], (oz + ez) / 2 + dzOut], el: [el[0], el[1], ez] };
  }
  const bacaklar = {};
  for (const yan of [1, -1]) { const z = L.kalcaZ * yan, w = (p.ayakAcik || 0.12) * yan; bacaklar[yan] = { kalca: [kalca[0], kalca[1], z], diz: [diz[0], diz[1], (z + w) / 2 + 0.01 * yan], bilek: [bilek[0], bilek[1], w], parmak: [parmak[0], parmak[1], w + 0.02 * yan] }; }
  return { kalca: [kalca[0], kalca[1], 0], boyunAlt: [boyunAlt[0], boyunAlt[1], 0], omuz: [omuz[0], omuz[1], 0], kafa: [kafa[0], kafa[1], 0], kollar, bacaklar, t, kafaAci: t + (p.kafa || 0), bakis: p.bakis };
}

function karistir(a, b, s) {
  const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[k], y = b[k] === undefined ? x : b[k];
    if (typeof x === 'number') o[k] = x + (y - x) * s; else if (Array.isArray(x) && typeof x[0] === 'number') o[k] = x.map((v, i) => v + ((y[i] == null ? v : y[i]) - v) * s); else o[k] = s < 0.5 ? x : (y === undefined ? x : y);
  }
  return o;
}
const yumusak = (s) => 0.5 - 0.5 * Math.cos(Math.PI * s);
export function pozAl(h, zaman) {
  const top = h.adim.reduce((a, x) => a + x.sure, 0); let t = ((zaman % top) + top) % top;
  for (let i = 0; i < h.adim.length; i++) { const a = h.adim[i]; if (t <= a.sure) { const b = h.adim[(i + 1) % h.adim.length]; return karistir(Object.assign({}, h.ortak, a.poz), Object.assign({}, h.ortak, b.poz), a.bekle ? 0 : yumusak(t / a.sure)); } t -= a.sure; }
  return Object.assign({}, h.ortak, h.adim[0].poz);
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
  grafit: { gunduz: [0x34343A, 0x1C1C20], gece: [0x6C6C76, 0x45454C] }
};
// kıyafet: ust (atlet | tisort | kapuson), alt (sort | uzun), bant, bileklik, logo
export const KIYAFET = {
  sade: {},
  sort: { alt: 'sort' },
  spor: { ust: 'atlet', alt: 'sort' },
  tisort: { ust: 'tisort', ustRenk: BEYAZ, alt: 'sort', logo: 'koyu' },
  kapuson: { ust: 'kapuson', alt: 'sort', logo: 'acik' },
  bant: { ust: 'atlet', alt: 'sort', bant: GRAFIT, bileklik: BEYAZ },
  esofman: { ust: 'kapuson', alt: 'uzun', logo: 'acik' },
  rekor: { ust: 'atlet', alt: 'sort', bant: LIMON, bileklik: LIMON }
};
export const MASKOT = {
  bugun: { beden: 'ince' },
  // ayakkabı yok (Batu, 5 Aralık): ayak da gövdeyle aynı kobalt
  nokta: { beden: 'nokta', ten: 'kobalt', yuz: true },
  uzun: { beden: 'uzun', ten: 'kobalt', yuz: true }
};

function logoDoku(acik) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
  x.font = "900 84px 'Schibsted Grotesk', system-ui, sans-serif"; x.textBaseline = 'middle'; try { x.letterSpacing = '-3px'; } catch (e) { /* eski tarayıcı */ }
  const w = x.measureText('COMEBACK').width, n = x.measureText('.').width, x0 = (512 - w - n) / 2;
  x.fillStyle = acik ? '#FFFFFF' : '#16161A'; x.fillText('COMEBACK', x0, 66); x.fillStyle = acik ? '#8FA0FF' : '#2E4BFF'; x.fillText('.', x0 + w, 66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function sahneKur(tuval, temaAd, olcek, sec = {}) {
  const T = TEMA[temaAd]; const sk = Object.assign({}, MASKOT[sec.maskot || 'bugun'], sec.ten ? { ten: sec.ten } : {}); const bd = BEDEN[sk.beden]; const ky = sk.beden === 'ince' ? {} : (KIYAFET[sec.kiyafet || 'spor'] || {});
  Object.assign(L, L0, bd.L); R = bd.R; KAFA = bd.kafa; BOYUN = bd.boyun; EL_ACIK = bd.elAcik; OMUZ = bd.omuz;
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
  const mat = (renk, puruz = 0.62, metal = 0.02) => new THREE.MeshStandardMaterial({ color: renk, roughness: puruz, metalness: metal });
  const koyu = (renk, k = 0.68) => new THREE.Color(renk).multiplyScalar(k);
  const ten = sk.ten ? TEN[sk.ten][temaAd] : [T.yakin, T.uzak];
  const kumasRenk = temaAd === 'gece' ? 0x3A3A42 : GRAFIT;
  const ustRenk = ky.ustRenk || kumasRenk, altRenk = ky.altRenk || kumasRenk;
  const M = {
    govde: mat(sk.ten ? ten[0] : T.govde, sk.ten ? 0.42 : 0.62), ten: { 1: mat(ten[0], sk.ten ? 0.42 : 0.62), [-1]: mat(ten[1], sk.ten ? 0.42 : 0.62) }, kafa: mat(temaAd === 'gece' ? 0x4A63FF : KOBALT, 0.3),
    ust: { 0: mat(ustRenk, 0.78), 1: mat(ustRenk, 0.78), [-1]: mat(koyu(ustRenk), 0.78) }, alt: { 0: mat(altRenk, 0.78), 1: mat(altRenk, 0.78), [-1]: mat(koyu(altRenk), 0.78) },
    ayk: { 1: mat(temaAd === 'gece' ? 0x4A4A53 : 0x2C2C32, 0.6), [-1]: mat(temaAd === 'gece' ? 0x33333A : 0x1B1B1F, 0.6) }, taban: { 1: mat(BEYAZ, 0.6), [-1]: mat(koyu(BEYAZ, 0.72), 0.6) },
    goz: mat(0x0B0F33, 0.12), ak: new THREE.MeshBasicMaterial({ color: 0xffffff }), yanak: mat(temaAd === 'gece' ? 0x8FA0FF : 0x7D92FF, 0.9),
    ekipman: mat(T.ekipman, 0.35, 0.35), plaka: mat(T.plaka), bank: mat(T.bank), minder: mat(T.minder)
  };
  const sil = new THREE.CylinderGeometry(1, 1, 1, 28), kure = new THREE.SphereGeometry(1, 48, 32);
  const golgeli = (m, ust = s) => { m.castShadow = true; m.receiveShadow = true; ust.add(m); return m; };
  function kapsul(malz) { const g = golgeli(new THREE.Mesh(sil, malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, rr) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.scale.set(rr, l, rr); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); a.position.copy(P); b.position.copy(Q); a.scale.setScalar(rr); b.scale.setScalar(rr); g.visible = a.visible = b.visible = true; }, gor(v) { g.visible = a.visible = b.visible = v; } }; }

  const Y = new THREE.Vector3(0, 1, 0);
  // incelen parça: P'de r1, Q'da r1 * oran
  function koni(malz, oran) { const g = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(oran, 1, 1, 32), malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, r1) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.scale.set(r1, l, r1); g.quaternion.setFromUnitVectors(Y, d.normalize()); a.position.copy(P); b.position.copy(Q); a.scale.setScalar(r1); b.scale.setScalar(r1 * oran); } }; }
  // yassı gövde: ön-arka rx, yan rz, uçlar rc kadar yuvarlak
  function kapsulE(malz) { const g = golgeli(new THREE.Mesh(sil, malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, rx, rz, rc) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.quaternion.setFromUnitVectors(Y, d.normalize()); g.scale.set(rx, l, rz); for (const [m, c] of [[a, P], [b, Q]]) { m.position.copy(c); m.quaternion.copy(g.quaternion); m.scale.set(rx, rc, rz); } } }; }

  // ---- kafa: Nokta'nın kendisi ----
  const kafaG = new THREE.Group(); s.add(kafaG);
  const top = golgeli(new THREE.Mesh(kure, M.kafa), kafaG); top.scale.setScalar(KAFA);
  const yon = (yaw, pitch) => new THREE.Vector3(Math.cos(rad(pitch)) * Math.cos(rad(yaw)), Math.sin(rad(pitch)), Math.cos(rad(pitch)) * Math.sin(rad(yaw)));
  const yuzey = (geo, malz, yaw, pitch, sx, sy, sz, cik = 0.99, don = 0) => { const m = new THREE.Mesh(geo, malz); const d = yon(yaw, pitch); m.position.copy(d).multiplyScalar(KAFA * cik); m.lookAt(d.clone().multiplyScalar(4)); if (don) m.rotateZ(don); m.scale.set(sx, sy, sz); kafaG.add(m); return m; };
  if (sk.yuz) {
    for (const y of [1, -1]) {
      yuzey(kure, M.goz, 20 * y, 4, KAFA * 0.135, KAFA * 0.19, KAFA * 0.05);
      const p1 = new THREE.Mesh(kure, M.ak); p1.position.copy(yon(20 * y + 4.5, 11)).multiplyScalar(KAFA * 1.034); p1.scale.setScalar(KAFA * 0.05); kafaG.add(p1);
      const p2 = new THREE.Mesh(kure, M.ak); p2.position.copy(yon(20 * y - 4, -2)).multiplyScalar(KAFA * 1.03); p2.scale.setScalar(KAFA * 0.022); kafaG.add(p2);
      yuzey(kure, M.yanak, 42 * y, -13, KAFA * 0.13, KAFA * 0.075, KAFA * 0.02, 0.992);
    }
    const agiz = new THREE.Mesh(new THREE.TorusGeometry(KAFA * 0.085, KAFA * 0.017, 10, 24, Math.PI * 0.8), M.goz); const d = yon(0, -15); agiz.position.copy(d).multiplyScalar(KAFA * 0.995); agiz.lookAt(d.clone().multiplyScalar(4)); agiz.rotateZ(-0.9 * Math.PI); kafaG.add(agiz);
  }
  // alın bandı: kafanın üstünde ince bir kuşak (düğüm ve kabarıklık yok)
  if (ky.bant) { const kusak = golgeli(new THREE.Mesh(new THREE.SphereGeometry(1, 72, 6, 0, Math.PI * 2, rad(61), rad(13)), mat(ky.bant, 0.8)), kafaG); kusak.scale.setScalar(KAFA * 1.022); }

  // ---- gövde: boğumsuz ----
  const F = { govde: kapsulE(M.govde) };
  for (const yan of [1, -1]) { const m = M.ten[yan]; for (const ad of ['pazu', 'onkol', 'uyluk', 'baldir', 'ayak']) F[ad + yan] = koni(m, R[ad][1] / R[ad][0]); F['el' + yan] = golgeli(new THREE.Mesh(kure, m)); }
  // kıyafet: gövdeyle aynı biçimde, üstünde çok ince bir kat; kabarıklık yok
  const INCE = 1.035, INCE_UST = 1.046; const K = {};
  const ortu = (malz, ad, s0, s1, kat = INCE) => { const r0 = R[ad][0] + (R[ad][1] - R[ad][0]) * s0, r1 = R[ad][0] + (R[ad][1] - R[ad][0]) * s1; const kn = koni(malz, r1 / r0); return { kur(p, q) { kn.kur(ara(p, q, s0), ara(p, q, s1), r0 * kat); } }; };
  if (ky.ust) { K.ust = kapsulE(M.ust[0]); for (const yan of [1, -1]) { if (ky.ust !== 'atlet') K['kol' + yan] = ortu(M.ust[yan], 'pazu', 0, ky.ust === 'kapuson' ? 1 : 0.5, INCE_UST); if (ky.ust === 'kapuson') K['onk' + yan] = ortu(M.ust[yan], 'onkol', 0, 0.86, INCE_UST); } }
  if (ky.alt) { K.bel = kapsulE(M.alt[0]); for (const yan of [1, -1]) { K['pac' + yan] = ortu(M.alt[yan], 'uyluk', 0, ky.alt === 'uzun' ? 1 : 0.5); if (ky.alt === 'uzun') K['bal' + yan] = ortu(M.alt[yan], 'baldir', 0, 0.9); } }
  if (ky.bileklik) for (const yan of [1, -1]) K['bilek' + yan] = ortu(mat(yan === 1 ? ky.bileklik : koyu(ky.bileklik, 0.72), 0.8), 'onkol', 0.66, 0.88, 1.05);
  let logo = null;
  if (ky.logo) { const ac = 1.05; const g = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true, Math.PI / 2 - ac / 2, ac); logo = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: logoDoku(ky.logo === 'acik'), transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 })); s.add(logo); }

  const E = { bar: kapsul(M.ekipman), plaka: [1, -1].map(() => golgeli(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.045, 48), M.plaka))), dambil: [1, -1].map(() => ({ sap: kapsul(M.ekipman), u: [0, 1].map(() => golgeli(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 24), M.plaka))) })), bank: golgeli(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), M.bank)), minder: golgeli(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), M.minder)) };

  function ciz(h, zaman) {
    const p = pozAl(h, zaman), k = iskelet(p); const eq = h.ekipman || []; const t = rad(k.t);
    const ust2 = [Math.sin(t), Math.cos(t), 0], on2 = [Math.cos(t), -Math.sin(t), 0];
    const govdeNok = (u, o = 0, z = 0) => [k.kalca[0] + ust2[0] * u + on2[0] * o, k.kalca[1] + ust2[1] * u + on2[1] * o, z];
    // kafa: bankta mindere gömülmesin; öne eğilince yüz biraz kalkar
    const kf = k.kafa.slice(); if (eq.includes('bank') && kf[0] > h.bank.x0 && kf[0] < h.bank.x1 && kf[1] - KAFA < h.bank.y) kf[1] = h.bank.y + KAFA * 0.97;
    kafaG.position.set(...kf); const fa = k.kafaAci >= 0 ? k.kafaAci * 0.55 : k.kafaAci; kafaG.rotation.set(0, -rad(k.bakis == null ? (sec.bakis == null ? 50 : sec.bakis) : k.bakis), -rad(fa), 'ZYX');
    F.govde.kur(k.kalca, k.boyunAlt, R.govde[0], R.govde[1], R.govde[2]);
    for (const yan of [1, -1]) {
      const a = k.kollar[yan], b = k.bacaklar[yan];
      F['pazu' + yan].kur(a.omuz, a.dirsek, R.pazu[0]); F['onkol' + yan].kur(a.dirsek, a.el, R.onkol[0]); F['el' + yan].position.set(...a.el); F['el' + yan].scale.setScalar(R.el);
      F['uyluk' + yan].kur(b.kalca, b.diz, R.uyluk[0]); F['baldir' + yan].kur(b.diz, b.bilek, R.baldir[0]); F['ayak' + yan].kur(b.bilek, b.parmak, R.ayak[0]);
      if (K['kol' + yan]) K['kol' + yan].kur(a.omuz, a.dirsek); if (K['onk' + yan]) K['onk' + yan].kur(a.dirsek, a.el); if (K['bilek' + yan]) K['bilek' + yan].kur(a.dirsek, a.el);
      if (K['pac' + yan]) K['pac' + yan].kur(b.kalca, b.diz); if (K['bal' + yan]) K['bal' + yan].kur(b.diz, b.bilek);
    }
    const gk = (o, u0, u1, kat) => o.kur(govdeNok(u0), govdeNok(u1), R.govde[0] * kat, R.govde[1] * kat, R.govde[2] * kat);
    if (K.ust) gk(K.ust, ky.alt ? 0.07 : 0, L.govde, INCE_UST);
    if (K.bel) gk(K.bel, 0, 0.07, INCE);
    if (logo) { logo.position.set(...govdeNok(L.govde * 0.66)); logo.scale.set(R.govde[0] * INCE_UST + 0.003, 0.056, R.govde[1] * INCE_UST + 0.003); logo.rotation.set(0, 0, -t); }
    const halter = eq.includes('halter'); E.bar.gor(halter); E.plaka.forEach((m) => { m.visible = halter; });
    if (halter) { const a = k.kollar[1].el, b = k.kollar[-1].el; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; E.bar.kur([m[0], m[1], -1.0], [m[0], m[1], 1.0], 0.016); E.plaka.forEach((pl, i) => { pl.position.set(m[0], m[1], (i ? -1 : 1) * 0.78); pl.rotation.set(Math.PI / 2, 0, 0); }); }
    const dambil = eq.includes('dambil'); E.dambil.forEach((d, i) => { d.sap.gor(dambil); d.u.forEach((u) => { u.visible = dambil; }); if (!dambil) return; const e = k.kollar[i ? -1 : 1].el; const z0 = e[2] - 0.11, z1 = e[2] + 0.11; d.sap.kur([e[0], e[1], z0], [e[0], e[1], z1], 0.017); d.u.forEach((u, j) => { u.position.set(e[0], e[1], j ? z1 : z0); u.rotation.set(Math.PI / 2, 0, 0); }); });
    const bank = eq.includes('bank'); E.bank.visible = E.minder.visible = bank;
    if (bank) { const b = h.bank; E.bank.scale.set(0.12, b.y - 0.06, 0.12); E.bank.position.set((b.x0 + b.x1) / 2, (b.y - 0.06) / 2, 0); E.minder.scale.set(b.x1 - b.x0, 0.07, 0.3); E.minder.position.set((b.x0 + b.x1) / 2, b.y - 0.035, 0); }
    return k;
  }
  const sabit = new Set([zemin, iz]);
  function cercevele(h) {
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
  return { ciz(h, t) { ciz(h, t); r.render(s, kam); }, cercevele, boyut(w, hh) { r.setSize(w, hh, false); kam.aspect = w / hh; kam.updateProjectionMatrix(); }, kapat() { pm.dispose(); r.dispose(); r.forceContextLoss(); } };
}
