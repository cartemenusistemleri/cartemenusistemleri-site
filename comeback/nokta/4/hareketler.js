// Hareket tarifleri. Anahtarlar kütüphanedeki (comeback/kutuphane.js) hareket kimlikleridir.
// Her tarif iskelet ölçüsünden türetilir (tarifler(olcu())): sabit sayı yerine ölçü oranı kullanılır,
// böylece aynı tarif Nokta'nın kısa oranında da gerçek insan oranında da çalışır. Yeni tarif yazınca `node denetle.mjs` ile üç bedende sına.
// Tarif: ortak poz + adımlar (bekle: o pozda durur; yoksa bir sonraki adıma geçer, egri ile) + ekipman + kamera yönü.
const rad = (d) => d * Math.PI / 180, der = (r) => r * 180 / Math.PI;
const sn = (d) => Math.sin(rad(d)), cs = (d) => Math.cos(rad(d));
const asagi = (a, l) => [sn(a) * l, -cs(a) * l];
// döngü: başta dur, git, uçta dur, dön
const dongu = (ust, alt, inis, cikis, tepe = 0.35, dip = 0.2) => [{ poz: ust, sure: tepe, bekle: true }, { poz: ust, sure: inis }, { poz: alt, sure: dip, bekle: true }, { poz: alt, sure: cikis }];
// yol: ara pozlardan geçerek git (yay çizen hareket), uçta dur, aynı yoldan dön
const yolAdim = (yol, tepe = 0.35, cik = 0.25, in_ = 0.3) => [{ poz: yol[0], sure: tepe, bekle: true }, ...yol.slice(0, -1).map((q) => ({ poz: q, sure: cik })), { poz: yol[yol.length - 1], sure: tepe, bekle: true }, ...yol.slice(1).reverse().map((q) => ({ poz: q, sure: in_ }))];
// süreli duruş: iki yakın poz arasında yavaşça gidip gelir (nefes)
const tut = (poz, fark = {}, sure = 1.5) => [{ poz, sure }, { poz: Object.assign({}, poz, fark), sure }];

