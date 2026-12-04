// node cek.mjs <hareket> <tema> <mod> [px] [fps]
// mod: kare  → tepe, iniş, dip, çıkış dört kare (cikti/<h>-<tema>-<i>.png)
//      video → döngünün bütün kareleri (kareler/<h>-<tema>/0000.png)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const KOK = '/home/claude/hareket'; const [ad, tema = 'gunduz', mod = 'kare', px = '720', fps = '30'] = process.argv.slice(2);
const TUR = { '.html': 'text/html', '.js': 'text/javascript' };
const sv = http.createServer((q, r) => { const p = path.join(KOK, decodeURIComponent(q.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(KOK) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TUR[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const port = sv.address().port;
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('console', (m) => { if (m.type() === 'error') console.log('konsol:', m.text()); }); p.on('pageerror', (e) => console.log('hata:', e.message));
await p.goto('http://127.0.0.1:' + port + '/'); await p.waitForFunction(() => window.hazir, null, { timeout: 20000 });
const top = await p.evaluate(([a, t, x]) => window.kur(a, t, +x), [ad, tema, px]);
const yaz = (f, d) => fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
if (mod === 'kare') {
  fs.mkdirSync(KOK + '/cikti', { recursive: true });
  const H = await p.evaluate(() => 0); // yer tutucu
  const ts = [0.1, 0.35 + 0.45, null, null];
  const adim = JSON.parse(await p.evaluate((a) => JSON.stringify((window.__adim = null), null), ad));
  const zam = [0.05, top * 0.27, top * 0.5, top * 0.8];
  for (let i = 0; i < zam.length; i++) yaz(`${KOK}/cikti/${ad}-${tema}-${i}.png`, await p.evaluate((t) => window.kare(t), zam[i]));
  console.log(ad, tema, 'döngü', top.toFixed(2), 'sn');
} else {
  const dir = `${KOK}/kareler/${ad}-${tema}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const n = Math.round(top * +fps);
  for (let i = 0; i < n; i++) yaz(`${dir}/${String(i).padStart(4, '0')}.png`, await p.evaluate((t) => window.kare(t), i / +fps));
  console.log(ad, tema, n, 'kare');
}
await b.close(); sv.close();
