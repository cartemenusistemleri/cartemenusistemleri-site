// COMEBACK. — Nokta hareket sahnesi (uygulamaya bağlama, 6 Aralık 2026).
// app.js hareket görselini <figure class="hg nk" data-nk="<hareket id>"> olarak yazar; bu modül görünen figürlere canlı Nokta'yı koyar.
// Motor: hareket motoru sohbetinin kontrol sayfası sürümü + Nokta yoldaş eki (kıyafet, renk, mekân, mutlu ifade, elde nesne). Bkz. ../OKU.md.
// 4 (7 Aralık): canlı katman (göz kırpma, nefes, ana göre ifade), animasyonlu yoldaş anları, mekânda Dreamina fotoğrafı (kamera sabit; sürükleme kapalı).
// Figür seçenekleri: data-nk-stil (JSON: kiyafet, ten, kafaRenk, elde, seffaf, yuk), data-nk-mekan, data-nk-ifade, data-nk-oda (mekân çerçevesi).
// 8 Aralık: Nokta'nın salonu. data-nk-yonet ('kart' ana sayfa kartı | 'oda' Nokta'nın sayfası) olan figürde Nokta boş durmaz: yönetmen aşağıda.
import { sahneKur, toplamSure, olcu, bedenSec, yukKademe } from './motor.js?v=10';
import { tarifler } from './hareketler.js?v=10';

bedenSec('nokta');
const T = tarifler(olcu());
const ENCOK = 3; // aynı anda açık en çok WebGL sahnesi (telefon)
const SAHNE = new Map(); // hareket id -> kayıt (canvas, motor, zaman); uygulama ekranı yeniden çizse de sahne ve zamanı sürer
const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
const temaAl = () => (document.body.classList.contains('gece') ? 'gece' : 'gunduz');
let tema = temaAl(), son = 0, calisiyor = false;
const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

export const varMi = (id) => !!T[id];

function kapat(k) { try { k.S.kapat(); } catch (e) { /* bağlam zaten gitmiş */ } k.c.remove(); if (k.iz) k.iz.remove(); SAHNE.delete(k.id); }

function yer(fig) {
  // görünmeyen eski sahnelerden en uzun süredir kullanılmayanı kapat
  if (SAHNE.size < ENCOK) return true;
  const aday = [...SAHNE.values()].filter((k) => !k.fig || !k.fig.isConnected || !k.gorunur).sort((a, b) => a.kullan - b.kullan)[0];
  if (!aday) return false;
  kapat(aday); return true;
}

