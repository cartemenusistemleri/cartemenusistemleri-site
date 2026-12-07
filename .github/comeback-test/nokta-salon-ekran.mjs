// Nokta salonu ekran çekimi (8 Aralık): node .github/comeback-test/nokta-salon-ekran.mjs <gunduz|gece> <salon|ev|park|studyo> <kare sayısı> <ara ms> <oda|kart> → /tmp/kt/salon/*.png (klasörü önce aç)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire('/home/claude/cartemenusistemleri-site/.github/comeback-test/'); const { chromium } = require('playwright');
const KOK = '/home/claude/cartemenusistemleri-site';
const TUR = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const sv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const d = path.join(KOK, p); if (!d.startsWith(KOK) || !fs.existsSync(d)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TUR[path.extname(d)] || 'application/octet-stream' }); fs.createReadStream(d).pipe(r); }).listen(0);
const ADRES = 'http://localhost:' + sv.address().port + '/comeback/';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const gece = process.argv[2] === 'gece', MEKAN = process.argv[3] || 'salon', SAY = +(process.argv[4] || 16), ARA = +(process.argv[5] || 1500), YER = process.argv[6] || 'oda';
const c = await b.newContext({ colorScheme: gece ? 'dark' : 'light', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' }); const p = await c.newPage();
const hatalar = []; p.on('pageerror', (e) => hatalar.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') hatalar.push('konsol: ' + m.text()); });
await p.addInitScript(() => { try { sessionStorage.setItem('cb-acilis', '1'); } catch (e) {} });
await p.route('**/api/comeback/**', (r) => { const y = new URL(r.request().url()).pathname.replace('/api/comeback/', '');
  if (y === 'hesap/ben') return r.fulfill({ json: { kullanici: { id: 't1', ad: 'Deniz', eposta: 'd@d.co', rol: 'demo', kadi: 'deniz', foto: 0 } } });
  if (y === 'hesap/veri') return r.fulfill({ json: { json: null, guncelleme: 0 } });
  return r.fulfill({ json: { ok: true, liste: [] } }); });
const w = (ms) => p.waitForTimeout(ms);
const temiz = () => p.evaluate(() => { const k = document.getElementById('kapanis'); if (k) k.remove(); document.body.classList.remove('kilit'); });
await p.goto(ADRES + '#/'); await w(1500); await temiz();
if (gece) { await p.evaluate(() => { location.hash = '#/ayar/gorunum'; }); await w(1200); await p.click('[data-act="tema"][data-tema="gece"]'); await w(800); }
await p.evaluate(() => { location.hash = '#/nokta'; }); await w(1500); await temiz();
const t = await p.$('[data-act="nk-ac"]'); if (t) { await t.click(); await w(1200); }
if (MEKAN !== 'salon') { await p.evaluate((m) => { const x = document.querySelector('[data-act="nk-mekan"][data-m="' + m + '"]'); if (x) { x.removeAttribute('aria-disabled'); x.click(); } }, MEKAN); await w(1200); }
if (YER === 'kart') { await p.evaluate(() => { location.hash = '#/'; }); await w(2500); await temiz(); }
const sec = YER === 'kart' ? '.nk-kare' : '.hg.nk.nk-oda';
await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), sec); await w(2500);
console.log('yonet', await p.evaluate((s) => { const f = document.querySelector(s + (s === '.nk-kare' ? ' figure' : '')); return f && [f.dataset.nkYonet, f.dataset.nkMekan, f.dataset.nkEsya, !!f.querySelector('.nk-iz')]; }, sec));
const el = await p.$(sec);
for (let i = 0; i < SAY; i++) { await el.screenshot({ path: '/tmp/kt/salon/' + (gece ? 'g-' : '') + YER + '-' + MEKAN + '-' + String(i).padStart(2, '0') + '.png' }); await w(ARA); }
console.log('HATA:', hatalar.join(' | ').slice(0, 800) || 'yok');
await b.close(); sv.close();
