// Tarif denetimi (tarayıcı gerekmez): her tarifi üç bedende (nokta, uzun, ince) bir döngü boyunca çözer.
// Bakar: sayı bozuk mu · el ya da ayak hedefine yetişiyor mu · el, ayak, kafa yerin altına iniyor mu · halter, dambıl ya da sabit bar kafanın içinden geçiyor mu.
//   node denetle.mjs            → sorun varsa yazar ve 1 ile çıkar
import { bedenSec, olcu, iskelet, pozAl, toplamSure } from './motor.js';
import { tarifler } from './hareketler.js';
const ADIM = 60, YER = -0.005, UZANMA = 0.02; let sorun = 0, sayi = 0;
for (const beden of ['nokta', 'uzun', 'ince']) {
  bedenSec(beden); const o = olcu(), T = tarifler(o);
  for (const [ad, h] of Object.entries(T)) {
    const top = toplamSure(h), eq = h.ekipman || [], not = new Map(); sayi++;
    const yaz = (ne, v) => { if (!not.has(ne) || v > not.get(ne)) not.set(ne, v); };
    for (let i = 0; i < ADIM; i++) {
      const pz = pozAl(h, top * i / ADIM), k = iskelet(pz); const nok = [k.kalca, k.boyunAlt, k.kafa];
      for (const y of [1, -1]) nok.push(k.kollar[y].dirsek, k.kollar[y].el, k.bacaklar[y].diz, k.bacaklar[y].bilek, k.bacaklar[y].parmak);
      if (nok.some((n) => n.some((v) => !Number.isFinite(v)))) { yaz('sayı bozuk', 1); continue; }
      if (k.eksik > UZANMA) yaz('hedefe yetişmiyor (m)', k.eksik);
      const alt = Math.min(k.kafa[1] - k.kafaYari * 0.96, ...[1, -1].flatMap((y) => [k.kollar[y].el[1] - o.R.el, k.bacaklar[y].bilek[1] - o.R.ayak[0], k.bacaklar[y].parmak[1] - o.R.ayak[1]]));
      if (alt < YER && !pz.kok) yaz('yerin altında (m)', -alt); // kök dönüşlü (yan yatan) tariflerde yer denetimi yapılmaz
      // halter iki elin ortasından z boyunca geçer: kafa merkezine yan düzlemde kafa yarıçapından yakınsa içinden geçiyor demektir
      if (eq.includes('halter')) { const a = k.kollar[1].el, b = k.kollar[-1].el; const d = Math.hypot((a[0] + b[0]) / 2 - k.kafa[0], (a[1] + b[1]) / 2 - k.kafa[1]); if (d < k.kafaYari + 0.016) yaz('halter kafanın içinde (m)', k.kafaYari + 0.016 - d); }
      // sabit bar (barfiks, alçak bar): yana uzanan çubuk kafanın içinden geçmemeli
      for (const q of h.direk || []) if (q.a[0] === q.b[0] && q.a[1] === q.b[1] && Math.min(q.a[2], q.b[2]) < 0 && Math.max(q.a[2], q.b[2]) > 0) { const d = Math.hypot(q.a[0] - k.kafa[0], q.a[1] - k.kafa[1]); if (d < k.kafaYari + (q.r || 0.018)) yaz('bar kafanın içinde (m)', k.kafaYari + (q.r || 0.018) - d); }
      if (eq.includes('dambil')) for (const y of [1, -1]) { const e = k.kollar[y].el; const d = Math.hypot(e[0] - k.kafa[0], e[1] - k.kafa[1], e[2] - k.kafa[2]); if (d < k.kafaYari + 0.06) yaz('dambıl kafanın içinde (m)', k.kafaYari + 0.06 - d); }
    }
    if (not.size) { sorun++; console.log(`${beden.padEnd(6)} ${ad.padEnd(14)} ` + [...not].map(([n, v]) => `${n}: ${v.toFixed(3)}`).join(' · ')); }
  }
}
bedenSec('nokta');
console.log(sorun ? `${sorun} sorunlu tarif (${sayi} denetim).` : `Temiz: ${sayi} denetim (tarif × beden).`);
process.exit(sorun ? 1 : 0);
