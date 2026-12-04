// Hareket tarifleri: her biri birkaç anahtar poz. "bekle" o pozda durur; diğerleri bir sonrakine yumuşakça geçer.
const rad = (d) => d * Math.PI / 180;
const dongu = (ust, alt, inis, cikis, tepe = 0.35, dip = 0.2) => [{ poz: ust, sure: tepe, bekle: true }, { poz: ust, sure: inis }, { poz: alt, sure: dip, bekle: true }, { poz: alt, sure: cikis }];

// şınav: gövde düz bir çizgi, ayak ucu yerde sabit; "e" vücudun yerle açısı
const sinav = (e) => { const ayak = [0, 0.15], kalca = [ayak[0] + 0.85 * Math.cos(rad(e)), ayak[1] + 0.85 * Math.sin(rad(e))]; return { kalca, govde: 90 - e, uyluk: e - 90, baldir: e - 90 }; };

export const HAREKETLER = {
  squat: {
    ad: 'Back Squat', ekipman: ['halter'], kamera: [-0.42, 0.32, 1],
    ortak: { ayakSabit: [0.02, 0.09], ayakAci: 90, ayakAcik: 0.16, dirsekYon: [-0.4, -1],
      kolIk: ({ kalca, t }) => { const u = 0.5 - 0.06; const p = [kalca[0] + Math.sin(rad(t)) * u, kalca[1] + Math.cos(rad(t)) * u]; return [p[0] - Math.cos(rad(t)) * 0.08, p[1] + Math.sin(rad(t)) * 0.08, 0.36]; } },
    adim: dongu({ govde: 6, uyluk: 0, baldir: 0 }, { govde: 38, uyluk: 92, baldir: -36 }, 1.25, 1.0)
  },
  sinav: {
    ad: 'Push-up', ekipman: [],
    ortak: { ayakAci: 25, ayakAcik: 0.08, kolIk: [1.25, 0.045, 0.27], dirsekYon: [-1, 0.35], dirsekAcik: 0.06, kafa: -6 },
    adim: dongu(sinav(19), sinav(6), 1.0, 0.85)
  },
  curl: {
    ad: 'Dumbbell Curl', ekipman: ['dambil'],
    ortak: { ayakSabit: [0, 0.09], ayakAci: 90, ayakAcik: 0.13, govde: 2, uyluk: 0, baldir: 0, dirsekAcik: 0.04 },
    adim: dongu({ pazu: 3, onkol: 5 }, { pazu: -8, onkol: 148 }, 0.95, 1.15, 0.3, 0.25)
  },
  bench: {
    ad: 'Bench Press', ekipman: ['halter', 'bank'], bank: { x0: -0.98, x1: 0.28, y: 0.44 }, kamera: [1, 0.62, 0.5],
    ortak: { kalca: [0.1, 0.545], govde: -90, kafa: 0, bacakIk: [0.56, 0.09], dizYon: [0.3, 1], ayakAci: 90, ayakAcik: 0.2, dirsekYon: [0.15, -1], dirsekAcik: 0.07 },
    adim: dongu({ kolIk: [-0.34, 1.045, 0.4] }, { kolIk: [-0.3, 0.7, 0.4] }, 1.2, 0.95)
  }
};
