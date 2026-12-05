/* COMEBACK. — kamerayla tekrar sayma (deneme)
   Görüntü telefonda işlenir: hiçbir kare kaydedilmez, saklanmaz, sunucuya gitmez.
   Model: MediaPipe Pose Landmarker Lite (uygulamanın içinde, internetten indirilmez).
   Sayma: hareketi tanımaya gerek yok; her hareket için bir ölçü (eklem açısı) izlenir,
   iki eşik + histerezis ile aşağı → yukarı geçiş bir tekrar sayılır.
   Yarım tekrar sayılmaz: inip eşiğe varmadan dönülürse "yarim" olayı çıkar (sesli uyarı için). */

const N = { burun: 0, lOmuz: 11, rOmuz: 12, lDirsek: 13, rDirsek: 14, lBilek: 15, rBilek: 16, lKalca: 23, rKalca: 24, lDiz: 25, rDiz: 26, lAyak: 27, rAyak: 28 };

// Ölçü 180'e yakınken "açık" (ayakta, kol aşağıda), küçüldükçe hareketin zor ucuna gidilir.
// Lateral raise gibi açının büyüdüğü hareketlerde ölçü 180 − açı alınır; böylece hepsi aynı makineyle sayılır.
// asagi: bu değerin altı tam tekrar · yukari: bu değerin üstü başlangıç/bitiş · yarim: buraya inip asagi'ya varmadan dönmek yarım tekrar
export const HAREKET = {
  squat: { ad: 'Squat', taraf: false, asagi: 130, yukari: 160, yarim: 150, uyari: 'Daha derin.',
    gerek: ['lKalca', 'rKalca', 'lDiz', 'rDiz', 'lAyak', 'rAyak'], ipucu: 'Telefonu bel hizasına koy; karşından ya da yandan. Tüm vücudun görünsün.' },
  sinav: { ad: 'Şınav', taraf: false, asagi: 115, yukari: 145, yarim: 135, uyari: 'Daha aşağı.',
    gerek: ['lOmuz', 'lDirsek', 'lBilek', 'lKalca'], gerekYa: ['rOmuz', 'rDirsek', 'rBilek', 'rKalca'], ipucu: 'Telefonu yere, yanına koy. Yandan görünsün: omuz, dirsek, bilek, kalça.' },
  curl: { ad: 'Dambıl curl', taraf: true, asagi: 70, yukari: 145, yarim: 115, uyari: 'Sonuna kadar kaldır.',
    kol: { l: ['lOmuz', 'lDirsek', 'lBilek'], r: ['rOmuz', 'rDirsek', 'rBilek'] }, ters: false,
    gerek: ['lOmuz', 'rOmuz', 'lDirsek', 'rDirsek', 'lBilek', 'rBilek'], ipucu: 'Telefonu göğüs hizasına, karşına koy. Belden yukarısı görünsün.' },
  lateral: { ad: 'Lateral raise', taraf: true, asagi: 110, yukari: 145, yarim: 130, uyari: 'Omuz hizasına kadar.',
    kol: { l: ['lKalca', 'lOmuz', 'lDirsek'], r: ['rKalca', 'rOmuz', 'rDirsek'] }, ters: true,
    gerek: ['lOmuz', 'rOmuz', 'lDirsek', 'rDirsek', 'lKalca', 'rKalca'], ipucu: 'Telefonu göğüs hizasına, karşına koy. Belden yukarısı görünsün.' }
};

const GORUNUR = 0.5;
const MIN_TEKRAR_MS = 280; // iki tekrar arası en az (titreme çift saymasın; hızlı tekrar kaçmasın)

function aci(a, b, c, en) {
  const abx = (a.x - b.x) * en, aby = a.y - b.y, cbx = (c.x - b.x) * en, cby = c.y - b.y;
  let g = Math.abs((Math.atan2(aby, abx) - Math.atan2(cby, cbx)) * 180 / Math.PI); if (g > 180) g = 360 - g; return g;
}
const gor = (p) => p && (p.visibility == null ? 1 : p.visibility);

// tek ölçü için durum makinesi
class Makine {
  constructor(h) { this.h = h; this.sayi = 0; this.yarimSayi = 0; this.durum = 'bekle'; this.y = null; this.enAz = 999; this.sonTekrar = -1e9; }
  isle(g, t, hazir) {
    const h = this.h; this.y = this.y == null ? g : this.y * 0.3 + g * 0.7; const y = this.y; const o = { yeni: false, yarim: false };
    if (this.durum === 'bekle') { if (y > h.yukari && hazir) this.durum = 'ust'; return o; }
    if (this.durum === 'ust') { if (y < h.yarim) { this.durum = 'iniyor'; this.enAz = y; } return o; }
    this.enAz = Math.min(this.enAz, y);
    if (this.durum === 'iniyor' && y < h.asagi) this.durum = 'alt';
    if (y > h.yukari) {
      if (this.durum === 'alt') { if (t - this.sonTekrar >= MIN_TEKRAR_MS) { this.sayi++; o.yeni = true; this.sonTekrar = t; } }
      else { this.yarimSayi++; o.yarim = true; }
      this.durum = 'ust';
    }
    return o;
  }
}

