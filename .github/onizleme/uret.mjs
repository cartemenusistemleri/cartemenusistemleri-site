#!/usr/bin/env node
// Carte · işletme önizleme sitesi üreticisi
//
// Kullanım:
//   node .github/onizleme/uret.mjs isletme.json          → onizleme/<kod>/index.html üretir, kodu yazdırır
//   node .github/onizleme/uret.mjs sil <kod> [<kod>...]   → önizlemeleri siler
//
// isletme.json alanları (yalnızca "ad" zorunlu):
//   ad, kategori (kahve | restoran | tatli), semt, adres, telefon, instagram,
//   saatler (Google Haritalar'ın "Monday: 8:30 AM – 11:30 PM" listesi ya da {"pzt":"08:30-23:30"}),
//   lat, lng, place_id, aciklama (tek cümle), alanadi (önerilen alan adı), kod (yoksa rastgele)
//
// Kurallar: işletmenin fotoğrafı, logosu, yorumu, puanı ya da menü fiyatı UYDURULMAZ ve izinsiz kullanılmaz.
// Sayfa noindex'tir, üstünde "önizleme, resmi site değil" şeridi durur, 14 gün sonra silinir.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CIKTI = path.join(KOK, 'onizleme');
const SURE_GUN = 14;
const CARTE_EPOSTA = 'cartemenusistemleri@gmail.com';
const CARTE_IG = 'cartemenusistemleri';

const PALET = {
  kahve:    { kagit: '#F3ECE2', kagit2: '#E9DFD1', murekkep: '#22160E', murekkep2: '#5A4636', vurgu: '#6B4129', koyu: '#1B120C', koyu2: '#2A1C13', acik: '#F3ECE2', aciklama: 'Kahve, tatlı ve kahvaltı' },
  restoran: { kagit: '#EFEDE5', kagit2: '#E2DFD3', murekkep: '#15201A', murekkep2: '#475449', vurgu: '#3C5A3E', koyu: '#122019', koyu2: '#1B2D23', acik: '#EFEDE5', aciklama: 'Ev usulü yemekler, mevsimin ürünleriyle' },
  tatli:    { kagit: '#F7EDE9', kagit2: '#EFDDD6', murekkep: '#2A1515', murekkep2: '#6A4A48', vurgu: '#8A3A44', koyu: '#2A1317', koyu2: '#3A1B20', acik: '#F7EDE9', aciklama: 'Pasta, tatlı ve kahve' },
};
const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const EN_GUN = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 };
const TR_GUN = { paz: 0, pzt: 1, sal: 2, car: 3, per: 4, cum: 5, cmt: 6 };

const kacis = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KOD_HARF = 'abcdefghjkmnpqrstuvwxyz23456789';
const rastgeleKod = () => [...crypto.randomBytes(7)].map(b => KOD_HARF[b % KOD_HARF.length]).join('');

// "8:30 AM" → "08:30"
function saat24(s, varsayilanOn) {
  const m = String(s).trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([AP]M)?$/i);
  if (!m) return null;
  let h = +m[1]; const dk = m[2] || '00'; const on = (m[3] || varsayilanOn || '').toUpperCase();
  if (on === 'PM' && h < 12) h += 12;
  if (on === 'AM' && h === 12) h = 0;
  return String(h).padStart(2, '0') + ':' + dk;
}

