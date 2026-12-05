// COMEBACK. hareket motoru + Nokta (deneme): aynı iskelet ve aynı hareket tarifleri, üstüne maskot gövdesi.
// İskelet uzunlukları (L) değişmez; yalnız kalınlık, kafa, el, ayak, yüz ve kıyafet değişir. Bu yüzden hareket tarifleri olduğu gibi çalışır.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const L0 = { uyluk: 0.43, baldir: 0.42, ayak: 0.17, govde: 0.5, pazu: 0.29, onkol: 0.27, kalcaZ: 0.1, omuzZ: 0.18 };
const L = Object.assign({}, L0);
const BEDEN = {
  ince: { L: {}, R: { govde: 0.12, kalca: 0.11, uyluk: 0.07, baldir: 0.056, pazu: 0.053, onkol: 0.045, ayak: 0.045, el: 0.05, omuz: 0 }, kafa: 0.105, boyun: 0.07, elAcik: 0 },
  // Nokta'nın oranı: kısa bacak, kısa kol, büyük kafa. Tarifler bu ölçülerden türetilir (hareketler.js).
  nokta: { L: { uyluk: 0.30, baldir: 0.29, govde: 0.40, pazu: 0.23, onkol: 0.22, kalcaZ: 0.105, omuzZ: 0.225 }, R: { govde: 0.15, kalca: 0.14, uyluk: 0.1, baldir: 0.086, pazu: 0.076, onkol: 0.07, ayak: 0.072, el: 0.082, omuz: 0.088 }, kafa: 0.235, boyun: 0.012, elAcik: 0.085 },
  // aynı yüz, bugünkü (gerçek insan oranlı) iskelet
  uzun: { L: { omuzZ: 0.222 }, R: { govde: 0.138, kalca: 0.13, uyluk: 0.096, baldir: 0.082, pazu: 0.072, onkol: 0.066, ayak: 0.07, el: 0.078, omuz: 0.082 }, kafa: 0.232, boyun: 0.012, elAcik: 0.075 }
};
let R = BEDEN.ince.R, KAFA = 0.105, BOYUN = 0.07, EL_ACIK = 0;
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
  const boyunAlt = ekle(kalca, yukari(t, L.govde)); const omuz = ekle(kalca, yukari(t, L.govde - 0.035));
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
export const olcu = () => ({ L: Object.assign({}, L), R, KAFA, BOYUN });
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
  Object.assign(L, L0, bd.L); R = bd.R; KAFA = bd.kafa; BOYUN = bd.boyun; EL_ACIK = bd.elAcik;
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
  if (ky.bant) {
    const bm = mat(ky.bant, 0.8); const yb = KAFA * 0.36, rb = Math.sqrt(KAFA * KAFA - yb * yb) * 1.012;
    const halka = golgeli(new THREE.Mesh(new THREE.TorusGeometry(rb, KAFA * 0.085, 14, 64), bm), kafaG); halka.rotation.x = Math.PI / 2; halka.position.y = yb; halka.scale.z = 1.9;
    // düğüm: arkada iki uç
    for (const a of [-28, -62]) { const u = golgeli(new THREE.Mesh(sil, bm), kafaG); const l = KAFA * 0.5; u.scale.set(KAFA * 0.045, l, KAFA * 0.045); u.rotation.z = rad(a + 180); u.position.set(-rb - Math.sin(rad(-a)) * l * 0.42, yb - Math.cos(rad(a)) * l * 0.5, 0.012 * (a === -28 ? 1 : -1)); }
    const dg = golgeli(new THREE.Mesh(kure, bm), kafaG); dg.scale.setScalar(KAFA * 0.085); dg.position.set(-rb - 0.004, yb, 0);
  }

  // ---- gövde ----
  const F = { govde: kapsul(M.govde), boyun: kapsul(M.govde) };
  if (R.omuz) F.omuz = kapsul(ky.ust && ky.ust !== 'atlet' ? M.ust[0] : M.govde);
  for (const yan of [1, -1]) { const m = M.ten[yan]; F['pazu' + yan] = kapsul(m); F['onkol' + yan] = kapsul(m); F['el' + yan] = golgeli(new THREE.Mesh(kure, m)); F['uyluk' + yan] = kapsul(m); F['baldir' + yan] = kapsul(m); if (sk.ayakkabi) { F['taban' + yan] = kapsul(M.taban[yan]); F['ayak' + yan] = kapsul(M.ayk[yan]); } else F['ayak' + yan] = kapsul(m); }
  // kıyafet parçaları
  const K = {};
  if (ky.ust) { K.ust = kapsul(M.ust[0]); for (const yan of [1, -1]) { if (ky.ust !== 'atlet') K['kol' + yan] = kapsul(M.ust[yan]); if (ky.ust === 'kapuson') K['onk' + yan] = kapsul(M.ust[yan]); } if (ky.ust === 'kapuson') K.kapuson = golgeli(new THREE.Mesh(kure, M.ust[0])); }
  if (ky.alt) { K.bel = kapsul(M.alt[0]); K.kalca = kapsul(M.alt[0]); for (const yan of [1, -1]) { K['pac' + yan] = kapsul(M.alt[yan]); if (ky.alt === 'uzun') K['bal' + yan] = kapsul(M.alt[yan]); } }
  if (ky.bileklik) for (const yan of [1, -1]) K['bilek' + yan] = kapsul(mat(yan === 1 ? ky.bileklik : koyu(ky.bileklik, 0.72), 0.8));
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
    F.govde.kur(k.kalca, k.boyunAlt, R.govde); F.boyun.kur(k.boyunAlt, ara(k.boyunAlt, kf, 0.4), 0.05);
    if (F.omuz) F.omuz.kur([k.omuz[0], k.omuz[1], -(L.omuzZ - 0.03)], [k.omuz[0], k.omuz[1], L.omuzZ - 0.03], R.omuz);
    for (const yan of [1, -1]) {
      const a = k.kollar[yan], b = k.bacaklar[yan];
      F['pazu' + yan].kur(a.omuz, a.dirsek, R.pazu); F['onkol' + yan].kur(a.dirsek, a.el, R.onkol); F['el' + yan].position.set(...a.el); F['el' + yan].scale.setScalar(R.el);
      F['uyluk' + yan].kur(b.kalca, b.diz, R.uyluk); F['baldir' + yan].kur(b.diz, b.bilek, R.baldir);
      if (sk.ayakkabi) {
        const dx = b.parmak[0] - b.bilek[0], dy = b.parmak[1] - b.bilek[1], dl = Math.hypot(dx, dy) || 1; const n = [dy / dl, -dx / dl, 0], gr = [-dx / dl, -dy / dl, 0];
        const kay = (q, a1, a2) => [q[0] + n[0] * a1 + gr[0] * a2, q[1] + n[1] * a1 + gr[1] * a2, q[2]];
        F['ayak' + yan].kur(kay(b.bilek, 0.004, 0.012), kay(b.parmak, 0.012, -0.012), R.ayak); F['taban' + yan].kur(kay(b.bilek, 0.036, 0.018), kay(b.parmak, 0.036, -0.018), R.ayak * 0.9);
      } else F['ayak' + yan].kur(b.bilek, b.parmak, R.ayak);
      if (K['kol' + yan]) K['kol' + yan].kur(a.omuz, ara(a.omuz, a.dirsek, ky.ust === 'kapuson' ? 1 : 0.52), R.pazu * 1.2);
      if (K['onk' + yan]) K['onk' + yan].kur(a.dirsek, ara(a.dirsek, a.el, 0.84), R.onkol * 1.24);
      if (K['pac' + yan]) K['pac' + yan].kur(b.kalca, ara(b.kalca, b.diz, ky.alt === 'uzun' ? 1 : 0.5), R.uyluk * 1.15);
      if (K['bal' + yan]) K['bal' + yan].kur(b.diz, ara(b.diz, b.bilek, 0.9), R.baldir * 1.18);
      if (K['bilek' + yan]) K['bilek' + yan].kur(ara(a.dirsek, a.el, 0.7), ara(a.dirsek, a.el, 0.84), R.onkol * 1.22);
    }
    if (K.ust) K.ust.kur(govdeNok(ky.alt ? 0.1 : 0.02), govdeNok(L.govde - (ky.ust === 'atlet' ? 0.05 : 0.01)), R.govde * 1.05);
    if (K.kapuson) { K.kapuson.position.set(...govdeNok(L.govde + 0.005, -0.1)); K.kapuson.scale.set(0.085, 0.075, 0.13); K.kapuson.rotation.set(0, 0, -t); }
    if (K.bel) { K.bel.kur(govdeNok(-0.02), govdeNok(0.09), R.govde * 1.06); K.kalca.kur([k.kalca[0], k.kalca[1], -L.kalcaZ], [k.kalca[0], k.kalca[1], L.kalcaZ], R.uyluk * 1.16); }
    if (logo) { const rr = R.govde * 1.05 + 0.003; logo.position.set(...govdeNok(L.govde * 0.66)); logo.scale.set(rr, 0.062, rr); logo.rotation.set(0, 0, -t); }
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