export class Sayac {
  constructor(tur, mod) { this.ayar(tur, mod); }
  ayar(tur, mod) {
    this.tur = tur; this.h = HAREKET[tur]; this.mod = this.h.taraf && mod === 'ayri' ? 'ayri' : 'birlikte';
    this.m = this.mod === 'ayri' ? { l: new Makine(this.h), r: new Makine(this.h) } : { t: new Makine(this.h) };
    this.hazir = false; this.squatL = 0;
  }
  sifirla() { this.ayar(this.tur, this.mod); }
  get sayi() { return Object.values(this.m).reduce((a, x) => a + x.sayi, 0); }
  get yarim() { return Object.values(this.m).reduce((a, x) => a + x.yarimSayi, 0); }
  get taraflar() { return this.mod === 'ayri' ? { l: this.m.l.sayi, r: this.m.r.sayi } : null; }
  get durum() { return Object.values(this.m).map((x) => x.durum).join('/'); }
  // bir karenin noktaları → { yeni, yarim, olcu, hazir }
  isle(lm, en, t) {
    const h = this.h; const P = (ad) => lm[N[ad]];
    const tamam = (l) => l.every((ad) => { const p = P(ad); return gor(p) >= GORUNUR && p.x > -0.02 && p.x < 1.02 && p.y > -0.02 && p.y < 1.02; });
    this.hazir = tamam(h.gerek) || (h.gerekYa ? tamam(h.gerekYa) : false);
    const ucluAci = (u) => { const [a, b, c] = u.map(P); return Math.min(gor(a), gor(b), gor(c)) >= GORUNUR ? aci(a, b, c, en) : null; };
    const olc = (u) => { const g = ucluAci(u); return g == null ? null : h.ters ? 180 - g : g; };
    const sonuc = { yeni: false, yarim: false, olcu: null, hazir: this.hazir };
    const isleM = (m, g, taraf) => { if (g == null) return; const o = m.isle(g, t, this.hazir); if (o.yeni && taraf) sonuc.taraf = taraf; sonuc.yeni = sonuc.yeni || o.yeni; sonuc.yarim = sonuc.yarim || o.yarim; };
    if (this.tur === 'squat') {
      // iki ölçünün derin olanı: 2B diz açısı (yandan iyi) ve kalçanın dize göre inişi (karşıdan iyi).
      // iniş: ayakta ölçülen kalça–diz dikey mesafesine göre; 1 = ayakta, 0 = kalça diz hizasında → 90 + 90 × oran
      const yan = ['l', 'r'].map((s) => { const k = P(s + 'Kalca'), d = P(s + 'Diz'); return Math.min(gor(k), gor(d)) >= GORUNUR ? d.y - k.y : null; }).filter((x) => x != null);
      const dizler = [ucluAci(['lKalca', 'lDiz', 'lAyak']), ucluAci(['rKalca', 'rDiz', 'rAyak'])].filter((x) => x != null);
      if (!yan.length && !dizler.length) return sonuc;
      let g = dizler.length ? dizler.reduce((a, x) => a + x, 0) / dizler.length : 180;
      if (yan.length) {
        const v = yan.reduce((a, x) => a + x, 0) / yan.length; const M = this.m.t;
        if (M.durum === 'bekle' || M.durum === 'ust') this.squatL = Math.max(this.squatL * 0.995, v);
        if (this.squatL > 0.03) g = Math.min(g, 90 + 90 * Math.max(0, Math.min(1, v / this.squatL)));
      }
      sonuc.olcu = g; isleM(this.m.t, g); return sonuc;
    }
    if (this.h.kol) {
      const gl = olc(h.kol.l), gr = olc(h.kol.r);
      if (this.mod === 'ayri') { isleM(this.m.l, gl, 'l'); isleM(this.m.r, gr, 'r'); const l = [gl, gr].filter((x) => x != null); sonuc.olcu = l.length ? Math.min.apply(null, l) : null; return sonuc; }
      const l = [gl, gr].filter((x) => x != null); if (!l.length) return sonuc;
      sonuc.olcu = Math.min.apply(null, l); isleM(this.m.t, sonuc.olcu); return sonuc;
    }
    // şınav: en iyi görünen dirsek
    const k = [['lOmuz', 'lDirsek', 'lBilek'], ['rOmuz', 'rDirsek', 'rBilek']].map((u) => { const g = ucluAci(u); return g == null ? null : { g, v: Math.min.apply(null, u.map((a) => gor(P(a)))) }; }).filter(Boolean);
    if (!k.length) return sonuc;
    sonuc.olcu = k.reduce((a, x) => (x.v > a.v ? x : a)).g; isleM(this.m.t, sonuc.olcu); return sonuc;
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
    const v = await import(kok + 'vision_bundle.js');
    const fs = await v.FilesetResolver.forVisionTasks(kok.replace(/\/$/, ''));
    const kur = (delegate) => v.PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: kok + 'pose_landmarker_lite.task', delegate }, runningMode: 'VIDEO', numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
    try { return { lm: await kur('GPU'), islemci: 'GPU' }; } catch (e) { return { lm: await kur('CPU'), islemci: 'CPU' }; }
  })();
  modelSoz.catch(() => { modelSoz = null; });
  return modelSoz;
}
