// Hoca paneli için hareket adları: comeback/kutuphane.js → comeback-marka/hoca/hareket-ad.js
// Panel ayrı alan adında da çalışsın diye uygulamanın dosyasını yüklemez; adların kopyasını taşır.
// Kütüphaneye hareket eklenince yeniden çalıştır: node .github/comeback-site/hoca-adlar.mjs (sonra index.html'de hareket-ad.js sürümünü artır)
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ortam = { window: {} }; vm.createContext(ortam);
vm.runInContext(fs.readFileSync(path.join(kok, 'comeback/kutuphane.js'), 'utf8'), ortam);
const K = ortam.window.CB_KUTUPHANE; const ad = {};
Object.keys(K.HAREKET).sort().forEach((id) => { ad[id] = K.HAREKET[id].ad; });
fs.writeFileSync(path.join(kok, 'comeback-marka/hoca/hareket-ad.js'), '/* kutuphane.js\'ten üretilir: .github/comeback-site/hoca-adlar.mjs */\nwindow.CB_HAREKET_AD = ' + JSON.stringify(ad) + ';\n');
console.log(Object.keys(ad).length + ' hareket adı yazıldı');
