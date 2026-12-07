// COMEBACK. — Nokta hareket sahnesi (uygulamaya bağlama, 6 Aralık 2026).
// app.js hareket görselini <figure class="hg nk" data-nk="<hareket id>"> olarak yazar; bu modül görünen figürlere canlı Nokta'yı koyar.
// Motor: hareket motoru sohbetinin kontrol sayfası sürümü + Nokta yoldaş eki (kıyafet, renk, mekân, mutlu ifade, elde nesne). Bkz. ../OKU.md.
// 4 (7 Aralık): canlı katman (göz kırpma, nefes, ana göre ifade), animasyonlu yoldaş anları, mekânda Dreamina fotoğrafı (kamera sabit; sürükleme kapalı).
// Figür seçenekleri: data-nk-stil (JSON: kiyafet, ten, kafaRenk, elde, seffaf, yuk), data-nk-mekan, data-nk-ifade, data-nk-oda (mekân çerçevesi).
import { sahneKur, toplamSure, olcu, bedenSec, yukKademe } from './motor.js?v=5';
import { tarifler } from './hareketler.js?v=5';

bedenSec('nokta');
const T = tarifler(olcu());
const ENCOK = 3; // aynı anda açık en çok WebGL sahnesi (telefon)
const SAHNE = new Map(); // hareket id -> kayıt (canvas, motor, zaman); uygulama ekranı yeniden çizse de sahne ve zamanı sürer
const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
const temaAl = () => (document.body.classList.contains('gece') ? 'gece' : 'gunduz');
let tema = temaAl(), son = 0, calisiyor = false;
const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

export const varMi = (id) => !!T[id];

function kapat(k) { try { k.S.kapat(); } catch (e) { /* bağlam zaten gitmiş */ } k.c.remove(); SAHNE.delete(k.id); }

function yer(fig) {
  // görünmeyen eski sahnelerden en uzun süredir kullanılmayanı kapat
  if (SAHNE.size < ENCOK) return true;
  const aday = [...SAHNE.values()].filter((k) => !k.fig || !k.fig.isConnected || !k.gorunur).sort((a, b) => a.kullan - b.kullan)[0];
  if (!aday) return false;
  kapat(aday); return true;
}

const anahtar = (fig) => [fig.dataset.nk, fig.dataset.nkStil || '', fig.dataset.nkMekan || '', fig.dataset.nkIfade || ''].join('|');
// yük kademesi (Batu, 6 Aralık): uygulama son setin kilosunu (kg) verir; tür tariften çıkar (halter, dambıl, kettlebell, ağırlık kuleli makine, plakalı makine)
const yukTur = (H) => { const e = H.ekipman || []; if (e.includes('halter')) return 'halter'; if (e.includes('dambil') || e.includes('dambilTek')) return 'dambil'; if (e.includes('kettlebell')) return 'kettlebell'; if (e.includes('landmine') || (!H.kule && H.hteker)) return 'plakali'; if (H.kule) return 'makine'; return null; };
function secenek(fig, H) {
  let st = {}; try { st = JSON.parse(fig.dataset.nkStil || '{}') || {}; } catch (e) { st = {}; }
  const s = Object.assign({ yuk: 3, canli: true }, st); delete s.kg;
  if (st.kg > 0 && H) { const tur = yukTur(H); if (tur) s.yuk = yukKademe(st.kg, tur); }
  if (fig.dataset.nkMekan) { s.mekan = fig.dataset.nkMekan; s.kamera = [1, 0.3, 0.6]; s.doluluk = 0.5; }
  if (fig.dataset.nkIfade) s.ifade = fig.dataset.nkIfade;
  return s;
}
function kur(fig) {
  const id = fig.dataset.nk, H = T[id], ak = anahtar(fig);
  if (!H) { fig.classList.add('nk-yok'); return; }
  let k = SAHNE.get(ak);
  if (k) { if (k.fig !== fig) { k.fig = fig; fig.prepend(k.c); } fig.classList.add('nk-hazir'); k.kullan = performance.now(); return; }
  if (!yer(fig)) return;
  const c = document.createElement('canvas');
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Nokta, ' + (fig.dataset.nkAd || H.ad) + ' hareketini gösteriyor');
  const sec = secenek(fig, H);
  let S;
  try { S = sahneKur(c, tema, dpr(), sec); } catch (e) { fig.classList.add('nk-yok'); return; }
  // durağan poz (yoldaş anları: içme, kase, kutlama, oturma): bir kez çizilir, her karede yeniden çizilmez (pil)
  const sabit = H.adim.every((a) => !a.poz || !Object.keys(a.poz).length);
  k = { id: ak, c, S, H, sec, fig, sure: toplamSure(H), zaman: 0, w: 0, h: 0, gorunur: true, kullan: performance.now(), ciz: true, sabit };
  sec.yenile = () => { k.ciz = true; }; // mekân fotoğrafı yüklenince (azaltılmış harekette) bir kez daha çiz
  SAHNE.set(ak, k); fig.prepend(c); if (!S.foto) surukle(k); fig.classList.add('nk-hazir');
  if (!calisiyor) { calisiyor = true; requestAnimationFrame(dongu); }
}

