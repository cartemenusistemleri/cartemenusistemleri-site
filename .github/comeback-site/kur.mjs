// COMEBACK. tanıtım sitesi kurucusu (index.html = İngilizce, tr/index.html = Türkçe, privacy.html ve terms.html = İngilizce yasal sayfalar)
// Depoda: kaynak .github/comeback-site/src, çıktı comeback-marka/ (görseller ve yazı tipi yalnız çıktı klasöründe durur, kopyalanmaz).
// Kullanım: node kur.mjs            (ALAN=https://comebackglobal.com UYGULAMA=https://cartemenusistemleri.com.tr/comeback/)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const KOK = path.dirname(fileURLToPath(import.meta.url)); const SRC = path.join(KOK, 'src'); const YERINDE = !fs.existsSync(path.join(SRC, 'img'));   // depoda görseller çıktı klasöründe durur
const DIST = process.env.CIKTI || (YERINDE ? path.resolve(KOK, '../../comeback-marka') : path.join(KOK, 'dist'));
const VARLIK = YERINDE ? DIST : SRC;
const ALAN = process.env.ALAN || 'https://comebackglobal.com';
const UYG = process.env.UYGULAMA || 'https://cartemenusistemleri.com.tr/comeback/';
const UC = process.env.UC || '/api/comeback/hesap/bekleme';
const SURUM = process.env.SURUM || '1';
const GIRIS = process.env.GIRIS === 'a' ? 'a' : 'b';
// önizleme kurulumu (yayın için değil): ONIZLEME=1 giriş seçenekleri arasında geçiş çubuğu ekler, formu göndermez, klasör bağlarını dosya adına çevirir;
// ONEK kök öneki (alt klasördeki seçenek ortak dosyaları kökten okur), YALNIZ_HTML=1 yalnız sayfaları yazar
// UZANTI: yayında yasal sayfa bağları uzantısız (Pages uzantısız sunar), önizlemede .html
const ONIZLEME = process.env.ONIZLEME === '1'; const UZANTI = ONIZLEME ? '.html' : ''; const ONEK = process.env.ONEK || ''; const YALNIZ_HTML = process.env.YALNIZ_HTML === '1';   // giriş seçeneği: a = yazı solda, iki telefon · b = ortalı yazı, üç telefon
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// başlığın sonundaki nokta kobalt (marka noktası); nokta yoksa eklenir
const nokta = (s) => esc(String(s).replace(/\.$/, '')) + '<i class="nk">.</i>';
// çok cümleli başlık: her cümle ayrı satır, son nokta kobalt
const cumleler = (s) => { const p = String(s).replace(/\.$/, '').split('. '); return p.map((c, i) => `<span>${esc(c)}${i < p.length - 1 ? '.' : '<i class="nk">.</i>'}</span>`).join(' '); };
const OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const TIK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const DURUM = '<svg viewBox="0 0 87 16" aria-hidden="true"><rect x="0" y="11" width="4" height="4" rx="1.2"/><rect x="6" y="8" width="4" height="7" rx="1.2"/><rect x="12" y="5" width="4" height="10" rx="1.2"/><rect x="18" y="2" width="4" height="13" rx="1.2"/><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M29.4 6.6a11 11 0 0 1 15.2 0"/><path d="M32.6 10a6.6 6.6 0 0 1 8.8 0"/></g><circle cx="37" cy="13.4" r="1.7"/><rect x="54.6" y="2.6" width="26" height="11.8" rx="3.8" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".42"/><rect x="56.6" y="4.6" width="22" height="7.8" rx="2.2"/><rect x="82.3" y="6.3" width="2.1" height="4.4" rx="1" opacity=".5"/></svg>';
const HALKA = '<svg class="halka" viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="190"/><circle cx="500" cy="500" r="330"/><circle cx="500" cy="500" r="470"/></svg>';

