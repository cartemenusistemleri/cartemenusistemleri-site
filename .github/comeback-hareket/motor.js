// COMEBACK. hareket motoru (deneme): yüzsüz figür, kobalt kafa, ekipman, yumuşak gölge.
// Pozlar yan düzlemde (x ileri, y yukarı) açı ya da hedefle yazılır; motor sol/sağ uzuvları z ekseninde açar.
import * as THREE from './node_modules/three/build/three.module.js';

const L = { uyluk: 0.43, baldir: 0.42, ayak: 0.17, govde: 0.5, boyun: 0.07, kafa: 0.105, pazu: 0.29, onkol: 0.27, kalcaZ: 0.1, omuzZ: 0.18 };
const R = { govde: 0.12, kalca: 0.11, uyluk: 0.07, baldir: 0.056, pazu: 0.053, onkol: 0.045, ayak: 0.045, el: 0.05 };
const rad = (d) => d * Math.PI / 180;
const asagi = (a, l) => [Math.sin(rad(a)) * l, -Math.cos(rad(a)) * l];
const yukari = (a, l) => [Math.sin(rad(a)) * l, Math.cos(rad(a)) * l];
const ekle = (p, v) => [p[0] + v[0], p[1] + v[1]];

// iki kemikli ters kinematik: S'den T'ye, eklem "ipucu" yönüne bükülür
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

// pozdan iskelet: 3B noktalar (x, y, z)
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
  const kafa = ekle(boyunAlt, yukari(t + (p.kafa || 0), L.boyun + L.kafa));
  const kollar = {};
  for (const yan of [1, -1]) {
    const oz = L.omuzZ * yan; let dirsek, el, ez;
    if (p.kolIk) {
      const hd = typeof p.kolIk === 'function' ? p.kolIk({ kalca, omuz, boyunAlt, t }) : p.kolIk;
      ez = (hd[2] == null ? L.omuzZ : hd[2]) * yan; const dz = (ez - oz) / 2;
      const l1 = Math.sqrt(Math.max(0.01, L.pazu * L.pazu - dz * dz)), l2 = Math.sqrt(Math.max(0.01, L.onkol * L.onkol - dz * dz));
      [dirsek, el] = ik(omuz, hd, l1, l2, p.dirsekYon || [-1, 0]);
    } else { ez = oz; dirsek = ekle(omuz, asagi(p.pazu || 0, L.pazu)); el = ekle(dirsek, asagi(p.onkol || 0, L.onkol)); }
    const dzOut = (p.dirsekAcik || 0.03) * yan;
    kollar[yan] = { omuz: [omuz[0], omuz[1], oz], dirsek: [dirsek[0], dirsek[1], (oz + ez) / 2 + dzOut], el: [el[0], el[1], ez] };
  }
  const bacaklar = {};
  for (const yan of [1, -1]) { const z = L.kalcaZ * yan, w = (p.ayakAcik || 0.12) * yan; bacaklar[yan] = { kalca: [kalca[0], kalca[1], z], diz: [diz[0], diz[1], (z + w) / 2 + 0.01 * yan], bilek: [bilek[0], bilek[1], w], parmak: [parmak[0], parmak[1], w + 0.02 * yan] }; }
  return { kalca: [kalca[0], kalca[1], 0], boyunAlt: [boyunAlt[0], boyunAlt[1], 0], kafa: [kafa[0], kafa[1], 0], kollar, bacaklar, t };
}

// iki poz arası: açılar ve noktalar doğrusal, zaman yumuşak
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
export const toplamSure = (h) => h.adim.reduce((a, x) => a + x.sure, 0);

// ---------- sahne ----------
const TEMA = {
  gunduz: { zemin: 0xECECE8, izgara: 0xC9C9C3, golge: 0.16, govde: 0x2E2E33, yakin: 0xDADAD5, uzak: 0x9B9B96, ekipman: 0x232327, plaka: 0x2A2A2F, bank: 0xBDBDB7, minder: 0x2E2E33 },
  gece: { zemin: 0x0B0B0D, izgara: 0x26262B, golge: 0.5, govde: 0x55555C, yakin: 0xE8E8E3, uzak: 0x8E8E8A, ekipman: 0x9A9AA2, plaka: 0x3A3A42, bank: 0x2F2F35, minder: 0x45454C }
};
const KOBALT = 0x2E4BFF;

