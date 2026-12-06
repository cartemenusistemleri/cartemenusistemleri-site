// Nokta'nın eşyaları: ayrıntılı tasarımlar (6 Aralık, ikinci tur). Ölçüler metre gibi: shaker 0,2 boyunda.
// Her yapıcı bir THREE.Group döner; tabanı y = 0'da, ekseni y.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const KOBALT = 0x2E4BFF, GRAFIT = 0x26262B, BEYAZ = 0xF6F5F0, KUM = 0xD8CDBA, GECE = 0x1E2342, ZEYTIN = 0x5C6946, BUZ = 0xC9DAEA, KIREMIT = 0xB0533A, BORDO = 0x6A2231, TAS = 0x8C8A84;

const mat = (c, r = 0.55, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const cam = (c, op = 0.35, r = 0.08) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, metalness: 0, transmission: 0.92, thickness: 0.004, ior: 1.45, transparent: true, opacity: 1, side: THREE.DoubleSide, attenuationColor: c, attenuationDistance: op });
const krom = () => mat(0xC8C8CE, 0.22, 0.9);
const golge = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const lathe = (pts, n = 64) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
// pürüzsüz profil: [yarıçap, y] noktalarından Catmull-Rom ile sık nokta
const egri = (pts, n = 80) => new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(n).map((v) => [Math.max(v.x, 0.0001), v.y]);
const M = (geo, m, p = [0, 0, 0], r = [0, 0, 0], s = null) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.rotation.set(...r); if (s) o.scale.set(...s); return o; };