// Google Haritalar saat listesi ya da {pzt:"08:30-23:30"} → [gün0..gün6] = [[aç,kapan],...] | [] (kapalı) | null (bilinmiyor)
function saatleriCoz(girdi) {
  const hafta = [null, null, null, null, null, null, null];
  if (!girdi) return hafta;
  if (Array.isArray(girdi)) {
    for (const satir of girdi) {
      const temiz = String(satir).replace(/[   ]/g, ' ').replace(/[–—]/g, '-');
      const [gunAd, ...geri] = temiz.split(':');
      const gun = EN_GUN[gunAd.trim().toLowerCase()];
      if (gun === undefined) continue;
      const deger = geri.join(':').trim();
      if (/closed|kapal/i.test(deger)) { hafta[gun] = []; continue; }
      if (/24 hours|24 saat/i.test(deger)) { hafta[gun] = [['00:00', '24:00']]; continue; }
      hafta[gun] = deger.split(',').map(aralik => {
        const [a, b] = aralik.split('-').map(x => x.trim());
        const bOn = (b.match(/[AP]M/i) || [])[0];
        const ac = saat24(a, bOn), kap = saat24(b);
        return ac && kap ? [ac, kap] : null;
      }).filter(Boolean);
    }
  } else {
    for (const [k, v] of Object.entries(girdi)) {
      const gun = TR_GUN[k.slice(0, 3).toLowerCase().replace('ç', 'c').replace('ş', 's')];
      if (gun === undefined) continue;
      hafta[gun] = !v || /kapal/i.test(v) ? [] : String(v).split(',').map(x => x.split('-').map(y => y.trim()));
    }
  }
  return hafta;
}

// Türkçe bulunma eki: Bostanlı’da, Alsancak’ta, Göztepe’de, Konak’ta
function bulunma(yer) {
  const k = yer.toLocaleLowerCase('tr');
  const sesli = (k.match(/[aıoueiöü]/g) || ['a']).pop();
  const sert = /[fstkçşhp]$/.test(k);
  return yer + '’' + (sert ? 't' : 'd') + ('aıou'.includes(sesli) ? 'a' : 'e');
}
const noktali = s => s.replace(':', '.');
const gunMetni = g => g === null ? '—' : g.length === 0 ? 'Kapalı' : g.map(([a, b]) => b === '24:00' && a === '00:00' ? '24 saat açık' : `${noktali(a)} – ${noktali(b === '24:00' ? '00:00' : b)}`).join(', ');

