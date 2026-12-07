// COMEBACK. — ölçü şeması, 3 boyutlu (7 Aralık 2026).
// app.js Ölçüler ekranına <div class="o3" data-o3 data-o3-sec="bel"> yazar; bu modül içine döndürülebilir bir manken koyar.
// Manken gerçek insan oranlı ve yüzsüzdür (Nokta değil: ölçü yerini doğru göstermek için). Her ölçü vücudu saran bir halkadır.
// Seçili ölçü: data-o3-sec değişince halka parlar, manken o ölçünün en iyi göründüğü açıya döner.
// Pil: yalnız döndürürken ve geçişte çizer; ekran dışındayken hiç çizmez.
import * as THREE from '../nokta/3/three.module.min.js';

// ölçü halkaları: [y, merkez x, yarı genişlik, yarı derinlik, en iyi açı (radyan), kalınlaştır]
// Koordinat: metre, zemin y = 0, boy ~1,76. Figürün sağı -x (izleyene göre solda).
const OLCU = {
  boyun: { y: 1.515, x: 0, rx: 0.061, rz: 0.06, aci: 0.25 },
  omuz: { y: 1.405, x: 0, rx: 0.282, rz: 0.12, aci: 0.2 },
  gogus: { y: 1.29, x: 0, rx: 0.18, rz: 0.12, aci: 0.35 },
  sag_kol: { y: 1.3, x: -0.224, rx: 0.054, rz: 0.054, aci: -0.55, kol: true },
  bel: { y: 1.075, x: 0, rx: 0.149, rz: 0.1, aci: 0.35 },
  karin: { y: 1.01, x: 0, rx: 0.16, rz: 0.107, aci: 0.6 },
  sag_onkol: { y: 1.05, x: -0.243, z: 0.007, rx: 0.045, rz: 0.042, aci: -0.55, kol: true },
  kalca: { y: 0.905, x: 0, rx: 0.184, rz: 0.124, aci: 0.95 },
  sag_uyluk: { y: 0.74, x: -0.097, rx: 0.087, rz: 0.086, aci: -0.35 },
  sag_baldir: { y: 0.37, x: -0.097, rx: 0.062, rz: 0.061, aci: -0.4 }
};
const RENK = { gun: { govde: 0xd9d9d2, halka: 0x2e4bff, sonuk: 0x9aa6ff }, gece: { govde: 0x3a3a40, halka: 0x6f84ff, sonuk: 0x3b4790 } };
const azHareket = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// [y, yarıçap] profilinden düzgün dönel yüzey; derinlik oranı z ile basılır
function dönel(profil, x, z, derinlik, mat, seg) {
  const n = profil.map((p) => new THREE.Vector2(p[1], p[0]));
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(n).getPoints(seg || 48), 40);
  const m = new THREE.Mesh(g, mat); m.position.set(x, 0, z || 0); m.scale.z = derinlik || 1; return m;
}