// bir yıl, gün gün nokta: şubatta başlar, eylülde üç hafta ara, sonra geri döner (örnek veri; uygulamadaki yıl kartının düzeni)
function yilVerisi() {
  const GUN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; let tohum = 23; const rast = () => (tohum = (tohum * 9301 + 49297) % 233280) / 233280;
  const aylar = []; let g = 0; let hg = 3;                        // 1 Ocak perşembe (pazartesi = 0)
  for (let a = 0; a < 12; a++) { const sira = [];
    for (let i = 1; i <= 31; i++) {
      if (i > GUN[a]) { sira.push({ t: 'y' }); continue; }
      const program = hg === 0 || hg === 1 || hg === 3 || hg === 4; let var_ = program;
      if (a === 0 || (a === 1 && i < 2)) var_ = false;             // henüz başlamadı
      else if (a === 8 && i >= 7 && i <= 27) var_ = false;        // üç hafta ara
      else if (program) var_ = rast() > (a === 6 ? 0.38 : 0.11);  // temmuz daha seyrek
      else var_ = rast() < 0.035;                                  // arada bir fazladan gün
      sira.push({ t: a === 8 && i >= 7 && i <= 27 ? 'bos' : var_ ? 'd' : '', g }); g++; hg = (hg + 1) % 7;
    }
    aylar.push(sira);
  }
  return aylar;
}