function yaziDoku(satirlar, { w = 1024, h = 256, renk = '#16161A', nokta = '#2E4BFF', boy = 150, hiza = 'center', zemin = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (zemin) { x.fillStyle = zemin; x.fillRect(0, 0, w, h); }
  x.textAlign = hiza; x.textBaseline = 'middle';
  const ys = satirlar.length === 1 ? [h / 2] : satirlar.map((_, i) => h * (i + 0.5) / satirlar.length);
  satirlar.forEach((t, i) => {
    const b = typeof t === 'object' ? t : { t, boy };
    x.font = `900 ${b.boy || boy}px 'Schibsted Grotesk'`; x.letterSpacing = '-0.02em';
    const xx = hiza === 'center' ? w / 2 : hiza === 'left' ? 30 : w - 30;
    if (b.t.endsWith('.') && b.t.length > 2) { const govde = b.t.slice(0, -1); x.fillStyle = b.renk || renk; const gw = x.measureText(govde).width, nw = x.measureText('.').width; const bas = hiza === 'center' ? xx - (gw + nw) / 2 : xx; x.textAlign = 'left'; x.fillText(govde, bas, ys[i]); x.fillStyle = b.nokta || nokta; x.fillText('.', bas + gw, ys[i]); x.textAlign = hiza; }
    else { x.fillStyle = b.renk || renk; x.fillText(b.t, xx, ys[i]); }
  });
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 8; return d;
}
// silindir yüzeyine sarılan etiket (açı ac radyan, önde)
const etiket = (r, y, hh, ac, doku, opak = false) => M(new THREE.CylinderGeometry(r, r, hh, 64, 1, true, -ac / 2, ac), new THREE.MeshStandardMaterial({ map: doku, transparent: !opak, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }), [0, y, 0]);


// logo: silindire sarılı "COMEBACK." — gerçek oranla (eğilmez), dikey ya da yatay; aci: etiketin merkez açısı (0 = ön)
function logo(r, y, uzun, { dikey = false, renk = '#16161A', nokta = '#2E4BFF', aci = 0, kalin = 0.2 } = {}) {
  const enU = dikey ? uzun * kalin : uzun, boyU = dikey ? uzun : uzun * kalin, ac = enU / r;
  const ppm = 9000, cw = Math.max(64, Math.round(enU * ppm)), ch = Math.max(64, Math.round(boyU * ppm));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d');
  const L = dikey ? ch : cw, Tk = dikey ? cw : ch; x.font = "900 100px 'Schibsted Grotesk'"; x.letterSpacing = '-3px';
  const g = x.measureText('COMEBACK').width, n = x.measureText('.').width; const k = Math.min(L * 0.96 / (g + n), Tk * 0.8 / 72); x.font = `900 ${100 * k}px 'Schibsted Grotesk'`; x.letterSpacing = `${-3 * k}px`;
  const gw = x.measureText('COMEBACK').width, nw = x.measureText('.').width;
  x.translate(cw / 2, ch / 2); if (dikey) x.rotate(-Math.PI / 2); x.textBaseline = 'middle'; x.textAlign = 'left';
  x.fillStyle = renk; x.fillText('COMEBACK', -(gw + nw) / 2, 0); x.fillStyle = nokta; x.fillText('.', -(gw + nw) / 2 + gw, 0);
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 8;
  return M(new THREE.CylinderGeometry(r, r, boyU, 96, 1, true, aci - ac / 2, ac), new THREE.MeshStandardMaterial({ map: d, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), [0, y, 0]);
}

// ---------- SU ----------
export function matara({ govde = BEYAZ, kapak = KOBALT, yazi = '#16161A' } = {}) {
  const g = new THREE.Group(); const R = 0.037, H = 0.215;
  const prof = egri([[0.0001, 0], [0.03, 0.001], [R, 0.008], [R, 0.04], [R, 0.16], [0.034, 0.18], [0.024, 0.192], [0.0205, 0.198]]);
  g.add(M(lathe(prof), mat(govde, 0.62)));
  g.add(M(new THREE.CylinderGeometry(0.0225, 0.0225, 0.004, 48), krom(), [0, 0.2, 0]));
  g.add(M(new RoundedBoxGeometry(0.046, 0.026, 0.046, 4, 0.012), mat(kapak, 0.5), [0, 0.214, 0]));
  g.add(M(new THREE.TorusGeometry(0.014, 0.0045, 12, 32, Math.PI), mat(kapak, 0.5), [0, 0.226, 0], [0, 0, 0]));
  g.add(logo(R + 0.0004, 0.1, 0.112, { dikey: true, renk: yazi }));
  return golge(g);
}

export function galon({ govde = 0x2A3366, kapak = GRAFIT } = {}) {
  const g = new THREE.Group(); const R = 0.062, H = 0.3;
  const prof = egri([[0.0001, 0], [0.052, 0.001], [R, 0.012], [R, 0.24], [0.056, 0.268], [0.03, 0.284], [0.026, 0.292]]);
  g.add(M(lathe(prof), cam(0x8FA4E0, 0.35, 0.12)));
  // içindeki su
  g.add(M(lathe(egri([[0.0001, 0.004], [0.05, 0.005], [R - 0.004, 0.014], [R - 0.004, 0.19], [0.0001, 0.19]])), new THREE.MeshPhysicalMaterial({ color: 0xB7CCF2, transmission: 0.8, roughness: 0.05, transparent: true, opacity: 0.55, thickness: 0.05 })));
  // zaman çizgileri
  const zc = document.createElement('canvas'); zc.width = 512; zc.height = 1024; const x = zc.getContext('2d'); x.font = "800 44px 'Schibsted Grotesk'"; x.fillStyle = '#F6F5F0'; x.strokeStyle = '#F6F5F0'; x.lineWidth = 8; x.lineCap = 'round';
  ['08:00', '11:00', '14:00', '17:00', '20:00'].forEach((t, i) => { const y = 120 + i * 190; x.beginPath(); x.moveTo(40, y); x.lineTo(150, y); x.stroke(); x.fillText(t, 180, y + 15); });
  const zd = new THREE.CanvasTexture(zc); zd.colorSpace = THREE.SRGBColorSpace;
  { const zt = etiket(R + 0.0006, 0.135, 0.2, 1.1, zd); zt.rotation.y = 0.55; g.add(zt); }
  g.add(logo(R + 0.0006, 0.13, 0.17, { dikey: true, renk: '#F6F5F0', nokta: '#F6F5F0', aci: -0.42 }));
  // kulp (arkada) ve kapak
  g.add(M(new THREE.TorusGeometry(0.05, 0.011, 16, 48, Math.PI), mat(kapak, 0.45), [-R - 0.004, 0.15, 0], [0, 0, Math.PI / 2]));
  g.add(M(new THREE.CylinderGeometry(0.03, 0.03, 0.022, 48), mat(kapak, 0.45), [0, 0.302, 0]));
  g.add(M(new RoundedBoxGeometry(0.03, 0.012, 0.03, 3, 0.005), mat(KOBALT, 0.4), [0.006, 0.318, 0], [0, 0, -0.35]));
  return golge(g);
}

export function camSise({ kilif = ZEYTIN } = {}) {
  const g = new THREE.Group();
  const prof = egri([[0.0001, 0], [0.03, 0.001], [0.034, 0.008], [0.034, 0.17], [0.03, 0.188], [0.019, 0.198], [0.017, 0.204]]);
  g.add(M(lathe(prof), cam(0xDDEBF2, 0.6, 0.04)));
  g.add(M(lathe(egri([[0.0001, 0.004], [0.028, 0.005], [0.031, 0.012], [0.031, 0.13], [0.0001, 0.13]])), new THREE.MeshPhysicalMaterial({ color: 0xCFE3F2, transmission: 0.85, roughness: 0.05, transparent: true, opacity: 0.4 })));
  g.add(M(new THREE.CylinderGeometry(0.0352, 0.0352, 0.1, 64, 1, true), mat(kilif, 0.85), [0, 0.075, 0]));
  for (const y of [0.031, 0.119]) g.add(M(new THREE.TorusGeometry(0.0354, 0.0018, 8, 64), mat(kilif, 0.85), [0, y, 0], [Math.PI / 2, 0, 0]));
  g.add(M(new THREE.CylinderGeometry(0.0195, 0.0195, 0.028, 48), krom(), [0, 0.218, 0]));
  g.add(logo(0.0356, 0.075, 0.07, { dikey: true, renk: '#F6F5F0', nokta: '#F6F5F0' }));
  return golge(g);
}

export function termos({ govde = GRAFIT } = {}) {
  const g = new THREE.Group();
  const prof = egri([[0.0001, 0], [0.028, 0.001], [0.033, 0.008], [0.033, 0.2], [0.031, 0.212], [0.027, 0.218]]);
  g.add(M(lathe(prof), mat(govde, 0.75, 0.15)));
  g.add(M(new THREE.CylinderGeometry(0.0335, 0.0335, 0.012, 64), krom(), [0, 0.006, 0]));
  g.add(M(new THREE.CylinderGeometry(0.035, 0.033, 0.06, 64), mat(govde, 0.75, 0.15), [0, 0.25, 0]));
  g.add(M(new THREE.CylinderGeometry(0.0352, 0.0352, 0.006, 64), krom(), [0, 0.222, 0]));
  g.add(logo(0.0337, 0.115, 0.15, { dikey: true, renk: '#F6F5F0', nokta: '#4A63FF' }));
  return golge(g);
}

// ---------- TAKVİYE ----------
export function shaker({ govde = 0xF2F2F2, kapak = GRAFIT, ucu = KOBALT, yazi = '#16161A' } = {}) {
  const g = new THREE.Group(); const R = 0.047;
  const prof = egri([[0.0001, 0], [0.036, 0.001], [0.042, 0.008], [R, 0.06], [R, 0.15], [0.0482, 0.155]]);
  g.add(M(lathe(prof), new THREE.MeshPhysicalMaterial({ color: govde, roughness: 0.42, transmission: 0.55, thickness: 0.01, transparent: true, side: THREE.DoubleSide })));
  // içte tel top ve biraz protein
  const tel = new THREE.Group(); for (let i = 0; i < 6; i++) tel.add(M(new THREE.TorusGeometry(0.022, 0.0012, 6, 40), krom(), [0, 0, 0], [i * Math.PI / 6, i * 0.5, 0])); tel.position.set(0.006, 0.03, 0.004); g.add(tel);
  g.add(M(lathe(egri([[0.0001, 0.004], [0.034, 0.005], [0.04, 0.012], [0.0435, 0.045], [0.0001, 0.045]])), mat(0xD9C2A0, 0.9)));
  // ölçü çizgileri
  const oc = document.createElement('canvas'); oc.width = 256; oc.height = 1024; const x = oc.getContext('2d'); x.fillStyle = '#5F5D57'; x.font = "800 52px 'Schibsted Grotesk'";
  [['600', 120], ['400', 400], ['200', 680]].forEach(([t, y]) => { x.fillRect(20, y, 70, 10); x.fillText(t, 110, y + 20); }); for (let y = 120; y < 900; y += 70) x.fillRect(20, y, 36, 5);
  const od = new THREE.CanvasTexture(oc); od.colorSpace = THREE.SRGBColorSpace; const sk = etiket(R + 0.0005, 0.085, 0.11, 0.55, od); sk.rotation.y = 0.95; g.add(sk);
  g.add(logo(R + 0.0005, 0.108, 0.068, { renk: yazi, nokta: yazi === '#16161A' ? '#2E4BFF' : '#7D92FF' }));
  // vidalı kapak, tırtıl, kapakçık
  g.add(M(new THREE.CylinderGeometry(0.0495, 0.0495, 0.03, 64), mat(kapak, 0.5), [0, 0.168, 0]));
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; g.add(M(new THREE.BoxGeometry(0.0025, 0.024, 0.003), mat(kapak, 0.5), [Math.cos(a) * 0.0498, 0.168, Math.sin(a) * 0.0498], [0, -a, 0])); }
  g.add(M(lathe(egri([[0.0001, 0.183], [0.045, 0.183], [0.046, 0.188], [0.036, 0.2], [0.0001, 0.202]])), mat(kapak, 0.5)));
  g.add(M(new RoundedBoxGeometry(0.03, 0.014, 0.034, 3, 0.006), mat(ucu, 0.4), [0.016, 0.205, 0], [0, 0, -0.12]));
  g.add(M(new THREE.TorusGeometry(0.011, 0.0035, 10, 24, Math.PI), mat(kapak, 0.5), [-0.034, 0.195, 0], [0, Math.PI / 2, 0]));
  return golge(g);
}

export function vitamin() {
  // haftalık hap kutusu: 7 göz, kapaklar renk renk; günler Türkçe baş harf
  const g = new THREE.Group(); const gun = ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'], rk = [KOBALT, 0x4A63FF, 0x7D92FF, 0xA9B8FF, 0x7D92FF, 0x4A63FF, KOBALT];
  g.add(M(new RoundedBoxGeometry(0.2, 0.022, 0.05, 4, 0.008), mat(BEYAZ, 0.5), [0, 0.011, 0]));
  for (let i = 0; i < 7; i++) {
    const x = -0.0855 + i * 0.0285;
    const kp = M(new RoundedBoxGeometry(0.026, 0.006, 0.048, 3, 0.0025), new THREE.MeshPhysicalMaterial({ color: rk[i], roughness: 0.3, transmission: 0.35, transparent: true }), [x, 0.025, 0]);
    if (i === 2) { kp.position.set(x, 0.042, -0.026); kp.rotation.x = -1.2; }
    g.add(kp);
    const yz = M(new THREE.PlaneGeometry(0.02, 0.02), new THREE.MeshBasicMaterial({ map: yaziDoku([{ t: gun[i], boy: 200 }], { w: 256, h: 256, renk: '#F6F5F0' }), transparent: true }), [x, 0.0285, 0.008], [-Math.PI / 2, 0, 0]);
    if (i !== 2) g.add(yz);
  }
  // açık gözde iki kapsül
  for (const [dx, c] of [[-0.004, KIREMIT], [0.005, 0xF2E6C8]]) { const k = new THREE.Group(); k.add(M(new THREE.CapsuleGeometry(0.0035, 0.008, 6, 16), mat(c, 0.35), [0, 0, 0], [0, 0, Math.PI / 2])); k.position.set(-0.0285 + dx, 0.026, 0.004 + dx); k.rotation.y = dx * 60; g.add(k); }
  return golge(g);
}

// ---------- ÖĞÜN ----------
export function kase({ renk = BEYAZ, ic = 'yulaf' } = {}) {
  const g = new THREE.Group();
  const dis = egri([[0.0001, 0], [0.03, 0], [0.032, 0.004], [0.055, 0.03], [0.068, 0.058], [0.07, 0.062]]);
  const ici = egri([[0.066, 0.06], [0.052, 0.032], [0.03, 0.01], [0.0001, 0.009]]);
  g.add(M(lathe([...dis, ...ici]), mat(renk, 0.35)));
  if (ic === 'yulaf') {
    g.add(M(new THREE.CylinderGeometry(0.06, 0.06, 0.004, 64), mat(0xE2CFA6, 0.95), [0, 0.048, 0]));
    const rnd = (i) => (Math.sin(i * 12.9898) * 43758.5453) % 1;
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.012 + Math.abs(rnd(i)) * 0.03; g.add(M(new THREE.SphereGeometry(0.0055, 16, 12), mat(0x232850, 0.35), [Math.cos(a) * r, 0.052, Math.sin(a) * r])); }
    for (let i = 0; i < 4; i++) { const a = i * 1.3 + 0.6, r = 0.03; g.add(M(new THREE.CylinderGeometry(0.009, 0.009, 0.004, 24), mat(0xF1E3B2, 0.6), [Math.cos(a) * r, 0.052, Math.sin(a) * r], [0.2, 0, 0.15])); }
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + 3.6, r = 0.035; g.add(M(new THREE.SphereGeometry(0.008, 16, 12), mat(0xB8323A, 0.4), [Math.cos(a) * r, 0.053, Math.sin(a) * r], [0, 0, 0], [1, 0.8, 1.15])); }
  } else {
    g.add(M(new THREE.CylinderGeometry(0.06, 0.06, 0.004, 64), mat(0xF3EEDC, 0.9), [0, 0.046, 0]));
    for (let i = 0; i < 14; i++) { const a = i * 2.39996, r = 0.008 + (i % 5) * 0.009; g.add(M(new THREE.SphereGeometry(0.012, 12, 8), mat([0x5C6946, 0x7C8F4E, 0xB0533A][i % 3], 0.7), [Math.cos(a) * r, 0.05, Math.sin(a) * r], [i, i * 0.7, 0], [1, 0.35, 0.8])); }
  }
  // kaşık
  g.add(M(new THREE.CylinderGeometry(0.003, 0.004, 0.11, 12), krom(), [0.035, 0.075, 0.01], [0.2, 0, -0.95]));
  g.add(M(new THREE.SphereGeometry(0.011, 20, 12), krom(), [0.006, 0.052, 0.004], [0, 0, 0], [1, 0.3, 1.5]));
  return golge(g);
}