function manken(mat) {
  const g = new THREE.Group();
  // gövde: kasıktan boyun dibine; kesit elips (derinlik 0,66)
  g.add(dönel([[0.83, 0.02], [0.84, 0.1], [0.865, 0.155], [0.905, 0.178], [0.96, 0.168], [1.01, 0.156], [1.075, 0.145], [1.15, 0.152], [1.24, 0.168], [1.3, 0.176], [1.37, 0.182], [1.42, 0.17], [1.46, 0.12], [1.485, 0.06], [1.49, 0.02]], 0, 0, 0.66, mat, 64));
  // boyun ve baş
  g.add(dönel([[1.46, 0.064], [1.5, 0.057], [1.56, 0.055], [1.59, 0.06]], 0, 0.005, 1, mat));
  const bas = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), mat); bas.scale.set(0.088, 0.115, 0.1); bas.position.set(0, 1.665, 0.01); g.add(bas);
  for (const s of [-1, 1]) {
    // omuz başı
    const om = new THREE.Mesh(new THREE.SphereGeometry(0.06, 28, 20), mat); om.position.set(s * 0.2, 1.405, 0); om.scale.set(1.05, 0.9, 0.95); g.add(om);
    // kol: hafif dışa açık, dirsekte hafif bükük
    const kol = new THREE.Group(); kol.position.set(s * 0.215, 1.41, 0); kol.rotation.z = s * 0.075;
    kol.add(dönel([[0, 0.05], [-0.04, 0.052], [-0.11, 0.051], [-0.2, 0.045], [-0.29, 0.038], [-0.32, 0.037]], 0, 0, 1, mat));
    const onkol = new THREE.Group(); onkol.position.set(0, -0.31, 0); onkol.rotation.x = -0.12; kol.add(onkol);
    onkol.add(dönel([[0.01, 0.037], [-0.04, 0.042], [-0.09, 0.04], [-0.18, 0.031], [-0.25, 0.026], [-0.26, 0.026]], 0, 0, 0.92, mat));
    const el = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat); el.scale.set(0.032, 0.085, 0.05); el.position.set(0, -0.33, 0.005); onkol.add(el);
    g.add(kol);
    // bacak: uyluk, diz, baldır, ayak bileği
    g.add(dönel([[0.93, 0.06], [0.9, 0.08], [0.83, 0.087], [0.74, 0.083], [0.64, 0.07], [0.54, 0.054], [0.5, 0.05], [0.45, 0.053], [0.37, 0.059], [0.28, 0.05], [0.16, 0.034], [0.09, 0.028], [0.06, 0.03]], s * 0.097, 0, 0.98, mat, 64));
    const ayak = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat); ayak.scale.set(0.042, 0.035, 0.115); ayak.position.set(s * 0.1, 0.035, 0.05); g.add(ayak);
  }
  return g;
}

// elips halka (boru); kol halkası kolun açısına göre eğilir
function halka(o, mat) {
  const pts = []; for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(t) * o.rx, 0, Math.sin(t) * o.rz)); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, 0.0055, 10, true), mat);
  m.position.set(o.x, o.y, o.z || 0); if (o.kol) m.rotation.z = (o.x < 0 ? -1 : 1) * 0.075; return m;
}