const KULLANILAN = new Set();   // yalnız sayfada geçen görseller kopyalanır
function sayfa(t, dil) {
  const tr = dil === 'tr'; const kok = ONEK + (tr ? '../' : '');
  const dilYol = t.dil.otekiYol + (ONIZLEME ? 'index.html' : '');
  const oteki = (tr ? '../' : '') + ONEK + (GIRIS === 'a' ? '' : 'a/') + (tr ? 'tr/' : '') + 'index.html';   // önizlemede öbür giriş seçeneği
  const cubuk = ONIZLEME ? `\n<div class="oniz" role="navigation" aria-label="Önizleme"><span>Önizleme</span>${GIRIS === 'b' ? `<a href="#ust" aria-current="true">Giriş B</a><a href="${oteki}">Giriş A</a>` : `<a href="${oteki}">Giriş B</a><a href="#ust" aria-current="true">Giriş A</a>`}</div>\n<style>.oniz{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:80;display:flex;align-items:center;gap:2px;padding:5px 5px 5px 15px;border-radius:999px;background:rgba(22,22,26,.94);color:#fff;font:700 12.5px/1 var(--font);white-space:nowrap;box-shadow:0 14px 30px -14px rgba(0,0,0,.55)}.oniz span{color:#B9B6AE;margin-right:8px}.oniz a{color:#fff;text-decoration:none;padding:9px 13px;border-radius:999px}.oniz a[aria-current]{background:#fff;color:#16161A}</style>\n<script>document.addEventListener('submit',function(e){var f=e.target,k=f.closest&&f.closest('.liste');if(!k)return;e.preventDefault();e.stopImmediatePropagation();var g=f.querySelector('input'),d=k.querySelector('.liste-durum');if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(g.value.trim())){d.textContent=f.dataset.gecersiz;d.classList.add('hata');g.focus();return}document.querySelectorAll('.liste').forEach(function(x){x.classList.add('tamam');var s=x.querySelector('.liste-durum');s.classList.remove('hata');s.textContent=f.dataset.tamam+' (Önizleme: kayıt gönderilmedi.)'})},true)</script>` : '';
  const kendi = ALAN + (tr ? '/tr/' : '/');
  const gorsel = (ad, w) => { KULLANILAN.add(`${ad}-${dil}-${w}.webp`); return `${kok}img/${ad}-${dil}-${w}.webp`; };
  const resim = (e, i, boyut, onem) => `<img${i === 0 ? ' class="aktif"' : ''} src="${gorsel(e.ad, 804)}" srcset="${gorsel(e.ad, 804)} 804w, ${gorsel(e.ad, 1206)} 1206w" sizes="${boyut}" width="804" height="1748" alt="${esc(e.alt)}" data-ton="${e.ton}"${onem && i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const tel = (ekranlar, { cls = '', boyut = '(max-width:900px) 60vw, 338px', onem = false } = {}) => `<div class="tel${cls ? ' ' + cls : ''}" data-ton="${ekranlar[0].ton}"><div class="tel-govde"><div class="tel-ekran">${ekranlar.map((e, i) => resim(e, i, boyut, onem)).join('')}<i class="tel-ada"></i><div class="tel-durum" aria-hidden="true"><span>${esc(t.tel.saat)}</span>${DURUM}</div><i class="tel-cubuk"></i></div></div><i class="tel-tus s1"></i><i class="tel-tus s2"></i><i class="tel-tus s3"></i><i class="tel-tus s4"></i></div>`;
  const liste = (no, sinif) => `<div class="liste${sinif ? ' ' + sinif : ''}"><form novalidate data-uc="${esc(UC)}" data-kaynak="site-${dil}" data-tamam="${esc(t.form.tamam)}" data-tamam-sira="${esc(t.form.tamamSira)}" data-gecersiz="${esc(t.form.gecersiz)}" data-hata="${esc(t.form.hata)}" data-cok="${esc(t.form.cok)}"><label class="gizli" for="eposta-${no}">${esc(t.form.etiket)}</label><input id="eposta-${no}" name="eposta" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${esc(t.form.yer)}" required><button class="btn btn-m" type="submit">${esc(t.eylem)}${OK}</button></form><p class="liste-durum" role="status" aria-live="polite"></p><p class="liste-not">${esc(t.form.not)} <a href="${tr ? UYG + 'gizlilik.html' : kok + 'privacy' + UZANTI}">${esc(t.form.gizlilik)}</a></p></div>`;
  const kelime = (s) => s.split(' ').map((k) => `<span class="k">${esc(k).replace('COMEBACK.', 'COMEBACK<i class="nk">.</i>')}</span>`).join(' ');
  const yil = yilVerisi();
  const NAV = [['app', t.nav.uyg], ['coach', t.nav.koc], ['weeks', t.nav.hafta], ['grind', t.nav.grind], ['pricing', t.nav.fiyat], ['questions', t.nav.soru]];
  const plan = (p, sinif) => `<div class="kutu plan${sinif}"><h3 class="plan-ad">${esc(p.ad)}</h3><p class="plan-tutar">${esc(p.tutar)}${p.ek ? `<small>${esc(p.ek)}</small>` : ''}</p><p class="plan-alt">${esc(p.alt)}</p><ul>${p.madde.map((m) => `<li>${TIK}<span>${esc(m)}</span></li>`).join('')}</ul></div>`;

  return `<!DOCTYPE html>
<html lang="${t.kod}" data-type="software">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ONIZLEME ? 'COMEBACK. site önizlemesi' : esc(t.baslik)}</title>
<meta name="description" content="${esc(t.aciklama)}">
<meta name="page-type" content="software">
<meta name="site-kind" content="software">
<meta name="theme-color" content="#ECECE8">
<link rel="canonical" href="${kendi}">
<link rel="alternate" hreflang="en" href="${ALAN}/">
<link rel="alternate" hreflang="tr" href="${ALAN}/tr/">
<link rel="alternate" hreflang="x-default" href="${ALAN}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="COMEBACK.">
<meta property="og:locale" content="${t.bolge}">
<meta property="og:url" content="${kendi}">
<meta property="og:title" content="${esc(t.baslik)}">
<meta property="og:description" content="${esc(t.aciklama)}">
<meta property="og:image" content="${ALAN}/paylasim${tr ? '-tr' : ''}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${kok}favicon-32.png?v=2" sizes="32x32" type="image/png">
<link rel="icon" href="${kok}favicon-192.png?v=2" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${kok}apple-touch-icon.png?v=2">
<link rel="preload" href="${kok}font/sg-latin.woff2" as="font" type="font/woff2" crossorigin>${tr ? `\n<link rel="preload" href="${kok}font/sg-latin-ext.woff2" as="font" type="font/woff2" crossorigin>` : ''}
<link rel="stylesheet" href="${kok}site.css${ONIZLEME ? '' : '?v=' + SURUM}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="atla" href="#icerik">${esc(t.atla)}</a>
<header class="ust"><nav class="ust-ic" aria-label="${esc(t.nav.etiket)}">
<a class="marka" href="#ust" aria-label="COMEBACK.">COMEBACK<i class="nk">.</i></a>
<div class="ust-bag">${NAV.map((n) => `<a href="#${n[0]}">${esc(n[1])}</a>`).join('')}${t.nav.girisUstte ? `<a class="giris-bag" href="${UYG}">${esc(t.nav.giris)}</a>` : ''}</div>
<div class="dil"><span aria-current="true">${t.dil.bu}</span><a href="${dilYol}" hreflang="${t.dil.otekiKod}" lang="${t.dil.otekiKod}" aria-label="${t.dil.oteki}, ${esc(t.dil.otekiAd)}">${t.dil.oteki}</a></div>
<a class="btn btn-k" href="#join">${esc(t.eylem)}</a>
</nav></header>

<main id="icerik">
<section class="giris${GIRIS === 'b' ? ' giris-b' : ''}" id="ust" aria-labelledby="giris-b"><div class="giris-panel kobalt"><div class="sar giris-ic">
<div class="giris-yazi">
<h1 class="kilit" id="giris-b"><span class="kilit-make">${esc(t.giris.b1)}</span> <span class="kilit-cb">${esc(t.giris.b2)}<i class="nk">.</i></span></h1>
<p class="g">${esc(t.giris.g)}</p>
${liste(1)}
<p class="olgu">${esc(t.giris.olgu)}</p>
</div>
<div class="giris-tel">${HALKA}
${GIRIS === 'b' ? `${tel([{ ad: 'odak', ton: 'koyu', alt: t.giris.telB }], { cls: 'b', boyut: '(max-width:900px) 46vw, 270px', onem: true })}
${tel([{ ad: 'bugun', ton: 'acik', alt: t.giris.telA }], { cls: 'a', boyut: '(max-width:900px) 56vw, 306px', onem: true })}
${tel([{ ad: 'ilerleme', ton: 'acik', alt: t.giris.telC }], { cls: 'c', boyut: '(max-width:900px) 46vw, 270px', onem: true })}` : `${tel([{ ad: 'bugun', ton: 'acik', alt: t.giris.telA }], { cls: 'a', onem: true })}
${tel([{ ad: 'odak', ton: 'koyu', alt: t.giris.telB }], { cls: 'b', boyut: '(max-width:900px) 54vw, 304px', onem: true })}`}
</div>
</div></div></section>

<section class="soz" aria-labelledby="soz-b"><div class="sar"><div class="soz-metin"><h2 id="soz-b">${kelime(t.soz.b)}</h2> <p>${kelime(t.soz.m)}</p></div></div></section>

<section class="tur" id="app" style="--adim:${t.tur.adim.length}" aria-labelledby="tur-b"><div class="tur-yapis"><div class="sar tur-izgara">
<div class="tur-metin">
<h2 class="b2" id="tur-b">${nokta(t.tur.b)}</h2>
<ol class="tur-liste">${t.tur.adim.map((a, i) => `<li${i === 0 ? ' class="aktif"' : ''}><h3 class="b3"><button type="button" aria-expanded="${i === 0}" aria-controls="adim-${i}">${esc(a.b)}.</button></h3><div class="tur-acilir" id="adim-${i}"><div><p>${esc(a.m)}</p></div></div></li>`).join('')}</ol>
</div>
<div class="tur-sahne"><span class="zil" aria-hidden="true"><i></i><i></i><i></i></span>${tel(t.tur.adim.map((a) => ({ ad: a.ekran, ton: a.ton, alt: a.alt })), { boyut: '(max-width:900px) 56vw, 322px' })}</div>
</div></div></section>

<section class="bolum" id="coach" aria-labelledby="koc-b"><div class="sar"><div class="ikili">
<div class="kutu koc-kutu">
<h2 class="b2" id="koc-b">${nokta(t.koc.b)}</h2>
<p class="g">${esc(t.koc.m)}</p>
<div class="sohbet">${t.koc.sohbet.map((s, i) => `<p class="balon ${s.kim}" style="--s:${i}"><span class="gizli">${esc(s.kim === 'ben' ? t.koc.sen : t.koc.kocAd)}: </span>${esc(s.m)}</p>`).join('')}<p class="koc-not">${esc(t.koc.not)}</p></div>
</div>
<div class="kutu kobalt yemek-kutu">
<h3 class="b2">${nokta(t.koc.yb)}</h3>
<p class="g">${esc(t.koc.ym)}</p>
<div class="tel-sar">${tel([{ ad: 'beslenme', ton: 'acik', alt: t.koc.yalt }], { boyut: '(max-width:900px) 66vw, 300px' })}</div>
</div>
</div></div></section>

<section class="bolum" id="weeks" aria-labelledby="hafta-b"><div class="sar"><div class="kutu hafta-kutu">
<div class="hafta-ust">
<h2 class="b2" id="hafta-b">${cumleler(t.hafta.b)}</h2>
<p class="g">${esc(t.hafta.m)}</p>
</div>
<div class="yil" role="img" aria-label="${esc(t.hafta.alt)}">${yil.map((sira, a) => `<span class="yil-ay" aria-hidden="true">${esc(t.hafta.ay[a])}</span><span class="yil-sira" aria-hidden="true">${sira.map((x) => (x.t === 'd' ? `<i class="d" style="--g:${x.g}"></i>` : `<i${x.t ? ` class="${x.t}"` : ''}></i>`)).join('')}${a === 8 ? `<b class="yil-not" style="left:${(600 / 31).toFixed(2)}%;width:${(2100 / 31).toFixed(2)}%">${esc(t.hafta.ara)}</b>` : ''}</span>`).join('')}</div>
<ul class="ozellik">${t.hafta.ozellik.map((o) => `<li><b>${esc(o.b)}.</b><span>${esc(o.m)}</span></li>`).join('')}</ul>
</div></div></section>

<section class="bolum" id="grind" aria-labelledby="grind-b"><div class="sar"><div class="kutu grind-kutu">
<div class="grind-yazi">
<h2 class="b2" id="grind-b">${nokta(t.grind.b)}</h2>
<p class="g">${esc(t.grind.m)}</p>
<ul class="satirlar">${t.grind.satir.map((s) => `<li><b>${esc(s.b)}</b><span>${esc(s.m)}</span></li>`).join('')}</ul>
</div>
<div class="grind-tel">
${tel([{ ad: 'grind', ton: 'acik', alt: t.grind.telA }], { boyut: '(max-width:900px) 44vw, 292px' })}
${tel([{ ad: 'profil', ton: 'acik', alt: t.grind.telB }], { boyut: '(max-width:900px) 44vw, 292px' })}
<span class="saygi" aria-hidden="true">${esc(t.grind.saygi)}<i class="nk">.</i></span>
</div>
</div></div></section>

<section class="bolum" id="pricing" aria-labelledby="fiyat-b"><div class="sar">
<h2 class="b2" id="fiyat-b">${nokta(t.fiyat.b)}</h2>
<div class="fiyat-izgara">${plan(t.fiyat.ucretsiz, '')}${plan(t.fiyat.premium, ' kobalt')}</div>
<p class="fiyat-not">${esc(t.fiyat.not)}</p>
</div></section>

<section class="bolum" id="questions" aria-labelledby="soru-b"><div class="sar soru-izgara">
<h2 class="b2" id="soru-b">${nokta(t.soru.b)}</h2>
<ul class="sss">${t.soru.liste.map((s, i) => `<li><h3><button type="button" id="soru-${i}" aria-expanded="false" aria-controls="cevap-${i}">${esc(s.s)}<i aria-hidden="true"></i></button></h3><div class="sss-cvp" id="cevap-${i}" role="region" aria-labelledby="soru-${i}"><div><p>${esc(s.c)}</p></div></div></li>`).join('')}</ul>
</div></section>
</main>

<footer>
<section class="kapanis" id="join" aria-labelledby="kapanis-b"><div class="kapanis-panel kobalt">${HALKA}<div class="kapanis-ic">
<h2 class="b1" id="kapanis-b">${nokta(t.kapanis.b)}</h2>
<p class="g">${esc(t.kapanis.m)}</p>
${liste(2)}
</div></div></section>
<div class="alt"><div class="sar alt-ic">
<a class="marka" href="#ust" aria-label="COMEBACK.">COMEBACK<i class="nk">.</i></a>
<nav class="alt-bag" aria-label="${esc(t.alt.etiket)}"><a href="${tr ? UYG + 'gizlilik.html' : kok + 'privacy' + UZANTI}">${esc(t.alt.gizlilik)}</a><a href="${tr ? UYG + 'kosullar.html' : kok + 'terms' + UZANTI}">${esc(t.alt.kosul)}</a><a href="${UYG}hesap-sil.html">${esc(t.alt.sil)}</a><a href="${UYG}">${esc(t.nav.giris)}</a><a href="${esc(t.alt.instaYol)}" rel="noopener">${esc(t.alt.insta)}</a><a href="mailto:${esc(t.alt.eposta)}">${esc(t.alt.iletisim)}</a></nav>
<p class="alt-hak">${esc(t.alt.hak)}</p>
</div></div>
</footer>
<script src="${kok}site.js${ONIZLEME ? '' : '?v=' + SURUM}" defer></script>${cubuk}
</body>
</html>
`;
}