export function fincan({ renk = BEYAZ } = {}) {
  const g = new THREE.Group();
  g.add(M(lathe(egri([[0.0001, 0], [0.045, 0], [0.058, 0.006], [0.06, 0.009], [0.04, 0.008], [0.0001, 0.009]])), mat(renk, 0.3)));
  const dis = egri([[0.0001, 0.009], [0.025, 0.009], [0.03, 0.014], [0.036, 0.05], [0.038, 0.074], [0.039, 0.076]]);
  const ici = egri([[0.036, 0.075], [0.033, 0.04], [0.025, 0.016], [0.0001, 0.015]]);
  g.add(M(lathe([...dis, ...ici]), mat(renk, 0.3)));
  g.add(M(new THREE.CylinderGeometry(0.0345, 0.0345, 0.002, 48), mat(0x5A3A22, 0.25), [0, 0.066, 0]));
  g.add(M(new THREE.TorusGeometry(0.018, 0.012, 24, 48), mat(0xC99E6E, 0.6), [0, 0.0672, 0], [Math.PI / 2, 0, 0], [0.7, 0.7, 0.06]));
  g.add(M(new THREE.TorusGeometry(0.016, 0.0045, 12, 32, Math.PI * 1.25), mat(renk, 0.3), [0.038, 0.044, 0], [0, 0, -Math.PI * 0.62]));
  g.add(logo(0.0372, 0.044, 0.04, {}));
  return golge(g);
}

