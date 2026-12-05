// Hareket tarifleri, iskelet ölçüsünden türetilir: aynı tarif hem gerçek insan oranında hem Nokta'nın kısa oranında çalışır.
// Asıl motordaki (hareketler0.js) sayılar, L0 ölçüleriyle bu formüllerden çıkar.
const rad = (d) => d * Math.PI / 180, der = (r) => r * 180 / Math.PI;
const dongu = (ust, alt, inis, cikis, tepe = 0.35, dip = 0.2) => [{ poz: ust, sure: tepe, bekle: true }, { poz: ust, sure: inis }, { poz: alt, sure: dip, bekle: true }, { poz: alt, sure: cikis }];
export function tarifler({ L, R, KAFA, BOYUN, OMUZ }) {
  const bacak = L.uyluk + L.baldir, kol = L.pazu + L.onkol, gov = L.govde - OMUZ, kafaUz = OMUZ + BOYUN + 2 * KAFA, gd = R.govde[0];
  // şınav: gövde düz çizgi, ayak ucu yerde; üstte kol neredeyse düz, altta göğüs yere yakın
  const eUst = der(Math.asin((0.045 + kol * 0.975 - 0.15) / (bacak + gov))), eAlt = Math.max(6, der(Math.asin((KAFA * 1.12 - 0.15) / (bacak + gov + kafaUz - KAFA))));
  const sinav = (e) => ({ kalca: [bacak * Math.cos(rad(e)), 0.15 + bacak * Math.sin(rad(e))], govde: 90 - e, uyluk: e - 90, baldir: e - 90 });
  // bench: sehpa bacak boyuna göre alçalır
  const by = 0.2 + 0.24 * (bacak / 0.85), kY = by + gd - 0.015, omX = 0.1 - gov, tutus = L.omuzZ + (kol > 0.5 ? 0.22 : 0.15);
  const dur = { ayakSabit: [0, 0.09], ayakAci: 90, ayakAcik: 0.19, govde: 0, uyluk: 0, baldir: 0, dirsekAcik: 0.05, dirsekYon: [-1, 0.2] };
  const sark = ({ omuz }) => [omuz[0] + 0.03, omuz[1] - kol * 0.97, L.omuzZ + 0.07];
  const sabit = (ortak, ek) => Object.assign({ ekipman: [], kamera: [0.8, 0.14, 1], doluluk: 0.9, ortak, adim: [{ poz: {}, sure: 1, bekle: true }, { poz: {}, sure: 1 }] }, ek);
  return {
    squat: { ad: 'Back Squat', ekipman: ['halter'], kamera: [0.5, 0.26, 1],
      ortak: { ayakSabit: [0.02, 0.09], ayakAci: 90, ayakAcik: 0.16, dirsekYon: [-0.4, -1], kolIk: ({ kalca, t }) => { const u = L.govde - 0.06; const p = [kalca[0] + Math.sin(rad(t)) * u, kalca[1] + Math.cos(rad(t)) * u]; return [p[0] - Math.cos(rad(t)) * 0.08, p[1] + Math.sin(rad(t)) * 0.08, L.omuzZ + (kol > 0.5 ? 0.18 : 0.1)]; } },
      adim: dongu({ govde: 6, uyluk: 0, baldir: 0 }, { govde: 38, uyluk: 92, baldir: -36 }, 1.25, 1.0) },
    sinav: { ad: 'Push-up', ekipman: [],
      ortak: { ayakAci: 25, ayakAcik: 0.08, kolIk: [(bacak + gov) * Math.cos(rad(eUst)) + 0.005, 0.045, L.omuzZ + 0.09], dirsekYon: [-1, 0.35], dirsekAcik: 0.06, kafa: -6 },
      adim: dongu(sinav(eUst), sinav(eAlt), 1.0, 0.85) },
    curl: { ad: 'Dumbbell Curl', ekipman: ['dambil'],
      ortak: { ayakSabit: [0, 0.09], ayakAci: 90, ayakAcik: 0.13, govde: 2, uyluk: 0, baldir: 0, dirsekAcik: 0.04 },
      adim: dongu({ pazu: 3, onkol: 5 }, { pazu: -8, onkol: 148 }, 0.95, 1.15, 0.3, 0.25) },
    bench: { ad: 'Bench Press', ekipman: ['halter', 'bank'], bank: { x0: omX - kafaUz - 0.06, x1: 0.28, y: by }, kamera: [0.85, 0.6, 0.75],
      ortak: { kalca: [0.1, kY], govde: -90, kafa: 0, bakis: 30, bacakIk: [0.1 + bacak * 0.54, 0.09], dizYon: [0.3, 1], ayakAci: 90, ayakAcik: 0.2, dirsekYon: [0.15, -1], dirsekAcik: 0.07 },
      adim: dongu({ kolIk: [omX + 0.025, kY + kol * 0.893, tutus] }, { kolIk: [omX + 0.065, kY + gd + 0.035, tutus] }, 1.2, 0.95) },
    durus: sabit(Object.assign({ bakis: 38, pazu: 2, onkol: 5, elAcik: 0.06 }, dur), { ad: 'Duruş' }),
    selam: sabit(Object.assign({ bakis: 38, kolIk: ({ omuz }) => [omuz[0] + 0.1, omuz[1] + kol * 0.78, L.omuzZ + kol * 0.62], kolIkUzak: sark, dirsekYonUzak: [-1, 0.2] }, dur, { dirsekYon: [0.3, -1] }), { ad: 'Selam' })
  };
}