function sayfa(v) {
  const p = PALET[v.kategori] || PALET.kahve;
  const hafta = saatleriCoz(v.saatler);
  const saatVar = hafta.some(g => g !== null);
  const sira = [1, 2, 3, 4, 5, 6, 0];
  const harita = v.lat && v.lng;
  const yolTarifi = harita
    ? `https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}${v.place_id ? '&destination_place_id=' + encodeURIComponent(v.place_id) : ''}`
    : v.adres ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.ad + ' ' + v.adres)}` : '';
  const tel = v.telefon ? v.telefon.replace(/[^\d+]/g, '') : '';
  const ig = v.instagram ? v.instagram.replace(/^@/, '') : '';
  const aciklama = v.aciklama || p.aciklama;
  const bitis = new Date(Date.now() + SURE_GUN * 864e5).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', timeZone: 'Europe/Istanbul' });
  const adUzun = v.ad.length > 14;
  const konu = encodeURIComponent(`${v.ad} sitesi (${v.kod})`);
  const govde = encodeURIComponent(`Merhaba, ${v.ad} için hazırladığınız önizlemeyi gördüm (${v.kod}). Detayları konuşalım.\n\nİsim:\nTelefon:\n`);
  const iptal = encodeURIComponent(`İPTAL ${v.kod}`);
  const metinIptal = encodeURIComponent(`${v.ad} için hazırlanan önizlemeyi kaldırın, bu konuda tekrar yazmayın.`);
  const ikincil = tel
    ? `<a class="btn ikinci" href="tel:${kacis(tel)}">Ara: ${kacis(v.telefon)}</a>`
    : ig ? `<a class="btn ikinci" href="https://instagram.com/${kacis(ig)}" rel="noopener">Instagram</a>` : '';

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${kacis(v.ad)} · ${kacis(v.semt || aciklama)}</title>
<meta name="robots" content="noindex,nofollow">
<meta name="description" content="${kacis(v.ad)}: ${kacis(aciklama)}. ${kacis(v.adres || '')}">
<meta name="theme-color" content="${p.kagit}">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='${p.koyu}'/><text x='32' y='44' font-family='Georgia,serif' font-size='36' text-anchor='middle' fill='${p.acik}'>${kacis(v.ad.trim()[0] || 'C')}</text></svg>`)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Figtree:wght@400;500;600&display=swap">
<style>
:root{--kagit:${p.kagit};--kagit2:${p.kagit2};--m:${p.murekkep};--m2:${p.murekkep2};--v:${p.vurgu};--koyu:${p.koyu};--koyu2:${p.koyu2};--acik:${p.acik};
--bordo:#4A1826;--krem:#FFFDF6;--e:cubic-bezier(.23,1,.32,1);--serif:'Fraunces',Georgia,serif;--sans:'Figtree',-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;overflow-x:clip;scroll-behavior:smooth;scroll-padding-top:64px}
body{margin:0;background:var(--kagit);color:var(--m);font:400 17px/1.55 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit}
:focus-visible{outline:2px solid var(--v);outline-offset:3px;border-radius:4px}
.w{width:min(1180px,100% - 40px);margin-inline:auto}
.serit{position:sticky;top:0;z-index:20;background:var(--bordo);color:var(--krem);font-size:14px;line-height:1.35}
.serit .w{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:9px 0}
.serit a{color:var(--krem);font-weight:600;white-space:nowrap;text-underline-offset:3px}
.ust{display:flex;align-items:center;justify-content:space-between;padding:22px 0}
.ust b{font:600 21px/1 var(--serif);letter-spacing:-.01em}
.ust nav{display:flex;gap:26px;font-size:15px}
.ust nav a{text-decoration:none;color:var(--m2)}
.ust nav a:hover{color:var(--m)}
.hero{display:grid;grid-template-columns:1.25fr .75fr;gap:56px;align-items:end;padding:72px 0 120px}
.semt{font-size:16px;color:var(--m2);margin:0 0 18px}
h1{font:600 ${adUzun ? 'clamp(44px,7.2vw,104px)' : 'clamp(56px,10vw,148px)'}/.92 var(--serif);letter-spacing:-.035em;margin:0;text-wrap:balance}
.destek{font-size:clamp(18px,1.6vw,21px);max-width:30ch;margin:26px 0 34px;color:var(--m)}
.btnlar{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 24px;border-radius:999px;background:var(--koyu);color:var(--acik);text-decoration:none;font-weight:600;font-size:16px;transition:transform .14s var(--e),background-color .2s}
.btn:active{transform:scale(.97)}
.btn.ikinci{background:transparent;color:var(--m);box-shadow:inset 0 0 0 1.5px var(--m)}
.bugun{background:var(--koyu);color:var(--acik);border-radius:28px;padding:34px 32px 30px}
.bugun .ad{font-size:15px;opacity:.75;margin:0 0 6px}
.bugun .saat{font:500 clamp(40px,4.4vw,58px)/1 var(--serif);letter-spacing:-.02em;margin:0;font-variant-numeric:tabular-nums}
.durum{display:flex;align-items:center;gap:10px;margin-top:22px;font-size:16px;font-weight:500}
.durum i{width:10px;height:10px;border-radius:50%;background:#7FB685;flex:none}
.durum.kapali i{background:#C98C7E}
.bugun .not{margin:16px 0 0;font-size:14px;opacity:.7}
.menu{background:var(--koyu);color:var(--acik);padding:120px 0}
.menu .w{display:grid;grid-template-columns:1fr auto;gap:72px;align-items:center}
h2{font:600 clamp(40px,5.4vw,76px)/.98 var(--serif);letter-spacing:-.03em;margin:0 0 22px;text-wrap:balance}
.menu p{font-size:19px;max-width:36ch;margin:0 0 16px;opacity:.9}
.menu .kucuk{font-size:15px;opacity:.7}
.tel{width:min(330px,82vw);aspect-ratio:9/18.5;border-radius:46px;background:#0c0806;padding:11px;box-shadow:0 30px 80px -30px rgba(0,0,0,.6)}
.tel-ic{width:100%;height:100%;border-radius:36px;overflow:hidden;background:#3A121D;position:relative}
.tel iframe{position:absolute;top:0;left:0;width:390px;border:0;display:block;transform-origin:0 0}
.tel .yer{width:100%;height:100%;display:block}
.tel .yer{display:grid;place-items:center;color:#FFFDF6;text-decoration:none;font:500 18px var(--sans);text-align:center;padding:24px}
.tel-alt{margin-top:14px;font-size:14px;opacity:.7;text-align:center}
.yer-sec{padding:120px 0}
.yer-sec .w{display:grid;grid-template-columns:.85fr 1.15fr;gap:64px;align-items:start}
.hafta{list-style:none;margin:8px 0 30px;padding:0;font-size:17px}
.hafta li{display:flex;justify-content:space-between;gap:20px;padding:11px 0;border-bottom:1px solid color-mix(in srgb,var(--m) 14%,transparent);font-variant-numeric:tabular-nums}
.hafta li.bu{font-weight:600;color:var(--v)}
.adres{font-size:18px;margin:0 0 22px;max-width:34ch}
.harita{border-radius:24px;overflow:hidden;background:var(--kagit2);aspect-ratio:4/3.2}
.harita iframe{width:100%;height:100%;border:0;display:block}
.sizin{background:var(--bordo);color:var(--krem);padding:120px 0}
.sizin .w{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:start}
.sizin h2{font-family:'Fraunces',serif}
.sizin p{font-size:19px;max-width:38ch;margin:0 0 28px;color:#F3E8D0}
.dahil{list-style:none;margin:0;padding:0;font-size:18px}
.dahil li{padding:16px 0;border-top:1px solid rgba(255,253,246,.18)}
.dahil li:last-child{border-bottom:1px solid rgba(255,253,246,.18)}
.dahil b{display:block;font-weight:600;color:var(--krem)}
.dahil span{color:#E6D6C7;font-size:16px}
.sizin .btn{background:var(--krem);color:var(--bordo)}
.sizin .btn.ikinci{background:transparent;color:var(--krem);box-shadow:inset 0 0 0 1.5px rgba(255,253,246,.7)}
.ret{display:inline-block;margin-top:26px;font-size:14px;color:#E6D6C7}
footer{padding:36px 0 48px;font-size:14px;color:var(--m2)}
footer .w{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}
@media (max-width:900px){
  .hero,.menu .w,.yer-sec .w,.sizin .w{grid-template-columns:1fr}
  .hero{padding:40px 0 88px;gap:40px}
  .menu,.yer-sec,.sizin{padding:88px 0}
  .menu .w{gap:48px}.tel{margin-inline:auto}
  .ust nav{display:none}
}
@media (max-width:480px){
  body{font-size:16px}
  .serit .w{flex-direction:column;align-items:flex-start;gap:4px}
  .btn{flex:1 1 auto;justify-content:center}
  .bugun{padding:28px 24px 24px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<div class="serit"><div class="w"><span>Önizleme: bu sayfa ${kacis(v.ad)} için Carte Menü Sistemleri tarafından hazırlandı, resmi site değildir.</span><a href="#sizin">Bu site sizin olsun</a></div></div>

<header class="w ust"><b>${kacis(v.ad)}</b><nav aria-label="Bölümler"><a href="#menu">Menü</a>${saatVar ? '<a href="#saatler">Saatler</a>' : ''}<a href="#saatler">Konum</a></nav></header>

<main>
<section class="w hero" aria-labelledby="baslik">
  <div>
    ${v.semt ? `<p class="semt">${kacis(v.semt)}</p>` : ''}
    <h1 id="baslik">${kacis(v.ad)}</h1>
    <p class="destek">${kacis(aciklama)}${v.semt ? ', ' + kacis(bulunma(v.semt.split('·')[0].trim())) + '.' : '.'}</p>
    <div class="btnlar">
      ${yolTarifi ? `<a class="btn" href="${kacis(yolTarifi)}" rel="noopener">Yol tarifi al</a>` : `<a class="btn" href="#menu">Menüyü aç</a>`}
      ${ikincil}
    </div>
  </div>
  ${saatVar ? `<aside class="bugun" aria-live="polite">
    <p class="ad" id="bugunAd">Bugün</p>
    <p class="saat" id="bugunSaat">—</p>
    <p class="durum" id="durum"><i></i><span>Saatler yükleniyor</span></p>
    <p class="not">Saatler Google Haritalar'daki bilgiden alındı.</p>
  </aside>` : ''}
</section>

<section class="menu" id="menu" aria-labelledby="menuH">
  <div class="w">
    <div>
      <h2 id="menuH">Menü, masadaki telefonda</h2>
      <p>Masadaki karekodu okutan misafir menüyü fotoğraflarıyla, içerik ve alerjen bilgisiyle açar. Fiyatı siz telefondan değiştirirsiniz, menü anında güncellenir.</p>
      <p class="kucuk">Telefondaki ekran Carte'nin örnek menüsüdür. ${kacis(v.ad)} menüsü kendi ürünleri ve fiyatlarıyla hazırlanır.</p>
    </div>
    <div>
      <div class="tel"><div class="tel-ic" id="telIc"><a class="yer" id="telYer" href="/cafe-carte/?tema=acik" target="_blank" rel="noopener">Örnek menüyü aç</a></div></div>
      <p class="tel-alt">Dokunun, gezinin: gerçek menü arayüzü</p>
    </div>
  </div>
</section>

<section class="yer-sec" id="saatler" aria-labelledby="saatH">
  <div class="w">
    <div>
      <h2 id="saatH">${saatVar ? 'Saatler ve konum' : 'Konum'}</h2>
      ${saatVar ? `<ul class="hafta">${sira.map(g => `<li data-gun="${g}"><span>${GUNLER[g]}</span><span>${kacis(gunMetni(hafta[g]))}</span></li>`).join('')}</ul>` : ''}
      ${v.adres ? `<p class="adres">${kacis(v.adres)}</p>` : ''}
      <div class="btnlar">
        ${yolTarifi ? `<a class="btn" href="${kacis(yolTarifi)}" rel="noopener">Yol tarifi al</a>` : ''}
        ${ig ? `<a class="btn ikinci" href="https://instagram.com/${kacis(ig)}" rel="noopener">@${kacis(ig)}</a>` : ''}
      </div>
    </div>
    ${harita ? `<div class="harita"><iframe title="${kacis(v.ad)} harita konumu" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${v.lat},${v.lng}&z=16&hl=tr&output=embed"></iframe></div>` : ''}
  </div>
</section>

<section class="sizin" id="sizin" aria-labelledby="sizinH">
  <div class="w">
    <div>
      <h2 id="sizinH">Bu site ${kacis(v.ad)} için hazır</h2>
      <p>Beğenirseniz birkaç gün içinde ${v.alanadi ? `<b>${kacis(v.alanadi)}</b> adresinde` : 'kendi alan adınızda'} yayında olur: sizin fotoğraflarınız, ürünleriniz ve fiyatlarınızla.</p>
      <div class="btnlar">
        <a class="btn" href="mailto:${CARTE_EPOSTA}?subject=${konu}&body=${govde}">Bu siteyi istiyorum</a>
        <a class="btn ikinci" href="https://ig.me/m/${CARTE_IG}" rel="noopener">Instagram'dan yazın</a>
      </div>
      <a class="ret" href="mailto:${CARTE_EPOSTA}?subject=${iptal}&body=${metinIptal}">İlgilenmiyorum, önizlemeyi kaldırın</a>
    </div>
    <ul class="dahil">
      <li><b>Alan adı ve yayın</b><span>${v.alanadi ? kacis(v.alanadi) + ' ya da sizin seçtiğiniz ad' : 'Sizin seçtiğiniz ad'}, güvenli bağlantıyla</span></li>
      <li><b>Karekodlu dijital menü</b><span>Fotoğraf, içerik, alerjen ve dört dil</span></li>
      <li><b>Fiyatları siz güncellersiniz</b><span>Telefondan, menüye anında yansır</span></li>
      <li><b>Harita, telefon ve Instagram</b><span>Misafir tek dokunuşla yol tarifi alır ya da arar</span></li>
    </ul>
  </div>
</section>
</main>

<footer><div class="w"><span>${kacis(v.ad)}${v.adres ? ' · ' + kacis(v.adres) : ''}</span><span>Önizleme ${kacis(bitis)} tarihine kadar yayında · Carte Menü Sistemleri</span></div></footer>

<script>
(function(){
  var H=${JSON.stringify(hafta)};
  var G=${JSON.stringify(GUNLER)};
  function dk(s){var p=s.split(':');return +p[0]*60+ +p[1]}
  function n(s){return s.replace(':','.')}
  var parca=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
  var gunK={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6},g=0,su=0;
  parca.forEach(function(x){if(x.type==='weekday')g=gunK[x.value];if(x.type==='hour')su+= +x.value*60;if(x.type==='minute')su+= +x.value});
  var li=document.querySelector('.hafta li[data-gun="'+g+'"]');if(li)li.classList.add('bu');
  var kutu=document.getElementById('durum');if(!kutu)return;
  var bug=H[g];
  document.getElementById('bugunAd').textContent='Bugün, '+G[g];
  document.getElementById('bugunSaat').textContent=bug===null?'—':bug.length===0?'Kapalı':bug.map(function(r){return n(r[0])+' – '+n(r[1]==='24:00'?'00:00':r[1])}).join(', ');
  function acikMi(gun,dakika,dun){var a=H[gun];if(!a)return null;for(var i=0;i<a.length;i++){var s=dk(a[i][0]),e=dk(a[i][1]);if(e<=s)e+=1440;var t=dun?dakika+1440:dakika;if(t>=s&&t<e)return a[i][1]}return null}
  var kapanis=acikMi(g,su,false)||acikMi((g+6)%7,su,true);
  var yazi=kutu.querySelector('span');
  if(kapanis){yazi.textContent='Şu an açık · Kapanış '+n(kapanis==='24:00'?'00:00':kapanis)}
  else{kutu.classList.add('kapali');var sonraki='';
    if(bug&&bug.length){for(var i=0;i<bug.length;i++){if(dk(bug[i][0])>su){sonraki='Bugün '+n(bug[i][0])+' açılış';break}}}
    if(!sonraki){for(var k=1;k<=7;k++){var d=H[(g+k)%7];if(d&&d.length){sonraki=(k===1?'Yarın ':G[(g+k)%7]+' ')+n(d[0][0])+' açılış';break}}}
    yazi.textContent='Şu an kapalı'+(sonraki?' · '+sonraki:'')}
})();
(function(){
  var yer=document.getElementById('telYer');if(!yer||!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();
    var ic=document.getElementById('telIc'),f=document.createElement('iframe');f.src='/cafe-carte/?tema=acik';f.title='Örnek dijital menü';
    function olc(){var s=ic.clientWidth/390;f.style.transform='scale('+s+')';f.style.height=(ic.clientHeight/s)+'px'}
    yer.replaceWith(f);olc();addEventListener('resize',olc)},{rootMargin:'300px'});
  io.observe(yer);
})();
</script>
</body>
</html>
`;
}

// ---------- komutlar ----------
const [, , ilk, ...geri] = process.argv;
if (!ilk) { console.error('Kullanım: uret.mjs isletme.json  |  uret.mjs sil <kod>...'); process.exit(1); }

if (ilk === 'sil') {
  for (const kod of geri) {
    if (!/^[a-z0-9-]{3,40}$/.test(kod)) { console.error('Geçersiz kod:', kod); continue; }
    const yol = path.join(CIKTI, kod);
    if (fs.existsSync(yol)) { fs.rmSync(yol, { recursive: true }); console.log('silindi', kod); }
    else console.log('yok', kod);
  }
  process.exit(0);
}

const liste = JSON.parse(fs.readFileSync(ilk, 'utf8'));
for (const v of Array.isArray(liste) ? liste : [liste]) {
  if (!v.ad) { console.error('ad eksik, atlandı'); continue; }
  v.kod = v.kod || rastgeleKod();
  const klasor = path.join(CIKTI, v.kod);
  fs.mkdirSync(klasor, { recursive: true });
  fs.writeFileSync(path.join(klasor, 'index.html'), sayfa(v));
  console.log(JSON.stringify({ ad: v.ad, kod: v.kod, link: `https://cartemenusistemleri.com.tr/onizleme/${v.kod}/` }));
}
