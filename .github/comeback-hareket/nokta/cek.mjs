// node cek.mjs <işler.json>  — iş: { cikti, maskot, kiyafet, ten, hareket, tema, px|w,h, seffaf, t (0–1 döngü oranı) | video: fps }
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const KOK = import.meta.dirname; const isler = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const TUR = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const sv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const p = path.join(KOK, u === '/' ? 'index.html' : u); if (!p.startsWith(KOK) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TUR[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('console', (m) => { if (m.type() === 'error') console.log('konsol:', m.text()); }); p.on('pageerror', (e) => console.log('hata:', e.message));
await p.goto('http://127.0.0.1:' + sv.address().port + '/'); await p.waitForFunction(() => window.hazir, null, { timeout: 20000 });
const yaz = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); };
for (const o of isler) {
  const t0 = Date.now(); const top = await p.evaluate((x) => window.kur(x), o);
  if (o.video) { const n = Math.round(top * o.video); fs.rmSync(o.cikti, { recursive: true, force: true }); for (let i = 0; i < n; i++) yaz(`${o.cikti}/${String(i).padStart(4, '0')}.png`, await p.evaluate((t) => window.kare(t), i / o.video)); console.log(o.cikti, n, 'kare', ((Date.now() - t0) / 1000).toFixed(1), 'sn'); }
  else { yaz(o.cikti, await p.evaluate((t) => window.kare(t), top * (o.t == null ? 0 : o.t))); console.log(o.cikti, ((Date.now() - t0) / 1000).toFixed(1), 'sn'); }
}
await b.close(); sv.close();