export function sahneKur(tuval, temaAd, olcek) {
  const T = TEMA[temaAd]; const r = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(olcek || 1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.outputColorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Scene(); s.background = new THREE.Color(T.zemin);
  const kam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  s.add(new THREE.HemisphereLight(0xffffff, temaAd === 'gece' ? 0x222228 : 0xBFBFB8, temaAd === 'gece' ? 1.4 : 1.9));
  const isik = new THREE.DirectionalLight(0xffffff, temaAd === 'gece' ? 2.2 : 2.0); isik.position.set(1.6, 4.2, 2.4); isik.castShadow = true;
  isik.shadow.mapSize.set(2048, 2048); const c = isik.shadow.camera; c.left = -2.2; c.right = 2.2; c.top = 2.2; c.bottom = -2.2; c.near = 0.5; c.far = 10; isik.shadow.radius = 6; isik.shadow.bias = -0.0005; s.add(isik);
  const kenar = new THREE.DirectionalLight(0xC8D2FF, temaAd === 'gece' ? 1.1 : 0.5); kenar.position.set(-2.5, 2, -2); s.add(kenar);
  const zemin = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: T.golge })); zemin.rotation.x = -Math.PI / 2; zemin.receiveShadow = true; s.add(zemin);
  const iz = new THREE.GridHelper(3.2, 16, T.izgara, T.izgara); iz.material.transparent = true; iz.material.opacity = 0.55; iz.position.y = 0.001; s.add(iz);
  const mat = (renk, parlak) => new THREE.MeshStandardMaterial({ color: renk, roughness: parlak ? 0.35 : 0.62, metalness: parlak ? 0.35 : 0.02 });
  const M = { govde: mat(T.govde), yakin: mat(T.yakin), uzak: mat(T.uzak), kafa: mat(KOBALT), ekipman: mat(T.ekipman, true), plaka: mat(T.plaka), bank: mat(T.bank), minder: mat(T.minder) };
  const sil = new THREE.CylinderGeometry(1, 1, 1, 24), kure = new THREE.SphereGeometry(1, 32, 20);
  const golgeli = (m) => { m.castShadow = true; m.receiveShadow = true; s.add(m); return m; };
  function kapsul(malz) { const g = golgeli(new THREE.Mesh(sil, malz)), a = golgeli(new THREE.Mesh(kure, malz)), b = golgeli(new THREE.Mesh(kure, malz)); return { kur(p, q, r) { const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q); const d = Q.clone().sub(P); const l = Math.max(d.length(), 1e-4); g.position.copy(P).addScaledVector(d, 0.5); g.scale.set(r, l, r); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); a.position.copy(P); b.position.copy(Q); a.scale.setScalar(r); b.scale.setScalar(r); }, gor(v) { g.visible = a.visible = b.visible = v; } }; }
  const F = { govde: kapsul(M.govde), kafa: golgeli(new THREE.Mesh(kure, M.kafa)), boyun: kapsul(M.govde) };
  for (const [yan, m] of [[1, M.yakin], [-1, M.uzak]]) { F['pazu' + yan] = kapsul(m); F['onkol' + yan] = kapsul(m); F['el' + yan] = golgeli(new THREE.Mesh(kure, m)); F['uyluk' + yan] = kapsul(m); F['baldir' + yan] = kapsul(m); F['ayak' + yan] = kapsul(m); }
  // ekipman
  const E = { bar: kapsul(M.ekipman), plaka: [1, -1].map(() => golgeli(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.045, 48), M.plaka))), dambil: [1, -1].map(() => ({ sap: kapsul(M.ekipman), u: [0, 1].map(() => golgeli(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 24), M.plaka))) })), bank: golgeli(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), M.bank)), minder: golgeli(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), M.minder)), barfiks: kapsul(M.ekipman), direk: [1, -1].map(() => kapsul(M.ekipman)) };
  function ciz(h, zaman) {
    const p = pozAl(h, zaman), k = iskelet(p);
    F.govde.kur(k.kalca, k.boyunAlt, R.govde); F.boyun.kur(k.boyunAlt, k.kafa.map((v, i) => i < 2 ? k.boyunAlt[i] + (v - k.boyunAlt[i]) * 0.5 : 0), 0.045); F.kafa.position.set(...k.kafa); F.kafa.scale.setScalar(L.kafa);
    for (const yan of [1, -1]) { const a = k.kollar[yan], b = k.bacaklar[yan]; F['pazu' + yan].kur(a.omuz, a.dirsek, R.pazu); F['onkol' + yan].kur(a.dirsek, a.el, R.onkol); F['el' + yan].position.set(...a.el); F['el' + yan].scale.setScalar(R.el); F['uyluk' + yan].kur(b.kalca, b.diz, R.uyluk); F['baldir' + yan].kur(b.diz, b.bilek, R.baldir); F['ayak' + yan].kur(b.bilek, b.parmak, R.ayak); }
    const eq = h.ekipman || [];
    // halter: iki elin ortasından, z boyunca
    const halter = eq.includes('halter'); E.bar.gor(halter); E.plaka.forEach((m) => { m.visible = halter; });
    if (halter) { const a = k.kollar[1].el, b = k.kollar[-1].el; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; E.bar.kur([m[0], m[1], -1.0], [m[0], m[1], 1.0], 0.016); E.plaka.forEach((pl, i) => { pl.position.set(m[0], m[1], (i ? -1 : 1) * 0.78); pl.rotation.set(Math.PI / 2, 0, 0); }); }
    const dambil = eq.includes('dambil'); E.dambil.forEach((d, i) => { d.sap.gor(dambil); d.u.forEach((u) => { u.visible = dambil; }); if (!dambil) return; const e = k.kollar[i ? -1 : 1].el; const z0 = e[2] - 0.1, z1 = e[2] + 0.1; d.sap.kur([e[0], e[1], z0], [e[0], e[1], z1], 0.017); d.u.forEach((u, j) => { u.position.set(e[0], e[1], j ? z1 : z0); u.rotation.set(Math.PI / 2, 0, 0); }); });
    const bank = eq.includes('bank'); E.bank.visible = E.minder.visible = bank;
    if (bank) { const b = h.bank; E.bank.scale.set(0.12, b.y - 0.06, 0.12); E.bank.position.set((b.x0 + b.x1) / 2, (b.y - 0.06) / 2, 0); E.minder.scale.set(b.x1 - b.x0, 0.07, 0.3); E.minder.position.set((b.x0 + b.x1) / 2, b.y - 0.035, 0); }
    const bf = eq.includes('barfiks'); E.barfiks.gor(bf); E.direk.forEach((d) => d.gor(bf));
    if (bf) { const y = h.barYuk, x = h.barX; E.barfiks.kur([x, y, -0.6], [x, y, 0.6], 0.018); E.direk.forEach((d, i) => d.kur([x, 0, (i ? -1 : 1) * 0.6], [x, y, (i ? -1 : 1) * 0.6], 0.025)); }
    return k;
  }
  // çerçeve: döngünün karelerinde görünen her şeyi (figür + ekipman) kapsayan küreye göre kamera
  const sabit = new Set([zemin, iz]);
  function cercevele(h) {
    const nok = []; const top = toplamSure(h); const kutu = new THREE.Box3(); const b = new THREE.Box3();
    for (let i = 0; i < 16; i++) { ciz(h, top * i / 16); s.updateMatrixWorld(true); s.traverse((o) => { if (!o.isMesh || !o.visible || sabit.has(o)) return; b.setFromObject(o); kutu.union(b); for (let k = 0; k < 8; k++) nok.push(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z)); }); }
    const hedef = kutu.getCenter(new THREE.Vector3()); const yon = new THREE.Vector3(...(h.kamera || [0.32, 0.36, 1])).normalize();
    let D = kutu.getSize(new THREE.Vector3()).length() * 1.6; const v = new THREE.Vector3(); const sag = new THREE.Vector3(), ust = new THREE.Vector3();
    for (let it = 0; it < 5; it++) {
      kam.position.copy(hedef).addScaledVector(yon, D); kam.lookAt(hedef); kam.updateMatrixWorld(); kam.updateProjectionMatrix();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of nok) { v.copy(p).project(kam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
      const yy = D * Math.tan(rad(kam.fov / 2)); sag.setFromMatrixColumn(kam.matrixWorld, 0); ust.setFromMatrixColumn(kam.matrixWorld, 1);
      hedef.addScaledVector(sag, (x0 + x1) / 2 * yy * kam.aspect).addScaledVector(ust, (y0 + y1) / 2 * yy);
      D *= Math.max((x1 - x0) / 2, (y1 - y0) / 2) / (h.doluluk || 0.8);
    }
    kam.position.copy(hedef).addScaledVector(yon, D); kam.lookAt(hedef); kam.updateProjectionMatrix();
  }
  return { ciz(h, t) { ciz(h, t); r.render(s, kam); }, cercevele, boyut(w, hh) { r.setSize(w, hh, false); kam.aspect = w / hh; kam.updateProjectionMatrix(); } };
}