// parmakla ya da fareyle yatay çevirme; dikey kaydırma sayfaya kalır
function surukle(k) {
  let bas = null;
  k.c.addEventListener('pointerdown', (e) => {
    const a = k.sec.kamera || k.H.kamera || [0.32, 0.36, 1], l = Math.hypot(a[0], a[1], a[2]) || 1;
    bas = { x: e.clientX, yaw: Math.atan2(a[0], a[2]), pitch: Math.asin(a[1] / l) }; try { k.c.setPointerCapture(e.pointerId); } catch (x) { /* yok */ }
  });
  k.c.addEventListener('pointermove', (e) => {
    if (!bas) return; const yaw = bas.yaw - (e.clientX - bas.x) * 0.009;
    k.sec.kamera = [Math.sin(yaw) * Math.cos(bas.pitch), Math.sin(bas.pitch), Math.cos(yaw) * Math.cos(bas.pitch)]; k.cevir = true; k.ciz = true;
  });
  const bit = () => { bas = null; };
  k.c.addEventListener('pointerup', bit); k.c.addEventListener('pointercancel', bit); k.c.addEventListener('lostpointercapture', bit);
}

function dongu(simdi) {
  const dt = Math.min(0.1, (simdi - son) / 1000 || 0); son = simdi;
  if (temaAl() !== tema) { tema = temaAl(); for (const k of [...SAHNE.values()]) { const f = k.fig; kapat(k); if (f && f.isConnected) { f.classList.remove('nk-hazir'); gozcu.unobserve(f); gozcu.observe(f); } } }
  let acik = 0;
  if (!document.hidden) for (const k of SAHNE.values()) {
    if (!k.fig || !k.fig.isConnected || !k.gorunur) continue; acik++;
    const w = Math.round(k.fig.clientWidth), h = Math.round(k.fig.clientHeight);
    if (w > 2 && h > 2 && (w !== k.w || h !== k.h)) { k.w = w; k.h = h; k.S.boyut(w, h); k.cevir = true; k.ciz = true; }
    if (k.cevir) { k.S.cercevele(k.H); k.cevir = false; }
    if (azHareket.matches || k.sabit) { if (k.ciz) { k.S.ciz(k.H, k.H.nefes ? 0.3 : k.sure * 0.45); k.ciz = false; } continue; }
    k.zaman += dt; k.S.ciz(k.H, k.zaman);
  }
  if (SAHNE.size) requestAnimationFrame(dongu); else calisiyor = false;
  if (!acik) son = simdi;
}

const gozcu = new IntersectionObserver((l) => {
  for (const e of l) {
    const fig = e.target; if (!fig.isConnected) { gozcu.unobserve(fig); continue; }
    if (e.isIntersecting) kur(fig);
    const k = SAHNE.get(anahtar(fig)); if (k && k.fig === fig) k.gorunur = e.isIntersecting;
  }
}, { rootMargin: '160px 0px' });

function tara(kok) {
  (kok.querySelectorAll ? kok.querySelectorAll('figure[data-nk]:not([data-nk-izle])') : []).forEach((f) => { f.dataset.nkIzle = '1'; gozcu.observe(f); });
}

export function basla() {
  tara(document);
  new MutationObserver((l) => {
    for (const m of l) {
      for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches && n.matches('figure[data-nk]') && !n.dataset.nkIzle) { n.dataset.nkIzle = '1'; gozcu.observe(n); } else tara(n); }
      for (const n of m.removedNodes) if (n.nodeType === 1) (n.matches && n.matches('figure[data-nk]') ? [n] : n.querySelectorAll ? n.querySelectorAll('figure[data-nk]') : []).forEach((f) => gozcu.unobserve(f));
    }
  })
    .observe(document.body, { childList: true, subtree: true });
}