// ---- yasal sayfalar (yalnız İngilizce; Türkçe asıl metinler uygulamada: comeback/gizlilik.html, comeback/kosullar.html) ----
const YASAL = [
  { dosya: 'privacy', kaynak: 'privacy.en.html', baslik: 'Privacy notice', ust: 'Under the Turkish Personal Data Protection Law no. 6698 (KVKK) · Last updated 3 December 2026', asil: 'gizlilik.html', aciklama: 'How COMEBACK. processes your personal data: what is stored, why, who sees it and how to delete it.' },
  { dosya: 'terms', kaynak: 'terms.en.html', baslik: 'Terms of use', ust: 'Last updated 26 November 2026 · Closed beta', asil: 'kosullar.html', aciklama: 'The terms for using COMEBACK.: who can use it, the health notice, community rules, trainers and your rights.' }
];
function yasalSayfa(y, t) {
  const govde = fs.readFileSync(path.join(SRC, 'yasal', y.kaynak), 'utf8').replace(/<!--[\s\S]*?-->\s*/, '').replace(/%SIL%/g, UYG + 'hesap-sil.html').replace(/%GIZLILIK%/g, 'privacy' + UZANTI);
  const ev = ONIZLEME ? 'index.html' : './';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(y.baslik)} · COMEBACK.</title>