const anahtar = (fig) => [fig.dataset.nk, fig.dataset.nkStil || '', fig.dataset.nkMekan || '', fig.dataset.nkIfade || '', fig.dataset.nkYonet || ''].join('|');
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
// ---------- Nokta'nın salonu (8 Aralık 2026) ----------
// Batu: "nokta boş durmasın, sürekli hareketler yapsın … noktanın odasına büyük bir salon kuralım bütün hareketleri yapabileceği … nokta isterse gezsin orayı hareketleri yapsın sürekli".
// Yönetmen: Nokta bir yerde bir hareketi birkaç tekrar yapar, ara sıra su içer, shaker sallar ya da soluklanır, sonra odada başka bir yere yürür ve yeni harekete geçer.
// Kamera ve mekân fotoğrafı sabit; Nokta'yı ve ekipmanını taşıyan kök (motor: yer) odada yer değiştirir ve her hareket kendi en iyi görüş açısından görünsün diye döner.
// Ekipman değişirken eski kare üstte kalır ve yumuşakça silinir (geçiş tuvali .nk-iz). Azaltılmış harekette yönetmen çalışmaz (figürün kendi tarifi tek kare).
const BAG = ['squat', 'deadlift', 'db_ohp', 'curl', 'kb_swing', 'goblet', 'lateral', 'row', 'hammer', 'arnold', 'pushup', 'jumping_jack', 'mb_slam', 'rdl', 'bench', 'front_squat', 'kb_press', 'db_row'];
const EV = ['bw_squat', 'goblet', 'pushup', 'glute_bridge', 'rev_lunge', 'curl', 'crunch', 'jumping_jack', 'mountain_climber', 'burpee', 'birddog', 'db_ohp', 'kb_swing', 'squat_jump', 'plank', 'db_row', 'lateral', 'pike_pushup', 'shadow_box', 'deadbug'];
const PLAN = {
  // salon: serbest ağırlık, makine, kablo, kardiyo. Ana sayfa kartı küçük ve yakın çekim: uzun kuleli makineler ve büyük kardiyo aletleri yalnız Nokta'nın sayfasında.
  salon: { kart: BAG, oda: BAG.concat(['box_jump', 'lat', 'cable_row', 'facepull', 'legpress', 'hipthrust', 'rower', 'pec_deck', 'incline_db', 'dips', 'pullup', 'legext', 'cable_fly', 'treadmill', 'bike']) },
  ev: { kart: EV, oda: EV },
  park: { kart: ['jumping_jack', 'pushup', 'bw_squat', 'squat_jump', 'rev_lunge', 'burpee', 'shadow_box', 'mountain_climber', 'park_pushup', 'lateral_bound', 'pogo', 'plank', 'inverted_row'], oda: ['jumping_jack', 'pushup', 'bw_squat', 'squat_jump', 'rev_lunge', 'burpee', 'shadow_box', 'mountain_climber', 'park_pushup', 'lateral_bound', 'pogo', 'plank', 'inverted_row', 'pullup', 'dips', 'box_jump'] },
  studyo: { kart: EV.concat(['arnold', 'box_jump', 'mb_slam', 'kb_press', 'hammer']), oda: EV.concat(['arnold', 'box_jump', 'mb_slam', 'kb_press', 'hammer']) }
};
const MOLA = { kart: ['ic', 'shaker', 'bekle'], oda: ['ic', 'shaker', 'bekle', 'selam'] };
// duruş yerleri, kameraya göre: [sağa, kameraya doğru] (birim: metre gibi). Kart yakın çekim, yerler dar.
// panorama salonda (8 Aralık, geniş fotoğraf, kamera Nokta'yı izler) yerler salonun boyunca dağılır; sağ öndeki koşu bantlarından uzak durulur
const YERLER_PANO = { oda: [[0, 0], [-1.6, 0.15], [1.05, -0.2], [-0.8, -0.45], [0.7, 0.3], [-2.3, 0], [1.25, -0.55]], kart: [[0, 0], [-1.0, 0.1], [0.8, -0.1], [-0.5, -0.3], [0.5, 0.2], [-1.5, 0]] };
const OLCEK = { salon: 1, park: 1, studyo: 0.8, ev: 0.55 };
const YERLER = { kart: [[0, 0], [-0.14, 0.08], [0.14, -0.04], [0.03, 0.16], [-0.06, -0.14]], oda: [[0, 0], [-0.55, 0.15], [0.55, -0.1], [-0.3, -0.45], [0.35, 0.35], [0.1, -0.5]] };
const KAM = [1, 0.3, 0.6]; // mekân kamerası (secenek ile aynı yön)
const cuz = Math.hypot(KAM[0], KAM[2]), ON = [KAM[0] / cuz, KAM[2] / cuz], SAG = [KAM[2] / cuz, -KAM[0] / cuz];
const azi = (v) => Math.atan2(v[0], v[2]);
const hareketDon = (H) => azi(KAM) - azi(H.kamera || [0.32, 0.36, 1]); // kök dönüşü: kamera tarifin kendi bakış açısından görsün
const karistir = (l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const YURU = new Map();
function yuruAl(n, bk) { const a = n + '|' + bk; if (!YURU.has(a)) YURU.set(a, T.yuruYap(n, bk)); return YURU.get(a); }
function yonetmen(k, mod, mekan, esya) {
  const P = PLAN[mekan] || PLAN.salon, liste = P[mod].filter((id) => T[id]), mola = MOLA[mod].filter((id) => T[id]);
  const ol = k.S.pan ? (OLCEK[mekan] || 1) : 1; // panoramada mekânın boş zeminine göre yayılım
  const NOK = (k.S.pan ? YERLER_PANO : YERLER)[mod].map(([a, b]) => [a * ol * SAG[0] + b * ON[0], a * ol * SAG[1] + b * ON[1]]), D = T.yuruYap ? T.yuruYap(1).son[0] : 0;
  let torba = [], son = null, ni = 0, yer = NOK[0], say = 0;
  const siradaki = () => { if (!torba.length) { torba = karistir(liste); if (torba[0] === son && torba.length > 1) torba.push(torba.shift()); } return (son = torba.shift()); };
  function* akis() {
    for (;;) {
      const H = T[siradaki()], s = toplamSure(H), tekrar = Math.max(2, Math.min(12, Math.round(8.5 / s)));
      yield { H, sure: tekrar * s, yer, don: hareketDon(H) }; say++;
      if (say % 3 === 0 || Math.random() < 0.12) { const id = mola[Math.floor(Math.random() * mola.length)], M = T[id];
        yield { H: M, sure: toplamSure(M), yer, don: hareketDon(M), elde: id === 'ic' ? esya.su : id === 'shaker' ? esya.takviye : null }; }
      if (!D) continue;
      // odada başka bir yere yürü: yön, adım sayısı; baş izleyene dönük
      let yeni = ni; while (NOK.length > 1 && yeni === ni) yeni = Math.floor(Math.random() * NOK.length); ni = yeni;
      const Q = NOK[ni], ux = Q[0] - yer[0], uz = Q[1] - yer[1], uz_ = Math.hypot(ux, uz); if (uz_ < 0.12) continue;
      const don = Math.atan2(-uz, ux), n = Math.max(1, Math.round(uz_ / D));
      const cx = KAM[0] * Math.cos(don) - KAM[2] * Math.sin(don), cz = KAM[0] * Math.sin(don) + KAM[2] * Math.cos(don);
      const bk = Math.round(Math.max(-60, Math.min(60, Math.atan2(cz, cx) * 180 / Math.PI)) / 10) * 10, W = yuruAl(n, bk);
      yield { H: W, sure: toplamSure(W), yer, don };
      yer = [yer[0] + Math.cos(don) * W.son[0], yer[1] - Math.sin(don) * W.son[0]];
    }
  }
  const g = akis(); let faz = null, t = 0;
  const uygula = () => { k.H = faz.H; k.sec.elde = faz.elde || null; k.S.yer(faz.yer[0], faz.yer[1], faz.don); };
  faz = g.next().value; uygula();
  return {
    adim(dt) { t += dt; if (t >= faz.sure) { gecis(k); t = 0; faz = g.next().value; uygula(); } k.zaman = t; }
  };
}
// kamera Nokta'yı izler (panorama): pencere Nokta'nın tam karedeki yerine yumuşakça kayar. Elle kaydırınca 2,6 sn bekler, sonra Nokta'ya döner.
function takip(k, dt) {
  const n = k.S.noktaKare(); if (!n) return;
  if (k.elle) { if (performance.now() - k.elle < 2600) return; k.elle = 0; }
  const P = k.S.pan(), cy = k.kisit ? n[1] - 0.085 : null; // kartta pencere dikeyde de izler (yakın çekim; zıplarken baş kesilmesin)
  if (k.panIlk) { k.panIlk = false; k.S.pan(n[0], cy); return; }
  const a = 1 - Math.exp(-dt * 2.2); k.S.pan(P.cx + (n[0] - P.cx) * a, cy == null ? null : P.cy + (cy - P.cy) * a);
}
function panSurukle(k) {
  let bas = null;
  k.c.addEventListener('pointerdown', (e) => { const P = k.S.pan(); bas = { x: e.clientX, cx: P.cx, w: k.c.clientWidth || 1, ww: P.ww }; k.elle = performance.now(); try { k.c.setPointerCapture(e.pointerId); } catch (x) { /* yok */ } });
  k.c.addEventListener('pointermove', (e) => { if (!bas) return; k.S.pan(bas.cx - (e.clientX - bas.x) / bas.w * bas.ww); k.elle = performance.now(); });
  const bit = () => { bas = null; if (k.elle) k.elle = performance.now(); };
  k.c.addEventListener('pointerup', bit); k.c.addEventListener('pointercancel', bit); k.c.addEventListener('lostpointercapture', bit);
}
// geçiş: son kare üst tuvale kopyalanır, yenisi altta çizilirken üstteki yumuşakça silinir (ekipman belirir ya da kaybolur, Nokta yer değiştirir)
function gecis(k) {
  const o = k.iz; if (!o || !k.c.width || azHareket.matches) return;
  if (o.width !== k.c.width || o.height !== k.c.height) { o.width = k.c.width; o.height = k.c.height; }
  const g = o.getContext('2d'); g.clearRect(0, 0, o.width, o.height); try { g.drawImage(k.c, 0, 0); } catch (e) { return; }
  o.style.transition = 'none'; o.style.opacity = '1'; void o.offsetWidth; o.style.transition = ''; o.style.opacity = '0';
}

function kur(fig) {
  const id = fig.dataset.nk, H = T[id], ak = anahtar(fig);
  if (!H) { fig.classList.add('nk-yok'); return; }
  let k = SAHNE.get(ak);
  if (k) { if (k.fig !== fig) { k.fig = fig; fig.prepend(k.c); if (k.iz) k.c.after(k.iz); } fig.classList.add('nk-hazir'); k.kullan = performance.now(); return; }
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
  // yönetmen: yalnız mekânda (sabit kamera, fotoğraf) ve hareket azaltılmamışsa
  const ym = fig.dataset.nkYonet;
  if (ym && S.foto && T.yuruYap && !azHareket.matches) {
    let esya = {}; try { esya = JSON.parse(fig.dataset.nkEsya || '{}') || {}; } catch (e) { esya = {}; }
    k.iz = document.createElement('canvas'); k.iz.className = 'nk-iz'; k.iz.setAttribute('aria-hidden', 'true'); k.kisit = ym === 'kart';
    k.yon = yonetmen(k, ym === 'kart' ? 'kart' : 'oda', fig.dataset.nkMekan, esya); k.sabit = false; k.bir = 1;
    if (S.pan) { k.panIlk = true; if (ym !== 'kart') panSurukle(k); } // kartta dokunuş Nokta'nın sayfasını açar, sürükleme yok
    c.setAttribute('aria-label', 'Nokta salonda hareket yapıyor');
  }
  SAHNE.set(ak, k); fig.prepend(c); if (k.iz) c.after(k.iz); if (!S.foto) surukle(k); fig.classList.add('nk-hazir');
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
    if (k.yon) { k.yon.adim(dt); if (k.S.pan) takip(k, dt); if (k.kisit) { k.bir += dt; if (k.bir < 1 / 30) continue; k.bir = 0; } k.S.ciz(k.H, k.zaman); continue; } // salon: ana sayfa kartı saniyede 30 kare (pil)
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
