/* COMEBACK. — kamerayla tekrar sayma (deneme)
   Görüntü telefonda işlenir: hiçbir kare kaydedilmez, saklanmaz, sunucuya gitmez.
   Model: MediaPipe Pose Landmarker Lite (uygulamanın içinde, internetten indirilmez).
   Sayma: hareketi tanımaya gerek yok; her hareket için tek eklem açısı izlenir,
   iki eşik + histerezis ile aşağı → yukarı geçişi bir tekrar sayılır. */

const NOKTA = { burun: 0, lOmuz: 11, rOmuz: 12, lDirsek: 13, rDirsek: 14, lBilek: 15, rBilek: 16, lKalca: 23, rKalca: 24, lDiz: 25, rDiz: 26, lAyak: 27, rAyak: 28 };

// eşikler başlangıç değeri; denemede gerçek çekimlerle ayarlanır
export const HAREKET = {
  squat: { ad: 'Squat', eklem: [['lKalca', 'lDiz', 'lAyak'], ['rKalca', 'rDiz', 'rAyak']], birlestir: 'ort', asagi: 100, yukari: 160, gerek: ['lOmuz', 'rOmuz', 'lKalca', 'rKalca', 'lDiz', 'rDiz', 'lAyak', 'rAyak'], ipucu: 'Telefonu bel hizasına, karşına koy. Tüm vücudun görünsün.' },
  sinav: { ad: 'Şınav', eklem: [['lOmuz', 'lDirsek', 'lBilek'], ['rOmuz', 'rDirsek', 'rBilek']], birlestir: 'iyi', asagi: 95, yukari: 155, gerek: ['lOmuz', 'lDirsek', 'lBilek', 'lKalca'], gerekYa: ['rOmuz', 'rDirsek', 'rBilek', 'rKalca'], ipucu: 'Telefonu yere, yanına koy. Yandan görünsün: omuz, dirsek, bilek, kalça.' },
  curl: { ad: 'Dambıl curl', eklem: [['lOmuz', 'lDirsek', 'lBilek'], ['rOmuz', 'rDirsek', 'rBilek']], birlestir: 'min', asagi: 60, yukari: 150, gerek: ['lOmuz', 'rOmuz', 'lDirsek', 'rDirsek', 'lBilek', 'rBilek'], ipucu: 'Telefonu göğüs hizasına, karşına koy. Belden yukarısı görünsün.' }
};

const GORUNUR = 0.5; // nokta görünürlük eşiği
const MIN_TEKRAR_MS = 450; // bundan kısa aşağı-yukarı geçiş tekrar sayılmaz (titreme)

function aci(a, b, c, en) {
  // görüntü oranı düzeltmesi: x normalize, y normalize; x'i en/boy oranıyla çarp
  const abx = (a.x - b.x) * en, aby = a.y - b.y, cbx = (c.x - b.x) * en, cby = c.y - b.y;
  const d = Math.atan2(aby, abx) - Math.atan2(cby, cbx);
  let g = Math.abs(d * 180 / Math.PI); if (g > 180) g = 360 - g; return g;
}
const gor = (p) => p && (p.visibility == null ? 1 : p.visibility);

export class Sayac {
  constructor(tur) { this.ayar(tur); }
  ayar(tur) {
    this.tur = tur; this.h = HAREKET[tur]; this.sayi = 0; this.durum = 'bekle'; this.aciY = null; this.altZaman = 0; this.sonTekrar = 0; this.enAz = 999; this.hazir = false;
  }
  sifirla() { this.ayar(this.tur); }
  // bir karenin noktaları → { sayi, yeni, aci, hazir, durum }
  isle(lm, en, t) {
    const h = this.h; const P = (ad) => lm[NOKTA[ad]];
    const tamam = (l) => l.every((ad) => { const p = P(ad); return gor(p) >= GORUNUR && p.x > -0.02 && p.x < 1.02 && p.y > -0.02 && p.y < 1.02; });
    this.hazir = tamam(h.gerek) || (h.gerekYa ? tamam(h.gerekYa) : false);
    const acilar = h.eklem.map((u) => { const [a, b, c] = u.map(P); const v = Math.min(gor(a), gor(b), gor(c)); return v >= GORUNUR ? { g: aci(a, b, c, en), v } : null; }).filter(Boolean);
    if (!acilar.length) return { sayi: this.sayi, yeni: false, aci: null, hazir: this.hazir, durum: this.durum };
    let g;
    if (h.birlestir === 'min') g = Math.min.apply(null, acilar.map((x) => x.g));
    else if (h.birlestir === 'iyi') g = acilar.reduce((a, x) => (x.v > a.v ? x : a)).g;
    else g = acilar.reduce((a, x) => a + x.g, 0) / acilar.length;
    // yumuşatma
    this.aciY = this.aciY == null ? g : this.aciY * 0.45 + g * 0.55;
    const y = this.aciY; let yeni = false;
    if (this.durum === 'bekle') { if (y > h.yukari && this.hazir) this.durum = 'ust'; }
    else if (this.durum === 'ust') { if (y < h.asagi) { this.durum = 'alt'; this.altZaman = t; this.enAz = y; } }
    else if (this.durum === 'alt') {
      this.enAz = Math.min(this.enAz, y);
      if (y > h.yukari) { if (t - this.altZaman >= MIN_TEKRAR_MS * 0.4 && t - this.sonTekrar >= MIN_TEKRAR_MS) { this.sayi++; yeni = true; this.sonTekrar = t; } this.durum = 'ust'; }
    }
    return { sayi: this.sayi, yeni, aci: y, hazir: this.hazir, durum: this.durum };
  }
}

// çizgi figür: kobalt kafa, kobalt çizgiler; görünmeyen noktalar çizilmez
const BAG = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];
export function ciz(ctx, lm, w, h, ayna, hazir) {
  ctx.clearRect(0, 0, w, h); if (!lm) return;
  const X = (p) => (ayna ? 1 - p.x : p.x) * w, Y = (p) => p.y * h;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = hazir ? '#4A63FF' : 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(3, w / 90);
  BAG.forEach(([a, b]) => { const p = lm[a], q = lm[b]; if (gor(p) < GORUNUR || gor(q) < GORUNUR) return; ctx.beginPath(); ctx.moveTo(X(p), Y(p)); ctx.lineTo(X(q), Y(q)); ctx.stroke(); });
  const bas = lm[0]; if (gor(bas) >= GORUNUR) { ctx.fillStyle = hazir ? '#4A63FF' : 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(X(bas), Y(bas), Math.max(8, w / 34), 0, Math.PI * 2); ctx.fill(); }
}

// model: önce GPU, olmazsa CPU
let modelSoz = null;
export function modelYukle(kok) {
  if (modelSoz) return modelSoz;
  modelSoz = (async () => {
    const v = await import(kok + 'vision_bundle.mjs');
    const fs = await v.FilesetResolver.forVisionTasks(kok.replace(/\/$/, ''));
    const kur = (delegate) => v.PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: kok + 'pose_landmarker_lite.task', delegate }, runningMode: 'VIDEO', numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
    try { return { lm: await kur('GPU'), islemci: 'GPU' }; } catch (e) { return { lm: await kur('CPU'), islemci: 'CPU' }; }
  })();
  modelSoz.catch(() => { modelSoz = null; });
  return modelSoz;
}