<meta name="description" content="${esc(y.aciklama)}">
<meta name="theme-color" content="#ECECE8">
<link rel="canonical" href="${ALAN}/${y.dosya}">
<link rel="icon" href="favicon-32.png?v=2" sizes="32x32" type="image/png">
<link rel="icon" href="favicon-192.png?v=2" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png?v=2">
<link rel="preload" href="font/sg-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css${ONIZLEME ? '' : '?v=' + SURUM}">
</head>
<body class="yasal-govde">
<a class="atla" href="#icerik">${esc(t.atla)}</a>
<header class="ust"><nav class="ust-ic" aria-label="${esc(t.nav.etiket)}">
<a class="marka" href="${ev}" aria-label="COMEBACK. home">COMEBACK<i class="nk">.</i></a>
<a class="btn btn-k" href="${ev}#join">${esc(t.eylem)}</a>
</nav></header>
<main id="icerik" class="sar yasal">
<a class="yasal-geri" href="${ev}">${OK}<span>Back to the site</span></a>
<h1>${esc(y.baslik)}<i class="nk">.</i></h1>
<p class="yasal-ust">${esc(y.ust)}</p>
<p class="yasal-not">This is an English translation of the Turkish text. If the two differ, the Turkish text applies. <a href="${UYG}${y.asil}" hreflang="tr">Read it in Turkish</a></p>
${govde}
</main>
<footer><div class="alt"><div class="sar alt-ic">
<a class="marka" href="${ev}" aria-label="COMEBACK. home">COMEBACK<i class="nk">.</i></a>
<nav class="alt-bag" aria-label="${esc(t.alt.etiket)}"><a href="privacy${UZANTI}"${y.dosya === 'privacy' ? ' aria-current="page"' : ''}>${esc(t.alt.gizlilik)}</a><a href="terms${UZANTI}"${y.dosya === 'terms' ? ' aria-current="page"' : ''}>${esc(t.alt.kosul)}</a><a href="${UYG}hesap-sil.html">${esc(t.alt.sil)}</a><a href="${esc(t.alt.instaYol)}" rel="noopener">${esc(t.alt.insta)}</a><a href="mailto:${esc(t.alt.eposta)}">${esc(t.alt.iletisim)}</a></nav>
<p class="alt-hak">${esc(t.alt.hak)}</p>
</div></div></footer>
</body>
</html>
`;
}

fs.mkdirSync(path.join(DIST, 'tr'), { recursive: true });
for (const dil of ['en', 'tr']) {
  const t = JSON.parse(fs.readFileSync(path.join(SRC, 'dil', dil + '.json'), 'utf8'));
  fs.writeFileSync(path.join(DIST, dil === 'tr' ? 'tr/index.html' : 'index.html'), sayfa(t, dil));
}
if (GIRIS === 'b' && !ONEK) { const t = JSON.parse(fs.readFileSync(path.join(SRC, 'dil', 'en.json'), 'utf8')); for (const y of YASAL) fs.writeFileSync(path.join(DIST, y.dosya + '.html'), yasalSayfa(y, t)); }
if (!YALNIZ_HTML) for (const f of ['site.css', 'site.js', 'favicon-32.png', 'favicon-192.png', 'apple-touch-icon.png', 'paylasim.jpg', 'paylasim-tr.jpg']) if (f.startsWith('site.') || !YERINDE) if (fs.existsSync(path.join(SRC, f)) && !(ONIZLEME && f.startsWith('paylasim'))) fs.copyFileSync(path.join(SRC, f), path.join(DIST, f));
if (!YALNIZ_HTML && !ONIZLEME) fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ALAN}/sitemap.xml\n`);
if (!YALNIZ_HTML && !ONIZLEME) fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${['/', '/tr/'].map((u) => `<url><loc>${ALAN}${u}</loc><xhtml:link rel="alternate" hreflang="en" href="${ALAN}/"/><xhtml:link rel="alternate" hreflang="tr" href="${ALAN}/tr/"/></url>`).join('\n')}\n${YASAL.map((y) => `<url><loc>${ALAN}/${y.dosya}</loc></url>`).join('\n')}\n</urlset>\n`);
if (!YALNIZ_HTML && !YERINDE) fs.rmSync(path.join(DIST, 'img'), { recursive: true, force: true });
if (!YALNIZ_HTML && !YERINDE) for (const k of ['font', 'img']) { fs.mkdirSync(path.join(DIST, k), { recursive: true }); for (const f of fs.readdirSync(path.join(SRC, k))) { if (k === 'img' && !KULLANILAN.has(f)) continue; fs.copyFileSync(path.join(SRC, k, f), path.join(DIST, k, f)); } }
for (const f of KULLANILAN) if (!fs.existsSync(path.join(VARLIK, 'img', f))) throw new Error('görsel yok: ' + f);
console.log('kuruldu →', DIST);