const sahneler = new Map();
function kur(kap) {
  if (kap.__o3) return kap.__o3;
  let gl; const tuval = document.createElement('canvas'); tuval.className = 'o3-tuval';
  try { gl = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { kap.classList.add('o3-yok'); return null; }
  gl.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); gl.outputColorSpace = THREE.SRGBColorSpace;
  const sahne = new THREE.Scene(); const kamera = new THREE.PerspectiveCamera(24, 1, 0.1, 20); kamera.position.set(0, 1.02, 4.6); kamera.lookAt(0, 0.92, 0);
  sahne.add(new THREE.HemisphereLight(0xffffff, 0x8a8a90, 1.6));
  const gun = new THREE.DirectionalLight(0xffffff, 1.5); gun.position.set(1.6, 2.6, 2.4); sahne.add(gun);
  const arka = new THREE.DirectionalLight(0xbfc8ff, 0.55); arka.position.set(-2, 1.4, -2); sahne.add(arka);
  const govdeMat = new THREE.MeshStandardMaterial({ color: RENK.gun.govde, roughness: 0.78, metalness: 0 });
  const tutucu = new THREE.Group(); sahne.add(tutucu); tutucu.add(manken(govdeMat));
  // zemin gölgesi: yumuşak leke
  const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gx = gc.getContext('2d'); const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,0.28)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
  const golge = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false })); golge.rotation.x = -Math.PI / 2; golge.position.y = 0.002; sahne.add(golge);
  const halkalar = {}; for (const k of Object.keys(OLCU)) { const m = new THREE.MeshBasicMaterial({ color: RENK.gun.halka, transparent: true, opacity: 1 }); halkalar[k] = halka(OLCU[k], m); tutucu.add(halkalar[k]); }
  const etiket = kap.querySelector('.o3-etiket');
  const d = { gl, tuval, kap, aci: 0.35, hedef: 0.35, surukle: null, gorunur: true, istek: 0, sec: '' };
  const tema = () => { const t = document.body.classList.contains('gece') ? RENK.gece : RENK.gun; govdeMat.color.setHex(t.govde); for (const k in halkalar) { const s = k === d.sec; halkalar[k].material.color.setHex(s ? t.halka : t.sonuk); halkalar[k].material.opacity = s ? 1 : 0.32; halkalar[k].scale.setScalar(s ? 1.035 : 1); } };
  const boyutla = () => { const w = kap.clientWidth || 300, h = kap.clientHeight || 380; gl.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix(); };
  const ciz = () => {
    d.istek = 0; if (!d.gorunur || !kap.isConnected) return;
    if (!d.surukle) { const f = d.hedef - d.aci; d.aci += Math.abs(f) < 0.002 || azHareket() ? f : f * 0.14; }
    tutucu.rotation.y = d.aci; gl.render(sahne, kamera);
    // seçili halkanın dış ucuna etiket: figürün ekrana göre daha boş yanına
    if (etiket && d.sec && OLCU[d.sec]) {
      const o = OLCU[d.sec]; const v = new THREE.Vector3(o.x + (o.x <= 0 ? -o.rx : o.rx), o.y, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), d.aci).project(kamera);
      const w = kap.clientWidth, h = kap.clientHeight; const px = (v.x * 0.5 + 0.5) * w, py = (-v.y * 0.5 + 0.5) * h; const sol = px < w / 2;
      etiket.style.transform = 'translate(' + Math.round(sol ? Math.max(8, px - 14) : Math.min(w - 8, px + 14)) + 'px,' + Math.round(py) + 'px) translate(' + (sol ? '-100%' : '0') + ',-50%)'; etiket.classList.add('acik');
    }
    if (!d.surukle && Math.abs(d.hedef - d.aci) > 0.002) iste();
  };
  const iste = () => { if (!d.istek) d.istek = requestAnimationFrame(ciz); };
  d.sec = kap.dataset.o3Sec || 'bel'; d.hedef = d.aci = (OLCU[d.sec] || {}).aci || 0.35; if (etiket) etiket.textContent = kap.dataset.o3Ad || '';
  d.secim = (k, ad) => { if (!OLCU[k]) return; d.sec = k; d.hedef = OLCU[k].aci; if (etiket) etiket.textContent = ad || ''; tema(); iste(); };
  // sürükleyerek döndür (yatay); dikey kaydırma sayfaya kalır
  tuval.style.touchAction = 'pan-y';
  tuval.addEventListener('pointerdown', (e) => { d.surukle = { x: e.clientX, a: d.aci }; tuval.setPointerCapture(e.pointerId); });
  tuval.addEventListener('pointermove', (e) => { if (!d.surukle) return; d.aci = d.surukle.a + (e.clientX - d.surukle.x) * 0.012; d.hedef = d.aci; iste(); });
  const birak = () => { d.surukle = null; };
  tuval.addEventListener('pointerup', birak); tuval.addEventListener('pointercancel', birak);
  kap.insertBefore(tuval, kap.firstChild); boyutla(); tema(); kap.classList.add('o3-hazir');
  new ResizeObserver(() => { boyutla(); iste(); }).observe(kap);
  new IntersectionObserver((l) => { d.gorunur = l[0].isIntersecting; if (d.gorunur) iste(); }).observe(kap);
  new MutationObserver(() => { tema(); iste(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  // tanışma: yarım tur dönerek gelir
  if (!azHareket()) { d.aci = d.hedef - 1.2; }
  iste(); kap.__o3 = d; sahneler.set(kap, d); return d;
}

let gozcu = null;
export function basla() {
  const tara = () => document.querySelectorAll('.o3[data-o3]').forEach((k) => { const d = kur(k); if (d && k.dataset.o3Sec && k.dataset.o3Sec !== d.sec) d.secim(k.dataset.o3Sec, k.dataset.o3Ad); });
  tara();
  if (!gozcu) { gozcu = new MutationObserver(tara); gozcu.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-o3-sec'] }); }
  // ekrandan çıkan sahneler bırakılır (WebGL bağlamı sınırlı)
  for (const [k, d] of sahneler) if (!k.isConnected) { d.gl.dispose(); sahneler.delete(k); }
}