export function elma() {
  const g = new THREE.Group();
  g.add(M(lathe(egri([[0.0001, 0.006], [0.018, 0.002], [0.036, 0.014], [0.042, 0.036], [0.038, 0.058], [0.022, 0.07], [0.008, 0.066], [0.0001, 0.06]])), mat(0xB8323A, 0.32)));
  g.add(M(new THREE.CylinderGeometry(0.0018, 0.0025, 0.022, 10), mat(0x5C4632, 0.8), [0.002, 0.072, 0], [0, 0, -0.25]));
  g.add(M(new THREE.SphereGeometry(1, 20, 12), mat(0x5C6946, 0.6), [0.012, 0.078, 0.002], [0, 0.3, 0.5], [0.012, 0.0025, 0.006]));
  return golge(g);
}

export const ESYALAR = {
  matara: () => matara(), galon: () => galon(), cam: () => camSise(), termos: () => termos(),
  shaker: () => shaker(), shakerSiyah: () => shaker({ govde: 0x3A3A40, kapak: BEYAZ, ucu: KOBALT, yazi: '#F6F5F0' }), vitamin: () => vitamin(),
  kase: () => kase(), kaseSalata: () => kase({ renk: ZEYTIN, ic: 'salata' }), fincan: () => fincan(), elma: () => elma()
};
