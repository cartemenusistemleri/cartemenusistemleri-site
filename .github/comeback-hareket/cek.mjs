// Kare ve video çekimi (Playwright + yazılım WebGL).
//   node cek.mjs <hareket|hepsi> [gunduz|gece] [kare|video] [px] [fps]
//       kare  → cikti/<hareket>-<tema>-<i>.png   (her adımın ortası: üst, iniş, dip, çıkış)
//       video → kareler/<hareket>-<tema>/0000.png … (bir döngü; ffmpeg ile birleştirilir)
//   node cek.mjs <işler.json>
//       iş: { cikti, hareket, tema, px | w,h, maskot, kiyafet, ten, seffaf, kamera, doluluk, bakis,
//             t (0–1 döngü oranı) | sn (saniye) | video: fps }   — video işinde cikti bir klasördür
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const KOK = import.meta.dirname; const [a1, tema = 'gunduz', mod = 'kare', px = '540', fps = '30'] = process.argv.slice(2);
if (!a1) { console.log('Kullanım: node cek.mjs <hareket|hepsi> [gunduz|gece] [kare|video] [px] [fps]  ya da  node cek.mjs <işler.json>'); process.exit(1); }
const TUR = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const sv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const p = path.join(KOK, u === '/' ? 'index.html' : u); if (!p.startsWith(KOK) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TUR[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', (e) => console.log('hata:', e.message));
await p.goto('http://127.0.0.1:' + sv.address().port + '/'); await p.waitForFunction(() => window.hazir, null, { timeout: 20000 });
const yaz = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); };
const kare = (sn) => p.evaluate((t) => window.kare(t), sn);
let isler;
if (a1.endsWith('.json')) isler = JSON.parse(fs.readFileSync(a1, 'utf8'));
else {
  const adlar = a1 === 'hepsi' ? await p.evaluate(() => window.liste()) : [a1];
  isler = adlar.map((h) => mod === 'video' ? { cikti: `${KOK}/kareler/${h}-${tema}`, hareket: h, tema, px: +px, video: +fps } : { cikti: `${KOK}/cikti/${h}-${tema}`, hareket: h, tema, px: +px, anlar: true });
}
for (const o of isler) {
  const t0 = Date.now(); const top = await p.evaluate((x) => window.kur(x), o); let n = 1;
  if (o.video) { n = Math.round(top * o.video); fs.rmSync(o.cikti, { recursive: true, force: true }); for (let i = 0; i < n; i++) yaz(`${o.cikti}/${String(i).padStart(4, '0')}.png`, await kare(i / o.video)); }
  else if (o.anlar) { const an = await p.evaluate(() => window.anlar()); n = an.length; for (let i = 0; i < n; i++) yaz(`${o.cikti}-${i}.png`, await kare(an[i])); }
  else yaz(o.cikti, await kare(o.sn == null ? top * (o.t || 0) : o.sn));
  console.log(o.cikti, n, 'kare', ((Date.now() - t0) / 1000).toFixed(1), 'sn');
}
await b.close(); sv.close();