export function tarifler({ L, R, KAFA, BOYUN, OMUZ }) {
  const Lu = L.uyluk, Lb = L.baldir, bacak = Lu + Lb, kol = L.pazu + L.onkol, KOL = kol * 0.985, gov = L.govde - OMUZ, gd = R.govde[0], oz = L.omuzZ;
  const kafaM = OMUZ + BOYUN + KAFA, kafaT = kafaM + KAFA, kafaUz = OMUZ + BOYUN + 2 * KAFA; // omuz ekleminden kafa merkezine, kafa tepesine
  // yere değen yerler kalınlıktan hesaplanır: ayakta bilek, yerde el, şınavda ayak ucu tam yere oturur (havada kalmaz, yere gömülmez)
  const ayakY = R.ayak[0] + 0.004, elY = R.el, ucAci = 25, ucY = R.ayak[1] + cs(ucAci) * L.ayak;
  const yat = KAFA - gd;            // sırtüstü ya da duvara yaslıyken kafaOn: kafa da yüzeye otursun
  const omuzY0 = ayakY + bacak + gov; // ayakta omuz yüksekliği
  const ESN = 1.45;                 // baş üstü hareketlerde kolun en çok uzama katı (karar: B)
  const uzun = kol > 0.5;

  // ---- yardımcılar ----
  // ayak sabitken diz ve kalçanın yeri
  const ayaktan = (bilek, baldir, uyluk) => { const b = asagi(baldir, Lb), u = asagi(uyluk, Lu); const diz = [bilek[0] - b[0], bilek[1] - b[1]]; return { diz, kalca: [diz[0] - u[0], diz[1] - u[1]] }; };
  const omuzNok = (kalca, t, kalk = 0) => [kalca[0] + sn(t) * (gov + kalk), kalca[1] + cs(t) * (gov + kalk)];
  // yerden kaldırış: kollar düz sarkarken ellerin (bx, y) noktasına inmesi için gereken gövde açısı; yetmezse diz daha çok bükülür
  const egil = (bilek, bx, y, baldir, uyluk0, z = oz) => { const r = erim(z); for (let uyluk = uyluk0; uyluk <= 112; uyluk += 2) { const k = ayaktan(bilek, baldir, uyluk).kalca; for (let t = 30; t <= 78; t += 0.5) { const o = omuzNok(k, t), dx = bx - o[0]; if (Math.abs(dx) < r && o[1] - Math.sqrt(r * r - dx * dx) <= y) return { govde: t, uyluk, baldir }; } } return { govde: 78, uyluk: 112, baldir }; };
  // el hedefleri: omuza göre, gövdeye göre (u: kalçadan yukarı, o: gövdenin önüne), sarkık kol
  const om = (dx, dy, z = oz + 0.02) => (c) => [c.omuz[0] + dx, c.omuz[1] + dy, z];
  const gv = (u, o, z = oz + 0.02) => (c) => [c.kalca[0] + sn(c.t) * u + cs(c.t) * o, c.kalca[1] + cs(c.t) * u - sn(c.t) * o, z];
  const erim = (z) => { const dz = (z - oz) / 2; return (Math.sqrt(L.pazu * L.pazu - dz * dz) + Math.sqrt(L.onkol * L.onkol - dz * dz)) * 0.985; }; // el omuz hizasından yana kaydıkça kol yan düzlemde kısalır
  const sarkX = (xf, z = oz + 0.03) => (c) => { const x = xf(c), dx = x - c.omuz[0], r = erim(z); return [x, c.omuz[1] - Math.sqrt(Math.max(0.02, r * r - dx * dx)), z]; };
  const sark = (z = oz + 0.03) => sarkX((c) => c.omuz[0] + 0.03, z);
  const kafaya = (dx, dy, z) => (c) => [c.kafa[0] + dx, c.kafa[1] + dy, z];
  // ekipman parçaları
  const levha = (a, b, kalin = 0.07, z = 0.3, renk, zc) => ({ a, b, kalin, z, renk, zc });
  const kutu = (x0, x1, h, z = 0.3, y0 = 0) => ({ a: [x0, y0 + (h - y0) / 2], b: [x1, y0 + (h - y0) / 2], kalin: h - y0, z, renk: 'acik' });
  const duvar = (x, h = 1.45) => ({ a: [x, 0], b: [x, h], kalin: 0.06, z: 0.55, renk: 'acik' });
  const cubuk = (a, b, r) => ({ a, b, r });
  /* plakalı makinede yük: yan başına en çok dört plaka; kaçının görüneceğini yük kademesi belirler (yuk: en az kademe · kucuk: 1. kademede küçülür) */
  const plk = (c, r = 0.17, z0 = 0.35, mil = 0.026) => [1, -1].flatMap((s) => [...[0, 3, 4, 5].map((yuk, i) => ({ c: [c[0], c[1], s * (z0 + i * 0.047)], r, kalin: 0.04, eksen: 'z', renk: 'plaka', yuk, kucuk: i === 0 })), { c: [c[0], c[1], s * (z0 + 0.055)], r: mil, kalin: 0.25, eksen: 'z', renk: 'krom' }]);
  // düz sehpa: yuvarlak köşeli minder; altında omurga, iki ayak ve yerde enine ayaklar (makine gövdesi rengi)
  const sehpa = (x0, x1, y) => { const a = x0 + (x1 - x0) * 0.17, b = x1 - (x1 - x0) * 0.17, g = (o) => Object.assign(o, { renk: 'govde', yuv: 0.016 });
    return [levha([x0, y - 0.035], [x1, y - 0.035], 0.07, 0.15), g({ a: [a - 0.06, y - 0.09], b: [b + 0.06, y - 0.09], kalin: 0.045, z: 0.035 }), ...[a, b].flatMap((x) => [g({ a: [x, 0.03], b: [x, y - 0.09], kalin: 0.055, z: 0.0275 }), g({ a: [x - 0.03, 0.02], b: [x + 0.03, 0.02], kalin: 0.04, z: 0.2 })])]; };
  const sandalye = (x0, x1, y) => ({ ped: [levha([x0, y - 0.02], [x1, y - 0.02], 0.04, 0.2), levha([x0 - 0.015, y], [x0 - 0.015, y + 0.36], 0.03, 0.2)], direk: [[x0 + 0.03, -1], [x0 + 0.03, 1], [x1 - 0.03, -1], [x1 - 0.03, 1]].map(([x, s]) => cubuk([x, 0, s * 0.17], [x, y - 0.04, s * 0.17], 0.014)) });
  const barfiks = (x, y, yari = 0.62) => [cubuk([x, y, -yari], [x, y, yari], 0.02), cubuk([x, 0, -yari], [x, y, -yari], 0.02), cubuk([x, 0, yari], [x, y, yari], 0.02)];
  const kazik = (x, y) => [cubuk([x, 0, 0], [x, y, 0], 0.022)];
  // ip uçları: sabit noktadan iki ele, ayak altından aynı taraftaki ele
  const elIp = (A) => (k) => [[A, k.kollar[1].el], [A, k.kollar[-1].el]];
  // direnç bandı kablodan kalın çizilir (0,012); ayakla basılan bant iki ayağın altından geçer, uçları ayağın dış kenarından ele çıkar
  const ayakIp = (k) => { const y1 = (y) => { const b = k.bacaklar[y].bilek, e = k.kollar[y].el; return [[e[0] + 0.015, e[1] - 0.02, e[2]], [b[0] + 0.08, 0.1, b[2] + y * 0.105], [b[0] + 0.08, 0.012, b[2] + y * 0.08]]; }; return [{ yol: [...y1(1), ...y1(-1).reverse()], r: 0.012, kose: 0.07 }]; }; // bant ayağın altından geçer, dış kenarından kıvrılıp ele çıkar
  // eller omuzda ya da baş üstündeyken bant kolun arkasından ve dışından çıkar (kolun, bacağın içinden geçmez)
  const ayakIpArka = (k) => { const y1 = (y) => { const b = k.bacaklar[y].bilek, e = k.kollar[y].el; return [[e[0] - 0.01, e[1] + 0.015, e[2] + y * 0.02], [e[0] - R.el - 0.016, e[1] - 0.045, e[2] + y * 0.045], [b[0] - 0.05, 0.1, b[2] + y * 0.115], [b[0] - 0.05, 0.012, b[2] + y * 0.085]]; }; return [{ yol: [...y1(1), ...y1(-1).reverse()], r: 0.012, kose: 0.07 }]; }; // bant avucun içinden çıkar, elin arkasına teğet döner, kolun arkasından ayağa iner (Batu, 6 Aralık: ele değmiyordu)
  const K_YAN = [0.5, 0.26, 1], K_CAPRAZ = [0.8, 0.22, 0.9], K_YER = [0.32, 0.36, 1];
  const AY = { ayakSabit: [0, ayakY], ayakAci: 90, ayakAcik: 0.16 };
  const T = {};

  // =================== DİZ: squat ailesi ===================
  const sirtBar = ({ kalca, t }) => { const u = L.govde - 0.06; const p = [kalca[0] + sn(t) * u, kalca[1] + cs(t) * u]; const g = gd * 0.92 + 0.02; return [p[0] - cs(t) * g, p[1] + sn(t) * g, oz + (uzun ? 0.18 : 0.1)]; }; // bar sırtın yüzeyinde durur, içinde değil
  const SQ = { bilek: [0.02, ayakY], ust: { govde: 6, uyluk: 0, baldir: 0 }, alt: { govde: 38, uyluk: 92, baldir: -36 } };
  const squat = (ad, o = {}) => Object.assign({ ad, ekipman: o.ekipman || [], kamera: o.kamera || K_YAN,
    ortak: Object.assign({ ayakSabit: SQ.bilek, ayakAci: 90, ayakAcik: 0.16 }, o.ortak),
    adim: dongu(Object.assign({}, SQ.ust, o.ust), Object.assign({}, SQ.alt, o.alt), o.inis || 1.25, o.cikis || 1.0, 0.35, o.dip || 0.2) }, o.ek);
  const onde = om(KOL * 0.96, -0.05, oz), yanda = om(0.05, -KOL * 0.97, oz + 0.03);
  const kadeh = { ortak: { kolIk: gv(gov - 0.12, gd + 0.075, 0.07), dirsekYon: [0.2, -1], dirsekAcik: 0.09 }, alt: { govde: 26, uyluk: 96, baldir: -40 } };
  // kutuya oturuş: kalçanın dipteki yeri kutunun yerini verir
  const KT = { govde: 32, uyluk: 86, baldir: -16 }, ktK = ayaktan(SQ.bilek, KT.baldir, KT.uyluk).kalca, ktY = ktK[1] - R.uyluk[0] - 0.004;
  const kutuAlt = { ped: [kutu(ktK[0] - 0.24, ktK[0] + 0.1, ktY)] };

  T.squat = squat('Back Squat', { ekipman: ['halter'], ortak: { dirsekYon: [-0.4, -1], kolIk: sirtBar } });
  T.front_squat = squat('Front Squat', { ekipman: ['halter'], ortak: { kolIk: gv(gov + 0.015, gd + 0.05, oz + 0.05), dirsekYon: [0.7, -1], dirsekAcik: 0.02 }, alt: { govde: 24, uyluk: 95, baldir: -42 } });
  T.goblet = squat('Goblet Squat', Object.assign({ ekipman: ['dambilTek'] }, kadeh));
  T.kb_goblet = squat('Kettlebell Goblet Squat', { ekipman: ['kettlebell'], ortak: Object.assign({}, kadeh.ortak, { kolIk: gv(gov - 0.03, gd + 0.085, 0.07), ayakAcik: 0.25, dizAcik: 0.04 }), alt: kadeh.alt }); // duruş geniş: kettlebell bacağa girmez (Batu, 6 Aralık)
  T.bw_squat = squat('Bodyweight Squat', { ust: { kolIk: yanda }, alt: { kolIk: onde }, ortak: { dirsekYon: [-0.6, -1], dirsekAcik: 0.0 }, inis: 1.1, cikis: 0.9 }); // dirsek aşağıya bakar, kol öne kalkarken yukarı dönmez (Batu, 6 Aralık)
  T.box_squat = squat('Box Squat', { ekipman: ['halter'], ortak: { dirsekYon: [-0.4, -1], kolIk: sirtBar }, alt: KT, dip: 0.6, ek: kutuAlt });
  T.goblet_box = squat('Goblet Box Squat', { ekipman: ['dambilTek'], ortak: kadeh.ortak, alt: Object.assign({}, KT, { govde: 24 }), dip: 0.6, ek: kutuAlt });
  T.chair_squat = squat('Chair Sit-to-stand', { ust: { kolIk: yanda }, alt: Object.assign({}, KT, { govde: 24, kolIk: onde }), ortak: { dirsekYon: [-0.6, -1], dirsekAcik: 0.0 }, dip: 0.25, ek: sandalye(ktK[0] - 0.24, ktK[0] + 0.12, ktY) });
  // bant ayağın dışından çıkar, dirseğin ve kolun dışından geçip elin dış yanına gelir: dirsek gövdeye yakın, bant ondan açıkta (Batu, 6 Aralık: dirseğin içinden geçiyordu)
  T.band_squat = squat('Banded Squat', { ortak: { kolIk: om(0.08, 0.0, oz + 0.02), dirsekYon: [0.2, -1], kolZOran: 0 }, ek: { ip: (k) => { const y1 = (y) => { const b = k.bacaklar[y].bilek, e = k.kollar[y].el; return [[e[0], e[1], e[2] + y * 0.03], [e[0], e[1] - 0.01, e[2] + y * 0.115], [b[0] + 0.02, 0.11, b[2] + y * 0.125], [b[0] + 0.02, 0.012, b[2] + y * 0.09]]; }; return [{ yol: [...y1(1), ...y1(-1).reverse()], r: 0.012, kose: 0.08 }]; } } }); // bant ayakları alttan sarar, dış kenardan kıvrılır, kolun ve dirseğin dışından ele çıkar (Batu, 6 Aralık)
  // İspanyol squat: bant dizlerin arkasında, kaval dik kalır, kalça geriye oturur
  { const dizY = ayakY + Lb, px = 0.8;
    T.spanish_squat = squat('Spanish Squat', { ortak: { kolIk: om(KOL * 0.9, -0.12, oz) }, ust: { govde: 2 }, alt: { govde: 9, uyluk: 78, baldir: 4 }, inis: 1.4, cikis: 1.1,
      ek: { direk: kazik(px, dizY + 0.1), ip: (k) => { const d = k.bacaklar[1].diz, z = Math.abs(d[2]) + R.baldir[0] + 0.016, ark = [d[0] - R.baldir[0] - 0.014, d[1] - 0.1]; return [{ yol: [[px, dizY, 0], [ark[0], ark[1], z], [ark[0], ark[1], -z]], r: 0.012, kose: 0.09, kapali: 1 }]; } } }); } // bant dizlerin arkasından dolanır, iki yandan direğe gider (Batu, 6 Aralık)
  // duvarda oturma: süreli
  { const k0 = ayaktan([0, ayakY], 0, 90).kalca;
    T.wall_sit = { ad: 'Wall Sit', ekipman: [], kamera: K_YAN, ped: [duvar(k0[0] - gd - 0.03, k0[1] + L.govde + 2 * KAFA + 0.15)],
      ortak: Object.assign({}, AY, { govde: 0, uyluk: 90, baldir: 0, kafaOn: yat, kafaOlcek: 0.84, /* kafa bu harekette küçük: duvara yaslanınca kambur durmasın (Batu, 6 Aralık) */ kolIk: (c) => [c.kalca[0] + Lu * 0.6, c.kalca[1] + R.uyluk[0] + 0.03, oz - 0.08], dirsekYon: [-0.3, -1] }), adim: tut({ kafa: 0 }, { kafa: 3 }) }; }

  // =================== KALÇA: menteşe ailesi ===================
  const DUR = { govde: 2, uyluk: 0, baldir: 0 };
  { // deadlift: halter yerden (plaka yarıçapı 0,17) kalçaya; kollar düz sarkar, bar kavalın hemen önünde dik çıkar
    const bx = R.baldir[0] + 0.04;
    const dl = (ad, baldir, uyluk0, z, ortak, bx2 = bx, dy = 0) => ({ ad, ekipman: ['halter'], kamera: K_YAN, ortak: Object.assign({}, AY, { ayakAcik: 0.14, kolIk: dy ? (c) => { const q = sarkX(() => bx2, z)(c), w = Math.max(0, 1 - c.t / 28); return [q[0], q[1] + w * dy, q[2]]; } : sarkX(() => bx2, z), dirsekYon: [-1, 0.3] }, ortak),
      adim: dongu(egil(AY.ayakSabit, bx2, 0.17, baldir, uyluk0, z), DUR, 1.0, 1.25, 0.3, 0.3) });
    T.deadlift = dl('Deadlift', -16, 62, oz + 0.07);
    T.sumo_deadlift = dl('Sumo Deadlift', -10, 76, 0.12, { ayakAcik: 0.4, dizAcik: 0.04, dirsekKutup: [-0.2, 0.1, 1] }, bx + 0.035, 0.045); // dizler dışta, kollar dizlerin arasından iner; bar biraz önde: kol gövdeye ve uyluğa girmez (Batu, 6 Aralık)
  }
  { // Romanian deadlift: diz hafif bükük, kalça geriye; ağırlık dizin hemen altına iner
    const ustP = DUR, altP = { govde: 68, uyluk: 24, baldir: -4 }, hedef = (z) => sarkX((c) => c.diz[0] + R.baldir[0] + 0.05, z);
    const rdl = (ad, ekipman, z, ek) => Object.assign({ ad, ekipman, kamera: K_YAN, ortak: Object.assign({}, AY, { ayakAcik: 0.13, kolIk: hedef(z), dirsekYon: [-1, 0.3] }), adim: dongu(ustP, altP, 1.4, 1.1) }, ek);
    T.rdl = rdl('Romanian Deadlift', ['halter'], oz + 0.07);
    T.db_rdl = rdl('Dumbbell RDL', ['dambil'], oz + 0.01);
    T.good_morning = { ad: 'Good Morning', ekipman: ['halter'], kamera: K_YAN, ortak: Object.assign({}, AY, { ayakAcik: 0.14, kolIk: sirtBar, dirsekYon: [-0.4, -1] }), adim: dongu({ govde: 4, uyluk: 0, baldir: 0 }, { govde: 70, uyluk: 22, baldir: -4 }, 1.4, 1.1) };
  }
  // kettlebell deadlift: kettlebell iki ayağın arasında yerde; kalkarken uylukların önüne gelir
  { const kx = (c) => 0.19 - 0.12 * Math.min(1, Math.max(0, c.t / 50)), ust = (f, dy = 0.06) => (c) => { const q = f(c), w = Math.max(0, 1 - c.t / 28); return [q[0], q[1] + w * dy, q[2]]; }; // doğrulunca el biraz yukarıda kalır: dirsek dışa bükülür, kol gövdenin önünden geçer, içinden değil
    T.kb_deadlift = { ad: 'Kettlebell Deadlift', ekipman: ['kettlebell'], kamera: K_YAN, ortak: Object.assign({}, AY, { ayakAcik: 0.38, dizAcik: 0.03, kolIk: ust(sarkX(kx, 0.035)), dirsekKutup: [-0.2, 0.1, 1] }),
      adim: dongu(egil(AY.ayakSabit, 0.06, 0.225, -18, 66, 0.05), DUR, 1.0, 1.2, 0.3, 0.3) }; }
  // kettlebell swing: hareket kalçadan; kollar yalnız taşır (kol açıyla yazılır, yay çizsin)
  { const alt = { govde: 60, uyluk: 38, baldir: -10, pazu: -14, onkol: -14 }, ust = { govde: -3, uyluk: 0, baldir: 0, pazu: 86, onkol: 86 };
    T.kb_swing = { ad: 'Kettlebell Swing', ekipman: ['kettlebell'], kb: { yon: 'kol' }, kamera: K_YAN, ortak: Object.assign({}, AY, { ayakAcik: 0.4, dizAcik: 0.03, elAcik: -(oz - 0.03) }), // geniş duruş, eller birbirine yakın: kollar bacakların arasından geçer, içinden değil (Batu, 6 Aralık)
      adim: [{ poz: alt, sure: 0.12, bekle: true }, { poz: alt, sure: 0.42, egri: 'yavasla' }, { poz: ust, sure: 0.14, bekle: true }, { poz: ust, sure: 0.5, egri: 'hizlan' }] }; }
  { // hip thrust: sırt sehpanın kenarında döner (mil), ayak yerde, üstte kaval dik
    const by = ayakY + Lb - gd + 0.02, u = gov * 0.78, mil = [0, by + gd * 0.9, u], fx = u + Lu;
    const ht = (ad, ekipman, kolIk, ek) => Object.assign({ ad, ekipman, kamera: [0.7, 0.3, 1],
      ortak: { mil, bacakIk: [fx, ayakY], dizYon: [0.2, 1], ayakAci: 90, ayakAcik: 0.17, kafaOn: yat, kolIk, dirsekYon: [-0.3, -1], dirsekAcik: 0.08, bakis: 38 }, adim: dongu({ govde: -52 }, { govde: -90 }, 0.9, 1.2, 0.3, 0.45) }, ek);
    const ayaklar = [1, -1].map((s) => ({ a: [-0.14, 0], b: [-0.14, by - 0.07], kalin: 0.1, z: 0.05, zc: s * 0.4, renk: 'acik' }));
    T.hipthrust = ht('Hip Thrust', ['halter'], gv(0.03, gd + 0.012, oz + 0.09), { ped: [levha([-0.3, by - 0.035], [0.02, by - 0.035], 0.07, 0.5), ...ayaklar] });
    T.db_hipthrust = ht('Dumbbell Hip Thrust', ['dambilTek'], gv(0.03, gd + 0.075, 0.175), { tekYon: 'z', ped: [kutu(-0.32, 0.02, by, 0.32)] });
  }
  { // yerde köprü ve havluyla leg curl: omuzlar yerde döner (mil)
    const u = gov * 0.9, mil = [0, gd, u], kK = (t) => [-sn(t) * u, gd - cs(t) * u], yerEl = [KOL * 0.94, elY, oz + 0.09];
    const yer = { mil, kafaOn: yat, kolIk: yerEl, dirsekYon: [0, 1], ayakAcik: 0.15, bakis: 38 };
    const kT = kK(-117);
    T.glute_bridge = { ad: 'Glute Bridge', ekipman: [], kamera: [0.7, 0.3, 1], ortak: Object.assign({}, yer, { bacakIk: [kT[0] + Math.sqrt(Math.max(0.01, Lu * Lu - Math.pow(ayakY + Lb - kT[1], 2))), ayakY], dizYon: [0.2, 1], ayakAci: 90 }), adim: dongu({ govde: -91 }, { govde: -117 }, 0.9, 1.1, 0.3, 0.5) };
    const kD = kK(-100), kI = kK(-114), uzak = kD[0] + Math.sqrt(Math.pow(bacak * 0.96, 2) - Math.pow(kD[1] - ayakY, 2));
    T.slider_curl = { ad: 'Towel Slider Leg Curl', ekipman: [], kamera: [0.7, 0.3, 1], ortak: Object.assign({}, yer, { dizYon: [0.2, 1] }), adim: dongu({ govde: -100, bacakIk: [uzak, ayakY], ayakAci: 152 }, { govde: -114, bacakIk: [kI[0] + Lu * 1.2, ayakY], ayakAci: 116 }, 1.1, 1.3, 0.3, 0.3) }; // ayak dik değil eğimli: topuk yaklaşınca ayak ucu uyluğa girmez (Batu, 6 Aralık)
  }
  { // nordic: dizüstü, ayak bilekleri sabit; gövde ve uyluk tek çizgi öne düşer, eller karşılar
    const dy = R.baldir[0], a = 62, kA = [sn(a) * Lu, dy + cs(a) * Lu], oA = omuzNok(kA, a);
    T.nordic = { ad: 'Nordic Hamstring Curl', ekipman: [], kamera: K_YAN, direk: [cubuk([-Lb + 0.02, dy + R.ayak[0] + 0.03, -0.3], [-Lb + 0.02, dy + R.ayak[0] + 0.03, 0.3], 0.018), cubuk([-Lb + 0.02, 0, -0.3], [-Lb + 0.02, dy + R.ayak[0] + 0.03, -0.3], 0.016), cubuk([-Lb + 0.02, 0, 0.3], [-Lb + 0.02, dy + R.ayak[0] + 0.03, 0.3], 0.016)],
      ortak: { ayakSabit: [-Lb, dy], baldir: -90, ayakAci: -90, ayakAcik: 0.12, dirsekYon: [-1, 0.4] },
      adim: [{ poz: { uyluk: 0, govde: 0, kolIk: om(0.15, -0.08, oz) }, sure: 0.4, bekle: true }, { poz: { uyluk: 0, govde: 0, kolIk: om(0.15, -0.08, oz) }, sure: 2.2, egri: 'hizlan' }, { poz: { uyluk: -a, govde: a, kolIk: [oA[0] + 0.07, elY, oz + 0.05] }, sure: 0.3, bekle: true }, { poz: { uyluk: -a, govde: a, kolIk: [oA[0] + 0.07, elY, oz + 0.05] }, sure: 0.9 }] }; }
  { // calf raise: ayak ucu basamağın kenarında sabit; topuk aşağı sarkar, sonra parmak ucuna çıkar
    const hS = 0.1, uc = [0.04, hS + R.ayak[1]], bilek = (aci) => [uc[0] - sn(aci) * L.ayak, uc[1] + cs(aci) * L.ayak];
    T.calf = { ad: 'Standing Calf Raise', ekipman: [], kamera: K_YAN, ped: [kutu(uc[0] - 0.05, uc[0] + 0.34, hS)], ortak: { uyluk: 0, baldir: 0, govde: 1, ayakAcik: 0.13, kolIk: sark(), dirsekYon: [-1, 0.2] },
      adim: [{ poz: { ayakSabit: bilek(104), ayakAci: 104 }, sure: 0.25, bekle: true }, { poz: { ayakSabit: bilek(104), ayakAci: 104 }, sure: 0.7 }, { poz: { ayakSabit: bilek(58), ayakAci: 58 }, sure: 0.7, bekle: true }, { poz: { ayakSabit: bilek(58), ayakAci: 58 }, sure: 0.9 }] }; }
  // shrug: omuzlar kulağa doğru kalkar, kollar düz kalır
  T.db_shrug = { ad: 'Dumbbell Shrug', ekipman: ['dambil'], dambilYon: 'on', kamera: K_CAPRAZ, ortak: Object.assign({}, AY, DUR, { pazu: 2, onkol: 4, elAcik: 0.05 }), adim: dongu({ omuzKalk: 0 }, { omuzKalk: 0.055 }, 0.6, 0.8, 0.3, 0.5) };
  T.bb_shrug = { ad: 'Barbell Shrug', ekipman: ['halter'], kamera: K_CAPRAZ, ortak: Object.assign({}, AY, DUR, { pazu: 15, onkol: 15, elAcik: 0.07 }), adim: dongu({ omuzKalk: 0 }, { omuzKalk: 0.055 }, 0.6, 0.8, 0.3, 0.5) };

  // =================== YATAY VE EĞİMLİ İTME ===================
  // şınav ailesi: gövde düz çizgi, ayak ucu sabit. hEl: ellerin, hAyak: ayakların yerden yüksekliği (kutu, bank)
  const govdeBoy = bacak + gov;
  const sinavAci = (hEl, hAyak, z, dx = 0) => { const u = Math.asin(Math.max(-0.9, Math.min(0.9, (hEl + elY + Math.sqrt(Math.max(0.01, erim(z) ** 2 - dx * dx)) * 0.99 - ucY - hAyak) / govdeBoy)));
    const a = Math.max(hEl > 0 || hAyak > 0 ? -90 : 6, der(Math.asin(Math.max(-0.9, Math.min(0.9, (hEl + Math.max(elY + gd + 0.035, hEl > 0 ? 0 : KAFA * 1.12) - ucY - hAyak) / (hEl > 0 || hAyak > 0 ? govdeBoy : govdeBoy + kafaUz - KAFA)))))); return [der(u), a]; };
  const sinavPoz = (e, hAyak = 0) => ({ ayakSabit: [0, ucY + hAyak], govde: 90 - e, uyluk: e - 90, baldir: e - 90 });
  // Eller omuzdan geniş ve göğüs hizasında: dipte ön kol dik, el dirseğin altında kalır (göğüs itişi; dar ve dirsek geride olursa triceps hareketi gibi görünür).
  const sinav = (ad, o = {}) => { const hEl = o.hEl || 0, hAyak = o.hAyak || 0, z = o.z || oz + 0.15, dx = o.elX == null ? -0.11 : o.elX; let [eU, eA] = sinavAci(hEl, hAyak, z, dx), elX = govdeBoy * cs(eU) + dx;
    // dipten: eller dipteki göğsün altına konur (eğimli şınav: gövde inince göğüs tam ellerin ve kutunun kenarına gelir; Batu, 6 Aralık). Üst açı kol boyundan bulunur.
    if (o.dipten) { elX = govdeBoy * cs(eA) + (o.dipX == null ? -0.04 : o.dipX); let lo = eA, hi = 88; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (Math.hypot(govdeBoy * cs(m) - elX, ucY + hAyak + govdeBoy * sn(m) - hEl - elY) > erim(z) * 0.985) hi = m; else lo = m; } eU = lo; }
    return Object.assign({ ad, ekipman: [], kamera: o.kamera || K_YER, ortak: { ayakAci: ucAci, ayakAcik: 0.08, kolIk: [elX, hEl + elY, z], dirsekYon: o.dirsekYon || [-0.2, 1], dirsekAcik: o.dirsekAcik == null ? 0.07 : o.dirsekAcik, kafa: -6 },
      adim: dongu(sinavPoz(eU, hAyak), sinavPoz(eA, hAyak), 1.0, 0.85) }, o.ek ? o.ek(elX) : null); };
  T.pushup = sinav('Push-up');
  T.diamond = sinav('Diamond Push-up', { z: 0.055, elX: -0.05, dirsekAcik: 0.0, dirsekYon: [-0.7, 1] });
  T.pushup_incline = sinav('Incline Push-up', { hEl: 0.3, dipten: 1, ek: (x) => ({ ped: [kutu(x - 0.12, x + 0.22, 0.3, 0.36)] }) });
  T.park_pushup = sinav('Park Bench Incline Push-up', { hEl: 0.34, dipten: 1, ek: (x) => ({ ped: [kutu(x - 0.13, x + 0.2, 0.34, 0.5)] }) }); // düz yükselti: arkalıklı bank eğilince gövdenin içine giriyordu (Batu, 6 Aralık)
  T.pushup_decline = sinav('Decline Push-up', { hAyak: 0.3, ek: () => ({ ped: [kutu(-0.3, 0.14, 0.3 + ucY - R.ayak[1] - cs(ucAci) * L.ayak + 0.0, 0.3)] }) });
  // bench ailesi: sehpa bacak boyuna göre alçalır
  const by = 0.2 + 0.24 * (bacak / 0.85), kY = by + gd - 0.015, omX = 0.1 - gov, tutus = oz + (uzun ? 0.22 : 0.15);
  const yatis = { kalca: [0.1, kY], govde: -90, kafa: 0, kafaOn: yat + 0.008, bakis: 30, bacakIk: [0.1 + bacak * 0.54, ayakY], dizYon: [0.3, 1], ayakAci: 90, ayakAcik: 0.2 };
  const duzSehpa = sehpa(omX - kafaUz - 0.06, 0.28, by), K_SEHPA = [0.85, 0.6, 0.75];
  const yatarak = (ad, ekipman, ust, alt, o = {}) => Object.assign({ ad, ekipman, ped: duzSehpa, kamera: K_SEHPA, ortak: Object.assign({}, yatis, { dirsekYon: [0.15, -1], dirsekAcik: 0.07 }, o.ortak), adim: o.adim || dongu({ kolIk: ust }, { kolIk: alt }, 1.2, 0.95) }, o.ek);
  { const U = { kolIk: [omX - 0.05, kY + kol * 0.885, tutus] }, A = { kolIk: [omX + 0.13, kY + gd + 0.03, tutus] }, M = { kolIk: [omX + 0.105, kY + (kol * 0.885 + gd) * 0.52, tutus] }; // bar göğse iner, yukarıda göz hizasına doğru çıkar: yol hafif kıvrımlı (Batu, 6 Aralık)
    T.bench = yatarak('Bench Press', ['halter'], null, null, { adim: [{ poz: U, sure: 0.35, bekle: true }, { poz: U, sure: 0.6, egri: 'hizlan' }, { poz: M, sure: 0.6, egri: 'yavasla' }, { poz: A, sure: 0.2, bekle: true }, { poz: A, sure: 0.5, egri: 'hizlan' }, { poz: M, sure: 0.45, egri: 'yavasla' }] }); }
  T.close_bench = yatarak('Close-grip Bench Press', ['halter'], [omX + 0.03, kY + kol * 0.86, 0.2], [omX + 0.1, kY + gd + 0.045, 0.2], { ortak: { dirsekAcik: 0.03 } });
  T.db_bench = yatarak('Dumbbell Bench Press', ['dambil'], [omX + 0.02, kY + kol * 0.9, oz + 0.01], [omX + 0.05, kY + gd * 0.6, oz + 0.12], { ortak: { dirsekAcik: 0.1 } });
  { const Rk = KOL * 0.93, fly = (f) => ({ kolIk: [omX + 0.03, kY + cs(f) * Rk, oz + sn(f) * Rk] }); // dirsek açısı sabit; eller omuzdan yay çizerek açılır kapanır (Batu, 6 Aralık)
    T.db_fly = yatarak('Dumbbell Fly', ['dambil'], null, null, { ortak: { dirsekYon: [0.2, -1], dirsekAcik: 0.1 }, ek: { dambilYon: 'x' }, adim: yolAdim([fly(-22), fly(28), fly(78)], 0.35, 0.5, 0.42) }); }
  { // yerde press: üst kol yere değince durur
    const kx = 0.1, oX = kx - gov;
    T.db_floor = { ad: 'Dumbbell Floor Press', ekipman: ['dambil'], kamera: [0.85, 0.5, 0.75], ortak: { kalca: [kx, gd], govde: -90, kafaOn: yat, bakis: 30, bacakIk: [kx + Lu * 0.8, ayakY], dizYon: [0.3, 1], ayakAci: 90, ayakAcik: 0.18, dirsekYon: [0.1, -1], dirsekAcik: 0.12 },
      adim: dongu({ kolIk: [oX + 0.02, gd + kol * 0.9, oz + 0.01] }, { kolIk: [oX + 0.04, R.pazu[0] + L.onkol * 0.96, oz + 0.14] }, 1.2, 0.95) }; }
  { // eğimli sehpa: oturak ve A derece yatık sırtlık
    const A = 40, t = A - 90, hs = by * 0.82, k0 = [0.1, hs + R.uyluk[0]], eks = [sn(t), cs(t)], on = [cs(t), -sn(t)], om0 = omuzNok(k0, t);
    const sirt = (u) => [k0[0] + eks[0] * u - on[0] * (gd + 0.035), k0[1] + eks[1] * u - on[1] * (gd + 0.035)], s1 = sirt(L.govde + KAFA * 1.7);
    const gb = (o) => Object.assign(o, { renk: 'govde', yuv: 0.016 }), xa = k0[0] + 0.12, xb = s1[0] + 0.12; // eğimli sehpa: minderler + omurga, ön ayak, arka destek, yerde enine ayaklar
    const egimli = { ped: [levha([k0[0] - 0.12, hs - 0.035], [k0[0] + 0.3, hs - 0.035], 0.07, 0.15), levha(sirt(-0.04), s1, 0.07, 0.15), gb({ a: [xa, 0.03], b: [xa, hs - 0.07], kalin: 0.055, z: 0.0275 }), gb({ a: [xb - 0.03, 0.02], b: [xa + 0.03, 0.02], kalin: 0.04, z: 0.03 }), ...[xa, xb].map((x) => gb({ a: [x - 0.03, 0.02], b: [x + 0.03, 0.02], kalin: 0.04, z: 0.2 }))], direk: [cubuk([xb, 0.035, 0], [(sirt(0.3)[0] + s1[0]) / 2, (sirt(0.3)[1] + s1[1]) / 2 - 0.02, 0], 0.026)] };
    const otur = { kalca: k0, govde: t, kafaOn: yat + 0.008, bakis: 34, bacakIk: [k0[0] + bacak * 0.6, ayakY], dizYon: [0.3, 1], ayakAci: 90, ayakAcik: 0.2, dirsekYon: [0.3, -1] };
    const gogus = [om0[0] + on[0] * (gd + 0.04) + eks[0] * -0.03, om0[1] + on[1] * (gd + 0.04) + eks[1] * -0.03];
    const egimliT = (ad, ekipman, ust, alt, ortak) => Object.assign({ ad, ekipman, kamera: [0.85, 0.42, 0.8], ortak: Object.assign({}, otur, ortak), adim: dongu({ kolIk: ust }, { kolIk: alt }, 1.2, 0.95) }, egimli);
    T.incline_bb = egimliT('Incline Bench Press', ['halter'], [om0[0] + 0.1, om0[1] + kol * 0.88, tutus], [gogus[0], gogus[1], tutus], { dirsekAcik: 0.07 });
    T.incline_db = egimliT('Incline Dumbbell Press', ['dambil'], [om0[0] + 0.1, om0[1] + kol * 0.88, oz + 0.01], [gogus[0] - 0.02, gogus[1] - 0.04, oz + 0.12], { dirsekAcik: 0.1 });
    T._egimli = { A, t, hs, k0, eks, on, om0, sirt, s1, egimli, otur }; // biceps ve çekme tarifleri de aynı sehpayı kullanır
  }
  // bant göğüs press: bant arkada omuz hizasında sabit
  T.band_chest_press = { ad: 'Band Chest Press', ekipman: [], kamera: K_YAN, direk: kazik(-0.62, omuzY0 + 0.06), ip: (k) => [1, -1].flatMap((y) => { const e = k.kollar[y].el, s = [k.omuz[0] - gd - 0.07, omuzY0 + 0.11, y * (oz + 0.04)], u = [e[0], e[1] + R.el - 0.004, e[2]]; const om3 = k.kollar[y].omuz; return [{ yol: [[-0.62, omuzY0, 0], s, [om3[0] + 0.02, om3[1] + R.pazu[0] + 0.024, om3[2]], u], r: 0.012, kose: 0.08 }]; }), /* bant elin üstüne teğet biter, omzun arkasında kıvrılır */ /* bant sırtın arkasından, kolların üstünden ele gelir */ ortak: Object.assign({}, AY, { govde: 4, uyluk: 0, baldir: 0, dirsekYon: [-1, -0.45], dirsekAcik: 0.1 }),
    adim: dongu({ kolIk: om(0.13, -0.05, oz - 0.0) }, { kolIk: om(KOL * 0.97, -0.02, oz - 0.06) }, 0.8, 1.0, 0.3, 0.3) };
  { // landmine press: çubuğun bir ucu önde yerde; eller göğüsten yukarı ve hafif öne, çubuğun çizdiği yay üstünde
    const px = 1.05, k0 = ayaktan(AY.ayakSabit, 0, 0).kalca, o0 = omuzNok(k0, 6), S = [o0[0] + 0.17, o0[1] - 0.03], r = Math.hypot(S[0] - px, S[1] - 0.03), a0 = Math.atan2(S[1] - 0.03, S[0] - px);
    let d = 0, E = S; while (d < 40 && Math.hypot(E[0] - o0[0], E[1] - o0[1]) < KOL * 0.96) { d += 0.5; E = [px + r * Math.cos(a0 - rad(d)), 0.03 + r * Math.sin(a0 - rad(d))]; }
    T.landmine = { ad: 'Landmine Press', ekipman: ['landmine'], landmine: { x: px, plaka: -0.2, uc: 0.07 }, kamera: [1, 0.3, 0.55], ortak: Object.assign({}, AY, { govde: 6, uyluk: 0, baldir: 0, dirsekYon: [0.1, -1], dirsekAcik: 0.07 }), adim: dongu({ kolIk: [S[0], S[1], 0.07] }, { kolIk: [E[0], E[1], 0.07] }, 0.9, 1.1, 0.3, 0.3) }; }

  // =================== DİKEY İTME (baş üstü: kol uzar) ===================
  { // halter yüzün önünden kafanın çevresinde yay çizerek baş üstüne çıkar
    const rr = KAFA + 0.045, yay = (fi, z) => (c) => [c.omuz[0] + rr * cs(fi), c.omuz[1] + kafaM + rr * sn(fi), z], raf = (z) => (c) => [c.omuz[0] + gd + R.el + 0.02, c.omuz[1] + 0.03, z];
    const P = (f) => ({ kolIk: f });
    const cikIn = (yol) => [{ poz: P(yol[0]), sure: 0.35, bekle: true }, ...yol.slice(0, -1).map((f, i) => ({ poz: P(f), sure: i === 0 ? 0.3 : 0.2 })), { poz: P(yol[yol.length - 1]), sure: 0.35, bekle: true }, ...yol.slice(1).reverse().map((f) => ({ poz: P(f), sure: 0.24 }))];
    const ayakta = Object.assign({}, AY, { govde: 1, uyluk: 0, baldir: 0, dirsekYon: [0.4, -1], dirsekAcik: 0.05, bakis: 42, kolEsner: ESN });
    const zb = oz + 0.1;
    T.ohp = { ad: 'Overhead Press', ekipman: ['halter'], kamera: [0.62, 0.2, 1], ortak: ayakta, adim: cikIn([raf(zb), yay(-18, zb), yay(15, zb), yay(45, zb), yay(72, zb), yay(88, zb)]) };
    // dambıl, kettlebell, bant: ağırlık kafanın yanından dik çıkar
    const yanAlt = om(0.02, 0.1, oz + 0.17), yanUst = om(0.02, kafaT + 0.05, oz + 0.09), yanOrtak = Object.assign({}, ayakta, { dirsekYon: [0.1, -1], dirsekAcik: 0.1 });
    T.db_ohp = { ad: 'Dumbbell Shoulder Press', ekipman: ['dambil'], kamera: K_CAPRAZ, ortak: yanOrtak, adim: dongu(P(yanAlt), P(yanUst), 0.9, 1.1, 0.35, 0.35) };
    T.band_ohp = { ad: 'Band Overhead Press', ekipman: [], kamera: K_CAPRAZ, ip: ayakIpArka, ortak: yanOrtak, adim: dongu(P(yanAlt), P(yanUst), 0.9, 1.1, 0.35, 0.35) };
    const onde2 = om(0.3, 0.0, 0.16);
    T.arnold = { ad: 'Arnold Press', ekipman: ['dambil'], kamera: K_CAPRAZ, ortak: yanOrtak, adim: [{ poz: Object.assign(P(onde2), { dambilAci: 90 }), sure: 0.35, bekle: true }, { poz: Object.assign(P(onde2), { dambilAci: 90 }), sure: 0.5 }, { poz: Object.assign(P(yanAlt), { dambilAci: 0 }), sure: 0.6 }, { poz: Object.assign(P(yanUst), { dambilAci: 0 }), sure: 0.35, bekle: true }, { poz: Object.assign(P(yanUst), { dambilAci: 0 }), sure: 0.65 }, { poz: Object.assign(P(yanAlt), { dambilAci: 0 }), sure: 0.55 }] };
    // kettlebell elde: sap avuçta, gövde bileğin dışına yaslı (Batu, 6 Aralık: havada duruyordu)
    T.kb_press = { ad: 'Kettlebell Press', ekipman: ['kettlebell'], kb: { tek: true, yon3: [0, -0.5, 0.87], uzak: 0.15 }, kamera: K_CAPRAZ, ortak: Object.assign({}, yanOrtak, { dirsekYon: [0.3, -1], dirsekAcik: -0.03, kolIkUzak: sark(), dirsekYonUzak: [-1, 0.2] }), adim: dongu(P(om(0.1, 0.06, oz + 0.07)), P(om(0.02, kafaT + 0.06, oz + 0.1)), 0.9, 1.1, 0.35, 0.35) };
    // baş üstü triceps: tek dambıl kafanın arkasına iner; kol bu harekette baştan sona uzun
    T.oh_ext = { ad: 'Overhead Dumbbell Extension', ekipman: ['dambilTek'], tekYon: 'asili', kamera: K_YAN, ortak: Object.assign({}, ayakta, { kolUzat: 1.3, kolEsner: ESN, dirsekYon: [0.4, 1], dirsekAcik: 0.13 }), // dambıl üst ucundan tutulur, başın arkasında dik sarkar (Batu, 6 Aralık)
      adim: dongu(P(om(-0.27, kafaM + 0.25, 0.1)), P(om(-0.31, kafaM - 0.02, 0.1)), 0.9, 1.0, 0.3, 0.3) };
  }
  { // pike şınav: kalça yukarıda ters V, baş ellerin önüne iner
    const pike = (el, d) => ({ ayakSabit: [0, ucY], uyluk: el - 90, baldir: el - 90, govde: 90 + d }), u = pike(58, 50), oU = omuzNok([bacak * cs(58), ucY + bacak * sn(58)], u.govde);
    T.pike_pushup = { ad: 'Pike Push-up', ekipman: [], kamera: K_YAN, ortak: { kafaOlcek: 0.8, kolUzat: 1.12, /* kafa küçük, kol biraz uzun: baş yere çarpmaz (Batu, 6 Aralık) */ ayakAci: ucAci, ayakAcik: 0.1, kolIk: [oU[0] + 0.16, elY, oz + 0.06], dirsekYon: [-0.25, 1], dirsekAcik: 0.08 }, adim: dongu(u, pike(55, 54), 1.0, 0.9) }; }
  { // duvarda amut şınavı: sırt duvara dönük, topuklar duvarda; kol baştan sona uzun
    const ku = 1.45, wx = gd + 0.04, kx = wx - R.ayak[0] - 0.005, omUst = elY + kol * ku * 0.97, omAlt = kafaM + KAFA * 1.02;
    T.hs_pushup = { ad: 'Wall Handstand Push-up', ekipman: [], kamera: [-0.55, 0.22, 1], ped: [Object.assign(duvar(wx + 0.03, omUst + gov + bacak + 0.2), { z: 0.42 })],
      ortak: { govde: 180, uyluk: 180, baldir: 180, ayakAci: -90, ayakAcik: 0.1, yuz: 180, kafaOn: yat, kolUzat: ku, kolIk: [kx - 0.03, elY, oz + 0.07], dirsekYon: [-0.2, 1], dirsekAcik: 0.09 }, adim: dongu({ kalca: [kx, omUst + gov] }, { kalca: [kx, omAlt + gov] }, 1.2, 1.0) }; }
  { // paralel bar dips
    const hB = bacak * 0.55 + 0.45, zb = oz + 0.03, kK = (o, t) => [o[0] - sn(t) * gov, o[1] - cs(t) * gov];
    T.dips = { ad: 'Parallel Bar Dips', ekipman: [], kamera: K_CAPRAZ, direk: [-1, 1].flatMap((s) => [cubuk([-0.34, hB, s * zb], [0.3, hB, s * zb], 0.02), cubuk([-0.34, 0, s * zb], [-0.34, hB, s * zb], 0.02)]),
      ortak: { kolIk: [0, hB + elY, zb], dirsekYon: [-0.6, 1], dirsekAcik: 0.02, uyluk: 8, baldir: -75, ayakAci: -20, ayakAcik: 0.1 }, adim: dongu({ kalca: kK([0.0, hB + elY + KOL * 0.99], 5), govde: 5 }, { kalca: kK([0.07, hB + elY + kol * 0.42], 18), govde: 18 }, 1.1, 0.95) }; }
  { // sandalye dips: eller arkada kenarda, topuklar yerde
    const hB = bacak * 0.5 + 0.09, xE = -0.14, kK = (o, t) => [o[0] - sn(t) * gov, o[1] - cs(t) * gov], poz = (o, t) => { const k = kK(o, t); return { kalca: k, govde: t, bacakIk: [k[0] + Math.sqrt(Math.max(0.05, Math.pow(bacak * 0.97, 2) - Math.pow(k[1] - ayakY, 2))) * 1.0, ayakY] }; };
    const ustP = poz([0.0, hB + elY + KOL * 0.98], -2), altP = poz([0.05, hB + elY + kol * 0.4], 4); altP.bacakIk = ustP.bacakIk;
    T.bench_dips = { ad: 'Bench Dips', ekipman: [], kamera: K_CAPRAZ, ped: [levha([xE - 0.24, hB - 0.035], [xE + 0.04, hB - 0.035], 0.07, 0.5), ...[1, -1].map((s) => ({ a: [xE - 0.1, 0], b: [xE - 0.1, hB - 0.07], kalin: 0.1, z: 0.05, zc: s * 0.4, renk: 'acik' }))],
      ortak: { kolIk: [xE, hB + elY, oz + 0.02], dirsekYon: [-0.7, 1], dirsekAcik: 0.02, dizYon: [0.2, 1], ayakAci: 150, ayakAcik: 0.12 }, adim: dongu(ustP, altP, 1.1, 0.95) }; }
  // skull crusher: halter alnın üstüne iner; kol baştan sona uzun
  T.skull = yatarak('Skull Crusher', ['halter'], [omX + 0.0, kY + kol * 1.3, 0.13], [omX - kafaM + 0.03, kY + yat + KAFA + 0.07, 0.13], { ortak: { kolUzat: 1.35, kolEsner: ESN, dirsekYon: [0.7, 1], dirsekAcik: 0.02 } });
  // bant pushdown: bant önde yüksekte sabit; üst kol yerinde, ön kol aşağı açılır
  T.band_pushdown = { ad: 'Band Pushdown', ekipman: [], kamera: K_YAN, direk: kazik(0.5, omuzY0 + 0.55), ip: elIp([0.5, omuzY0 + 0.5, 0]), ortak: Object.assign({}, AY, { govde: 7, uyluk: 2, baldir: -2, pazu: 6, elAcik: -0.07 }), adim: dongu({ onkol: 112 }, { onkol: 8 }, 0.7, 0.9, 0.3, 0.3) };
  // kickback: gövde öne eğik, üst kol gövdeye paralel; ön kol geriye düzleşir
  T.db_kickback = { ad: 'Dumbbell Kickback', ekipman: ['dambil'], dambilYon: 'on', kamera: K_YAN, ortak: Object.assign({}, AY, { govde: 66, uyluk: 26, baldir: -8, pazu: -72, elAcik: 0.03 }), adim: dongu({ onkol: 4 }, { onkol: -72 }, 0.7, 0.9, 0.3, 0.35) };

  // =================== YATAY ÇEKME ===================
  { // öne eğik row: gövde sabit, ağırlık sarkık koldan karna çekilir
    const EG = { govde: 58, uyluk: 28, baldir: -10 }, onDiz = (c) => c.diz[0] + R.baldir[0] + 0.06, zr = oz + 0.08;
    const egik = Object.assign({}, AY, EG, { ayakAcik: 0.15, dirsekYon: [-1, 0.7], dirsekAcik: 0.04 });
    T.row = { ad: 'Barbell Row', ekipman: ['halter'], kamera: K_YAN, ortak: egik, adim: dongu({ kolIk: sarkX(onDiz, zr) }, { kolIk: gv(0.1, gd + 0.035, zr) }, 0.8, 1.0, 0.3, 0.3) };
    T.tbar = { ad: 'T-bar Row', ekipman: ['landmine'], landmine: { x: -1.0, plaka: 0.13, uc: 0.24, r: 0.105, kalin: 1.8 }, kamera: [0.75, 0.3, 0.8], ortak: Object.assign({}, egik, { ayakAcik: 0.2, kolUzat: 1.3 }) /* küçük plaka ve uzun kol: çekiş yolu uzar */, adim: dongu({ kolIk: (c) => { const q = sarkX(onDiz, 0.07)(c); return [q[0], q[1] - 0.1, q[2]]; } /* altta kol uzar, plaka yere yaklaşır */ }, { kolIk: (c) => { // çekişin sonu: plakanın üst kenarı gövdeye teğet (Batu, 6 Aralık). El gövdenin önünde, plaka tam değene kadar yukarı gelir.
        const us = [sn(c.t), cs(c.t)], ov = [cs(c.t), -sn(c.t)]; let H = null;
        for (let f = gd + 0.04; f < gd + 0.5; f += 0.005) { H = [c.kalca[0] + us[0] * 0.14 + ov[0] * f, c.kalca[1] + us[1] * 0.14 + ov[1] * f]; const dx = H[0] + 1.0, dy = H[1] - 0.03, dn = Math.hypot(dx, dy), d = [dx / dn, dy / dn], rim = [H[0] + d[0] * 0.13 - d[1] * 0.105, H[1] + d[1] * 0.13 + d[0] * 0.105]; if ((rim[0] - c.kalca[0]) * ov[0] + (rim[1] - c.kalca[1]) * ov[1] >= gd + 0.008) break; }
        return [H[0], H[1], 0.07]; } }, 0.8, 1.0, 0.3, 0.3) };
    // kettlebell row: bir el kutuda destekte, öbür kol çeker
    const k0 = ayaktan(AY.ayakSabit, EG.baldir, EG.uyluk).kalca, o0 = omuzNok(k0, EG.govde), hK = o0[1] - kol * 0.72, dx = o0[0] + 0.2;
    T.kb_row = { ad: 'Kettlebell Row', ekipman: ['kettlebell'], kb: { tek: true }, kamera: K_YAN, ped: [kutu(dx - 0.12, dx + 0.2, hK, 0.3)], ortak: Object.assign({}, egik, { kolIkUzak: [dx, hK + elY, oz], dirsekYonUzak: [-1, 0.2] }), adim: dongu({ kolIk: sarkX((c) => c.omuz[0] - 0.02, oz + 0.04) }, { kolIk: om(-0.07, -0.17, oz + 0.06) }, 0.8, 1.0, 0.3, 0.3) };
  }
  { // göğüs destekli row: eğimli minderde yüzüstü
    const t = 50, on = [cs(t), -sn(t)], eks = [sn(t), cs(t)], k0 = [0, ucY + Math.sqrt(Math.pow(bacak * 0.97, 2) - 0.09)], pd = (u) => [k0[0] + eks[0] * u + on[0] * (gd + 0.035), k0[1] + eks[1] * u + on[1] * (gd + 0.035)], p0 = pd(0.0), p1 = pd(gov + 0.03), pm = pd(gov * 0.5);
    T.cs_row = { ad: 'Chest-supported Dumbbell Row', ekipman: ['dambil'], dambilYon: 'on', kamera: K_YAN, ped: [levha(p0, p1, 0.07, 0.15)], direk: [cubuk([pm[0] + 0.03, 0, 0], [pm[0] + 0.03, pm[1] - 0.03, 0], 0.024), cubuk([pm[0] - 0.2, 0.02, 0], [pm[0] + 0.3, 0.02, 0], 0.02)],
      ortak: { kalca: k0, govde: t, bacakIk: [k0[0] - 0.3, ucY], dizYon: [1, 0.2], ayakAci: ucAci, ayakAcik: 0.14, dirsekYon: [-1, 0.6], dirsekAcik: 0.05 }, adim: dongu({ kolIk: sarkX((c) => c.omuz[0] + 0.02, oz + 0.03) }, { kolIk: om(-0.07, -0.16, oz + 0.07) }, 0.8, 1.0, 0.3, 0.3) }; }
  { // ters çekiş: gövde düz, topuk yerde sabit; göğüs bara (ya da masa kenarına) çekilir
    const X0 = govdeBoy, zg = oz + 0.1, poz = (e) => ({ ayakSabit: [X0, ayakY], uyluk: 90 - e, baldir: 90 - e, govde: e - 90, ayakAci: 172 - e });
    const omz = (e) => [X0 - cs(e) * govdeBoy, ayakY + sn(e) * govdeBoy], gogus = (e) => { const u = bacak + gov - 0.07; return [X0 - cs(e) * u + sn(e) * (gd + 0.035), ayakY + sn(e) * u + cs(e) * (gd + 0.035)]; };
    const hB = 0.22 + kol, r = erim(zg);
    let eU = 60; while (eU > 5 && gogus(eU)[1] > hB) eU -= 0.5; const bx = gogus(eU)[0];
    let eA = eU; while (eA > 1 && Math.hypot(omz(eA)[0] - bx, omz(eA)[1] - hB) < r * 0.995) eA -= 0.5;
    const ters = (ad, ek) => Object.assign({ ad, ekipman: [], kamera: [0.55, 0.3, 1], ortak: { kolIk: [bx, hB, zg], dirsekYon: [-0.3, -1], dirsekAcik: 0.1, ayakAcik: 0.1, bakis: 40 }, adim: dongu(poz(eA), poz(eU), 0.8, 1.0, 0.3, 0.3) }, ek);
    T.inverted_row = ters('Inverted Row', { direk: barfiks(bx, hB) });
    T.table_row = ters('Table Inverted Row', { ped: [levha([bx - 0.015, hB + 0.035], [bx + 0.95, hB + 0.035], 0.04, 0.52)], direk: [[bx + 0.08, 1], [bx + 0.08, -1], [bx + 0.88, 1], [bx + 0.88, -1]].map(([x, y]) => cubuk([x, 0, y * 0.47], [x, hB + 0.015, y * 0.47], 0.02)) });
  }
  // bant row: yerde oturarak, bant ayaklarda
  // bant iki tabanın çevresinden dolanır, uçları ellere gelir (Batu, 6 Aralık: bant görünmüyordu)
  T.band_row = { ad: 'Band Row', ekipman: [], kamera: K_YAN, ip: (k) => { const b = k.bacaklar[1].bilek, x = b[0] + R.ayak[0] + 0.014, y = b[1] + L.ayak * 0.55, z = Math.abs(b[2]) + R.ayak[0] + 0.02; return [{ yol: [k.kollar[1].el, [x, y, z], [x, y, -z], k.kollar[-1].el], r: 0.012, kose: 0.08 }]; },
    ortak: { kalca: [0, R.uyluk[0] + 0.005], bacakIk: [bacak * 0.94, ayakY], dizYon: [0, 1], ayakAci: 176, ayakAcik: 0.12, dirsekYon: [-1, -0.2], dirsekAcik: 0.05 }, adim: dongu({ govde: 6, kolIk: om(KOL * 0.94, -0.12, oz - 0.05) }, { govde: -5, kolIk: om(0.03, -0.2, oz + 0.02) }, 0.8, 1.0, 0.3, 0.3) };

  // =================== DİKEY ÇEKME (asılı: kol uzar) ===================
  const asili = (() => { // bar baş üstünde; asılıyken kol uzar, çekerken kafa barın arkasından geçer
    const Lh = kafaT + 0.06, bos = 0.27, hB = bos + bacak + gov * cs(14) + Lh + R.ayak[0];
    const kK = (o, t) => [o[0] - sn(t) * gov, o[1] - cs(t) * gov];
    const P = (o, t, ek) => Object.assign({ kalca: kK(o, t), govde: t }, ek);
    return { hB, alt: (ek) => P([0, hB - Lh], -14, ek), orta: (ek) => P([-0.21, hB - 0.37], -19, ek), ust: (ek) => P([-0.18, hB - 0.1], -20, ek),
      ortak: (zg, ek) => Object.assign({ kolIk: [0, hB, zg], kolEsner: ESN, dirsekYon: [-0.2, -1], dirsekAcik: 0.08, uyluk: 10, baldir: -8, ayakAci: 55, ayakAcik: 0.1, bakis: 42 }, ek), bar: barfiks(0, hB) }; })();
  { const A = asili, cek = (ad, zg, ortak, o = {}) => Object.assign({ ad, ekipman: [], kamera: [0.6, 0.12, 1], doluluk: 0.92, direk: A.bar, ortak: A.ortak(zg, ortak),
      adim: o.adim || [{ poz: A.alt(), sure: 0.35, bekle: true }, { poz: A.alt(), sure: 0.5 }, { poz: A.orta(), sure: 0.4 }, { poz: A.ust(), sure: 0.35, bekle: true }, { poz: A.ust(), sure: 0.5 }, { poz: A.orta(), sure: 0.6 }] }, o.ek);
    T.pullup = cek('Pull-up', oz + 0.14);
    T.chinup = cek('Chin-up', oz - 0.05, { dirsekYon: [0.5, -1], dirsekAcik: 0.02 });
    T.assisted_pullup = cek('Band-assisted Pull-up', oz + 0.14, { uyluk: 38, baldir: -62 }, { ek: { ip: (k) => { const d = k.bacaklar[1].diz, x = d[0] + 0.03, y = d[1] - R.baldir[0] - 0.012, z = 0.2; return [{ yol: [[0, A.hB, 0.27], [x, y, z], [x, y, -z], [0, A.hB, -0.27]], r: 0.012, kose: 0.1 }]; } } }); // bant bardan iki kol iner, dizlerin altında birleşir (Batu, 6 Aralık)
    T.negative_pullup = cek('Negative Pull-up', oz + 0.14, {}, { adim: [{ poz: A.ust(), sure: 0.4, bekle: true }, { poz: A.ust(), sure: 1.3, egri: 'dogrusal' }, { poz: A.orta(), sure: 1.9, egri: 'dogrusal' }, { poz: A.alt(), sure: 0.35, bekle: true }, { poz: A.alt(), sure: 0.3, egri: 'hizlan' }, { poz: A.orta(), sure: 0.3, egri: 'yavasla' }] });
    T.dead_hang = { ad: 'Dead Hang', ekipman: [], kamera: [0.6, 0.12, 1], doluluk: 0.92, direk: A.bar, ortak: A.ortak(oz + 0.1), adim: tut(A.alt(), A.alt({ uyluk: 6 }), 1.6) };
    // asılı karın: diz çekme ve düz bacak kaldırma
    T.hanging_raise = { ad: 'Hanging Knee Raise', ekipman: [], kamera: [0.6, 0.12, 1], doluluk: 0.92, direk: A.bar, ortak: A.ortak(oz + 0.1), adim: dongu(A.alt({ uyluk: 6, baldir: -4 }), A.alt({ uyluk: 100, baldir: 14, govde: -18 }), 0.8, 1.0, 0.3, 0.35) };
    T.bar_leg_raise = { ad: 'Hanging Leg Raise', ekipman: [], kamera: [0.6, 0.12, 1], doluluk: 0.92, direk: A.bar, ortak: A.ortak(oz + 0.1), adim: dongu(A.alt({ uyluk: 6, baldir: 2 }), A.alt({ uyluk: 92, baldir: 90, govde: -20, ayakAci: 110 }), 0.9, 1.1, 0.3, 0.35) };
  }
  { // bant pulldown: dizüstü, bant önde yüksekte sabit
    const dy = R.baldir[0], oY = dy + Lu + gov, ax = 0.75, ay = oY + kol * 1.75, n = Math.hypot(ax, ay - oY);
    T.band_pulldown = { ad: 'Band Pulldown', ekipman: [], kamera: K_YAN, direk: kazik(ax, ay + 0.05), ip: elIp([ax, ay, 0]), ortak: { ayakSabit: [-Lb, dy], baldir: -90, ayakAci: -90, ayakAcik: 0.12, uyluk: 0, govde: 3, dirsekYon: [-0.2, -1], dirsekAcik: 0.08 },
      adim: dongu({ kolIk: om(KOL * 0.95 * ax / n, KOL * 0.95 * (ay - oY) / n, oz + 0.04) }, { kolIk: om(0.1, -0.02, oz + 0.1) }, 0.8, 1.0, 0.3, 0.3) }; }
  // pullover: tek dambıl göğsün üstünden kafanın ardına yay çizer
  { const P = (x, y) => ({ kolIk: [omX + x, kY + y, 0.13] }), yol = [P(0, kol * 0.95), P(-0.2, 0.56), P(-0.48, 0.38), P(-kafaUz - 0.07, 0.14)];
    T.db_pullover = yatarak('Dumbbell Pullover', ['dambilTek'], null, null, { ortak: { kolEsner: ESN, dirsekYon: [-0.3, 1], dirsekAcik: 0.02 }, ek: { tekYon: 'kol' },
      adim: [{ poz: yol[0], sure: 0.35, bekle: true }, { poz: yol[0], sure: 0.4 }, { poz: yol[1], sure: 0.4 }, { poz: yol[2], sure: 0.4 }, { poz: yol[3], sure: 0.35, bekle: true }, { poz: yol[3], sure: 0.4 }, { poz: yol[2], sure: 0.4 }, { poz: yol[1], sure: 0.4 }] }); }

  // =================== BICEPS ===================
  { const ayaktaK = { ayakSabit: [0, ayakY], ayakAci: 90, ayakAcik: 0.13, govde: 2, uyluk: 0, baldir: 0, dirsekAcik: 0.04, elAcik: 0.09 }, bukum = dongu({ pazu: 3, onkol: 5 }, { pazu: -8, onkol: 138 }, 0.95, 1.15, 0.3, 0.25); // eller biraz açık: dambıl uyluğa ve gövdeye girmesin
    T.curl = { ad: 'Dumbbell Curl', ekipman: ['dambil'], ortak: ayaktaK, adim: bukum };
    T.hammer = { ad: 'Hammer Curl', ekipman: ['dambil'], dambilYon: 'on', ortak: ayaktaK, adim: bukum };
    T.band_curl = { ad: 'Band Curl', ekipman: [], ip: ayakIp, ortak: ayaktaK, adim: bukum };
    T.bb_curl = { ad: 'Barbell Curl', ekipman: ['halter'], kamera: K_CAPRAZ, ortak: Object.assign({}, ayaktaK, { elAcik: 0.06 }), adim: dongu({ pazu: 12, onkol: 16 }, { pazu: -6, onkol: 136 }, 0.95, 1.15, 0.3, 0.25) };
    // preacher: oturarak, üst kol eğik minderde sabit
    // preacher: oturak yüksekte, uyluk öne doğru alçalır; minder kısa ve dik: dizler mindere girmez (Batu, 6 Aralık)
    const k0 = ayaktan([0, ayakY], -8, 72).kalca, tg = 12, o0 = omuzNok(k0, tg), pa = 64, yon = [sn(pa), -cs(pa)], nrm = [-cs(pa), -sn(pa)], of = R.pazu[0] + 0.04, u0 = (gd + 0.035 - nrm[0] * (of - 0.03)) / yon[0]; // u0: minderin üst ucu göğsün hemen önünde
    const a = [o0[0] + yon[0] * u0 + nrm[0] * of, o0[1] + yon[1] * u0 + nrm[1] * of], b = [o0[0] + yon[0] * (u0 + 0.24) + nrm[0] * of, o0[1] + yon[1] * (u0 + 0.24) + nrm[1] * of], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], sy = k0[1] - R.uyluk[0], gv_ = (o) => Object.assign(o, { renk: 'govde', yuv: 0.016 });
    T.preacher = { ad: 'Preacher Curl', ekipman: ['dambil'], kamera: K_YAN, ped: [levha(a, b, 0.06, 0.32), levha([k0[0] - 0.14, sy - 0.03], [k0[0] + 0.06, sy - 0.03], 0.06, 0.16), gv_({ a: [k0[0] - 0.04, 0.03], b: [k0[0] - 0.04, sy - 0.06], kalin: 0.06, z: 0.03 }), gv_({ a: [k0[0] - 0.07, 0.02], b: [k0[0] - 0.01, 0.02], kalin: 0.04, z: 0.22 }), gv_({ a: [m[0] + 0.14, 0.02], b: [m[0] + 0.2, 0.02], kalin: 0.04, z: 0.22 }), gv_({ a: [k0[0] - 0.04, 0.02], b: [m[0] + 0.17, 0.02], kalin: 0.04, z: 0.03 })], direk: [cubuk([m[0] + 0.17, 0.035, 0], [m[0] + 0.04, m[1] - 0.03, 0], 0.03)],
      ortak: { ayakSabit: [0, ayakY], ayakAci: 90, ayakAcik: 0.16, uyluk: 72, baldir: -8, govde: tg, pazu: pa, elAcik: 0.0 }, adim: dongu({ onkol: 70 }, { onkol: 196 }, 0.95, 1.15, 0.3, 0.25) };
    // eğimli sehpada curl: kollar gövdenin gerisinde sarkar
    const G = T._egimli;
    T.incline_curl = Object.assign({ ad: 'Incline Dumbbell Curl', ekipman: ['dambil'], kamera: [0.85, 0.3, 0.9], ortak: Object.assign({}, G.otur, { elAcik: 0.1, dirsekAcik: 0.04 }), adim: dongu({ pazu: 0, onkol: 6 }, { pazu: -4, onkol: 138 }, 0.95, 1.15, 0.3, 0.25) }, G.egimli);
  }

  // =================== KARIN, BOYUN ===================
  { // plank: ön kollar yerde, gövde tek çizgi
    const oy = R.pazu[1] + L.pazu, e = der(Math.asin((oy - ucY) / govdeBoy));
    T.plank = { ad: 'Plank', ekipman: [], kamera: K_YER, ortak: Object.assign(sinavPoz(e), { ayakAci: ucAci, ayakAcik: 0.08, pazu: 0, onkol: 90, elAcik: 0.02 }), adim: tut({ kafa: -6 }, { kafa: -2 }) };
    const sirt = { kalca: [0.1, gd], ayakAcik: 0.14, bakis: 36 };
    T.crunch = { ad: 'Crunch', ekipman: [], kamera: [0.7, 0.3, 1], ortak: Object.assign({}, sirt, { bacakIk: [0.1 + Lu * 0.85, ayakY], dizYon: [0.2, 1], ayakAci: 90, kolIk: gv(gov - 0.1, gd + 0.02, 0.1), dirsekYon: [0, -1], dirsekAcik: 0.12 }), adim: dongu({ govde: -90, kafaOn: yat, kafa: 0 }, { govde: -48, kafaOn: 0.0, kafa: 16 }, 0.7, 0.9, 0.3, 0.35) }; // gövde daha çok kapanır, çene göğse yaklaşır (Batu, 6 Aralık)
    T.leg_raise = { ad: 'Lying Leg Raise', ekipman: [], kamera: [0.7, 0.3, 1], ortak: Object.assign({}, sirt, { govde: -90, kafaOn: yat, kolIk: [0.1 - gov + KOL * 0.93, elY, oz + 0.08], dirsekYon: [0, 1] }), adim: dongu({ uyluk: 96, baldir: 96, ayakAci: 96 }, { uyluk: 176, baldir: 176, ayakAci: 176 }, 0.9, 1.2, 0.3, 0.3) };
  }
  // boyun izometrik: el alna bastırır, baş kıpırdamaz
  T.neck_iso = { ad: 'Neck Isometrics', ekipman: [], kamera: K_CAPRAZ, ortak: Object.assign({}, AY, DUR, { kolIk: kafaya(KAFA * 0.93, 0.02, 0.15), dirsekYon: [0.3, -1], dirsekAcik: 0.06 }), adim: tut({ kafa: 0 }, { kafa: 3 }, 1.2) };

  // =================== PLİOMETRİK ===================
  { // bas(x, y, açı, boşluk): ayak ucu y yüksekliğindeki yüzeyin 'boşluk' kadar üstündeyken bileğin yeri (parmak ucunda bilek yükselir)
    const bas = (x = 0, y = 0, aci = 90, c = 0) => [x, y + Math.max(ayakY, R.ayak[1] + cs(aci) * L.ayak) + c];
    const S = (x = 0, y = 0) => ({ ayakSabit: bas(x, y), ayakAci: 90, govde: 3, uyluk: 0, baldir: 0, pazu: 4, onkol: 10 });             // duruş
    const D = (x = 0, y = 0) => ({ ayakSabit: bas(x, y), ayakAci: 90, govde: 36, uyluk: 62, baldir: -28, pazu: -50, onkol: -34 });       // çöküş, kollar geride
    const X = (x = 0, y = 0) => ({ ayakSabit: bas(x, y, 42), ayakAci: 42, govde: 5, uyluk: 2, baldir: -2, pazu: 150, onkol: 162 });      // kalkış anı, parmak ucunda
    const A = (x = 0, c = 0, ek) => Object.assign({ ayakSabit: bas(x, 0, 55, c), ayakAci: 55, govde: 4, uyluk: 14, baldir: -16, pazu: 158, onkol: 168 }, ek); // havada
    const I = (x = 0, y = 0) => ({ ayakSabit: bas(x, y, 62, 0.012), ayakAci: 62, govde: 8, uyluk: 12, baldir: -8, pazu: 70, onkol: 95 });  // yere değmeden hemen önce
    const N = (x = 0, y = 0, ek) => Object.assign({ ayakSabit: bas(x, y), ayakAci: 90, govde: 30, uyluk: 54, baldir: -25, pazu: 35, onkol: 70 }, ek); // iniş
    const ortak = { ayakAcik: 0.14, elAcik: 0.03 }, kam = K_YAN;
    T.squat_jump = { ad: 'Squat Jump', ekipman: [], kamera: kam, ortak, adim: [{ poz: S(), sure: 0.3, bekle: true }, { poz: S(), sure: 0.35 }, { poz: D(), sure: 0.14, egri: 'hizlan' }, { poz: X(), sure: 0.22, egri: 'yavasla' }, { poz: A(0, 0.3), sure: 0.22, egri: 'hizlan' }, { poz: I(), sure: 0.1 }, { poz: N(), sure: 0.4 }] };
    T.pogo = { ad: 'Pogo Jumps', ekipman: [], kamera: kam, ortak, adim: [{ poz: { ayakSabit: bas(0, 0, 76), ayakAci: 76, govde: 3, uyluk: 9, baldir: -10, pazu: 8, onkol: 80 }, sure: 0.07 }, { poz: { ayakSabit: bas(0, 0, 52), ayakAci: 52, govde: 3, uyluk: 3, baldir: -3, pazu: 2, onkol: 95 }, sure: 0.15, egri: 'yavasla' }, { poz: { ayakSabit: bas(0, 0, 48, 0.1), ayakAci: 48, govde: 3, uyluk: 2, baldir: -2, pazu: -2, onkol: 100 }, sure: 0.15, egri: 'hizlan' }, { poz: { ayakSabit: bas(0, 0, 52), ayakAci: 52, govde: 3, uyluk: 3, baldir: -3, pazu: 2, onkol: 95 }, sure: 0.05 }] };
    { const h = 0.34, bx = 0.74; // kutuya sıçrama: öne çık, kutuda doğrul, geri in
      T.box_jump = { ad: 'Box Jump', ekipman: [], kamera: kam, ped: [kutu(bx - 0.22, bx + 0.3, h, 0.32)], ortak,
        adim: [{ poz: S(), sure: 0.3, bekle: true }, { poz: S(), sure: 0.35 }, { poz: D(), sure: 0.14, egri: 'hizlan' }, { poz: X(0.06), sure: 0.2, egri: 'yavasla' }, { poz: A(bx * 0.6, h + 0.14, { uyluk: 72, baldir: -40, govde: 22 }), sure: 0.16, egri: 'hizlan' }, { poz: N(bx, h), sure: 0.4 }, { poz: S(bx, h), sure: 0.45, bekle: true },
          { poz: S(bx, h), sure: 0.3 }, { poz: D(bx, h), sure: 0.16, egri: 'yavasla' }, { poz: A(bx * 0.42, h + 0.04, { pazu: 40, onkol: 70 }), sure: 0.2, egri: 'hizlan' }, { poz: N(), sure: 0.4 }] }; }
    { const h = 0.25, ix = 0.5; // iniş tekniği: alçak kutudan in, inişi tut
      T.drop_landing = { ad: 'Drop Landing', ekipman: [], kamera: kam, ped: [kutu(-0.26, 0.13, h, 0.32)], ortak,
        adim: [{ poz: S(0, h), sure: 0.4, bekle: true }, { poz: S(0, h), sure: 0.3, egri: 'hizlan' }, { poz: A(ix * 0.55, h * 0.75, { pazu: 30, onkol: 60, govde: 10 }), sure: 0.2, egri: 'hizlan' }, { poz: I(ix), sure: 0.1 }, { poz: N(ix, 0, { govde: 34, uyluk: 62, baldir: -27 }), sure: 0.9, bekle: true }, { poz: N(ix, 0, { govde: 34, uyluk: 62, baldir: -27 }), sure: 0.5 },
          { poz: S(ix), sure: 0.3 }, { poz: D(ix), sure: 0.14, egri: 'hizlan' }, { poz: A(ix * 0.5, h + 0.1, { pazu: 60, onkol: 90 }), sure: 0.22, egri: 'yavasla' }, { poz: N(0, h, { govde: 20, uyluk: 36, baldir: -18 }), sure: 0.35 }] }; }
    { const yol = 1.0, Y = (p, y) => Object.assign(p, { yol: y }); // ileri sıçrama: figür yerinde, zemin kayar
      T.broad_jump = { ad: 'Broad Jump', ekipman: [], kamera: kam, ortak,
        adim: [{ poz: Y(S(), 0), sure: 0.3, bekle: true }, { poz: Y(S(), 0), sure: 0.35 }, { poz: Y(D(), 0), sure: 0.14, egri: 'hizlan' }, { poz: Y(X(), 0.06), sure: 0.2, egri: 'dogrusal' }, { poz: Y(A(0, 0.24, { uyluk: 58, baldir: -22, govde: 20, pazu: 110, onkol: 125 }), yol * 0.52), sure: 0.2, egri: 'dogrusal' }, { poz: Y(I(), yol * 0.96), sure: 0.08 }, { poz: Y(N(0, 0, { govde: 36, uyluk: 64, baldir: -28 }), yol), sure: 0.5, bekle: true }, { poz: Y(N(0, 0, { govde: 36, uyluk: 64, baldir: -28 }), yol), sure: 0.45 }, { poz: Y(S(), yol), sure: 0.2, bekle: true }] }; }
    // sağlık topu: göğüs pası duvara, yere vurma
    { const wx = 1.2, g = (dx, dy) => (c) => [c.omuz[0] + dx, c.omuz[1] + dy, 0.13], tp = (f) => (c) => { const q = f(c); return [q[0], q[1], 0]; }, G = g(0.25, -0.07), U = g(KOL * 0.95, -0.03); // top iki elin arasında, ortada (Batu, 6 Aralık: yakın elin içindeydi)
      const P1 = { govde: 3, kolIk: G, top: tp(G) }, P2 = { govde: 9, kolIk: U, top: tp(U) }, P3 = { govde: 9, kolIk: U, top: [wx - 0.03 - 0.09, omuzY0 - 0.02] };
      T.mb_chest_pass = { ad: 'Med Ball Chest Pass', ekipman: ['top'], kamera: K_YAN, ped: [Object.assign(duvar(wx, omuzY0 + 0.5), { z: 0.45 })], ortak: Object.assign({}, AY, { uyluk: 0, baldir: 0, dirsekYon: [-0.2, -1], dirsekAcik: 0.08 }),
        adim: [{ poz: P1, sure: 0.4, bekle: true }, { poz: P1, sure: 0.15, egri: 'hizlan' }, { poz: P2, sure: 0.2, egri: 'dogrusal' }, { poz: P3, sure: 0.3, egri: 'dogrusal' }, { poz: P2, sure: 0.3 }] };
      const Ust = g(-0.01, kafaT + 0.1), Alt = g(0.26, -0.3), Ond = g(KAFA + 0.2, kafaM + 0.02), Qo = { ayakSabit: [0, ayakY], ayakAci: 90, govde: 8, uyluk: 6, baldir: -4, kolIk: Ond, top: tp(Ond) };
      const Q1 = { ayakSabit: [0, R.ayak[1] + cs(62) * L.ayak], ayakAci: 62, govde: -3, uyluk: 0, baldir: 0, kolIk: Ust, top: tp(Ust) }, Q2 = { ayakSabit: [0, ayakY], ayakAci: 90, govde: 42, uyluk: 40, baldir: -16, kolIk: Alt, top: tp(Alt) }, Q3 = Object.assign({}, Q2, { top: [0.36, 0.092] });
      T.mb_slam = { ad: 'Med Ball Slam', ekipman: ['top'], kamera: K_YAN, ortak: { ayakAcik: 0.16, kolEsner: 1.52, dirsekYon: [0.2, -1], dirsekAcik: 0.06 },
        adim: [{ poz: Q1, sure: 0.35, bekle: true }, { poz: Q1, sure: 0.12, egri: 'hizlan' }, { poz: Qo, sure: 0.12, egri: 'dogrusal' }, { poz: Q2, sure: 0.09, egri: 'dogrusal' }, { poz: Q3, sure: 0.18, egri: 'yavasla' }, { poz: Q2, sure: 0.4, egri: 'hizlan' }, { poz: Qo, sure: 0.4, egri: 'yavasla' }] }; }
  }

  // =================== KABLO İSTASYONU ===================
  // COMEBACK. kablo kulesi (Batu, 6 Aralık): hepsi aynı ürün gibi durur; yalnız makaranın yüksekliği harekete göre değişir. Motor ilk halatın çıktığı yere makara ve taşıyıcı çizer; plakalar halat çekildikçe kalkar.
  // x: direğin ön yüzü (makara 4 cm önünde). yon: yığın direğin hangi yanında (figürden uzak taraf); 0 ise kule yanda durur (z) ve yığın dışa bakar.
  const kule = (x, h, z = 0, yon = 1) => ({ kule: [{ x, z, h: Math.max(h + 0.08, 0.86), dir: yon ? [yon, 0] : [0, z < 0 ? -1 : 1] }] });
  const elOrta = (k) => [0, 1, 2].map((i) => (k.kollar[1].el[i] + k.kollar[-1].el[i]) / 2);
  // halat uçları: düz bar (iki elin arasında), ip (düğümden iki ele), tek tutamak
  const barIp = (M, tas = 0.1) => (k) => { const a = k.kollar[1].el, b = k.kollar[-1].el; return [[M, elOrta(k)], [[a[0], a[1], a[2] + tas], [b[0], b[1], b[2] - tas], 0.013]]; };
  const ipIp = (M) => (k) => { const o = elOrta(k), d = [M[0] - o[0], M[1] - o[1], M[2] - o[2]], n = Math.hypot(...d) || 1, dg = [o[0] + d[0] / n * 0.1, o[1] + d[1] / n * 0.1, o[2] + d[2] / n * 0.1]; return [[M, dg], [dg, k.kollar[1].el, 0.011], [dg, k.kollar[-1].el, 0.011]]; };
  const tekIp = (M, uc) => (k) => [[M, uc(k)]];
  // kafanın çevresinde yay (baş üstü hareketlerde ağırlığın yolu) ve göğsün önü
  const cevre = (fi, z, rr = KAFA + 0.045) => (c) => [c.omuz[0] + rr * cs(fi), c.omuz[1] + kafaM + rr * sn(fi), z], gogusOnu = (z) => (c) => [c.omuz[0] + gd + R.el + 0.02, c.omuz[1] + 0.03, z];
  // kol yana açılır: 0 sarkık, 90 yatay
  const yanKol = (aci, dx = 0.02, oran = 0.985) => (c) => [c.omuz[0] + dx, c.omuz[1] - cs(aci) * KOL * oran, oz + sn(aci) * KOL * oran];
  const PK = (f, ek) => Object.assign({ kolIk: f }, ek);
  // oturuş: uyluk yatay, kaval dik; otK kalça, otY oturağın üst yüzeyi
  const OT = { ayakSabit: [0, ayakY], ayakAci: 90, ayakAcik: 0.16, uyluk: 90, baldir: 0 }, otK = ayaktan([0, ayakY], 0, 90).kalca, otY = otK[1] - R.uyluk[0], otO = (t) => omuzNok(otK, t);
  const oturak = (ek = []) => [levha([otK[0] - 0.13, otY - 0.03], [otK[0] + Lu * 0.62, otY - 0.03], 0.06, 0.17), ...ek];
  // ---- COMEBACK. makine dili (Batu, 6 Aralık) ----
  // Koyu boru gövde yerde omurga ve enine ayaklarla durur; oturak ayarlı direğin üstünde (kobalt düğme); kollar mil yatağından çıkar, ucunda lastik tutamak vardır;
  // ağırlık kulesi (plaka yığını + kobalt pim + küçük COMEBACK. yazısı) oturanın yakın yanında, geride ya da önde durur: önden de yandan da görünür. Plakalar hareketle kalkar (surucu).
  const ZK = 0.44, YB = 0.035;
  const yatak = (c, eksen = 'z', r = 0.046) => [{ c, r, kalin: 0.036, eksen, renk: 'ekipman' }, { c, r: r * 0.42, kalin: 0.046, eksen, renk: 'krom' }];
  const koltukAyak = (xs = otK[0] + 0.07, y = otY) => ({ direk: [cubuk([xs, YB, 0], [xs, y - 0.05, 0], 0.036), cubuk([xs, YB, -0.25], [xs, YB, 0.25], 0.028)], teker: [{ c: [xs, y - 0.125, 0], r: 0.052, kalin: 0.05, eksen: 'y', renk: 'ekipman' }, { c: [xs, y - 0.125, 0.066], r: 0.013, kalin: 0.04, eksen: 'z', renk: 'kobalt' }] });
  // govdeCer: bx direğin yeri (oturağın gerisinde ya da önünde), py direğin boyu. zk: kulenin yana uzaklığı (0: direk kulenin kendisi)
  const govdeCer = (bx, py, o = {}) => { const yon = bx < otK[0] ? -1 : 1, xs = otK[0] + 0.07, zk = o.zk == null ? (yon > 0 ? -ZK : ZK) : o.zk, A = koltukAyak(xs); // kule arkadaysa yakın yanda, öndeyse uzak yanda: figürün önünü kapatmaz
    return { bx, py, yon, direk: [...A.direk, cubuk([bx, YB, 0], [bx, py, 0], 0.034), cubuk([Math.min(bx, xs), YB, 0], [Math.max(bx, xs), YB, 0], 0.03), cubuk([bx, YB, Math.min(zk, -0.22)], [bx, YB, Math.max(zk, 0.22)], 0.028)].concat(zk ? [cubuk([bx, py - 0.03, 0], [bx, py - 0.03, zk], 0.026)] : []),
      teker: A.teker, kule: [{ x: bx - yon * 0.045, z: zk, h: Math.max(py + 0.03, 1.0), dir: [yon, 0], makarasiz: true }] }; };
  // sırtlığı (ya da göğüs pedini) direğe bağlayan kol
  const sirtDestek = (bx, t, on = -1, K = otK, um = L.govde * 0.5) => { const S = [K[0] + sn(t) * um + on * cs(t) * (gd + 0.07), K[1] + cs(t) * um - on * sn(t) * (gd + 0.07)]; return cubuk([bx, S[1], 0], [S[0], S[1], 0], 0.028); };
  { const yH = omuzY0 + 0.6, ayakta = (t = 7) => Object.assign({}, AY, { govde: t, uyluk: 2, baldir: -2 });
    // pushdown: üst kol yerinde, ön kol aşağı açılır
    const pd = (ad, ip, a0, a1) => { const K = kule(0.52, yH + 0.1), M = [0.48, yH, 0]; return { ad, ekipman: [], kamera: K_YAN, kule: K.kule, ip: ip(M), ortak: Object.assign(ayakta(), { pazu: 6 }), adim: dongu({ onkol: 112, elAcik: a0 }, { onkol: 8, elAcik: a1 }, 0.7, 0.9, 0.3, 0.3) }; };
    T.pushdown = pd('Cable Pushdown', barIp, -0.07, -0.07);
    T.rope_pushdown = pd('Rope Pushdown', ipIp, -0.15, -0.03);
    // kablo curl: alçak makara önde
    const cc = (ad, ip, yon) => { const K = kule(0.62, 0.5), M = [0.58, 0.14, 0]; return { ad, ekipman: [], kamera: K_YAN, kule: K.kule, ip: ip(M), ortak: Object.assign(ayakta(2), { dirsekAcik: 0.04 }), adim: dongu({ pazu: 16, onkol: 28, elAcik: yon ? -0.14 : -0.05 }, { pazu: 16, onkol: 124, elAcik: yon ? -0.14 : -0.05 }, 0.95, 1.15, 0.3, 0.25) }; }; // üstte el göğsün önünde kalır, içine girmez (Batu, 6 Aralık)
    T.cable_curl = cc('Cable Curl', barIp, 0);
    T.rope_hammer = cc('Rope Hammer Curl', ipIp, 1);
    // düz kol pulldown ve ipli pullover: kollar neredeyse düz, yukarıdan kalçaya
    const sp = (ad, ip, t, p0, p1, a0, a1) => { const K = kule(0.72, yH + 0.3), M = [0.68, yH + 0.2, 0]; return { ad, ekipman: [], kamera: K_YAN, kule: K.kule, ip: ip(M), ortak: Object.assign(ayakta(t), { uyluk: 8, baldir: -6 }), adim: dongu({ pazu: p0, onkol: p0 + 8, elAcik: a0 }, { pazu: p1, onkol: p1 + 6, elAcik: a1 }, 0.8, 1.0, 0.3, 0.3) }; };
    T.straight_pulldown = sp('Straight-arm Pulldown', barIp, 16, 116, 14, -0.02, -0.02);
    T.cable_pullover_rope = sp('Rope Cable Pullover', ipIp, 30, 126, 20, -0.05, 0.05);
    // upright row: eller yakın, dirsekler omuz hizasına kalkar
    { const K = kule(0.62, 0.5), M = [0.58, 0.14, 0];
      T.cable_upright = { ad: 'Cable Upright Row', ekipman: [], kamera: K_CAPRAZ, kule: K.kule, ip: barIp(M, 0.06), ortak: Object.assign(ayakta(2), { dirsekYon: [-0.2, 1], dirsekAcik: 0.2 }), adim: dongu(PK(om(0.1, -KOL * 0.9, 0.1), { dirsekAcik: 0.05 }), PK(om(gd + 0.07, -0.03, 0.1)), 0.8, 1.0, 0.3, 0.3) }; }
    // face pull: ip yüze çekilir, eller kulak hizasında açılır
    { const K = kule(0.8, yH + 0.1), M = [0.76, omuzY0 + kafaM, 0];
      T.facepull = { ad: 'Face Pull', ekipman: [], kamera: K_CAPRAZ, kule: K.kule, ip: ipIp(M), ortak: Object.assign(ayakta(-3), { dirsekYon: [-0.5, 0.6], dirsekAcik: 0.16 }), adim: dongu(PK(om(erim(0.09) * 0.86, kafaM * 0.5, 0.09)), PK(kafaya(KAFA * 0.82, -0.02, KAFA + 0.09)), 0.8, 1.0, 0.3, 0.35) }; } // eller yüzün iki yanında önde durur: ip kafanın içinden geçmez
    // kablo reverse fly: iki kule önde, kablolar çapraz tutulur (yakın el uzak kulenin, uzak el yakın kulenin kablosunu); kollar yana ve geriye açılır (Batu, 6 Aralık)
    { const zt = 0.8, tx = 0.8, H = omuzY0 + 0.12, K1 = kule(tx, yH, zt), K2 = kule(tx, yH, -zt), capraz = (dy) => om(0.3, dy, -0.03), ara = om(0.3, -0.03, oz + 0.22), yan = om(-0.07, -0.03, oz + KOL * 0.86);
      T.cable_rear_fly = { ad: 'Cable Reverse Fly', ekipman: [], kamera: [0.1, 0.42, 1], kule: [...K1.kule, ...K2.kule], direk: [cubuk([tx + 0.19, K1.kule[0].h + 0.02, -zt], [tx + 0.19, K1.kule[0].h + 0.02, zt], 0.036)], ip: (k) => [[[tx - 0.04, H, -zt], k.kollar[1].el], [[tx - 0.04, H, zt], k.kollar[-1].el]],
        ortak: Object.assign(ayakta(4), { dirsekYon: [-0.4, -1], dirsekYonUzak: [-0.4, -1], bakis: 25 }), adim: yolAdim([{ kolIk: capraz(0.03), kolIkUzak: capraz(-0.1) }, { kolIk: ara, kolIkUzak: ara }, { kolIk: yan, kolIkUzak: yan }], 0.3, 0.4, 0.5) }; }
    { const zt = 1.0, H = omuzY0 + 0.55, K1 = kule(-0.05, H + 0.08, zt, 0), K2 = kule(-0.05, H + 0.08, -zt, 0);
      T.cable_fly = { ad: 'Cable Crossover', ekipman: [], kamera: [1, 0.3, 0.5], kule: [...K1.kule, ...K2.kule], direk: [cubuk([-0.05, K1.kule[0].h + 0.02, -(zt + 0.05)], [-0.05, K1.kule[0].h + 0.02, zt + 0.05], 0.036)], ip: (k) => [1, -1].map((y) => [[-0.05, H, y * (zt - 0.04)], k.kollar[y].el]),
        ortak: Object.assign(ayakta(12), { uyluk: 6, baldir: -6, dirsekYon: [-0.6, -0.4], bakis: 20 }), adim: yolAdim([PK(om(0.02, 0.08, oz + KOL * 0.84)), PK(om(0.2, -0.14, oz + 0.2)), PK(om(0.3, -0.3, 0.07))], 0.3, 0.45, 0.55) }; }
    // kablo lateral raise: makara uzak yanda altta, yakın kol yana açılır
    { const K = kule(0.2, 0.5, -0.8, 0), M = [0.2, 0.14, -0.76];
      T.cable_lateral = { ad: 'Cable Lateral Raise', ekipman: [], kamera: [1, 0.25, 0.5], kule: K.kule, ip: tekIp(M, (k) => k.kollar[1].el), ortak: Object.assign(ayakta(2), { kolIkUzak: sark(), dirsekYonUzak: [-1, 0.2], dirsekYon: [-0.3, 1], bakis: 20 }), adim: yolAdim([PK(yanKol(8, 0.12)), PK(yanKol(48, 0.12)), PK(yanKol(86, 0.12))], 0.3, 0.4, 0.5) }; }
    // baş üstü triceps (kablo): kabloya sırt dönük, öne eğik; ip kafanın ardından öne-yukarı uzar
    { const K = kule(-0.6, yH, 0, -1), M = [-0.56, omuzY0 + kafaM * 0.8, 0], basC = (aci, r) => (c) => [c.kafa[0] + sn(c.t + aci) * r, c.kafa[1] + cs(c.t + aci) * r, 0.09];
      T.cable_oh_ext = { ad: 'Cable Overhead Extension', ekipman: [], kamera: K_YAN, kule: K.kule, ip: ipIp(M), ortak: Object.assign(ayakta(22), { uyluk: 8, baldir: -6, kolUzat: 1.3, kolEsner: ESN, dirsekYon: [0.4, 1], dirsekAcik: 0.22 }), adim: yolAdim([PK(basC(-108, KAFA + 0.15)), PK(basC(-52, KAFA + 0.2)), PK(basC(20, KAFA + 0.14))], 0.3, 0.3, 0.35) }; }
    // pull-through: kabloya sırt dönük, ip bacakların arasından; hareket kalçadan
    { const K = kule(-0.8, 0.5, 0, -1), M = [-0.76, 0.2, 0];
      T.cable_pullthrough = { ad: 'Cable Pull-through', ekipman: [], kamera: K_YAN, kule: K.kule, ip: (k) => { const a = k.kollar[1].el, b = k.kollar[-1].el, o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], N = [Math.min(o[0] - 0.05, k.kalca[0] - 0.02), Math.min(o[1] - 0.02, k.kalca[1] - 0.17), 0]; return [[M, N], [N, a, 0.011], [N, b, 0.011]]; }, /* kablo bacak arasından, kalçanın altından geçer; ipin iki ucu oradan ellere çıkar (Batu, 6 Aralık: kablo kalçaya giriyordu) */ ortak: Object.assign({}, AY, { ayakAcik: 0.4, dizAcik: 0.03, dirsekKutup: [-0.3, 0.2, 1] }), adim: dongu({ govde: 60, uyluk: 36, baldir: -8, kolIk: (c) => { const q = [c.diz[0] - 0.07, c.diz[1] + 0.04, 0.035], dx = q[0] - c.omuz[0], dy = q[1] - c.omuz[1], dz = q[2] - oz, d = Math.hypot(dx, dy, dz), m = KOL * 0.97; return d > m ? [c.omuz[0] + dx * m / d, c.omuz[1] + dy * m / d, oz + dz * m / d] : q; } }, { govde: -2, uyluk: 0, baldir: 0, kolIk: (c) => [c.kalca[0] + 0.21, c.kalca[1] + 0.07, 0.035] }, 0.8, 1.1, 0.3, 0.35) }; } // eller dizlerin arasından kalçanın önüne gelir; kol bacağın içinden geçmez (Batu, 6 Aralık)
    // kablo glute kickback: uzak bacak yerde, yakın bacak kalçadan geriye
    { const K = kule(0.48, omuzY0 + 0.1), kK = [-0.05, ayakY + bacak * 0.985];
      T.glute_kickback = { ad: 'Cable Glute Kickback', ekipman: [], kamera: K_YAN, kule: K.kule, ip: tekIp([0.44, 0.12, 0], (k) => k.bacaklar[1].bilek), ortak: { kalca: kK, govde: 28, bacakIkU: [0.0, ayakY], dizYonU: [1, 0], ayakAciU: 90, kolIk: [0.45, omuzY0 - 0.2, 0.1], dirsekYon: [0, -1], ayakAcik: 0.11 }, adim: dongu({ uyluk: 14, baldir: -30, ayakAci: 70 }, { uyluk: -38, baldir: -50, ayakAci: 50 }, 0.8, 1.0, 0.3, 0.45) }; }
    // kablo yana bacak açma: makara uzak yanda, yakın bacak yana açılır. Kablo duran ayağın önünden geçer (Batu, 6 Aralık: ayağın içinden geçiyordu); uzak el direği tutar.
    { const K = kule(0.24, omuzY0 + 0.1, -0.66, 0);
      T.cable_abduction = { ad: 'Cable Hip Abduction', ekipman: [], kamera: [1, 0.22, 0.45], kule: K.kule, ip: tekIp([0.24, 0.12, -0.62], (k) => { const b = k.bacaklar[1].bilek; return [b[0] + 0.07, b[1], b[2]]; }), ortak: { kalca: [0, ayakY + bacak * 0.96], govde: 1, bacakIkU: [-0.14, ayakY], dizYonU: [1, 0], ayakZU: -0.1, uyluk: 12, baldir: -16, kolIk: (c) => [c.kalca[0] + 0.03, c.kalca[1] + 0.13, R.govde[1] + R.el * 0.55], dirsekYon: [-1, -0.1], dirsekAcik: 0.12, kolIkUzak: [0.2, omuzY0 - 0.08, 0.66 + 0.01 - R.el], dirsekYonUzak: [0, -1], bakis: 20 }, adim: dongu({ ayakZ: 0.13 }, { ayakZ: 0.5 }, 0.8, 1.0, 0.3, 0.45) }; }
    // kablo crunch: dizüstü, ip başın yanında; gövde kalçadan öne kapanır
    { const dy = R.baldir[0], K = kule(0.95, dy + Lu + gov + kafaT + 0.55), M = [0.91, dy + Lu + gov + kafaT + 0.45, 0]; // kule uzakta: öne kapanınca baş direğe girmez (Batu, 6 Aralık)
      T.cable_crunch = { ad: 'Cable Crunch', ekipman: [], kamera: K_YAN, kule: K.kule, ip: (k) => { const C = k.kafa, d = [M[0] - C[0], M[1] - C[1]], n = Math.hypot(d[0], d[1]) || 1, dg = [C[0] + d[0] / n * (k.kafaYari + 0.13), C[1] + d[1] / n * (k.kafaYari + 0.13), 0]; return [[M, dg], [dg, k.kollar[1].el, 0.011], [dg, k.kollar[-1].el, 0.011]]; }, /* düğüm başın üstünde */ ortak: { ayakSabit: [-Lb, dy], baldir: -90, ayakAci: -90, ayakAcik: 0.12, uyluk: 6, kolIk: kafaya(0.1, 0.02, KAFA + 0.05), dirsekYon: [0.6, -1], dirsekAcik: 0.05 }, adim: dongu({ govde: 14 }, { govde: 56 }, 0.8, 1.0, 0.3, 0.35) }; }
    // pallof press: kabloya yan dur, eller göğüsten öne; gövde dönmez
    { const K = kule(0.12, omuzY0 + 0.1, -0.95, 0), M = [0.12, omuzY0 - 0.1, -0.91], merkez = (dx, dy) => (c) => [c.omuz[0] + dx, c.omuz[1] + dy, 0];
      T.pallof = { ad: 'Pallof Press', ekipman: [], kamera: K_CAPRAZ, kule: K.kule, ip: tekIp(M, elOrta), ortak: Object.assign({}, AY, { ayakAcik: 0.2, govde: 3, uyluk: 12, baldir: -10, dirsekYon: [-0.2, -1], dirsekAcik: 0.1 }), adim: dongu(PK(merkez(0.15, -0.1)), PK(merkez(erim(0) * 0.93, -0.08)), 0.8, 1.0, 0.4, 0.5) };
      // woodchop: eller uzak yanda yukarıdan yakın yanda dize çapraz iner; gövde döner
      const K2 = kule(0.12, omuzY0 + 0.75, -0.95, 0), M2 = [0.12, omuzY0 + 0.65, -0.91], cift = (dx, dy, Z) => ({ kolIk: (c) => [c.omuz[0] + dx, c.omuz[1] + dy, Z], kolIkUzak: (c) => [c.omuz[0] + dx, c.omuz[1] + dy, -Z] });
      T.woodchop = { ad: 'Cable Woodchop', ekipman: [], kamera: K_CAPRAZ, kule: K2.kule, ip: tekIp(M2, elOrta), ortak: Object.assign({}, AY, { ayakAcik: 0.22, kolEsner: 1.25, dirsekYon: [-0.2, -1], dirsekYonUzak: [-0.2, -1] }),
        adim: dongu(Object.assign({ govde: 2, uyluk: 4, baldir: -4, don: 32 }, cift(0.31, 0.32, -0.15)), Object.assign({ govde: 16, uyluk: 34, baldir: -16, don: -30 }, cift(0.22, -0.42, 0.15)), 0.7, 1.1, 0.35, 0.35) }; }
    // oturarak kablo row: alçak sehpada, ayaklar basamakta
    { const hs = 0.24, kK = [0, hs + R.uyluk[0]], K = kule(1.2, 0.75), M = [1.16, kK[1] + gov * 0.45, 0], fx = bacak * 0.9;
      T.cable_row = { ad: 'Seated Cable Row', ekipman: [], kamera: K_YAN, kule: K.kule, ped: [levha([-0.22, hs - 0.03], [0.4, hs - 0.03], 0.06, 0.16), levha([fx + R.ayak[0] + 0.03, 0.1], [fx + R.ayak[0] + 0.03, 0.4], 0.04, 0.2, 'govde')], direk: [cubuk([-0.16, 0.035, 0], [1.2, 0.035, 0], 0.03), cubuk([-0.16, 0.035, -0.22], [-0.16, 0.035, 0.22], 0.028), cubuk([0.0, 0.035, 0], [0.0, hs - 0.06, 0], 0.034), cubuk([0.3, 0.035, 0], [0.3, hs - 0.06, 0], 0.034), cubuk([fx + R.ayak[0] + 0.06, 0.035, 0], [fx + R.ayak[0] + 0.06, 0.3, 0], 0.03)], ip: ipIp(M),
        ortak: { kalca: kK, bacakIk: [fx, 0.24], dizYon: [0, 1], ayakAci: 172, ayakAcik: 0.12, dirsekKutup: [-0.5, -0.25, 0.9] }, adim: dongu({ govde: 8, kolIk: om(erim(0.07) * 0.93, -0.12, 0.07) }, { govde: -6, kolIk: om(gd + 0.075, -0.21, 0.12) }, 0.8, 1.0, 0.3, 0.3) }; } // çekişin sonunda dirsek gövdenin yanında, dışta
    // lat pulldown: bar kafanın çevresinden göğse iner (başta kol uzar)
    { const o0 = otO(-6), H = o0[1] + kafaT + 0.6, dx = 0.62, mx = o0[0] + 0.16, dizY = otK[1] + R.uyluk[0] + 0.035, dizPed = levha([-0.16, dizY], [0.02, dizY], 0.07, 0.2), G = govdeCer(dx, H, { zk: 0 });
      const lat = (ad, z, ip) => ({ ad, ekipman: [], kamera: [0.7, 0.16, 1], direk: [...G.direk, cubuk([dx, H, 0], [mx - 0.06, H, 0], 0.03), cubuk([dx, dizY, 0], [0.02, dizY, 0], 0.024)], ped: [...oturak(), dizPed], teker: [...G.teker, ...yatak([mx, H - 0.03, 0], 'z', 0.05)], kule: G.kule, surucu: 'el', ip: ip([mx, H - 0.03, 0]),
        ortak: Object.assign({}, OT, { kolEsner: ESN, dirsekYon: [-0.2, -1], dirsekAcik: 0.09, bakis: 40 }), adim: yolAdim([PK(cevre(74, z), { govde: -6 }), PK(cevre(42, z), { govde: -9 }), PK(cevre(12, z), { govde: -12 }), PK(cevre(-18, z), { govde: -14 }), PK(gogusOnu(z), { govde: -14 })], 0.35, 0.2, 0.26) });
      T.lat = lat('Lat Pulldown', oz + 0.16, (M) => barIp(M, 0.14));
      T.close_lat = lat('Close-grip Pulldown', 0.14, ipIp); }
  }

  // =================== MAKİNELER: üst gövde ===================
  // Ortak gövde (govdeCer) + sırtlık ya da göğüs pedi + mil yatağından ellere inen kollar. Kol kökü mile sabittir: kopuk durmaz.
  const sirtlik = (t, u0 = 0.03, u1 = L.govde, on = -1) => { const q = (u) => [otK[0] + sn(t) * u + on * cs(t) * (gd + 0.035), otK[1] + cs(t) * u - on * sn(t) * (gd + 0.035)]; return levha(q(u0), q(u1), 0.07, 0.17); };
  // catal: mil gövdenin hizasındaysa ortadan geçmez; direkten iki yana açılan çatalın uçlarında durur
  const cati = (px, py, zl, bx, o = {}) => { const G = govdeCer(bx, py, o); return Object.assign(G, { direk: [...G.direk, ...(o.catal ? [cubuk([bx, py, -zl], [bx, py, zl], 0.03), ...[1, -1].map((y) => cubuk([bx, py, y * zl], [px, py, y * zl], 0.028))] : [cubuk([bx, py, 0], [px, py, 0], 0.03), cubuk([px, py, -zl], [px, py, zl], 0.022)])], teker: [...G.teker, ...yatak([px, py, zl]), ...yatak([px, py, -zl])] }); };
  // kol: mil ucundan ele (ya da dirseğe) iner. Elde lastik tutamak, dirsekte rulo ped
  const kolIp = (px, py, zl, uc = 'el') => (k) => [1, -1].flatMap((y) => { const e = k.kollar[y][uc];
    return uc === 'el' ? [[[px, py, y * zl], [e[0], e[1], e[2] + y * 0.058], 0.021], [[e[0], e[1], e[2] + y * 0.058], [e[0], e[1], e[2] - y * 0.02], 0.02, 'tut']] /* tutamak avucun içinde kalır, dışarı taşmaz (Batu, 6 Aralık) */ : [[[px, py, y * zl], [e[0], e[1], e[2] + y * 0.16], 0.021], [[e[0], e[1], e[2] + y * 0.16], [e[0], e[1], e[2] + y * 0.08], 0.034, 'tut']]; });
  const makine = (ad, t, C, o) => { const on = o.onPed ? 1 : -1, D = sirtDestek(C.bx, t, on);
    return Object.assign({ ad, ekipman: [], kamera: o.kamera || K_CAPRAZ, direk: [...C.direk, D, ...(D.a[1] > C.py ? [cubuk([C.bx, C.py, 0], [C.bx, D.a[1] + 0.02, 0], 0.034)] : []), ...(o.direk || [])], ped: [...oturak(), o.onPed ? sirtlik(t, 0.12, L.govde - 0.04, 1) : sirtlik(t), ...(o.ped || [])], teker: [...C.teker, ...(o.teker || [])], kule: C.kule, surucu: o.surucu || 'el',
      ip: o.ip, ortak: Object.assign({}, OT, { govde: t, bakis: 40 }, o.ortak), adim: o.adim }, o.ek); };
  { const o0 = otO(-6), arka = otK[0] - 0.42, tepe = o0[1] + kafaT + 0.1, gerI = otK[0] - KAFA - 0.13; // miller kafanın üstünde ya da arkasında durur
    { const C = cati(otK[0] - 0.1, tepe, oz + 0.1, arka);
      T.machine_chest = makine('Machine Chest Press', -6, C, { ip: kolIp(otK[0] - 0.1, tepe, oz + 0.1), ortak: { dirsekYon: [-1, -0.15], dirsekAcik: 0.1 }, adim: dongu(PK(om(0.1, -0.12, oz + 0.1)), PK(om(erim(oz + 0.02) * 0.93, -0.07, oz + 0.02)), 0.8, 1.0, 0.3, 0.3) });
      T.machine_incline = makine('Machine Incline Press', -18, C, { ip: kolIp(otK[0] - 0.1, tepe, oz + 0.1), ortak: { dirsekYon: [-0.55, -0.85], dirsekAcik: 0.1 }, adim: dongu(PK(om(0.12, -0.05, oz + 0.1)), PK(om(0.3, 0.3, oz + 0.05)), 0.8, 1.0, 0.3, 0.3) }); }
    { const C = cati(gerI, o0[1] + 0.25, oz + 0.12, arka);
      T.machine_shoulder = makine('Machine Shoulder Press', -4, C, { ip: kolIp(gerI, o0[1] + 0.25, oz + 0.12), ortak: { kolEsner: ESN, dirsekYon: [0.1, -1], dirsekAcik: 0.1 }, adim: dongu(PK(om(0.02, 0.03, oz + 0.16)), PK(om(0.02, kafaT + 0.05, oz + 0.09)), 0.9, 1.1, 0.35, 0.35) });
      T.machine_triceps = makine('Machine Dips', -2, cati(otK[0] - 0.3, o0[1] - 0.02, oz + 0.1, arka), { ip: kolIp(otK[0] - 0.3, o0[1] - 0.02, oz + 0.1), ortak: { dirsekYon: [-0.5, 1], dirsekAcik: 0.03 }, adim: dongu(PK(om(0.05, -0.15, oz + 0.1)), PK(om(0.06, -erim(oz + 0.08) * 0.97, oz + 0.08)), 0.8, 1.0, 0.3, 0.3) });
      // triceps press makinesi: dips makinesinin dar tutuşlu kardeşi (oturarak dips). Sırt pedde, dirsekler gövdeye yakın ve geride; tutamaklar kalçanın yanına kadar aşağı itilir (Batu, 6 Aralık: eski çizim gerçek bir makineye benzemiyordu)
      T.triceps_press_machine = makine('Triceps Press Machine', -3, cati(otK[0] - 0.3, o0[1] - 0.06, oz + 0.17, arka), { ip: kolIp(otK[0] - 0.3, o0[1] - 0.06, oz + 0.17), ortak: { dirsekYon: [-0.7, 0.8], dirsekAcik: 0.02 }, adim: dongu(PK(om(0.1, -0.13, oz + 0.07)), PK(om(0.08, -erim(oz + 0.06) * 0.97, oz + 0.06)), 0.8, 1.0, 0.3, 0.3) });
      T.ab_machine = makine('Ab Crunch Machine', -4, cati(gerI, o0[1] + 0.34, oz + 0.05, arka), { surucu: 'omuz', ip: kolIp(gerI, o0[1] + 0.34, oz + 0.05), ortak: { kolIk: om(0.05, 0.07, oz + 0.05), dirsekYon: [0.4, -1], dirsekAcik: 0.04 }, adim: dongu({ govde: -4 }, { govde: 28 }, 0.8, 1.0, 0.3, 0.4), ek: { ped: [...oturak(), sirtlik(-4, 0.03, L.govde * 0.5)] } }); }
    // pec deck ve reverse pec deck: kanatlar omzun tam üstündeki dik milden döner; kol boyu değişmez, kanat kopuk durmaz (Batu, 6 Aralık). El omuz çevresinde sabit yarıçaplı yay çizer.
    { const py = tepe, rk = KOL * 0.84, yay = (a) => om(sn(a) * rk, -0.05, oz + cs(a) * rk);
      const kanat = (t, bx) => { const ox = otO(t)[0], G = govdeCer(bx, py); return Object.assign(G, { direk: [...G.direk, cubuk([bx, py, 0], [ox, py, 0], 0.03), cubuk([ox, py, -oz], [ox, py, oz], 0.024)], teker: [...G.teker, ...yatak([ox, py - 0.035, oz], 'y'), ...yatak([ox, py - 0.035, -oz], 'y'), ...[1, -1].map((y) => ({ c: [ox, py - 0.057, y * oz], r: 0.062, kalin: 0.008, eksen: 'y', renk: 'krom' }))],
        ip: (k) => [1, -1].flatMap((y) => { const e = k.kollar[y].el, P = [ox, py - 0.05, y * oz], Q = [e[0], py - 0.05, e[2]]; return [[P, Q, 0.021], [Q, [e[0], e[1] + 0.08, e[2]], 0.021], [[e[0], e[1] + 0.08, e[2]], [e[0], e[1] - 0.08, e[2]], 0.022, 'tut']]; }) }); };
      const C1 = kanat(-4, arka), C2 = kanat(4, otK[0] + 0.74);
      T.pec_deck = makine('Pec Deck', -4, C1, { kamera: [1, 0.3, 0.6], ip: C1.ip, ortak: { dirsekYon: [-0.3, -1], bakis: 25 }, adim: yolAdim([PK(yay(-6)), PK(yay(34)), PK(yay(74)), PK(yay(112))], 0.3, 0.3, 0.38) });
      T.rear_delt_machine = makine('Reverse Pec Deck', 4, C2, { kamera: [0.3, 0.32, 1], onPed: 1, ip: C2.ip, ortak: { dirsekYon: [-0.3, -1], bakis: 25 }, adim: yolAdim([PK(yay(112)), PK(yay(68)), PK(yay(24)), PK(yay(-20))], 0.3, 0.3, 0.38) });
      // lateral raise makinesi: kol omuz hizasındaki yatay milden döner (omuzla aynı eksen); rulo ped dirseğin üstünde
      { const ox = otO(-3)[0], oy = otO(-3)[1], mx = ox - gd - 0.14, G = govdeCer(arka, oy + 0.03), C = Object.assign(G, { direk: [...G.direk, cubuk([arka, oy, 0], [mx, oy, 0], 0.03), cubuk([mx, oy, -oz], [mx, oy, oz], 0.024)], teker: [...G.teker, ...yatak([mx, oy, oz], 'x'), ...yatak([mx, oy, -oz], 'x')] });
        const ip = (k) => [1, -1].flatMap((y) => { const c = k.kollar[y], d = c.dirsek, u = [d[1] - c.omuz[1], d[2] - c.omuz[2]], n = Math.hypot(u[0], u[1]) || 1, nr = [u[1] / n * y, -u[0] / n * y], ust = [d[0], d[1] + nr[0] * (R.pazu[1] + 0.04), d[2] + nr[1] * (R.pazu[1] + 0.04)], D = [mx, ust[1], ust[2]];
          return [[[mx, oy, y * oz], D, 0.021], [D, [ust[0] - 0.03, ust[1], ust[2]], 0.019], [[ust[0] - 0.07, ust[1], ust[2]], [ust[0] + 0.08, ust[1], ust[2]], 0.034, 'tut']]; });
        T.machine_lateral = makine('Machine Lateral Raise', -3, C, { kamera: [1, 0.25, 0.5], surucu: 'dirsek', ip, ortak: { dirsekYon: [-0.3, 1], bakis: 20 }, adim: yolAdim([PK(yanKol(12)), PK(yanKol(48)), PK(yanKol(84))], 0.3, 0.4, 0.5) }); } }
    // row ve pulldown makinesi
    T.machine_row = makine('Machine Row', 4, cati(otK[0] + 0.85, otY + 0.05, oz + 0.04, otK[0] + 1.0), { kamera: K_YAN, onPed: 1, ip: kolIp(otK[0] + 0.85, otY + 0.05, oz + 0.04), ortak: { dirsekYon: [-1, 0.2], dirsekAcik: 0.05 }, adim: dongu(PK(om(erim(oz + 0.02) * 0.93, -0.1, oz + 0.02)), PK(om(0.0, -0.18, oz + 0.07)), 0.8, 1.0, 0.3, 0.3) });
    { const py = o0[1] + kafaT + 0.5, dizPed = levha([-0.16, otK[1] + R.uyluk[0] + 0.035], [0.02, otK[1] + R.uyluk[0] + 0.035], 0.07, 0.2);
      T.machine_pulldown = makine('Machine Pulldown', -8, cati(otK[0] - 0.12, py, oz + 0.1, arka), { ip: kolIp(otK[0] - 0.12, py, oz + 0.1), ped: [dizPed], ortak: { kolEsner: ESN, dirsekYon: [0.1, -1], dirsekAcik: 0.1 }, adim: dongu(PK(om(0.04, kafaT + 0.05, oz + 0.1)), PK(om(0.03, 0.02, oz + 0.16)), 0.9, 1.1, 0.35, 0.35) });
      // pullover makinesi: dirsekler pedde, kollar baş üstünden karna yay çizer
      T.machine_pullover = makine('Pullover Machine', -14, cati(o0[0] - 0.05, o0[1] + 0.02, oz + 0.14, arka, { catal: 1 }), { kamera: K_YAN, surucu: 'dirsek', ip: kolIp(o0[0] - 0.05, o0[1] + 0.02, oz + 0.14, 'dirsek'), ortak: { kolUzat: 1.2, elAcik: 0.03 }, adim: dongu({ pazu: 168, onkol: 196 }, { pazu: 36, onkol: 64 }, 1.0, 1.2, 0.3, 0.35) }); }
    // eğik pedli kol makineleri: biceps curl ve triceps extension. Üst kol pedde sabit; makinenin kolu dirsek eksenindeki yataktan döner, ucunda eller arası tutamak. Kule önde, aynı hatta: plakalar hareketle kalkar (Batu, 6 Aralık: temassız duruyordu)
    { const tg = 12, og = otO(tg), pa = 64, yon = [sn(pa), -cs(pa)], nrm = [-cs(pa), -sn(pa)], of = R.pazu[0] + 0.04, pt = (u) => [og[0] + yon[0] * u + nrm[0] * of, og[1] + yon[1] * u + nrm[1] * of], u0 = (gd + 0.035 - nrm[0] * (of - 0.03)) / yon[0], m = pt(u0 + 0.12), E0 = [og[0] + yon[0] * L.pazu, og[1] + yon[1] * L.pazu], zy = oz + 0.16, tx = E0[0] + L.onkol + 0.2, A = koltukAyak();
      const kolM = (ad, a0, a1) => ({ ad, ekipman: [], kamera: K_YAN, ped: [...oturak(), levha(pt(u0), pt(u0 + 0.24), 0.06, 0.32)],
        direk: [...A.direk, cubuk([otK[0] + 0.07, YB, 0], [tx, YB, 0], 0.03), ...[1, -1].flatMap((y) => [cubuk([E0[0], YB, y * zy], [E0[0], E0[1], y * zy], 0.03), cubuk([E0[0] - 0.14, YB, y * zy], [tx - 0.05, YB, y * zy], 0.028)]), cubuk([tx - 0.05, YB, -zy], [tx - 0.05, YB, zy], 0.028), cubuk([m[0] + 0.02, YB, 0], [m[0] + 0.02, m[1] - 0.02, 0], 0.03)],
        teker: [...A.teker, ...[1, -1].flatMap((y) => yatak([E0[0], E0[1], y * zy]))], kule: [{ x: tx, z: 0, h: 1.0, dir: [1, 0], makarasiz: true }], surucu: 'el',
        ip: (k) => { const a = k.kollar[1].el, b = k.kollar[-1].el; return [[[a[0], a[1], zy], [b[0], b[1], -zy], 0.016, 'krom'], [[a[0], a[1], a[2] + 0.075], [a[0], a[1], a[2] - 0.075], 0.022, 'tut'], [[b[0], b[1], b[2] + 0.075], [b[0], b[1], b[2] - 0.075], 0.022, 'tut'], ...[1, -1].map((y) => [[E0[0], E0[1], y * zy], [a[0], a[1], y * zy], 0.021])]; },
        ortak: Object.assign({}, OT, { govde: tg, pazu: pa, elAcik: 0.0 }), adim: dongu({ onkol: a0 }, { onkol: a1 }, 0.95, 1.15, 0.3, 0.25) });
      T.machine_curl = kolM('Machine Biceps Curl', 70, 164);
      T.triceps_machine = kolM('Seated Triceps Extension Machine', 164, 72); }
  }
  // Smith: halter iki rayın üstünde kayar; raylar barın iki ucundan geçer
  { const ray = (P0, P1) => { const e = (P1[0] - P0[0]) / ((P1[1] - P0[1]) || 1), ust = Math.max(P0[1], P1[1]) + kafaT + 0.22, alt = Math.min(P0[1], P1[1]) - 0.075, x = (y) => P0[0] + (y - P0[1]) * e, g = 0.09, pim = []; for (let y = 0.36; y < ust - 0.12; y += 0.15) pim.push(y);
      return { direk: [-1, 1].flatMap((s) => { const z = s * 0.95; return [cubuk([x(0) - g, 0.03, z], [x(ust) - g, ust, z], 0.03), cubuk([x(0) - 0.42, 0.03, z], [x(0) + 0.32, 0.03, z], 0.028), cubuk([x(0) - 0.42, 0.03, z], [x(ust * 0.5) - g, ust * 0.5, z], 0.02), cubuk([x(ust) - g, ust, z], [x(ust) + 0.02, ust, z], 0.03), ...pim.map((y) => cubuk([x(y) - g, y, z], [x(y) - g + 0.05, y + 0.014, z], 0.011)), cubuk([x(alt) - 0.03, alt, z], [x(alt) + 0.1, alt, z], 0.02)]; }).concat([cubuk([x(ust) - g, ust, -0.95], [x(ust) - g, ust, 0.95], 0.03), cubuk([x(0) - 0.42, 0.03, -0.95], [x(0) - 0.42, 0.03, 0.95], 0.028)]),
        krom: [-1, 1].map((s) => [[x(0.04), 0.04, s * 0.95], [x(ust), ust, s * 0.95], 0.014, 'krom']) }; }; /* bar krom milde kayar; siyah direk arkada, üstünde askı pimleri; altta emniyet durdurucu */
    const ekle2 = (t, ad, P0, P1) => { const R2 = ray(P0, P1), ip0 = t.ip; return Object.assign({}, t, { ad, direk: [...(t.direk || []), ...R2.direk], ip: (k, p) => [...(ip0 ? ip0(k, p) : []), ...R2.krom] }); };
    T.smith_bench = Object.assign(ekle2(T.bench, 'Smith Machine Bench Press', [omX + 0.065, kY + gd + 0.035], [omX + 0.025, kY + kol * 0.893]), { adim: dongu({ kolIk: [omX + 0.025, kY + kol * 0.893, tutus] }, { kolIk: [omX + 0.065, kY + gd + 0.035, tutus] }, 1.2, 0.95) }); // Smith'te bar rayda dümdüz gider
    { const G = T._egimli, a = T.incline_bb.adim; T.smith_incline = ekle2(T.incline_bb, 'Smith Machine Incline Press', a[2].poz.kolIk, a[0].poz.kolIk); }
    { const b = (p) => sirtBar({ kalca: ayaktan(SQ.bilek, p.baldir, p.uyluk).kalca, t: p.govde }); T.smith_squat = ekle2(T.squat, 'Smith Machine Squat', b(SQ.alt), b(SQ.ust)); }
  }
  // destekli barfiks makinesi: dizler hareketli pedde
  { const A = asili, px = 0.5;
    T.assisted_machine = { ad: 'Assisted Pull-up Machine', ekipman: [], kamera: [0.6, 0.12, 1], doluluk: 0.92, direk: [cubuk([0, A.hB, -0.5], [0, A.hB, 0.5], 0.02), cubuk([px, A.hB, 0], [0, A.hB, 0], 0.03), cubuk([px, YB, -0.3], [px, YB, 0.3], 0.028), cubuk([px, 0.3, -0.37], [px, 0.3, 0.37], 0.022), ...[1, -1].map((s) => cubuk([px, 0.3, s * 0.37], [0.18, 0.3, s * 0.37], 0.02)), cubuk([px, A.hB * 0.52, -0.31], [px, A.hB * 0.52, 0.31], 0.02), ...[1, -1].map((s) => cubuk([px, A.hB * 0.52, s * 0.31], [px - 0.25, A.hB * 0.52, s * 0.31], 0.018))], ped: [1, -1].map((s) => levha([0.13, 0.318], [0.37, 0.318], 0.022, 0.15, 'govde', s * 0.37)), kule: [{ x: px - 0.045, z: 0, h: A.hB + 0.03, dir: [1, 0], makarasiz: true }], surucu: (k) => -k.bacaklar[1].diz[1], yukOran: 0.4, // karşı ağırlık: aşağı indikçe plakalar kalkar
      hped: (k) => { const d = k.bacaklar[1].diz; return [levha([d[0] - 0.1, d[1] - R.baldir[0] - 0.035], [d[0] + 0.22, d[1] - R.baldir[0] - 0.035], 0.06, 0.2)]; }, ip: (k) => { const d = k.bacaklar[1].diz; return [[[d[0] + 0.22, d[1] - R.baldir[0] - 0.035, 0], [px, d[1] - R.baldir[0] - 0.035, 0], 0.018]]; },
      ortak: A.ortak(oz + 0.14, { uyluk: 6, baldir: -92, ayakAci: -40 }), adim: [{ poz: A.alt(), sure: 0.35, bekle: true }, { poz: A.alt(), sure: 0.5 }, { poz: A.orta(), sure: 0.4 }, { poz: A.ust(), sure: 0.35, bekle: true }, { poz: A.ust(), sure: 0.5 }, { poz: A.orta(), sure: 0.6 }] }; }

  // =================== MAKİNELER: bacak ===================
  const oturakK = (K, boy = 0.62) => { const y = K[1] - R.uyluk[0], x = K[0] + 0.04; return [levha([K[0] - 0.13, y - 0.03], [K[0] + Lu * boy, y - 0.03], 0.06, 0.17), { a: [x, 0.03], b: [x, y - 0.06], kalin: 0.06, z: 0.03, renk: 'govde', yuv: 0.016 }, { a: [x - 0.03, 0.02], b: [x + 0.03, 0.02], kalin: 0.04, z: 0.23, renk: 'govde', yuv: 0.016 }]; };
  const sirtK = (K, t, u0 = 0.03, u1 = L.govde, on = -1) => { const q = (u) => [K[0] + sn(t) * u + on * cs(t) * (gd + 0.035), K[1] + cs(t) * u - on * sn(t) * (gd + 0.035)]; return levha(q(u0), q(u1), 0.07, 0.17); };
  // kaval kemiğine dayanan rulo: on = 1 önde (leg extension), -1 arkada (leg curl); kolu dizin ekseninden döner
  const ruloYer = (k, on, geri = 0.05) => { const d = k.bacaklar[1].diz, b = k.bacaklar[1].bilek, l = Math.hypot(b[0] - d[0], b[1] - d[1]) || 1, u = [(b[0] - d[0]) / l, (b[1] - d[1]) / l], o = (R.baldir[1] + 0.035) * on; return [b[0] - u[0] * geri - u[1] * o, b[1] - u[1] * geri + u[0] * o]; };
  const ruloPed = (P, z = 0.235) => ({ a: [P[0] - 0.036, P[1]], b: [P[0] + 0.036, P[1]], kalin: 0.072, z, renk: 'minder', yuv: 0.034 });
  const ruloKol = (k, P, z = 0.25) => [1, -1].map((y) => [[k.bacaklar[1].diz[0], k.bacaklar[1].diz[1], y * z], [P[0], P[1], y * z], 0.02]);
  { // leg extension ve oturarak leg curl: kalça sabit, kaval dizden döner
    const tg = -14, el = [otK[0] + 0.1, otY + 0.02, oz + 0.07], dzk = 0.285, Gc = govdeCer(otK[0] - 0.44, otK[1] + L.govde * 0.8);
    // diz eksenindeki yataklar iki yanda kendi ayağında durur; rulo kolu bu yataklardan döner. Plakalar bacakla kalkar.
    const G = { ped: [...oturak(), sirtlik(tg)], direk: [...Gc.direk, sirtDestek(Gc.bx, tg), ...[1, -1].flatMap((y) => [cubuk([0, YB, y * dzk], [0, otK[1], y * dzk], 0.028), cubuk([otK[0] + 0.07, YB, y * 0.25], [0, YB, y * dzk], 0.026)])], teker: [...Gc.teker, ...[1, -1].flatMap((y) => yatak([0, otK[1], y * dzk]))], kule: Gc.kule, surucu: 'bilek' };
    const O = { kalca: otK, govde: tg, uyluk: 90, ayakAcik: 0.13, kolIk: el, dirsekYon: [-1, 0.2], bakis: 40 };
    T.legext = Object.assign({ ad: 'Leg Extension', ekipman: [], kamera: K_CAPRAZ, hped: (k) => [ruloPed(ruloYer(k, 1, 0.12))], ip: (k) => ruloKol(k, ruloYer(k, 1, 0.12)), ortak: O, adim: dongu({ baldir: -10, ayakAci: 92 }, { baldir: 80, ayakAci: 168 }, 0.8, 1.0, 0.3, 0.4) }, G);
    T.seated_legcurl = Object.assign({ ad: 'Seated Leg Curl', ekipman: [], kamera: K_CAPRAZ, hped: (k) => [ruloPed(ruloYer(k, -1))], ip: (k) => ruloKol(k, ruloYer(k, -1)), ortak: O, adim: dongu({ baldir: 76, ayakAci: 164 }, { baldir: -22, ayakAci: 88 }, 0.9, 1.1, 0.3, 0.35) }, G,
      { ped: [...G.ped, levha([otK[0] + Lu * 0.5, otK[1] + R.uyluk[0] + 0.035], [otK[0] + Lu * 0.95, otK[1] + R.uyluk[0] + 0.035], 0.06, 0.2)] });
  }
  { // yüzüstü leg curl: sehpada yüzüstü, diz sehpanın ucunda; kaval yukarı kıvrılır
    const by = 0.4, K = [0, by + gd - 0.01];
    T.legcurl = { ad: 'Lying Leg Curl', ekipman: [], kamera: [0.7, 0.3, 1], ped: [levha([-Lu * 0.8, by - 0.035], [gov, by - 0.035], 0.07, 0.17)],
      direk: [cubuk([-bacak - 0.3, YB, 0], [gov - 0.06, YB, 0], 0.03), ...[gov - 0.08, -Lu * 0.4].flatMap((x) => [cubuk([x, YB, 0], [x, by - 0.07, 0], 0.034), cubuk([x, YB, -0.24], [x, YB, 0.24], 0.028)]), ...[1, -1].map((y) => cubuk([-Lu, YB, y * 0.285], [-Lu, K[1], y * 0.285], 0.028)), cubuk([-Lu, YB, -0.285], [-Lu, YB, 0.285], 0.026), cubuk([gov + 0.03, by - 0.1, -(oz + 0.13)], [gov + 0.03, by - 0.1, oz + 0.13], 0.018)],
      teker: [1, -1].flatMap((y) => yatak([-Lu, K[1], y * 0.285])), kule: [{ x: -bacak - 0.3, z: 0, h: 1.0, dir: [-1, 0], makarasiz: true }], surucu: 'bilek',
      hped: (k) => [ruloPed(ruloYer(k, -1))], ip: (k) => ruloKol(k, ruloYer(k, -1)),
      ortak: { kalca: K, govde: 90, uyluk: -90, ayakAcik: 0.12, kafa: -28, kolIk: [gov + 0.03, by - 0.1, oz + 0.05], dirsekYon: [-1, -0.3], dirsekAcik: 0.06, bakis: 35 },
      adim: dongu({ baldir: -96, ayakAci: -6 }, { baldir: -202, ayakAci: -112 }, 0.9, 1.1, 0.3, 0.35) }; }
  { // leg press: sırt eğik pedde, ayaklar kızakta; kızak ray boyunca gider gelir
    const a = 38, tg = -54, K = [0, 0.34], r = [cs(a), sn(a)], n = [-sn(a), cs(a)], F = (s) => [K[0] + r[0] * s, K[1] + r[1] * s], P = [0.12, 0.1], ru = 1.2, uc = [P[0] + r[0] * ru, P[1] + r[1] * ru];
    const kMerkez = (k, ne, kay) => { const b = k.bacaklar[1][ne], o = (ne === 'parmak' ? R.ayak[1] : R.ayak[0]) + 0.03; return [b[0] + r[0] * o + n[0] * kay, b[1] + r[1] * o + n[1] * kay]; };
    const kizak = (ne, kay) => (k) => { const c = kMerkez(k, ne, kay); return [levha([c[0] - n[0] * 0.27, c[1] - n[1] * 0.27], [c[0] + n[0] * 0.25, c[1] + n[1] * 0.25], 0.05, 0.28, 'govde')]; };
    // kızağın iki yanında ikişer plaka ve mil: kızakla birlikte gider gelir
    const plakalar = (ne, kay) => (k) => { const c = kMerkez(k, ne, kay), q = [c[0] + r[0] * 0.09 - n[0] * 0.1, c[1] + r[1] * 0.09 - n[1] * 0.1]; return plk(q); };
    const govdeM = { ekipman: [], kamera: K_CAPRAZ, teker: [1, -1].flatMap((s) => { const hy = Math.max(0.27, uc[1] * 0.42); return [{ c: [uc[0], hy, s * 0.375], r: 0.15, kalin: 0.04, eksen: 'z', renk: 'plaka' }, { c: [uc[0], hy, s * 0.385], r: 0.022, kalin: 0.17, eksen: 'z', renk: 'krom' }]; }), yazi: [1, -1].map((s) => ({ c: [-0.14, (K[1] - R.uyluk[0] - 0.07) / 2, s * 0.172], w: 0.16, yon: s === 1 ? 'z' : '-z' })), ped: [sirtK(K, tg, 0, L.govde + 0.05), levha([K[0] - 0.04, K[1] - R.uyluk[0] - 0.04], [K[0] + 0.2, K[1] - R.uyluk[0] - 0.03], 0.06, 0.17), Object.assign(kutu(-0.42, 0.14, K[1] - R.uyluk[0] - 0.07, 0.17), { renk: 'govde', yuv: 0.03 })],
      direk: [1, -1].flatMap((s) => [cubuk([P[0], P[1], s * 0.3], [uc[0], uc[1], s * 0.3], 0.026), cubuk([uc[0], YB, s * 0.3], [uc[0], uc[1], s * 0.3], 0.026), cubuk([-0.4, YB, s * 0.3], [uc[0], YB, s * 0.3], 0.028)]).concat([cubuk([uc[0], YB, -0.3], [uc[0], YB, 0.3], 0.028), cubuk([uc[0], uc[1], -0.3], [uc[0], uc[1], 0.3], 0.026), cubuk([-0.4, YB, -0.3], [-0.4, YB, 0.3], 0.028), ...[1, -1].map((s) => cubuk([K[0] + 0.06, K[1] - 0.045, s * (oz + 0.085)], [K[0] + 0.02, YB, s * 0.3], 0.016))]) };
    const O = { kalca: K, govde: tg, dizYon: n, ayakAci: a - 180, ayakAcik: 0.14, kolIk: [K[0] + 0.06, K[1] - 0.03, oz + 0.07], dirsekYon: [-1, -0.4], bakis: 40 };
    T.legpress = Object.assign({ ad: 'Leg Press', hped: kizak('bilek', 0.03), hteker: plakalar('bilek', 0.03), ortak: O, adim: dongu({ bacakIk: F(0.95 * bacak) }, { bacakIk: F(0.62 * bacak) }, 1.0, 1.1, 0.3, 0.3) }, govdeM);
    T.legpress_calf = Object.assign({ ad: 'Leg Press Calf Raise', hped: kizak('parmak', 0.2), hteker: plakalar('parmak', 0.2), ortak: O, adim: dongu({ bacakIk: F(0.93 * bacak), ayakAci: a - 180 + 16 }, { bacakIk: F(0.965 * bacak), ayakAci: a - 180 - 22 }, 0.7, 0.8, 0.25, 0.5) }, govdeM);
  }
  { // hack squat: sırt eğik rayda kayan pedde, ayaklar eğik basamakta
    const th = 24, r = [-sn(th), cs(th)], q = [cs(th), sn(th)], F = [0.36, 0.2], e = 0.1, kal = (s) => [F[0] - q[0] * e + r[0] * s, F[1] - q[1] * e + r[1] * s];
    const sT = Math.sqrt((0.965 * bacak) ** 2 - e * e), sB = Math.sqrt((0.56 * bacak) ** 2 - e * e), Bp = [F[0] - q[0] * (e + gd + 0.12), F[1] - q[1] * (e + gd + 0.12)], boy = sT + L.govde + 0.4, ust = [Bp[0] + r[0] * boy, Bp[1] + r[1] * boy];
    const bc = [F[0] - r[0] * (R.ayak[0] + 0.03) + q[0] * 0.07, F[1] - r[1] * (R.ayak[0] + 0.03) + q[1] * 0.07];
    T.hack = { ad: 'Hack Squat', ekipman: [], kamera: K_CAPRAZ,
      ip: (k) => { const K = k.kalca; return [1, -1].flatMap((y) => { const e = k.kollar[y].el, d = (e[0] - K[0]) * q[0] + (e[1] - K[1]) * q[1] + gd + 0.035, B = [e[0] - q[0] * d, e[1] - q[1] * d, e[2]]; return [[e, B, 0.016], [B, [B[0] - r[0] * 0.16, B[1] - r[1] * 0.16, y * 0.09], 0.016]]; }); }, /* emniyet kolu: elden sırt pedinin arkasına, oradan pedin yanına */
      teker: [1, -1].flatMap((s) => { const hy = Math.max(0.27, ust[1] * 0.4); return [{ c: [ust[0], hy, s * 0.375], r: 0.15, kalin: 0.04, eksen: 'z', renk: 'plaka' }, { c: [ust[0], hy, s * 0.385], r: 0.022, kalin: 0.17, eksen: 'z', renk: 'krom' }]; }),
      hteker: (k) => { const K = k.kalca, c = [K[0] + r[0] * 0.2 - q[0] * (gd + 0.2), K[1] + r[1] * 0.2 - q[1] * (gd + 0.2)]; return plk(c); }, // sırt pedinin arkasında, iki yanda plakalar
      direk: [1, -1].flatMap((s) => [cubuk([Bp[0], Bp[1], s * 0.3], [ust[0], ust[1], s * 0.3], 0.026), cubuk([ust[0], YB, s * 0.3], [ust[0], ust[1], s * 0.3], 0.026), cubuk([ust[0], YB, s * 0.3], [bc[0] + 0.1, YB, s * 0.3], 0.028)]).concat([cubuk([ust[0], YB, -0.3], [ust[0], YB, 0.3], 0.028), cubuk([ust[0], ust[1], -0.3], [ust[0], ust[1], 0.3], 0.026)]),
      ped: [levha([bc[0] - q[0] * 0.2, bc[1] - q[1] * 0.2], [bc[0] + q[0] * 0.2, bc[1] + q[1] * 0.2], 0.05, 0.3), { a: [bc[0] + 0.08, 0], b: [bc[0] + 0.08, bc[1]], kalin: 0.1, z: 0.25, renk: 'acik' }],
      hped: (k) => { const K = k.kalca, sp = (u) => [K[0] + r[0] * u - q[0] * (gd + 0.035), K[1] + r[1] * u - q[1] * (gd + 0.035)], o = k.omuz, c = [o[0] + r[0] * (R.pazu[0] + 0.035), o[1] + r[1] * (R.pazu[0] + 0.035)];
        return [levha(sp(-0.02), sp(L.govde + 0.03), 0.07, 0.19), ...[1, -1].map((s) => ({ a: [c[0] - q[0] * 0.1, c[1] - q[1] * 0.1], b: [c[0] + q[0] * 0.07, c[1] + q[1] * 0.07], kalin: 0.05, z: 0.06, zc: s * (oz - 0.01), renk: 'minder' }))]; },
      ortak: { govde: -th, bacakIk: F, dizYon: [1, 0.35], ayakAci: 90 + th, ayakAcik: 0.15, kolIk: om(0.12, 0.05, oz + 0.14), dirsekYon: [0.5, -1], dirsekAcik: 0.05, bakis: 40 },
      adim: dongu({ kalca: kal(sT) }, { kalca: kal(sB) }, 1.0, 1.1, 0.3, 0.3) }; }
  { // 45 derece sırt ekstansiyonu: bilekler sabit, uyluk pedde; gövde kalçadan aşağı sarkar, düz çizgiye çıkar
    const e = 45, A = [-0.3, 0.3], u = [sn(e), cs(e)], on = [cs(e), -sn(e)], K = [A[0] + u[0] * bacak, A[1] + u[1] * bacak];
    const pc = [K[0] - u[0] * 0.15 + on[0] * (R.uyluk[0] + 0.04), K[1] - u[1] * 0.15 + on[1] * (R.uyluk[0] + 0.04)], tb = [A[0] - u[0] * (R.ayak[0] + 0.025) + on[0] * 0.06, A[1] - u[1] * (R.ayak[0] + 0.025) + on[1] * 0.06], rl = [A[0] - on[0] * (R.baldir[1] + 0.04), A[1] - on[1] * (R.baldir[1] + 0.04)];
    T.back_ext = { ad: '45° Back Extension', ekipman: [], kamera: K_YAN,
      ped: [levha([pc[0] - u[0] * 0.1, pc[1] - u[1] * 0.1], [pc[0] + u[0] * 0.09, pc[1] + u[1] * 0.09], 0.07, 0.18), levha([tb[0] - on[0] * 0.12, tb[1] - on[1] * 0.12], [tb[0] + on[0] * 0.12, tb[1] + on[1] * 0.12], 0.03, 0.2), { a: [rl[0] - 0.036, rl[1]], b: [rl[0] + 0.036, rl[1]], kalin: 0.072, z: 0.34, renk: 'minder', yuv: 0.034 }],
      direk: [cubuk([pc[0] + 0.06, 0, 0], [pc[0] + 0.02, pc[1] - 0.03, 0], 0.03), cubuk([rl[0], rl[1], -0.2], [rl[0], rl[1], 0.2], 0.016), cubuk([rl[0], rl[1], 0.2], [tb[0], tb[1], 0.2], 0.016), cubuk([rl[0], rl[1], -0.2], [tb[0], tb[1], -0.2], 0.016), cubuk([tb[0], tb[1], 0], [pc[0] + 0.05, 0.05, 0], 0.025), cubuk([tb[0] - 0.05, 0.025, 0], [pc[0] + 0.3, 0.025, 0], 0.025), cubuk([tb[0] - 0.02, 0.025, 0], [tb[0], tb[1], 0], 0.025)],
      ortak: { ayakSabit: A, uyluk: -e, baldir: -e, ayakAci: e, ayakAcik: 0.11, kolIk: gv(gov * 0.8, gd + 0.045, 0.06), dirsekYon: [0.3, -1], dirsekAcik: 0.08, bakis: 38 },
      adim: dongu({ govde: e }, { govde: 110 }, 1.0, 1.1, 0.35, 0.3) }; }
  { /* hip thrust makinesi: plakalı. Kalçada kemer, ayak altında geniş basamak, plakalar kaldıraç kollarının iki yanında */
    const O0 = T.hipthrust.ortak, fx = O0.bacakIk[0], M = [fx + 0.3, 0.14], za = 0.3, bh = 0.028;
    const pedY = (k) => { const t = k.t, on = [cs(t), -sn(t)]; return [k.kalca[0] + sn(t) * 0.05 + on[0] * (gd + 0.03), k.kalca[1] + cs(t) * 0.05 + on[1] * (gd + 0.03), t]; };
    T.hipthrust_machine = Object.assign({}, T.hipthrust, { ad: 'Hip Thrust Machine', ekipman: [], ortak: Object.assign({}, O0, { bacakIk: [fx, O0.bacakIk[1] + bh] }),
      ped: [...T.hipthrust.ped, Object.assign(levha([fx - 0.17, bh / 2], [fx + 0.21, bh / 2], bh, 0.54, 'govde'), { yuv: 0.01 })],
      direk: [cubuk([M[0], M[1], -za - 0.02], [M[0], M[1], za + 0.02], 0.024), ...[1, -1].map((s) => cubuk([M[0], YB, s * (za + 0.02)], [M[0], M[1], s * (za + 0.02)], 0.028)), cubuk([M[0], YB, -za - 0.02], [M[0], YB, za + 0.02], 0.028), cubuk([-0.28, YB, 0], [M[0], YB, 0], 0.03)], teker: [1, -1].flatMap((s) => yatak([M[0], M[1], s * (za + 0.02)])),
      hped: (k) => { const [x, y, t] = pedY(k), u = [sn(t), cs(t)]; return [{ a: [x - u[0] * 0.05, y - u[1] * 0.05], b: [x + u[0] * 0.05, y + u[1] * 0.05], kalin: 0.045, z: 0.25, renk: 'minder' }, { a: [x - u[0] * 0.032 + cs(t) * 0.02, y - u[1] * 0.032 - sn(t) * 0.02], b: [x + u[0] * 0.032 + cs(t) * 0.02, y + u[1] * 0.032 - sn(t) * 0.02], kalin: 0.014, z: 2 * za - 0.02, renk: 'govde', yuv: 0.006 }]; },
      hteker: (k) => { const [x, y] = pedY(k), c = [M[0] + (x - M[0]) * 0.5, M[1] + (y - M[1]) * 0.5]; return plk(c, 0.15, 0.345, 0.024); },
      ip: (k) => { const [x, y] = pedY(k); return [1, -1].map((s) => [[M[0], M[1], s * za], [x, y, s * (za - 0.01)], 0.018]); } }); }
  { // glute kickback makinesi: gövde öne eğik, göğüs pedde; yakın bacak arkadaki basamağı geri iter
    const t = 50, K = [0, ayakY + bacak * 0.93], on = [cs(t), -sn(t)], o = omuzNok(K, t), gc = [K[0] + sn(t) * gov * 0.72 + on[0] * (gd + 0.035), K[1] + cs(t) * gov * 0.72 + on[1] * (gd + 0.035)];
    const tab = (k) => { const d = k.bacaklar[1].diz, b = k.bacaklar[1].bilek, p = k.bacaklar[1].parmak, l = Math.hypot(b[0] - d[0], b[1] - d[1]) || 1, u = [(b[0] - d[0]) / l, (b[1] - d[1]) / l], m = [(b[0] + p[0]) / 2 + u[0] * (R.ayak[0] + 0.02), (b[1] + p[1]) / 2 + u[1] * (R.ayak[0] + 0.02)], f = [(p[0] - b[0]) / L.ayak, (p[1] - b[1]) / L.ayak]; return { m, f }; };
    T.glute_machine = { ad: 'Glute Kickback Machine', ekipman: [], kamera: K_YAN,
      ped: [levha([gc[0] - sn(t) * 0.1, gc[1] - cs(t) * 0.1], [gc[0] + sn(t) * 0.1, gc[1] + cs(t) * 0.1], 0.06, 0.16)], direk: [cubuk([gc[0] + 0.14, YB, 0], [gc[0] + 0.04, gc[1] - 0.04, 0], 0.032), cubuk([-0.3, YB, 0], [gc[0] + 0.34, YB, 0], 0.03), cubuk([-0.3, YB, -0.24], [-0.3, YB, 0.33], 0.028), cubuk([gc[0] + 0.14, YB, -0.24], [gc[0] + 0.14, YB, 0.24], 0.028), cubuk([K[0] + 0.02, YB, 0.33], [K[0] + 0.02, K[1] + 0.02, 0.33], 0.028), cubuk([K[0] + 0.02, YB, 0.33], [-0.3, YB, 0.33], 0.026)],
      teker: yatak([K[0] + 0.02, K[1] + 0.02, 0.33]), kule: [{ x: gc[0] + 0.34, z: 0, h: 1.0, dir: [1, 0], makarasiz: true }], surucu: 'bilek',
      hped: (k) => { const { m, f } = tab(k); return [levha([m[0] - f[0] * 0.1, m[1] - f[1] * 0.1], [m[0] + f[0] * 0.1, m[1] + f[1] * 0.1], 0.03, 0.09, undefined, 0.16)]; },
      ip: (k) => { const { m } = tab(k); return [[[K[0] + 0.02, K[1] + 0.02, 0.31], [m[0], m[1], 0.31], 0.016], [[K[0] + 0.02, K[1] + 0.02, 0.31], [gc[0] + 0.1, 0.3, 0.14], 0.016], [[m[0], m[1], 0.31], [m[0], m[1], 0.2], 0.014]]; },
      ortak: { kalca: K, govde: t, bacakIkU: [-0.02, ayakY], dizYonU: [1, 0], ayakAciU: 90, ayakZ: 0.16, ayakZU: -0.1, kolIk: [o[0] + 0.14, o[1] - 0.2, oz + 0.02], dirsekYon: [-1, -0.2], kafa: -30, bakis: 30 },
      adim: dongu({ uyluk: 44, baldir: -52, ayakAci: 58 }, { uyluk: -26, baldir: -46, ayakAci: 76 }, 0.7, 0.9, 0.3, 0.5) }; }
  { // adduktor ve abduktor: oturarak dizler yana açılır kapanır; ped dizin iç ya da dış yanında
    const ac = (zK) => ({ ayakAcik: zK, dizAcik: zK / 2 - L.kalcaZ / 2 - 0.01 }), genis = L.kalcaZ + Lu * 0.76;
    const Gy = govdeCer(otK[0] - 0.44, otK[1] + L.govde * 0.8);
    const yanM = (ad, ic, t, a0, a1) => ({ ad, ekipman: [], kamera: [1, 0.32, 0.5], ped: [...oturak(), sirtlik(t)], direk: [...Gy.direk, sirtDestek(Gy.bx, t)], teker: Gy.teker, kule: Gy.kule, surucu: 'diz', yukOran: 0.9,
      hped: (k) => [1, -1].map((y) => { const d = k.bacaklar[y].diz; return { a: [d[0] - 0.035, d[1]], b: [d[0] + 0.06, d[1]], kalin: 0.14, z: 0.02, zc: d[2] + y * ic * (R.uyluk[1] + 0.032), renk: 'minder', yuv: 0.018 }; }),
      ip: (k) => [1, -1].flatMap((y) => { const d = k.bacaklar[y].diz, z = d[2] + y * ic * (R.uyluk[1] + 0.03), yy = otY - 0.09; return [[[otK[0] + 0.02, yy, y * 0.07], [d[0] - 0.02, yy, z], 0.014], [[d[0] - 0.02, yy, z], [d[0] - 0.02, d[1] - 0.06, z], 0.014]]; }),
      ortak: { kalca: otK, govde: t, uyluk: 90, baldir: 0, ayakAci: 90, kolIk: [otK[0] + 0.03, otY + 0.03, oz + 0.03], dirsekYon: [-1, 0.2], bakis: 12 },
      adim: dongu(ac(a0), ac(a1), 0.9, 1.0, 0.3, 0.4) });
    T.adductor_machine = yanM('Adductor Machine', -1, -10, genis, 0.13);
    T.abductor_machine = yanM('Abductor Machine', 1, 6, 0.13, genis);
  }
  { // oturarak calf raise: ayak ucu basamakta, diz pedin altında; topuk iner kalkar
    const hS = 0.09, K = [0, otK[1] + 0.07], uc = [Lu * 0.97 + L.ayak * 0.95, hS + R.ayak[1]], bilek = (aci) => [uc[0] - sn(aci) * L.ayak, uc[1] + cs(aci) * L.ayak], P = (aci) => ({ bacakIk: bilek(aci), ayakAci: aci }), dy = R.uyluk[1] + 0.035, mx = uc[0] + 0.32;
    T.seated_calf = { ad: 'Seated Calf Raise', ekipman: [], kamera: K_YAN, ped: [...oturakK(K, 0.42), kutu(uc[0] - 0.06, uc[0] + 0.2, hS, 0.24)], direk: [cubuk([mx, YB, 0], [mx, K[1] + 0.2, 0], 0.03), cubuk([mx, YB, -0.22], [mx, YB, 0.22], 0.028), cubuk([K[0] + 0.04, YB, 0], [mx, YB, 0], 0.03)], teker: yatak([mx, K[1] + 0.16, 0]),
      // plakalı makine: kolun üstünde iki plaka, dizle birlikte kalkar
      hteker: (k) => { const d = k.bacaklar[1].diz, A = [d[0] + 0.03, d[1] + dy], B = [mx, K[1] + 0.16], c = [A[0] + (B[0] - A[0]) * 0.6, A[1] + (B[1] - A[1]) * 0.6 + 0.02]; return plk(c, 0.13, 0.075, 0.022); },
      hped: (k) => { const d = k.bacaklar[1].diz; return [levha([d[0] - 0.13, d[1] + dy], [d[0] + 0.03, d[1] + dy], 0.06, 0.2)]; },
      ip: (k) => { const d = k.bacaklar[1].diz; return [[[d[0] + 0.03, d[1] + dy, 0], [mx, K[1] + 0.16, 0], 0.016]]; },
      ortak: { kalca: K, govde: 5, dizYon: [1, 0.4], ayakAcik: 0.13, kolIk: (c) => [c.diz[0] - 0.06, c.diz[1] + dy + 0.04 + R.el, oz * 0.6], dirsekYon: [-1, -0.3], bakis: 40 },
      adim: [{ poz: P(108), sure: 0.25, bekle: true }, { poz: P(108), sure: 0.7 }, { poz: P(62), sure: 0.6, bekle: true }, { poz: P(62), sure: 0.9 }] }; }
  // ayakta calf makinesi: omuz pedleri arkadaki milden gelen kolun ucunda
  { const M = [-0.46, omuzY0 + 0.24], py = (k) => k.omuz[1] + R.pazu[0] + 0.035;
    T.machine_calf = Object.assign({}, T.calf, { ad: 'Standing Calf Machine', ped: [...T.calf.ped], direk: [cubuk([M[0], YB, -0.26], [M[0], YB, 0.26], 0.028), cubuk([M[0], YB, 0], [0.3, YB, 0], 0.03)], teker: yatak([M[0], M[1], 0], 'z', 0.05), kule: [{ x: M[0] + 0.045, z: 0, h: M[1] + 0.1, dir: [-1, 0], makarasiz: true }], surucu: 'omuz', yukOran: 1.6,
      hped: (k) => [1, -1].map((s) => ({ a: [k.omuz[0] - 0.1, py(k)], b: [k.omuz[0] + 0.07, py(k)], kalin: 0.05, z: 0.06, zc: s * (oz - 0.01), renk: 'minder' })),
      ip: (k) => [1, -1].map((s) => [[M[0], M[1], 0], [k.omuz[0] - 0.1, py(k), s * (oz - 0.01)], 0.016]),
      ortak: Object.assign({}, T.calf.ortak, { kolIk: om(0.11, 0.04, oz + 0.14), dirsekYon: [0.4, -1] }) }); }

  // =================== YÜRÜYÜŞ VE KOŞU ===================
  // adım döngüsü: yakın bacak f, uzak bacak f + 0.5 fazında. Basışta ayak yerde geriye kayar, salınımda kalkıp öne gelir.
  // Figür yerinde durur; zemin (yol) ya da bant kayar. k: adım boyu / bacak boyu · bas: basış oranı · egim: zemin eğimi (derece) · duzAyak: basamak (ayak eğilmez)
  const adimla = (o = {}) => {
    const { N = 16, sure = 1.0, k = 0.62, bas = 0.6, kalk = 0.08, tepe = 0.6, govde = 3, kolA = 20, kolOn = 4, bukum = 14, zipla = 0.012, egim = 0, y0 = 0, duzAyak = false, yol = true, don = 5, topuk = 100, kol = true, yolAd = 'yol', ek = {} } = o; // yolAd 'bsm': zemin kaymaz, yalnız basamaklar kayar
    const D = Math.max(1, Math.round(k * bacak / bas / 0.2)) * 0.2, S = o.S || D * bas, tg = Math.tan(rad(egim)), yT = R.ayak[1] + cs(52) * L.ayak;
    const kalcaY = y0 + ayakY + Math.sqrt((bacak * 0.975) ** 2 - (S / 2) ** 2) - Math.abs(tg) * S / 2 - Math.abs(zipla) - (o.cok || 0);
    const ayak = (f) => { f = ((f % 1) + 1) % 1; let x, y, a;
      if (f < bas) { const u = f / bas, it = Math.max(0, (u - 0.68) / 0.32); x = S / 2 - S * u; a = u < 0.14 ? 90 + (topuk - 90) * (1 - u / 0.14) : 90 - 38 * it * it; y = Math.max(ayakY, R.ayak[1] + cs(a) * L.ayak); }
      else { const u = (f - bas) / (1 - bas), s = u * u * (3 - 2 * u); x = -S / 2 + S * s; y = yT + (ayakY - yT) * u + kalk * Math.sin(Math.PI * Math.pow(u, tepe)); a = 52 + (topuk - 52) * Math.min(1, u * 1.5); }
      return { p: [x, y0 + tg * x + y], a: duzAyak ? a : a + egim }; };
    const P = (f) => { const n = ayak(f), u = ayak(f + 0.5), c = Math.cos(2 * Math.PI * f), pz = -kolA * c + kolOn, pu = kolA * c + kolOn;
      return Object.assign({ kalca: [0, kalcaY + zipla * Math.cos(4 * Math.PI * (f - bas / 2))], bacakIk: n.p, bacakIkU: u.p, ayakAci: n.a, ayakAciU: u.a, don: -don * c, govde },
        kol ? { pazu: pz, onkol: pz + bukum + Math.max(0, pz) * 0.3, pazuU: pu, onkolU: pu + bukum + Math.max(0, pu) * 0.3 } : {}, yol ? { [yolAd]: S / bas * f } : {}); };
    const adim = []; for (let i = 0; i < N; i++) adim.push({ poz: P(i / N), sure: sure / N, egri: 'dogrusal' });
    if (yol) adim.push({ poz: Object.assign(P(0), { [yolAd]: S / bas }), sure: 0.001, bekle: true });
    return { adim, P, kalcaY, S, D, ortak: Object.assign({ dizYon: [1, 0.15], dizYonU: [1, 0.15], ayakAcik: 0.11, elAcik: 0.04 }, ek) };
  };
  const YURU = { sure: 1.05, k: 0.62, bas: 0.6 }, KOS = { sure: 0.66, k: 0.82, bas: 0.42, kalk: 0.2, tepe: 0.45, govde: 8, kolA: 34, kolOn: 6, bukum: 78, zipla: -0.02, topuk: 96 };

  // =================== KARDİYO MAKİNELERİ ===================
  { // koşu bandı: bant, önde iki direk ve gösterge çubuğu
    // COMEBACK. koşu bandı: koyu bant, altında gövde, uçlarda silindir, önde motor kapağı (yanında küçük yazı), iki direk, kısa tutamaklar ve gösterge
    const bant = (y0, egim, D = 0, x0 = -0.5, x1 = 0.64) => { const tg = Math.tan(rad(egim)), q = (x, dy = 0) => [x, y0 + tg * x - 0.03 + dy], on = q(x1), H = omuzY0 - 0.12, kh = Math.max(0.13, on[1] + 0.07), zr = 0.37, g = (o) => Object.assign(o, { renk: 'govde' });
      return { ped: [Object.assign(levha(q(x0), q(x1), 0.05, 0.25), { yuv: 0.02 }), g({ a: q(x0 - 0.03, -0.045), b: q(x1 + 0.02, -0.045), kalin: 0.055, z: 0.31, yuv: 0.022 }), g({ a: [x1 + 0.03, kh / 2], b: [x1 + 0.27, kh / 2], kalin: kh, z: zr, yuv: 0.045 }), Object.assign(levha([x1 - 0.04, on[1] + H + 0.03], [x1 + 0.09, on[1] + H + 0.13], 0.035, 0.2), { yuv: 0.015 })].concat(egim ? [g({ a: [x0 - 0.02, 0.02], b: [x0 + 0.04, 0.02], kalin: 0.04, z: 0.31, yuv: 0.016 })] : []),
        direk: [1, -1].flatMap((s) => [cubuk([x1 + 0.14, kh - 0.02, s * zr], [x1 + 0.05, on[1] + H, s * zr], 0.028), cubuk([x1 + 0.05, on[1] + H, s * zr], [x1 - 0.17, on[1] + H - 0.03, s * zr], 0.022)]).concat([cubuk([x1 + 0.05, on[1] + H, -zr], [x1 + 0.05, on[1] + H, zr], 0.026)]),
        hped: (k, p) => { const kay = (D * (p._u || 0)) % 0.2, L_ = []; for (let x = x1 - 0.04 - kay; x > x0 + 0.04; x -= 0.2) L_.push({ a: q(x - 0.009, 0.0245), b: q(x + 0.009, 0.0245), kalin: 0.004, z: 0.25, renk: 'govde' }); return L_; }, /* şerit ayakla aynı hızda geriye akar */
        teker: [x0, x1].map((x) => ({ c: [x, q(x)[1], 0], r: 0.028, kalin: 0.5, eksen: 'z', renk: 'lastik' })), yazi: [1, -1].map((s) => ({ c: [x1 + 0.15, kh * 0.55, s * (zr + 0.002)], w: 0.17, yon: s === 1 ? 'z' : '-z' })) }; };
    { const g = adimla(Object.assign({}, KOS, { y0: 0.07, yol: false })), B = bant(0.07, 0, g.D);
      T.treadmill = { ad: 'Treadmill', ekipman: [], kamera: K_CAPRAZ, hped: B.hped, ped: B.ped, direk: B.direk, teker: B.teker, yazi: B.yazi, ortak: g.ortak, adim: g.adim }; }
    { const g = adimla(Object.assign({}, YURU, { govde: 10, kolA: 24, bukum: 30, egim: 9, y0: 0.16, yol: false })), B = bant(0.16, 9, g.D);
      T.incline_walk = { ad: 'Incline Treadmill Walk', ekipman: [], kamera: K_CAPRAZ, hped: B.hped, ped: B.ped, direk: B.direk, teker: B.teker, yazi: B.yazi, ortak: g.ortak, adim: g.adim }; }
  }
  // basamaklar: figür yerinde, basamaklar eğim boyunca aşağı kayar; her ayak iki basamakta bir basar
  const basamakla = (o) => { const { w = 0.21, h = 0.13, y0 = 0.3, dolu = false } = o, bas = o.bas || 0.6, S = 2 * w * bas, egim = der(Math.atan2(h, w));
    const g = adimla(Object.assign({ S, bas, egim, duzAyak: true, yol: true, yolAd: 'bsm', kalk: 0.07, tepe: 0.7, topuk: 92, cok: 0.03 }, o, { y0 }));
    const hped = (k, p) => { const kay = (p.bsm || 0) % w, L_ = []; for (let j = -3; j <= 3; j++) { const x = S / 2 + j * w - kay, y = y0 + (h / w) * x; if (y < 0.03 || x > 0.75 || x < -0.8) continue; L_.push(dolu ? { a: [x - 0.03, y / 2], b: [x + w - 0.03, y / 2], kalin: y, z: 0.3, renk: 'acik' } : levha([x - 0.05, y - 0.02], [x + w - 0.07, y - 0.02], 0.04, 0.26)); } return L_; };
    return { g, hped }; };
  { const B = basamakla({ sure: 1.3, govde: 6, kolA: 0, kol: false, zipla: 0.006 }), H = B.g.kalcaY + gov * 0.55, X = 0.42;
    /* basamak zinciri: iki yanda alt ve üst kasnak, aralarında zincir; kasnaklar basamaklarla birlikte döner (adım başına 120°) */
    const bw = 0.21, bh = 0.13, hyp = Math.hypot(bw, bh), ku = [bw / hyp, bh / hyp], kn = [ku[1], -ku[0]], kr = 3 * hyp / (4 * Math.PI), kz = 0.172;
    const kC = (x, r) => [x + kn[0] * (0.02 + r), 0.3 + bh / bw * x + kn[1] * (0.02 + r)], kR = 2 * kr, kAlt = kC(-0.24, kr), kUst = kC(0.5, kR); /* üstte büyük tahrik kasnağı, altta küçük avara; zincirin üst kolu basamak hattına paralel */
    const kasnak = (c, w, r) => [1, -1].flatMap((s) => [{ c: [c[0], c[1], s * kz], r, kalin: 0.02, eksen: 'z', renk: 'ekipman' }, { c: [c[0], c[1], s * kz], r: r * 0.8, kalin: 0.024, eksen: 'z', renk: 'plaka' }, { c: [c[0], c[1], s * kz], r: 0.016, kalin: 0.032, eksen: 'z', renk: 'krom' },
      ...[0, 1, 2].map((i) => ({ c: [c[0] + r * 0.55 * Math.cos(w + i * 2.0944), c[1] + r * 0.55 * Math.sin(w + i * 2.0944), s * kz], r: Math.max(0.0075, r * 0.11), kalin: 0.029, eksen: 'z', renk: 'krom' }))]);
    T.stair = { ad: 'Stair Climber', ekipman: [], kamera: K_CAPRAZ, hped: B.hped, hteker: (k, p) => { const w = (p.bsm || 0) * hyp / bw / kr; return [...kasnak(kAlt, w, kr), ...kasnak(kUst, w / 2, kR)]; },
      ip: () => [1, -1].flatMap((s) => [-1, 1].map((t) => [[kAlt[0] + kn[0] * kr * t, kAlt[1] + kn[1] * kr * t, s * kz], [kUst[0] + kn[0] * kR * t, kUst[1] + kn[1] * kR * t, s * kz], 0.007])), ped: [{ a: [-0.3, 0.045], b: [0.8, 0.045], kalin: 0.09, z: 0.33, renk: 'govde', yuv: 0.03 }, { a: [X + 0.3, 0], b: [X + 0.3, H - 0.1], kalin: 0.15, z: 0.2, renk: 'govde', yuv: 0.04 }, Object.assign(levha([X + 0.2, H + 0.02], [X + 0.31, H + 0.11], 0.035, 0.18), { yuv: 0.015 })], yazi: [1, -1].map((s) => ({ c: [0.3, 0.045, s * 0.332], w: 0.17, yon: s === 1 ? 'z' : '-z' })),
      direk: [1, -1].flatMap((s) => [cubuk([X + 0.25, H, s * 0.32], [-0.35, H - 0.06, s * 0.32], 0.02), cubuk([-0.35, H - 0.06, s * 0.32], [-0.4, 0.05, s * 0.32], 0.02)]).concat([cubuk([X + 0.25, H, -0.32], [X + 0.25, H, 0.32], 0.03), cubuk([kAlt[0], kAlt[1], -kz], [kAlt[0], kAlt[1], kz], 0.011), cubuk([kUst[0], kUst[1], -kz], [kUst[0], kUst[1], kz], 0.011)]),
      ortak: Object.assign({}, B.g.ortak, { kolIk: [0.22, H + 0.02 + R.el, 0.32], dirsekYon: [-1, -0.3], kolZOran: 0.3 }), adim: B.g.adim }; }
  { // eliptik: ayaklar pedalda elips çizer, eller karşılıklı gidip gelen kollarda
    const a = 0.17, b = 0.065, cy = 0.2 + ayakY, K = [0, cy + Math.sqrt((bacak * 0.95) ** 2 - a * a) - b], N = 14, hx = 0.34, hy = K[1] + gov * 0.78, hA = 0.12, mil = [0.62, 0.34];
    const P = (f) => { const w = 2 * Math.PI * f, ay = (q) => [a * Math.cos(q), cy + b * Math.sin(q)]; return { bacakIk: ay(-w), bacakIkU: ay(-w + Math.PI), ayakAci: 90 + 14 * Math.sin(w), ayakAciU: 90 - 14 * Math.sin(w), kolIk: [hx - hA * Math.cos(w), hy, oz + 0.02], kolIkUzak: [hx + hA * Math.cos(w), hy, oz + 0.02], don: 5 * Math.cos(w) }; };
    T.elliptical = { ad: 'Elliptical', ekipman: [], kamera: K_CAPRAZ, ped: [{ a: [-0.45, 0.03], b: [0.8, 0.03], kalin: 0.06, z: 0.09, renk: 'govde', yuv: 0.025 }, { a: [mil[0], 0.05], b: [mil[0], mil[1]], kalin: 0.12, z: 0.05, renk: 'govde', yuv: 0.03 }, Object.assign(levha([0.46, hy + 0.27], [0.56, hy + 0.36], 0.035, 0.14), { yuv: 0.015 })], direk: [cubuk([mil[0], mil[1], 0], [0.52, hy + 0.27, 0], 0.03), cubuk([-0.42, 0.03, -0.24], [-0.42, 0.03, 0.24], 0.028), cubuk([0.78, 0.03, -0.24], [0.78, 0.03, 0.24], 0.028)],
      teker: [{ c: [mil[0], mil[1], 0], r: 0.2, kalin: 0.09, eksen: 'z', renk: 'ekipman' }, { c: [mil[0], mil[1], 0], r: 0.165, kalin: 0.096, eksen: 'z', renk: 'plaka' }, { c: [mil[0], mil[1], 0], r: 0.04, kalin: 0.11, eksen: 'z', renk: 'krom' }], yazi: [1, -1].map((s) => ({ c: [mil[0], mil[1] + 0.105, s * 0.049], w: 0.15, yon: s === 1 ? 'z' : '-z' })),
      hteker: (k) => { const q = k.bacaklar[1].bilek, w = Math.atan2((q[1] - cy) / b, q[0] / a); return [0, 1, 2].map((i) => ({ c: [mil[0] + 0.142 * Math.cos(w + i * 2.0944), mil[1] + 0.142 * Math.sin(w + i * 2.0944), 0], r: 0.014, kalin: 0.102, eksen: 'z', renk: 'krom' })); }, /* volan pedalla birlikte döner */
      hped: (k) => [1, -1].map((y) => { const q = k.bacaklar[y].bilek; return { a: [q[0] - 0.06, q[1] - R.ayak[0] - 0.02], b: [q[0] + L.ayak + 0.05, q[1] - R.ayak[0] - 0.02], kalin: 0.035, z: 0.07, zc: q[2], renk: 'minder' }; }),
      ip: (k) => [1, -1].flatMap((y) => { const q = k.bacaklar[y].bilek, e = k.kollar[y].el, pe = [q[0] + L.ayak + 0.05, q[1] - R.ayak[0] - 0.02, q[2]], om_ = [0.5, hy - 0.22, e[2]]; const t = [e[0], e[1] + 0.07, e[2] + y * 0.08]; om_[2] = t[2]; return [[pe, [mil[0], mil[1], q[2]], 0.014], [t, om_, 0.014], [om_, [pe[0] - 0.08, pe[1], q[2] + y * 0.06], 0.014], [[e[0], e[1], e[2] + y * 0.08], t, 0.013]]; }),
      ortak: { kalca: K, govde: 5, dizYon: [1, 0.15], dizYonU: [1, 0.15], ayakAcik: 0.13, dirsekYon: [-1, -0.4], dirsekYonUzak: [-1, -0.4] },
      adim: Array.from({ length: N }, (_, i) => ({ poz: P(i / N), sure: 1.1 / N, egri: 'dogrusal' })) }; }
  { // kondisyon bisikleti: sele, pedal ve gidon; ayaklar pedal çevresinde döner
    const rp = 0.085 * bacak / 0.59, C = [0.17, rp + 0.075 + R.ayak[0]], dx = C[0], K = [0, C[1] - rp + Math.sqrt((bacak * 0.93) ** 2 - dx * dx)], tg = 30, o = omuzNok(K, tg), G = [o[0] + erim(oz + 0.02) * 0.84, o[1] - erim(oz + 0.02) * 0.42], N = 12;
    const P = (f) => { const w = Math.PI / 2 - 2 * Math.PI * f, ay = (q) => [C[0] + rp * Math.cos(q), C[1] + rp * Math.sin(q)]; return { bacakIk: ay(w), bacakIkU: ay(w + Math.PI), ayakAci: 92 + 10 * Math.cos(w), ayakAciU: 92 - 10 * Math.cos(w) }; };
    const py = C[1] - R.ayak[0] - 0.015;
    T.bike = { ad: 'Bike Intervals', ekipman: [], kamera: K_CAPRAZ, ped: [Object.assign(levha([K[0] - 0.13, K[1] - R.uyluk[0] - 0.02], [K[0] + 0.11, K[1] - R.uyluk[0] - 0.02], 0.05, 0.14), { yuv: 0.022 })],
      hteker: (k) => { const q = k.bacaklar[1].bilek, w = 3 * Math.atan2(q[1] - C[1], q[0] - C[0]); return [0, 1, 2].map((i) => ({ c: [(C[0] + 0.3) + 0.13 * Math.cos(w + i * 2.0944), 0.24 + 0.13 * Math.sin(w + i * 2.0944), 0], r: 0.013, kalin: 0.062, eksen: 'z', renk: 'krom' })); }, /* volan pedalın üç katı hızla döner */
      teker: [{ c: [C[0] + 0.3, 0.24, 0], r: 0.19, kalin: 0.05, eksen: 'z', renk: 'ekipman' }, { c: [C[0] + 0.3, 0.24, 0], r: 0.155, kalin: 0.056, eksen: 'z', renk: 'plaka' }, { c: [C[0] + 0.3, 0.24, 0], r: 0.035, kalin: 0.07, eksen: 'z', renk: 'krom' }, { c: [C[0], py, 0], r: 0.05, kalin: 0.1, eksen: 'z', renk: 'krom' }], yazi: [1, -1].map((s) => ({ c: [C[0] + 0.3, 0.335, s * 0.0285], w: 0.13, yon: s === 1 ? 'z' : '-z' })),
      direk: [cubuk([K[0] - 0.02, K[1] - R.uyluk[0] - 0.04, 0], [C[0] - 0.02, py, 0], 0.028), cubuk([C[0], py, 0], [C[0] + 0.3, 0.24, 0], 0.028), cubuk([C[0] + 0.3, 0.24, 0], [G[0] + 0.02, G[1] - R.el - 0.01, 0], 0.028), cubuk([G[0], G[1] - R.el - 0.01, -(oz + 0.08)], [G[0], G[1] - R.el - 0.01, oz + 0.08], 0.02), cubuk([-0.22, 0.025, 0], [C[0] + 0.5, 0.025, 0], 0.025), cubuk([-0.2, 0.025, -0.22], [-0.2, 0.025, 0.22], 0.025), cubuk([C[0] + 0.48, 0.025, -0.22], [C[0] + 0.48, 0.025, 0.22], 0.025), cubuk([C[0] - 0.02, py, 0], [-0.05, 0.03, 0], 0.025)],
      hped: (k) => [1, -1].map((y) => { const q = k.bacaklar[y].bilek; return { a: [q[0] - 0.02, q[1] - R.ayak[0] - 0.012], b: [q[0] + 0.11, q[1] - R.ayak[0] - 0.012], kalin: 0.025, z: 0.05, zc: q[2] + y * 0.02, renk: 'minder' }; }),
      ip: (k) => [1, -1].map((y) => { const q = k.bacaklar[y].bilek; return [[C[0], py, y * 0.06], [q[0] + 0.03, q[1] - R.ayak[0] - 0.012, y * 0.06], 0.014]; }),
      ortak: { kalca: K, govde: tg, dizYon: [1, 0.3], dizYonU: [1, 0.3], ayakAcik: 0.11, kolIk: [G[0], G[1], oz + 0.02], dirsekYon: [-0.3, -1], kafa: -18, bakis: 40 },
      adim: Array.from({ length: N }, (_, i) => ({ poz: P(i / N), sure: 0.8 / N, egri: 'dogrusal' })) }; }
  { // kürek makinesi: oturak rayda kayar, ayaklar önde sabit; bacak iter, gövde geriye yatar, kollar çeker
    const sy = 0.26 + R.uyluk[0], F = [0.5, sy - 0.04], xa = F[0] - Math.sqrt((bacak * 0.62) ** 2 - 0.0016), xb = F[0] - Math.sqrt((bacak * 0.955) ** 2 - 0.0016), M = [F[0] + 0.38, sy + 0.2, 0], z = oz + 0.01;
    const uzan = om(erim(z) * 0.95, -0.06, z), cek = gv(gov * 0.42, gd + 0.05, z + 0.03);
    const P1 = { kalca: [xa, sy], govde: 24, kolIk: uzan }, P2 = { kalca: [xb, sy], govde: 4, kolIk: uzan }, P3 = { kalca: [xb, sy], govde: -22, kolIk: cek };
    T.rower = { ad: 'Rower Intervals', ekipman: [], kamera: K_YAN, ped: [levha([xb - 0.3, sy - R.uyluk[0] - 0.07], [F[0] + 0.5, sy - R.uyluk[0] - 0.07], 0.04, 0.05, 'govde'), { a: [M[0] + 0.08, 0], b: [M[0] + 0.08, M[1] - 0.1], kalin: 0.12, z: 0.05, renk: 'govde', yuv: 0.03 }, levha([F[0] + R.ayak[0] + 0.01, F[1] - 0.08], [F[0] + R.ayak[0] + 0.07, F[1] + 0.14], 0.03, 0.2, 'govde'), { a: [xb - 0.26, 0], b: [xb - 0.26, sy - R.uyluk[0] - 0.08], kalin: 0.06, z: 0.2, renk: 'govde', yuv: 0.02 }], direk: [cubuk([M[0] + 0.08, 0.03, -0.22], [M[0] + 0.08, 0.03, 0.22], 0.028)],
      teker: [{ c: [M[0] + 0.08, M[1] - 0.02, 0], r: 0.21, kalin: 0.11, eksen: 'z', renk: 'ekipman' }, { c: [M[0] + 0.08, M[1] - 0.02, 0], r: 0.17, kalin: 0.116, eksen: 'z', renk: 'plaka' }, { c: [M[0] + 0.08, M[1] - 0.02, 0], r: 0.04, kalin: 0.13, eksen: 'z', renk: 'krom' }], yazi: [1, -1].map((s) => ({ c: [M[0] + 0.08, M[1] + 0.09, s * 0.059], w: 0.15, yon: s === 1 ? 'z' : '-z' })),
      hped: (k) => [levha([k.kalca[0] - 0.12, sy - R.uyluk[0] - 0.025], [k.kalca[0] + 0.1, sy - R.uyluk[0] - 0.025], 0.05, 0.15)], ip: (k) => [...barIp(M, 0.08)(k), [[xb - 0.28, sy - R.uyluk[0] - 0.05, 0], [F[0] + 0.3, sy - R.uyluk[0] - 0.05, 0], 0.011, 'krom']],
      hteker: (k, p) => { const u = p._u || 0, w = -(4 * Math.PI * u + 0.5 * Math.sin(2 * Math.PI * (u - 0.25))); return [0, 1, 2].map((i) => ({ c: [(M[0] + 0.08) + 0.148 * Math.cos(w + i * 2.0944), (M[1] - 0.02) + 0.148 * Math.sin(w + i * 2.0944), 0], r: 0.015, kalin: 0.122, eksen: 'z', renk: 'krom' })); }, /* volan çekişte hızlanır, dönüşte de dönmeyi sürdürür */
      ortak: { bacakIk: F, dizYon: [0.1, 1], ayakAci: 150, ayakAcik: 0.12, dirsekYon: [-0.4, -1], dirsekAcik: 0.06, bakis: 40 },
      adim: [{ poz: P1, sure: 0.2, bekle: true }, { poz: P1, sure: 0.45, egri: 'hizlan' }, { poz: P2, sure: 0.35, egri: 'yavasla' }, { poz: P3, sure: 0.25, bekle: true }, { poz: P3, sure: 0.4 }, { poz: P2, sure: 0.7 }] }; }

  // =================== YANA AÇI · TEK TARAF · DÖNÜŞ ===================
  const K_ON = [1, 0.25, 0.5];             // önden bakış: yana açılan kol ve bacak görünsün
  const bel = (z = 0.05) => gv(gov * 0.78, gd + 0.045, z); // eller göğüste kenetli
  // iki el aynı yanda: sahnede z = Z (yakın el Z, uzak el -Z hedefiyle aynı noktaya gider); ara: iki elin arası
  const ikiEl = (f, Z, ara = 0.07) => ({ kolIk: (c) => { const q = f(c); return [q[0], q[1], Z + ara]; }, kolIkUzak: (c) => { const q = f(c); return [q[0], q[1], -Z + ara]; } });
  const bantEl = (k) => [[k.kollar[1].el, k.kollar[-1].el, 0.01]];
  { // yana açış: kol omuzdan yana yay çizer
    const O = Object.assign({}, AY, DUR, { dirsekYon: [-0.3, -1], bakis: 30 }), yol = [PK(yanKol(9)), PK(yanKol(48)), PK(yanKol(86))];
    T.lateral = { ad: 'Dumbbell Lateral Raise', ekipman: ['dambil'], dambilYon: 'x', kamera: K_ON, ortak: O, adim: yolAdim(yol, 0.3, 0.38, 0.5) };
    T.band_lateral = { ad: 'Band Lateral Raise', ekipman: [], kamera: K_ON, ip: ayakIp, ortak: O, adim: yolAdim(yol, 0.3, 0.38, 0.5) };
    // pull-apart: kollar önde düz, bant göğüs hizasında iki yana açılır
    const on = (z) => (c) => [c.omuz[0] + Math.sqrt(Math.max(0.01, (KOL * 0.97) ** 2 - (z - oz) ** 2)), c.omuz[1] - 0.03, z];
    T.band_pullapart = { ad: 'Band Pull-apart', ekipman: [], kamera: K_ON, ip: bantEl, ortak: Object.assign({}, AY, DUR, { dirsekYon: [0, -1], bakis: 30 }), adim: yolAdim([PK(on(0.09)), PK(on(oz + KOL * 0.55)), PK(on(oz + KOL * 0.9))], 0.3, 0.3, 0.4) };
    // eğilerek ters açış: gövde yere yakın paralel, kollar aşağıdan yana açılır
    const eg = Object.assign({}, AY, { govde: 68, uyluk: 26, baldir: -12, kafa: -30, dirsekYon: [-0.3, 0.6], bakis: 30 });
    T.rear_fly = { ad: 'Bent-over Reverse Fly', ekipman: ['dambil'], dambilYon: 'x', kamera: K_ON, ortak: eg,
      adim: yolAdim([PK((c) => [c.omuz[0] + 0.08, c.omuz[1] - KOL * 0.88, 0.17]), PK((c) => [c.omuz[0], c.omuz[1] - KOL * 0.6, oz + KOL * 0.55]), PK((c) => [c.omuz[0] - 0.02, c.omuz[1] - 0.02, oz + KOL * 0.93])], 0.3, 0.35, 0.45) };
    // bant dış rotasyon: dirsek belde, ön kol dışa döner
    const dis = (f) => (c) => [c.omuz[0] + cs(f) * L.onkol * 0.97, c.omuz[1] - L.pazu * 0.97, oz + 0.03 + sn(f) * L.onkol * 0.97];
    T.ext_rot = { ad: 'Band External Rotation', ekipman: [], kamera: K_ON, ip: bantEl, ortak: Object.assign({}, AY, DUR, { kolZOran: 0, dirsekYon: [-0.4, -1], dirsekAcik: 0.02, bakis: 30 }), adim: yolAdim([PK(dis(-20)), PK(dis(15)), PK(dis(52))], 0.3, 0.35, 0.45) };
  }
  { // yüzüstü: Y-T-W ve dış rotasyon
    const yuzustu = { kalca: [0, gd - 0.01], govde: 90, uyluk: -90, baldir: -90, ayakAci: -90, ayakAcik: 0.13, kafa: -36, bakis: 35 }, h0 = elY + 0.005 - (gd - 0.01), h1 = 0.1;
    const Y = (h) => om(KOL * 0.82, h, oz + KOL * 0.5), Tt = (h) => om(0.0, h, oz + KOL * 0.95), W = (h) => om(0.1, h, oz + 0.2), s = (f, sure, bekle) => ({ poz: PK(f), sure, bekle });
    T.ytw = { ad: 'Prone Y-T-W', ekipman: [], kamera: [0.6, 0.45, 1], ortak: Object.assign({}, yuzustu, { dirsekYon: [-1, 0] }),
      adim: [s(Y(h0), 0.3, true), s(Y(h0), 0.5), s(Y(h1), 0.7, true), s(Y(h1), 0.6), s(Tt(h1), 0.7, true), s(Tt(h1), 0.6), s(W(h1 + 0.02), 0.7, true), s(W(h1 + 0.02), 0.7)] };
    const pr = (f) => (c) => [c.omuz[0] + cs(f) * L.onkol * 0.97, c.omuz[1] + sn(f) * L.onkol * 0.97, oz + L.pazu * 0.98];
    T.prone_er = { ad: 'Prone External Rotation', ekipman: [], kamera: [0.6, 0.45, 1], ortak: Object.assign({}, yuzustu, { kolZOran: 1, dirsekYon: [-1, -1] }), adim: dongu(PK(pr(-9)), PK(pr(48)), 0.9, 1.1, 0.3, 0.5) };
  }
  { // tek kol dambıl row: uzak el ve diz sehpada, yakın kol dambılı kalçaya çeker
    const hb = 0.2 * bacak / 0.59, K = [0, hb + R.baldir[0] + cs(10) * Lu], t = 78, o = omuzNok(K, t);
    T.db_row = { ad: 'One-arm Dumbbell Row', ekipman: ['dambil'], dambilEl: 1, dambilYon: 'x', kamera: K_CAPRAZ, ped: [{ a: [-Lb - 0.14, hb / 2], b: [o[0] + 0.2, hb / 2], kalin: hb, z: 0.13, zc: -0.2, renk: 'acik' }],
      ortak: { kalca: K, govde: t, bacakIk: [-0.06, ayakY], dizYon: [1, 0.1], ayakZ: 0.17, uylukU: 10, baldirU: -88, ayakAciU: -90, ayakZU: -0.2, kolIkUzak: [o[0] + 0.05, hb + elY, 0.2], dirsekYonUzak: [-1, 0.3], dirsekYon: [-1, 0.4], kafa: -30, bakis: 35 },
      adim: dongu({ kolIk: (c) => [c.omuz[0] + 0.02, c.omuz[1] - KOL * 0.95, oz + 0.04] }, { kolIk: (c) => [c.omuz[0] - 0.13, c.omuz[1] - 0.1, oz + 0.07] }, 0.8, 1.0, 0.3, 0.35) }; }
  { // tek bacak köprü: destek uzak bacakta, yakın bacak havada düz
    const o = Object.assign({}, T.glute_bridge.ortak), f = o.bacakIk; delete o.bacakIk;
    T.sl_bridge = Object.assign({}, T.glute_bridge, { ad: 'Single-leg Glute Bridge', ortak: Object.assign(o, { bacakIkU: f, dizYonU: o.dizYon, ayakAciU: 90, uyluk: 112, baldir: 112, ayakAci: 200 }) }); }
  { // bulgarian split squat: arka ayak sehpada, ön bacak çöker
    const hb = 0.5 * bacak, F = [0.29 * bacak, ayakY], A = [-0.8 * bacak, hb + R.ayak[0]], ust = { kalca: [0.03, ayakY + 0.91 * bacak], govde: 6 }, alt = { kalca: [0, ayakY + 0.54 * bacak], govde: 16 };
    const bs = (ad, ekipman, kolP) => ({ ad, ekipman, dambilYon: 'x', kamera: K_CAPRAZ, ped: [kutu(A[0] - 0.22, A[0] + 0.06, hb, 0.24)], ortak: Object.assign({ bacakIk: F, dizYon: [1, 0.2], ayakAci: 90, ayakZ: 0.13, bacakIkU: A, dizYonU: [0.3, -1], ayakAciU: -95, ayakZU: -0.12, dirsekYon: [-1, 0.2] }, kolP), adim: dongu(ust, alt, 1.0, 1.1, 0.3, 0.3) });
    T.split_squat = bs('Bulgarian Split Squat', ['dambil'], { kolIk: sark() });
    T.bw_split = bs('Bodyweight Bulgarian Split Squat', [], { kolIk: bel(), dirsekYon: [0.3, -1], dirsekAcik: 0.08 });
  }
  { // lunge: yürüyerek (zemin kayar) ve yerinde geriye adım
    const a = Math.round(bacak * 0.5 / 0.05) * 0.05, H = ayakY + bacak * 0.965, Hb = ayakY + bacak * 0.5, pu = [R.ayak[1] + cs(35) * L.ayak + 0.01, sn(35) * L.ayak];
    const arka = (x) => [x + L.ayak - pu[1], pu[0]], yer = [0, ayakY]; // arka ayak parmak ucunda: parmak yerde kalır, bilek kalkar
    const poz = (yol, kal, govde, on, onA, ark, arkA, ters) => Object.assign({ yol, kalca: kal, govde }, ters ? { bacakIkU: on, ayakAciU: onA, bacakIk: ark, ayakAci: arkA } : { bacakIk: on, ayakAci: onA, bacakIkU: ark, ayakAciU: arkA });
    const yarim = (y0, ters) => { const S = poz(y0, [0, H], 4, yer, 90, yer, 90, ters), B = poz(y0 + a, [0, Hb], 10, [a, ayakY], 90, arka(-a), 35, ters);
      return [{ poz: S, sure: 0.3, bekle: true }, { poz: S, sure: 0.3, egri: 'hizlan' }, { poz: poz(y0 + 0.4 * a, [0, H - 0.04], 6, [0.6 * a, ayakY + 0.1], 96, [-0.4 * a, ayakY], 90, ters), sure: 0.3, egri: 'yavasla' }, { poz: B, sure: 0.35, bekle: true }, { poz: B, sure: 0.4, egri: 'hizlan' },
        { poz: poz(y0 + 1.5 * a, [0, H - 0.05], 7, [0.5 * a, ayakY], 90, [-0.3 * a, ayakY + 0.09], 60, ters), sure: 0.3, egri: 'yavasla' }]; };
    const O = { dizYon: [1, 0.1], dizYonU: [1, 0.1], ayakAcik: 0.12, dirsekYon: [-1, 0.2] };
    T.lunge = { ad: 'Dumbbell Walking Lunge', ekipman: ['dambil'], dambilYon: 'x', kamera: K_YAN, ortak: Object.assign({ kolIk: sark() }, O), adim: [...yarim(0, false), ...yarim(2 * a, true), { poz: poz(4 * a, [0, H], 4, yer, 90, yer, 90, false), sure: 0.001, bekle: true }] };
    const geri = (ters) => { const S = poz(0, [0, H], 4, yer, 90, yer, 90, ters), M = poz(0, [-0.3 * a, H - 0.05], 6, yer, 90, [-0.9 * a, ayakY + 0.07], 70, ters), B = poz(0, [-0.8 * a, Hb + 0.02], 10, yer, 90, arka(-1.7 * a), 35, ters);
      return [{ poz: S, sure: 0.3, bekle: true }, { poz: S, sure: 0.3, egri: 'hizlan' }, { poz: M, sure: 0.35, egri: 'yavasla' }, { poz: B, sure: 0.35, bekle: true }, { poz: B, sure: 0.4, egri: 'hizlan' }, { poz: M, sure: 0.3, egri: 'yavasla' }]; };
    T.rev_lunge = { ad: 'Reverse Lunge', ekipman: [], kamera: K_YAN, ortak: Object.assign({ kolIk: bel(), dirsekAcik: 0.08 }, O, { dirsekYon: [0.3, -1] }), adim: [...geri(true), ...geri(false)] };
  }
  { // step-up: yakın ayak kutuda; üstteki bacak iter, uzak ayak yanına çıkar
    const hb = 0.37 * bacak, bx = 0.3, H = ayakY + bacak * 0.96;
    const su = (ad, ekipman, kolP) => { const P0 = { kalca: [0.07, H * 0.97], govde: 10, bacakIkU: [-0.05, ayakY], ayakAciU: 90 }, P1 = { kalca: [0.2, hb + H * 0.86], govde: 14, bacakIkU: [-0.07, hb * 0.75 + ayakY + 0.05], ayakAciU: 66 }, P2 = { kalca: [bx - 0.02, hb + H], govde: 3, bacakIkU: [bx - 0.03, hb + ayakY], ayakAciU: 90 };
      return { ad, ekipman, dambilYon: 'x', kamera: K_CAPRAZ, ped: [kutu(bx - 0.12, bx + 0.42, hb, 0.3)], ortak: Object.assign({ bacakIk: [bx, hb + ayakY], dizYon: [1, 0.2], dizYonU: [1, 0.1], ayakAci: 90, ayakAcik: 0.12, dirsekYon: [-1, 0.2] }, kolP),
        adim: [{ poz: P0, sure: 0.3, bekle: true }, { poz: P0, sure: 0.4, egri: 'hizlan' }, { poz: P1, sure: 0.4, egri: 'yavasla' }, { poz: P2, sure: 0.4, bekle: true }, { poz: P2, sure: 0.45, egri: 'hizlan' }, { poz: P1, sure: 0.45, egri: 'yavasla' }] }; };
    T.step_up = su('Dumbbell Step-up', ['dambil'], { kolIk: sark() });
    T.bw_step_up = su('Step-up', [], { kolIk: sark(oz + 0.05) });
  }
  { // tek bacak RDL: destek uzak bacakta; gövde öne yatarken yakın bacak arkada gövdeyle tek çizgi
    const Hk = ayakY + cs(6) * Lu + cs(10) * Lb, ust = { kalca: [0, Hk], govde: 3, uyluk: 4, baldir: -22, ayakAci: 80, kafa: 0 }, alt = { kalca: [-0.07, Hk - 0.025], govde: 76, uyluk: -70, baldir: -74, ayakAci: 40, kafa: -30 };
    const rdl = (ad, ekipman, kolP) => ({ ad, ekipman, dambilYon: 'x', kamera: K_YAN, ortak: Object.assign({ bacakIkU: [0, ayakY], dizYonU: [1, 0], ayakAciU: 90, ayakZ: 0.1, ayakZU: -0.06, dirsekYon: [-1, 0.3] }, kolP), adim: dongu(ust, alt, 1.1, 1.2, 0.3, 0.35) });
    T.sl_rdl = rdl('Single-leg RDL', ['dambil'], { kolIk: sark() });
    T.sl_rdl_bw = rdl('Bodyweight Single-leg RDL', [], { kolIk: sarkX((c) => c.omuz[0] + 0.03, oz + 0.12) });
  }
  { // yana lunge: yakın ayak yana açılır, kalça o yana kayar ve çöker; uzak bacak düz kalır
    const W = 0.52 * bacak / 0.59, zs = 0.36 * bacak / 0.59, H = ayakY + bacak * 0.97, kz = L.kalcaZ, duz = (dz) => Math.sqrt(Lu * Lu - (dz / 2 + 0.01) ** 2) + Math.sqrt(Lb * Lb - (dz / 2 - 0.01) ** 2);
    const P0 = { kalca: [0, H], govde: 3, bacakIk: [0, ayakY], ayakZ: kz, ayakZU: -kz, kok: { yer: [0, 0, 0] } }, P1 = { kalca: [-0.02, H - 0.05], govde: 8, bacakIk: [0, ayakY + 0.07], ayakZ: kz + W * 0.55 - zs * 0.3, ayakZU: -kz - zs * 0.3, kok: { yer: [0, 0, zs * 0.3] } },
      P2 = { kalca: [-0.09, ayakY + Math.sqrt((duz(zs) * 0.985) ** 2 - 0.0081)], govde: 26, bacakIk: [0, ayakY], ayakZ: kz + W - zs, ayakZU: -kz - zs, kok: { yer: [0, 0, zs] } };
    T.lateral_lunge = { ad: 'Lateral Lunge', ekipman: [], kamera: K_ON, ortak: { bacakIkU: [0, ayakY], dizYon: [1, 0.2], dizYonU: [1, 0], ayakAci: 90, ayakAciU: 90, kolIk: bel(), dirsekYon: [0.3, -1], dirsekAcik: 0.08, bakis: 20 },
      adim: [{ poz: P0, sure: 0.3, bekle: true }, { poz: P0, sure: 0.3, egri: 'hizlan' }, { poz: P1, sure: 0.3, egri: 'yavasla' }, { poz: P2, sure: 0.35, bekle: true }, { poz: P2, sure: 0.35, egri: 'hizlan' }, { poz: P1, sure: 0.3, egri: 'yavasla' }] }; }
  // tek bacak calf raise: uzak bacak geride bükülü, yakın el denge için direkte
  T.sl_calf = Object.assign({}, T.calf, { ad: 'Single-leg Calf Raise', direk: [cubuk([0.42, 0, oz], [0.42, omuzY0 + 0.2, oz], 0.022)], ortak: Object.assign({}, T.calf.ortak, { uylukU: 8, baldirU: -80, ayakAciU: 10, kolIk: [0.42 - R.el - 0.012, omuzY0, oz], kolIkUzak: sark(), dirsekYon: [-0.3, -1] }) });
  { // bantla yana yürüyüş: yarım squat, bant dizlerin üstünde; iki adım bir yana, iki adım geri
    const W = 0.2, z0 = 0.15, A = (zs, zn, zu) => ({ kok: { yer: [0, 0, zs] }, ayakZ: zn, ayakZU: zu });
    const dizUst = (k, y) => { const d = k.bacaklar[y].diz, c = k.bacaklar[y].kalca; return [0, 1, 2].map((i) => d[i] + (c[i] - d[i]) * 0.22); };
    T.band_walk = { ad: 'Band Lateral Walk', ekipman: [], kamera: K_ON, ip: (k) => { const q = [1, -1].map((y) => { const b = k.bacaklar[y], d = b.diz.map((v, j) => v + (b.kalca[j] - v) * 0.24), rr = R.uyluk[1] + 0.016; return { xf: d[0] + rr, xb: d[0] - rr, y: d[1], z: d[2] + y * rr }; }); return [{ yol: [[q[0].xf, q[0].y, q[0].z], [q[0].xb, q[0].y, q[0].z], [q[1].xb, q[1].y, q[1].z], [q[1].xf, q[1].y, q[1].z]], r: 0.013, kose: 0.1, kapali: 1 }]; }, // bant iki bacağı dizlerin üstünden sarar: önden, arkadan ve yanlardan (Batu, 6 Aralık)
      ortak: { kalca: [-0.07, ayakY + 0.78 * bacak], govde: 20, bacakIk: [0.02, ayakY], bacakIkU: [0.02, ayakY], dizYon: [1, 0.1], dizYonU: [1, 0.1], ayakAci: 90, ayakAciU: 90, kolIk: bel(), dirsekYon: [0.3, -1], dirsekAcik: 0.08, bakis: 20 },
      adim: [A(0, z0, -z0), A(W / 2, z0 + W / 2, -z0 - W / 2), A(W, z0, -z0), A(W / 2, z0 + W / 2, -z0 - W / 2)].flatMap((p) => [{ poz: p, sure: 0.15, bekle: true }, { poz: p, sure: 0.4 }]) }; }

  { // yan yatış: figür ayakta pozlanır, kök dönüşüyle uzak yanına yatırılır; baş sağda, yüz izleyene bakar. egim baş ucunu kaldırır (yan plank)
    const Hs = ayakY + bacak, yS = Hs + gov, K_YAT = [0.25, 0.32, 1];
    // gövde boyunca y, yana z verilen iki nokta istenen yüksekliklere otursun: eğim ve kök yüksekliği
    const yatir = (A, hA, B, hB) => { const a = B[0] - A[0], b = B[1] - A[1], d = der(Math.asin((hB - hA) / Math.hypot(a, b)) - Math.atan2(b, a)); return { d, kok: { don: [-90, 0, -90], egim: d, yer: [-0.6, hA - (A[0] * sn(d) + A[1] * cs(d)), 0] } }; };
    const yerZ = (Y, yb, r) => (r - Y.kok.yer[1] - yb * sn(Y.d)) / cs(Y.d); // gövdede y = yb olan noktanın yere değdiği yan uzaklık (eksi: uzak yan)
    const sahneX = (Y, yb, zb) => yb * cs(Y.d) - zb * sn(Y.d) + Y.kok.yer[0];
    const kalcaEl = (c) => [c.kalca[0] + 0.04, c.kalca[1] + 0.07, L.kalcaZ + R.uyluk[0] + 0.02];
    { // düz yan yatış: uzak omuz ve uzak ayak yerde
      const Y = yatir([ayakY, -0.12], R.ayak[0], [yS, -oz], R.pazu[0]), yatis = { kok: Y.kok, kalca: [0, Hs], govde: 0, ayakAci: 90, ayakAciU: 90, ayakZU: -0.12, bakis: 0, kafaEgim: -6 };
      const onEl = (c) => [c.omuz[0] + 0.3, c.omuz[1] - 0.06, -yerZ(Y, c.omuz[1] - 0.06, R.el)];
      T.side_lying_abd = { ad: 'Side-lying Leg Raise', ekipman: [], kamera: K_YAT, ortak: Object.assign({}, yatis, { uyluk: -6, baldir: -6, uylukU: 10, baldirU: -4, kolIk: kalcaEl, dirsekYon: [-1, 0.2], dirsekAcik: 0.1, kolIkUzak: onEl, dirsekYonUzak: [0.3, 1] }),
        adim: dongu({ ayakZ: 0.13 }, { ayakZ: 0.13 + bacak * 0.6 }, 0.8, 1.0, 0.3, 0.5) };
      const dis = (f) => (c) => [c.omuz[0] + cs(f) * L.onkol * 0.97, c.omuz[1] - L.pazu * 0.97, oz + 0.03 + sn(f) * L.onkol * 0.97];
      T.db_ext_rot = { ad: 'Side-lying External Rotation', ekipman: ['dambil'], dambilEl: 1, dambilYon: 'on', kamera: K_YAT, ortak: Object.assign({}, yatis, { uyluk: 28, baldir: -30, ayakAci: 60, ayakAciU: 60, kolZOran: 0, dirsekYon: [-0.4, -1], dirsekAcik: 0.02, kolIkUzak: onEl, dirsekYonUzak: [0.3, 1] }),
        adim: yolAdim([PK(dis(8)), PK(dis(32)), PK(dis(58))], 0.3, 0.4, 0.5) };
    }
    { // yan plank: uzak ön kol yerde, gövde ayaktan başa tek çizgi
      const zA = -0.05, Y = yatir([ayakY, zA], R.ayak[0], [yS, -oz], L.pazu + R.onkol[0]), s = sn(Y.d), c_ = cs(Y.d);
      const altKol = (c) => [c.omuz[0] + L.onkol * 0.98, c.omuz[1] - s * L.pazu, oz + c_ * L.pazu], ustKol = (c) => [c.omuz[0], c.omuz[1] + s * KOL * 0.95, oz + c_ * KOL * 0.95];
      T.side_plank = { ad: 'Side Plank', ekipman: [], kamera: K_YAT, ortak: { kok: Y.kok, kalca: [0, Hs], govde: 0, uyluk: 0, baldir: 0, ayakAci: 90, ayakAciU: 90, ayakZ: 0.1, ayakZU: zA, bakis: 0, kafaEgim: 8, kolIk: ustKol, kolIkUzak: altKol, kolZOranU: 1, dirsekYonUzak: [-1, -1], dirsekYon: [-1, 0] }, adim: tut({ kafa: 0 }, { kafa: 3 }) };
      // copenhagen: üst bacak (ya da diz) sehpada, uzak bacak aşağıdan yukarı gelir
      // copenhagen: üst bacak (ya da diz) alçak sehpanın üstünde; alttaki bacak sehpanın altında, yerden sehpanın alt yüzüne kadar çıkar (Batu, 6 Aralık: kutu doluydu, ayak içine giriyordu)
      const cop = (ad, kisa) => { const hb = 0.5 * bacak, A = kisa ? [ayakY + Lb, 0.11] : [ayakY, 0.1], Yc = yatir(A, hb + (kisa ? R.baldir[0] : R.ayak[0]), [yS, -oz], L.pazu + R.onkol[0]), sc = sn(Yc.d), cc = cs(Yc.d), bx = sahneX(Yc, A[0], A[1]);
        const ua = kisa ? 58 : 30, ba = kisa ? -30 : 26, yAyak = Hs - cs(ua) * Lu - cs(ba) * Lb, alt = yerZ(Yc, yAyak, R.ayak[0]) + 0.025, gv_ = (o) => Object.assign(o, { renk: 'govde', yuv: 0.016 }); // alttaki ayağın yere değdiği yer
        return { ad, ekipman: [], kamera: K_YAT, ped: [levha([bx - 0.36, hb - 0.03], [bx + 0.11, hb - 0.03], 0.06, 0.15), ...[1, -1].map((s) => gv_({ a: [bx - 0.31, 0.03], b: [bx - 0.31, hb - 0.06], kalin: 0.05, z: 0.025, zc: s * 0.11 })), gv_({ a: [bx - 0.34, 0.02], b: [bx - 0.28, 0.02], kalin: 0.04, z: 0.17 })],
          ortak: Object.assign({ kok: Yc.kok, kalca: [0, Hs], govde: 0, ayakAci: 90, ayakAciU: 90, ayakZ: 0.1, bakis: 0, kafaEgim: 6, kolIk: kalcaEl, dirsekYon: [-1, 0.2], dirsekAcik: 0.1, kolIkUzak: (c) => [c.omuz[0] + L.onkol * 0.98, c.omuz[1] - sc * L.pazu, oz + cc * L.pazu], kolZOranU: 1, dirsekYonUzak: [-1, -1], uylukU: ua, baldirU: ba },
            kisa ? { uyluk: 0, baldir: -80 } : { uyluk: 0, baldir: 0 }),
          adim: dongu({ ayakZU: alt }, { ayakZU: kisa ? alt + 0.07 : Math.max(alt + 0.12, -0.03) }, 0.9, 1.0, 0.3, 0.6) }; };
      T.copenhagen = cop('Copenhagen Plank', false);
      T.copenhagen_kisa = cop('Short-lever Copenhagen Plank', true);
    }
  }
  { // dead bug: sırtüstü, kollar ve dizler yukarıda; zıt kol ve bacak yavaşça uzar
    const yukariEl = om(0, KOL * 0.96, oz), geriEl = om(-KOL * 0.93, 0.05, oz + 0.03);
    const A0 = { uyluk: 180, baldir: 90, ayakAci: 180, uylukU: 180, baldirU: 90, ayakAciU: 180, kolIk: yukariEl, kolIkUzak: yukariEl };
    const A1 = Object.assign({}, A0, { uylukU: 100, baldirU: 100, ayakAciU: 190, kolIk: geriEl }), A2 = Object.assign({}, A0, { uyluk: 100, baldir: 100, ayakAci: 190, kolIkUzak: geriEl });
    T.deadbug = { ad: 'Dead Bug', ekipman: [], kamera: [0.7, 0.35, 1], ortak: { kalca: [0, gd - 0.005], govde: -90, kafaOn: yat, bakis: 38, ayakAcik: 0.12, dirsekYon: [0, 1], dirsekYonUzak: [0, 1] },
      adim: [{ poz: A0, sure: 0.25, bekle: true }, { poz: A0, sure: 0.9 }, { poz: A1, sure: 0.35, bekle: true }, { poz: A1, sure: 0.9 }, { poz: A0, sure: 0.25, bekle: true }, { poz: A0, sure: 0.9 }, { poz: A2, sure: 0.35, bekle: true }, { poz: A2, sure: 0.9 }] }; }
  { // bird dog: dört ayakta; zıt kol öne, zıt bacak geriye uzar
    const K = [0, R.baldir[0] + Lu], t = 76, o = omuzNok(K, t), yerEl = [o[0] + 0.03, elY, oz], ileri = om(erim(oz) * 0.96, 0.05, oz);
    const B0 = { uyluk: 0, baldir: -90, ayakAci: -90, uylukU: 0, baldirU: -90, ayakAciU: -90, kolIk: yerEl, kolIkUzak: yerEl };
    const B1 = Object.assign({}, B0, { kolIk: ileri, uylukU: -84, baldirU: -86, ayakAciU: -72 }), B2 = Object.assign({}, B0, { kolIkUzak: ileri, uyluk: -84, baldir: -86, ayakAci: -72 });
    T.birddog = { ad: 'Bird Dog', ekipman: [], kamera: K_YAN, ortak: { kalca: K, govde: t, kafa: -40, ayakAcik: 0.12, bakis: 35, dirsekYon: [-1, -0.3], dirsekYonUzak: [-1, -0.3] },
      adim: [{ poz: B0, sure: 0.25, bekle: true }, { poz: B0, sure: 0.8 }, { poz: B1, sure: 0.5, bekle: true }, { poz: B1, sure: 0.8 }, { poz: B0, sure: 0.25, bekle: true }, { poz: B0, sure: 0.8 }, { poz: B2, sure: 0.5, bekle: true }, { poz: B2, sure: 0.8 }] }; }
  // bant pallof ve woodchop: kablonun bant hâli (ağırlık bloğu yok, bant direğe bağlı)
  T.band_pallof = Object.assign({}, T.pallof, { ad: 'Band Pallof Press', kule: [], direk: [cubuk([0.12, 0, -0.95], [0.12, omuzY0 + 0.1, -0.95], 0.024)] });
  T.band_woodchop = Object.assign({}, T.woodchop, { ad: 'Band Woodchop', kule: [], direk: [cubuk([0.12, 0, -0.95], [0.12, omuzY0 + 0.75, -0.95], 0.024)] });
  { // russian twist: yerde oturarak, gövde hafif geride; eller ve omuzlar iki yana döner
    const K = [0, R.uyluk[0] + 0.005], f = (c) => [c.kalca[0] + 0.1, c.kalca[1] + 0.2], fo = (c) => [c.kalca[0] + 0.17, c.kalca[1] + 0.22];
    const Sl = Object.assign({ don: -35 }, ikiEl(f, 0.2)), Or = Object.assign({ don: 0 }, ikiEl(fo, 0)), Sg = Object.assign({ don: 35 }, ikiEl(f, -0.2));
    T.russian_twist = { ad: 'Russian Twist', ekipman: [], kamera: [0.9, 0.35, 0.8], ortak: { kalca: K, govde: -30, bacakIk: [0.71 * bacak, ayakY], dizYon: [0, 1], ayakAci: 90, ayakAcik: 0.11, dirsekYon: [-0.2, -1], dirsekYonUzak: [-0.2, -1], bakis: 40 },
      adim: [{ poz: Sl, sure: 0.15, bekle: true }, { poz: Sl, sure: 0.3, egri: 'hizlan' }, { poz: Or, sure: 0.3, egri: 'yavasla' }, { poz: Sg, sure: 0.15, bekle: true }, { poz: Sg, sure: 0.3, egri: 'hizlan' }, { poz: Or, sure: 0.3, egri: 'yavasla' }] }; }
  { // plank çizgisi: eller omuz altında düz kol, ayak ucunda; gövde açısı ölçüden
    const g = der(Math.acos((elY + 0.97 * erim(oz + 0.01) - ucY) / (bacak + gov))), hx = 0.5 * bacak, KP = [hx - gov * sn(g), ucY + bacak * cs(g)], AP = [KP[0] - bacak * sn(g) * 0.985, ucY + 0.004], el = [hx, elY, oz + 0.01];
    { // mountain climber: plankta dizler sırayla göğse gelir
      const ic = [KP[0] - 0.1, ucY + 0.09], A = { bacakIk: ic, ayakAci: 45, bacakIkU: AP, ayakAciU: ucAci }, B = { bacakIk: AP, ayakAci: ucAci, bacakIkU: ic, ayakAciU: 45 };
      T.mountain_climber = { ad: 'Mountain Climber', ekipman: [], kamera: K_YER, ortak: { kalca: [KP[0], KP[1] + 0.012], govde: g, kafa: -30, kolIk: el, dizYon: [1, -0.2], dizYonU: [1, -0.2], ayakAcik: 0.1, dirsekYon: [-1, 0.2], bakis: 38 },
        adim: [{ poz: A, sure: 0.06, bekle: true }, { poz: A, sure: 0.24 }, { poz: B, sure: 0.06, bekle: true }, { poz: B, sure: 0.24 }] }; }
    { // burpee: çök, elleri yere koy, ayakları geri at, geri topla, sıçra
      const H = ayakY + 0.97 * bacak, yer = [0, ayakY], ust = om(0, kafaT + 0.1, oz + 0.03);
      const B0 = { kalca: [0, H], bacakIk: yer, ayakAci: 90, govde: 3, kafa: 0, kolIk: sark() }, B1 = { kalca: [-0.25 * bacak, ayakY + 0.34 * bacak], bacakIk: yer, ayakAci: 90, govde: 62, kafa: -25, kolIk: el };
      const Bm = { kalca: [(B1.kalca[0] + KP[0]) / 2, (B1.kalca[1] + KP[1]) / 2 + 0.05], bacakIk: [AP[0] * 0.55, ayakY + 0.12], ayakAci: 60, govde: 66, kafa: -28, kolIk: el }, B2 = { kalca: KP, bacakIk: AP, ayakAci: ucAci, govde: g, kafa: -30, kolIk: el };
      const Bg = { kalca: [-0.12, ayakY + 0.62 * bacak], bacakIk: yer, ayakAci: 90, govde: 30, kafa: -10, kolIk: om(0.28, -0.12, oz + 0.03) }, B4 = { kalca: [0, H + 0.22], bacakIk: [-0.02, ayakY + 0.23], ayakAci: 52, govde: 2, kafa: 0, kolIk: ust }, B5 = { kalca: [-0.06, ayakY + 0.78 * bacak], bacakIk: yer, ayakAci: 90, govde: 18, kafa: 0, kolIk: sark() };
      T.burpee = { ad: 'Burpee Intervals', ekipman: [], kamera: K_YAN, ortak: { dizYon: [1, 0], ayakAcik: 0.12, dirsekYon: [-1, 0.2], kolEsner: ESN, bakis: 40 },
        adim: [{ poz: B0, sure: 0.2, bekle: true }, { poz: B0, sure: 0.3 }, { poz: B1, sure: 0.12, egri: 'hizlan' }, { poz: Bm, sure: 0.12, egri: 'yavasla' }, { poz: B2, sure: 0.25, bekle: true }, { poz: B2, sure: 0.12, egri: 'hizlan' }, { poz: Bm, sure: 0.12, egri: 'yavasla' }, { poz: B1, sure: 0.12, egri: 'hizlan' }, { poz: Bg, sure: 0.14, egri: 'dogrusal' }, { poz: B4, sure: 0.2, egri: 'hizlan' }, { poz: B5, sure: 0.3 }] }; }
  }
  { // sağlık topu yana fırlatma: duvara yan dur, kalçadan dönerek topu duvara at, dönen topu tut
    const wz = -0.95, f0 = (c) => [c.kalca[0] + 0.21, c.kalca[1] + 0.14], f1 = (c) => [c.omuz[0] + 0.23, c.omuz[1] - 0.14], tp = (f, Z) => (c) => { const q = f(c); return [q[0], q[1], Z]; };
    const yuk = Object.assign({ don: -38, govde: 12, uyluk: 24, baldir: -14, top: tp(f0, 0.27) }, ikiEl(f0, 0.27, 0.08)), at = Object.assign({ don: 52, govde: 4, uyluk: 10, baldir: -8 }, ikiEl(f1, -0.13, 0.08));
    const at1 = Object.assign({ top: tp(f1, -0.13) }, at), at2 = Object.assign({ top: [0.14, omuzY0 - 0.1, wz + 0.12] }, at);
    T.mb_rot_throw = { ad: 'Med Ball Rotational Throw', ekipman: ['top'], kamera: [0.9, 0.3, 0.8], ped: [{ a: [-0.7, 0.75], b: [0.7, 0.75], kalin: 1.5, z: 0.03, zc: wz - 0.03, renk: 'acik' }], ortak: Object.assign({}, AY, { ayakAcik: 0.2, dirsekYon: [-0.2, -1], dirsekYonUzak: [-0.2, -1], bakis: 40 }),
      adim: [{ poz: yuk, sure: 0.4, bekle: true }, { poz: yuk, sure: 0.2, egri: 'hizlan' }, { poz: at1, sure: 0.2, egri: 'dogrusal' }, { poz: at2, sure: 0.24, egri: 'dogrusal' }, { poz: at1, sure: 0.5 }] }; }
  { // yana sıçrama (skater): yakın ayaktan kalkıp uzak ayağa in, öbür bacak arkadan çaprazlar
    const W = 0.3, Hk = ayakY + 0.74 * bacak, O = { dizYon: [1, 0.1], dizYonU: [1, 0.1], elAcik: 0.05, bakis: 20 };
    const Nn = { kok: { yer: [0, 0, W] }, kalca: [-0.05, Hk], govde: 28, bacakIk: [0, ayakY], ayakZ: 0.04, ayakAci: 90, bacakIkU: [-0.3, ayakY + 0.2], ayakZU: 0.06, ayakAciU: 30, pazu: -35, onkol: -5, pazuU: 35, onkolU: 85 };
    const Ff = { kok: { yer: [0, 0, -W] }, kalca: [-0.05, Hk], govde: 28, bacakIkU: [0, ayakY], ayakZU: -0.04, ayakAciU: 90, bacakIk: [-0.3, ayakY + 0.2], ayakZ: -0.06, ayakAci: 30, pazu: 35, onkol: 85, pazuU: -35, onkolU: -5 };
    const hava = { kok: { yer: [0, 0.16, 0] }, kalca: [0, ayakY + 0.86 * bacak], govde: 14, bacakIk: [-0.04, ayakY + 0.03], bacakIkU: [-0.04, ayakY + 0.03], ayakZ: 0.16, ayakZU: -0.16, ayakAci: 60, ayakAciU: 60, pazu: 10, onkol: 50, pazuU: 10, onkolU: 50 };
    T.lateral_bound = { ad: 'Lateral Bound', ekipman: [], kamera: K_ON, ortak: O, adim: [{ poz: Nn, sure: 0.3, bekle: true }, { poz: Nn, sure: 0.22, egri: 'yavasla' }, { poz: hava, sure: 0.2, egri: 'hizlan' }, { poz: Ff, sure: 0.3, bekle: true }, { poz: Ff, sure: 0.22, egri: 'yavasla' }, { poz: hava, sure: 0.2, egri: 'hizlan' }] }; }
  { // jumping jack: ayaklar açılırken kollar yandan baş üstüne
    const H0 = ayakY + bacak * 0.972, kz = L.kalcaZ, boy = (z) => Math.sqrt(Lu * Lu - ((z - kz) / 2 + 0.01) ** 2) + Math.sqrt(Lb * Lb - ((z - kz) / 2 - 0.01) ** 2), za = 0.3 * bacak / 0.59, H1 = ayakY + boy(za) * 0.975;
    const J = (z, ky, fy, aci, a) => Object.assign({ kalca: [0, ky], bacakIk: [0, fy], bacakIkU: [0, fy], ayakZ: z, ayakZU: -z, ayakAci: a, ayakAciU: a }, PK(yanKol(aci)));
    const kapali = J(kz, H0 - 0.012, ayakY, 9, 90), hava = J((kz + za) / 2, (H0 + H1) / 2 + 0.06, ayakY + 0.075, 95, 72), acik = J(za, H1 - 0.012, ayakY, 162, 90);
    T.jumping_jack = { ad: 'Jumping Jack', ekipman: [], kamera: K_ON, ortak: { govde: 2, dizYon: [1, 0.1], dizYonU: [1, 0.1], dirsekYon: [-0.3, -1], bakis: 20 },
      adim: [{ poz: kapali, sure: 0.07, bekle: true }, { poz: kapali, sure: 0.15, egri: 'yavasla' }, { poz: hava, sure: 0.15, egri: 'hizlan' }, { poz: acik, sure: 0.07, bekle: true }, { poz: acik, sure: 0.15, egri: 'yavasla' }, { poz: hava, sure: 0.15, egri: 'hizlan' }] }; }
  { // gölge boksu: gard, iki direkt (öndeki el), bir kros (arkadaki el, gövde döner)
    const K = [0, ayakY + 0.9 * bacak], gardY = (c) => [c.omuz[0] + 0.27, c.omuz[1] + 0.07, 0.13], gardU = (c) => [c.omuz[0] + 0.33, c.omuz[1] + 0.09, 0.13], jab = (c) => [c.omuz[0] + 0.5, c.omuz[1] + 0.06, 0.1], kros = (c) => [c.omuz[0] + 0.56, c.omuz[1] + 0.05, 0.02];
    const Gd = (dy = 0) => ({ kalca: [0, K[1] + dy], don: -8, kolIk: gardY, kolIkUzak: gardU }), Jb = { kalca: [0.03, K[1]], don: -24, kolIk: gardY, kolIkUzak: jab }, Kr = { kalca: [0.05, K[1] - 0.01], don: 42, kolIk: kros, kolIkUzak: (c) => [c.omuz[0] + 0.16, c.omuz[1] + 0.08, 0.14] };
    T.shadow_box = { ad: 'Shadow Boxing Intervals', ekipman: [], kamera: K_CAPRAZ, ortak: { govde: 9, bacakIk: [-0.2, ayakY], bacakIkU: [0.2, ayakY], ayakZ: 0.15, ayakZU: -0.13, ayakAci: 90, ayakAciU: 90, dizYon: [1, 0.2], dizYonU: [1, 0.2], dirsekYon: [-0.2, -1], dirsekYonUzak: [-0.2, -1], dirsekAcik: 0.04, bakis: 42 },
      adim: [{ poz: Gd(0), sure: 0.25, bekle: true }, { poz: Gd(0), sure: 0.1, egri: 'hizlan' }, { poz: Jb, sure: 0.13 }, { poz: Gd(0.012), sure: 0.1, egri: 'hizlan' }, { poz: Jb, sure: 0.13 }, { poz: Gd(0), sure: 0.14, egri: 'hizlan' }, { poz: Kr, sure: 0.06, bekle: true }, { poz: Kr, sure: 0.18 }, { poz: Gd(0.012), sure: 0.3 }] }; }
  { // taşıma: yürürken kollar sarkık, ağırlık elde
    const g = adimla(Object.assign({}, YURU, { kol: false, sure: 1.1, govde: 2, don: 2 })), O = Object.assign({}, g.ortak, { kolIk: sark(oz + 0.05), dirsekYon: [-1, 0.2] });
    T.farmer = { ad: 'Farmer Carry', ekipman: ['dambil'], dambilYon: 'x', kamera: K_CAPRAZ, ortak: O, adim: g.adim };
    T.suitcase = { ad: 'Suitcase Carry', ekipman: ['dambil'], dambilYon: 'x', dambilEl: 1, kamera: K_CAPRAZ, ortak: Object.assign({}, O, { kolIkUzak: yanKol(20, 0.03) }), adim: g.adim };
  }
  { // yürüyüş ve koşu: zemin kayar
    const gy = adimla(Object.assign({}, YURU, { sure: 0.86, k: 0.72, bas: 0.58, kolA: 30, kolOn: 6, bukum: 62, govde: 5 })), gk = adimla(KOS), gs = adimla(Object.assign({}, KOS, { sure: 0.5, k: 0.92, bas: 0.36, kalk: 0.26, govde: 26, kolA: 50, kolOn: 10, bukum: 85, zipla: -0.015 }));
    T.brisk_walk = { ad: 'Brisk Walk', ekipman: [], kamera: K_CAPRAZ, ortak: gy.ortak, adim: gy.adim };
    T.run_interval = { ad: 'Run Intervals', ekipman: [], kamera: K_CAPRAZ, ortak: gk.ortak, adim: gk.adim };
    T.sprint_acc = { ad: 'Acceleration Sprint (10–20 m)', ekipman: [], kamera: K_YAN, ortak: gs.ortak, adim: gs.adim };
    // yokuş: eğimli zeminde, gövde öne
    const eg = 13, y0 = 0.2, tg = Math.tan(rad(eg)), gh = adimla(Object.assign({}, KOS, { sure: 0.56, k: 0.7, egim: eg, y0, yol: false, govde: 24, kolA: 44, bukum: 82 }));
    T.hill_sprint = { ad: 'Hill Sprint', ekipman: [], kamera: K_YAN, ped: [Object.assign(levha([-0.8, y0 - tg * 0.8 - 0.03], [0.85, y0 + tg * 0.85 - 0.03], 0.06, 0.38), { renk: 'acik' })], ortak: gh.ortak, adim: gh.adim };
    // merdiven koşusu
    const B = basamakla({ dolu: true, sure: 0.6, bas: 0.5, govde: 14, kolA: 36, kolOn: 6, bukum: 80, zipla: -0.01, kalk: 0.1, y0: 0.34 });
    T.stair_run = { ad: 'Stair Run', ekipman: [], kamera: K_CAPRAZ, hped: B.hped, ortak: B.g.ortak, adim: B.g.adim };
  }
  { // 5-10-5 mekik: koş, alçalıp yere dokun, dön, geri koş
    const g = adimla(Object.assign({}, KOS, { sure: 0.6, yol: false })), N = g.adim.length, n = 2, D = g.S / KOS.bas, dt = 0.6 / N, dn = (yon) => ({ kok: { don: [0, yon > 0 ? 0 : -180, 0] }, bakis: yon > 0 ? 50 : -50 });
    const kos = (yon, y0) => { const L_ = []; for (let c = 0; c <= n; c++) for (let i = 0; i < (c === n ? 1 : N); i++) L_.push({ poz: Object.assign({}, g.adim[i].poz, dn(yon), { yol: y0 + yon * D * (c + i / N) }), sure: c === n ? 0.22 : dt, egri: c === n ? 'yavasla' : 'dogrusal' }); return L_; };
    const dokun = (yon, yol) => Object.assign({ kalca: [0, ayakY + 0.52 * bacak], govde: 58, bacakIk: [0.22, ayakY], bacakIkU: [-0.22, ayakY], ayakAci: 90, ayakAciU: 90, pazu: 14, onkol: 18, pazuU: -55, onkolU: -30, don: 0, yol }, dn(yon)), uc = n * D + 0.2;
    T.shuttle = { ad: '5-10-5 Shuttle', ekipman: [], kamera: [0.35, 0.3, 1], ortak: g.ortak,
      adim: [...kos(1, 0), { poz: dokun(1, uc), sure: 0.15, bekle: true }, { poz: dokun(1, uc), sure: 0.3 }, { poz: dokun(-1, uc), sure: 0.2, egri: 'hizlan' }, ...kos(-1, uc), { poz: dokun(-1, 0), sure: 0.15, bekle: true }, { poz: dokun(-1, 0), sure: 0.3 }, { poz: dokun(1, 0), sure: 0.2, egri: 'hizlan' }] }; }

  // =================== ESNEMELER ===================
  // Esneme süreli duruştur: iki yakın poz arasında yavaşça gidip gelir (tut). Gövde tek blok olduğu için omurga yuvarlanması baş ve gövde açısıyla anlatılır.
  { const dy = R.baldir[0], kalcaEl = (c) => [c.kalca[0] + 0.03, c.kalca[1] + 0.09, L.kalcaZ + R.uyluk[0] + 0.03];
    // çocuk duruşu: topukların üstüne otur, gövde öne, kollar yerde uzun
    T.esn_cocuk = { ad: "Child's Pose", ekipman: [], kamera: K_YER, ortak: { ayakSabit: [-Lb, dy], baldir: -90, uyluk: 70, ayakAci: -90, ayakAcik: 0.12, kafa: 6, dirsekYon: [0, 1], bakis: 30,
      kolIk: (c) => [c.omuz[0] + Math.sqrt(Math.max(0.01, (erim(oz + 0.05) * 0.97) ** 2 - (c.omuz[1] - elY) ** 2)), elY, oz + 0.05] }, adim: tut({ govde: 78 }, { govde: 81 }, 2.0) };
    // kedi-deve: dört ayakta sırt yuvarlanır (baş aşağı), sonra çukurlaşır (baş yukarı)
    { const K = [0, dy + Lu], tk = der(Math.acos(Math.min(0.95, (elY + 0.97 * erim(oz) - K[1] - 0.015) / gov))), el = [omuzNok(K, tk + 3)[0] + 0.01, elY, oz], kedi = { kalca: [0, K[1] + 0.015], govde: tk, kafa: 42 }, deve = { kalca: [0, K[1] - 0.01], govde: tk + 6, kafa: -48 }; // gövde açısı kol boyundan: eller yerden kalkmasın
      T.esn_kedi = { ad: 'Cat-Cow', ekipman: [], kamera: K_YAN, ortak: { bacakIk: [-Lb, dy], dizYon: [1, -1], ayakAci: -90, ayakAcik: 0.12, kolIk: el, dirsekYon: [-1, -0.3], bakis: 35 },
        adim: [{ poz: kedi, sure: 0.9, bekle: true }, { poz: kedi, sure: 1.3 }, { poz: deve, sure: 0.9, bekle: true }, { poz: deve, sure: 1.3 }] }; }
    // dünyanın en iyi esnemesi: derin lunge; dirsek ayağın yanına iner, sonra kol tavana açılır
    { const K = [0, ayakY + 0.36 * bacak], t = der(Math.acos(Math.max(0.3, Math.min(0.9, (elY + 0.92 * erim(oz - 0.1) - K[1]) / gov)))), d = -55, o = omuzNok(K, t), ox = sn(d) * oz, omB = [o[0] + cs(t) * ox, o[1] - sn(t) * ox], pu = R.ayak[1] + cs(35) * L.ayak + 0.005;
      // ön diz dışa açılır, gövde dizin iç yanına iner: yakın el ön ayağın iç yanında yerde, sonra tavana açılır (Batu, 6 Aralık: kol bacağın içinden geçiyordu)
      const A = { don: 0, kolIk: [0.5 * bacak - 0.05, elY, 0.07], kafa: -10, dirsekYon: [1, 0.2] }, B = { don: d, kolIk: [omB[0] - 0.01, omB[1] + KOL * 0.94, cs(d) * oz + 0.03], kafa: -24, dirsekYon: [0.3, 0.3] }, M = { don: d * 0.45, kolIk: (c) => [c.omuz[0] + 0.1, c.omuz[1] - 0.04, oz + KOL * 0.9], kafa: -16, dirsekYon: [1, 0.2] };
      T.esn_dunya = { ad: "World's Greatest Stretch", ekipman: [], kamera: K_CAPRAZ, ortak: { kalca: K, govde: t, bacakIk: [0.5 * bacak, ayakY], dizYon: [1, 0.4], ayakAci: 90, ayakZ: 0.37, dizAcik: 0.07, dirsekSerbest: 1, bacakIkU: [-0.86 * bacak, pu], dizYonU: [0.2, -1], ayakAciU: 35, ayakZU: -0.12, dizAcikU: 0, kolIkUzak: [0.5 * bacak + 0.01, elY, 0.16], dirsekYonUzak: [-1, 0.2], bakis: 40 },
        adim: [{ poz: A, sure: 0.9, bekle: true }, { poz: A, sure: 0.6, egri: 'hizlan' }, { poz: M, sure: 0.6, egri: 'yavasla' }, { poz: B, sure: 1.0, bekle: true }, { poz: B, sure: 0.6, egri: 'hizlan' }, { poz: M, sure: 0.6, egri: 'yavasla' }] }; }
    // güvercin: ön bacak dizden bükük yerde (kaval yana yatık), arka bacak geride uzun
    T.esn_guvercin = { ad: 'Pigeon Pose', ekipman: [], kamera: [0.7, 0.36, 0.9], ortak: { kalca: [0, R.uyluk[0] + 0.01], uyluk: 90, baldir: 90, ayakZ: -0.06, dizAcik: 0.2, ayakAci: 90, uylukU: -88, baldirU: -90, ayakAciU: -90, ayakZU: -0.12, dizAcikU: 0,
      kolIk: (c) => [c.omuz[0] + 0.16, elY, oz + 0.06], dirsekYon: [-1, 0.2], bakis: 40 }, adim: tut({ govde: 20 }, { govde: 28 }, 1.8) };
    // kalça önü: tek diz yerde, kalça öne itilir
    { const diz = [-0.1, dy], K0 = [diz[0] + sn(20) * Lu, dy + cs(20) * Lu], K1 = [diz[0] + sn(34) * Lu, dy + cs(34) * Lu];
      T.esn_kalca_on = { ad: 'Hip Flexor Stretch', ekipman: [], kamera: K_YAN, ortak: { bacakIk: [0.5 * bacak + 0.02, ayakY], dizYon: [1, 0.4], ayakAci: 90, ayakZ: 0.13, bacakIkU: [diz[0] - Lb, dy], dizYonU: [0.3, -1], ayakAciU: -90, ayakZU: -0.12, kolIk: kalcaEl, dirsekYon: [-1, 0.1], dirsekAcik: 0.08 },
        adim: tut({ kalca: K0, govde: -2 }, { kalca: K1, govde: -6 }, 1.7) }; }
    // ön bacak: ayakta, yakın topuk kalçaya çekilir; uzak kol dengede
    { const Hk = ayakY + 0.975 * bacak, b = asagi(-8, Lu), s = asagi(-158, Lb);
      T.esn_onbacak = { ad: 'Quad Stretch', ekipman: [], kamera: K_YAN, ortak: { kalca: [0, Hk], bacakIkU: [0, ayakY], dizYonU: [1, 0], ayakAciU: 90, bacakIk: [b[0] + s[0], Hk + b[1] + s[1]], dizYon: [0.2, -1], ayakAci: -115, ayakZ: 0.12, ayakZU: -0.08,
        kolIk: (c) => [c.bilek[0] - 0.03, c.bilek[1] + 0.03, oz - 0.04], dirsekYon: [-1, 0], kolIkUzak: yanKol(28), dirsekYonUzak: [-0.3, -1] }, adim: tut({ govde: 2 }, { govde: 5 }, 1.7) }; }
    // arka bacak: yerde oturarak bacaklar uzun, kalçadan öne eğil
    T.esn_arkabacak = { ad: 'Hamstring Stretch', ekipman: [], kamera: [0.6, 0.3, 1], ortak: { kalca: [0, R.uyluk[0] + 0.005], uyluk: 90, baldir: 90, ayakAci: 180, ayakAcik: 0.11, kolIk: (c) => [c.omuz[0] + 0.36, 0.22, oz * 0.75], dirsekYon: [0, -1], bakis: 40 }, adim: tut({ govde: 18, kafa: 0 }, { govde: 40, kafa: 8 }, 1.8) };
    // kelebek: tabanlar birleşik, dizler yana düşer
    T.esn_kelebek = { ad: 'Butterfly Stretch', ekipman: [], kamera: [1, 0.4, 0.55], ortak: { kalca: [0, R.uyluk[0] + 0.005], bacakIk: [0.3 * bacak / 0.59, ayakY], dizYon: [0, 1], ayakZ: 0.08, ayakZU: -0.08, ayakAci: 90, kolIk: [0.3 * bacak / 0.59, 0.15, 0.09], dirsekYon: [-0.3, -1], dirsekAcik: 0.06, bakis: 18 },
      adim: tut({ dizAcik: 0.19 * bacak / 0.59, govde: 6 }, { dizAcik: 0.226 * bacak / 0.59, govde: 12 }, 1.6) };
    // baldır: duvara dayan, arka bacak düz, topuk yerde
    { const ark = [-0.72 * bacak, ayakY], K0 = [ark[0] + sn(27) * bacak * 0.95, ayakY + cs(27) * bacak * 0.95], K1 = [ark[0] + sn(30) * bacak * 0.972, ayakY + cs(30) * bacak * 0.972], o0 = omuzNok(K0, 20), wx = o0[0] + erim(oz) * 0.95 + R.el + 0.03;
      T.esn_baldir = { ad: 'Calf Stretch', ekipman: [], kamera: [-0.55, 0.24, 1], ped: [Object.assign(duvar(wx, omuzY0 + 0.6), { z: 0.4 })], ortak: { bacakIk: ark, dizYon: [1, 0], ayakAci: 90, ayakZ: 0.12, bacakIkU: [0.02, ayakY], dizYonU: [1, 0], ayakAciU: 90, ayakZU: -0.12, kolIk: [wx - 0.03 - R.el, o0[1] + 0.01, oz], dirsekYon: [-0.2, -1], bakis: 40 },
        adim: tut({ kalca: K0, govde: 20 }, { kalca: K1, govde: 23 }, 1.7) }; }
    // göğüs: ön kol kapı kenarında, gövde öteye döner
    { const zP = oz + L.pazu * 0.85, H = [0, omuzY0 + L.onkol * 0.97, zP];
      T.esn_gogus = { ad: 'Doorway Chest Stretch', ekipman: [], kamera: K_ON, ped: [levha([-R.onkol[0] - 0.05, 0], [-R.onkol[0] - 0.05, omuzY0 + 0.75], 0.09, 0.035, 'acik', zP)],
        ortak: Object.assign({}, AY, DUR, { kolIk: H, kolZOran: 1, kolZOranU: L.pazu / kol, dirsekYon: [-1, 0.3], kolIkUzak: (c) => [c.omuz[0] - 0.06, c.omuz[1] - KOL * 0.93, oz + 0.04], dirsekYonUzak: [-1, 0.2], bakis: 20 }), adim: tut({ don: 4, govde: 2 }, { don: 26, govde: 4 }, 1.8) }; }
    // lat: bara tutun, kalçayı geri it, baş kolların arasında
    { const by = ayakY + bacak * cs(12) + 0.04, o1 = omuzNok([-(Lb * sn(13) + Lu * sn(17)), ayakY + Lb * cs(13) + Lu * cs(17)], 89), bx = o1[0] + Math.sqrt((erim(oz + 0.05) * ESN * 0.97) ** 2 - (by - o1[1]) ** 2); // bar: en uzak pozda kolun yetiştiği yer
      T.esn_lat = { ad: 'Lat Stretch', ekipman: [], kamera: K_YAN, direk: barfiks(bx, by, 0.45), ortak: { ayakSabit: [0, ayakY], ayakAci: 90, ayakAcik: 0.14, kolIk: [bx, by, oz + 0.05], kolEsner: ESN, dirsekYon: [0, -1], kafa: 22, bakis: 35 },
        adim: tut({ uyluk: 12, baldir: 12, govde: 84 }, { uyluk: 17, baldir: 13, govde: 89 }, 1.8) }; }
    // omuz arkası: kol göğsün önünden karşıya, öbür el dirsekten çeker
    T.esn_omuz = { ad: 'Cross-Body Shoulder Stretch', ekipman: [], kamera: K_ON, ortak: Object.assign({}, AY, DUR, { dirsekYon: [0.3, -0.2], kolIkUzak: (c) => [c.omuz[0] + 0.27, c.omuz[1] - 0.07, -0.03], dirsekYonUzak: [0.2, -1], bakis: 20 }),
      adim: tut({ kolIk: (c) => [c.omuz[0] + 0.2, c.omuz[1] - 0.03, -0.1] }, { kolIk: (c) => [c.omuz[0] + 0.2, c.omuz[1] - 0.03, -0.14] }, 1.6) };
    // triceps: el sırta, dirsek yukarıda; öbür el belde
    T.esn_triceps = { ad: 'Overhead Triceps Stretch', ekipman: [], kamera: K_CAPRAZ, ortak: Object.assign({}, AY, DUR, { kolUzat: 1.35, dirsekYon: [0.1, 1], dirsekAcik: 0.12, kolIkUzak: kalcaEl, dirsekYonUzak: [-1, 0.1] }),
      adim: tut({ kolIk: (c) => [c.omuz[0] - 0.3, c.omuz[1] + 0.17, 0.15] }, { kolIk: (c) => [c.omuz[0] - 0.33, c.omuz[1] + 0.13, 0.15] }, 1.6) };
    // boyun: baş yavaşça bir yana, sonra öbür yana eğilir; omuzlar aşağıda
    { const s = (e, sure, bekle) => ({ poz: { kafaEgim: e }, sure, bekle });
      T.esn_boyun = { ad: 'Neck Stretch', ekipman: [], kamera: [1, 0.2, 0.4], ortak: Object.assign({}, AY, DUR, { kolIk: sark(), dirsekYon: [-1, 0.2], bakis: 15 }), adim: [s(0, 0.4, true), s(0, 1.0), s(24, 1.2, true), s(24, 1.0), s(0, 0.3, true), s(0, 1.0), s(-24, 1.2, true), s(-24, 1.0)] }; }
  }

  // =================== maskot duruşları (kütüphanede yok) ===================
  const dur = { ayakSabit: [0, ayakY], ayakAci: 90, ayakAcik: 0.19, govde: 0, uyluk: 0, baldir: 0, dirsekAcik: 0.05, dirsekYon: [-1, 0.2] };
  const sabit = (ortak, ek) => Object.assign({ ekipman: [], kamera: [0.8, 0.14, 1], doluluk: 0.9, ortak, adim: [{ poz: {}, sure: 1, bekle: true }, { poz: {}, sure: 1 }] }, ek);
  T.durus = sabit(Object.assign({ bakis: 38, pazu: 2, onkol: 5, elAcik: 0.06 }, dur), { ad: 'Duruş' });

  // =================== yoldaş anları (Nokta yoldaş; 7 Aralık: canlı) ===================
  // Batu (7 Aralık): "el sallasın yürüsün canlı gibi olsun, şuan robot". Her an küçük bir öykü: başlar, olur, biter; Nokta yine ayakta durur, döngünün dikişi görünmez.
  // Ayakta duruş yürüyüşle aynı dilde kurulur (kalça + ayak hedefi), böylece duruştan yürüyüşe ve geri geçiş kesintisiz. Yüz adım adım değişir ('surat': normal | mutlu); göz kırpma ve nefes motorda (sec.canli, h.nefes).
  {
    const yg = adimla(Object.assign({}, YURU, { sure: 0.92, k: 0.5, kol: false, don: 5, govde: 3, zipla: 0.012, yol: false }));
    const hipY = ayakY + Math.sqrt((bacak * 0.975) ** 2 - 0.0004);
    const K = ({ d = 0, x = 0, y = [0, 0, 0], e = 0 } = {}) => ({ don: [x, d, 0], yer: y, egim: e });
    const elSark = (dx = 0.02, dz = 0.06) => (c) => { const r = kol * 0.965; return [c.omuz[0] + dx, c.omuz[1] - Math.sqrt(Math.max(0.02, r * r - dx * dx)), oz + dz]; };
    const AYAK = Object.assign({}, yg.ortak, { kalca: [0, hipY], bacakIk: [0.012, ayakY], bacakIkU: [-0.012, ayakY], ayakAci: 90, ayakAciU: 90, don: 0, govde: 0, ayakAcik: 0.15 });
    const B = Object.assign({}, AYAK, { bakis: 38, kafa: 0, kafaEgim: 0, kok: K(), surat: 'normal', kolIk: elSark(), dirsekYon: [-1, 0.2], dirsekAcik: 0.05, kolIkUzak: elSark(), dirsekYonUzak: [-1, 0.2] });
    const kal = (poz, sure) => ({ poz, sure, bekle: true }), gec = (poz, sure, egri) => (egri ? { poz, sure, egri } : { poz, sure }), an0 = (poz) => ({ poz, sure: 0.001, bekle: true });
    const an = (ad, adim, ek = {}) => Object.assign({ ad, ekipman: [], kamera: [0.8, 0.14, 1], doluluk: 0.9, ortak: B, adim, nefes: true, duraksa: 1 }, ek);
    const agiz = (c) => { const b = rad(38); return [c.kafa[0] + KAFA * 0.78 * Math.cos(b), c.kafa[1] - KAFA * 0.3, KAFA * 0.78 * Math.sin(b)]; };
    // elde şişe: el ağızdan uzakken dik durur, ağza yaklaştıkça ağzını ağza çevirir
    const sise = (k) => { const m = agiz(k), e = k.kollar[1].el, v = [m[0] - e[0] - 0.02, m[1] - e[1] + 0.12, m[2] - e[2]], d = Math.hypot(v[0], v[1], v[2]) || 1, w = Math.max(0, Math.min(1, (0.44 - d) / 0.18)); return [v[0] / d * w, v[1] / d * w + (1 - w), v[2] / d * w]; };

    // boşta: ağırlık bir yana, baş eğilir, etrafa bakar
    const I0 = {}, I1 = { kok: K({ x: 1.2 }), kafaEgim: 6, bakis: 28 }, I2 = { kok: K({ x: -0.9 }), kafaEgim: -4, bakis: 48, kafa: -3 };
    const BOS = [kal(I0, 0.5), gec(I0, 1.1), kal(I1, 0.7), gec(I1, 1.2), kal(I2, 0.6), gec(I2, 1.0)];
    T.bekle = an('Bekliyor', BOS);

    // el sallama: kol kalkar, el izleyene doğru sağa sola sallanır (dirsek yerinde), baş hafif yana, yüz güler
    const W = (s) => (c) => [c.omuz[0] + 0.12 + s * 0.04, c.omuz[1] + kol * 0.64 - Math.abs(s) * 0.015, oz + kol * 0.68 - s * 0.07];
    const Wp = { kolIk: W(1), dirsekYon: [0.3, -1], surat: 'mutlu', kafaEgim: 7, bakis: 34, kok: K({ x: 1 }) }, Wn = Object.assign({}, Wp, { kolIk: W(-0.45), kafaEgim: 4 });
    const YAN = { kolIk: (c) => [c.omuz[0] + 0.06, c.omuz[1] + 0.03, oz + kol * 0.86], dirsekYon: [0.3, -1], surat: 'mutlu', kafaEgim: 4 }, YAN45 = { kolIk: (c) => [c.omuz[0] + 0.04, c.omuz[1] - kol * 0.66, oz + kol * 0.66], dirsekYon: [-0.2, -1] };
    const SELAM = [gec(I0, 0.16), gec(YAN45, 0.16), gec(YAN, 0.2), an0(Object.assign({}, Wp, { kolIk: W(0) })), gec(Object.assign({}, Wp, { kolIk: W(0) }), 0.12), gec(Wp, 0.22), gec(Wn, 0.22), gec(Wp, 0.22), gec(Wn, 0.22), gec(Wp, 0.2), an0(Object.assign({}, Wp, { kolIk: W(0.3) })), gec(Object.assign({}, Wp, { kolIk: W(0.3) }), 0.22), gec(YAN, 0.2), gec(Object.assign({}, YAN45, { surat: 'mutlu' }), 0.2), kal({ surat: 'mutlu', kafaEgim: 4 }, 0.45), gec({ surat: 'mutlu', kafaEgim: 4 }, 0.4)];
    T.selam = an('Selam', [kal(I0, 0.4)].concat(SELAM, BOS.slice(0, 4), [gec(I1, 0.9)]));

    // yürüyüş: kök yönü d derece, başlangıç noktası a; adım başına zemin üstünde kaymadan ilerler
    const yuru = (d, a, n, bk) => { const L_ = [], N = 12, h = [cs(d), 0, -sn(d)];
      for (let c = 0; c < n; c++) for (let i = 0; i < N; i++) { const f = i / N, u = c + f, cf = Math.cos(2 * Math.PI * f);
        L_.push({ poz: Object.assign(yg.P(f), { kok: K({ d, y: [a[0] + h[0] * yg.D * u, 0, a[2] + h[2] * yg.D * u] }), kolIk: elSark(-0.085 * cf), kolIkUzak: elSark(0.085 * cf), bakis: bk != null ? bk : d > 0 ? 66 : -66, kafaEgim: 0, kafa: 0, surat: 'normal' }), sure: yg.adim[0].sure * N / N, egri: 'dogrusal' }); }
      return { adim: L_, son: [a[0] + h[0] * yg.D * n, 0, a[2] + h[2] * yg.D * n] }; };
    const DS = 45, A = [-0.25, 0, 0.3], y1 = yuru(DS, A, 2), y2 = yuru(DS - 180, y1.son, 2);
    const dur_ = (y, o = {}) => Object.assign({ kok: K({ y }) }, o);
    const YURU_ = [kal(dur_(A), 0.5), gec(dur_(A), 0.35)].concat(y1.adim, [gec(dur_(y1.son, { kok: K({ y: y1.son }), bakis: 30, surat: 'mutlu', kafaEgim: 5 }), 0.4), kal(dur_(y1.son, { bakis: 30, surat: 'mutlu', kafaEgim: 5 }), 0.7), gec(dur_(y1.son, { bakis: 44, kafaEgim: -3 }), 0.35)], y2.adim, [gec(dur_(A, { kafaEgim: 3 }), 0.4)]);
    T.yuru = an('Yürüyüş', YURU_, { kamera: [0.9, 0.18, 1] });
    // salon yürüyüşü (8 Aralık, Batu: "nokta isterse gezsin orayı hareketleri yapsın sürekli"): sahne.js'deki yönetmen Nokta'yı istasyondan istasyona yürütür.
    // n adım döngüsü, yerel +x yönünde; bk: başın izleyene dönük açısı. son: yürüyüşün bittiği nokta (yerel). Sayılmaz (enumerable değil): hareket listelerine girmez.
    Object.defineProperty(T, 'yuruYap', { enumerable: false, value: (n, bk = 40) => { const O = [0, 0, 0], y = yuru(0, O, n, bk), D = Object.assign({ bakis: bk, kafaEgim: 0 });
      return Object.assign(an('Yürüyüş', [gec(dur_(O, D), 0.22)].concat(y.adim, [gec(dur_(y.son, D), 0.32)]), { nefes: false }), { son: y.son }); } });

    // yaşam (Nokta'nın sayfası): boşta durur, el sallar, odada iki adım gidip gelir
    T.yasam = an('Nokta', [kal(dur_(A), 0.6), gec(dur_(A), 0.4)].concat(SELAM.map((x) => Object.assign({}, x, { poz: Object.assign({ kok: K({ y: A }) }, x.poz, x.poz.kok ? { kok: K({ x: 1, y: A }) } : {}) })), [kal(dur_(A, { kafaEgim: 5, bakis: 30 }), 0.8), gec(dur_(A, { kafaEgim: 5, bakis: 30 }), 0.4)], YURU_.slice(1)));

    // su: matarayı kaldırır, başını geriye atıp iki yudum içer, indirir, "oh" der gibi güler
    const ALT = { kolIk: elSark(0.05) }, GOGUS = { kolIk: (c) => [c.omuz[0] + 0.2, c.omuz[1] - 0.12, oz + 0.05], dirsekYon: [0.2, -1], bakis: 36 };
    const AG = (u) => (c) => { const m = agiz(c); return [m[0] + 0.19 - u * 0.02, m[1] + 0.03 + u * 0.035, m[2] + 0.1]; };
    const M1 = { kolIk: AG(0), kafa: -14, surat: 'mutlu', dirsekYon: [0.2, -1], dirsekAcik: 0.16, bakis: 34 }, M2 = Object.assign({}, M1, { kolIk: AG(1), kafa: -19 });
    const ICME = (tur) => [kal(ALT, 0.6), gec(ALT, 0.5), gec(GOGUS, 0.35), an0(M1), gec(M1, 0.4), gec(M2, 0.4), gec(M1, 0.4), gec(M2, 0.4), an0(M1), gec(M1, 0.45), kal(Object.assign({}, GOGUS, { surat: 'mutlu', kafa: 4, kafaEgim: 6, kok: K({ y: [0, 0.006, 0] }) }), 0.55), gec(Object.assign({}, GOGUS, { surat: 'mutlu', kafa: 2, kafaEgim: 4 }), 0.5)];
    T.ic = an('Su', ICME(), { elde: { tur: 'matara', yon: sise } });

    // takviye: shaker'ı göğüs hizasında çalkalar, sonra bir yudum alır
    const SG = (u) => ({ kolIk: (c) => [c.omuz[0] + 0.2, c.omuz[1] - 0.1 + u * 0.07, oz + 0.05], dirsekYon: [-1, -0.3], bakis: 36, kok: K({ y: [0, u * 0.005, 0] }), kafaEgim: u * 2 });
    const salla = []; for (let i = 0; i < 8; i++) salla.push(gec(Object.assign(SG(i % 2 ? -1 : 1), { surat: i > 3 ? 'mutlu' : 'normal' }), 0.11));
    T.shaker = an('Takviye', [kal(ALT, 0.5), gec(ALT, 0.45), an0(SG(0))].concat(salla, [an0(Object.assign(SG(0), { surat: 'mutlu' })), kal(Object.assign(SG(0), { surat: 'mutlu' }), 0.35)], ICME().slice(2)), { elde: { tur: 'shaker', yon: sise } });

    // öğün: iki elde kase; kaseyi ağza yaklaştırır, başını eğip yer, çiğner, mutlu olur
    const KS = (u, o, z = 0.11) => (c) => [c.kalca[0] + sn(c.t) * u + cs(c.t) * o, c.kalca[1] + cs(c.t) * u - sn(c.t) * o, z];
    const K0 = { kolIk: KS(gov * 0.48, gd + 0.13), kolIkUzak: KS(gov * 0.48, gd + 0.13), dirsekYon: [-0.5, -1], dirsekYonUzak: [-0.5, -1], dirsekAcik: 0.14, bakis: 34, kafa: 6 };
    const K1 = Object.assign({}, K0, { kolIk: KS(gov * 0.66, gd + 0.12), kolIkUzak: KS(gov * 0.66, gd + 0.12), kafa: 17, surat: 'mutlu' }), K1b = Object.assign({}, K1, { kafa: 11, kok: K({ y: [0, 0.004, 0] }) });
    const cig = []; for (let i = 0; i < 6; i++) cig.push(gec(i % 2 ? K1b : K1, 0.17));
    const K2 = Object.assign({}, K0, { surat: 'mutlu', kafa: -4, kafaEgim: 7 });
    T.kase = an('Öğün', [kal(K0, 0.6), gec(K0, 0.45), an0(K1)].concat(cig, [an0(K1), gec(K1, 0.45), kal(K2, 0.6), gec(K2, 0.5)]), { elde: { tur: 'kase' }, kamera: [0.95, 0.3, 0.75], ortak: Object.assign({}, B, K0) });

    // rekor: çömelir, kollar havada iki kez zıplar, yumrukla sevinir
    const yukari = (dx, dy, dz) => (c) => [c.omuz[0] + dx, c.omuz[1] + dy, oz + dz];
    const C = { kalca: [0.01, hipY - 0.085], govde: 12, kolIk: elSark(-0.1), kolIkUzak: elSark(-0.1), surat: 'mutlu', kafa: -4 };
    const J = { kalca: [0, hipY + 0.005], govde: -2, kok: K({ y: [0, 0.1, 0] }), ayakAci: 68, ayakAciU: 72, kolIk: yukari(0.06, kol * 0.72, 0.32), kolIkUzak: yukari(0.06, kol * 0.72, 0.32), dirsekYon: [0.2, 1], dirsekYonUzak: [0.2, 1], surat: 'mutlu', kafa: -10 };
    const V = Object.assign({}, J, { kalca: [0, hipY], govde: 0, kok: K(), ayakAci: 90, ayakAciU: 90, kafa: -6 }), V2 = Object.assign({}, V, { kolIk: yukari(0.05, kol * 0.62, 0.3), kolIkUzak: yukari(0.05, kol * 0.62, 0.3), kafaEgim: 5 });
    // inerken kollar önce yana açılır (dirsek aşağı), sonra yanlara iner: baş üstünden doğrudan inişte dirsek bir karede dönüyordu (tani, 14 Aralık)
    const ARA = Object.assign({}, V, { kolIk: (c) => [c.omuz[0] + 0.05, c.omuz[1] - 0.02, oz + kol * 0.62], kolIkUzak: (c) => [c.omuz[0] + 0.05, c.omuz[1] - 0.02, oz + kol * 0.62], dirsekYon: [0.1, -1], dirsekYonUzak: [0.1, -1], kafaEgim: 0 });
    T.kutla = an('Rekor', [kal(I0, 0.4), gec(I0, 0.3), gec(C, 0.21, 'yavasla'), gec(J, 0.21, 'hizlan'), gec(C, 0.21, 'yavasla'), gec(J, 0.21, 'hizlan'), gec(C, 0.3), gec(V, 0.17), gec(V2, 0.17), gec(V, 0.17), gec(V2, 0.17), kal(V, 0.3), gec(ARA, 0.42), gec(I0, 0.38)], { keskin: 1 });

    // bekliyor (Batu, 7 Aralık: "boş oturduğu hali çok garip, kolları bi garip"): yerde rahat oturur, bacaklar önde uzanır, eller arkada yere dayanır, gövde hafif geride;
    // ayak uçlarını oynatır, etrafa bakar (uzak kalındığında Nokta küsmez, bekler)
    { const kY = R.uyluk[0] + 0.006, el = (c) => [c.kalca[0] - 0.16, R.el + 0.004, oz + 0.08];
      const O = { kalca: [0, kY], govde: -17, uyluk: 84, baldir: 96, ayakAci: 152, ayakAcik: 0.15, bakis: 42, kafa: 8, kafaEgim: 0, surat: 'normal', kolIk: el, kolIkUzak: el, dirsekYon: [-1, -0.2], dirsekYonUzak: [-1, -0.2], dirsekAcik: 0.04 };
      const A1 = { ayakAci: 140, ayakAciU: 160, uyluk: 82 }, A2 = { ayakAci: 162, ayakAciU: 142, uyluk: 85 };
      T.otur = { ad: 'Bekliyor', ekipman: [], kamera: [0.85, 0.2, 1], doluluk: 0.9, ortak: O, nefes: true, duraksa: 1,
        adim: [kal({}, 1.2), gec({}, 0.35), gec(A1, 0.35), gec(A2, 0.35), gec(A1, 0.35), gec({}, 0.6), kal({ bakis: 24, kafaEgim: 7, govde: -15 }, 0.9), gec({ bakis: 24, kafaEgim: 7, govde: -15 }, 1.1), kal({ bakis: 55, kafaEgim: -5, kafa: 12, surat: 'mutlu' }, 1.0), gec({ bakis: 55, kafaEgim: -5, kafa: 12, surat: 'mutlu' }, 1.0)] }; }
  }
  delete T._egimli;
  // Akıcı eğri sıçramalara, inişlere, fırlatmalara ve adımlara uygulanmaz: yere değme ve bırakma anı keskin kalmalı (motor.js kosuKur)
  for (const [ad, h] of Object.entries(T)) if (['squat_jump', 'pogo', 'box_jump', 'drop_landing', 'broad_jump', 'burpee', 'lateral_bound', 'jumping_jack', 'mb_rot_throw', 'mb_slam', 'mb_chest_pass', 'mountain_climber', 'shadow_box'].includes(ad) || h.adim.some((x) => x.poz && (x.poz.yol != null || x.poz.bsm != null))) h.keskin = 1;
  // kelebek esnemesi: dirsekler dışa ve uyluğun üstüne bakar (uyluğun içine dönmesin)
  if (T.esn_kelebek) T.esn_kelebek.ortak = Object.assign({}, T.esn_kelebek.ortak, { dirsekKutup: [0.1, 0.5, 1] });
  // Akış (Batu, 6 Aralık): duraksamalar kısaldı. Uçta kısa bir an kalır (eğri zaten yavaşlayıp hızlanır); sarma adımlarına (1 ms) dokunulmaz. Esnemelerde ve inişi tutmanın hareketin kendisi olduğu yerlerde duruş daha uzun kalır (duraksa: kat).
  { const gorulen = new WeakSet(); for (const [ad, h] of Object.entries(T)) { if (ad.startsWith('esn_') || ad === 'drop_landing' || ad === 'ytw') h.duraksa = 0.55; for (const a of h.adim) { if (!a.bekle || a.sure <= 0.02 || gorulen.has(a)) continue; gorulen.add(a); a.sure = Math.max(0.05, a.sure * (h.duraksa || 0.3)); } } }
  return T;
}
