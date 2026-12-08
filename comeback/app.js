/* COMEBACK. — web uygulaması (1. aşama: veriler bu cihazda saklanır) */
(function () {
  'use strict';

  const D = window.CB_DATA;
  const K = window.CB_KUTUPHANE, M = window.CB_MOTOR;
  // Hareket kütüphanesi: eski kayıtlardaki hareketler (D.HAREKET) korunur, yenileri kütüphaneden gelir
  Object.keys(K.HAREKET).forEach((id) => {
    const h = K.HAREKET[id];
    D.HAREKET[id] = Object.assign({}, h, { kas: h.birincil.map((m) => K.KAS[m]).join(', '), bolge: M.bolgeOf(h.kalip) });
  });
  const BLOK = { guc: 'Güç ve sürat', ana: 'Ana hareket', yard: 'Yardımcı', izo: 'İzolasyon', core: 'Karın', vurgu: 'Spora özel', odak: 'Odak', onleme: 'Sakatlık önleme', kardiyo: 'Kardiyo' };
  const BIRIM = { tekrar: 'Tekrar', sn: 'Sn', dk: 'Dk', m: 'Metre' };
  const birimOf = (x) => x.birim || (x.sure ? (x.id === 'bike' ? 'dk' : 'sn') : 'tekrar');
  const ANAHTAR = 'comeback:v1';
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');

  /* ---------- yardımcılar ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sayi = (n, d) => Number(n || 0).toLocaleString('tr-TR', { maximumFractionDigits: d || 0 });
  const oku = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : NaN; };
  const tarihKey = (dt) => { const d = dt || new Date(); const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
  const haftaGunu = (dt) => ((dt || new Date()).getDay() + 6) % 7;
  const GUN_AD = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const GUN_KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const tarihYazi = (dt) => { const d = dt || new Date(); return GUN_AD[haftaGunu(d)] + ', ' + d.getDate() + ' ' + AY[d.getMonth()]; };
  const saat = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + '.' + String(d.getMinutes()).padStart(2, '0'); };
  const kimlik = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const IK = {
    degis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    geri: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    kapat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    tik: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    kamera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    ara: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    barkod: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6v12M7 6v12M10 6v12M14 6v12M16 6v12M20 6v12"/></svg>',
    arti: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
  };

  let toastZaman;
  // sınır kartı: güvenlik sınırına takılınca ne zaman yenileneceğini söyler (sunucu 429 + sinir bilgisi)
  let sinirSus = 0;
  function sinirGoster(j) {
    const sn = j.sinir || {}; const kalan = Math.max(60000, (sn.yenilenme || Date.now()) - Date.now());
    const sure = kalan < 3600000 ? Math.ceil(kalan / 60000) + ' dakika' : Math.ceil(kalan / 3600000) + ' saat';
    const saat = new Date(sn.yenilenme || Date.now()).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const pencere = sn.pencere >= 86400 ? 'günlük' : sn.pencere >= 3600 ? 'saatlik' : Math.round((sn.pencere || 900) / 60) + ' dakikalık';
    let el = document.getElementById('sinirKart'); if (el) el.remove();
    el = document.createElement('div'); el.id = 'sinirKart'; el.className = 'sinir-kart';
    el.innerHTML = '<div class="od-perde" data-act="sinir-kapat"></div><div class="od-sayfa sinir-sayfa" role="alertdialog" aria-modal="true" aria-labelledby="sinirB"><span class="od-tutamak" aria-hidden="true"></span>' +
      '<b class="sinir-b" id="sinirB">' + (sn.pencere >= 86400 ? 'Bugünlük bu kadar' : 'Biraz bekle') + '<span class="nokta">.</span></b>' +
      '<span class="sinir-m">' + esc(j.hata || 'Sınırına ulaştın.') + '</span>' +
      '<div class="sinir-kutu"><span>Güvenlik nedeniyle ' + pencere + ' sınırın <b class="num">' + (sn.limit || '') + '</b>.</span><span><b class="num">' + sure + '</b> sonra yenilenir (saat <b class="num">' + saat + '</b>).</span></div>' +
      '<button class="btn ana buyuk-btn" data-act="sinir-kapat">Tamam</button></div>';
    document.body.appendChild(el); sinirSus = Date.now() + 1500;
    const b = el.querySelector('.btn'); if (b) b.focus();
  }
  /* yapay zekâ izni (Apple 5.1.2): veriler Anthropic'e gitmeden önce bir kez açık izin; Hesap ayarından geri alınır */
  let aiSoru = null;
  function aiOnaySor() {
    if (aiSoru) return aiSoru;
    aiSoru = new Promise((coz) => {
      let el = document.getElementById('aiOnayKart'); if (el) el.remove();
      el = document.createElement('div'); el.id = 'aiOnayKart'; el.className = 'sinir-kart';
      el.innerHTML = '<div class="od-perde" data-ai="hayir"></div><div class="od-sayfa sinir-sayfa" role="alertdialog" aria-modal="true" aria-labelledby="aiOnayB"><span class="od-tutamak" aria-hidden="true"></span>' +
        '<b class="sinir-b" id="aiOnayB">Yapay zekâ izni<span class="nokta">.</span></b>' +
        '<span class="sinir-m">Koç, fotoğrafla kalori, program kurma ve yorum özellikleri <b>Anthropic</b>’in <b>Claude</b> yapay zekâsıyla çalışır. Kullandığında cevabı hazırlamak için şunlar Anthropic’e (ABD) gönderilir:</span>' +
        '<div class="sinir-kutu"><span>• Yazdığın mesaj ya da yemek fotoğrafın</span><span>• Yaş, cinsiyet, boy, kilo, hedef ve sakatlık bölgelerin</span><span>• Programın, son antrenmanların ve günlük kalori özetin</span></div>' +
        '<span class="sinir-m" style="font-size:14px">Yalnızca cevap üretmek için kullanılır; reklam için kullanılmaz, satılmaz. İznini Menü → Hesap ve veriler’den istediğin zaman geri alabilirsin. <a href="gizlilik.html" target="_blank" rel="noopener" style="color:var(--kobalt-yazi)">Gizlilik</a></span>' +
        '<button class="btn ana buyuk-btn" data-ai="evet">İzin veriyorum</button><button class="metin-btn" data-ai="hayir" style="align-self:center">Şimdi değil</button></div>';
      document.body.appendChild(el);
      el.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-ai]'); if (!b) return;
        if (b.dataset.ai === 'evet') {
          b.disabled = true;
          const r = await istek('ai-onay', 'POST', { onay: true }).catch(() => ({ ok: false }));
          if (!r.ok) { b.disabled = false; toast('Kaydedilemedi. Bağlantını kontrol et.'); return; }
          if (hesap) hesap.aiOnay = true; kartKapat(el); coz(true);
        } else { kartKapat(el); coz(false); }
      });
      const b0 = el.querySelector('.btn'); if (b0) b0.focus();
    }).then((v) => { aiSoru = null; return v; });
    return aiSoru;
  }
  const aiRed = () => new Response(JSON.stringify({ hata: 'Yapay zekâ özellikleri için izin gerekiyor. Menü → Hesap ve veriler’den açabilirsin.', aiOnay: false }), { status: 403, headers: { 'content-type': 'application/json' } });
  (function () { // bütün COMEBACK API isteklerinde 429 + sinir gelirse kartı göster
    const asil = window.fetch.bind(window);
    window.fetch = async function (u, o) {
      const aiYol = /\/api\/comeback\/(koc|foto)(\?|$)/.test(String(u && u.url || u));
      if (aiYol && hesap && !hesap.aiOnay && !(await aiOnaySor())) return aiRed();
      let r = await asil(u, o);
      if (aiYol && r.status === 403) { const j0 = await r.clone().json().catch(() => ({})); if (j0.aiOnay === false) { if (hesap) hesap.aiOnay = false; if (!(await aiOnaySor())) return aiRed(); r = await asil(u, o); } }
      try { if (r.status === 429 && String(u && u.url || u).indexOf('/api/comeback/') >= 0) { r.clone().json().then((j) => { if (j && j.sinir) sinirGoster(j); }).catch(() => {}); } } catch (e) { /* yok */ }
      return r;
    };
  })();
  function toast(m) {
    if (Date.now() < sinirSus) return;
    if (window.cbCam && window.cbCam.toast) { window.cbCam.toast(String(m)); return; } // cam bildirimi, altta (cam/)
    const t = document.getElementById('toast');
    t.textContent = m; t.classList.remove('geri', 'cik'); toastGoster(t);
    clearTimeout(toastZaman); toastZaman = setTimeout(() => toastGizle(t), Math.min(6500, Math.max(2800, String(m).length * 60)));
    if (!t.dataset.dok) { t.dataset.dok = '1'; t.addEventListener('click', (e) => { if (e.target.closest('.toast-geri')) return; clearTimeout(toastZaman); toastGizle(t); }); }
  }
  // bildirim alttan çıkar (üstten kayan bildirim yok); klavye açıksa klavyenin üstünde durur
  function toastGoster(t) { setTimeout(() => toastYer(t), 0); }   // bir tur bekler: aynı anda kapanan alt sayfaya göre konum almasın
  function toastYer(t) {
    const od = document.body.classList.contains('odak-tam'); const nv = document.getElementById('nav'); const genis = window.innerWidth >= 1024;
    const taban = genis ? 24 : od ? 152 : (nv && nv.hidden) ? 24 : document.body.classList.contains('canli-var') ? 138 : 84;
    let klavye = 0; try { const vv = window.visualViewport; if (vv) klavye = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); } catch (e) { /* yok */ }
    // kısa alt sayfa açıksa bildirim sayfanın üst kenarının üstünde durur; sayfa ekranın üst yarısına uzanıyorsa altta kalır (bildirim üstte çıkmaz)
    let sayfaUst = 0; const sy = document.querySelector('#app .od-sayfa'); if (sy && !genis) { const r = sy.getBoundingClientRect(); if (r.top > window.innerHeight * 0.5 && r.top < window.innerHeight - 60) sayfaUst = Math.round(window.innerHeight - r.top + 12); }
    t.style.bottom = klavye > 80 ? (klavye + 12) + 'px' : sayfaUst ? sayfaUst + 'px' : 'calc(' + taban + 'px + env(safe-area-inset-bottom,0px))';
    t.hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  }
  function toastGizle(t) {
    if (t.hidden) return; t.classList.add('cik');
    setTimeout(() => { if (t.classList.contains('cik')) { t.hidden = true; t.classList.remove('cik'); } }, 200);
  }
  // silmeden önce sorma; sil, 5 saniye "Geri al" göster
  function geriAl(m, geri) {
    if (window.cbCam && window.cbCam.toast) { window.cbCam.toast(String(m), { label: 'Geri al', onAction: () => { geri(); kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); } }); return; }
    const t = document.getElementById('toast');
    t.textContent = m; const b = document.createElement('button'); b.type = 'button'; b.className = 'toast-geri'; b.textContent = 'Geri al';
    b.onclick = () => { clearTimeout(toastZaman); toastGizle(t); geri(); kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); };
    t.appendChild(b); t.classList.remove('cik'); t.classList.add('geri'); toastGoster(t);
    clearTimeout(toastZaman); toastZaman = setTimeout(() => toastGizle(t), 5000);
  }

  /* ---------- veri ---------- */
  function bos() { return { v: 1, profil: null, hedef: null, program: null, gunluk: {}, son: {}, rekor: {}, kilo: [], seans: null }; }
  function yukle() {
    try { const v = JSON.parse(localStorage.getItem(ANAHTAR)); if (v && v.v === 1) return Object.assign(bos(), v); } catch (e) { /* depolama kapalı */ }
    return bos();
  }
  let S = yukle();
  let kayitZaman;
  function kaydet(hemen) {
    clearTimeout(kayitZaman);
    S.guncelleme = Date.now();
    const yaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* depolama kapalı; hesapla eşitleniyor */ } senkronPlanla(); try { if (hatAcikMi()) hatPlanla(); } catch (e) { /* henüz hazır değil */ } };
    if (hemen) yaz(); else kayitZaman = setTimeout(() => { kayitZaman = null; yaz(); }, 300);
  }
  // uygulama arka plana atılır, kapanır ya da telefon kilitlenirse bekleyen kaydı hemen yaz (antrenman ortasında veri kaybolmasın)
  const kayitBosalt = () => { if (kayitZaman) { clearTimeout(kayitZaman); kayitZaman = null; try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* yok */ } } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') kayitBosalt(); });
  window.addEventListener('pagehide', kayitBosalt);
  window.addEventListener('freeze', kayitBosalt);

  /* ---------- hesap ve eşitleme ---------- */
  let hesap = null;        // { id, ad, eposta, rol }
  let cevrimdisi = false;  // sunucuya ulaşılamazsa cihazda devam
  const API = '/api/comeback/hesap/';
  async function istek(yol, yontem, veri) {
    const r = await fetch(API + yol, { method: yontem || 'GET', credentials: 'same-origin', headers: veri ? { 'content-type': 'application/json' } : {}, body: veri ? JSON.stringify(veri) : undefined });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok, durum: r.status, j };
  }
  /* ---------- antrenman geçmişi: set set kayıt ----------
     Cihaz son 120 günü ayrı bir anahtarda tutar (ana veriyi şişirmez); hepsi sunucuda (hesap/gecmis) saklanır.
     Gönderilemeyen günler "bek" listesinde bekler, bağlantı gelince gider. */
  const GKEY = 'comeback:gecmis'; let G = null; let gGonderiyor = false; const gUzak = {};
  function gOku() {
    if (G) return G;
    try { G = JSON.parse(localStorage.getItem(GKEY) || 'null'); } catch (e) { G = null; }
    if (!G || typeof G !== 'object') G = {}; G.gun = G.gun || {}; G.bek = G.bek || []; return G;
  }
  function gYaz() {
    const g = gOku(); const sinirT = tarihKey(new Date(Date.now() - 120 * 864e5));
    Object.keys(g.gun).forEach((k) => { if (k < sinirT && g.bek.indexOf(k) < 0) delete g.gun[k]; });
    try { localStorage.setItem(GKEY, JSON.stringify(g)); } catch (e) { /* depolama dolu ya da kapalı */ }
  }
  async function gecmisGonder() {
    if (!hesap || gGonderiyor || navigator.onLine === false) return; const g = gOku(); if (!g.bek.length) return;
    gGonderiyor = true;
    for (const t of g.bek.slice()) {
      try { const r = await istek('gecmis', 'PUT', { tarih: t, seanslar: g.gun[t] || [] }); if (r.ok || r.durum === 400 || r.durum === 413) g.bek = g.bek.filter((x) => x !== t); else break; } catch (e) { break; }
    }
    gYaz(); gGonderiyor = false;
  }
  // hata takibi: aynı hata oturumda bir kez, en fazla 10 kayıt
  const SURUM = '14'; const gonderilenHata = new Set();
  function hataBildir(mesaj, yer) {
    try {
      const anahtar = String(mesaj).slice(0, 200) + '|' + String(yer || '').slice(0, 120);
      if (gonderilenHata.has(anahtar) || gonderilenHata.size >= 10) return; gonderilenHata.add(anahtar);
      const govde = JSON.stringify({ mesaj: String(mesaj).slice(0, 500), yer: String(yer || '').slice(0, 300), ekran: (location.hash || '#/').slice(0, 60), surum: SURUM });
      fetch(API + 'hata', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: govde, keepalive: true }).catch(() => {});
    } catch (e) { /* sessiz */ }
  }
  // afiş QR'ı ya da davet bağlantısıyla gelenin kaynağı (basla.html yazar); başvuruda "Bizi nereden duydun?" hazır gelir
  const kaynakOn = () => { try { return sessionStorage.getItem('cb-kaynak') || ''; } catch (e) { return ''; } };
  function olay(ad) { try { if (hesap) fetch(API + 'olay', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ olay: ad }), keepalive: true }).catch(() => {}); } catch (e) { /* sessiz */ } }
  window.addEventListener('error', (e) => { if (e.message) hataBildir(e.message, (e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno); });
  window.addEventListener('unhandledrejection', (e) => { const r = e.reason || {}; hataBildir('Promise: ' + (r.message || String(r)), (r.stack || '').split('\n')[1] || ''); });
  let senkronZaman = null; let senkronda = false;
  function senkronPlanla() {
    if (!hesap) return;
    clearTimeout(senkronZaman); senkronZaman = setTimeout(senkronGonder, 1200);
  }
  async function senkronGonder() {
    if (!hesap || senkronda) return;
    senkronda = true;
    try { const r = await istek('veri', 'PUT', { json: JSON.stringify(Object.assign({}, S, { seans: S.seans })), guncelleme: S.guncelleme || Date.now() }); if (r.ok && r.j.uyelik) uyelikGuncelle(r.j.uyelik); } catch (e) { /* sonra tekrar */ }
    senkronda = false;
  }
  // Sunucudaki veri ile cihazdakini birleştir: yeni olan kazanır; sunucu boşsa cihazdaki gönderilir
  async function veriCek() {
    const r = await istek('veri');
    if (!r.ok) return;
    const sunucu = r.j.json ? (() => { try { return JSON.parse(r.j.json); } catch (e) { return null; } })() : null;
    if (sunucu && sunucu.v === 1 && (!S.profil || (r.j.guncelleme || 0) > (S.guncelleme || 0))) {
      S = Object.assign(bos(), sunucu); S.guncelleme = r.j.guncelleme;
      try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* yok */ }
      gocEt();
    } else if (S.profil) {
      await senkronGonder();
    }
  }
  // demo hesabı: ilk girişte örnek verilerle doldur (inceleme ve geliştiriciler için)
  function demoDoldur() {
    const p = { ad: (hesap && hesap.ad) || 'Demo', cinsiyet: 'e', yas: 28, boy: 178, kilo: 79, hedef: 'kas', spor: 'fitness', deneyim: 'orta', gun: 4, sakatlik: [], odak: ['omuz'], ortam: 'salon', sure: 60, sezon: 'disi', saglik: false };
    S = bos(); S.profil = p; S.hedef = hedefHesapla(p); S.program = programOlustur(p); const demoG = {};
    S.kocSec = { tarz: 'kararli', ad: 'Arnold' }; S.takviye = [{ id: kimlik(), ad: 'Kreatin', doz: '5 g', zaman: 'sabah' }, { id: kimlik(), ad: 'D vitamini', doz: '1 damla', zaman: 'sabah' }];
    const yem = (ad, g) => { const y = D.YEMEK.find((x) => x.ad === ad); return y ? { id: kimlik(), ad: y.ad, g, k: y.k * g / 100, p: y.p * g / 100, kh: y.kh * g / 100, y: y.y * g / 100 } : null; };
    for (let i = 20; i >= 1; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); const k = tarihKey(d); const hg = haftaGunu(d);
      const g = { ogun: [], su: 1750 + (i % 4) * 250, takviye: {} };
      [['kahvalti', 'Haşlanmış yumurta', 100, '08:30'], ['kahvalti', 'Beyaz peynir', 30, '08:30'], ['kahvalti', 'Domates', 120, '08:30'], ['ogle', 'Tavuk göğsü (ızgara)', 180, '13:00'], ['ogle', 'Bulgur pilavı', 150, '13:00'], ['ara', 'Muz', 120, '16:30'], ['aksam', 'Mercimek çorbası', 250, '19:30'], ['aksam', 'Izgara köfte', 150, '19:30'], ['aksam', 'Çoban salata', 150, '19:30']]
        .forEach((x) => { const o = yem(x[1], x[2]); if (o) g.ogun.push(Object.assign(o, { ogun: x[0], saat: x[3] })); });
      S.takviye.forEach((t, j) => { if ((i + j) % 5) g.takviye[t.id] = 1; });
      const pg = S.program.gunler.find((x) => x.hafta === hg);
      if (pg && i % 7 !== 3) {
        let set = 0, hacim = 0; const kaslar = [];
        pg.hareketler.forEach((x, xi) => { const kg = 20 + xi * 7.5 + (20 - i) * 0.5; set += x.set; hacim += kg * x.set * (x.alt || 8); S.son[x.id] = { tarih: k, setler: Array.from({ length: x.set }, () => ({ kg: Math.round(kg / 2.5) * 2.5, tekrar: x.alt || 8 })) }; S.hgec = S.hgec || {}; const kgy = Math.round((kg + (i % 2) * 2.5) / 2.5) * 2.5; (S.hgec[x.id] = S.hgec[x.id] || []).push({ t: k, kg: kgy, tk: x.alt || 8, s: x.set, e1: Math.round(kgy * (1 + Math.min(x.alt || 8, 12) / 30) * 10) / 10 }); ((K.HAREKET[x.id] || {}).birincil || []).forEach((m) => { const gr = KAS_GRUP[m]; if (gr && kaslar.indexOf(gr) < 0) kaslar.push(gr); }); });
        g.antrenman = { ad: pg.ad, set, hacim: Math.round(hacim), dk: 48 + (i % 3) * 6, kaslar, fb: { zor: 2 + (i % 3), iyi: kaslar.slice(0, 2), agri: [], not: '' } };
        { const bas = new Date(d); bas.setHours(18, 20 + (i % 4) * 5, 0, 0); const dk = g.antrenman.dk;
          const h = pg.hareketler.map((x, xi) => { const kg = Math.round((20 + xi * 7.5 + (20 - i) * 0.5) / 2.5) * 2.5; const sl = Array.from({ length: x.set }, (_, si) => [kg, Math.max(1, (x.alt || 8) - (si === x.set - 1 ? 1 : 0)), 0]); if (xi === 0) sl.unshift([Math.round(kg * 0.5 / 2.5) * 2.5, 10, 'i'], [Math.round(kg * 0.75 / 2.5) * 2.5, 5, 'i']); return { i: x.id, a: (D.HAREKET[x.id] || {}).ad || x.id, s: sl }; });
          demoG[k] = [{ ad: pg.ad, bas: bas.getTime(), bit: bas.getTime() + dk * 60000, dk, set, hacim: Math.round(hacim), isn: 2, kaslar, h, rk: i === 2 ? [pg.hareketler[0].id] : [], fb: g.antrenman.fb }]; }
      }
      S.gunluk[k] = g;
      if (i % 3 === 0) S.kilo.push({ tarih: k, kg: Math.round((79 + (20 - i) * 0.08) * 10) / 10 });
    }
    { const gg = gOku(); gg.gun = demoG; gg.bek = []; gYaz(); }
    Object.keys(S.son).slice(0, 4).forEach((id) => { const st = S.son[id].setler[0]; S.rekor[id] = { kg: st.kg, tekrar: st.tekrar, tarih: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) }; });
    try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* yok */ }
  }
  /* ---------- üyelik: askı, mazeret, Comeback ----------
     30 gün antrenman yoksa üyelik askıya alınır; ara vermeden önce mazeret bildirilir (yılda 2, en çok 14 gün).
     Askıdan dönüş: Comeback'e başla, 7 gün içinde 2 antrenman. Sunucu karar verir (hesap/[[yol]].js). */
  const MAZERET_TUR = [['sakatlik', 'Sakatlık'], ['hastalik', 'Hastalık'], ['tatil', 'Tatil / seyahat'], ['yogunluk', 'Sınav ya da iş yoğunluğu'], ['diger', 'Başka bir neden']];
  const uyelik = () => (hesap && hesap.uyelik) || { durum: 'muaf' };
  const askidaMi = () => ['askida', 'comeback'].indexOf(uyelik().durum) >= 0;
  function uyelikGuncelle(u) {
    if (!hesap || !u) return; const once = uyelik().durum; hesap.uyelik = u;
    if (u.dondu) donusEkrani();
    if (once !== u.durum && !S.seans) { const sY = window.scrollY; render(); window.scrollTo(0, sY); }
  }
  const tarihKisa = (t) => { const d = new Date(t + 'T12:00:00'); return d.getDate() + ' ' + AY[d.getMonth()]; };
  function uyelikKart() {
    const u = uyelik();
    if (u.durum === 'uyari') return '<a class="t limon genis uy-kart" href="#/mazeret"><span class="k">Üyelik</span><b class="uy-b">' + (u.kalan <= 0 ? 'Bugün antrenman yapmazsan' : u.kalan + ' gün içinde antrenman yapmazsan') + ' üyeliğin askıya alınır<span class="nokta">.</span></b><span class="uy-ik">COMEBACK. sözünü tutanlar için. Ara vereceksen mazeret bildir, süren işlemesin.</span><span class="btn siyah kucuk" style="align-self:flex-start">Mazeret bildir' + IK.ok + '</span></a>';
    if (u.durum === 'mazeret') return '<a class="t koyu genis uy-kart" href="#/mazeret"><span class="k">Mazeret · ' + esc(u.mazeret.ad) + '</span><b class="uy-b">' + tarihKisa(u.mazeret.bitis) + ' tarihine kadar süren işlemiyor<span style="color:var(--mavi-gece)">.</span></b><span class="ik">Döndüğünde ilk antrenmanla devam.</span></a>';
    if (u.durum === 'askida') return '<a class="t kobalt genis uy-kart uy-aski" href="#/comeback"><span class="k">Üyeliğin askıda</span><b class="uy-dev">Comeback<span style="color:var(--koyu)">.</span></b><span class="uy-ik">30 gündür antrenman kaydın yok. Verilerin duruyor; koç, topluluk ve fotoğraf analizi kapalı. 7 gün içinde 2 antrenmanla geri dön.</span><span class="btn beyaz" style="align-self:flex-start">Geri dönüyorum' + IK.ok + '</span></a>';
    if (u.durum === 'comeback') { const c = u.comeback; return '<a class="t kobalt genis uy-kart" href="#/comeback"><div class="k satir num"><span>Comeback</span><span>' + (c.kalan > 0 ? c.kalan + ' gün kaldı' : 'son gün') + '</span></div><b class="uy-dev num">' + Math.min(c.yapilan, c.hedef) + ' / ' + c.hedef + '<span style="font-size:.45em;letter-spacing:-.02em">&nbsp;antrenman</span></b><span class="uy-cubuk" aria-hidden="true">' + Array.from({ length: c.hedef }, (z, i) => '<i class="' + (i < c.yapilan ? 'ok' : '') + '"></i>').join('') + '</span><span class="uy-ik">' + (c.yapilan ? 'Bir tane daha, her şey açılıyor.' : 'İlk antrenmanını yap. Bitince koç, topluluk ve fotoğraf analizi açılır.') + '</span></a>'; }
    return '';
  }
  function ekranComeback() {
    const u = uyelik();
    const kural = '<div class="t genis"><span class="k">Üyelik kuralları</span><ul class="madde"><li>30 gün antrenman kaydı olmazsa üyelik askıya alınır. Verilerin silinmez.</li><li>Yeni üyeye ilk antrenmana kadar 14 gün ek süre verilir.</li><li>Askıdayken koç, topluluk ve fotoğraf analizi kapalı; antrenman ve öğün kaydı açık.</li><li>Geri dönüş: Comeback’e başla, 7 gün içinde 2 antrenman yap.</li><li>Ara vereceksen önceden mazeret bildir: yılda 2 kez, her biri en çok 14 gün. Mazeret süresi askı tarihine eklenir.</li></ul></div>';
    let ic;
    if (u.durum === 'askida') ic = '<div class="t kobalt genis cb-kutu"><span class="k">Üyeliğin askıda · ' + (u.askidaBas ? tarihKisa(u.askidaBas) + ' tarihinden beri' : '') + '</span><b class="cb-dev">Hiçbir zaman çok geç değil<span style="color:var(--koyu)">.</span></b><span class="uy-ik">Söz ver, 7 gün içinde 2 antrenman yap. İkinci antrenmanı kaydettiğin an her şey açılır.' + (u.comebackKacti ? ' Önceki denemenin süresi doldu; yeniden başlayabilirsin.' : '') + '</span>' +
        '<span class="k" style="margin-top:8px">Bu hafta kaç gün geliyorsun?</span><div class="haplar" role="radiogroup">' + [2, 3, 4, 5].map((n) => '<button type="button" class="hap cb-soz" role="radio" data-act="cb-soz" data-n="' + n + '" aria-checked="' + (cbSoz === n) + '" aria-pressed="' + (cbSoz === n) + '">' + n + ' gün</button>').join('') + '</div>' +
        '<button class="btn beyaz buyuk-btn" data-act="cb-basla">Söz veriyorum, geri dönüyorum' + IK.ok + '</button></div>';
    else if (u.durum === 'comeback') ic = uyelikKart() + '<a class="btn ana buyuk-btn" href="#/antrenman">Antrenmana git' + IK.ok + '</a>';
    else if (u.durum === 'muaf') ic = '<div class="t genis"><b>Hesabın bu kurala tabi değil.</b></div>';
    else ic = '<div class="t koyu genis"><span class="k">Üyeliğin açık</span><b class="cb-dev" style="font-size:34px">' + (u.durum === 'mazeret' ? 'Mazeretin var' : u.kalan + ' gün') + '<span style="color:var(--mavi-gece)">.</span></b><span class="ik">' + (u.durum === 'mazeret' ? esc(u.mazeret.ad) + ' · ' + tarihKisa(u.mazeret.bitis) + ' tarihine kadar' : 'Bir sonraki antrenmanına kadar süren. Her antrenman süreyi 30 güne tamamlar.') + '</span></div>';
    return ust(geri('#/'), '<span class="alt">Üyelik</span>') + '<h1 class="baslik">Comeback<span class="nokta">.</span></h1><div class="izgara">' + ic + kural + '</div>';
  }
  let cbSoz = 3; let mzTur = ''; let mzGun = 7;
  function ekranMazeret() {
    const u = uyelik();
    if (u.durum === 'askida' || u.durum === 'comeback') return ekranComeback();
    let ic;
    if (u.durum === 'muaf') ic = '<div class="t genis"><b>Hesabın bu kurala tabi değil.</b></div>';
    else if (u.durum === 'mazeret') ic = '<div class="t koyu genis"><span class="k">Açık mazeret</span><b class="cb-dev" style="font-size:30px">' + esc(u.mazeret.ad) + '<span style="color:var(--mavi-gece)">.</span></b><span class="ik">' + tarihKisa(u.mazeret.bitis) + ' tarihine kadar süren işlemiyor. Bu yıl ' + u.mazeretHak + ' hakkın kaldı.</span></div>';
    else if (u.mazeretHak <= 0) ic = '<div class="t genis"><b>Bu yılki 2 mazeret hakkını kullandın.</b><span class="ik">Antrenmanla süreni yenile: her antrenman 30 güne tamamlar. ' + (u.kalan >= 0 ? u.kalan + ' gün kaldı.' : '') + '</span></div>';
    else ic = '<div class="t genis" style="gap:10px"><span class="k">Neden ara veriyorsun?</span><div class="haplar">' + MAZERET_TUR.map((x) => '<button type="button" class="hap" data-act="mz-tur" data-deger="' + x[0] + '" aria-pressed="' + (mzTur === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
        '<span class="k" style="margin-top:6px">Ne kadar?</span><div class="haplar">' + [3, 7, 10, 14].map((n) => '<button type="button" class="hap" data-act="mz-gun" data-n="' + n + '" aria-pressed="' + (mzGun === n) + '">' + n + ' gün</button>').join('') + '</div>' +
        '<span class="ik">Bu süre askı tarihine eklenir. Yılda 2 hakkın var, bu yıl ' + u.mazeretHak + ' kaldı. Sakatlıkta bir uzmana görün; dönünce Geri Dönüş Modu yükleri hafifletir.</span>' +
        '<button class="btn ana buyuk-btn" data-act="mz-kaydet"' + (mzTur ? '' : ' disabled') + '>Mazeret bildir · ' + mzGun + ' gün</button></div>';
    return ust(geri('#/'), '<span class="alt">Üyelik</span>') + '<h1 class="baslik">Ara vereceğim<span class="nokta">.</span></h1><div class="izgara">' +
      (u.durum === 'uyari' || u.durum === 'aktif' ? '<div class="t genis"><span class="k">Süren</span><b style="font-size:22px">' + (u.kalan <= 0 ? 'Bugün son gün' : u.kalan + ' gün kaldı') + '</b><span class="ik">Her antrenman süreni 30 güne tamamlar.</span></div>' : '') + ic + '</div>';
  }
  // askıdayken kapalı bölümler
  function ekranAskiKapi(ad) {
    return ust(geri('#/'), '<span class="alt">' + ad + '</span>') + '<h1 class="baslik">' + ad + '<span class="nokta">.</span></h1><div class="izgara">' +
      bosEkran('Askıdayken kapalı', 'Üyeliğin askıda olduğu için ' + ad.toLocaleLowerCase('tr') + ' şu an kapalı. 7 gün içinde 2 antrenmanla geri dön, hepsi açılsın.', '<a class="btn ana kucuk" href="#/comeback">Comeback' + IK.ok + '</a>') + '</div>';
  }
  async function hesapYukle() {
    try {
      const r = await istek('ben');
      if (r.ok) { hesap = r.j.kullanici; await veriCek(); if (S.profil) { let d = false; if (hesap.bio && !S.profil.bio) { S.profil.bio = hesap.bio; d = true; } if (hesap.ilgi && hesap.ilgi.length && !(S.profil.ilgi || []).length) { S.profil.ilgi = hesap.ilgi; d = true; } if (hesap.vitrin && !S.profil.vitrin) { S.profil.vitrin = hesap.vitrin; d = true; } if (d) kaydet(true); } if (hesap.rol === 'demo' && !S.profil) { demoDoldur(); kaydet(true); } hocaYukle(); paylasimYukle(); setTimeout(gecmisGonder, 2500); setTimeout(akisGonder, 3500); if (S.profil) skorGonder(); setTimeout(() => { try { if (hatAcikMi()) hatEsitle(true); } catch (e) { /* yok */ } }, 3000); }
      else if (r.durum >= 500) cevrimdisi = true;
    } catch (e) { cevrimdisi = true; }
  }
  window.addEventListener('online', () => { gecmisGonder(); akisGonder(); });
  // çevrimdışı satırı: hesap varken bağlantı kesilince başlığın altında tek satır (üstten kayan bildirim değil, sayfanın içinde)
  function cdGuncelle(olayla) { const cd = (!!hesap || cevrimdisi) && navigator.onLine === false; /* cevrimdisi: açılışta sunucuya ulaşılamadı, cihazdaki kayıtla devam */ const b = document.body; if (b.classList.contains('cevrimdisi') === cd) return; b.classList.toggle('cevrimdisi', cd); if (cd && olayla) { b.classList.add('cd-yeni'); setTimeout(() => b.classList.remove('cd-yeni'), 500); } }
  window.addEventListener('online', () => cdGuncelle(true)); window.addEventListener('offline', () => cdGuncelle(true));
  const senkronBosalt = () => { if (hesap && senkronZaman) { clearTimeout(senkronZaman); senkronZaman = null; try { fetch(API + 'veri', { method: 'PUT', keepalive: true, credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ json: JSON.stringify(S), guncelleme: S.guncelleme }) }); } catch (e) { /* yok */ } } };
  window.addEventListener('pagehide', senkronBosalt);
  // arka plana atılınca da hesaba gönder: telefon uygulamayı arka planda öldürürse antrenman hesapta kalır
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') senkronBosalt(); });
  const gun = (k) => { const key = k || tarihKey(); if (!S.gunluk[key]) S.gunluk[key] = { ogun: [], antrenman: null }; return S.gunluk[key]; };

  /* ---------- program motoru (motor.js + kutuphane.js) ---------- */
  const hedefHesapla = (p) => M.hedefHesapla(p);
  const programOlustur = (p) => M.programOlustur(p);
  // Eski sürüm programları yeni motorla yeniden kur (profil korunur)
  function gocEt() {
    gunToplamOnar();
    if (S.profil && S.profil.dogum) { const y = yasHesapla(S.profil.dogum); if (y && y !== S.profil.yas) { S.profil.yas = y; S.hedef = hedefHesapla(S.profil); } }
    // protein hedefi yeni formüle (≈1,6 g/kg, fazla kiloda boya göre) bir kez geçsin
    if (S.profil && S.hedefSurum !== 2) { S.hedef = hedefHesapla(S.profil); S.hedefSurum = 2; }
    // kendi yazdığı, yapay zekânın kurduğu, hocasından ya da arkadaşından gelen programa asla dokunma
    if (S.program && (S.program.ozel || S.program.hocadan)) { if (S.program.surum !== 2) S.program.surum = 2; return; }
    if (S.profil && S.program && S.program.surum !== 2) {
      S.profil = Object.assign({ ortam: 'salon', sure: 60, sezon: 'disi' }, S.profil);
      S.hedef = hedefHesapla(S.profil); S.program = programOlustur(S.profil); S.seans = null;
      try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* yok */ }
    }
  }

  // takvim: kullanıcının tek seferlik değişiklikleri { 'YYYY-AA-GG': { off: true } | { gunId } }
  function gunIcin(dt) {
    if (!S.program) return null;
    const t = S.takvim && S.takvim[tarihKey(dt)];
    if (t && t.off) return null;
    if (t && t.gunId === undefined && t.kaynak) return null;
    if (t && t.gunId) { const g = S.program.gunler.find((x) => x.id === t.gunId); if (g) return g; }
    const hg = haftaGunu(dt);
    const g = S.program.gunler.find((x) => x.hafta === hg);
    // başka bir güne kaydırılmışsa kendi gününde görünmesin
    if (g && S.takvim && Object.keys(S.takvim).some((k) => S.takvim[k].gunId === g.id && S.takvim[k].kaynak === tarihKey(dt))) return null;
    return g || null;
  }
  const bugunkuGun = () => gunIcin(new Date());
  // etiket için: antrenman bu hafta başka bir güne kaydırıldıysa o günün adı, değilse programdaki günü
  function gunHaftasi(g) {
    if (!g) return 0;
    if (S.takvim) {
      const b = new Date(); b.setHours(12, 0, 0, 0); b.setDate(b.getDate() - haftaGunu(b));
      for (let i = 0; i < 7; i++) { const d = new Date(b); d.setDate(b.getDate() + i); const t = S.takvim[tarihKey(d)]; if (t && t.gunId === g.id) return i; }
    }
    return g.hafta;
  }
  const offMu = (dt) => !!(S.takvim && S.takvim[tarihKey(dt)] && S.takvim[tarihKey(dt)].off);
  function sonrakiGun() {
    if (!S.program) return null;
    for (let i = 1; i <= 7; i++) { const d = new Date(); d.setDate(d.getDate() + i); const g = gunIcin(d); if (g) return { gun: g, kac: i, hafta: haftaGunu(d) }; }
    return null;
  }
  function takvimTemizle() { if (!S.takvim) return; const sinir = tarihKey(new Date(Date.now() - 14 * 864e5)); Object.keys(S.takvim).forEach((k) => { if (k < sinir) delete S.takvim[k]; }); }
  // seansta her satırın anahtarı: ilk geçişte hareket id'si, tekrarlarında id#2, id#3…
  function seansAnahtar(g) { const n = {}; return g.hareketler.map((x) => { n[x.id] = (n[x.id] || 0) + 1; return n[x.id] === 1 ? x.id : x.id + '#' + n[x.id]; }); }
  const kokId = (k) => String(k).split('#')[0];
  function hedefKilo(h0) {
    const h = kokId(h0); const son = S.son[h0] || S.son[h]; const hr = D.HAREKET[h];
    if (!son || !son.setler.length) return '';
    const dz = (S.program && S.program.gunler.flatMap((g) => g.hareketler).find((x) => x.id === h)) || { ust: 99 };
    const kg = Math.max.apply(null, son.setler.map((s) => s.kg || 0));
    if (!kg) return '';
    const hepsi = son.setler.every((s) => s.tekrar >= dz.ust);
    const artis = hr.artis != null ? hr.artis : (hr.bolge === 'alt' ? 5 : 2.5);
    return hepsi && artis ? kg + artis : kg;
  }
  const e1rm = (kg, t) => kg * (1 + t / 30);

  /* ---------- geri dönüş modu, rozetler ---------- */
  function sonAntrenmanAra() {
    const l = Object.keys(S.gunluk).filter((k) => S.gunluk[k].antrenman && k < tarihKey()).sort();
    if (!l.length) return null;
    return Math.round((new Date(tarihKey()) - new Date(l[l.length - 1])) / 864e5);
  }
  // ara uzadıkça yükü düşür: 10–20 gün %90, 21–41 gün %80, 42+ gün %70 (detraining araştırmalarına göre ihtiyatlı)
  const donusOran = (ara) => (ara == null || ara < 10 ? 1 : ara < 21 ? 0.9 : ara < 42 ? 0.8 : 0.7);
  const ROZET = [
    ['ilk', 'İlk adım', 'İlk antrenmanını bitirdin', (o) => o.antr >= 1],
    ['a10', '10 antrenman', 'On antrenman tamam', (o) => o.antr >= 10],
    ['a25', '25 antrenman', 'Artık alışkanlık', (o) => o.antr >= 25],
    ['a50', '50 antrenman', 'Yarım yüz', (o) => o.antr >= 50],
    ['a100', '100 antrenman', 'Üç haneli', (o) => o.antr >= 100],
    ['h4', '4 hafta', 'Dört hafta üst üste haftalık hedefini tuttun', (o) => o.seri >= 4],
    ['h12', '12 hafta', 'Üç ay boyunca her hafta sözünü tuttun', (o) => o.seri >= 12],
    ['r1', 'İlk rekor', 'Kendini geçtin', (o) => o.rekor >= 1],
    ['r10', '10 rekor', 'On harekette rekor', (o) => o.rekor >= 10],
    ['donus', 'Geri döndün', 'Uzun aradan sonra yeniden başladın', (o) => o.donus],
    ['hafta', 'Tam hafta', 'Haftalık hedefini tutturdun', (o) => o.tamHafta],
    ['beslenme', 'Kayıtçı', '7 gün öğünlerini yazdın', (o) => o.ogunGun >= 7]
  ];
  function rozetDurum() {
    const gunler = Object.keys(S.gunluk);
    const haftaBas = new Date(); haftaBas.setDate(haftaBas.getDate() - haftaGunu()); const hb = tarihKey(haftaBas);
    const o = {
      antr: gunler.filter((k) => S.gunluk[k].antrenman).length, seri: Math.max(haftaSeri(), S.enIyiHafta || 0),
      rekor: Object.keys(S.rekor).length, donus: !!S.donusYapildi,
      tamHafta: !!(S.profil && gunler.filter((k) => k >= hb && S.gunluk[k].antrenman).length >= S.profil.gun) || !!S.tamHaftaOldu,
      ogunGun: gunler.filter((k) => S.gunluk[k].ogun.length).length
    };
    if (o.seri > (S.enIyiHafta || 0)) S.enIyiHafta = o.seri;
    if (o.tamHafta) S.tamHaftaOldu = true;
    return ROZET.map((r) => ({ id: r[0], ad: r[1], acik: r[2], var: r[3](o) }));
  }
  // Açık profil: biyografi, ilgi alanları (branş), öne çıkan rozet. Başkaları forumda ve sıralamada görür.
  // renk: k kobalt (güç), l limon (dayanıklılık), s siyah (oyun ve dövüş). takip: bugün ölçebildiğimiz branşlar.
  const ILGI = [['fitness', 'Fitness', 'k'], ['kalistenik', 'Kalistenik', 'k'], ['crossfit', 'CrossFit', 'k'], ['hiit', 'HIIT', 'k'], ['kosu', 'Koşu', 'l'], ['yuruyus', 'Yürüyüş', 'l'], ['bisiklet', 'Bisiklet', 'l'], ['yuzme', 'Yüzme', 'l'], ['yoga', 'Yoga', 'l'], ['pilates', 'Pilates', 'l'], ['kayak', 'Kayak', 'l'],
    ['futbol', 'Futbol', 's'], ['basketbol', 'Basketbol', 's'], ['voleybol', 'Voleybol', 's'], ['tenis', 'Tenis', 's'], ['padel', 'Padel', 's'], ['boks', 'Boks', 's'], ['kickboks', 'Kickboks', 's'], ['dovus', 'Dövüş sporları', 's'], ['tirmanis', 'Tırmanış', 's']];
  const PROGRAM_SPOR = ['futbol', 'basketbol', 'kosu', 'yuzme', 'tenis', 'dovus'];
  const BRANS_ESIK = [10, 50, 150, 500];
  const benimRozet = (id) => rozetDurum().some((r) => r.id === id && r.var);
  function bransSayi(id) {
    if (id === 'fitness') return Object.keys(S.gunluk).filter((k) => S.gunluk[k].antrenman).length;
    if (PROGRAM_SPOR.indexOf(id) < 0) return null;
    const g = gOku().gun; let n = 0; Object.keys(g).forEach((k) => (g[k] || []).forEach((x) => { if (x.spor === id) n++; })); return n;
  }
  let pfAcikZaman = 0;
  function profilAcikGonder() {
    if (!hesap) return; clearTimeout(pfAcikZaman);
    pfAcikZaman = setTimeout(() => { const p = S.profil || {}; const rz = {}; rozetDurum().filter((r) => r.var).forEach((r) => { rz[r.id] = (S.rozetTarih || {})[r.id] || rozetGecmisTarih(r.id); });
      istek('profil-acik', 'PUT', { bio: p.bio || '', ilgi: p.ilgi || [], vitrin: p.vitrin || '', rozet: rz, ozet: { antr: Object.keys(S.gunluk).filter((k) => S.gunluk[k].antrenman).length, seri: Math.max(haftaSeri(), S.enIyiHafta || 0), rekor: Object.keys(S.rekor).length } }).catch(() => {}); }, 900);
  }
  let pfBio = false, pfIlgi = false;
  function profilHero(sade) {
    const p = S.profil; const vt = p.vitrin && benimRozet(p.vitrin) ? p.vitrin : ''; const un = hesap && hesap.unvan;
    const ilgi = (p.ilgi && p.ilgi.length ? p.ilgi : [p.spor || 'fitness']).filter((x) => ILGI.some((y) => y[0] === x));
    const cip = (i, sec) => { const d = ILGI.find((y) => y[0] === i); return '<button class="pf-cip r' + d[2] + (sec ? ' sec' : '') + '" data-act="pf-ilgi" data-id="' + i + '" aria-pressed="' + !!sec + '">' + (pfIlgi && sec ? '<svg class="pf-tik" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>' : '') + esc(d[1]) + '</button>'; };
    return '<section class="t genis pf-hero' + (sade ? ' sade' : '') + '" aria-label="Profil">' +
      (sade ? '<span class="k">Hakkında</span>' : (hesap && hesap.kadi ? '<span class="k">@' + esc(hesap.kadi) + '</span>' : '') +
      '<div class="pf-isim">' + benAvatar('buyuk') + '<h1 class="pf-ad">' + esc((p.ad || 'Ben').split(' ')[0]) + '<i class="isim-nk" aria-hidden="true"></i></h1>' + (un ? unvanSvg(un, 30) : '') + (vt ? rozetGorsel(vt, true, 32, true) : '') + '</div>') +
      (pfBio ? '<div class="pf-bio-duzen"><textarea id="pfBio" maxlength="160" rows="3" placeholder="Kendini bir iki cümleyle anlat: ne yapıyorsun, neye çalışıyorsun?">' + esc(p.bio || '') + '</textarea><div class="satir"><span class="ik num" id="pfBioSay" aria-live="polite">' + String(p.bio || '').length + ' / 160 · profilinde ve akışta görünür</span><button class="btn ana kucuk" data-act="pf-bio-kaydet">Kaydet</button></div></div>'
        : '<button class="pf-bio' + (p.bio ? '' : ' bos') + '" data-act="pf-bio">' + (p.bio ? esc(p.bio) : 'Kendini bir cümleyle anlat') + '</button>') +
      '<div class="pf-cipler">' + (pfIlgi ? ILGI.map((d) => cip(d[0], ilgi.indexOf(d[0]) >= 0)).join('') + '<button class="pf-cip ekle" data-act="pf-ilgi-ac">Tamam</button>' : ilgi.map((i) => cip(i, true).replace('data-act="pf-ilgi"', 'data-act="pf-ilgi-ac"').replace(' aria-pressed="true"', '')).join('') + '<button class="pf-cip ekle" data-act="pf-ilgi-ac">+ Ekle</button>') + '</div>' +
      '</section>';
  }
  function profilSayilar() {
    const o = { antr: Object.keys(S.gunluk).filter((k) => S.gunluk[k].antrenman).length, seri: Math.max(haftaSeri(), S.enIyiHafta || 0), rekor: Object.keys(S.rekor).length };
    return '<div class="t genis pf-sayi num"><div><b>' + o.antr + '</b><span>antrenman</span></div><div><b>' + o.seri + '</b><span>hafta seri</span></div><div><b>' + o.rekor + '</b><span>rekor</span></div></div>';
  }
  function profilBrans() {
    const p = S.profil; const ilgi = (p.ilgi && p.ilgi.length ? p.ilgi : [p.spor || 'fitness']);
    const sat = ilgi.map((i) => { const d = ILGI.find((y) => y[0] === i); if (!d) return ''; const n = bransSayi(i);
      const dolu = n == null ? 0 : BRANS_ESIK.filter((e) => n >= e).length; const sonraki = n == null ? null : BRANS_ESIK.find((e) => n < e);
      const sh = BRANS_SAHNE[i];
      return '<div class="pf-brans">' + (sh ? bransRozet(sh, dolu, dolu ? String(BRANS_ESIK[dolu - 1]) : '', 44) : '<span class="pf-b-bos"></span>') + '<span class="pf-b-ad"><b>' + esc(d[1]) + '</b><span class="ik num">' + (n == null ? 'Ölçüm mağaza sürümünde' : n + ' antrenman' + (sonraki ? ' · sonraki rozet ' + sonraki : ' · hepsi tamam')) + '</span></span><span class="pf-nk r' + d[2] + '">' + BRANS_ESIK.map((e, j) => '<i class="' + (j < dolu ? 'dolu' : '') + '"></i>').join('') + '</span></div>'; }).join('');
    return '<div class="t genis pf-branslar"><span class="k">Branşlar</span>' + sat + '</div>';
  }
  let rzDetay = null;
  // başkasının profili: #/kisi/<id>
  const kisiOnbellek = {};
  function ekranKisi(id, onizle) {
    if (hesap && id === hesap.id && !onizle) { location.hash = '#/profilim'; return ''; }
    const k = kisiOnbellek[id];
    if (k === undefined) { kisiOnbellek[id] = null; tistek('profil?id=' + encodeURIComponent(id)).then((r) => { kisiOnbellek[id] = r.ok ? r.j.kisi : false; if (location.hash.indexOf('#/kisi/' + id) === 0 || (onizle === 'benim' && location.hash.split('?')[0] === '#/g/profil')) render(); }).catch(() => { kisiOnbellek[id] = false; render(); }); }
    const benim = onizle === 'benim';   // Grind'de kendi profilin: başkalarının gördüğü hâl, düzenleme düğmesiyle
    if (benim && k === false) return ekranGrindProfil('antrenman');
    const ustK = benim ? ust(grindLogo, grProfilSag()) : ust(geri(onizle ? '#/profilim' : '#/topluluk'), '<span class="alt">' + (onizle ? 'Önizleme' : 'Profil') + '</span>') + (onizle ? '<div class="t genis kobalt" style="gap:4px;margin-bottom:12px"><b>Başkaları profilini böyle görür.</b><span class="ik" style="color:inherit;opacity:.85">Biyografi, ilgi alanları ve rozetini Profilim’den değiştirebilirsin.</span></div>' : '');
    if (!k) return ustK + (k === false ? '<div class="izgara">' + bosEkran('Profil açılamadı', 'Kişi hesabını kapatmış ya da görünmüyor olabilir.', '<a class="btn cerceve kucuk" href="#/topluluk">Topluluğa dön</a>') + '</div>' : iskelet(3));
    const ilgi = (k.ilgi || []).filter((x) => ILGI.some((y) => y[0] === x));
    const l = ROZET.map((r) => ({ id: r[0], ad: r[1], acik: r[2], var: Object.prototype.hasOwnProperty.call(k.rozet || {}, r[0]) }));
    const vt = k.vt && l.some((r) => r.id === k.vt && r.var) ? k.vt : '';
    const o = k.ozet || {};
    const det = rzDetay && l.find((r) => r.id === rzDetay);
    return ustK + '<div class="izgara">' +
      '<section class="t genis pf-hero">' + (k.kadi ? '<span class="k">@' + esc(k.kadi) + '</span>' : '') +
      '<div class="pf-isim">' + avatar(k.ad, k.fid, k.fv, 'buyuk') + '<h1 class="pf-ad">' + esc(k.ad.split(' ')[0]) + '<i class="isim-nk" aria-hidden="true"></i></h1>' + (k.un ? unvanSvg(k.un, 30) : '') + (vt ? rozetGorsel(vt, true, 32, true) : '') + '</div>' +
      (k.bio ? '<p class="pf-bio">' + esc(k.bio) + '</p>' : '') +
      (ilgi.length ? '<div class="pf-cipler">' + ilgi.map((i) => { const d = ILGI.find((y) => y[0] === i); return '<span class="pf-cip r' + d[2] + '">' + esc(d[1]) + '</span>'; }).join('') + '</div>' : '') + '</section>' +
      (!k.ben && hesap ? '<button class="metin-btn kucuk-metin genis kisi-sik" data-act="sik-ac" data-tur="profil" data-id="' + esc(k.id) + '" data-ad="' + esc(k.ad) + '">Profili şikâyet et</button>' : '') +
      (k.kapali ? '<div class="t genis"><b>Bu profil gizli.</b><span class="ik">Arkadaş olunca paylaşımlarını görürsün.</span></div>' : '') +
      (benim ? '<div class="genis kisi-ark"><a class="btn ana" href="#/g/profil/bilgi">Profili düzenle</a><a class="btn cerceve" href="#/g/profil/antrenman">Antrenmanlarım</a></div>' : '') +
      '<div class="genis kisi-ark"' + (benim ? ' hidden' : '') + '>' + (k.ark === 'tamam' ? '<a class="btn ana" href="#/mesaj/' + encodeURIComponent(k.id) + '">Mesaj gönder</a>' : '') + (k.ark === 'tamam' ? '<button class="btn cerceve" data-act="ark" data-is="sil" data-id="' + esc(k.id) + '" data-onayli="1">Arkadaşsınız' + ikS('tik') + '</button>' : k.ark === 'giden' ? '<button class="btn cerceve" data-act="ark" data-is="sil" data-id="' + esc(k.id) + '">İstek gitti · geri al</button>' : k.ark === 'gelen' ? '<button class="btn ana" data-act="ark" data-is="kabul" data-id="' + esc(k.id) + '">İsteğini kabul et</button>' : '<button class="btn ana" data-act="ark" data-is="ekle" data-id="' + esc(k.id) + '">Arkadaş ekle</button>') + '<span class="ik num">' + (k.arkSayi || 0) + ' arkadaş</span></div>' +
      '<div class="t genis pf-sayi num"><div><b>' + (o.antr || 0) + '</b><span>antrenman</span></div><div><b>' + (o.seri || 0) + '</b><span>hafta seri</span></div><div><b>' + (o.rekor || 0) + '</b><span>rekor</span></div></div>' +
      '<div class="t genis pf-rozet"><div class="satir"><span class="k">Rozetler · ' + l.filter((r) => r.var).length + ' / ' + l.length + '</span></div><div class="pf-rz-izgara">' +
      l.map((r) => '<button class="pf-rz' + (r.var ? '' : ' kilitli') + '" data-act="rz-ac" data-id="' + r.id + '">' + rozetGorsel(r.id, r.var, 56) + '<span>' + esc(r.ad) + '</span></button>').join('') + '</div></div>' +
      ((k.gonderi || []).length ? '<span class="k genis" style="padding:8px 4px 0">Paylaşımlar</span><div class="genis yigin" style="gap:12px">' + k.gonderi.map((x) => gonderiKart(Object.assign({}, x, { fid: k.fid, fv: k.fv, vt: k.vt, un: k.un, profilde: true }))).join('') + '</div>' : benim ? '<p class="ik genis" style="padding:4px">Henüz paylaşımın yok. Bitirdiğin antrenman ya da yazdığın yazı burada görünür.</p>' : k.ark !== 'tamam' ? '<p class="ik genis" style="padding:4px">Arkadaş olunca paylaşımlarını görürsün.</p>' : '') +
      (det ? rozetSayfa(det, (k.rozet || {})[det.id] || '', false, false) : '') + '</div>';
  }
  function rozetSayfa(r, tarih, kendi, vitrinde) {
    return '<div class="od-perde" data-act="rz-kapat" aria-hidden="true"></div><div class="od-sayfa rz-sayfa" role="dialog" aria-label="' + esc(r.ad) + '"><span class="od-tutamak" aria-hidden="true"></span>' +
      '<div class="rz-sayfa-ust">' + rozetGorsel(r.id, r.var, 132) + '<h2>' + esc(r.ad) + '<span class="nokta">.</span></h2><p class="ik">' + esc(r.acik) + '</p>' +
      '<span class="rz-tarih">' + (r.var ? (tarih ? rozetTarihYaz(tarih) + ' tarihinde kazanıldı' : 'Kazanıldı') : 'Henüz kazanılmadı') + '</span></div>' +
      (kendi && r.var ? '<button class="btn ana buyuk-btn genis" data-act="pf-vitrin" data-id="' + r.id + '">' + (vitrinde ? 'İsmimin yanından kaldır' : 'İsmimin yanına koy') + '</button>' : '') +
      '<button class="btn cerceve genis" data-act="rz-kapat">Kapat</button></div>';
  }
  function profilRozetler() {
    const l = rozetDurum(); const vt = S.profil.vitrin; const n = l.filter((r) => r.var).length; const sec = l.find((r) => r.id === vt && r.var);
    return '<div class="t genis pf-rozet"><div class="satir"><span class="k">Rozetler · ' + n + ' / ' + l.length + '</span><span class="k pf-vt">' + (sec ? 'İsmimin yanında: ' + esc(sec.ad) : n ? 'Birine dokun, isminin yanına koy' : '') + '</span></div>' +
      '<div class="pf-rz-izgara">' + l.map((r) => '<button class="pf-rz' + (r.var ? '' : ' kilitli') + (r.id === vt ? ' sec' : '') + '" data-act="rz-ac" data-id="' + r.id + '">' +
        rozetGorsel(r.id, r.var, 56) + '<span>' + esc(r.ad) + '</span></button>').join('') + '</div></div>' +
      (rzDetay ? (() => { const r = l.find((x) => x.id === rzDetay); return r ? rozetSayfa(r, (S.rozetTarih || {})[r.id] || rozetGecmisTarih(r.id), true, r.id === vt) : ''; })() : '');
  }
  // eski kazanımların tarihi geçmişten çıkarılır (bilinmiyorsa boş)
  function rozetGecmisTarih(id) {
    const ag = Object.keys(S.gunluk).filter((k) => S.gunluk[k].antrenman).sort();
    const n = { ilk: 1, a10: 10, a25: 25, a50: 50, a100: 100 }[id]; if (n) return ag[n - 1] || '';
    if (id === 'beslenme') return Object.keys(S.gunluk).filter((k) => S.gunluk[k].ogun.length).sort()[6] || '';
    return '';
  }
  const rozetTarihYaz = (t) => { if (!t) return ''; const d = new Date(t + 'T12:00:00'); return d.getDate() + ' ' + AY[d.getMonth()] + ' ' + d.getFullYear(); };
  function yeniRozetler() {
    const once = new Set(S.rozetler || []); const simdi = rozetDurum().filter((r) => r.var);
    S.rozetler = simdi.map((r) => r.id);
    S.rozetTarih = S.rozetTarih || {}; let yeniVar = false;
    simdi.forEach((r) => { if (!S.rozetTarih[r.id]) { S.rozetTarih[r.id] = once.has(r.id) ? rozetGecmisTarih(r.id) : tarihKey(); yeniVar = true; } });
    if (yeniVar) profilAcikGonder();
    return simdi.filter((r) => !once.has(r.id));
  }

  // seri artık günlük değil haftalık: her gün gelmek sağlıklı değil, haftalık hedefi tutmak ödüllenir
  function haftaHedefi(bas) { const p = (S.haftaPlan || {})[tarihKey(bas)]; return p && p.gunler.length ? p.gunler.length : (S.profil && S.profil.gun) || antrenmanGunleri().length || 3; }
  function haftaYapilan(bas) { let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(bas); d.setDate(d.getDate() + i); const g = S.gunluk[tarihKey(d)]; if (g && g.antrenman) n++; } return n; }
  function haftaSeri() {
    const b = haftaBasi(); let n = haftaYapilan(b) >= haftaHedefi(b) ? 1 : 0;
    for (let i = 0; i < 104; i++) { b.setDate(b.getDate() - 7); if (haftaYapilan(b) >= haftaHedefi(b)) n++; else break; }
    return n;
  }
  function seriKart(etiket) {
    const n = haftaSeri(); const b = haftaBasi(); const y = haftaYapilan(b); const h = haftaHedefi(b);
    const ic = n ? '<span class="k">' + etiket + '</span><span class="buyuk num"><span data-say="' + n + '">' + n + '</span><span style="color:var(--mavi-gece)">.</span></span><span class="ik">hafta üst üste hedefini tuttun</span>'
      : '<span class="k">' + etiket + '</span><span class="buyuk num">' + y + '<span class="ik" style="font-size:.4em"> / ' + h + '</span></span><span class="ik">Bu hafta ' + h + ' gün hedefini tutarsan seri başlar.</span>';
    return ic + noktaSira(h, y, 'Bu hafta ' + y + ' / ' + h);
  }
  // nokta dili: boş halka = yapılacak, dolu kobalt = yapıldı
  function noktaSira(n, dolu, etiket) {
    n = Math.max(0, Math.min(14, +n || 0)); dolu = Math.max(0, +dolu || 0);
    return n ? '<span class="nd" role="img" aria-label="' + esc(etiket || '') + '">' + Array.from({ length: n }, (z, i) => '<i class="' + (i < dolu ? 'ok' : '') + '"></i>').join('') + '</span>' : '';
  }
  function seri() {
    let n = 0; const d = new Date();
    const dolu = (k) => { const g = S.gunluk[k]; return g && (g.ogun.length || g.antrenman); };
    if (!dolu(tarihKey(d))) d.setDate(d.getDate() - 1);
    while (dolu(tarihKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  // kalori hedefi tuttu mu: hedefin %90–105'i (limon yalnız bu zafer anında)
  const hedefTamam = (k, hedef) => hedef > 0 && k >= hedef * 0.9 && k <= hedef * 1.05;
  function toplam(liste) {
    return liste.reduce((a, o) => ({ k: a.k + o.k, p: a.p + o.p, kh: a.kh + o.kh, y: a.y + o.y }), { k: 0, p: 0, kh: 0, y: 0 });
  }
  const yuzde = (a, b) => Math.max(0, Math.min(100, b ? Math.round((a / b) * 100) : 0));
  const ogunTuru = () => { const h = new Date().getHours(); return h < 11 ? 'kahvalti' : h < 15 ? 'ogle' : h < 18 ? 'ara' : 'aksam'; };
  const OGUN_AD = { kahvalti: 'Kahvaltı', ogle: 'Öğle', ara: 'Ara öğün', aksam: 'Akşam' };

  /* ---------- ortak parçalar ---------- */
  // çevrimdışı satırı her ekranın başlığının altında hazır durur; yalnız body.cevrimdisi iken görünür (yeniden çizim gerekmez)
  const CD_SATIR = '<p class="cd-satir" role="status"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M8.6 16.4a5 5 0 0 1 6.3-.5"/><path d="M5.2 12.8a10 10 0 0 1 3.6-2.4M18.8 12.8a10 10 0 0 0-4.3-2.6"/><path d="M12 20h.01"/></svg><span>Çevrimdışı. Kayıtların bu cihazda, bağlanınca eşitlenir.</span></p>';
  const ust = (sol, sag) => '<header class="ust">' + sol + (sag || '') + '</header>' + CD_SATIR;
  const IK_ROZET = '<svg class="bk-rozet-ik" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.2"/><path d="M8.6 13.4 7.2 21l4.8-2.8 4.8 2.8-1.4-7.6"/></svg>';
  const IK_YUKARI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  const IST_OK = '<svg class="ist-ok" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1.6 9.2 8.4H.8z"/></svg>';
  function ikS(ad, cls) { return IK[ad].replace('<svg', '<svg class="ik-satir' + (cls ? ' ' + cls : '') + '"'); }
  const logo = '<a class="logo logo-tek" href="#/" aria-label="COMEBACK. ana sayfa"><span aria-hidden="true">COMEBACK<i>.</i></span></a>';
  // sağ üstte profil resmi: menü, profil ve ayarlar buradan; yeni bir şey gelince köşesinde küçük işaret
  const profilBtn = () => { const n = hesap ? gelenSayi() : 0; return '<a class="ust-profil' + (n ? ' yeni' : '') + '" href="#/profil" aria-label="Profil ve ayarlar' + (n ? ' · yeni bildirim var' : '') + '">' + benAvatar('') + '</a>'; };
  const geri = (h, etiket) => '<a class="ikon-btn" data-geri="1" href="' + h + '" aria-label="' + (etiket || 'Geri') + '">' + IK.geri + '</a>';

  /* ---------- ekranlar ---------- */
  /* karşılama: aile fotoğrafı (Batu'nun seçimi, 4 Aralık 2026). Açık renkli kartta iki sıra sporcu, üstte "geri dönüş" altı dilde;
     tek başlık, altta tek ana düğme, giriş ikincil. Figürler img/aile (Dreamina, silüet stili, saydam kesim): önde koşu, boks, basketbol.
     Ülke, kullanıcı ya da spor sayısı yazılmaz. Normal kayıt ekranı: "beta" sözü hiçbir yerde geçmez. */
  const KR_DIL = [['en', 'The comeback.'], ['es', 'El regreso.'], ['fr', 'Le retour.'], ['tr', 'Geri dönüş.'], ['de', 'Das Comeback.'], ['ja', 'カムバック。']];
  const KR_AKIS = KR_DIL.concat([['it', 'Il ritorno.'], ['pt', 'O regresso.'], ['pl', 'Powrót.'], ['ru', 'Возвращение.'], ['zh', '回归。'], ['ko', '컴백.'], ['el', 'Η επιστροφή.'], ['ar', 'العودة.'], ['hi', 'वापसी।'], ['fi', 'Paluu.']]);
  const KR_ARKA = [['basket-b', 'left:-7%;height:66%;bottom:15%'], ['kosu-b', 'left:19%;height:60%;bottom:19%'], ['boks-a', 'left:46%;height:62%;bottom:16%'], ['boks-b', 'left:74%;height:60%;bottom:17%']];
  const KR_ON = [['kosu-a', 'left:-13%;height:75%;bottom:-9%'], ['basket-a', 'left:50%;height:83%;bottom:-10%'], ['boks-c', 'left:26%;height:67%;bottom:-11%;z-index:2']];
  function ekranKarsilama() {
    const fig = (x) => '<img src="img/aile/' + x[0] + '.webp" alt="" decoding="async" style="' + x[1] + '">';
    // Batu (7 Aralık): "COMEBACK. logosunun altından her dilde geri dönüş anlamına gelen kelimeler geçsin"; kelimeler kitin buzlu cam kartının arkasından akar
    const satir = (l, ters) => '<div class="kr-akis' + (ters ? ' ters' : '') + '"><div>' + l.concat(l).map((x) => '<span lang="' + x[0] + '"' + (x[0] === 'tr' ? ' class="tr"' : '') + '>' + x[1] + '</span>').join('') + '</div></div>';
    const gorsel = '<div class="kr-ai" aria-hidden="true"><div class="kr-bant">' + satir(KR_AKIS.slice(0, 8)) + satir(KR_AKIS.slice(8), 1) + satir(KR_AKIS.slice(4, 12)) + '<div class="kr-cam" data-cam-kart="canli"><span class="kr-cam-logo">COMEBACK<i>.</i></span></div></div>' +
      '<div class="kr-ai-a">' + KR_ARKA.map(fig).join('') + '</div><div class="kr-ai-o">' + KR_ON.map(fig).join('') + '</div></div>';
    const basvuruVar = S.basvuru && !hesap && !cevrimdisi;
    return '<div class="kr"><header class="ust kr-ust">' + logo + '</header>' + gorsel +
      '<div class="kr-alt"><h1 class="kr-baslik"><span class="mk">Make the</span><span>COMEBACK<span class="nokta">.</span></span></h1>' +
      '<p class="kr-deger">Her spordan. Her yerden. Tek aile.</p>' +
      '<p class="kr-kural"><b>Burada bırakmak yok.</b> 30 gün antrenman kaydı olmazsa üyelik askıya alınır; ara vereceksen haber vermen yeterli.</p>' +
      (basvuruVar ? '<div class="t kobalt" style="gap:6px"><span class="k">Başvurun alındı</span><span style="font-size:15px;font-weight:600;line-height:1.45">' + esc(S.basvuru.eposta) + ' ile başvurun inceleniyor. Onaylanınca e-postana haber gelir; aynı e-posta ve şifreyle giriş yaparsın.' + (S.basvuru.sira ? '</span><span class="ik num" style="color:inherit;opacity:.85">Başvururken sıran: ' + S.basvuru.sira + ' / ' + (S.basvuru.toplam || S.basvuru.sira) : '') + '</span></div>' : '') +
      '<div class="kr-eylem">' + (hesap || cevrimdisi ? '<a class="btn ana buyuk-btn" href="#/kurulum">Programımı oluştur' + IK.ok + '</a>'
        : (basvuruVar ? '' : '<a class="btn ana buyuk-btn" href="#/basvuru">Hesap oluştur' + IK.ok + '</a>') + '<a class="metin-btn kr-giris" href="#/giris">Zaten hesabım var ·&nbsp;<b>Giriş yap</b></a>') + '</div>' +
      (S.profil && !hesap && !cevrimdisi && !S.basvuru ? '<div class="uyari">Bu cihazda kayıtların var. Hesap oluşturursan hepsi hesabına aktarılır.</div>' : '') +
      '<p class="kr-not">18 yaş ve üstü' + (cevrimdisi ? ' · Sunucuya şu an ulaşılamıyor, kayıtların bu cihazda.' : '') + ' · <a href="#/topluluk/rehber">Kas grubu rehberi</a></p>' +
      '</div></div>';
  }

  const gozIkon = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const sifreAlani = (ad, oto, yazi) => '<label class="t genis alan"><span>' + yazi + '</span><div class="satir"><input name="' + ad + '" type="password" autocomplete="' + oto + '" minlength="8" required style="font-size:22px;letter-spacing:.02em" placeholder="••••••••"' + (oto === 'new-password' && (ad === 'sifre' || ad === 'yeni') ? ' data-guc="1"' : '') + '><button type="button" class="ikon-btn" data-act="sifre-goster" aria-label="Şifreyi göster" style="background:var(--zemin)">' + gozIkon + '</button></div>' +
    (oto === 'new-password' && (ad === 'sifre' || ad === 'yeni') ? '<span class="sifre-guc" data-s="0"><span class="sg-cubuk" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="sg-yazi" aria-live="polite">En az 8 karakter</span></span>' : '') + '</label>';
  // yazarken şifre gücü: uzunluk + harf çeşidi; 8 altı her zaman "kısa"
  function sifreGucu(v) {
    if (v.length < 8) return [0, v.length ? 'Kısa · ' + (8 - v.length) + ' karakter daha' : 'En az 8 karakter'];
    let p = 1; if (v.length >= 12) p++;
    const cesit = [/[a-zçğıöşü]/, /[A-ZÇĞİÖŞÜ]/, /[0-9]/, /[^A-Za-z0-9çğıöşüÇĞİÖŞÜ]/].filter((r) => r.test(v)).length;
    if (cesit >= 3) p++; if (cesit >= 4 || (cesit >= 3 && v.length >= 14)) p++;
    if (/^(.)\1+$/.test(v) || /^(12345678|password|sifre123|qwerty)/i.test(v)) p = 1;
    return [Math.min(p, 4), ['', 'Zayıf · harf, rakam ve işaret karıştır', 'Orta', 'İyi', 'Güçlü'][Math.min(p, 4)]];
  }
  // hesap belgeleri: aydınlatma metni + kullanım koşulları
  const belgeLink = '<span class="metin-btn genis" style="text-align:left;padding-top:0;display:flex;gap:14px;flex-wrap:wrap"><a href="gizlilik.html" target="_blank" rel="noopener" style="color:var(--kobalt-yazi)">Aydınlatma metni →</a><a href="kosullar.html" target="_blank" rel="noopener" style="color:var(--kobalt-yazi)">Kullanım koşulları →</a></span>';
  const kosulKutu = '<label class="t genis onay"><input type="checkbox" name="kosul"><span><a href="kosullar.html" target="_blank" rel="noopener" style="color:var(--kobalt-yazi)">Kullanım koşullarını</a> okudum ve kabul ediyorum. Toplulukta uygunsuz içeriğe, tacize ve hakarete sıfır tolerans vardır; şikâyetler 24 saat içinde incelenir.</span></label>';
  // uygulama sürümü: app.js?v= değerinden (destek konuşmalarında hangi sürüm olduğu görülsün)
  const uygSurum = (() => { try { const m = (document.querySelector('script[src*="app.js"]') || {}).src.match(/v=(\d+)/); return m ? m[1] : '?'; } catch (e) { return '?'; } })();
  let beklemeSonuc = null; let beklemeHedef = ''; let beklemeSira = null;
  function ekranBekleme() {
    if (hesap) { location.hash = '#/'; return ''; }
    if (beklemeSonuc) {
      const onayli = beklemeSonuc === 'onayli';
      return ust(geri('#/', 'Başa dön'), '<span class="alt">Bekleme listesi</span>') +
        '<h1 class="baslik">' + (onayli ? 'Onaylısın' : 'Listedesin') + '<span class="nokta">.</span></h1>' +
        '<div class="izgara"><div class="t ' + (onayli ? 'limon' : 'kobalt') + ' genis" style="gap:8px"><span class="k">' + (onayli ? 'Hazır' : 'Sıradasın') + '</span><span style="font-size:17px;font-weight:600;line-height:1.45">' +
        (onayli ? 'Bu e-postayla hemen hesap oluşturabilirsin.' : 'COMEBACK. şu an sınırlı sayıda kişiye açık. Yer açılınca başvurunu onaylarız; onaylandığında aynı e-postayla hesabını açarsın.') + '</span></div>' +
        (!onayli && beklemeSira && beklemeSira.sira ? '<div class="t num"><span class="k">Sıran</span><span class="orta">' + beklemeSira.sira + '</span><span class="ik">' + (beklemeSira.toplam || beklemeSira.sira) + ' kişi bekliyor</span></div>' : '') +
        (!onayli ? '<div class="t' + (beklemeSira && beklemeSira.sira ? '' : ' genis') + '" style="gap:6px"><span class="k">Sonra ne olacak</span><span class="ik" style="line-height:1.5">Onaylanınca e-postana haber gelir. Davetler sırayla, küçük gruplar hâlinde açılır.</span></div>' : '') + '</div>' +
        (onayli ? '<a class="btn ana buyuk-btn" href="#/kayit">Hesap oluştur' + IK.ok + '</a>' : '<a class="btn cerceve" href="#/">Başa dön</a>');
    }
    const hedefler = [['yag', 'Kilo vermek'], ['kas', 'Kas yapmak'], ['guc', 'Güçlenmek'], ['spor', 'Sporuma hazırlanmak'], ['donus', 'Spora geri dönmek']];
    return ust(geri('#/', 'Başa dön'), '<span class="alt">Bekleme listesi</span>') +
      '<h1 class="baslik">Yerini ayır<span class="nokta">.</span></h1>' +
      '<p class="ik" style="padding:0 4px 6px;font-size:15px">E-postanı bırak, yer açılınca seni içeri alalım.</p>' +
      '<form data-form="bekleme" class="izgara" novalidate>' +
      '<label class="t genis alan"><span>Adın</span><input name="ad" autocomplete="given-name" maxlength="40" placeholder="Deniz" style="font-size:22px"></label>' +
      '<label class="t genis alan"><span>E-posta</span><input name="eposta" type="email" autocomplete="email" inputmode="email" required placeholder="ornek@eposta.com" style="font-size:20px;letter-spacing:-.01em"></label>' +
      '<div class="t genis"><span class="k">Hedefin ne?</span><div class="haplar">' + hedefler.map((x) => '<button type="button" class="hap" data-act="bekleme-hedef" data-deger="' + x[0] + '" aria-pressed="' + (beklemeHedef === x[0]) + '">' + x[1] + '</button>').join('') + '</div></div>' +
      '<label class="t genis alan"><span>Bizi nereden duydun? · isteğe bağlı</span><input name="kaynak" maxlength="60" placeholder="Instagram, arkadaşım, salonum…" value="' + esc(kaynakOn()) + '" style="font-size:17px"></label>' +
      '<p class="hata genis" id="formHata" role="alert" hidden></p>' +
      '<button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Listeye katıl' + IK.ok + '</button>' +
      '<p class="not genis" style="padding:0 4px">E-postanı yalnızca davetin ve COMEBACK. duyuruları için kullanırız. <a href="gizlilik.html" target="_blank" rel="noopener" style="color:var(--kobalt-yazi)">Aydınlatma metni</a></p>' +
      '</form>';
  }

  // yönetim (yalnızca admin)
  let yon = { sekme: 'bekleme', veri: null, yukleniyor: false };
  async function yonetimYukle() {
    if (yon.yukleniyor) return; yon.yukleniyor = true;
    try {
      const [o, b, g, h, hc, dm, sk, rp, pm] = await Promise.all(['ozet', 'bekleme', 'gorusler', 'hatalar', 'hocalar', 'demo'].map((x) => istek('yonetim/' + x)).concat([tistek('sikayetler'), tistek('raporlar'), istek('yonetim/premium').catch(() => ({ ok: false, j: {} }))]));
      yon.veri = o.ok ? { ozet: o.j, bekleme: b.j.liste || [], gorusler: g.j.liste || [], hatalar: h.j.liste || [], hocalar: hc.j.liste || [], demo: (dm.j && dm.j.liste) || [], premium: (pm && pm.j && pm.j.liste) || [], sikayet: sk.j.liste || [], rapor: (rp.j && rp.j.liste) || [] } : { hata: o.j.hata || 'Yüklenemedi.' };
    } catch (e) { yon.veri = { hata: 'Bağlantı kurulamadı.' }; }
    yon.yukleniyor = false; if (location.hash.indexOf('#/yonetim') === 0) render();
  }
  // ceza düğmeleri: uyarı → 7 gün → kalıcı (sıra yöneticinin elinde; önceki ceza sayısı satırda yazar)
  const yonCeza = (kid, icerik, rapor) => [['uyari', 'Uyar'], ['uzak', '7 gün'], ['kalici', 'Kalıcı']].map((c) => '<button class="btn cerceve kucuk yon-ceza" data-act="yon-karar" data-k="' + esc(kid) + '" data-ceza="' + c[0] + '"' + (rapor ? ' data-rapor="' + rapor + '"' : '') + (icerik ? ' data-tur="' + icerik.tur + '" data-id="' + icerik.id + '"' : '') + '>' + c[1] + '</button>').join('');
  function ekranYonetim() {
    if (!hesap || hesap.rol !== 'admin') { location.hash = '#/'; return ''; }
    const V = yon.veri;
    if (!V) { yonetimYukle(); return ust(geri('#/profil'), '<span class="alt">Yönetim</span>') + '<h1 class="baslik">Yönetim<span class="nokta">.</span></h1>' + iskelet(3); }
    if (V.hata) return ust(geri('#/profil'), '<span class="alt">Yönetim</span>') + '<h1 class="baslik">Yönetim<span class="nokta">.</span></h1><div class="t"><span>' + esc(V.hata) + '</span></div>';
    const o = V.ozet;
    const tarih = (z) => z ? new Date(z).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
    const kutu = (k, n, ek) => '<div class="t' + (ek ? ' ' + ek : '') + '"><span class="k">' + k + '</span><span class="dev num" style="font-size:40px">' + n + '</span></div>';
    const DUR = { bekliyor: 'Bekliyor', onayli: 'Onaylı', reddedildi: 'Reddedildi' };
    const HED = { yag: 'Kilo vermek', kas: 'Kas', guc: 'Güç', spor: 'Spor', donus: 'Geri dönüş' };
    const sekmeler = [['bekleme', 'Bekleme listesi · ' + o.bekleyen], ['gorusler', 'Görüşler · ' + V.gorusler.length], ['hatalar', 'Hatalar · ' + V.hatalar.length], ['hocalar', 'Hocalar · ' + V.hocalar.length], ['premium', 'Premium · ' + V.premium.length], ['sikayet', 'Şikâyetler · ' + V.sikayet.length], ['rapor', 'Profil ve mesaj · ' + V.rapor.length], ['demo', 'Demo hesap · ' + (V.demo || []).length]];
    let govde = '';
    if (yon.sekme === 'bekleme') govde = V.bekleme.length ? V.bekleme.map((x) => '<div class="yon-satir"><div class="yigin"><b>' + esc(x.ad || '—') + '</b><span class="ik">' + esc(x.eposta) + '</span><span class="ik">' + [HED[x.hedef] || x.hedef, x.kaynak, tarih(x.zaman)].filter(Boolean).map(esc).join(' · ') + (x.kayitli === 2 ? ' · <b>profil hazır, onay bekliyor</b>' : x.kayitli ? ' · <b>hesap açtı</b>' : '') + '</span></div><div class="yon-is"><span class="etiket">' + DUR[x.durum] + '</span>' +
      (x.durum !== 'onayli' ? '<button class="btn ana kucuk" data-act="yon-onay" data-eposta="' + esc(x.eposta) + '" data-durum="onayli">Onayla</button>' : '') +
      (x.durum === 'bekliyor' ? '<button class="btn cerceve kucuk" data-act="yon-onay" data-eposta="' + esc(x.eposta) + '" data-durum="reddedildi">Reddet</button>' : '') + '</div></div>').join('') : '<p class="ik">Henüz başvuru yok.</p>';
    else if (yon.sekme === 'gorusler') govde = V.gorusler.length ? V.gorusler.map((x) => '<div class="yon-satir"><div class="yigin"><span class="ik">' + esc([x.tur, x.ad || 'isimsiz', x.ekran, tarih(x.zaman)].filter(Boolean).join(' · ')) + '</span><span style="white-space:pre-wrap;line-height:1.5">' + esc(x.metin) + '</span></div></div>').join('') : '<p class="ik">Henüz görüş yok.</p>';
    else if (yon.sekme === 'sikayet') govde = V.sikayet.length ? V.sikayet.map((x) => '<div class="yon-satir yon-dikey"><div class="yigin"><span class="ik">' + ({ konu: 'Forum konusu', cevap: 'Forum cevabı', gonderi: 'Paylaşım', yorum: 'Yorum' }[x.tur] || x.tur) + ' · ' + x.adet + ' şikâyet' + (x.gizli ? ' · şu an gizli' : '') + (x.sahipAd ? ' · ' + esc(x.sahipAd) : '') + (x.cezaSay ? ' · daha önce ' + x.cezaSay + ' ceza' : '') + '</span><span style="line-height:1.45;word-break:break-word">' + esc(x.metin || '(silinmiş)') + '</span>' + (x.nedenler ? '<span class="ik">Neden: ' + esc(x.nedenler) + '</span>' : '') + '</div>' +
      '<div class="yon-is"><button class="btn cerceve kucuk" data-act="yon-mod" data-tur="' + x.tur + '" data-id="' + x.hedef_id + '" data-gizli="1">Gizle</button><button class="btn ana kucuk" data-act="yon-mod" data-tur="' + x.tur + '" data-id="' + x.hedef_id + '" data-gizli="0">Sorun yok</button>' +
      (x.sahip ? yonCeza(x.sahip, { tur: x.tur, id: x.hedef_id }) : '') + '</div></div>').join('') : '<p class="ik">Açık şikâyet yok.</p>';
    else if (yon.sekme === 'rapor') govde = V.rapor.length ? V.rapor.map((x) => '<div class="yon-satir yon-dikey"><div class="yigin" style="gap:6px"><span class="ik">' + (x.tur === 'mesaj' ? 'Mesaj' : 'Profil') + ' · hedef ' + esc(x.hedefAd) + ' · şikâyet eden ' + esc(x.eden) + ' · ' + zamanOnce(x.zaman) + (x.cezaSay ? ' · daha önce ' + x.cezaSay + ' ceza' : '') + '</span><span class="ik">Neden: ' + esc(x.neden || '—') + '</span>' +
      (x.tur === 'mesaj' && Array.isArray(x.kanit) ? '<div class="yon-kanit">' + x.kanit.map((m) => '<div class="' + (m.k === 'hedef' ? 'h' : 'e') + (m.s ? ' s' : '') + '"><b>' + (m.k === 'hedef' ? esc(x.hedefAd) : esc(x.eden)) + '</b> ' + esc(m.m) + '</div>').join('') + '</div>' : '') +
      (x.tur === 'profil' && x.kanit ? '<div class="yon-kanit"><div>Kullanıcı adı: <b>' + esc(x.kanit.kadi || '—') + '</b></div><div>İsim: <b>' + esc(x.kanit.ad || '—') + '</b></div><div>Biyografi: ' + esc(x.kanit.bio || '—') + '</div>' + (x.kanit.foto ? '<img src="/api/comeback/topluluk/foto/' + encodeURIComponent(x.hedef) + '?v=' + x.kanit.foto + '" alt="Profil resmi" style="width:64px;height:64px;border-radius:50%;object-fit:cover">' : '') + '</div>' : '') + '</div>' +
      '<div class="yon-is"><button class="btn ana kucuk" data-act="yon-karar" data-rapor="' + x.id + '">Sorun yok</button>' +
      (x.tur === 'profil' ? ['kadi', 'Adı sıfırla', 'foto', 'Resmi kaldır', 'bio', 'Biyografiyi sil', 'ad', 'İsmi gizle'].reduce((a, v, i, arr) => (i % 2 ? a : a + '<button class="btn cerceve kucuk" data-act="yon-karar" data-rapor="' + x.id + '" data-k="' + esc(x.hedef) + '" data-duzelt="' + v + '">' + arr[i + 1] + '</button>'), '') : '') +
      yonCeza(x.hedef, null, x.id) + (x.cezaSay ? '<button class="btn cerceve kucuk" data-act="yon-ceza-kaldir" data-k="' + esc(x.hedef) + '">Cezayı kaldır</button>' : '') + '</div></div>').join('') : '<p class="ik">Açık profil ya da mesaj şikâyeti yok.</p>';
    else if (yon.sekme === 'demo') govde = '<p class="ik" style="padding:10px 0 0;line-height:1.5">Google Play / App Store incelemesi ya da yardım aldığın geliştiriciler için. Bekleme listesine takılmaz; ilk girişte örnek program, antrenman, öğün ve takviye verisiyle dolar. Şifreyi sen belirle ve yalnızca ilgili kişiyle paylaş.</p>' +
      '<form data-form="demo" class="izgara" novalidate style="grid-template-columns:1fr;gap:8px;padding:10px 0"><label class="mini"><span>E-posta</span><input name="eposta" type="email" autocomplete="off" placeholder="demo@comeback.com.tr" required></label><label class="mini"><span>Görünen ad</span><input name="ad" maxlength="40" placeholder="Demo Kullanıcı"></label><label class="mini"><span>Şifre · en az 8 karakter</span><input name="sifre" type="text" autocomplete="new-password" minlength="8"></label>' +
      '<div class="haplar"><button class="btn ana kucuk" type="submit" name="tus" value="kaydet">Aç / şifreyi güncelle</button><button class="btn cerceve kucuk" type="submit" name="tus" value="sifirla">Verisini sıfırla</button><button class="btn cerceve kucuk" type="submit" name="tus" value="sil" style="color:var(--hata)">Sil</button></div></form>' +
      ((V.demo || []).length ? V.demo.map((x) => '<div class="yon-satir"><div class="yigin"><b>' + esc(x.ad) + '</b><span class="ik">' + esc(x.eposta) + ' · son kullanım ' + tarih(x.son) + '</span></div></div>').join('') : '<p class="ik">Henüz demo hesap yok.</p>');
    else if (yon.sekme === 'premium') govde = '<p class="ik" style="padding:10px 0 0;line-height:1.5">Arkadaşlarına ya da test edenlere ücretsiz Premium. Ödeme alınmaz; süre bitince kendiliğinden kapanır. Süre, devam eden hediyenin üstüne eklenir.</p>' +
      '<form data-form="yon-premium" class="izgara" novalidate style="grid-template-columns:1fr;gap:8px;padding:10px 0"><label class="mini"><span>E-posta ya da kullanıcı adı</span><input name="eposta" autocomplete="off" autocapitalize="none" placeholder="ornek@mail.com ya da @kullanici" required></label>' +
      '<label class="mini"><span>Not (isteğe bağlı)</span><input name="neden" maxlength="80" autocomplete="off" placeholder="arkadaş, test"></label>' +
      '<div class="haplar">' + [['30', '1 ay'], ['90', '3 ay'], ['365', '1 yıl'], ['-1', 'Süresiz']].map((x) => '<button class="btn ' + (x[0] === '30' ? 'ana' : 'cerceve') + ' kucuk" type="submit" name="gun" value="' + x[0] + '">' + x[1] + '</button>').join('') + '</div></form>' +
      (V.premium.length ? V.premium.map((x) => '<div class="yon-satir"><div class="yigin"><b>' + esc(x.ad || '—') + '</b><span class="ik">' + esc([x.eposta, x.kullanici_adi ? '@' + x.kullanici_adi : '', x.bitis ? premiumTarih(x.bitis) + ' tarihine kadar' : 'Süresiz', x.neden || ''].filter(Boolean).join(' · ')) + '</span></div><div class="yon-is"><button class="btn cerceve kucuk" data-act="yon-premium-kaldir" data-eposta="' + esc(x.eposta) + '">Kaldır</button></div></div>').join('') : '<p class="ik">Henüz Premium hediye edilmedi.</p>');
    else if (yon.sekme === 'hocalar') govde = '<form data-form="yon-hoca" class="satir" style="gap:8px;padding:10px 0"><input name="eposta" type="email" placeholder="Hocanın e-postası" aria-label="Hoca yapılacak kişinin e-postası" style="flex:1;min-width:0;border:0;background:var(--zemin);border-radius:14px;min-height:44px;padding:0 12px;font-size:16px"><button class="btn ana kucuk" type="submit">Hoca yap</button></form><p class="ik" style="padding-bottom:8px">Kişi önce hesap açmış olmalı. Hoca olunca Profil’inde Hoca paneli çıkar.</p>' +
      (V.hocalar.length ? V.hocalar.map((x) => '<div class="yon-satir"><div class="yigin"><b>' + esc(x.ad) + '</b><span class="ik">' + esc(x.eposta) + ' · ' + x.ogrenci + ' öğrenci</span></div><div class="yon-is"><button class="btn cerceve kucuk" data-act="yon-rol" data-eposta="' + esc(x.eposta) + '" data-rol="uye">Hocalığı kaldır</button></div></div>').join('') : '<p class="ik">Henüz hoca yok.</p>');
    else govde = V.hatalar.length ? V.hatalar.map((x) => '<div class="yon-satir"><div class="yigin"><b style="font-size:14px;word-break:break-word">' + esc(x.mesaj) + '</b><span class="ik" style="word-break:break-all">' + esc([x.yer, x.ekran, 'sürüm ' + x.surum].filter(Boolean).join(' · ')) + '</span><span class="ik">' + x.adet + ' kez · ' + x.kisi + ' kişi · son ' + tarih(x.son) + '</span></div></div>').join('') : '<p class="ik">Hata kaydı yok.</p>';
    return ust(geri('#/profil')) +
      '<h1 class="baslik">Yönetim<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + '<a class="t koyu genis" href="/comeback-yonetim/" target="_blank" rel="noopener" style="flex-direction:row;justify-content:space-between;align-items:center"><span><b>Masaüstü paneli</b><br><span class="ik" style="color:var(--koyu-ikincil)">Şikâyet kuyruğu, hoca başvuruları, kullanıcılar, yapay zekâ maliyeti</span></span>' + IK.ok + '</a>' + kutu('Kullanıcı', o.kullanici, 'kobalt') + kutu('Son 7 gün aktif', o.aktif) + kutu('Yeni (7 gün)', o.yeniKullanici) + kutu('Bekleyen', o.bekleyen, o.bekleyen ? 'limon' : '') +
      '<div class="t genis"><span class="k">İkinci hafta dönüşü</span><span class="orta num">' + (o.donusAday ? Math.round(o.donus / o.donusAday * 100) + '%' : '—') + '</span><span class="ik">' + (o.donusAday ? o.donusAday + ' kişiden ' + o.donus + ' kişi kayıttan 1 hafta sonra hâlâ kullanıyor' : 'Hesap açalı en az 1 hafta olan kullanıcı yok') + '</span></div>' +
      '<div class="t genis"><span class="k">Son 7 günde ne kullanıldı</span>' + ((o.olaylar || []).length ? (o.olaylar || []).map((x) => '<div class="satir num"><span>' + esc(({ antrenman_bitti: 'Antrenman bitirildi', ogun_foto: 'Fotoğrafla öğün', ogun_barkod: 'Barkodla öğün', ogun_liste: 'Listeden öğün', ogun_elle: 'Elle öğün', koc_mesaj: 'Koç mesajı', program_ozel: 'Kendi programını kaydetti', program_yorum: 'Program yorumu', kurulum: 'Kurulum', su: 'Su', paylas: 'Haftalık kart paylaşımı', off_gun: 'Off gün aldı', program_paylas: 'Program gönderdi', program_al: 'Gelen programı aldı', program_kur: 'Yapay zekâya program kurdurdu', antrenman_his: 'Antrenman sonu notu', takviye: 'Takviye işaretledi', siralama: 'Sıralamaya katıldı', jam: 'Jam açtı/katıldı', bplan: 'Beslenme programı hazırladı', gun_degis: 'Antrenman gününü değiştirdi', haftaplan: 'Haftasını planladı' })[x.olay] || x.olay) + '</span><b>' + x.adet + '</b></div>').join('') : '<span class="ik">Henüz kayıt yok.</span>') + '</div>' +
      '<div class="t genis"><span class="k">Yapay zekâ cevapları · son 30 gün</span>' + ((o.aiOy || []).length ? o.aiOy.map((x) => '<div class="satir num"><span>' + ({ koc: 'Koç', yorum: 'Program yorumu', yemek: 'Yemek önerisi', foto: 'Fotoğrafla kalori', kur: 'Program kurma', bplan: 'Beslenme programı' }[x.tur] || x.tur) + '</span><b>' + x.iyi + ' yararlı · ' + x.kotu + ' değil</b></div>').join('') : '<span class="ik">Henüz oy yok.</span>') +
      ((o.aiKotu || []).length ? '<details style="margin-top:6px"><summary class="ik" style="cursor:pointer">Yararlı bulunmayan son cevaplar</summary>' + o.aiKotu.map((x) => '<p class="ik" style="margin:6px 0">' + esc(x.tur) + ': ' + esc(x.ornek) + '</p>').join('') + '</details>' : '') + '</div>' +
      '<a class="t genis" href="/api/comeback/hesap/yonetim/yedek" download style="flex-direction:row;justify-content:space-between;align-items:center"><span><b>Yedeği indir</b><br><span class="ik">Tüm kullanıcı verisi (şifreler hariç), JSON. Veritabanı ayrıca 7 gün geriye otomatik geri yüklenebilir.</span></span>' + IK.ok + '</a>' +
      '</div>' +
      '<div class="yatay" role="tablist">' + sekmeler.map((x) => '<button class="hap" role="tab" data-act="yon-sekme" data-deger="' + x[0] + '" aria-pressed="' + (yon.sekme === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div class="t genis" style="padding:6px 16px">' + govde + '</div>';
  }

  function ekranKayit() {
    if (hesap) { location.hash = S.profil ? '#/' : '#/kurulum'; return ''; }
    return ust(geri('#/', 'Başa dön'), '<span class="alt">Hesap oluştur</span>') +
      '<h1 class="baslik">Aramıza katıl<span class="nokta">.</span></h1>' +
      '<p class="ik" style="padding:0 4px 6px;font-size:15px">Hesabınla programın, öğünlerin ve rekorların her cihazda seninle olur.</p>' +
      '<form data-form="kayit" class="izgara" novalidate>' +
      '<label class="t genis alan"><span>Adın</span><input name="ad" autocomplete="given-name" maxlength="40" required placeholder="Deniz" style="font-size:22px" value="' + esc(S.profil ? S.profil.ad : '') + '"></label>' +
      '<label class="t genis alan"><span>E-posta</span><input name="eposta" type="email" autocomplete="email" inputmode="email" required placeholder="ornek@eposta.com" style="font-size:20px;letter-spacing:-.01em"></label>' +
      sifreAlani('sifre', 'new-password', 'Şifre · en az 8 karakter') + sifreAlani('sifre2', 'new-password', 'Şifre tekrar') +
      '<label class="t genis onay"><input type="checkbox" name="yetiskin"><span>18 yaşından büyüğüm.</span></label>' +
      '<label class="t genis onay"><input type="checkbox" name="riza"><span>Antrenman ve beslenme kayıtlarımın programımı hazırlamak için hesabımda saklanmasına onay veriyorum. Programın ve kalori hedeflerinin tıbbi tavsiye olmadığını biliyorum.</span></label>' +
      '<label class="t genis onay"><input type="checkbox" name="saglikRiza"><span><b>Açık rıza:</b> Kilo, boy, sakatlık bölgelerim ve sağlık kontrolü cevabım gibi sağlık verilerimin yalnızca programımı ve kalori hedefimi hesaplamak için işlenmesine açık rıza veriyorum. Rızamı hesabımı silerek her zaman geri alabilirim.</span></label>' +
      kosulKutu + belgeLink +
      '<p class="hata genis" id="formHata" role="alert" hidden></p>' +
      '<button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Hesabımı oluştur' + IK.ok + '</button>' +
      '<a class="metin-btn genis" href="#/giris" style="text-align:center;color:var(--murekkep)">Zaten hesabım var · <span style="color:var(--kobalt-yazi)">Giriş yap</span></a>' +
      '</form>';
  }
  function ekranGiris() {
    if (hesap) { location.hash = '#/'; return ''; }
    return ust(geri('#/', 'Başa dön'), '<span class="alt">Giriş</span>') +
      '<h1 class="baslik">Tekrar hoş geldin<span class="nokta">.</span></h1>' +
      '<form data-form="giris" class="izgara" novalidate>' +
      '<label class="t genis alan"><span>E-posta</span><input name="eposta" type="email" autocomplete="email" inputmode="email" required placeholder="ornek@eposta.com" style="font-size:20px;letter-spacing:-.01em"></label>' +
      sifreAlani('sifre', 'current-password', 'Şifre') +
      '<p class="hata genis" id="formHata" role="alert" hidden></p>' +
      '<button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Giriş yap' + IK.ok + '</button>' +
      '<button type="button" class="metin-btn genis" data-act="sifremi-unuttum" style="color:var(--ikincil)">Şifremi unuttum</button>' +
      '<a class="metin-btn genis" href="#/kayit" style="text-align:center;color:var(--murekkep)">Hesabın yok mu? <span style="color:var(--kobalt-yazi)">Hesap oluştur</span></a>' +
      '</form>';
  }

  // şifre sıfırlama: #/sifre (e-posta iste) ve #/sifre/<token> (yeni şifre)
  let sifreGonderildi = '';
  function ekranSifre(token) {
    if (token) return ust(geri('#/giris', 'Girişe dön'), '<span class="alt">Şifre yenile</span>') +
      '<h1 class="baslik">Yeni şifren<span class="nokta">.</span></h1>' +
      '<form data-form="sifre-yenile" class="izgara" novalidate><input type="hidden" name="token" value="' + esc(token) + '">' +
      sifreAlani('sifre', 'new-password', 'Yeni şifre · en az 8 karakter') + sifreAlani('sifre2', 'new-password', 'Yeni şifre tekrar') +
      '<p class="hata genis" id="formHata" role="alert" hidden></p>' +
      '<button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Şifremi değiştir' + IK.ok + '</button></form>';
    return ust(geri('#/giris', 'Girişe dön'), '<span class="alt">Şifremi unuttum</span>') +
      '<h1 class="baslik">Şifreni yenile<span class="nokta">.</span></h1>' +
      (sifreGonderildi ? '<div class="t genis kobalt"><span class="k">E-posta yolda</span><span style="font-size:17px;font-weight:700;line-height:1.45">' + esc(sifreGonderildi) + '</span></div><a class="btn cerceve genis" href="#/giris">Girişe dön</a>'
        : '<p class="ik" style="padding:0 4px 6px;font-size:15px">Hesabının e-postasını yaz. 30 dakika geçerli bir yenileme bağlantısı gönderelim.</p>' +
        '<form data-form="sifre-unuttum" class="izgara" novalidate><label class="t genis alan"><span>E-posta</span><input name="eposta" type="email" autocomplete="email" inputmode="email" required placeholder="ornek@eposta.com" style="font-size:20px;letter-spacing:-.01em"></label>' +
        '<p class="hata genis" id="formHata" role="alert" hidden></p><button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Bağlantıyı gönder' + IK.ok + '</button></form>');
  }
  async function sifreFormu(tur, v) {
    const hataEl = document.getElementById('formHata'); const btn = document.getElementById('formBtn');
    const goster = (m) => { hataEl.textContent = m; hataEl.hidden = false; }; hataEl.hidden = true;
    if (tur === 'sifre-unuttum') { if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v.eposta || '').trim())) return goster('Geçerli bir e-posta adresi yaz.'); }
    else { if (String(v.sifre || '').length < 8) return goster('Şifre en az 8 karakter olmalı.'); if (v.sifre !== v.sifre2) return goster('İki şifre aynı değil. Tekrar yaz.'); }
    btn.disabled = true; const eski = btn.innerHTML; btn.textContent = 'Gönderiliyor…'; btn.classList.add('isliyor');
    try {
      const r = await istek(tur, 'POST', tur === 'sifre-unuttum' ? { eposta: String(v.eposta).trim() } : { token: v.token, sifre: v.sifre });
      if (!r.ok) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); return goster(r.j.hata || 'Bir sorun oluştu. Tekrar dene.'); }
      if (tur === 'sifre-unuttum') { sifreGonderildi = r.j.mesaj; render(); return; }
      if (r.j.kullanici) { hesap = r.j.kullanici; cevrimdisi = false; paylasimYukle(); const yerel = S.profil; S = yerel ? S : bos(); await veriCek(); toast('Şifren değişti. Hoş geldin, ' + hesap.ad + '.'); git(S.profil ? '#/' : '#/kurulum'); }
      else { toast('Şifren değişti. Başvurun onaylanınca yeni şifrenle girersin.'); git('#/giris'); }
    } catch (e) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); goster('Bağlantı kurulamadı. İnternetini kontrol et.'); }
  }

  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  function yasHesapla(d) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); if (!m) return 0;
    const b = new Date(); let y = b.getFullYear() - +m[1];
    if (b.getMonth() + 1 < +m[2] || (b.getMonth() + 1 === +m[2] && b.getDate() < +m[3])) y--;
    return y;
  }
  function dogumGunuMu(p) { const m = /^\d{4}-(\d{2})-(\d{2})$/.exec((p && p.dogum) || ''); const b = new Date(); return !!m && +m[1] === b.getMonth() + 1 && +m[2] === b.getDate(); }
  function ekranKurulum(basvuru) {
    if (basvuru) basvuru = !hesap && !cevrimdisi;
    const p = (!basvuru && S.profil) || (basvuru && S.basvuruTaslak) || { ad: hesap ? hesap.ad : '', cinsiyet: 'e', yas: '', boy: '', kilo: '', hedef: 'kas', spor: 'fitness', deneyim: 'orta', gun: 4, sakatlik: [], odak: [], ortam: 'salon', sure: 60, sezon: 'disi', saglik: false };
    const hap = (grup, deger, yazi, secili, coklu) => '<button type="button" class="hap' + (coklu ? ' siyah' : '') + '" data-act="hap" data-grup="' + grup + '" data-deger="' + deger + '"' + (coklu ? ' data-coklu="1"' : '') + ' aria-pressed="' + (secili ? 'true' : 'false') + '">' + yazi + '</button>';
    const tekli = (grup, liste, secili) => liste.map((x) => hap(grup, x[0], x[1], x[0] === secili)).join('');
    const dg = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.dogum || '') || [];
    const duzen = !basvuru && S.profil;
    return ust(basvuru ? geri('#/', 'Başa dön') : duzen ? geri('#/profilim') : logo, '<span class="alt">' + (basvuru ? 'Hesap oluştur' : duzen ? 'Bilgilerim' : 'Program kurulumu') + '</span>') +
      '<h1 class="baslik">' + (duzen ? 'Bilgilerini güncelle' : 'Seni tanıyalım') + '<span class="nokta">.</span></h1>' +
      (basvuru ? '<p class="ik" style="padding:0 4px 6px;font-size:15px;max-width:52ch">Birkaç bilgi yeter. Programın buna göre kurulur.</p>' : '') +
      '<form data-form="kurulum"' + (basvuru ? ' data-mod="basvuru"' : '') + ' class="izgara" novalidate>' +
      '<label class="t genis alan"><span>Adın</span><input name="ad" autocomplete="given-name" maxlength="30" value="' + esc(p.ad) + '" placeholder="Deniz" style="font-size:24px"></label>' +
      (basvuru ? '<label class="t genis alan"><span>E-posta</span><input name="eposta" type="email" autocomplete="email" inputmode="email" required placeholder="ornek@eposta.com" style="font-size:20px;letter-spacing:-.01em" value="' + esc(p.eposta || '') + '"></label>' + sifreAlani('sifre', 'new-password', 'Şifre · en az 8 karakter') + sifreAlani('sifre2', 'new-password', 'Şifre tekrar') : '') +
      '<fieldset class="t genis"><legend>Cinsiyet</legend><div class="haplar">' + tekli('cinsiyet', [['e', 'Erkek'], ['k', 'Kadın']], p.cinsiyet) + '</div><span class="ik">Kalori hesabı için gerekiyor.</span></fieldset>' +
      '<fieldset class="t genis"><legend>Doğum tarihin</legend><div class="dogum">' +
        '<label class="mini"><span>Gün</span><input name="dgun" inputmode="numeric" maxlength="2" autocomplete="bday-day" value="' + (dg[3] ? +dg[3] : '') + '" placeholder="14"></label>' +
        '<label class="mini"><span>Ay</span><select name="day" autocomplete="bday-month"><option value="">Seç</option>' + AYLAR.map((a, i) => '<option value="' + (i + 1) + '"' + (dg[2] && +dg[2] === i + 1 ? ' selected' : '') + '>' + a + '</option>').join('') + '</select></label>' +
        '<label class="mini"><span>Yıl</span><input name="dyil" inputmode="numeric" maxlength="4" autocomplete="bday-year" value="' + (dg[1] || '') + '" placeholder="1998"></label>' +
      '</div><span class="ik">Yaşını buradan hesaplarız. Doğum gününde sana küçük bir sürprizimiz var.</span></fieldset>' +
      '<fieldset class="t genis"><legend>Nerede yaşıyorsun?</legend><div class="kur-yer">' +
        '<label class="mini"><span>Ülke</span><select name="ulke" data-act-change="kur-ulke" autocomplete="country"><option value="">Seç</option>' + ULKE.map((x) => '<option value="' + x[0] + '"' + (p.ulke === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></label>' +
        '<label class="mini" id="kurSehir"><span>Şehir</span>' + sehirAlani(p.ulke || '', p.sehir || '', 'sehir') + '</label>' +
      '</div><span class="ik">İsteğe bağlı. Etkinliklerde önce kendi şehrini gösteririz. Profilinde görünmez.</span></fieldset>' +
      '<div class="genis" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ara)">' +
      '<label class="t alan"><span>Boy, cm</span><input name="boy" inputmode="numeric" value="' + esc(p.boy) + '" placeholder="178"></label>' +
      '<label class="t alan"><span>Kilo, kg</span><input name="kilo" inputmode="decimal" value="' + esc(p.kilo ? String(p.kilo).replace('.', ',') : '') + '" placeholder="76,4"></label>' +
      '</div>' +
      '<fieldset class="t genis"><legend>Hedefin</legend><div class="haplar">' + tekli('hedef', [['kas', 'Kas kazanmak'], ['yag', 'Yağ yakmak'], ['guc', 'Güçlenmek'], ['kondisyon', 'Kondisyon']], p.hedef) + '</div></fieldset>' +
      '<fieldset class="t genis"><legend>Uğraştığın spor</legend><div class="haplar">' + tekli('spor', [['fitness', 'Fitness'], ['futbol', 'Futbol'], ['basketbol', 'Basketbol'], ['kosu', 'Koşu'], ['yuzme', 'Yüzme'], ['tenis', 'Tenis'], ['dovus', 'Dövüş sporları']], p.spor) + '</div><span class="ik">Spora özel güç, sürat ve sakatlık önleme hareketleri eklenir.</span></fieldset>' +
      '<fieldset class="t genis" id="sezonAlan"' + (p.spor === 'fitness' ? ' hidden' : '') + '><legend>Şu an sezonda mısın?</legend><div class="haplar">' + tekli('sezon', [['disi', 'Sezon dışı / hazırlık'], ['ici', 'Sezon içi, maçlar var']], p.sezon || 'disi') + '</div><span class="ik">Sezon içinde set sayısı azalır, amaç kuvveti korumak olur.</span></fieldset>' +
      '<fieldset class="t genis"><legend>Nerede çalışacaksın? · birden fazla seçebilirsin</legend><div class="haplar">' + [['salon', 'Spor salonu'], ['ev', 'Evde, dambılla'], ['vucut', 'Ekipmansız'], ['dis', 'Dışarıda, parkta']].map((x) => hap('ortam', x[0], x[1], ortamlar(p).indexOf(x[0]) >= 0, true)).join('') + '</div><span class="ik">' + 'Hem salonda hem dışarıda çalışıyorsan ikisini de seç; günleri bu yerlere paylaştırırız. Ev: dambıl ve lastik bant. Ekipmansız: yalnızca vücut ağırlığı ve bir sandalye. Park: barfiks ve paralel bar.' + '</span></fieldset>' +
      '<fieldset class="t genis"><legend>Bir antrenman ne kadar sürsün?</legend><div class="haplar">' + tekli('sure', [['45', '45 dk'], ['60', '60 dk'], ['75', '75 dk'], ['90', '90 dk']], String(p.sure || 60)) + '</div></fieldset>' +
      '<fieldset class="t"><legend>Deneyim</legend><div class="haplar">' + tekli('deneyim', [['baslangic', 'Yeni'], ['orta', 'Orta'], ['ileri', 'İleri']], p.deneyim) + '</div></fieldset>' +
      '<div class="t ara-sb"><span class="k">Haftada</span><div class="satir"><button type="button" class="yuvarlak" data-act="gun" data-yon="-1" aria-label="Gün azalt">−</button><span class="buyuk num" id="gunSay">' + p.gun + '</span><button type="button" class="yuvarlak" data-act="gun" data-yon="1" aria-label="Gün artır">+</button></div><span class="k">gün antrenman</span></div>' +
      '<fieldset class="t genis"' + (basvuru ? ' hidden' : '') + '><legend>Programını kim yazsın?</legend><div class="haplar">' + tekli('yazan', [['biz', 'COMEBACK. kursun'], ['anlat', 'Anlatayım, koçum kursun'], ['ben', 'Kendim yazacağım']], S.program && S.program.ozel ? 'ben' : 'biz') + '</div>' +
        '<label class="alan" id="anlatAlan" hidden style="margin-top:8px"><span>Nasıl bir program istiyorsun?</span><textarea name="anlat" rows="3" maxlength="1200" placeholder="Ör. Haftada 4 gün, itiş-çekiş-bacak. Omuzlarım geri kalmış. En fazla 1 saat." style="font-size:16px"></textarea></label>' + '<span class="ik">Kendin yazarsan hareketleri kütüphaneden seçersin; istersen koçun yorumlar. Hazır programı da sonradan düzenleyebilirsin.</span></fieldset>' +
      '<fieldset class="t genis"><legend>Üzerine gitmek istediğin bölge</legend><div class="haplar">' + Object.keys(M.ODAK).map((k) => hap('odak', k, M.ODAK[k].ad, (p.odak || []).indexOf(k) >= 0, true)).join('') + '</div><span class="ik">En fazla 2 bölge. Seçtiğin bölgeye haftada 2 gün ek hareket koyarız. İstemezsen boş bırak.</span></fieldset>' +
      '<fieldset class="t genis"><legend>Ağrı ya da sakatlık var mı?</legend><div class="haplar">' + K.SAKATLIK.map((x) => hap('sakatlik', x[0], x[1], (p.sakatlik || []).indexOf(x[0]) >= 0, true)).join('') + '</div><span class="ik">Seçersen o bölgeyi zorlayan hareketlerin yerine güvenli olanları koyarız.</span></fieldset>' +
      '<fieldset class="t genis"><legend>Sağlık kontrolü</legend><span style="font-size:14px;line-height:1.5">Doktorun kalp rahatsızlığın olduğunu söyledi mi? Egzersizde ya da dinlenirken göğüs ağrısı, baş dönmesi veya bayılma yaşıyor musun? Hareketle kötüleşebilecek bir kemik ya da eklem sorunun, tansiyon veya kalp için düzenli kullandığın bir ilacın var mı?</span><div class="haplar">' + tekli('saglik', [['hayir', 'Hayır, hiçbiri'], ['evet', 'Evet, en az biri']], p.saglik ? 'evet' : 'hayir') + '</div><span class="ik">Ayrıntı saklanmaz; yalnızca evet/hayır cevabı, doktor onayı uyarısı için tutulur.</span></fieldset>' +
      '<label class="t genis onay"><input type="checkbox" name="yetiskin"' + (duzen || (hesap && !basvuru) ? ' checked' : '') + '><span>18 yaşından büyüğüm. Programın ve kalori hedeflerinin genel bilgi olduğunu, tıbbi tavsiye yerine geçmediğini biliyorum.</span></label>' +
      (basvuru ? '<label class="t genis onay"><input type="checkbox" name="riza"><span>Antrenman ve beslenme kayıtlarımın programımı hazırlamak için hesabımda saklanmasına onay veriyorum.</span></label>' +
        '<label class="t genis onay"><input type="checkbox" name="saglikRiza"><span><b>Açık rıza:</b> Doğum tarihim, kilo, boy, sakatlık bölgelerim ve sağlık kontrolü cevabım gibi sağlık verilerimin yalnızca programımı ve kalori hedefimi hesaplamak için işlenmesine açık rıza veriyorum. Rızamı hesabımı silerek her zaman geri alabilirim.</span></label>' +
        kosulKutu +
        '<label class="t genis alan"><span>Bizi nereden duydun? · isteğe bağlı</span><input name="kaynak" maxlength="60" placeholder="Instagram, arkadaşım, salonum…" value="' + esc(kaynakOn()) + '" style="font-size:17px"></label>' +
        belgeLink : '') +
      '<p class="hata genis" id="kurulumHata" role="alert" hidden></p>' +
      (basvuru ? '<button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Başvurumu gönder' + IK.ok + '</button><a class="metin-btn genis" href="#/giris" style="text-align:center;color:var(--murekkep)">Zaten hesabım var · <span style="color:var(--kobalt-yazi)">Giriş yap</span></a>' : '') +
      (basvuru ? '' : duzen
        ? '<div class="genis kurulum-tus"><button class="btn ana buyuk-btn" type="submit" name="tus" value="kaydet">Bilgilerimi kaydet' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>' +
          '<button class="btn cerceve" type="submit" name="tus" value="yeni">Kaydet ve programımı baştan oluştur</button>' +
          '<span class="ik">“Bilgilerimi kaydet” programına dokunmaz; kilo, yaş ve hedefe göre kalorini günceller.</span></div>'
        : '<button class="btn ana buyuk-btn genis" type="submit">Programımı oluştur' + IK.ok + '</button>') +
      '</form>';
  }

  // Haftalık kas başına set: hedef aralık 10–20 (Schoenfeld 2017)
  function planHacim(pr) {
    if (!pr.hacim) return '';
    const ust = 22; const [alt, tavan] = pr.hacimHedef || [10, 20];
    const satir = Object.keys(pr.hacim).map((m) => {
      const v = pr.hacim[m]; const w = Math.min(100, (v / ust) * 100);
      const durum = v >= alt ? (v > tavan ? 'fazla' : 'iyi') : (v >= alt * 0.6 ? 'az' : 'cokaz');
      return '<div class="hacim-satir ' + durum + '"><span>' + esc(K.KAS[m]) + '</span><div class="hacim-cubuk" aria-hidden="true"><span style="width:' + w + '%"></span><i style="left:' + (alt / ust * 100) + '%"></i></div><b class="num">' + sayi(v, 1) + '</b></div>';
    }).join('');
    return '<div class="t genis tum"><div class="satir"><span class="k">Haftalık set, kas başına</span><span class="ik">çizgi: ' + alt + ' set</span></div><div class="hacim">' + satir + '</div><span class="ik">Ana kas için set 1, destek kas için 0,5 sayıldı. Kas kazanımı için haftada 10–20 set önerilir.</span></div>';
  }

  /* ---------- hoca: öğrenci tarafı + hoca paneli ---------- */
  const HAPI = '/api/comeback/hoca/';
  async function histek(yol, yontem, veri) {
    const r = await fetch(HAPI + yol, { method: yontem || 'GET', credentials: 'same-origin', headers: veri ? { 'content-type': 'application/json' } : {}, body: veri ? JSON.stringify(veri) : undefined });
    const j = await r.json().catch(() => ({})); return { ok: r.ok, j };
  }
  let hocaDurum = null; // { hoca, atanan }
  async function hocaYukle() { try { const r = await histek('benim'); if (r.ok) { hocaDurum = r.j; render(); } } catch (e) { /* yok */ } }
  const hocaMi = () => hesap && (hesap.rol === 'koc' || hesap.rol === 'admin');
  function hocaKutu() {
    if (!hesap) return '';
    if (hocaDurum && hocaDurum.hoca) return '<div class="t h130"><span class="k">Hocam</span><b style="font-size:20px">' + esc(hocaDurum.hoca.ad) + '</b><span class="ik">Programını ve antrenmanlarını görebiliyor.</span><a class="btn siyah" href="#/mesaj/' + encodeURIComponent(hocaDurum.hoca.id) + '" style="min-height:40px;align-self:flex-start">Mesaj yaz</a><button class="metin-btn kucuk-metin" data-act="hoca-ayril" style="align-self:flex-start;color:var(--ikincil)">Hocamdan ayrıl</button></div>';
    return '<details class="t genis hoca-ac"><summary><span class="yigin"><b>Hocam</b><span class="ik">Hocanın verdiği kodla bağlan</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><form data-form="hoca-baglan" novalidate class="hoca-form"><input name="kod" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="Hoca kodu" aria-label="Hocanın 6 haneli kodu" style="border:0;background:var(--zemin);border-radius:14px;min-height:44px;padding:0 12px;font-size:17px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;width:100%"><label class="onay-mini"><input type="checkbox" name="riza"><span>Hocam programımı, antrenmanlarımı, kilomu ve kalori özetimi görebilir.</span></label><button class="btn siyah" type="submit" style="min-height:40px">Bağlan</button></form></details>';
  }
  function atananBant() {
    const a = hocaDurum && hocaDurum.atanan; if (!a) return '';
    return '<a class="t koyu genis" href="#/hoca-program" style="gap:4px"><span class="k">Hocan ' + esc(a.hoca) + ' sana program gönderdi</span><b style="font-size:20px">' + esc(a.program.ad || 'Yeni program') + '</b><span class="ik" style="color:#3E4410">Bak, beğenirsen kabul et.</span></a>';
  }
  function ekranHocaProgram() {
    const a = hocaDurum && hocaDurum.atanan; if (!a) { location.hash = '#/'; return ''; }
    const pr = a.program;
    return ust(geri('#/'), '<span class="alt">Hocandan · ' + esc(a.hoca) + '</span>') +
      '<h1 class="baslik">' + esc(pr.ad || 'Yeni program') + '<span class="nokta">.</span></h1>' +
      (a.not ? '<div class="t koyu"><span class="k">Hocanın notu</span><span style="line-height:1.5">' + esc(a.not) + '</span></div>' : '') +
      pr.gunler.map((g) => '<div class="t"><div class="satir"><b style="font-size:17px">' + esc(g.ad) + '</b><span class="ik">' + GUN_AD[g.hafta] + '</span></div><div class="liste">' + g.hareketler.map((x) => '<div><div class="ad"><b>' + esc((D.HAREKET[x.id] || { ad: x.id }).ad) + '</b></div><span class="num" style="font-weight:800;font-size:14px">' + (+x.set || 0) + ' × ' + esc(x.tekrar) + '</span></div>').join('') + '</div></div>').join('') +
      '<div class="uyari">Kabul edersen şu anki programının yerine bu geçer. Geçmiş antrenmanların ve rekorların silinmez.</div>' +
      '<button class="btn ana buyuk-btn" data-act="atanan" data-kabul="1">Kabul et, bununla çalışacağım' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>' +
      '<button class="metin-btn" data-act="atanan" data-kabul="0" style="align-self:center;color:var(--ikincil)">Şimdilik istemiyorum</button>';
  }
  // hoca paneli
  let hp = { kod: null, liste: null, ogr: null, ogrId: null, yuk: false };
  async function hpYukle(id) {
    if (hp.yuk) return; hp.yuk = true;
    try {
      if (id) { const r = await histek('ogrenci/' + encodeURIComponent(id)); hp.ogr = r.ok ? r.j : { hata: r.j.hata || 'Yüklenemedi.' }; hp.ogrId = id; }
      else { const [k, l] = await Promise.all([histek('kod'), histek('ogrenciler')]); hp.kod = k.j.kod || null; hp.liste = l.ok ? l.j.liste : []; }
    } catch (e) { if (id) hp.ogr = { hata: 'Bağlantı kurulamadı.' }; else hp.liste = []; }
    hp.yuk = false; render();
  }
  // ana sayfada hocalara özel kutu: öğrenciler, bu hafta kim geldi, mesajlar, davet kodu
  function hocaAnaKutu() {
    if (!hocaMi()) return '';
    if (!hp.liste && !hp.yuk) setTimeout(() => hpYukle(), 0);
    const l = hp.liste || []; const gelen = l.filter((o) => (+o.haftalik || 0) > 0).length;
    const yuz = l.slice(0, 4).map((o) => '<span class="hk-ogr" title="' + esc(o.ad) + '">' + basHarf(o.ad) + '<i style="--o:' + Math.min(1, (+o.haftalik || 0) / Math.max(1, +o.gun || 4)).toFixed(2) + '"></i></span>').join('');
    return '<section class="t koyu genis hoca-ana" aria-label="Hoca paneli">' +
      '<div class="ha-ust"><span class="k b-baslik">' + unvanSvg('koc', 22) + 'Hoca paneli</span>' + (hp.kod ? '<span class="ha-kod num">Kod ' + esc(hp.kod) + '</span>' : '') + '</div>' +
      '<div class="ha-orta"><div class="yigin"><b class="ha-sayi num">' + (hp.liste ? l.length : '–') + '</b><span class="ik">öğrenci</span></div><div class="yigin"><b class="ha-sayi num">' + (hp.liste ? gelen : '–') + '</b><span class="ik">bu hafta geldi</span></div>' + (yuz ? '<div class="ha-yuz" aria-hidden="true">' + yuz + '</div>' : '') + '</div>' +
      '<div class="ha-dugmeler"><a class="btn beyaz" href="#/hoca">Öğrencilerim' + IK.ok + '</a><a class="btn ha-mesaj" href="#/mesajlar">Mesajlar' + (okunmamis ? '<i class="mn-sayac num">' + okunmamis + '</i>' : '') + '</a></div></section>';
  }
  /* ---------- hoca silüeti: fotoğraf yerine markanın silüet avatarı ---------- */
  const HOCA_SIL = [['e1', 'Erkek'], ['e2', 'Erkek'], ['k1', 'Kadın'], ['k2', 'Kadın']];
  let hsSecili = null, hsYuk = false;
  function ekranHocaAvatar() {
    if (!hocaMi()) { location.hash = '#/profilim'; return ''; }
    return ust(geri('#/profilim'), '<span class="alt">Hoca silüeti</span>') +
      '<h1 class="baslik">Silüetini seç<span class="nokta">.</span></h1>' +
      '<p class="ik hs-acik">Fotoğraf koymak istemezsen profilinde, mesajlarda ve öğrencilerinin ekranında bu silüet görünür.</p>' +
      '<div class="hs-izgara" role="radiogroup" aria-label="Hoca silüetleri">' + HOCA_SIL.map(([id, ad]) => '<button class="hs-kart' + (hsSecili === id ? ' secili' : '') + '" role="radio" aria-checked="' + (hsSecili === id) + '" data-act="hs-sec" data-id="' + id + '"><img src="/comeback/img/hoca/' + id + '.webp" alt="' + ad + ' hoca silüeti" loading="lazy" decoding="async" width="300" height="400"><span>' + ad + '</span></button>').join('') + '</div>' +
      '<button class="btn ana buyuk-btn hs-kaydet" data-act="hs-kaydet"' + (hsSecili && !hsYuk ? '' : ' disabled') + '>' + (hsYuk ? 'Kaydediliyor…' : 'Profil resmim yap') + '</button>';
  }
  // seçilen silüetin baş-gövde kısmını 192 px kare WebP yapar (sunucu sınırı 60 KB)
  function hsHazirla(id) {
    return new Promise((ok, red) => {
      const im = new Image();
      im.onload = () => {
        const w = im.naturalWidth, h = im.naturalHeight, k = Math.round(w * 0.86);
        const c = document.createElement('canvas'); c.width = c.height = 192;
        const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
        x.drawImage(im, (w - k) / 2, Math.round(h * 0.06), k, k, 0, 0, 192, 192);
        let d = c.toDataURL('image/webp', 0.86);
        if (!/^data:image\/webp/.test(d)) d = c.toDataURL('image/jpeg', 0.86);
        ok(d);
      };
      im.onerror = () => red(new Error('silüet'));
      im.src = '/comeback/img/hoca/' + id + '.webp';
    });
  }
  const HEDEF_AD = { kas: 'Kas', yag: 'Yağ yakımı', guc: 'Güç', kondisyon: 'Kondisyon' };
  /* ---------- hoca başvurusu: belge doğrulanmadan hoca rolü verilmez (en az 2. kademe antrenörlük belgesi ya da spor bilimleri diploması) ---------- */
  const hb = { veri: null, yuk: false, gorsel: '', yeniden: false };
  const HB_TUR = [['antrenor', 'Antrenörlük belgesi'], ['diploma', 'Spor bilimleri diploması'], ['sertifika', 'Uluslararası sertifika']];
  function hbYukle() {
    if (hb.yuk || !hesap) return; hb.yuk = true;
    istek('hoca-basvuru').then((r) => { hb.yuk = false; hb.veri = r.ok ? r.j : { hata: r.j.hata || 'Yüklenemedi.' }; if (location.hash === '#/hoca-ol') render(); }).catch(() => { hb.yuk = false; hb.veri = { hata: 'Bağlantı kurulamadı.' }; if (location.hash === '#/hoca-ol') render(); });
  }
  const hbSonGun = () => { const t = (hb.veri && hb.veri.sonGun) || '2027-01-01'; return new Date(t + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); };
  function hocaBelgeBant() {
    if (!hesap || hesap.rol !== 'koc' || hesap.hocaBelge) return '';
    return '<a class="t koyu genis" href="#/hoca-ol" style="gap:4px"><span class="k">Belgeni yükle</span><b style="font-size:19px">Hocalık artık belgeyle doğrulanıyor.</b><span class="ik" style="color:var(--koyu-ikincil)">En az 2. kademe antrenörlük belgesi ya da spor bilimleri diploması. Son gün ' + hbSonGun() + '.</span></a>';
  }
  function hbBelgeYazi(b) { if (!b) return ''; const t = (HB_TUR.find((x) => x[0] === b.tur) || ['', ''])[1]; return [t, b.kademe ? b.kademe + '. kademe' : '', b.brans, b.kurum].filter(Boolean).map(esc).join(' · '); }
  function ekranHocaOl() {
    if (!hesap) { location.hash = '#/giris'; return ''; }
    const bas = ust(geri(hocaMi() ? '#/hoca' : '#/menu/topluluk'), '<span class="alt">Hoca başvurusu</span>') + '<h1 class="baslik">' + (hesap.rol === 'koc' ? 'Belgeni yükle' : 'Hoca ol') + '<span class="nokta">.</span></h1>';
    if (!hb.veri) { hbYukle(); return bas + iskelet(2); }
    if (hb.veri.hata) return bas + '<div class="izgara">' + bosEkran('Yüklenemedi', hb.veri.hata, '<button class="btn ana kucuk" data-act="hb-yeniden">Tekrar dene</button>') + '</div>';
    const b = hb.veri.basvuru; const belge = hesap.hocaBelge || hb.veri.belge;
    if (belge && (hesap.rol === 'koc' || hesap.rol === 'admin')) return bas + '<div class="izgara"><div class="t kobalt genis" style="gap:6px"><span class="k">Doğrulanmış hoca</span><b style="font-size:24px">Belgen onaylı.</b><span style="opacity:.85;font-size:14px;line-height:1.45">' + hbBelgeYazi(belge) + '</span><a class="btn beyaz" href="#/hoca" style="align-self:flex-start;margin-top:6px">Hoca paneli</a></div></div>';
    if (b && b.durum === 'bekliyor' && !hb.yeniden) return bas + '<div class="izgara"><div class="t genis" style="gap:6px"><span class="k">Başvurun inceleniyor</span><b style="font-size:20px">Belgeni kontrol ediyoruz.</b><span class="ik">Genelde 1–2 gün sürer. Sonucu e-postayla bildiririz. Gönderim: ' + esc(new Date(b.zaman).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })) + '.</span><button class="metin-btn" data-act="hb-yeniden" style="align-self:flex-start;padding-left:0;color:var(--kobalt-yazi)">Belgeyi değiştir</button></div></div>';
    const alan = (ad, et, ph, ek) => '<label class="t genis alan"><span>' + et + '</span><input name="' + ad + '" maxlength="80" placeholder="' + ph + '"' + (ek || '') + ' style="font-size:18px"></label>';
    return bas + '<form data-form="hoca-ol" class="izgara" novalidate>' +
      (b && b.durum === 'reddedildi' ? '<div class="t genis" style="gap:4px"><span class="k">Önceki başvurun onaylanmadı</span><span style="line-height:1.45">' + esc(b.neden || '') + '</span></div>' : '') +
      (hesap.rol === 'koc' ? '<div class="t genis"><span class="ik" style="font-size:15px;line-height:1.5">Hoca hesabın belge kuralından önce açıldı. Belgeni <b>' + hbSonGun() + '</b> tarihine kadar yükle; yüklenmezse hesabın üye hesabına döner, öğrencilerinin elindeki programlar kalır.</span></div>' : '<div class="t genis"><span class="ik" style="font-size:15px;line-height:1.5">COMEBACK.’te hoca olmak için belge gerekir: en az <b>2. kademe (Temel Antrenör)</b> antrenörlük belgesi, spor bilimleri / BESYO diploması ya da tanınmış uluslararası sertifika. Belgen yalnızca doğrulama için görülür; karar verildikten sonra silinir.</span></div>') +
      '<label class="t genis alan"><span>Belge türü</span><select name="tur" style="font-size:17px;border:0;background:transparent;min-height:40px">' + HB_TUR.map((x) => '<option value="' + x[0] + '">' + x[1] + '</option>').join('') + '</select></label>' +
      '<label class="t genis alan"><span>Kademe · yalnızca antrenörlük belgesinde</span><select name="kademe" style="font-size:17px;border:0;background:transparent;min-height:40px"><option value="">Seç</option><option value="2">2. kademe · Temel Antrenör</option><option value="3">3. kademe · Kıdemli Antrenör</option><option value="4">4. kademe · Baş Antrenör</option><option value="5">5. kademe · Teknik Direktör</option></select></label>' +
      alan('belgeAd', 'Belgedeki adın soyadın · hesabındakiyle aynı', 'Ad Soyad', ' required autocomplete="name"') +
      alan('brans', 'Branş', 'Fitness, Vücut Geliştirme…') +
      alan('kurum', 'Veren kurum ya da üniversite', 'GSB, federasyon ya da üniversite') +
      alan('belgeNo', 'Belge no ya da e-Devlet barkodu · isteğe bağlı', 'İsteğe bağlı') +
      '<label class="t genis" style="gap:8px;cursor:pointer"><span class="k">Belgenin fotoğrafı ya da e-Devlet çıktısının ekran görüntüsü</span><input type="file" accept="image/*" data-in="hb-belge" class="hb-dosya" style="position:absolute;width:1px;height:1px;opacity:0"><span class="btn cerceve" style="align-self:flex-start;min-height:44px">' + (hb.gorsel ? 'Başka görsel seç' : 'Görsel seç') + '</span><img id="hbOnizle" alt="Belge önizlemesi" style="max-width:100%;border-radius:14px;' + (hb.gorsel ? '' : 'display:none') + '" src="' + (hb.gorsel || '') + '"></label>' +
      '<p class="hata genis" id="formHata" role="alert" hidden></p>' +
      '<button class="btn ana buyuk-btn genis" type="submit">Başvuruyu gönder' + IK.ok + '</button></form>';
  }
  async function hbKucult(file) {
    const img = await createImageBitmap(file);
    const s0 = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * s0); c.height = Math.round(img.height * s0);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    let q = 0.82; let d = c.toDataURL('image/jpeg', q); while (d.length > 1300000 && q > 0.4) { q -= 0.12; d = c.toDataURL('image/jpeg', q); }
    return d;
  }
  function ekranHoca(id) {
    if (!hocaMi()) { location.hash = '#/profil'; return ''; }
    if (id) return ekranHocaOgrenci(id);
    if (!hp.liste) { hpYukle(); return ust(geri('#/'), '<span class="alt">Hoca paneli</span>') + '<h1 class="baslik">Öğrencilerim<span class="nokta">.</span></h1>' + iskelet(3); }
    return ust(geri('#/')) +
      '<h1 class="baslik">Öğrencilerim<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + hocaBelgeBant() + '<div class="t kobalt genis" style="gap:6px"><span class="k">Davet kodun</span><span class="dev num" style="font-size:52px;letter-spacing:.06em">' + esc(hp.kod || '—') + '</span><span style="opacity:.85;font-size:14px;line-height:1.45">Öğrencin uygulamada Menü → Topluluk ayarları → Hocam alanına bu kodu yazınca sana bağlanır.</span>' +
      '<div class="satir" style="gap:8px;justify-content:flex-start"><button class="btn beyaz" data-act="hp-kod-paylas" style="min-height:42px">Paylaş</button><button class="metin-btn" data-act="hp-kod-yenile" style="color:#fff;opacity:.85">Kodu yenile</button></div></div>' +
      (hp.liste.length ? hp.liste.map((o) => '<a class="t genis" href="#/hoca/' + encodeURIComponent(o.id) + '" style="gap:4px"><div class="satir"><b style="font-size:20px">' + esc(o.ad) + '</b><span class="etiket">' + (+o.haftalik || 0) + ' / ' + ((+o.gun) || '?') + ' bu hafta</span></div><span class="ik">' + esc([HEDEF_AD[o.hedef] || '', o.kilo ? sayi(o.kilo, 1) + ' kg' : '', o.program || ''].filter(Boolean).join(' · ')) + '</span><span class="ik">Son antrenman: ' + (o.son_antrenman ? esc(o.son_antrenman.tarih + ' · ' + o.son_antrenman.ad) : 'henüz yok') + '</span></a>').join('') : '<div class="t bos genis"><b>Henüz öğrencin yok.</b><span class="ik">Kodunu öğrencilerinle paylaş.</span></div>') +
      '</div>';
  }
  function ekranHocaOgrenci(id) {
    if (!hp.ogr || hp.ogrId !== id) { hp.ogr = null; hpYukle(id); return ust(geri('#/hoca'), '<span class="alt">Öğrenci</span>') + iskelet(3); }
    if (hp.ogr.hata) return ust(geri('#/hoca')) + '<div class="t"><span>' + esc(hp.ogr.hata) + '</span></div>';
    const o = hp.ogr.ozet; const pr = o.profil;
    const sakat = (pr.sakatlik || []).map((b) => (K.SAKATLIK.find((x) => x[0] === b) || [b, b])[1]).join(', ');
    return ust(geri('#/hoca'), '<span class="alt">Öğrenci</span>') +
      '<h1 class="baslik">' + esc(hp.ogr.ogrenci.ad) + '<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      '<div class="t kobalt genis"><span class="k">Bilgiler</span><span style="font-weight:700;line-height:1.5">' + esc([pr.cinsiyet === 'k' ? 'Kadın' : 'Erkek', pr.yas ? pr.yas + ' yaş' : '', pr.boy ? pr.boy + ' cm' : '', HEDEF_AD[pr.hedef] || '', { baslangic: 'yeni başlayan', orta: 'orta seviye', ileri: 'ileri seviye' }[pr.deneyim] || '', pr.gun ? 'haftada ' + pr.gun + ' gün' : '', (K.ORTAM[pr.ortam] || {}).ad || ''].filter(Boolean).join(' · ')) + '</span>' + (sakat ? '<span style="opacity:.85">Dikkat: ' + esc(sakat) + '</span>' : '') + '</div>' +
      '<div class="t h130"><span class="k">Kilo</span><span class="orta num">' + (o.kilo.length ? sayi(o.kilo[o.kilo.length - 1].kg, 1) : '—') + '<span class="ik"> kg</span></span><span class="ik">' + (o.kilo.length >= 2 ? (o.kilo[o.kilo.length - 1].kg - o.kilo[0].kg >= 0 ? '+' : '') + sayi(o.kilo[o.kilo.length - 1].kg - o.kilo[0].kg, 1) + ' kg (' + o.kilo.length + ' tartı)' : 'tek kayıt') + '</span></div>' +
      '<div class="t h130"><span class="k">Kalori (14 gün ort.)</span><span class="orta num">' + (o.ortKcal14 ? sayi(o.ortKcal14) : '—') + '</span><span class="k">' + (o.hedef ? 'hedef ' + sayi(o.hedef.kcal) + ' · ' : '') + o.kayitliGun14 + ' gün kayıt</span></div>' +
      '<div class="t genis" style="padding:12px 16px 4px"><span class="k">Son antrenmanlar</span><div class="liste">' + (o.antrenmanlar.length ? o.antrenmanlar.slice(0, 8).map((a) => '<div><div class="ad"><b>' + esc(a.ad) + '</b><span class="ik">' + esc(a.tarih) + '</span></div><span class="num ik" style="font-weight:700">' + (+a.set || 0) + ' set · ' + sayi(a.hacim) + ' kg · ' + (+a.dk || 0) + ' dk</span></div>').join('') : '<div><span class="ik">Henüz antrenman kaydı yok.</span></div>') + '</div></div>' +
      '<div class="t genis"><div class="satir"><span class="k">Programı</span>' + (hp.ogr.bekleyen ? '<span class="etiket">Gönderdiğin program onay bekliyor</span>' : '') + '</div>' + (o.program ? '<b style="font-size:17px">' + esc(o.program.ad) + '</b>' + o.program.gunler.map((g) => '<span class="ik"><b style="color:var(--murekkep)">' + GUN_KISA[g.hafta] + ' ' + esc(g.ad) + ':</b> ' + g.hareketler.map((x) => esc((D.HAREKET[x.id] || { ad: x.id }).ad) + ' ' + (+x.set || 0) + '×' + esc(x.tekrar)).join(', ') + '</span>').join('') : '<span class="ik">Programı yok.</span>') + '</div>' +
      '</div>' +
      '<a class="btn siyah" href="#/mesaj/' + encodeURIComponent(hp.ogr.ogrenci.id) + '">Mesaj yaz</a>' +
      '<button class="btn ana buyuk-btn" data-act="hp-program" data-bos="0">' + (o.program ? 'Programını düzenleyip gönder' : 'Program yaz ve gönder') + IK.ok + '</button>' +
      (o.program ? '<button class="btn cerceve" data-act="hp-program" data-bos="1">Sıfırdan program yaz</button>' : '') +
      '<button class="metin-btn" data-act="hp-cikar" style="align-self:center;color:var(--ikincil)">Öğrenciyi listeden çıkar</button>';
  }

  /* ---------- ana ekrana ekle (PWA) ---------- */
  let kurulumIstemi = null; let ekleAcik = false;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); kurulumIstemi = e; render(); });
  window.addEventListener('appinstalled', () => { kurulumIstemi = null; try { localStorage.setItem('cb-eklendi', '1'); } catch (er) { /* yok */ } toast('COMEBACK. ana ekranına eklendi.'); render(); });
  const tekBasina = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true || !!window.Capacitor;
  const iosMu = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function ekleKutu(kucuk) {
    if (tekBasina()) return '';
    let kapali = false;
    // ana sayfadaki büyük kutu yalnız ilk gün görünür; sonrası Menü → Uygulama ayarları → Görünüm'de durur
    try { if (!kucuk) { const ilk = localStorage.getItem('cb-ekle-ilk'); if (!ilk) localStorage.setItem('cb-ekle-ilk', tarihKey()); kapali = localStorage.getItem('cb-ekle-kapat') === '1' || (!!ilk && ilk !== tarihKey()); } } catch (e) { /* yok */ }
    if (kapali) return '';
    const yonerge = ekleAcik ? '<ol class="rutin" style="margin-top:4px">' + (iosMu()
      ? '<li><b>Safari’de alttaki Paylaş düğmesine dokun</b><span>kutudan yukarı çıkan ok simgesi</span></li><li><b>“Ana Ekrana Ekle”yi seç</b><span>listeyi biraz aşağı kaydırman gerekebilir</span></li><li><b>Sağ üstte “Ekle”ye dokun</b><span>COMEBACK. ikonu ana ekranında belirir</span></li>'
      : '<li><b>Tarayıcının sağ üstündeki ⋮ menüsünü aç</b><span>Chrome, Samsung İnternet</span></li><li><b>“Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç</b><span></span></li><li><b>“Ekle”ye dokun</b><span>COMEBACK. ikonu ana ekranında belirir</span></li>') + '</ol>' : '';
    return '<div class="t koyu genis ekle-kutu"><div class="satir" style="align-items:flex-start"><div class="yigin" style="gap:4px"><span class="k">Uygulama gibi kullan</span><b style="font-size:20px">Ana ekranına ekle</b><span class="ik" style="color:var(--koyu-ikincil)">Tek dokunuşla aç, tam ekran çalışsın, internet yokken de kayıt al.</span></div>' +
      (!kucuk ? '<button class="pd-ikon" data-act="ekle-kapat" aria-label="Kapat" style="background:rgba(255,255,255,.1);color:#fff">' + IK.kapat + '</button>' : '') + '</div>' +
      yonerge + '<button class="btn beyaz" data-act="ekle" style="align-self:flex-start;min-height:44px">' + (kurulumIstemi ? 'Ana ekrana ekle' : ekleAcik ? 'Tamam' : 'Nasıl eklenir?') + IK.ok + '</button></div>';
  }

  /* ---------- hedef değiştirme ---------- */
  let hedefTaslak = null;
  // çalışma yerleri: tek ortam (eski) ya da birden fazla (ör. hem salon hem dışarı)
  const gunProfil = (g) => (g && g.ortam ? Object.assign({}, S.profil, { ortam: g.ortam }) : S.profil);
  const ORTAM_KISA = { salon: 'Salon', ev: 'Ev', vucut: 'Ekipmansız', dis: 'Dışarıda' };
  const ortamlar = (p) => (p && Array.isArray(p.ortamlar) && p.ortamlar.length ? p.ortamlar : [(p && p.ortam) || 'salon']);
  function ekranHedef() {
    if (!S.profil) return ekranKarsilama();
    const p = hedefTaslak || (hedefTaslak = JSON.parse(JSON.stringify(S.profil)));
    const hp = (grup, liste, secili, coklu) => liste.map((x) => '<button type="button" class="hap' + (coklu ? ' siyah' : '') + '" data-act="hedef-sec" data-grup="' + grup + '" data-deger="' + x[0] + '" aria-pressed="' + (coklu ? (secili || []).indexOf(x[0]) >= 0 : x[0] === secili) + '">' + x[1] + '</button>').join('');
    const yeni = M.hedefHesapla(p);
    const ozel = S.program && S.program.ozel;
    return ust(geri('#/profil'), '<span class="alt">Hedefin</span>') +
      '<h1 class="baslik">Ne istiyorsun<span class="nokta">?</span></h1>' +
      '<div class="izgara">' +
      '<div class="t genis"><span class="k">Hedefin</span><div class="haplar">' + hp('hedef', [['kas', 'Kas kazanmak'], ['yag', 'Yağ yakmak'], ['guc', 'Güçlenmek'], ['kondisyon', 'Kondisyon']], p.hedef) + '</div></div>' +
      '<div class="t genis"><span class="k">Haftada kaç gün?</span><div class="haplar">' + hp('gun', [2, 3, 4, 5, 6].map((n) => [String(n), n + ' gün']), String(p.gun)) + '</div></div>' +
      '<div class="t genis"><span class="k">Üzerine gitmek istediğin bölge · en fazla 2</span><div class="haplar">' + hp('odak', Object.keys(M.ODAK).map((k) => [k, M.ODAK[k].ad]), p.odak || [], true) + '</div></div>' +
      '<div class="t genis"><span class="k">Nerede çalışacaksın? · birden fazla seçebilirsin</span><div class="haplar">' + hp('ortam', [['salon', 'Spor salonu'], ['ev', 'Evde, dambılla'], ['vucut', 'Ekipmansız'], ['dis', 'Dışarıda']], ortamlar(p), true) + '</div>' + (ortamlar(p).length > 1 ? '<span class="ik">Antrenman günlerini ' + ortamlar(p).map((o) => (K.ORTAM[o] || { ad: o }).ad.toLowerCase()).join(' ve ') + ' arasında sırayla paylaştırırız.</span>' : '') + '</div>' +
      '<div class="t genis"><span class="k">Bir antrenman ne kadar sürsün?</span><div class="haplar">' + hp('sure', [['45', '45 dk'], ['60', '60 dk'], ['75', '75 dk'], ['90', '90 dk']], String(p.sure || 60)) + '</div></div>' +
      '<div class="t genis"><span class="k">Günlük protein</span><div class="haplar">' + [['dusuk', 'Az'], ['orta', 'Orta'], ['yuksek', 'Yüksek']].map((x) => { const pp = Object.assign({}, p, { protSeviye: x[0] }); const h = M.hedefHesapla(pp); return '<button type="button" class="hap" data-act="hedef-sec" data-grup="protSeviye" data-deger="' + x[0] + '" aria-pressed="' + ((p.protSeviye || '') === x[0]) + '">' + x[1] + ' · ' + h.protein + ' g</button>'; }).join('') +
        '<button type="button" class="hap" data-act="hedef-sec" data-grup="protSeviye" data-deger="" aria-pressed="' + !p.protSeviye + '">Önerilen · ' + M.hedefHesapla(Object.assign({}, p, { protSeviye: '' })).protein + ' g</button>' +
        '<button type="button" class="hap" data-act="hedef-sec" data-grup="protSeviye" data-deger="ozel" aria-pressed="' + (p.protSeviye === 'ozel') + '">Kendim belirleyeyim</button></div>' +
        (p.protSeviye === 'ozel' ? '<label class="mini" style="max-width:220px"><span>Günlük protein, g</span><input id="protG" data-in="prot-g" inputmode="numeric" value="' + (p.protG || yeni.protein) + '"></label>' : '') +
        '<span class="ik">Çoğu kişi için kilo başına 1,4–1,8 g yeterli. Fazla kiloluysan boyuna göre hesaplanır. Doldurması zor geliyorsa “Az” ile başla; kas kaybı riski düşük hedefte bile azdır.</span></div>' +
      '<div class="t genis"><span class="k">Yeni günlük hedefin</span><span class="orta num">' + sayi(yeni.kcal) + ' kcal</span><span class="k">' + yeni.protein + ' g protein (' + String(yeni.protKg).replace('.', ',') + ' g/kg) · şu an ' + sayi(S.hedef.kcal) + ' kcal, ' + S.hedef.protein + ' g protein</span></div>' +
      '</div>' +
      (ozel ? '<div class="uyari">Kendi yazdığın programın korunur, sadece kalori hedefin güncellenir. İstersen programı da yeni hedefe göre COMEBACK. kursun.</div>' : '<div class="uyari">Programın yeni hedefe göre yeniden kurulur. Geçmiş antrenmanların, rekorların ve öğünlerin silinmez.</div>') +
      '<button class="btn ana buyuk-btn" data-act="hedef-kaydet" data-program="' + (ozel ? '0' : '1') + '">' + (ozel ? 'Kalori hedefimi güncelle' : 'Kaydet, programımı yeniden kur') + IK.ok + '</button>' +
      (ozel ? '<button class="btn cerceve" data-act="hedef-kaydet" data-program="1">Programımı da COMEBACK. kursun</button>' : '<button class="btn cerceve" data-act="hedef-kaydet" data-program="0">Programıma dokunma, sadece kalori ve protein</button>') +
      '<a class="metin-btn" href="#/kurulum" style="align-self:center;color:var(--ikincil)">Yaş, kilo, sakatlık gibi diğer bilgileri değiştir</a>';
  }

  /* ---------- topluluk: forum, meydan okuma, hoca mesajları ---------- */
  const TAPI = '/api/comeback/topluluk/';
  async function tistek(yol, yontem, veri) {
    const r = await fetch(TAPI + yol, { method: yontem || 'GET', credentials: 'same-origin', headers: veri ? { 'content-type': 'application/json' } : {}, body: veri ? JSON.stringify(veri) : undefined });
    const j = await r.json().catch(() => ({})); return { ok: r.ok, j };
  }
  /* ---------- program paylaşımı (kullanıcı adıyla) ---------- */
  let paylasPr = null; let paylasOnay = null; let paylasYuk = false; let gelenler = null;
  async function paylasimYukle() { try { const r = await tistek('paylasim'); if (r.ok) { gelenler = r.j.liste || []; render(); } } catch (e) { /* yok */ } }
  const ozetProgram = (pr) => ({ ad: pr.ad, gunler: pr.gunler.filter((g) => g.hareketler.length).map((g) => ({ ad: g.ad, hafta: g.hafta, hareketler: g.hareketler.map((x) => ({ id: x.id, set: x.set, tekrar: x.tekrar, birim: x.birim, alt: x.alt, ust: x.ust, dinlenme: x.dinlenme, blok: x.blok, rir: x.rir, not: x.not, isinma: x.isinma })) })) });
  // Grind'de program paylaşımı: açıklamayla, tweet gibi; istenirse profilde en üstte durur. Gören kişi kendine alıp düzenleyebilir.
  let pgTaslak = null;
  const hAdi = (id) => (D.HAREKET[id] ? D.HAREKET[id].ad : '');
  const tekrarYaz = (x) => (x.set || 1) + ' × ' + (x.tekrar || '') + (x.birim && x.birim !== 'tekrar' && !/[a-zçğıöşü]\s*$/i.test(x.tekrar || '') ? ' ' + x.birim : '');
  function progGovde(pr, tam) {
    const gunler = ((pr && pr.gunler) || []).filter((g) => (g.hareketler || []).length); const top = gunler.reduce((a, g) => a + g.hareketler.length, 0);
    return '<div class="gn-prog"><span class="gn-sayi num">' + gunler.length + ' gün · ' + top + ' hareket</span><span class="gn-ne">' + esc((pr && pr.ad) || 'Program') + '<span class="nokta">.</span></span><ol class="gnp-gunler">' +
      gunler.map((g) => {
        const l = g.hareketler.filter((x) => hAdi(x.id));
        if (tam) return '<li><b>' + esc(g.ad) + '</b><ul>' + l.map((x) => '<li><span>' + esc(hAdi(x.id)) + '</span><span class="num">' + esc(tekrarYaz(x)) + '</span></li>').join('') + '</ul></li>';
        const k = l.slice(0, 3); return '<li><b>' + esc(g.ad) + '</b><span>' + k.map((x) => esc(hAdi(x.id))).join(' · ') + (l.length > k.length ? ' <i class="num">+' + (l.length - k.length) + '</i>' : '') + '</span></li>';
      }).join('') + '</ol></div>';
  }
  function pgBaslat(kaynak, donus) { pgTaslak = { pr: ozetProgram(kaynak), metin: '', gor: 'herkes', sabit: false, donus: donus || '#/antrenman' }; }
  function ekranProgGrind() {
    const bas = (d) => ust(geri(d), '<span class="alt">Grind</span>') + '<h1 class="baslik">Programını paylaş<span class="nokta">.</span></h1>';
    if (!hesap) return bas('#/antrenman') + '<div class="izgara">' + bosEkran('Önce giriş yap', 'Programını Grind’de paylaşmak için hesabınla giriş yap.', '<a class="btn ana kucuk" href="#/giris">Giriş yap' + IK.ok + '</a>') + '</div>';
    if (!pgTaslak && S.program && S.program.gunler.some((g) => g.hareketler.length)) pgBaslat(S.program);
    if (!pgTaslak) return bas('#/antrenman') + '<div class="izgara">' + bosEkran('Paylaşılacak program yok', 'Önce programına birkaç hareket ekle; sonra buradan paylaşırsın.', '<a class="btn ana kucuk" href="#/program">Programı düzenle' + IK.ok + '</a>') + '</div>';
    const t = pgTaslak;
    return bas(t.donus) + '<form data-form="pg-paylas" class="izgara pg-form" novalidate style="grid-template-columns:1fr">' +
      '<label class="t alan"><span>Açıklama · isteğe bağlı</span><textarea id="pgMetin" data-in="pg-metin" name="metin" rows="4" maxlength="500" placeholder="Ör. 8 haftadır bununla gidiyorum. Haftada 4 gün, omzu geride kalanlar için.">' + esc(t.metin) + '</textarea></label>' +
      '<div class="t pg-onizle">' + progGovde(t.pr) + '</div>' +
      '<div class="t" style="gap:10px"><span class="k">Kim görsün</span><div class="haplar">' + [['herkes', 'Herkes'], ['arkadas', 'Arkadaşlar']].map((x) => '<button type="button" class="hap" data-act="pg-gor" data-deger="' + x[0] + '" aria-pressed="' + (t.gor === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<button type="button" class="ayar-satir" data-act="pg-sabit" aria-pressed="' + !!t.sabit + '" style="background:none;padding:10px 0 2px;border-top:1px solid var(--zemin)"><span class="yigin" style="gap:2px;text-align:left"><b>Profilimde sabitle</b><span class="ik">Profilinde en üstte durur. İstediğin an kaldırırsın.</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button></div>' +
      '<p class="ik pg-not">Programın adı, günleri, hareketleri, set ve tekrarları görünür. Kilon, sağlık bilgilerin ve antrenman kayıtların görünmez. Gören kişi programı kendine alıp düzenleyebilir.</p>' +
      '<button class="btn ana buyuk-btn" type="submit"' + (t.yuk ? ' disabled' : '') + '>' + (t.yuk ? 'Paylaşılıyor…' : 'Grind’de paylaş') + IK.ok + '</button></form>';
  }
  // önbellekteki tüm gönderiler (akış, keşfet, grup, açık gönderi, profiller): sabitleme ve "programı al" için
  function gnHepsi() {
    const l = [sos.akis, sos.kesfet, sos.grup && sos.grup.akis, grDetay && grDetay.g ? [grDetay.g] : null].concat(Object.keys(kisiOnbellek).map((k) => kisiOnbellek[k] && kisiOnbellek[k].gonderi));
    return [].concat.apply([], l.filter(Array.isArray));
  }
  const gnBul = (id) => gnHepsi().find((x) => x && x.id === id);
  function programHazirla(pr0) {
    const pr = JSON.parse(JSON.stringify(pr0));
    pr.gunler = (pr.gunler || []).map((g, i) => Object.assign(g, { id: 'ozel-' + kimlik() + i, gid: 'ozel', bolge: 'ozel', hareketler: (g.hareketler || []).filter((x) => D.HAREKET[x.id]).map((x) => Object.assign(x, { birim: BIRIM[x.birim] ? x.birim : 'tekrar', sure: !!BIRIM[x.birim] && x.birim !== 'tekrar' })) })).filter((g) => g.hareketler.length);
    pr.ozel = true; pr.ad = pr.ad || 'Paylaşılan program';
    return pr;
  }
  function programTamamla(pr, prof) {
    pr.gunler = pr.gunler.filter((g) => g.hareketler.length);
    pr.gunler.forEach((g) => { g.dk = M.ozelAnaliz([g], prof).dk[0]; });
    const an = M.ozelAnaliz(pr.gunler, prof); pr.hacim = an.hacim; pr.hacimHedef = an.hacimHedef; pr.ozel = true; pr.surum = 2;
    return pr;
  }
  const programOzetSatir = (pr) => pr.gunler.length + ' gün · ' + pr.gunler.reduce((a, g) => a + g.hareketler.length, 0) + ' hareket';
  function ekranPaylas() {
    if (!paylasPr && hesap && S.program && S.program.gunler.some((g) => g.hareketler.length)) { paylasPr = ozetProgram(S.program); paylasOnay = null; }
    if (!paylasPr) return ust(geri('#/profil'), '<span class="alt">Program gönder</span>') + '<h1 class="baslik">Arkadaşına gönder<span class="nokta">.</span></h1><div class="izgara">' + bosEkran(hesap ? 'Gönderilecek program yok' : 'Önce giriş yap', hesap ? 'Önce programına birkaç hareket ekle; sonra buradan arkadaşına yollarsın.' : 'Program göndermek için hesabınla giriş yap.', '<a class="btn ana kucuk" href="' + (hesap ? '#/program' : '#/giris') + '">' + (hesap ? 'Programı düzenle' : 'Giriş yap') + IK.ok + '</a>') + '</div>';
    const pr = paylasPr; const donus = ptaslak ? '#/program' : '#/antrenman';
    return ust(geri(donus), '<span class="alt">Program gönder</span>') +
      '<h1 class="baslik">Arkadaşına gönder<span class="nokta">.</span></h1>' +
      '<div class="t kobalt"><span class="k">Gönderilecek program</span><b style="font-size:22px;letter-spacing:-.02em">' + esc(pr.ad) + '</b><span class="k">' + programOzetSatir(pr) + '</span></div>' +
      (paylasOnay
        ? '<div class="t" style="gap:10px"><span class="k">Kime</span><div class="satir"><div class="yigin"><b style="font-size:20px">@' + esc(paylasOnay.kadi) + '</b><span class="ik">' + esc(paylasOnay.ad) + '</span></div><button class="metin-btn kucuk-metin" data-act="paylas-degis">Değiştir</button></div>' +
          (paylasOnay.not ? '<span class="ik">Notun: ' + esc(paylasOnay.not) + '</span>' : '') +
          '<span class="ik">Kabul ederse bu program onun programı olur. Senin kayıtların ona gitmez, yalnızca hareketler, setler ve tekrarlar.</span></div>' +
          '<button class="btn ana buyuk-btn" data-act="paylas-gonder"' + (paylasYuk ? ' disabled' : '') + '>' + (paylasYuk ? 'Gönderiliyor…' : 'Gönder') + IK.ok + '</button>'
        : '<form data-form="paylas-bul" class="izgara" novalidate style="grid-template-columns:1fr">' +
          '<label class="t alan"><span>Kime · kullanıcı adı</span><div class="kadi-alan"><span aria-hidden="true">@</span><input name="kime" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="21" placeholder="deniz.k" required style="font-size:20px"></div></label>' +
          '<label class="t alan"><span>Not · isteğe bağlı</span><input name="not" maxlength="200" placeholder="İlk hafta hafif başla." style="font-size:17px"></label>' +
          '<button class="btn ana buyuk-btn" type="submit">Kişiyi bul' + IK.ok + '</button></form>') +
      (hesap && !hesap.kadi ? '<a class="t koyu" href="#/profil"><span class="k">Senin kullanıcı adın yok</span><span style="line-height:1.45">Arkadaşların da sana program gönderebilsin diye Profil’den bir kullanıcı adı al.</span></a>' : '');
  }
  function gelenBant() {
    const a = gelenler && gelenler[0]; if (!a) return '';
    return '<a class="t koyu genis" href="#/gelen/' + a.id + '" style="gap:4px"><span class="k">@' + esc(a.kadi || '') + ' · ' + esc(a.gonderen) + ' sana program gönderdi</span><b style="font-size:20px">' + esc(a.program.ad || 'Program') + '</b><span class="ik" style="color:#3E4410">' + programOzetSatir(a.program) + ' · bak, beğenirsen al.</span></a>';
  }
  function ekranGelen(id) {
    const a = (gelenler || []).find((x) => String(x.id) === String(id)); if (!a) { location.hash = '#/'; return ''; }
    const pr = a.program;
    return ust(geri('#/'), '<span class="alt">@' + esc(a.kadi || '') + ' · ' + esc(a.gonderen) + '</span>') +
      '<h1 class="baslik">' + esc(pr.ad || 'Program') + '<span class="nokta">.</span></h1>' +
      (a.not ? '<div class="t koyu"><span class="k">Notu</span><span style="line-height:1.5">' + esc(a.not) + '</span></div>' : '') +
      pr.gunler.map((g) => '<div class="t"><div class="satir"><b style="font-size:17px">' + esc(g.ad) + '</b><span class="ik">' + GUN_AD[g.hafta] + '</span></div><div class="liste">' + g.hareketler.map((x) => '<div><div class="ad"><b>' + esc((D.HAREKET[x.id] || { ad: x.id }).ad) + '</b></div><span class="num" style="font-weight:800;font-size:14px">' + (+x.set || 0) + ' × ' + esc(x.tekrar) + '</span></div>').join('') + '</div></div>').join('') +
      '<div class="uyari">Alırsan şu anki programının yerine bu geçer. Geçmiş antrenmanların ve rekorların silinmez. Yükleri kendi seviyene göre ayarla.</div>' +
      '<button class="btn ana buyuk-btn" data-act="gelen" data-id="' + a.id + '" data-kabul="1">Programım yap' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>' +
      '<button class="btn cerceve" data-act="gelen-duzenle" data-id="' + a.id + '">Önce düzenleyeyim</button>' +
      '<button class="metin-btn" data-act="gelen" data-id="' + a.id + '" data-kabul="0" style="align-self:center;color:var(--ikincil)">İstemiyorum</button>';
  }
  function kadiKutu() {
    if (!hesap) return '';
    return '<form class="t genis" data-form="kadi" novalidate style="gap:8px"><span class="k">Kullanıcı adın</span><div class="kadi-alan"><span aria-hidden="true">@</span><input name="ad" value="' + esc(hesap.kadi || '') + '" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="20" placeholder="kullanici.adi" aria-label="Kullanıcı adı" style="font-size:20px"><button class="btn ana kucuk" type="submit">' + (hesap.kadi ? 'Değiştir' : 'Kaydet') + '</button></div><span class="ik">' + (hesap.kadi ? 'Arkadaşların sana bu adla program gönderebilir.' : 'Arkadaşların sana program gönderebilsin diye bir kullanıcı adı al. Harf, rakam, nokta, alt çizgi.') + '</span></form>';
  }
  const FKAT = [['genel', 'Genel'], ['antrenman', 'Antrenman'], ['beslenme', 'Beslenme'], ['motivasyon', 'Motivasyon'], ['sakatlik', 'Sakatlık ve toparlanma']];
  const MTUR = [['antrenman', 'Antrenman sayısı', 'antrenman'], ['set', 'Toplam set', 'set'], ['su', 'Su', 'L'], ['kayit', 'Öğün kaydı yapılan gün', 'gün'], ['seri', 'Gün serisi', 'gün']];
  let tp = { sekme: 'forum', kat: '', liste: null, konu: null, konuId: null, meydanlar: null, meydan: null, meydanId: null, yuk: false, mesaj: null, mesajId: null, menu: null, etkinlikler: null, etkinlik: null, etkinlikId: null };
  // göreli zaman: bir haftaya kadar "3 sa önce", "dün"; daha eskisi tarih ("12 Ekim", başka yılsa "12 Ekim 2025")
  const zamanOnce = (z) => {
    const d = Math.round((Date.now() - z) / 60000);
    if (d < 1) return 'şimdi'; if (d < 60) return d + ' dk önce'; if (d < 1440) return Math.round(d / 60) + ' sa önce';
    const t = new Date(z); const b = new Date(); const g0 = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const gun = Math.round((g0(b) - g0(t)) / 864e5);
    if (gun <= 1) return 'dün'; if (gun < 7) return gun + ' gün önce';
    return t.toLocaleDateString('tr-TR', t.getFullYear() === b.getFullYear() ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' });
  };
  async function tpYukle(ne, id) {
    if (tp.yuk) return; tp.yuk = true;
    try {
      if (ne === 'forum') { const r = await tistek('forum' + (tp.kat ? '?kategori=' + tp.kat : '')); tp.liste = r.ok ? r.j.liste : []; }
      else if (ne === 'konu') { const r = await tistek('forum/' + id); tp.konu = r.ok ? r.j : { hata: r.j.hata || 'Bulunamadı.' }; tp.konuId = id; }
      else if (ne === 'meydanlar') { const r = await tistek('meydan'); tp.meydanlar = r.ok ? r.j.liste : []; }
      else if (ne === 'meydan') {
        const r0 = await tistek('meydan/' + id);
        if (r0.ok) { const md = r0.j.meydan; const d = meydanIlerleme(md); await tistek('meydan/' + id + '/ilerleme', 'POST', { deger: d }); const r = await tistek('meydan/' + id); tp.meydan = r.ok ? r.j : r0.j; } else tp.meydan = { hata: r0.j.hata || 'Bulunamadı.' };
        tp.meydanId = id;
      } else if (ne === 'etkinlikler') { const r = await tistek('etkinlik'); tp.etkinlikler = r.ok ? r.j.liste : []; }
      else if (ne === 'etkinlik') { const r = await tistek('etkinlik/' + encodeURIComponent(id)); tp.etkinlik = r.ok ? r.j.etkinlik : { hata: r.j.hata || 'Bulunamadı.' }; tp.etkinlikId = id;
      } else if (ne === 'mesaj') { const r = await tistek('mesaj/' + encodeURIComponent(id)); tp.mesaj = r.ok ? r.j : { hata: r.j.hata || 'Açılamadı.' }; tp.mesajId = id; setTimeout(() => { kocKaydir(); okunmamisYukle(); }, 120); mk.liste = null; }
    } catch (e) { /* çevrimdışı */ if (ne === 'forum') tp.liste = []; if (ne === 'meydanlar') tp.meydanlar = []; if (ne === 'etkinlikler') tp.etkinlikler = []; }
    tp.yuk = false; render();
  }
  // meydan okuma ilerlemesi: kullanıcının kendi kayıtlarından, tarih aralığında
  function meydanIlerleme(md) {
    const gunler = Object.keys(S.gunluk).filter((k) => k >= md.baslangic && k <= md.bitis);
    if (md.tur === 'antrenman') return gunler.filter((k) => S.gunluk[k].antrenman).length;
    if (md.tur === 'set') return gunler.reduce((a, k) => a + (S.gunluk[k].antrenman ? S.gunluk[k].antrenman.set : 0), 0);
    if (md.tur === 'su') return Math.round(gunler.reduce((a, k) => a + (S.gunluk[k].su || 0), 0) / 100) / 10;
    if (md.tur === 'kayit') return gunler.filter((k) => S.gunluk[k].ogun.length).length;
    if (md.tur === 'seri') { let en = 0, n = 0; const d = new Date(md.baslangic); const son = new Date(Math.min(new Date(md.bitis), new Date(tarihKey()))); while (d <= son) { const k = tarihKey(d); const g = S.gunluk[k]; if (g && (g.ogun.length || g.antrenman)) { n++; en = Math.max(en, n); } else n = 0; d.setDate(d.getDate() + 1); } return en; }
    return 0;
  }
  const menuDugme = (tur, id, yazarId, benim) => '<button class="pd-ikon" data-act="tp-menu" data-tur="' + tur + '" data-id="' + id + '" aria-label="Seçenekler" aria-expanded="' + (tp.menu === tur + id) + '"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button>' +
    (tp.menu === tur + id ? '<div class="tp-menu">' + (benim || (hesap && hesap.rol === 'admin') ? '<button data-act="tp-sil" data-tur="' + tur + '" data-id="' + id + '">Sil</button>' : '') + (!benim ? '<button data-act="tp-sikayet" data-tur="' + tur + '" data-id="' + id + '">Şikâyet et</button><button data-act="tp-engel" data-k="' + esc(yazarId) + '">Bu kişiyi engelle</button>' : '') + '</div>' : '');
  // Rehber: kas grubu yazıları (rehber.js), girişsiz de okunur
  function ekranRehber(id) {
    const RB = window.COMEBACK_REHBER; if (!RB) return ust(geri('#/topluluk')) + '<div class="t"><span>Rehber yüklenemedi. Sayfayı yenile.</span></div>';
    const sek = hesap ? sosSekme('rehber') : '';
    const y = id && RB.R.find((x) => x.id === id);
    if (y) {
      const hl = y.hareketler.filter((h) => D.HAREKET[h]);
      return ust(geri(hesap ? '#/g/oku' : '#/topluluk/rehber'), '<span class="alt">Rehber · ' + y.sure + ' okuma</span>') +
        '<article class="rh-yazi">' +
        '<h1 class="baslik">' + esc(y.ad) + '<span class="nokta">.</span></h1>' +
        '<p class="rh-ozet">' + esc(y.ozet) + '</p>' +
        y.bolumler.map((b) => '<section class="t rh-bolum"><h2>' + esc(b[0]) + '</h2><p>' + esc(b[1]) + '</p></section>').join('') +
        '<section class="t rh-bolum"><h2>Bu kası çalıştıran hareketler</h2><div class="haplar">' + hl.map((h) => '<span class="hap" style="cursor:default">' + esc(D.HAREKET[h].ad) + '</span>').join('') + '</div><a class="btn cerceve" href="#/program" style="align-self:flex-start;margin-top:4px">Programıma ekle</a></section>' +
        RB.GENEL.map((b) => '<section class="t koyu rh-bolum"><h2>' + esc(b[0]) + '</h2><p>' + esc(b[1]) + '</p></section>').join('') +
        '<p class="ik" style="padding:4px">Genel bilgilendirmedir, tıbbi tavsiye değildir. Ağrın varsa bir uzmana danış.</p>' +
        '</article>';
    }
    return ust(geri(hesap ? '#/profil' : '#/'), '<span class="alt">Topluluk</span>') + '<h1 class="baslik">Rehber<span class="nokta">.</span></h1>' + sek +
      '<p class="ik" style="padding:2px 4px 8px;max-width:56ch">Her kas grubu için kısa ve net: nasıl çalışır, haftada kaç set, en sık hatalar.</p>' +
      '<div class="izgara">' + RB.R.map((x, i) => '<a class="t rh-kart' + (i === 0 ? ' kobalt' : i === 6 ? ' limon' : '') + '" href="#/topluluk/rehber/' + x.id + '"><span class="k">' + x.sure + ' okuma</span><b>' + esc(x.ad) + '</b><span class="rh-kisa">' + esc(x.ozet) + '</span></a>').join('') + '</div>';
  }
  /* ---------- sosyal: arkadaşlar, akış, keşfet, gruplar ---------- */
  // Akışa yalnızca uygulamanın ürettiği şeyler düşer: biten antrenmanın özeti ve uygulamanın çizdiği kartlar.
  let sos = { akis: null, akisSon: null, kesfet: null, kesfetSon: null, istek: 0, ark: null, ara: '', araL: null, gruplar: null, grup: null, grupId: null, menu: null, yuk: {}, durtuldu: {} };
  const GORUNUR = [['arkadas', 'Arkadaşlar ve grubum'], ['herkes', 'Herkes (Keşfet’te de)'], ['grup', 'Sadece grubum'], ['kapali', 'Kimse']];
  const akisAyar = () => { const v = S.ayar && S.ayar.akis; return GORUNUR.some((x) => x[0] === v) ? v : 'arkadas'; };
  async function sosYukle(ne, id, devam) {
    const k = ne + (id || ''); if (sos.yuk[k]) return; sos.yuk[k] = true;
    try {
      if (ne === 'akis' || ne === 'kesfet') {
        const once = devam ? sos[ne + 'Son'] : null;
        const r = await tistek(ne + (once ? '?once=' + once : ''));
        const l = r.ok ? r.j.liste : [];
        if (!devam) sos[ne + 'Hata'] = !r.ok;
        if (!r.ok && devam) { sos.yuk[k] = false; toast('Daha fazlası yüklenemedi. Tekrar dene.'); render(); return; }
        sos[ne] = devam && sos[ne] ? sos[ne].concat(l) : l; sos[ne + 'Son'] = r.ok ? r.j.son : null;
        if (ne === 'akis' && r.ok && !devam) sos.istek = r.j.istek || 0;
      } else if (ne === 'ark') { const r = await tistek('arkadas'); sos.ark = Object.assign({ liste: [], gelen: [], giden: [] }, r.ok && r.j ? r.j : {}); sos.istek = sos.ark.gelen.length; }
      else if (ne === 'gruplar') { const r = await tistek('grup'); sos.gruplar = r.ok ? r.j.liste : []; sos.gruplarHata = !r.ok; }
      else if (ne === 'grup') { const r = await tistek('grup/' + encodeURIComponent(id)); sos.grup = r.ok ? r.j.grup : { hata: r.j.hata || 'Grup bulunamadı.' }; sos.grupId = id; }
    } catch (e) { if (ne === 'akis' || ne === 'kesfet') { sos[ne] = sos[ne] || []; if (!devam) sos[ne + 'Hata'] = true; } if (ne === 'gruplar') { sos.gruplar = []; sos.gruplarHata = true; } if (ne === 'grup') { sos.grup = { hata: 'Grup yüklenemedi.', ag: true }; sos.grupId = id; } }
    sos.yuk[k] = false; render();
  }
  // biten antrenman akışa düşer (ayar "Kimse" değilse); çevrimdışıysa sonra denenir
  const AKIS_BEK = 'comeback:akis-bek';
  function akisBekOku() { try { return JSON.parse(localStorage.getItem(AKIS_BEK) || '[]') || []; } catch (e) { return []; } }
  function akisBekYaz(l) { try { localStorage.setItem(AKIS_BEK, JSON.stringify(l.slice(-5))); } catch (e) { /* depolama kapalı */ } }
  function antrenmanAkisa(b) {
    if (!hesap || akisAyar() === 'kapali') return;
    const l = akisBekOku(); l.push({ tur: 'antrenman', gorunur: akisAyar(), veri: { ad: b.ad, dk: b.dk, set: b.set, hacim: b.hacim, rekor: b.rekor || 0, hareket: (b.hk || []).slice(0, 3).map((x) => x.ad) }, z: Date.now() });
    akisBekYaz(l); akisGonder();
  }
  let akisGonderiyor = false;
  async function akisGonder() {
    if (!hesap || akisGonderiyor || navigator.onLine === false) return; let l = akisBekOku(); if (!l.length) return;
    akisGonderiyor = true;
    for (const x of l.slice()) {
      if (Date.now() - x.z > 2 * 864e5) { l = l.filter((y) => y !== x); continue; }
      try { const r = await tistek('gonderi', 'POST', x); if (r.ok || (r.j && r.j.hata && !r.j.sinir)) l = l.filter((y) => y !== x); else break; } catch (e) { break; }
    }
    akisBekYaz(l); akisGonderiyor = false; sos.akis = null;
  }
  // uygulamanın çizdiği kartı (canvas) akışa koy: 720 px genişliğe küçültülmüş JPEG
  async function kartAkisa(c, baslik, gor) {
    if (!hesap) { toast('Akış için giriş yap.'); return; }
    const g = gor === 'herkes' ? 'herkes' : 'arkadas';
    const k = document.createElement('canvas'); const o = 720 / c.width; k.width = 720; k.height = Math.round(c.height * o);
    const x = k.getContext('2d'); x.drawImage(c, 0, 0, k.width, k.height);
    let veri = k.toDataURL('image/jpeg', 0.82); if (veri.length > 650000) veri = k.toDataURL('image/jpeg', 0.66);
    const r = await tistek('gonderi', 'POST', { tur: 'kart', gorunur: g, veri: { baslik }, gorsel: veri });
    if (!r.ok) { toast(r.j.hata || 'Paylaşılamadı.'); return; }
    sos.akis = null; sos.kesfet = null; toast(g === 'herkes' ? 'Akışa ve Keşfet’e kondu.' : 'Akışa kondu.');
  }
  const gorunurAd = (g) => (g === 'herkes' ? 'Herkese açık' : g === 'grup' ? 'Grubuna' : 'Arkadaşlarına');
  // paylaşımdan hemen sonra listede ilk görülen kendi gönderin bir kez yumuşak iner
  function gnYeniMi(x) { if (!x.benim || !sos.yeniGn || Date.now() - sos.yeniGn > 8000) return false; if (sos.yeniGnId == null) { sos.yeniGnId = x.id; setTimeout(() => { sos.yeniGn = 0; }, 650); } return sos.yeniGnId === x.id; }
  function gonderiKart(x, grupMod) {
    const v = x.veri || {}; const mk = 'g' + x.id;
    const menu = '<button class="pd-ikon" data-act="gn-menu" data-id="' + x.id + '" aria-label="Seçenekler" aria-expanded="' + (sos.menu === mk) + '"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button>' +
      (sos.menu === mk ? '<div class="tp-menu">' + (x.benim ? '<button data-act="gn-sabit" data-id="' + x.id + '" data-s="' + (x.sabit ? '0' : '1') + '">' + (x.sabit ? 'Sabitlemeyi kaldır' : 'Profilde sabitle') + '</button>' : '') + (x.benim || (hesap && hesap.rol === 'admin') ? '<button data-act="gn-sil" data-id="' + x.id + '">Sil</button>' : '') + (!x.benim ? '<button data-act="gn-sikayet" data-id="' + x.id + '">Şikâyet et</button><button data-act="gn-engel" data-k="' + esc(x.kid) + '">Bu kişiyi engelle</button>' : '') + '</div>' : '');
    let govde = '';
    if (x.tur === 'antrenman') govde = '<div class="gn-antr"><span class="gn-ne">' + esc(v.ad || 'Antrenman') + '<span class="nokta">.</span></span><span class="gn-sayi num">' + [v.dk ? v.dk + ' dk' : '', v.set ? v.set + ' set' : '', v.hacim ? sayi(v.hacim) + ' kg' : '', v.rekor ? v.rekor + ' rekor' : ''].filter(Boolean).join(' · ') + '</span>' + (v.hareket && v.hareket.length ? '<span class="gn-hareket">' + v.hareket.map(esc).join(' · ') + '</span>' : '') + '</div>';
    else if (x.tur === 'yazi') govde = '';
    else if (x.tur === 'program') govde = progGovde(v.program, !!x.tam);
    else if (x.tur === 'kart' && x.gorsel) govde = '<div class="gn-kart"><img src="' + TAPI + 'gonderi/' + x.id + '/gorsel" alt="' + esc(v.baslik || 'COMEBACK. kartı') + '" loading="lazy" decoding="async"></div>';
    const yeniGn = gnYeniMi(x);
    return '<article class="t gn' + (yeniGn ? ' gn-yeni' : '') + '" data-gn="' + x.id + '">' + (x.sabit && x.profilde ? '<span class="gn-sabit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/></svg>Sabitlendi</span>' : '') + '<div class="gn-ust"><a class="gn-kisi" href="#/kisi/' + encodeURIComponent(x.kid) + '">' + avatar(x.ad, x.fid, x.fv, 'orta') + '<span class="yigin"><b>' + esc(x.ad) + isimEk(x) + '</b><span class="ik">' + (x.tur === 'antrenman' ? 'Antrenmanını bitirdi' : x.tur === 'yazi' ? 'Yazdı' : x.tur === 'program' ? 'Program paylaştı' : 'Kart paylaştı') + ' · ' + zamanOnce(x.zaman) + (x.benim && !grupMod ? ' · ' + gorunurAd(x.gorunur) : '') + '</span></span></a><div class="tp-menu-kap">' + menu + '</div></div>' +
      govde + (x.metin ? '<p class="gn-metin' + (x.tur === 'yazi' ? ' gn-yazi' : '') + '">' + esc(x.metin) + '</p>' : '') +
      // beğeni sayısı başkalarına gösterilmez; yalnız paylaşan kendi sayısını görür
      '<div class="gn-alt">' + (x.benim ? '<span class="gn-saygi-say">' + (x.saygi ? x.saygi + ' kişi saygı gösterdi · yalnız sen görürsün' : '') + '</span>' : '<button class="gn-saygi" data-act="gn-saygi" data-id="' + x.id + '" aria-pressed="' + !!x.sen + '">Saygı<span class="nokta">.</span></button>') +
      (x.tur === 'program' && !x.benim && v.program ? '<button class="gn-al" data-act="gn-prog-al" data-id="' + x.id + '">Programı al</button>' : '') +
      (grindAktif ? '<a class="gn-yorum" href="#/g/gonderi/' + x.id + '" aria-label="Yorumlar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18l-1 3 3.6-1.6A8.5 8.5 0 1 0 4 12.5c0 2 .7 3.9 1 5.5z"/></svg>Yorum</a>' : '') + '</div></article>';
  }
  /* ---------- kayıtlı antrenmanlar: kategori kategori; hazır rutinler + kullanıcının kendi hazırladıkları ---------- */
  // S.antrKayit = [{ id, ad, kat, hareketler: [...], t }]. Hazırlar sabit; "Kopyala" ile kendi listene alınır.
  const KA_KAT = ['Esneme', 'Mobilite', 'Karın', 'Kardiyo', 'Güç', 'Evde'];
  const KA_HAZIR = [
    ['h-esneme-tum', 'Esneme · tam vücut', 'Esneme', ['esn_cocuk', 'esn_kedi', 'esn_dunya', 'esn_guvercin', 'esn_arkabacak', 'esn_onbacak', 'esn_gogus', 'esn_lat', 'esn_omuz', 'esn_boyun']],
    ['h-esneme-alt', 'Esneme · alt gövde', 'Esneme', ['esn_kalca_on', 'esn_onbacak', 'esn_arkabacak', 'esn_guvercin', 'esn_kelebek', 'esn_baldir']],
    ['h-esneme-ust', 'Esneme · üst gövde', 'Esneme', ['esn_gogus', 'esn_lat', 'esn_omuz', 'esn_triceps', 'esn_boyun', 'esn_cocuk']],
    ['h-mobilite', 'Sabah mobilitesi', 'Mobilite', ['esn_kedi', 'esn_dunya', 'esn_kalca_on', 'esn_kelebek', 'esn_cocuk']],
    ['h-karin', 'Karın · 10 dk', 'Karın', ['plank', 'side_plank', 'deadbug']],
    ['h-kardiyo', 'Kardiyo · 20 dk', 'Kardiyo', ['incline_walk']]
  ];
  function kaHazir() {
    return KA_HAZIR.filter((x) => x[3].every((id) => K.HAREKET[id])).map((x) => ({ id: x[0], ad: x[1], kat: x[2], hazir: true, hareketler: x[3].map((id) => M.ozelHareket(S.profil || {}, id)).filter(Boolean) }));
  }
  const kaListe = () => (S.antrKayit || []).concat(kaHazir());
  const kaBul = (id) => kaListe().find((x) => x.id === id);
  const kaDk = (w) => Math.max(5, Math.round(w.hareketler.reduce((t, x) => t + (+x.set || 1) * (birimOf(x) === 'dk' ? (parseInt(x.tekrar, 10) || 10) * 60 + 30 : birimOf(x) === 'sn' ? (parseInt(x.tekrar, 10) || 30) + (x.dinlenme || 15) : 45 + (x.dinlenme || 75)), 0) / 60));
  let kaKat = ''; let kaAcik = ''; let kaTaslak = null;
  function kaKart(w) {
    const acik = kaAcik === w.id;
    return '<div class="t genis ka-kart' + (w.hazir ? ' hazir' : '') + '"><div class="satir" style="align-items:flex-start"><div class="yigin" style="gap:2px;min-width:0"><span class="k">' + esc(w.kat || 'Diğer') + (w.hazir ? ' · hazır' : '') + '</span><b class="ka-ad">' + esc(w.ad) + '</b><span class="ik num">' + w.hareketler.length + ' hareket · ~' + kaDk(w) + ' dk</span></div>' +
      '<button class="uc-btn ka-uc" data-act="ka-uc" data-id="' + esc(w.id) + '" aria-expanded="' + acik + '" aria-label="Seçenekler"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button></div>' +
      '<span class="ik ka-hl">' + w.hareketler.slice(0, 5).map((x) => esc((D.HAREKET[x.id] || { ad: x.id }).ad)).join(' · ') + (w.hareketler.length > 5 ? ' …' : '') + '</span>' +
      (acik ? '<div class="haplar ka-is">' + (w.hazir ? '' : '<a class="hap" href="#/kayitli/duzen/' + encodeURIComponent(w.id) + '">Düzenle</a>') + '<button class="hap" data-act="ka-kopya" data-id="' + esc(w.id) + '">' + (w.hazir ? 'Kendi listeme al' : 'Kopyala') + '</button><button class="hap" data-act="ka-programa" data-id="' + esc(w.id) + '">Programıma gün olarak ekle</button>' + (w.hazir ? '' : '<button class="hap" data-act="ka-sil" data-id="' + esc(w.id) + '" style="color:var(--hata)">Sil</button>') + '</div>' : '') +
      '<button class="btn ana" data-act="ka-basla" data-id="' + esc(w.id) + '">Başla' + IK.ok + '</button></div>';
  }
  function ekranKayitli() {
    const L = kaListe(); const katlar = []; L.forEach((w) => { if (w.kat && katlar.indexOf(w.kat) < 0) katlar.push(w.kat); });
    const ben = (S.antrKayit || []).length;
    const goster = L.filter((w) => !kaKat || (kaKat === '__ben' ? !w.hazir : w.kat === kaKat));
    return ust(geri('#/antrenman'), '<a class="btn ana kucuk" href="#/kayitli/duzen/yeni" style="min-height:40px">Yeni' + IK.ok + '</a>') +
      '<h1 class="baslik">Kayıtlı antrenmanlar<span class="nokta">.</span></h1>' +
      '<div class="yatay">' + [['', 'Tümü']].concat(ben ? [['__ben', 'Benim']] : []).concat(katlar.map((k) => [k, k])).map((x) => '<button class="hap" data-act="ka-kat" data-deger="' + esc(x[0]) + '" aria-pressed="' + (kaKat === x[0]) + '">' + esc(x[1]) + '</button>').join('') + '</div>' +
      '<div class="izgara">' + (goster.length ? goster.map(kaKart).join('') : '<p class="gr-bos genis">Bu kategoride antrenman yok.</p>') + '</div>' +
      (ben ? '' : '<p class="ik" style="padding:4px">Kendi antrenmanlarını hazırla ya da programındaki bir günü ⋯ menüsünden kaydet; burada kategori kategori durur.</p>');
  }
  function ekranKayitDuzen(id) {
    if (!kaTaslak || kaTaslak.id !== (id === 'yeni' ? kaTaslak.id : id)) {
      const w = id !== 'yeni' && (S.antrKayit || []).find((x) => x.id === id);
      kaTaslak = w ? JSON.parse(JSON.stringify(w)) : { id: 'k-' + kimlik(), ad: '', kat: '', hareketler: [], yeni: true };
    }
    const T = kaTaslak; const katlar = KA_KAT.slice(); (S.antrKayit || []).forEach((w) => { if (w.kat && katlar.indexOf(w.kat) < 0) katlar.push(w.kat); });
    return ust(geri('#/kayitli'), '<span class="alt">' + (T.yeni ? 'Yeni antrenman' : 'Düzenle') + '</span>') +
      '<label class="t genis alan"><span>Adı</span><input id="kaAd" data-in="ka-ad" maxlength="40" value="' + esc(T.ad) + '" placeholder="Ör. Sırt + lat pulldown varyasyonları" style="font-size:18px"></label>' +
      '<div class="t genis" style="gap:8px"><span class="k">Kategori</span><div class="haplar">' + katlar.map((k) => '<button class="hap" data-act="ka-tkat" data-deger="' + esc(k) + '" aria-pressed="' + (T.kat === k) + '">' + esc(k) + '</button>').join('') + '</div>' +
        '<input id="kaKatYeni" data-in="ka-kat-yeni" maxlength="20" placeholder="Ya da yeni kategori yaz" value="' + (katlar.indexOf(T.kat) < 0 ? esc(T.kat) : '') + '" class="ka-kat-yeni"></div>' +
      '<div class="t genis" style="gap:6px"><span class="k">Hareketler · ' + T.hareketler.length + '</span>' +
        (T.hareketler.length ? T.hareketler.map((x, i) => '<div class="ka-hr"><span class="yigin" style="gap:1px;min-width:0"><b>' + esc((D.HAREKET[x.id] || { ad: x.id }).ad) + '</b><span class="ik num">' + x.set + ' × ' + esc(x.tekrar) + '</span></span><span class="satir" style="gap:4px">' +
          '<button class="ikon-btn kucuk" data-act="ka-hr-set" data-i="' + i + '" data-d="-1" aria-label="Set azalt">−</button><button class="ikon-btn kucuk" data-act="ka-hr-set" data-i="' + i + '" data-d="1" aria-label="Set artır">+</button>' +
          (i ? '<button class="ikon-btn kucuk" data-act="ka-hr-yukari" data-i="' + i + '" aria-label="Yukarı taşı">' + IK_YUKARI + '</button>' : '') + '<button class="ikon-btn kucuk" data-act="ka-hr-sil" data-i="' + i + '" aria-label="Çıkar">×</button></span></div>').join('') : '<span class="ik">Henüz hareket yok.</span>') +
        '<a class="btn cerceve" href="#/program/ekle/kayit">Hareket ekle' + IK.ok + '</a></div>' +
      '<button class="btn ana buyuk-btn genis" data-act="ka-kaydet">Kaydet' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>';
  }
  function kaBaslat(w) {
    const setler = {}; const hl = JSON.parse(JSON.stringify(w.hareketler)); const ks = seansAnahtar({ hareketler: hl });
    hl.forEach((x, xi) => { setler[ks[xi]] = setOlustur(x, ks[xi], 1); });
    S.seans = { gunId: 'kayit:' + w.id, ad: w.ad, tarih: tarihKey(), baslangic: Date.now(), setler, hareketler: hl, atlanan: {}, donus: null, isindi: /^(Esneme|Mobilite)$/.test(w.kat || '') ? true : undefined };
    sesHazirla(); seAcik = null; offAcik = false; kaydet(true); olay('kayitli_basla');
    git('#/antrenman'); window.scrollTo(0, 0); geriSay({ ad: w.ad, hareketler: hl });
  }

  /* ---------- hareket notları: kalıcı, harekete özel (ör. "1. set geniş tutuş, 2. set dar") ---------- */
  // not iki türlü: yalnız bu antrenman (seansla birlikte geçmişe yazılır) ya da her zaman (harekete bağlı)
  const hNotBu = (id) => ((S.seans && S.seans.hn && S.seans.hn[id]) || '');
  const hNot = (id) => hNotBu(id) || ((S.hNot || {})[id] || '');
  const HN_ACIK = { bu: 'Yalnız bu antrenmanda görünür, geçmişine kaydedilir.', her: 'Bu harekete her geldiğinde görürsün. Tutuş, koltuk ayarı, makine numarası gibi.' };
  const IK_NOT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  let hnSayfa = null; let hnKapsam = 'bu';
  function hnCekmece() {
    const id = hnSayfa; if (!id) return '';
    const ad = (D.HAREKET[id] || { ad: id }).ad; const v = hNot(id);
    return '<div class="od-perde" data-act="hn-kapat" aria-hidden="true"></div><div class="od-sayfa hn-sayfa" role="dialog" aria-modal="true" aria-label="' + esc(ad) + ' notu"><span class="od-tutamak" aria-hidden="true"></span>' +
      '<h2 class="sik-bas">' + esc(ad) + ' notu<span class="nokta">.</span></h2>' +
      (S.seans ? '<div class="haplar" role="group" aria-label="Not ne zaman görünsün">' + [['bu', 'Bu antrenman'], ['her', 'Her zaman']].map((z) => '<button type="button" class="hap" data-act="hn-kapsam" data-k="' + z[0] + '" aria-pressed="' + (hnKapsam === z[0]) + '">' + z[1] + '</button>').join('') + '</div>' : '') +
      '<p class="ik" id="hnAcik">' + HN_ACIK[S.seans ? hnKapsam : 'her'] + '</p>' +
      '<label class="gizli" for="hnMetin">Not</label><textarea id="hnMetin" class="hn-metin" maxlength="200" rows="3" placeholder="Ör. 1. set geniş tutuş, 2. set dar tutuş. Koltuk 4.">' + esc(v) + '</textarea>' +
      '<button class="btn ana buyuk-btn" data-act="hn-kaydet" data-id="' + esc(id) + '">Kaydet</button>' +
      (v ? '<button class="btn cerceve" data-act="hn-sil" data-id="' + esc(id) + '">Notu sil</button>' : '') +
      '<button class="metin-btn" data-act="hn-kapat" style="align-self:center;color:var(--ikincil)">Vazgeç</button></div>';
  }
  const hnSatir = (id) => hNot(id) ? '<button class="hn-goster" data-act="hn-ac" data-id="' + esc(id) + '" aria-label="Notu düzenle">' + IK_NOT + '<span>' + esc(hNot(id)) + '</span></button>' : '';
  /* ---------- denetim: şikâyet çekmecesi, ceza bildirimi ---------- */
  // biz mesajları okumayız; yalnızca şikâyet edilen mesaj ve öncesindeki en çok 10 mesaj yönetime gider
  // genel alt sayfa: { tur, id, ... }. Rota değişince kapanır.
  let altSayfa = null;
  const asSatir = (act, ik, baslik, alt, ek) => '<button type="button" class="mn-satir" data-act="' + act + '"' + (ek || '') + '><span class="mn-ik"><svg viewBox="0 0 24 24" aria-hidden="true">' + ik + '</svg></span><span class="mn-yazi"><b>' + baslik + '</b><span>' + alt + '</span></span></button>';
  function altSayfaHtml() {
    const a = altSayfa; if (!a) return ''; let ic = '', etiket = '';
    if (a.tur === 'gun-paylas') {
      const g = S.program && S.program.gunler.find((x) => x.id === a.id); if (!g) return '';
      etiket = 'Bu günü paylaş';
      ic = '<h2 class="sik-bas">' + esc(g.ad) + '<span class="nokta">.</span></h2><div class="mn-kutu as-kutu">' +
        asSatir('as-is', AK_IK.paylas, 'Görsel olarak paylaş', 'Günün kartını gönder ya da indir', ' data-is="gun-paylas" data-id="' + esc(g.id) + '"') +
        (hesap ? asSatir('as-is', AK_IK.akis, 'Akışa koy', 'Arkadaşların görsün', ' data-is="kart-akis" data-kart="gun" data-id="' + esc(g.id) + '" data-g="arkadas"') : '') +
        asSatir('as-is', AK_IK.kayit, 'Kayıtlılara ekle', 'Sonra tek dokunuşla başlat', ' data-is="ka-gunden" data-id="' + esc(g.id) + '"') + '</div>';
    } else if (typeof AS_EK[a.tur] === 'function') { const r = AS_EK[a.tur](a); if (!r) return ''; etiket = r.etiket; ic = r.ic; if (r.kapatYok) a.kapatYok = true; }
    else return '';
    return '<div class="od-perde" data-act="as-kapat" aria-hidden="true"></div><div class="od-sayfa as-sayfa" role="dialog" aria-modal="true" aria-label="' + esc(etiket) + '"><span class="od-tutamak" aria-hidden="true"></span>' + ic +
      (a.kapatYok ? '' : '<button class="metin-btn" data-act="as-kapat" style="align-self:center;color:var(--ikincil)">Kapat</button>') + '</div>';
  }
  const AS_EK = {
    'nk-tanis'() {
      noktaYukle();
      return { etiket: 'Nokta', kapatYok: true, ic: '<figure class="hg nk nk-oda nk-tanis" data-nk="selam" data-nk-mekan="studyo" data-nk-ifade="mutlu" aria-label="Nokta el sallıyor"></figure>' +
        '<h2 class="sik-bas">Bu Nokta<span class="nokta">.</span></h2><p class="nk-p" style="margin:0">Hareketleri sana o gösterir. İstersen onu yetiştirirsin: antrenman yaptıkça seviyesi artar, kıyafet ve mekân kazanırsın.</p>' +
        '<div class="nk-iki"><button class="btn cerceve" data-act="nk-tanis-ac">Yetiştir</button><button class="btn cerceve" data-act="nk-tanis-hayir">Şimdilik değil</button></div>' };
    },
    'set-menu'(a) {
      const m = setMenuIc(a.h, a.i); if (!m) return null;
      return { etiket: 'Set işlemleri', ic: '<h2 class="sik-bas">' + m.baslik + '<span class="nokta">.</span></h2><p class="ik num" style="margin-top:-6px">' + m.alt + '</p><div class="mn-kutu as-kutu">' + m.satirlar + '</div>' };
    }
  };
  // set işlemleri: alt sayfada da (cam yoksa), çipin üstündeki küçük cam menüde de (cam/, 8 Aralık) aynı satırlar
  function setMenuIc(h, i0) {
    const s = S.seans; if (!s) return null; const l = s.setler[h] || []; const i = +i0; const y = l[i]; if (!y) return null;
    const hl = seansHareket(s); const x = hl[seansAnahtar({ hareketler: hl }).indexOf(h)] || {}; const ad = (D.HAREKET[x.id] || { ad: x.id || 'Hareket' }).ad;
    const et = setEtiket(l, i); const ek = ' data-h="' + esc(h) + '" data-i="' + i + '"';
    const deger = (oku(y.kg) ? sayi(oku(y.kg), 2) + ' kg × ' : '') + (y.tekrar ? esc(String(y.tekrar)) : '—');
    return { baslik: (y.tur === 'isinma' ? 'Isınma ' + esc(et) : 'Set ' + esc(et)), alt: esc(ad) + ' · ' + deger, satirlar:
        (y.ok && !y.atla ? asSatir('as-is', '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', 'Düzelt', 'Kiloyu ya da tekrarı değiştir', ' data-is="od-set"' + ek) : '') +
        (y.ok && !y.atla ? '' : asSatir('as-is', '<path d="M5 5l7 7-7 7M13 5l7 7-7 7"/>', y.atla ? 'Atlamayı geri al' : 'Bu seti atla', y.atla ? 'Set yeniden sıraya girer' : 'Sayılmaz, sıradakine geçilir', ' data-is="set-atla"' + ek)) +
        (!y.ok && !y.atla && y.tur !== 'isinma' && takipSeviye() !== 'sade' ? asSatir('as-is', '<path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z"/>', 'Isınma seti yap', 'Hacme ve rekora sayılmaz', ' data-is="set-isinma"' + ek) : '') +
        (y.tur === 'isinma' && !y.ok ? asSatir('as-is', '<path d="M5.25 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM15.75 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM2.75 10.5v3M21.25 10.5v3M8.25 12h7.5"/>', 'Çalışma seti yap', 'Hacme ve rekora sayılır', ' data-is="set-isinma"' + ek) : '') +
        (takipSeviye() === 'detayli' && y.tur !== 'isinma' ? asSatir('as-is', '<path d="M6 5h12M8 10h8M10 15h4M12 15v5"/>', 'Drop set ekle', 'Hemen ardından, kiloyu düşürerek', ' data-is="set-ekle" data-tur="drop" data-h="' + esc(h) + '"') : '') +
        asSatir('as-is', '<path d="M12 5v14M5 12h14"/>', 'Set ekle', 'Bu harekete bir set daha', ' data-is="set-ekle" data-tur="ek" data-h="' + esc(h) + '"') +
        (y.tur ? asSatir('as-is', '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>', 'Seti sil', 'Sonradan eklenen set kaldırılır', ' data-is="set-sil" data-tutuldu="1"' + ek) : '') };
  }
  let sikSayfa = null; // { tur: 'mesaj'|'profil', id, mid, ad }
  const SIK_NEDEN = { mesaj: [['taciz', 'Taciz ya da zorbalık'], ['uygunsuz', 'Uygunsuz içerik'], ['dolandirici', 'Spam ya da dolandırıcılık'], ['diger', 'Başka bir şey']],
    profil: [['kadi', 'Kullanıcı adı uygunsuz'], ['ad', 'İsim uygunsuz ya da sahte'], ['foto', 'Profil resmi uygunsuz'], ['bio', 'Biyografi uygunsuz'], ['davranis', 'Rahatsız edici davranış']] };
  let sikSec = '';
  function sikayetCekmece() {
    const S0 = sikSayfa; if (!S0) return '';
    const L = SIK_NEDEN[S0.tur];
    return '<div class="od-perde" data-act="sik-kapat" aria-hidden="true"></div><div class="od-sayfa sik-sayfa" role="dialog" aria-modal="true" aria-label="Şikâyet et"><span class="od-tutamak" aria-hidden="true"></span>' +
      '<h2 class="sik-bas">' + (S0.tur === 'mesaj' ? 'Mesajı şikâyet et' : 'Profili şikâyet et') + '<span class="nokta">.</span></h2>' +
      '<p class="ik">' + (S0.tur === 'mesaj' ? 'Yazışmalarınızı okumayız. Yalnızca bu mesaj ve öncesindeki en çok 10 mesaj, incelemek için yönetime gider. ' + esc(S0.ad || 'Karşı taraf') + ' şikâyet ettiğini görmez.' : esc(S0.ad || 'Bu kişi') + ' şikâyet ettiğini görmez. Profilin şu anki hâli incelemeye gider.') + '</p>' +
      '<div class="sik-liste" role="radiogroup">' + L.map((x) => '<button class="sik-sec" role="radio" data-act="sik-sec" data-deger="' + x[0] + '" aria-checked="' + (sikSec === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<button class="btn ana buyuk-btn" data-act="sik-gonder"' + (sikSec ? '' : ' disabled') + '>Şikâyet et</button>' +
      '<button class="btn cerceve" data-act="sik-gonder" data-engel="1"' + (sikSec ? '' : ' disabled') + '>Şikâyet et ve engelle</button>' +
      '<button class="metin-btn" data-act="sik-kapat" style="align-self:center;color:var(--ikincil)">Vazgeç</button></div>';
  }
  // kullanıcıya ceza ve uyarı: üst bildirim yok, sayfanın başında sakin bir kart
  let cezaDurum = null;
  function cezaKart() {
    if (!hesap || !cezaDurum) return '';
    const a = cezaDurum.aktif; const y = (cezaDurum.yeni || [])[0];
    const tarih = (t) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
    if (a) return '<div class="t ceza-kart"><b>' + (a.tur === 'kalici' ? 'Toplulukta paylaşım yapamazsın.' : tarih(a.bitis) + ' tarihine kadar toplulukta paylaşım yapamazsın.') + '</b><span class="ik">Neden: ' + esc(a.neden || 'Topluluk kurallarına aykırı içerik.') + ' Antrenmanların ve programın etkilenmez. Yanlışlık olduğunu düşünüyorsan Görüş bildir’den yaz.</span>' + (y ? '<button class="btn cerceve kucuk" data-act="ceza-tamam">Anladım</button>' : '') + '</div>';
    const kadiDugme = hesap.kadi ? '' : '<a class="btn siyah kucuk" href="#/profilim">Yeni kullanıcı adı seç</a>';
    const tamam = (c) => '<span class="satir" style="gap:8px;flex-wrap:wrap;justify-content:flex-start">' + kadiDugme + '<button class="btn cerceve kucuk" data-act="ceza-tamam" data-id="' + (c.id || '') + '">Anladım</button></span>';
    if (y && y.tur === 'not') return '<div class="t ceza-kart kobalt-k"><b>COMEBACK. ekibinden not.</b><span class="ik">' + esc(y.neden || '') + '</span>' + tamam(y) + '</div>';
    if (y && y.tur === 'uyari') return '<div class="t ceza-kart"><b>Topluluk kuralları için bir uyarı aldın.</b><span class="ik">Neden: ' + esc(y.neden || 'Topluluk kurallarına aykırı içerik.') + ' Tekrarlanırsa 7 gün paylaşım yapamazsın.</span>' + tamam(y) + '</div>';
    return '';
  }
  function cezaYukle() { if (!hesap || cezaDurum) return; cezaDurum = {}; tistek('ceza').then((r) => { if (r.ok) { cezaDurum = r.j; if ((r.j.aktif || (r.j.yeni || []).length) && (!location.hash || location.hash === '#/' || location.hash.indexOf('#/g') === 0)) render(); } }).catch(() => { cezaDurum = null; }); }
  // 2 Aralık 2026 kararı: boş odalar gizli (silinmedi). Kullanıcı sayısı yetince ilgili anahtarı true yap; sekmeler, bağlantılar ve rotalar geri gelir.
  const ACIK = { forum: false, meydan: false, etkinlik: true, siralama: false };   // etkinlik 3 Aralık'ta açıldı: Keşfet başlığında üçüncü sekme
  const GR_BOLUM = {
    akis: [['akis', 'Akış', '#/g'], ['grup', 'Grup', '#/topluluk/grup']],
    kesfet: [['kesfet', 'Keşfet', '#/g/kesfet'], ['oku', 'Oku', '#/g/oku']].concat(ACIK.etkinlik ? [['etkinlik', 'Etkinlik', '#/g/etkinlik']] : []).concat(ACIK.forum ? [['forum', 'Forum', '#/topluluk/forum']] : []),
    etkinlik: ACIK.meydan ? [['meydan', 'Meydan okuma', '#/topluluk/meydan']] : []
  };
  const grBolumBul = (aktif) => Object.keys(GR_BOLUM).find((b) => GR_BOLUM[b].some((x) => x[0] === aktif)) || 'akis';
  const sosSekme = (aktif) => grindAktif ? '<div class="yatay gr-alt">' + GR_BOLUM[grBolumBul(aktif)].map((x) => '<a class="hap" href="' + x[2] + '" aria-pressed="' + (aktif === x[0]) + '" style="text-decoration:none">' + x[1] + '</a>').join('') + '</div>' : '<div class="yatay">' + [['akis', 'Akış', '#/topluluk'], ['kesfet', 'Keşfet', '#/topluluk/kesfet'], ['grup', 'Grup', '#/topluluk/grup'], ACIK.etkinlik ? ['etkinlik', 'Etkinlik', '#/topluluk/etkinlik'] : null, ACIK.forum ? ['forum', 'Forum', '#/topluluk/forum'] : null, ACIK.meydan ? ['meydan', 'Meydan okuma', '#/topluluk/meydan'] : null, ['rehber', 'Rehber', '#/topluluk/rehber']].filter(Boolean).map((x) => '<a class="hap" href="' + x[2] + '" aria-pressed="' + (aktif === x[0]) + '" style="text-decoration:none">' + x[1] + '</a>').join('') + '</div>';
  // Grind'de aynı bölümün ekranları başlıkta yan yana durur: bulunduğun büyük, öteki küçük ve soluk; dokununca ya da kaydırınca geçilir
  const grIkili = (aktif) => { const l = GR_BOLUM[grBolumBul(aktif)]; const ai = l.findIndex((x) => x[0] === aktif); return '<div class="gr-ikili" role="tablist">' + l.map((x, i) => (i === ai ? '<h1 class="baslik gr-ik aktif" role="tab" aria-selected="true">' + x[1] + '<span class="nokta">.</span></h1>' : '<a class="gr-ik" href="' + x[2] + '" role="tab" aria-selected="false" data-yon="' + (i > ai ? 1 : -1) + '">' + x[1] + '</a>')).join('') + '</div>'; };
  const grBaslik = (aktif) => (grindAktif && GR_BOLUM[grBolumBul(aktif)].length > 1 ? grIkili(aktif) : '<h1 class="baslik">' + (grindAktif ? GR_AD[grBolumBul(aktif)] : 'Topluluk') + '<span class="nokta">.</span></h1>' + sosSekme(aktif));
  const sosBas = (aktif) => ust(logo, '<a class="ust-ik" href="#/arkadas" aria-label="Arkadaş ekle' + (sos.istek ? ', ' + sos.istek + ' yeni istek' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M3 19c.6-3.4 3-5.2 6-5.2s5.4 1.8 6 5.2"/><path class="arti" d="M19 7v6M16 10h6"/></svg>' + (sos.istek ? '<span class="ust-ik-say num">' + sos.istek + '</span>' : '') + '</a>') + grBaslik(aktif);
  /* ---------- COMEBACK. Grind: topluluk ayrı bir uygulama gibi açılır ----------
     Kendi logosu, kendi alt çubuğu (Akış · Keşfet · Etkinlik · Mesajlar · Profil). Önizleme: yalnızca yöneticiye açık. */
  let grindAktif = false;
  const GR_AD = { akis: 'Akış', kesfet: 'Keşfet', etkinlik: 'Etkinlik' };
  const grindIzin = () => !!hesap; // 29 Kasım: herkese açıldı
  // dönüş açıkça yazar: logonun yanında "Uygulama" (ev simgesi yalnız ana uygulamanın)
  const grindLogo = '<span class="gr-sol"><a class="grind-logo" href="#/" aria-label="COMEBACK. Grind, ana uygulamaya dön"><span class="gl-yi" aria-hidden="true">COME<br>BACK<i>.</i></span><span class="gl-cz" aria-hidden="true"></span><span class="gl-ad" aria-hidden="true">Grind</span></a><a class="gr-don" href="#/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Uygulama</a></span>';
  const GR_NAV = '<span class="nav-pil" aria-hidden="true"></span>' + [
    ['#/g', 'g-akis', 'Akış', '<rect x="4" y="4" width="16" height="7" rx="2.5"/><rect x="4" y="14" width="16" height="6" rx="2.5"/>'],
    ['#/g/kesfet', 'g-kesfet', 'Keşfet', '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'],
    ACIK.meydan ? ['#/g/etkinlik', 'g-etkinlik', 'Etkinlik', '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>'] : null,
    ['#/g/mesajlar', 'g-mesaj', 'Mesajlar', '<path d="M5 18l-1 3 3.6-1.6A8.5 8.5 0 1 0 4 12.5c0 2 .7 3.9 1 5.5z"/>'],
    ['#/g/profil', 'g-profil', 'Profil', '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.9-3.9 3.8-6 7.5-6s6.6 2.1 7.5 6"/>']
  ].filter(Boolean).map((x) => '<a href="' + x[0] + '" data-tab="' + x[1] + '" aria-label="' + x[2] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + x[3] + '</svg><span class="nav-ad">' + x[2] + '</span></a>').join('');
  // bir rotanın Grind'daki sekmesi; Grind'a ait değilse boş
  function grindSekme(parca) {
    const a = parca[0], b = parca[1] || '';
    if (a === 'g') return { '': 'g-akis', kesfet: 'g-kesfet', oku: 'g-kesfet', makaleler: 'g-kesfet', makale: 'g-kesfet', etkinlik: ACIK.meydan ? 'g-etkinlik' : 'g-kesfet', mesajlar: 'g-mesaj', profil: 'g-profil', gonderi: 'g-akis' }[b] || 'g-akis';
    if (a === 'topluluk') return ['', 'grup'].indexOf(b) >= 0 ? 'g-akis' : ['etkinlik', 'etkinlik-yeni', 'meydan', 'meydan-yeni'].indexOf(b) >= 0 ? (ACIK.meydan ? 'g-etkinlik' : 'g-kesfet') : 'g-kesfet';
    if (a === 'mesaj' || a === 'mesajlar') return 'g-mesaj';
    if (a === 'arkadas') return 'g-akis';
    if (a === 'kisi') return 'g-profil';
    if (a === 'ayar' && b === 'topluluk') return 'g-profil';
    return '';
  }
  // kaydedilenler: hesabın verisinde durur (hesapla eşitlenir, hesap silinince gider)
  const kayitliMi = (tur, id) => (S.kayitli || []).some((x) => x.tur === tur && x.id === String(id));
  function kayitliDegis(tur, id, baslik) {
    if (!S.kayitli) S.kayitli = [];
    const i = S.kayitli.findIndex((x) => x.tur === tur && x.id === String(id));
    if (i >= 0) S.kayitli.splice(i, 1); else S.kayitli.unshift({ tur, id: String(id), baslik: String(baslik || '').slice(0, 120), t: Date.now() });
    S.kayitli = S.kayitli.slice(0, 200); kaydet(); return i < 0;
  }
  const kaydetBtn = (tur, id, baslik) => '<button class="gr-kaydet" data-act="gr-kaydet" data-tur="' + tur + '" data-id="' + esc(String(id)) + '" data-baslik="' + esc(baslik) + '" aria-pressed="' + kayitliMi(tur, id) + '" aria-label="' + (kayitliMi(tur, id) ? 'Kaydedilenlerden çıkar' : 'Kaydet') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4.2L6 20z"/></svg></button>';
  const makaleler = () => window.COMEBACK_MAKALE || [];
  function makaleKart(m) {
    return '<a class="t gr-mk" href="#/g/makale/' + m.id + '"><span class="k">' + esc(m.kat) + ' · ' + esc(m.sure) + '</span><b>' + esc(m.baslik) + '</b><span class="ik">' + esc(m.ozet) + '</span></a>';
  }
  function makaleSerit() {
    const L = makaleler(); if (!L.length) return '';
    return '<div class="gr-serit-bas"><span class="k">Makaleler</span><a class="metin-btn kucuk-metin" href="#/g/makaleler">Hepsi' + IK.ok + '</a></div><div class="yatay gr-serit">' + L.map(makaleKart).join('') + '</div>';
  }
  // Oku: makaleler ve kas grubu rehberi tek listede, konuya göre süzülür (yazıların hiçbiri kaybolmadı)
  let okuKat = 'hepsi';
  const OKU_KAT = [['hepsi', 'Hepsi'], ['antrenman', 'Antrenman'], ['beslenme', 'Beslenme'], ['kas', 'Kas grupları']];
  function okuListe() {
    const RB = window.COMEBACK_REHBER;
    return makaleler().map((m) => ({ grup: m.kat === 'Beslenme' ? 'beslenme' : 'antrenman', ust: m.kat + ' · ' + m.sure, baslik: m.baslik, ozet: m.ozet, href: '#/g/makale/' + m.id }))
      .concat(RB ? RB.R.map((y) => ({ grup: 'kas', ust: 'Kas grubu · ' + y.sure, baslik: y.ad, ozet: y.ozet, href: '#/topluluk/rehber/' + y.id })) : []);
  }
  function ekranOku() {
    const tum = okuListe(); const l = okuKat === 'hepsi' ? tum : tum.filter((x) => x.grup === okuKat);
    return ust(grindLogo) + (grindAktif ? grBaslik('oku') : '<h1 class="baslik">Oku<span class="nokta">.</span></h1>' + sosSekme('oku')) +
      '<div class="yatay" role="group" aria-label="Konu">' + OKU_KAT.map((k) => '<button class="hap" data-act="oku-kat" data-k="' + k[0] + '" aria-pressed="' + (okuKat === k[0]) + '">' + k[1] + '</button>').join('') + '</div>' +
      '<a class="t gr-oku-satir rb-kart" href="#/hareketler"><span class="yigin" style="gap:2px"><b>Hareket rehberi</b><span class="ik num">' + rbTum().length + ' hareket: nasıl yapılır, çalışan kaslar</span></span>' + IK.ok + '</a>' +
      '<div class="yigin" style="gap:12px">' + (l.length ? l.map((x) => '<a class="t gr-mk" href="' + x.href + '"><span class="k">' + esc(x.ust) + '</span><b>' + esc(x.baslik) + '</b><span class="ik">' + esc(x.ozet) + '</span></a>').join('') : bosEkran('Bu konuda yazı yok', 'Başka bir konu seç.')) + '</div>' + kaynakKutu(null);
  }
  // Dayandığımız kaynaklar: önce bu programın kuralları, altında konu konu bütün liste (kutuphane.js → KAYNAK)
  function kaynakKutu(secili) {
    const tum = Object.keys(K.KAYNAK); const sec = (secili || []).filter((k) => K.KAYNAK[k]);
    const li = (k) => '<li><a href="' + esc(K.KAYNAK[k].url) + '" target="_blank" rel="noopener noreferrer">' + esc(K.KAYNAK[k].ad) + '</a></li>';
    return '<details class="t genis tum ac-kutu kaynak-kutu"><summary><b>Dayandığımız kaynaklar</b><span class="ik">' + tum.length + ' bilimsel kaynak</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>' +
      (sec.length ? '<span class="k">Bu programın kuralları · ' + sec.length + '</span><ul class="madde kaynak">' + sec.map(li).join('') + '</ul>' : '') +
      (K.KAYNAK_KONU || []).map((g) => { const l = tum.filter((k) => K.KAYNAK[k].konu === g[0]); return l.length ? '<span class="k">' + g[1] + ' · ' + l.length + '</span><ul class="madde kaynak">' + l.map(li).join('') + '</ul>' : ''; }).join('') +
      '<p class="ik">Her bağlantı kaynağın kendi yayın kaydına gider. Liste genel bilgi içindir; sağlık sorunun varsa bir uzmana danış.</p></details>';
  }
  const okuSatir = () => '<a class="t gr-oku-satir" href="#/g/oku"><span class="yigin" style="gap:2px"><b>Oku</b><span class="ik">Kısa yazılar: antrenman, beslenme, kas grupları</span></span>' + IK.ok + '</a>';
  function ekranMakale(id) {
    const m = makaleler().find((x) => x.id === id);
    if (!m) return ust(geri('#/g/oku')) + '<div class="t"><span>Makale bulunamadı.</span></div>';
    return ust(geri('#/g/oku'), kaydetBtn('makale', m.id, m.baslik)) +
      '<article class="rh-yazi"><span class="k" style="padding:0 4px">' + esc(m.kat) + ' · ' + esc(m.sure) + ' okuma</span>' +
      '<h1 class="baslik">' + esc(m.baslik) + '<span class="nokta">.</span></h1>' +
      '<p class="rh-ozet">' + esc(m.ozet) + '</p>' +
      m.bolumler.map((b) => '<section class="t rh-bolum"><h2>' + esc(b[0]) + '</h2><p>' + esc(b[1]) + '</p></section>').join('') +
      '<section class="t rh-bolum gr-kaynak"><h2>Kaynak</h2>' + m.kaynak.map((k) => '<a href="' + esc(k[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(k[0]) + ' ↗</a>').join('') + '<p class="ik">Bu yazı genel bilgi içindir; sağlık sorunun varsa bir uzmana danış.</p></section>' +
      '</article>';
  }
  // Grind profili: takipçi yerine iş — antrenman, hafta serisi, bu hafta. Sekmeler simgeli; paylaşımlar küçük önizleme ızgarası
  let grProfAlt = 'antrenman'; let grYorum = null; let grGizli = null;
  const GP_SEK = [['antrenman', 'Antrenmanlar'], ['rozet', 'Rozetler'], ['bilgi', 'Bilgiler']];
  const GR_SEK_IK = {
    paylasim: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    kayitli: '<path d="M6 4h12v16l-6-4.2L6 20z"/>',
    yorum: '<path d="M5 18l-1 3 3.6-1.6A8.5 8.5 0 1 0 4 12.5c0 2 .7 3.9 1 5.5z"/>'
  };
  function gnKare(x) {
    const v = x.veri || {}; let ic;
    if (x.tur === 'kart' && x.gorsel) ic = '<img src="' + TAPI + 'gonderi/' + x.id + '/gorsel" alt="" loading="lazy" decoding="async">';
    else if (x.tur === 'program') ic = '<span class="gk-antr"><b>' + esc((v.program && v.program.ad) || 'Program') + '<i>.</i></b><span class="num">Program · ' + ((v.program && v.program.gunler) || []).length + ' gün</span></span>';
    else if (x.tur === 'antrenman') ic = '<span class="gk-antr"><b>' + esc(v.ad || 'Antrenman') + '<i>.</i></b><span class="num">' + [v.dk ? v.dk + ' dk' : '', v.set ? v.set + ' set' : ''].filter(Boolean).join(' · ') + '</span></span>';
    else ic = '<span class="gk-yazi">' + esc(String(x.metin || '').slice(0, 90)) + '</span>';
    return '<a class="gk gk-' + esc(x.tur) + (x.sabit ? ' gk-sabit' : '') + '" href="#/g/gonderi/' + x.id + '" aria-label="' + esc((x.sabit ? 'Sabit · ' : '') + (x.tur === 'yazi' ? 'Yazı' : x.tur === 'antrenman' ? (v.ad || 'Antrenman') : x.tur === 'program' ? ((v.program && v.program.ad) || 'Program') : 'Kart')) + '">' + ic + (x.sabit ? '<i class="gk-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/></svg></i>' : '') + '</a>';
  }
  function grProfilUst(k, ben) {
    const o = k.ozet || {};
    const sayilar = ben ? (() => { const b = haftaBasi(); const yerel = Object.keys(S.gunluk || {}).filter((d) => S.gunluk[d] && S.gunluk[d].antrenman).length; return [Math.max(o.antr || 0, yerel), haftaSeri(), haftaYapilan(b) + '<small>/' + haftaHedefi(b) + '</small>']; })() : [o.antr || 0, o.seri || 0, o.rekor || 0];
    const et = ben ? ['antrenman', 'hafta seri', 'bu hafta'] : ['antrenman', 'hafta seri', 'rekor'];
    const ad = ben ? ((S.profil && S.profil.ad) || hesap.ad || '') : (k.ad || '');
    const un = ben ? (hesap.unvan || (hesap.rol === 'koc' ? 'koc' : '')) : k.un;
    return '<section class="gr-prof">' + (ben ? benAvatar('buyuk') : avatar(k.ad, k.fid, k.fv, 'buyuk')) +
      '<div class="gr-prof-sayi num">' + sayilar.map((n, i) => '<div><b>' + n + '</b><span>' + et[i] + '</span></div>').join('') + '</div></section>' +
      '<div class="gr-prof-ad"><b>' + esc(ad) + '</b>' + (un ? unvanSvg(un, 20) : '') + (k.gizli ? '<span class="gr-kilit" aria-label="Gizli profil"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg></span>' : '') + '</div>' +
      (k.bio ? '<p class="gr-prof-bio">' + esc(k.bio) + '</p>' : '');
  }
  function grProfilSag() { return '<span class="satir" style="gap:8px"><a class="ust-ik" href="#/arkadas" aria-label="Arkadaş ekle"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M3 19c.6-3.4 3-5.2 6-5.2s5.4 1.8 6 5.2"/><path class="arti" d="M19 7v6M16 10h6"/></svg>' + (sos.istek ? '<span class="ust-ik-say num">' + sos.istek + '</span>' : '') + '</a><a class="ust-ik" href="#/ayar/topluluk" aria-label="Gizlilik ve akış ayarları"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></a></span>'; }
  function benimProfilTazele() { if (!hesap) return; const id = hesap.id; tistek('profil?id=' + encodeURIComponent(id)).then((r) => { if (!r.ok || !r.j.kisi) return; const e = JSON.stringify(kisiOnbellek[id]); kisiOnbellek[id] = r.j.kisi; if (JSON.stringify(r.j.kisi) !== e && location.hash === '#/g/profil') { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }).catch(() => { /* çevrimdışı: eldeki kalır */ }); }
  function ekranGrindProfil(alt) {
    if (!hesap) { location.hash = '#/g'; return ''; }
    if (!S.profil) return ekranKarsilama();
    grProfAlt = ['antrenman', 'rozet', 'bilgi', 'paylasim', 'kayitli', 'yorum'].indexOf(alt) >= 0 ? alt : 'antrenman';
    const id = hesap.id; let k = kisiOnbellek[id];
    if (k === undefined) { kisiOnbellek[id] = null; tistek('profil?id=' + encodeURIComponent(id)).then((r) => { kisiOnbellek[id] = r.ok && r.j.kisi ? r.j.kisi : false; if (location.hash.indexOf('#/g/profil') === 0) render(); }).catch(() => { kisiOnbellek[id] = false; }); }
    k = k || {};
    const kadi = k.kadi || hesap.kadi || '';
    const sag = grProfilSag();
    let govde = '';
    if (grProfAlt === 'kayitli') {
      const L = S.kayitli || [];
      govde = L.length ? '<div class="mn-kutu">' + L.map((x) => '<a class="mn-satir" href="' + (x.tur === 'makale' ? '#/g/makale/' + encodeURIComponent(x.id) : x.tur === 'gonderi' ? '#/g/gonderi/' + encodeURIComponent(x.id) : '#/topluluk/konu/' + encodeURIComponent(x.id)) + '"><span class="mn-yazi"><b>' + esc(x.baslik) + '</b><span>' + ({ makale: 'Makale', gonderi: 'Paylaşım', konu: 'Forum' }[x.tur] || '') + ' · ' + zamanOnce(x.t) + '</span></span>' + IK.ok + '</a>').join('') + '</div>'
        : '<p class="gr-bos">Kaydettiğin makale ve paylaşımlar burada.</p>';
    } else if (grProfAlt === 'yorum') {
      if (!grYorum) { grYorum = { yuk: true }; tistek('yorumlarim').then((r) => { grYorum = r.ok ? r.j : { hata: (r.j && r.j.hata) || 'Yüklenemedi.' }; if (location.hash.indexOf('#/g/profil') === 0) render(); }).catch(() => { grYorum = { hata: 'Bağlantı yok.' }; }); }
      const Y = grYorum;
      govde = Y.yuk ? iskelet(2) : Y.hata ? '<div class="t"><span>' + esc(Y.hata) + '</span></div>'
        : (Y.cevaplar || []).length || (Y.konular || []).length || (Y.yorumlar || []).length ? '<div class="mn-kutu">' +
          (Y.yorumlar || []).map((x) => '<a class="mn-satir" href="#/g/gonderi/' + x.gonderi + '"><span class="mn-yazi"><b>' + esc(x.metin) + '</b><span>Paylaşıma yorum · ' + zamanOnce(x.zaman) + '</span></span>' + IK.ok + '</a>').join('') +
          (Y.konular || []).map((x) => '<a class="mn-satir" href="#/topluluk/konu/' + x.id + '"><span class="mn-yazi"><b>' + esc(x.baslik) + '</b><span>Açtığın konu · ' + zamanOnce(x.zaman) + '</span></span>' + IK.ok + '</a>').join('') +
          (Y.cevaplar || []).map((x) => '<a class="mn-satir" href="#/topluluk/konu/' + x.konu + '"><span class="mn-yazi"><b>' + esc(x.metin) + '</b><span>' + esc(x.baslik) + ' · ' + zamanOnce(x.zaman) + '</span></span>' + IK.ok + '</a>').join('') + '</div>'
        : '<p class="gr-bos">Yazdığın yorumlar burada.</p>';
    } else if (grProfAlt === 'paylasim') {
      const G = k.gonderi || [];
      govde = kisiOnbellek[id] === null ? '<div class="gk-izgara">' + '<span class="gk iskelet-k"></span>'.repeat(6) + '</div>' : G.length ? '<div class="gk-izgara">' + G.map(gnKare).join('') + '</div>'
        : '<p class="gr-bos">Antrenman kartlarını ve yazılarını paylaştıkça burada birikir.</p>';
    } else if (grProfAlt === 'rozet') {
      govde = '<div class="izgara">' + profilBrans() + profilRozetler() + '</div>';
    } else if (grProfAlt === 'bilgi') {
      const G = k.gonderi || [];
      govde = '<div class="izgara">' + profilHero(true) + profilResimKutu() + profilBilgiKutu() + profilBaglar() +
        mGrup('Grind', [
          mSatir('#/g/profil/paylasim', 'gonder', 'Paylaşımlarım', G.length ? G.length + ' kart ve yazı' : 'Kartların ve yazıların'),
          mSatir('#/g/profil/kayitli', 'plan', 'Kaydedilenler', (S.kayitli || []).length ? (S.kayitli || []).length + ' kayıt' : 'Makale ve paylaşımlar'),
          mSatir('#/g/profil/yorum', 'mesaj', 'Yorumlarım', 'Yazdığın yorumlar'),
          mSatir('#/ayar/topluluk', 'gizlilik', 'Akışta kim görsün', (GORUNUR.find((x) => x[0] === akisAyar()) || ['', ''])[1])
        ]) + kadiKutu() + '</div>';
    } else {
      // antrenmanlar: kendi geçmişin (yalnız sen görürsün); başkalarının gördüğü hâl "Önizle"de
      const sl = []; gecmisGunler().slice(0, 14).forEach((gk) => gunSeanslari(gk).slice().reverse().forEach((x) => sl.push([gk, x])));
      govde = sl.length ? '<section class="t genis gc-ay gp-antr"><div class="gc-liste">' + sl.slice(0, 12).map((z) => gcSatir(z[0], z[1])).join('') + '</div></section><a class="metin-btn kucuk-metin" href="#/gecmis" style="align-self:center">Tüm geçmiş' + IK.ok + '</a>'
        : '<p class="gr-bos">Bitirdiğin antrenmanlar burada birikir.</p>';
    }
    const altSayfa = ['paylasim', 'kayitli', 'yorum'].indexOf(grProfAlt) >= 0;
    if (altSayfa) govde = '<div class="gp-alt-bas"><a class="metin-btn kucuk-metin" href="#/g/profil/bilgi"><svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" style="fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M15 6l-6 6 6 6"/></svg>Bilgiler</a><b>' + { paylasim: 'Paylaşımlarım', kayitli: 'Kaydedilenler', yorum: 'Yorumlarım' }[grProfAlt] + '</b></div>' + govde;
    const sekAktif = altSayfa ? 'bilgi' : grProfAlt;
    return ust(grindLogo, sag) +
      '<section class="isik-kapak gr-kapak"><span class="isik" aria-hidden="true"></span>' + (kadi ? '<h1 class="gr-kadi">@' + esc(kadi) + '</h1>' : '') +
      grProfilUst(Object.assign({}, k, { gizli: grGizli != null ? grGizli : k.gizli }), true) + '</section>' +
      '<div class="satir" style="gap:8px"><a class="btn cerceve kucuk" href="#/g/profil" style="flex:1">' + ikS('geri', 'on') + 'Profilim</a></div>' +
      '<div class="gr-sekme gp-sekme" role="tablist">' + GP_SEK.map((x) => '<a href="#/g/profil/' + x[0] + '" role="tab" aria-selected="' + (sekAktif === x[0]) + '">' + x[1] + '</a>').join('') + '</div>' +
      govde;
  }
  // tek paylaşım: kart + yorumlar
  let grDetay = null;
  function ekranGonderi(id) {
    if (!grDetay || grDetay.id !== id) {
      grDetay = { id, yuk: true };
      Promise.all([tistek('gonderi/' + id), tistek('gonderi/' + id + '/yorum')]).then(([a, b]) => {
        if (!grDetay || grDetay.id !== id) return;
        grDetay = a.ok ? { id, g: a.j.gonderi, yorum: b.ok ? b.j.liste : [] } : { id, hata: (a.j && a.j.hata) || 'Paylaşım bulunamadı.' };
        if (location.hash === '#/g/gonderi/' + id) render();
      }).catch(() => { grDetay = { id, hata: 'Bağlantı yok.' }; render(); });
    }
    const D0 = grDetay;
    if (D0.yuk) return ust(geri('#/g')) + iskelet(2);
    if (D0.hata) return ust(geri('#/g')) + '<div class="t"><span>' + esc(D0.hata) + '</span></div>';
    const g = Object.assign({}, D0.g, { benim: hesap && D0.g.kid === hesap.id });
    const baslik = g.tur === 'yazi' ? String(g.metin || '').slice(0, 60) : ((g.veri || {}).ad || (g.veri || {}).baslik || 'Paylaşım');
    return ust(geri('#/g'), kaydetBtn('gonderi', g.id, (g.ad ? g.ad + ': ' : '') + baslik)) +
      gonderiKart(g.tur === 'program' ? Object.assign({}, g, { tam: true }) : g) +
      '<section class="gr-yorumlar" aria-label="Yorumlar">' + (D0.yorum.length ? D0.yorum.map((y) => '<div class="gr-yorum' + (y.gizli ? ' gizli' : '') + '">' + '<a href="#/kisi/' + encodeURIComponent(y.id) + '">' + avatar(y.ad, y.fid, y.fv, 'kucuk') + '</a>' +
        '<div class="yigin" style="gap:2px;min-width:0"><span><a class="kisi-bag" href="#/kisi/' + encodeURIComponent(y.id) + '"><b>' + esc(y.kadi || y.ad) + '</b></a> ' + esc(y.metin) + '</span><span class="ik">' + zamanOnce(y.zaman) + (y.gizli ? ' · şikâyetle gizlendi' : '') +
        (y.silebilir ? ' · <button class="metin-btn kucuk-metin" data-act="gr-yorum-sil" data-y="' + y.yid + '">Sil</button>' : '') + (!y.benim ? ' · <button class="metin-btn kucuk-metin" data-act="gr-yorum-sikayet" data-y="' + y.yid + '">Şikâyet</button>' : '') + '</span></div></div>').join('') : '<p class="gr-bos">İlk yorumu sen yaz.</p>') + '</section>' +
      '<form data-form="gr-yorum" class="koc-yaz gr-yorum-yaz" novalidate><label class="gizli" for="grYorumMetin">Yorumun</label><textarea id="grYorumMetin" name="metin" rows="1" maxlength="500" placeholder="Yorum yaz"></textarea><button class="btn ana" type="submit" aria-label="Gönder">' + IK.ok + '</button></form>';
  }
  // Keşfet'e yazı: sporla ilgili fikrin, sorun; arkadaşların ya da herkes görür
  let grYaziGor = 'herkes';
  function yaziKutu() {
    return '<form data-form="gr-yazi" class="t gr-yazi-kutu" novalidate><label class="gizli" for="grYazi">Ne düşünüyorsun?</label><textarea id="grYazi" name="metin" rows="2" maxlength="1000" placeholder="Sporla ilgili ne düşünüyorsun?"></textarea>' +
      '<button type="button" class="gy-prog" data-act="pg-ac" data-donus="#/g"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8v8M17.5 8v8M3.5 10v4M20.5 10v4M6.5 12h11"/></svg>Programını ekle</button>' +
      '<div class="satir"><div class="haplar">' + [['herkes', 'Herkes'], ['arkadas', 'Arkadaşlar']].map((x) => '<button type="button" class="hap kucuk" data-act="gr-yazi-gor" data-deger="' + x[0] + '" aria-pressed="' + (grYaziGor === x[0]) + '">' + x[1] + '</button>').join('') + '</div><button class="btn ana kucuk" type="submit">Paylaş</button></div></form>';
  }
  // etkinlik şehirleri (81 il)
  const ILLER = ['Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Aksaray', 'Amasya', 'Ankara', 'Antalya', 'Ardahan', 'Artvin', 'Aydın', 'Balıkesir', 'Bartın', 'Batman', 'Bayburt', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkâri', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir', 'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri', 'Kırıkkale', 'Kırklareli', 'Kırşehir', 'Kilis', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Mardin', 'Mersin', 'Muğla', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Şanlıurfa', 'Şırnak', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Uşak', 'Van', 'Yalova', 'Yozgat', 'Zonguldak'];
  // ülke ve şehir: kurulumda sorulur (isteğe bağlı); etkinlikler önce kendi şehrini gösterir, başka şehirlere de bakılabilir
  const ULKE = [['TR', 'Türkiye'], ['US', 'Amerika Birleşik Devletleri'], ['GB', 'Birleşik Krallık'], ['DE', 'Almanya'], ['NL', 'Hollanda'], ['XX', 'Başka bir ülke']];
  const benUlke = () => (S.profil && S.profil.ulke) || '';
  const benSehir = () => (S.profil && S.profil.sehir) || '';
  const sehirDuz = (s) => String(s || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
  const sehirEsit = (a, b) => String(a || '').toLocaleLowerCase('tr') === String(b || '').toLocaleLowerCase('tr');
  const sehirAlani = (ulke, sehir, ad, stil) => (ulke === 'TR' || (!ulke && ILLER.some((x) => sehirEsit(x, sehir)))
    ? '<select name="' + ad + '"' + (stil ? ' style="' + stil + '"' : '') + ' autocomplete="address-level1"><option value="">Seç</option>' + ILLER.map((x) => '<option' + (sehirEsit(sehir, x) ? ' selected' : '') + '>' + x + '</option>').join('') + '</select>'
    : '<input name="' + ad + '" maxlength="30" autocomplete="address-level2" autocapitalize="words" placeholder="' + (ulke === 'US' ? 'Austin' : ulke === 'GB' ? 'Manchester' : 'Şehir') + '" value="' + esc(sehir || '') + '"' + (stil ? ' style="' + stil + '"' : '') + '>');
  const etSehirSec = () => (S.ayar && typeof S.ayar.etSehir === 'string' ? S.ayar.etSehir : benSehir());
  // aşağı çekip yenile: akış, keşfet, gruplar, grup, arkadaşlar (sayfa en üstteyken); titreşim yok
  (function cekYenile() {
    let y0 = null, dy = 0, el = null;
    // yenile düğmesi yok: liste olan her sayfada yukarıdan aşağı çekince yenilenir
    const uygun = () => /^#\/(topluluk(\/.*)?|arkadas|g(\/.*)?|mesajlar|mesaj\/.+|kisi\/.+|hoca(\/.*)?|yonetim(\/.*)?)$/.test(location.hash.split('?')[0]) && !!hesap && !document.querySelector('dialog[open],.od-sayfa');
    const gosterge = () => { if (!el) { el = document.createElement('div'); el.className = 'cek-yenile'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<i></i>'; document.body.appendChild(el); } return el; };
    document.addEventListener('touchstart', (e) => { y0 = window.scrollY <= 0 && e.touches.length === 1 && uygun() ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (y0 === null) return; dy = e.touches[0].clientY - y0; if (dy <= 0 || window.scrollY > 0) { dy = 0; if (el) el.style.opacity = 0; return; }
      const g = gosterge(); const p = Math.min(1, dy / 80); g.style.opacity = p; g.style.transform = 'translate(-50%,' + Math.min(70, dy * 0.6) + 'px) rotate(' + Math.round(p * 270) + 'deg)'; g.classList.toggle('hazir', p >= 1);
    }, { passive: true });
    document.addEventListener('touchend', () => {
      if (y0 === null) return; const yeter = dy >= 80; y0 = null; dy = 0;
      if (!el) return;
      if (!yeter) { el.style.opacity = 0; return; }
      el.classList.add('donuyor'); el.style.transform = 'translate(-50%,42px)';
      const h = location.hash.split('?')[0];
      if (h.indexOf('#/arkadas') === 0) sos.ark = null;
      else if (h === '#/mesajlar' || h === '#/g/mesajlar') mk.liste = null;
      else if (h.indexOf('#/mesaj/') === 0) { tp.mesaj = null; }
      else if (h.indexOf('#/kisi/') === 0) { const k = decodeURIComponent(h.split('/')[2] || ''); delete kisiOnbellek[k]; }
      else if (h.indexOf('#/g/profil') === 0) { if (hesap) delete kisiOnbellek[hesap.id]; grYorum = null; }
      else if (h.indexOf('#/g/gonderi/') === 0) { grDetay = null; }
      else if (/etkinlik/.test(h)) { tp.etkinlikler = null; tp.etkinlik = null; }
      else if (/meydan/.test(h)) { tp.meydanlar = null; tp.meydan = null; }
      else if (/forum|konu/.test(h)) { tp.liste = null; tp.konu = null; }
      else if (h.indexOf('#/hoca') === 0) { if (EYLEM['hp-yenile']) EYLEM['hp-yenile'](); }
      else if (h.indexOf('#/yonetim') === 0) { if (EYLEM['yon-yenile']) EYLEM['yon-yenile'](); }
      else if (h.indexOf('/kesfet') > 0) { sos.kesfet = null; sos.kesfetHata = false; }
      else if (/\/grup\/./.test(h)) sos.grup = null;
      else if (h.indexOf('/grup') > 0) { sos.gruplar = null; sos.gruplarHata = false; }
      else { sos.akis = null; sos.akisHata = false; }
      render();
      setTimeout(() => { if (el) { el.classList.remove('donuyor', 'hazir'); el.style.opacity = 0; } }, 700);
    });
  })();
  // kurulum/başvuru tek sayfa: üstte ince ilerleme çizgisi, aşağı indikçe dolar (kaç adım kaldığı görünsün)
  let krCizgi = null;
  function krIlerleme() {
    const f = app.querySelector('form[data-form="kurulum"]');
    if (!f) { if (krCizgi) { krCizgi.remove(); krCizgi = null; } return; }
    if (!krCizgi) { krCizgi = document.createElement('div'); krCizgi.className = 'kr-ilerleme'; krCizgi.setAttribute('role', 'progressbar'); krCizgi.setAttribute('aria-label', 'Form ilerlemesi'); krCizgi.innerHTML = '<i></i>'; document.body.appendChild(krCizgi); }
    krGuncelle();
  }
  function krGuncelle() {
    if (!krCizgi) return; const f = app.querySelector('form[data-form="kurulum"]'); if (!f) return;
    const b = f.getBoundingClientRect(); const toplam = Math.max(1, b.height - window.innerHeight * 0.6);
    const p = Math.max(0.04, Math.min(1, -b.top / toplam + 0.04)); krCizgi.firstChild.style.transform = 'scaleX(' + p.toFixed(3) + ')'; krCizgi.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  }
  window.addEventListener('scroll', () => { if (krCizgi) krGuncelle(); }, { passive: true });
  // sesle yazma: tarayıcının konuşma tanıması yazıya çevirir; ses bizde saklanmaz. Desteklemeyen tarayıcıda düğme hiç çıkmaz.
  const SES_API = window.SpeechRecognition || window.webkitSpeechRecognition;
  const SES_HEDEF = 'textarea[name="anlat"], #pdAnlat, textarea[data-in="bp-not"], #fotoNot, #kocMetin, #pgMetin';
  const IK_MIK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
  let sesRec = null, sesSec = '', sesTaban = '';
  const sesSecici = (el) => (el.id ? '#' + el.id : el.name ? el.tagName.toLowerCase() + '[name="' + el.name + '"]' : el.dataset.in ? '[data-in="' + el.dataset.in + '"]' : '');
  function sesIsaretle() {
    document.querySelectorAll('.ses-btn').forEach((b) => { const a = !!sesRec && b.dataset.hedef === sesSec; b.classList.toggle('dinliyor', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); b.setAttribute('aria-label', a ? 'Dinlemeyi durdur' : 'Sesle yaz'); });
  }
  function sesEkle(kok) {
    if (!SES_API) return;
    (kok || app).querySelectorAll(SES_HEDEF).forEach((el) => {
      if (el.dataset.ses) return; const sec = sesSecici(el); if (!sec) return; el.dataset.ses = '1';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ses-btn'; b.dataset.act = 'ses-yaz'; b.dataset.hedef = sec; b.innerHTML = IK_MIK; if (el.disabled) b.disabled = true;
      if (el.closest('.koc-yaz')) { b.classList.add('ses-satir'); el.insertAdjacentElement('afterend', b); return; }
      const odak = document.activeElement === el; const k = document.createElement('span'); k.className = 'ses-kap' + (el.tagName === 'INPUT' ? ' tek' : '');
      el.parentNode.insertBefore(k, el); k.appendChild(el); k.appendChild(b); if (odak) el.focus({ preventScroll: true });
    });
    sesIsaretle();
  }
  function sesDur() { const r = sesRec; sesRec = null; sesSec = ''; if (r) { try { r.stop(); } catch (e) { /* yok */ } } sesIsaretle(); }
  function sesYaz(metin) {
    const el = sesSec && document.querySelector(sesSec); if (!el) return;
    if (!sesTaban.trim() || /[.!?…]\s*$/.test(sesTaban)) metin = metin.charAt(0).toLocaleUpperCase('tr') + metin.slice(1);   // cümle başı büyük harf
    const tam = (sesTaban ? sesTaban.replace(/\s+$/, '') + ' ' : '') + metin; const m = el.maxLength > 0 ? el.maxLength : 1200;
    el.value = tam.slice(0, m); el.dispatchEvent(new Event('input', { bubbles: true })); if (el.tagName === 'TEXTAREA') el.scrollTop = el.scrollHeight;
  }
  function sesBasla(sec) {
    const el = document.querySelector(sec); if (!el || el.disabled) return;
    if (!navigator.onLine) { toast('İnternet yok. Sesle yazmak için bağlan.'); return; }
    let r; try { r = new SES_API(); } catch (e) { toast('Sesle yazma bu tarayıcıda açılamadı.'); return; }
    // Android Chrome sürekli dinlemede metni yineliyor: orada cümle bitince durur, yeniden basınca kaldığı yerden ekler
    r.lang = 'tr-TR'; r.continuous = !/Android/i.test(navigator.userAgent); r.interimResults = true; r.maxAlternatives = 1;
    sesRec = r; sesSec = sec; sesTaban = el.value || '';
    r.onresult = (e) => { if (sesRec !== r) return; let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; sesYaz(t.replace(/\s+/g, ' ').trim()); };
    r.onerror = (e) => {
      if (sesRec !== r) return; const k = e && e.error;
      if (k === 'not-allowed' || k === 'service-not-allowed') toast('Mikrofon izni kapalı. Tarayıcı ayarından aç.');
      else if (k === 'audio-capture') toast('Mikrofon bulunamadı.');
      else if (k === 'network') toast('Bağlantı koptu. Sesle yazma durdu.');
    };
    r.onend = () => { if (sesRec === r) { sesRec = null; sesSec = ''; sesIsaretle(); } };
    try { r.start(); } catch (e) { sesRec = null; sesSec = ''; toast('Sesle yazma başlatılamadı.'); }
    sesIsaretle();
  }
  // elle yazmaya başlayınca, form gönderilince, sayfa değişince ya da uygulama arka plana geçince dinleme durur
  // takviye arama: hızlı ekle hapları yerinde süzülür; listede yoksa yazılan adla eklenir
  document.addEventListener('input', (e) => {
    if (!e.target || e.target.id !== 'tkAra') return;
    const ham = e.target.value.trim().slice(0, 40); const q = normal(ham).trim(); const kap = e.target.closest('.t'); if (!kap) return; let n = 0;
    kap.querySelectorAll('.tk-hazir-l .hap:not(.tk-yeni)').forEach((b) => { const g = !q || normal(b.dataset.ad).includes(q); b.hidden = !g; if (g) n++; });
    const yeni = kap.querySelector('.tk-yeni'); const tam = q && [...kap.querySelectorAll('.tk-hazir-l .hap:not(.tk-yeni)')].some((b) => normal(b.dataset.ad).trim() === q);
    if (yeni) { yeni.hidden = !q || tam || ham.length < 2; yeni.dataset.ad = ham; yeni.textContent = '+ ' + ham; }
    const yok = kap.querySelector('.tk-ara-yok'); if (yok) yok.hidden = !(q && !n && ham.length >= 2);
  });
  document.addEventListener('input', (e) => { if (e.isTrusted && sesRec && sesSec && e.target.matches && e.target.matches(sesSec)) sesDur(); }, true);
  document.addEventListener('submit', () => { if (sesRec) sesDur(); }, true);
  window.addEventListener('hashchange', () => { if (sesRec) sesDur(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && sesRec) sesDur(); });
  // arama kutuları: tek dokunuşla temizle (×) + hareket aramalarında son aramalar
  const SON_ARA = 'comeback:son-ara';
  const sonAraOku = () => { try { return JSON.parse(localStorage.getItem(SON_ARA) || '[]').slice(0, 6); } catch (e) { return []; } };
  function sonAraYaz(q) { q = String(q || '').trim().slice(0, 30); if (q.length < 2) return; try { localStorage.setItem(SON_ARA, JSON.stringify([q].concat(sonAraOku().filter((x) => x.toLocaleLowerCase('tr') !== q.toLocaleLowerCase('tr'))).slice(0, 6))); } catch (e) { /* yok */ } }
  function araSus(kok) {
    (kok || app).querySelectorAll('input[type="search"], #araQ, [data-in="ark-ara"]').forEach((i) => {
      if (i.dataset.sus) return; i.dataset.sus = '1';
      const odak = document.activeElement === i; const k = document.createElement('span'); k.className = 'ara-kap'; i.parentNode.insertBefore(k, i); k.appendChild(i); if (odak) i.focus({ preventScroll: true });
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ara-temizle'; b.setAttribute('aria-label', 'Aramayı temizle'); b.hidden = !i.value;
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
      b.addEventListener('click', (e) => { e.preventDefault(); i.value = ''; b.hidden = true; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); });
      let son = null;
      i.addEventListener('input', () => { b.hidden = !i.value; if (son) son.hidden = !!i.value; });
      k.appendChild(b);
      if (i.id === 'pdAra' || i.id === 'odAra') {
        i.addEventListener('change', () => sonAraYaz(i.value));
        const l = sonAraOku(); if (!l.length) return;
        const d = document.createElement('div'); d.className = 'ara-son haplar'; d.hidden = !!i.value; son = d;
        d.innerHTML = '<span class="ik">Son aramalar</span>' + l.map((x) => '<button type="button" class="hap">' + esc(x) + '</button>').join('');
        d.querySelectorAll('button').forEach((h) => h.addEventListener('click', () => { i.value = h.textContent; b.hidden = false; d.hidden = true; i.dispatchEvent(new Event('input', { bubbles: true })); }));
        (k.closest('label') || k).insertAdjacentElement('afterend', d);
      }
    });
  }
  // yüklenemedi ≠ boş: bağlantı/sunucu hatasında "kimse yok" deme, tekrar denet
  const yuklenemedi = (ne, id) => '<div class="t bos yuk-hata" role="status"><b>Yüklenemedi.</b><span class="ik">Bağlantında ya da bizde bir sorun var; kayıtların yerinde. Biraz sonra tekrar dene.</span><button class="btn cerceve" data-act="sos-tekrar" data-ne="' + ne + '"' + (id ? ' data-id="' + esc(id) + '"' : '') + ' style="align-self:flex-start;margin-top:6px">Tekrar dene</button></div>';
  function ekranAkis(ne) {
    if (!sos[ne]) sosYukle(ne);
    const l = sos[ne] || [];
    const bos = ne === 'akis'
      ? '<div class="t bos"><b>Akışın boş.</b><span class="ik">Arkadaşlarını ekle; bitirdikleri antrenmanlar burada görünsün. Senin antrenmanların da onlara düşer.</span><a class="btn ana" href="#/arkadas" style="align-self:flex-start;margin-top:6px">Arkadaş ekle</a></div>'
      : '<div class="t bos"><b>Keşfet daha boş.</b><span class="ik">Herkese açık paylaşılan kartlar burada çıkar. Bir antrenman kartını “Herkes” seçerek paylaşan ilk kişi sen ol.</span></div>' + (grindAktif ? okuSatir() : '');
    return sosBas(ne) + (grindAktif && ne === 'kesfet' ? yaziKutu() : '') +
      (ne === 'akis' && sos.istek ? '<a class="t limon gn-istek" href="#/arkadas"><b>' + sos.istek + ' arkadaşlık isteği</b><span class="ik">Bak, kabul et</span></a>' : '') +
      (ne === 'akis' ? '<div class="gn-gorunur ik">Antrenmanların ' + (akisAyar() === 'kapali' ? 'kimseye düşmüyor' : esc(GORUNUR.find((x) => x[0] === akisAyar())[1]).toLocaleLowerCase('tr') + ' görüyor') + ' · <a href="#/ayar/topluluk">Değiştir</a></div>' : '') +
      (!sos[ne] ? iskelet(3) : !l.length && sos[ne + 'Hata'] ? yuklenemedi(ne) : l.length ? l.map((x) => gonderiKart(x)).join('') + (sos[ne + 'Son'] ? '<button class="btn cerceve" data-act="gn-daha" data-ne="' + ne + '" style="align-self:center">Daha fazla</button>' : '') : bos);
  }
  const kisiGonderiler = () => { const h = location.hash.match(/^#\/kisi\/(.+)$/); const k = h && kisiOnbellek[decodeURIComponent(h[1])]; return k && k.gonderi; };
  function sosTemizle(id) { ['akis', 'kesfet'].forEach((n) => { if (sos[n]) sos[n] = sos[n].filter((x) => x.id !== id); }); if (sos.grup && sos.grup.akis) sos.grup.akis = sos.grup.akis.filter((x) => x.id !== id); const l = kisiGonderiler(); if (l) l.splice(0, l.length, ...l.filter((x) => x.id !== id)); }
  let araZaman = null;
  function ekranArkadas() {
    if (!S.profil) return ekranKarsilama();
    if (!hesap) return ust(geri('#/topluluk')) + '<div class="t"><b>Arkadaş eklemek için giriş yap.</b></div>';
    if (!sos.ark) sosYukle('ark');
    const a = sos.ark || { liste: [], gelen: [], giden: [] };
    const satir = (x, dugme) => '<div class="ark-satir"><a class="gn-kisi" href="#/kisi/' + encodeURIComponent(x.id) + '">' + avatar(x.ad, x.fid, x.fv, 'orta') + '<span class="yigin"><b>' + esc(x.ad) + isimEk(x) + '</b>' + (x.kadi ? '<span class="ik">@' + esc(x.kadi) + '</span>' : '') + '</span></a>' + (dugme || '') + '</div>';
    const arkDugme = (x) => x.ark === 'tamam' ? '<span class="etiket">Arkadaşsınız</span>' : x.ark === 'giden' ? '<span class="etiket">İstek gitti</span>' : x.ark === 'gelen' ? '<button class="btn ana kucuk" data-act="ark" data-is="kabul" data-id="' + esc(x.id) + '">Kabul et</button>' : '<button class="btn ana kucuk" data-act="ark" data-is="ekle" data-id="' + esc(x.id) + '">Ekle</button>';
    return ust(geri('#/topluluk'), '<span class="alt">Arkadaşlar</span>') + '<h1 class="baslik">Arkadaşlar<span class="nokta">.</span></h1>' +
      '<label class="t alan"><span>İsim ya da kullanıcı adı</span><input id="arkAra" data-in="ark-ara" value="' + esc(sos.ara) + '" placeholder="@kullaniciadi" autocomplete="off" autocapitalize="off" style="font-size:19px"></label>' +
      '<div id="arkSonuc">' + arkSonuc(satir, arkDugme) + '</div>' +
      (a.gelen.length ? '<div class="t" style="gap:4px"><span class="k">İstekler · ' + a.gelen.length + '</span>' + a.gelen.map((x) => satir(x, '<span class="ark-iki"><button class="btn ana kucuk" data-act="ark" data-is="kabul" data-id="' + esc(x.id) + '">Kabul</button><button class="btn cerceve kucuk" data-act="ark" data-is="sil" data-id="' + esc(x.id) + '">Sil</button></span>')).join('') + '</div>' : '') +
      '<div class="t" style="gap:4px"><span class="k">Arkadaşların · ' + a.liste.length + '</span>' + (a.liste.length ? a.liste.map((x) => satir(x)).join('') : '<span class="ik" style="padding:6px 0">Henüz kimse yok. Yukarıdan ara ya da profilindeki kullanıcı adını paylaş.</span>') + '</div>' +
      (a.giden.length ? '<div class="t" style="gap:4px"><span class="k">Gönderdiğin istekler</span>' + a.giden.map((x) => satir(x, '<button class="btn cerceve kucuk" data-act="ark" data-is="sil" data-id="' + esc(x.id) + '">Geri al</button>')).join('') + '</div>' : '') +
      (hesap.kadi ? '<button class="btn cerceve" data-act="ark-davet" style="align-self:flex-start">Beni eklesinler: @' + esc(hesap.kadi) + '</button>' : '');
  }
  function arkSonuc(satir, arkDugme) {
    if (!sos.ara || sos.ara.length < 2) return '';
    if (!sos.araL) return '<div class="t"><span class="ik">Aranıyor…</span></div>';
    return '<div class="t" style="gap:4px">' + (sos.araL.length ? sos.araL.map((x) => satir(x, arkDugme(x))).join('') : '<span class="ik" style="padding:6px 0">Bu isimde kimse yok.</span>') + '</div>';
  }
  async function arkAra(q) {
    sos.ara = q; sos.araL = null; clearTimeout(araZaman);
    const kutu = () => document.getElementById('arkSonuc');
    if (q.length < 2) { const k = kutu(); if (k) k.innerHTML = ''; return; }
    araZaman = setTimeout(async () => {
      const r = await tistek('ara?q=' + encodeURIComponent(q)); if (sos.ara !== q) return;
      sos.araL = r.ok ? r.j.liste : []; if (!r.ok) toast(r.j.hata || 'Aranamadı.');
      const k = kutu(); if (k) { render(); const i = document.getElementById('arkAra'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
    }, 320);
  }
  // Grup: 2–8 arkadaştan kapalı grup. Biten antrenman gruba düşer, tek tepki "Saygı."
  const GUN_HARF = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
  function ekranGrup(id) {
    if (id === 'yeni') return ust(geri('#/topluluk/grup'), '<span class="alt">Yeni grup</span>') + '<h1 class="baslik">Grup kur<span class="nokta">.</span></h1>' +
      '<form data-form="gr-yeni" class="izgara" novalidate><label class="t genis alan"><span>Grubun adı</span><input name="ad" maxlength="30" required placeholder="Demir Kafa" style="font-size:22px"></label>' +
      '<label class="t genis alan"><span>Haftalık hedef, hep birlikte kaç antrenman?</span><input name="hedef" inputmode="numeric" value="12" style="font-size:22px"></label>' +
      '<p class="ik genis" style="padding:0 4px">2–8 kişi. Kod ile katılınır; arkadaşlarını doğrudan da ekleyebilirsin. Bitirdiğin antrenmanlar gruba düşer, tek tepki “Saygı.”</p>' +
      '<button class="btn ana buyuk-btn genis" type="submit">Grubu kur' + IK.ok + '</button></form>';
    if (id) {
      if (!sos.grup || sos.grupId !== id) { sos.grup = null; sosYukle('grup', id); return ust(geri('#/topluluk/grup')) + iskelet(3); }
      const g = sos.grup; if (g.hata) return ust(geri('#/topluluk/grup')) + (g.ag ? yuklenemedi('grup') : '<div class="t"><span>' + esc(g.hata) + '</span></div>');
      const bugunI = Math.min(6, Math.floor((Date.now() - g.haftaBas) / 864e5));
      const kalanGun = 6 - bugunI;
      const yok = g.uyeler.filter((u) => !u.ben && (!u.son || Date.now() - u.son > 4 * 864e5));
      const jamBen = S.jam && g.jam && S.jam.kod === g.jam.kod;
      return ust(geri('#/topluluk/grup'), '<span class="alt">' + g.uyeler.length + ' kişi</span>') + '<h1 class="baslik">' + esc(g.ad) + '<span class="nokta">.</span></h1>' +
        (g.durt.length ? '<div class="t limon gr-durt"><b>' + esc(g.durt[0].ad.split(' ')[0]) + ': Bekliyoruz.</b><span class="ik">' + (g.durt.length > 1 ? 've ' + (g.durt.length - 1) + ' kişi daha · ' : '') + 'Bugün bir set bile sayılır.</span></div>' : '') +
        '<div class="t kobalt gr-hedef"><div class="satir"><span class="k">Bu hafta grupça</span><span class="k">' + (kalanGun ? kalanGun + ' gün kaldı' : 'Bugün biter') + '</span></div><span class="gr-hedef-say num">' + g.hafta + '<span> / ' + g.hedef + '</span></span><div class="cubuk beyaz"><span style="width:' + Math.min(100, Math.round(g.hafta / g.hedef * 100)) + '%"></span></div></div>' +
        '<div class="t gr-tablo"><div class="gr-satir gr-bas"><span></span>' + GUN_HARF.map((h, i) => '<span class="' + (i === bugunI ? 'bugun' : '') + '">' + h + '</span>').join('') + '</div>' +
          g.uyeler.map((u) => '<div class="gr-satir"><a class="gr-ad" href="#/kisi/' + encodeURIComponent(u.id) + '">' + esc(u.ben ? 'Sen' : u.ad.split(' ')[0]) + '</a>' + u.gunler.map((n, i) => '<i class="gr-n' + (n ? ' dolu' : '') + (i === bugunI ? ' bugun' : '') + (i > bugunI ? ' ileri' : '') + '" aria-label="' + GUN_HARF[i] + (n ? ' antrenman' : '') + '"></i>').join('') + '</div>').join('') +
          '<span class="ik gr-acik">Dolu: gitti · Kobalt halka: bugün</span></div>' +
        yok.map((u) => '<div class="t gr-yok"><span><b>' + esc(u.ad.split(' ')[0]) + '</b> ' + (u.son ? Math.floor((Date.now() - u.son) / 864e5) + ' gündür yok.' : 'henüz gelmedi.') + '</span>' + (sos.durtuldu[g.id + u.id] ? '<span class="etiket">Haber verildi</span>' : '<button class="btn siyah kucuk" data-act="gr-durt" data-id="' + esc(u.id) + '">Bekliyoruz.</button>') + '</div>').join('') +
        '<div class="t gr-jam">' + (g.jam ? '<span class="k">Ortak antrenman açık</span><b>Kod ' + esc(g.jam.kod) + ' · ' + zamanOnce(g.jam.zaman) + '</b>' + (jamBen ? '<a class="btn ana" href="#/jam" style="align-self:flex-start">Jam’e git</a>' : '<button class="btn ana" data-act="gr-jam-katil" data-kod="' + esc(g.jam.kod) + '" style="align-self:flex-start">Katıl</button>')
          : '<span class="k">Birlikte çalış</span><b>Grupla ortak antrenman aç</b><span class="ik">Herkes kodsuz katılır; kim hangi sette, canlı görürsünüz.</span><button class="btn ana" data-act="gr-jam-ac" style="align-self:flex-start"' + (S.jam ? ' disabled' : '') + '>' + (S.jam ? 'Zaten bir Jam’desin' : 'Jam aç') + '</button>') + '</div>' +
        '<span class="k" style="padding:8px 4px 0">Grupta son paylaşılanlar</span>' +
        (g.akis.length ? g.akis.map((x) => gonderiKart(x, true)).join('') : '<div class="t bos"><b>Henüz kimse antrenman bitirmedi.</b><span class="ik">İlk antrenmanı bitiren gruba düşer.</span></div>') +
        '<div class="t" style="gap:10px"><span class="k">Davet</span><div class="satir" style="justify-content:flex-start;gap:8px;flex-wrap:wrap"><button class="btn cerceve" data-act="gr-kod" data-kod="' + esc(g.kod) + '" data-ad="' + esc(g.ad) + '">Bağlantıyı paylaş · ' + esc(g.kod) + '</button>' + (g.sahip ? '<button class="btn cerceve" data-act="gr-kod-yenile" data-id="' + esc(g.id) + '">Kodu yenile</button>' : '') + '<button class="btn cerceve" data-act="gr-ekle-ac">Arkadaşını ekle</button></div>' + (sos.grEkle ? grEkleListe(g) : '') + '</div>' +
        '<button class="metin-btn" data-act="gr-ayril" style="align-self:center;color:var(--ikincil)">Gruptan ayrıl</button>';
    }
    if (!sos.gruplar) sosYukle('gruplar');
    return sosBas('grup') +
      '<a class="btn ana buyuk-btn" href="#/topluluk/grup/yeni">Grup kur' + IK.ok + '</a>' +
      '<form data-form="gr-katil" class="t" novalidate style="flex-direction:row;gap:8px;align-items:center"><input name="kod" maxlength="6" placeholder="Grup kodu" aria-label="Grup davet kodu" style="flex:1;min-width:0;border:0;background:var(--zemin);border-radius:14px;min-height:46px;padding:0 12px;font-size:17px;font-weight:800;letter-spacing:.1em;text-transform:uppercase"><button class="btn siyah" type="submit" style="min-height:46px">Katıl</button></form>' +
      (!sos.gruplar ? iskelet(2) : !sos.gruplar.length && sos.gruplarHata ? yuklenemedi('gruplar') : sos.gruplar.length ? sos.gruplar.map((x) => '<a class="t gr-kart" href="#/topluluk/grup/' + encodeURIComponent(x.id) + '"><div class="satir"><b>' + esc(x.ad) + '</b><span class="etiket">' + x.n + ' kişi</span></div><span class="ik num">Bu hafta ' + x.hafta + ' / ' + x.hedef + '</span><div class="cubuk"><span style="width:' + Math.min(100, Math.round(x.hafta / x.hedef * 100)) + '%"></span></div></a>').join('')
        : '<div class="t bos"><b>Henüz bir grupta değilsin.</b><span class="ik">2–8 kişilik kapalı grup: haftalık ortak hedef, kim geldi kim gelmedi, tek dokunuşla “Bekliyoruz.”</span></div>');
  }
  function grEkleListe(g) {
    if (!sos.ark) { sosYukle('ark'); return '<span class="ik">Arkadaşların yükleniyor…</span>'; }
    const l = sos.ark.liste.filter((x) => !g.uyeler.some((u) => u.id === x.id));
    return l.length ? '<div class="yigin" style="gap:2px">' + l.map((x) => '<div class="ark-satir"><span class="gn-kisi">' + avatar(x.ad, x.fid, x.fv, 'orta') + '<b>' + esc(x.ad) + '</b></span><button class="btn ana kucuk" data-act="gr-ekle" data-id="' + esc(x.id) + '">Ekle</button></div>').join('') + '</div>' : '<span class="ik">Eklenecek arkadaşın yok. <a href="#/arkadas">Arkadaş ekle</a></span>';
  }
  // ana sayfadaki küçük akış kutusu: son paylaşılan, yoksa arkadaş ekle
  // ana sayfanın altında Grind girişi: kendi logosuyla, son hareket ve okunmamışlar
  function akisMini() {
    if (!hesap) return '';
    if (!sos.akis && !sos.yuk.akis && !sos.miniDenendi) { sos.miniDenendi = true; sosYukle('akis'); }
    const L = (sos.akis || []).filter((y) => !y.benim);
    // bu hafta antrenman yapan arkadaşlar (en çok 3 yüz)
    const hb = haftaBasi().getTime(); const kisi = [];
    L.forEach((y) => { if (y.tur === 'antrenman' && y.zaman >= hb && !kisi.some((k) => k.kid === y.kid)) kisi.push(y); });
    const x = L[0];
    const rozet = (okunmamis ? '<span class="gk-rozet num" aria-label="' + okunmamis + ' okunmamış mesaj">' + okunmamis + '</span>' : '') + (sos.istek ? '<span class="gk-rozet limon num" aria-label="' + sos.istek + ' arkadaşlık isteği">' + sos.istek + '</span>' : '');
    const yazi = kisi.length ? kisi.length + ' arkadaşın bu hafta çalıştı' : x ? esc(x.ad.split(' ')[0]) + ' ' + (x.tur === 'antrenman' ? esc((x.veri && x.veri.ad) || 'antrenmanını') + ' bitirdi' : x.tur === 'yazi' ? 'bir şey yazdı' : x.tur === 'program' ? 'program paylaştı' : 'kart paylaştı') : 'Arkadaşlarını ekle, birbirinizi görün.';
    const yuzler = kisi.length ? '<span class="gc-yuz" aria-hidden="true">' + kisi.slice(0, 3).map((k) => avatar(k.ad, k.fid, k.fv, '')).join('') + '</span>' : '';
    return '<a class="t genis grind-kart" href="#/g" aria-label="COMEBACK. Grind’ı aç">' +
      '<span class="gc-isik" aria-hidden="true"></span>' +
      '<span class="gc-ust"><span class="grind-logo gc-logo" aria-hidden="true"><span class="gl-yi">COME<br>BACK<i>.</i></span><span class="gl-cz"></span><span class="gl-ad">Grind</span></span>' + (rozet ? '<span class="gc-rozet">' + rozet + '</span>' : '') + '</span>' +
      '<span class="gc-alt"><span class="gc-sol">' + yuzler + '<span class="ik">' + yazi + '</span></span><span class="gc-ok" aria-hidden="true">' + IK.ok + '</span></span></a>';
  }
  /* ---------- etkinlikler: koşu, halı saha, basket; açan açar, isteyen katılır ---------- */
  const etZaman = (z) => { const d = new Date(z); const bugun = tarihKey(); const yarin = tarihKey(new Date(Date.now() + 864e5)); const k = tarihKey(d); const gun = k === bugun ? 'Bugün' : k === yarin ? 'Yarın' : GUN_KISA[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + AYLAR[d.getMonth()].slice(0, 3); return gun + ' · ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const etBrans = (b) => { const d = ILGI.find((y) => y[0] === b) || ['', b, 'k']; return '<span class="pf-cip r' + d[2] + ' sec et-brans">' + esc(d[1]) + '</span>'; };
  const etHarita = (yer) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(yer);
  const etKisi = (x) => x.kontenjan ? x.n + ' / ' + x.kontenjan + ' kişi' : x.n + ' kişi';
  function ekranEtkinlik(id, sekmeler) {
    if (id === 'yeni') {
      const y = new Date(Date.now() + 864e5); y.setHours(9, 0, 0, 0); const pad = (n) => String(n).padStart(2, '0');
      const vars = y.getFullYear() + '-' + pad(y.getMonth() + 1) + '-' + pad(y.getDate()) + 'T09:00';
      const ilk = (S.profil.ilgi && S.profil.ilgi[0]) || 'kosu';
      return ust(geri('#/topluluk/etkinlik'), '<span class="alt">Yeni etkinlik</span>') + '<h1 class="baslik">Etkinlik aç<span class="nokta">.</span></h1>' +
        '<form data-form="tp-etkinlik" class="izgara" novalidate><div class="t genis"><span class="k">Branş</span><div class="haplar">' + ILGI.map((d) => '<button type="button" class="hap" data-act="hap" data-grup="ebrans" data-deger="' + d[0] + '" aria-pressed="' + (d[0] === ilk) + '">' + esc(d[1]) + '</button>').join('') + '</div></div>' +
        '<label class="t genis alan"><span>Başlık</span><input name="baslik" maxlength="60" required placeholder="Sabah 5K, sakin tempo" style="font-size:20px"></label>' +
        '<label class="t genis alan"><span>Şehir</span>' + sehirAlani(benUlke() || (ILLER.some((x) => sehirEsit(x, etSehirSec())) || !etSehirSec() ? 'TR' : 'XX'), etSehirSec() || benSehir(), 'sehir', 'font-size:18px') + '</label>' +
        '<label class="t genis alan"><span>Nerede?</span><input name="yer" maxlength="80" required placeholder="Bostanlı İskele önü" style="font-size:18px"></label>' +
        '<label class="t genis alan"><span>Ne zaman?</span><input name="zaman" type="datetime-local" required value="' + vars + '" style="font-size:18px;min-width:0;width:100%"></label>' +
        '<label class="t genis alan"><span>Kontenjan, boş bırakırsan sınırsız</span><input name="kontenjan" inputmode="numeric" placeholder="Sınırsız" style="font-size:20px"></label>' +
        '<label class="t genis alan"><span>Not, isteğe bağlı</span><textarea name="aciklama" rows="3" maxlength="300" placeholder="Tempo 6:00/km. Bitince kahve." style="font:inherit;font-size:17px;line-height:1.5;border:0;background:transparent;resize:vertical;outline:none;width:100%"></textarea></label>' +
        '<p class="ik genis" style="padding:0 4px">Herkese açık bir yer seç. Ev adresi, telefon gibi kişisel bilgi yazma.</p>' +
        '<button class="btn ana buyuk-btn genis" type="submit">Etkinliği aç' + IK.ok + '</button></form>';
    }
    if (id) {
      if (!tp.etkinlik || tp.etkinlikId !== id) { tp.etkinlik = null; tpYukle('etkinlik', id); return ust(geri('#/topluluk/etkinlik')) + iskelet(3); }
      const e = tp.etkinlik; if (e.hata) return ust(geri('#/topluluk/etkinlik')) + '<div class="t"><span>' + esc(e.hata) + '</span></div>';
      const n = e.katilimci.length; const dolu = e.kontenjan && n >= e.kontenjan; const gecti = e.zaman < Date.now();
      const durum = e.iptal ? 'İptal edildi' : gecti ? 'Geçti' : '';
      return ust(geri('#/topluluk/etkinlik'), '<span class="alt">Etkinlik</span>') +
        '<article class="t et-detay"><div class="satir" style="justify-content:flex-start;gap:8px">' + etBrans(e.brans) + (durum ? '<span class="etiket">' + durum + '</span>' : '') + '</div>' +
        '<h1 class="et-baslik">' + esc(e.baslik) + '</h1>' +
        '<div class="et-bilgi"><span class="et-zaman">' + etZaman(e.zaman) + '</span><a class="et-yer" href="' + etHarita(e.yer) + '" target="_blank" rel="noopener noreferrer">' + esc(e.yer) + ' ↗</a></div>' +
        (e.aciklama ? '<p style="white-space:pre-wrap;line-height:1.5">' + esc(e.aciklama) + '</p>' : '') +
        '<span class="ik">Açan: <a class="kisi-bag" href="#/kisi/' + encodeURIComponent(e.acanId) + '">' + esc(e.acan) + isimEk(e.arz) + '</a></span>' +
        (!durum ? '<div class="satir" style="gap:8px;justify-content:flex-start;flex-wrap:wrap">' + (e.katildim ? (e.benim ? '' : '<button class="btn cerceve" data-act="et-ayril">Katılmıyorum</button>') : '<button class="btn ana" data-act="et-katil"' + (dolu ? ' disabled' : '') + '>' + (dolu ? 'Kontenjan doldu' : 'Katılıyorum') + '</button>') + '<button class="btn cerceve" data-act="et-paylas">Davet et</button></div>' : '') +
        '</article>' +
        '<div class="t" style="gap:10px"><div class="satir"><span class="k">Gelenler</span><span class="num et-sayi">' + etKisi({ n, kontenjan: e.kontenjan }) + '</span></div><div class="et-kisiler">' + e.katilimci.map((x) => '<a class="et-kisi" href="#/kisi/' + encodeURIComponent(x.id) + '"><span class="et-av">' + esc((x.ad || '?').slice(0, 1).toUpperCase()) + '</span><span>' + esc(x.ad) + isimEk(x) + '</span></a>').join('') + '</div></div>' +
        (e.benim && !e.iptal && !gecti ? '<button class="metin-btn" data-act="et-iptal" style="align-self:center;color:var(--ikincil)">Etkinliği iptal et</button>' : '');
    }
    if (!tp.etkinlikler) tpYukle('etkinlikler');
    const sehir = etSehirSec(); const L0 = tp.etkinlikler || [];
    const L = sehir ? L0.filter((x) => sehirEsit(x.sehir, sehir)) : L0;
    // şehir listesi: kendi şehrin, etkinliği olan şehirler, Türkiye'deysen iller
    const sl = []; const sEkle = (x) => { if (x && !sl.some((y) => sehirEsit(y, x))) sl.push(x); };
    sEkle(benSehir()); sEkle(sehir); L0.forEach((x) => sEkle(x.sehir)); if (!benUlke() || benUlke() === 'TR') ILLER.forEach(sEkle);
    const sehirSec = '<label class="et-sehir"><span class="gizli">Şehir</span><select data-act-change="et-sehir" aria-label="Şehir">' + '<option value="">Tüm şehirler</option>' + sl.map((x) => '<option' + (sehirEsit(sehir, x) ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></label>' +
      (benSehir() ? '' : '<a class="metin-btn kucuk-metin et-sehir-ekle" href="#/kurulum">Şehrini ekle, önce oradaki etkinlikleri gösterelim' + OK_SAG.replace('mn-ok', 'ik-satir') + '</a>');
    return (grindAktif ? sosBas('etkinlik') : ust(logo, '<span class="alt">Topluluk</span>') + '<h1 class="baslik">Topluluk<span class="nokta">.</span></h1>' + sekmeler) +
      sehirSec + '<a class="btn ana buyuk-btn" href="#/topluluk/etkinlik-yeni">Etkinlik aç' + IK.ok + '</a>' +
      (!tp.etkinlikler ? iskelet(3) : L.length ? L.map((x) => '<a class="t et-kart" href="#/topluluk/etkinlik/' + x.id + '"><div class="satir">' + etBrans(x.brans) + '<span class="et-zaman">' + etZaman(x.zaman) + '</span></div><b class="et-kb">' + esc(x.baslik) + '</b><span class="ik">' + esc(x.yer) + '</span><div class="satir"><span class="ik">' + esc(x.acan) + isimEk(x.arz) + '</span><span class="etiket' + (x.katildim ? ' et-var' : '') + '">' + (x.katildim ? 'Gidiyorsun · ' : '') + etKisi(x) + '</span></div></a>').join('') : '<div class="t bos"><b>Yakında bir etkinlik yok.</b><span class="ik">Koşu, halı saha, basket. İlkini sen aç, isteyen katılsın.</span></div>');
  }
  function ekranTopluluk(alt, id) {
    if (alt === 'rehber') return ekranRehber(id);
    if (!S.profil) return ekranKarsilama();
    if (!hesap) return ust(geri('#/profil')) + '<div class="t"><b>Topluluğa katılmak için giriş yap.</b></div>';
    const etSek = alt === 'etkinlik' || alt === 'etkinlik-yeni' ? 'etkinlik' : alt === 'meydan' || alt === 'meydan-yeni' ? 'meydan' : 'forum';
    if (!alt) return ekranAkis('akis');
    if (alt === 'kesfet') return ekranAkis('kesfet');
    if (alt === 'grup') return ekranGrup(id);
    const sekmeler = sosSekme(etSek);
    if (alt === 'etkinlik' || alt === 'etkinlik-yeni') return ekranEtkinlik(alt === 'etkinlik-yeni' ? 'yeni' : id, sekmeler);
    if (alt === 'yeni') return ust(geri('#/topluluk/forum'), '<span class="alt">Yeni konu</span>') + '<h1 class="baslik">Konu aç<span class="nokta">.</span></h1>' +
      '<form data-form="tp-konu" class="izgara" novalidate><div class="t genis"><span class="k">Kategori</span><div class="haplar">' + FKAT.map((k, i) => '<button type="button" class="hap" data-act="hap" data-grup="fkat" data-deger="' + k[0] + '" aria-pressed="' + (i === 0) + '">' + k[1] + '</button>').join('') + '</div></div>' +
      '<label class="t genis alan"><span>Başlık</span><input name="baslik" maxlength="120" required placeholder="İlk ayımda neler öğrendim" style="font-size:20px"></label>' +
      '<label class="t genis alan"><span>Ne anlatmak istiyorsun?</span><textarea name="metin" rows="6" maxlength="4000" required style="font:inherit;font-size:17px;line-height:1.5;border:0;background:transparent;resize:vertical;outline:none;width:100%"></textarea></label>' +
      '<p class="ik genis" style="padding:0 4px">Saygılı ol; kişisel bilgi, reklam ve tıbbi iddia paylaşma. Kurallara uymayan yazılar şikâyetle gizlenir.</p>' +
      '<button class="btn ana buyuk-btn genis" type="submit">Yayınla' + IK.ok + '</button></form>';
    if (alt === 'konu') {
      if (!tp.konu || tp.konuId !== id) { tp.konu = null; tpYukle('konu', id); return ust(geri('#/topluluk/forum')) + iskelet(3); }
      if (tp.konu.hata) return ust(geri('#/topluluk/forum')) + '<div class="t"><span>' + esc(tp.konu.hata) + '</span></div>';
      const k = tp.konu.konu;
      return ust(geri('#/topluluk/forum'), grindAktif ? kaydetBtn('konu', k.id, k.baslik) : '<span class="alt">' + esc((FKAT.find((x) => x[0] === k.kategori) || ['', ''])[1]) + '</span>') +
        '<article class="t" style="gap:10px">' + (k.gizli ? '<span class="etiket">Gizlendi (şikâyet)</span>' : '') + '<div class="satir" style="align-items:flex-start"><h1 style="font-size:26px;font-weight:900;letter-spacing:-.03em;line-height:1.1">' + esc(k.baslik) + '</h1><div class="tp-menu-kap">' + menuDugme('konu', k.id, k.yazarId, k.benim) + '</div></div><span class="ik"><a class="kisi-bag" href="#/kisi/' + encodeURIComponent(k.yazarId || '') + '">' + esc(k.yazar) + isimEk(k.yrz) + '</a> · ' + zamanOnce(k.zaman) + '</span><p style="white-space:pre-wrap;line-height:1.55">' + esc(k.metin) + '</p></article>' +
        tp.konu.cevaplar.map((c) => '<div class="t tp-cevap"><div class="satir"><span class="ik"><b style="color:var(--murekkep)"><a class="kisi-bag" href="#/kisi/' + encodeURIComponent(c.yazarId || '') + '">' + esc(c.yazar) + isimEk(c.yrz) + '</a></b> · ' + zamanOnce(c.zaman) + (c.gizli ? ' · gizli' : '') + '</span><div class="tp-menu-kap">' + menuDugme('cevap', c.id, c.yazarId, c.benim) + '</div></div><p style="white-space:pre-wrap;line-height:1.5">' + esc(c.metin) + '</p></div>').join('') +
        '<form data-form="tp-cevap" class="koc-yaz" novalidate><label class="gizli" for="tpCevap">Cevabın</label><textarea id="tpCevap" name="metin" rows="1" maxlength="3000" placeholder="Cevap yaz"></textarea><button class="btn ana" type="submit" aria-label="Gönder">' + IK.ok + '</button></form>';
    }
    if (alt === 'meydan-yeni') return ust(geri('#/topluluk/meydan'), '<span class="alt">Meydan okuma</span>') + '<h1 class="baslik">Meydan oku<span class="nokta">.</span></h1>' +
      '<form data-form="tp-meydan" class="izgara" novalidate><label class="t genis alan"><span>Adı</span><input name="ad" maxlength="60" required placeholder="Kasımda 12 antrenman" style="font-size:20px"></label>' +
      '<div class="t genis"><span class="k">Ne yarışıyoruz?</span><div class="haplar">' + MTUR.filter((x) => x[0] !== 'seri').map((x, i) => '<button type="button" class="hap" data-act="hap" data-grup="mtur" data-deger="' + x[0] + '" aria-pressed="' + (i === 0) + '">' + x[1] + '</button>').join('') + '</div></div>' +
      '<label class="t alan"><span>Hedef</span><input name="hedef" inputmode="numeric" placeholder="12" style="font-size:22px"></label><label class="t alan"><span>Süre, gün</span><input name="gun" inputmode="numeric" placeholder="30" style="font-size:22px"></label>' +
      '<button class="btn ana buyuk-btn genis" type="submit">Oluştur, kodu paylaş' + IK.ok + '</button></form>';
    if (alt === 'meydan' && id) {
      if (!tp.meydan || tp.meydanId !== id) { tp.meydan = null; tpYukle('meydan', id); return ust(geri('#/topluluk/meydan')) + iskelet(3); }
      if (tp.meydan.hata) return ust(geri('#/topluluk/meydan')) + '<div class="t"><span>' + esc(tp.meydan.hata) + '</span></div>';
      const md = tp.meydan.meydan; const tur = MTUR.find((x) => x[0] === md.tur) || ['', md.turAd, ''];
      return ust(geri('#/topluluk/meydan'), '<span class="alt">Kod ' + esc(md.kod) + '</span>') + '<h1 class="baslik">' + esc(md.ad) + '<span class="nokta">.</span></h1>' +
        '<div class="t kobalt" style="gap:4px"><span class="k">' + esc(tur[1]) + ' · hedef ' + md.hedef + ' ' + tur[2] + '</span><span style="opacity:.85">' + esc(md.baslangic) + ' – ' + esc(md.bitis) + ' · ilerlemen kendi kayıtlarından otomatik hesaplanır</span><div class="satir" style="gap:8px;justify-content:flex-start;margin-top:6px"><button class="btn beyaz" data-act="tp-meydan-paylas" data-kod="' + esc(md.kod) + '" data-ad="' + esc(md.ad) + '" style="min-height:40px">Arkadaşını davet et</button></div></div>' +
        '<div class="t" style="padding:8px 16px"><span class="k" style="padding-top:6px">Sıralama</span>' + tp.meydan.sira.map((x, i) => '<div class="tp-sira' + (x.ben ? ' ben' : '') + '"><span class="num">' + (i + 1) + '</span><b>' + esc(x.ad) + (x.ben ? ' (sen)' : '') + '</b><div class="cubuk"><span style="width:' + yuzde(x.ilerleme, md.hedef) + '%"></span></div><span class="num">' + sayi(x.ilerleme, 1) + '</span></div>').join('') + '</div>' +
        '<button class="metin-btn" data-act="tp-meydan-ayril" style="align-self:center;color:var(--ikincil)">Meydan okumadan ayrıl</button>';
    }
    if (alt === 'meydan') {
      if (!tp.meydanlar) { tpYukle('meydanlar'); }
      return ust(logo, '<span class="alt">Topluluk</span>') + '<h1 class="baslik">Topluluk<span class="nokta">.</span></h1>' + sekmeler +
        '<form data-form="tp-katil" class="t" novalidate style="flex-direction:row;gap:8px;align-items:center"><input name="kod" maxlength="6" placeholder="Davet kodu" aria-label="Meydan okuma davet kodu" style="flex:1;min-width:0;border:0;background:var(--zemin);border-radius:14px;min-height:46px;padding:0 12px;font-size:17px;font-weight:800;letter-spacing:.1em;text-transform:uppercase"><button class="btn siyah" type="submit" style="min-height:46px">Katıl</button></form>' +
        '<a class="btn ana buyuk-btn" href="#/topluluk/meydan-yeni">Meydan okuma oluştur' + IK.ok + '</a>' +
        (!tp.meydanlar ? iskelet(3) : tp.meydanlar.length ? tp.meydanlar.map((x) => '<a class="t" href="#/topluluk/meydan/' + x.id + '" style="gap:4px"><div class="satir"><b style="font-size:17px">' + esc(x.ad) + '</b><span class="etiket">' + x.kisi + ' kişi</span></div><span class="ik">' + esc(x.turAd) + ' · ' + sayi(x.ilerleme, 1) + ' / ' + x.hedef + ' · bitiş ' + esc(x.bitis) + '</span><div class="cubuk"><span style="width:' + yuzde(x.ilerleme, x.hedef) + '%"></span></div></a>').join('') : '<div class="t bos"><b>Henüz bir meydan okumada değilsin.</b><span class="ik">Bir tane oluştur ya da arkadaşının kodunu yaz.</span></div>');
    }
    // forum listesi
    if (!tp.liste) tpYukle('forum');
    return ust(logo, '<span class="alt">Topluluk</span>') + '<h1 class="baslik">Topluluk<span class="nokta">.</span></h1>' + sekmeler +
      '<div class="yatay">' + [['', 'Hepsi']].concat(FKAT).map((k) => '<button class="hap" data-act="tp-kat" data-deger="' + k[0] + '" aria-pressed="' + (tp.kat === k[0]) + '">' + k[1] + '</button>').join('') + '</div>' +
      '<a class="btn ana buyuk-btn" href="#/topluluk/yeni">Konu aç' + IK.ok + '</a>' +
      (!tp.liste ? iskelet(3) : tp.liste.length ? tp.liste.map((x) => '<a class="t tp-konu" href="#/topluluk/konu/' + x.id + '"><span class="ik">' + esc((FKAT.find((k) => k[0] === x.kategori) || ['', ''])[1]) + ' · ' + esc(x.yazar) + isimEk(x.yrz) + ' · ' + zamanOnce(x.son) + '</span><b>' + esc(x.baslik) + '</b><span class="ik" style="color:var(--ikincil)">' + esc(x.ozet) + '</span><span class="etiket">' + x.cevap + ' cevap</span></a>').join('') : '<div class="t bos"><b>İlk konuyu sen aç.</b><span class="ik">Soru sor, ilerlemeni paylaş, motivasyon ver.</span></div>');
  }
  function mesajAkis() {
    const L = tp.mesaj.liste; const sonBen = L.map((x) => x.ben).lastIndexOf(true);
    return L.length ? L.map((x, i) => '<div class="koc-balon ' + (x.ben ? 'ben' : 'koc') + '"' + (x.ben ? '' : ' data-mid="' + x.id + '"') + '>' + esc(x.metin).replace(/\n/g, '<br>').replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">bağlantıyı aç</a>') + '<span class="mesaj-zaman">' + zamanOnce(x.zaman) + (x.ben && i === sonBen ? (x.okundu ? ' · Görüldü' : ' · Gönderildi') : '') + '</span></div>').join('') : bosEkran('Henüz mesaj yok', tp.mesaj.karsi && tp.mesaj.karsi.hoca ? 'İlk mesajı sen yaz. Sorun, ağrın, sorduğun her şey burada kalır.' : 'İlk mesajı sen yaz.');
  }
  // açık yazışmayı 5 sn'de bir sessizce yeniler; yazılan metne dokunmaz
  let mesajZaman = null;
  function mesajIzle() {
    clearInterval(mesajZaman);
    mesajZaman = setInterval(async () => {
      if (location.hash.indexOf('#/mesaj/') !== 0) { clearInterval(mesajZaman); mesajZaman = null; return; }
      if (document.hidden || !tp.mesaj || tp.mesaj.hata || tp.yuk) return;
      try {
        const id = tp.mesajId; const r = await tistek('mesaj/' + encodeURIComponent(id));
        if (!r.ok || tp.mesajId !== id || !tp.mesaj) return;
        const eski = tp.mesaj.liste; const yeni = r.j.liste;
        const fark = eski.length !== yeni.length || (yeni.length && (eski[eski.length - 1].id !== yeni[yeni.length - 1].id || eski[eski.length - 1].okundu !== yeni[yeni.length - 1].okundu));
        tp.mesaj = r.j; if (!fark) return;
        const a = document.getElementById('kocAkis'); if (!a) return;
        const altta = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160;
        a.innerHTML = mesajAkis(); if (altta) kocKaydir();
      } catch (e) { /* çevrimdışı */ }
    }, 5000);
  }
  function ekranMesaj(id) {
    if (!hesap) { location.hash = '#/'; return ''; }
    if (!tp.mesaj || tp.mesajId !== id) { tp.mesaj = null; tpYukle('mesaj', id); return ust(geri('#/mesajlar')) + iskelet(3); }
    if (tp.mesaj.hata) return ust(geri('#/mesajlar')) + '<div class="t"><span>' + esc(tp.mesaj.hata) + '</span></div>';
    const k = tp.mesaj.karsi;
    if (!mesajZaman) mesajIzle();
    const sikBtn = '<button class="ikon-btn" data-act="sik-ac" data-tur="mesaj" data-id="' + esc(id) + '" data-ad="' + esc(k.ad) + '" aria-label="Şikâyet et ya da engelle"><svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><path d="M5 21V4h11l-1.5 4L16 12H5"/></svg></button>';
    return ust(geri('#/mesajlar'), '<span class="satir" style="gap:8px">' + (k.hoca || k.arkadas ? '' : '<a class="btn cerceve kucuk" href="#/hoca/' + encodeURIComponent(id) + '" style="min-height:40px">Öğrenci sayfası</a>') + sikBtn + '</span>') +
      '<div class="mesaj-ust">' + avatar(k.ad, k.id || id, k.foto, 'orta') + '<div class="yigin" style="min-width:0"><h1 class="baslik" style="padding:0;margin:0">' + esc(k.ad) + '<span class="nokta">.</span></h1><span class="ik">' + (k.hoca ? 'Hocan' : k.arkadas ? 'Arkadaşın' : 'Öğrencin') + '</span></div></div>' +
      (k.arkadas ? '' : '<p class="ik" style="padding:0 4px">' + (k.hoca ? 'Form videosu için videonu Drive ya da Instagram bağlantısı olarak gönderebilirsin.' : 'Öğrencinin programına ve antrenmanlarına "Öğrenci sayfası"ndan bakabilirsin.') + '</p>') +
      '<div class="koc-akis" id="kocAkis" aria-live="polite">' + mesajAkis() + '</div>' +
      '<form data-form="tp-mesaj" class="koc-yaz" novalidate><label class="gizli" for="kocMetin">Mesajın</label><textarea id="kocMetin" name="metin" rows="1" maxlength="2000" placeholder="Mesaj yaz"></textarea><button class="btn ana" type="submit" aria-label="Gönder">' + IK.ok + '</button></form>';
  }

  /* ---------- koç (yapay zekâ) ---------- */
  let kocYuk = false; let kocAcil = false;
  const KOC_HIZLI = ['Dizimde ağrı var, antrenmana devam edeyim mi?', 'Bugün çok yorgun ve isteksizim.', 'Bu hareketi yaparken belimde zorlanma hissettim.', 'Antrenmandan önce ve sonra ne yemeliyim?'];
  // Bekleme anında yapılan işi göster: koçun o istekte gerçekten gördüğü veriler satır satır belirir.
  // Satırlar istek gövdesiyle aynı veriden türetilir; uydurma adım ya da yapay bekleme yok. (Fotoğraflı öğünde aynı kalıp: fotoAdimlar)
  const isBas = {};
  const isSayi = (n) => Number(n || 0).toLocaleString('tr-TR');
  function isKart(anahtar, baslik, satirlar, son, alt) {
    const gecen = Date.now() - (isBas[anahtar] || Date.now()); const l = satirlar.filter(Boolean);
    const gec = (i) => ' style="animation-delay:' + Math.max(0, i * 300 - gecen) + 'ms"';
    return '<div class="t foto-adim is-kart" role="status" aria-live="polite"><b class="fa-bas">' + esc(baslik) + '<span class="nokta">.</span></b><ol>' +
      l.map((x, i) => '<li class="ok"' + gec(i) + '><i aria-hidden="true"></i><span>' + esc(x) + '</span></li>').join('') +
      '<li class="su"' + gec(l.length) + '><i aria-hidden="true"></i><span>' + esc(son) + '</span></li></ol>' + (alt ? '<span class="ik">' + esc(alt) + '</span>' : '') + '</div>';
  }
  function kurKart() {
    const p = pProfil() || {}; const ekip = K.ORTAM[p.ortam] ? K.ORTAM[p.ortam].ekipman : null; const sak = p.sakatlik || [];
    const uygun = Object.keys(K.HAREKET).filter((id) => { const h = K.HAREKET[id]; return (!ekip || h.ekipman.every((e) => ekip.indexOf(e) >= 0)) && !sak.some((b) => (h.kontra || []).indexOf(b) >= 0); }).length;
    const sakAd = sak.map((b) => (K.SAKATLIK.find((x) => x[0] === b) || [b, b])[1]); const say = (o) => Object.keys(o || {}).length;
    const son4 = Object.keys(S.gunluk || {}).filter((k) => S.gunluk[k].antrenman && k >= tarihKey(new Date(Date.now() - 28 * 864e5))).length;
    const notSay = pBlok ? Math.min(10, hisler(42).length) : 0;
    return isKart('kur', pBlok ? 'Koç bloğunu planlıyor' : 'Koç programını kuruyor', [
      String(pAnlat || '').trim() ? 'Yazdığın istek' : '',
      'Profilin: ' + [HEDEF_AD[p.hedef], p.gun ? 'haftada ' + p.gun + ' gün' : '', K.ORTAM[p.ortam] ? K.ORTAM[p.ortam].ad.toLocaleLowerCase('tr') : ''].filter(Boolean).join(', '),
      sakAd.length ? 'Hassas bölgelerin: ' + sakAd.join(', ').toLocaleLowerCase('tr') : '',
      (ekip ? 'Ekipmanına uyan ' : 'Kütüphanedeki ') + uygun + ' hareket',
      pBlok && say(S.rekor) ? 'Rekorların: ' + Math.min(20, say(S.rekor)) + ' hareket' : '',
      pBlok && son4 ? 'Son 4 hafta: ' + son4 + ' antrenman' : '',
      notSay ? 'Antrenman sonu notların: ' + notSay : ''
    ], pBlok ? pBlok + ' haftalık plan yazılıyor' : 'Program yazılıyor');
  }
  function bpKart() {
    const h = S.hedef || {}; const t = bpTaslak || {};
    const dunyaDa = !/^tr/i.test(navigator.language || 'tr') || /pasta|sushi|burrito|taco|curry|köri|ramen|meksika|italyan|japon|hint/i.test(t.not || '');
    const yemek = D.YEMEK.filter((y) => dunyaDa || y.kat !== 'dunya').length;
    return isKart('bp', 'Koç beslenme programını yazıyor', [
      h.kcal ? 'Hedefin: ' + isSayi(h.kcal) + ' kcal, ' + isSayi(h.protein) + ' g protein' : '',
      (t.gun || 3) + ' gün, günde ' + (t.ogun || 4) + ' öğün',
      String(t.not || '').trim() ? 'Yazdığın tercihler' : '',
      'Besin listesi: ' + isSayi(yemek) + ' yemek'
    ], 'Öğünler yazılıyor', '20 saniye kadar sürer.');
  }
  function kocBakis() {
    const b = kocBaglam(); const l = [];
    if (b.program.length) l.push('programın');
    if (b.son_antrenmanlar.length) l.push('son ' + b.son_antrenmanlar.length + ' antrenmanın');
    if (b.antrenman_sonu_notlari.length) l.push(b.antrenman_sonu_notlari.length + ' antrenman notun');
    if (b.bugun.yenen_kcal) l.push('bugün yediğin ' + isSayi(b.bugun.yenen_kcal) + ' kcal');
    if ((b.profil.sakatlik || []).length) l.push('hassas bölgelerin');
    if (b.takviyeler.length) l.push('takviyelerin');
    return 'Koç şunlara bakıyor: ' + (l.length ? 'profilin, ' + l.join(', ') : 'profilin ve hedefin') + '.';
  }
  function oneriBakis() {
    const g = gun(); const tp = toplam(g.ogun); const h = S.hedef || {};
    const kk = Math.round((h.kcal || 0) - tp.k); const kp = Math.round((h.protein || 0) - tp.p);
    return OGUN_AD[ogunTuru()] + ' için bakıyor: ' + (kk > 0 ? 'kalan ' + isSayi(kk) + ' kcal' : 'kalori hedefin doldu') + (kp > 0 ? ', ' + isSayi(kp) + ' g protein' : '') + (g.ogun.length ? '; bugünkü ' + g.ogun.length + ' kayıt' : '') + '.';
  }
  function kocBaglam() {
    const p = S.profil || {};
    const son = Object.keys(S.gunluk).sort().reverse().filter((k) => S.gunluk[k].antrenman).slice(0, 5).map((k) => ({ tarih: k, ad: S.gunluk[k].antrenman.ad, set: S.gunluk[k].antrenman.set, dk: S.gunluk[k].antrenman.dk }));
    const bugun = S.gunluk[tarihKey()]; const tp = bugun ? toplam(fsHaric(bugun.ogun)) : null; // FatSecret verisi koça verilmez
    return {
      profil: { ad: p.ad, cinsiyet: p.cinsiyet === 'k' ? 'kadın' : 'erkek', yas: p.yas, boy: p.boy, kilo: S.kilo.length ? S.kilo[S.kilo.length - 1].kg : p.kilo, hedef: p.hedef, deneyim: p.deneyim, spor: p.spor, ortam: p.ortam, sakatlik: (p.sakatlik || []).map((b) => (K.SAKATLIK.find((x) => x[0] === b) || [b, b])[1]) },
      hedefler: S.hedef ? { kcal: S.hedef.kcal, protein: S.hedef.protein } : null,
      bugun: { tarih: tarihYazi(), yenen_kcal: tp ? Math.round(tp.k) : 0, antrenman_suruyor: !!S.seans },
      program: S.program ? S.program.gunler.map((g) => GUN_AD[g.hafta] + ' · ' + g.ad + ': ' + g.hareketler.map((x) => (D.HAREKET[x.id] || { ad: x.id }).ad + ' ' + (+x.set || 0) + 'x' + x.tekrar).join(', ')) : [],
      son_antrenmanlar: son,
      antrenman_sonu_notlari: hisler(30).slice(0, 6).map((x) => ({ tarih: x.tarih, ad: x.ad, zorluk: x.zorluk ? ZORLUK[x.zorluk - 1] : '', iyi_hissettigi: x.iyi, agri: x.agri, not: x.not })),
      takviyeler: (S.takviye || []).map((x) => x.ad + (x.doz ? ' ' + x.doz : ''))
    };
  }
  const KOCLAR = [
    ['kararli', 'Arnold', 'Kararlı ve motive edici', 'Büyük hedef koydurur, disiplini ve istikrarı öne çıkarır.'],
    ['kuzey', 'Ronnie', 'Enerjik ve coşkulu', 'Gaz verir, şakalaşır, her seti kutlar; bilgi yine net.'],
    ['ece', 'Chris', 'Sakin ve destekleyici', 'Sabırlı, küçük adımları takdir eder, sakatlıkta temkinli.'],
    ['atlas', 'Jay', 'Bilimsel', 'Nedenini anlatır, set, tekrar ve sayılarla konuşur.'],
    ['demir', 'Dorian', 'Sert ve net', 'Lafı dolandırmaz, bahaneye yer vermez, seni zorlar.']
  ];
  (function () { const eski = { Demir: 'Dorian', Ece: 'Chris', Atlas: 'Jay', Kuzey: 'Ronnie' }; if (S.kocSec && eski[S.kocSec.ad]) S.kocSec.ad = eski[S.kocSec.ad]; })();
  let kocSecAcik = false; let kocTaslak = null;
  const kocAdi = () => (S.kocSec ? S.kocSec.ad : 'Koç');
  // koçun adıyla Türkçe ekler: Arnold'a, Ronnie'nin; koç seçilmediyse Koça, Koçun
  function sonUnlu(ad) { const m = String(ad).toLocaleLowerCase('tr').match(/[aeıioöuü](?=[^aeıioöuü]*$)/); return m ? m[0] : 'e'; }
  const unluBiter = (ad) => /[aeıioöuü]$/i.test(ad);
  function adaYonelme(ad) { if (!S.kocSec) return 'Koça'; const u = sonUnlu(ad); return ad + "'" + (unluBiter(ad) ? 'y' : '') + ('aıou'.indexOf(u) >= 0 ? 'a' : 'e'); }
  function adIlgi(ad) { if (!S.kocSec) return 'Koçun'; const u = sonUnlu(ad); const e = 'aı'.indexOf(u) >= 0 ? 'ın' : 'ou'.indexOf(u) >= 0 ? 'un' : 'öü'.indexOf(u) >= 0 ? 'ün' : 'in'; return ad + "'" + (unluBiter(ad) ? 'n' : '') + e; }
  function kocSecici() {
    const t = kocTaslak || S.kocSec || { tarz: 'kararli', ad: 'Arnold' };
    return '<div class="t genis koc-sec" style="gap:12px"><span class="k">Koçunu seç</span>' +
      '<div class="koc-liste">' + KOCLAR.map((k) => '<button type="button" class="koc-kart" data-act="koc-tarz" data-tarz="' + k[0] + '" aria-pressed="' + (t.tarz === k[0]) + '"><b>' + k[1] + '</b><span class="koc-tarz">' + k[2] + '</span><span class="ik">' + k[3] + '</span></button>').join('') + '</div>' +
      '<label class="mini koc-ad"><span>İstersen kendi koyduğun bir isim</span><input id="kocAd" maxlength="20" value="' + esc(t.ad) + '" placeholder="Koçunun adı" autocomplete="off"></label>' +
      '<button class="btn ana" data-act="koc-kaydet">Bu koçla devam et' + IK.ok + '</button></div>';
  }
  // Premium ekranı (Batu'nun seçimi, 4 Aralık 2026: açık zemin, Aylık / Yıllık geçişli tek fiyat kutusu).
  // Satın alma mağaza sürümüyle bağlanır; o güne kadar ekran hiçbir yerden bağlı değil (#/premium). Android'de gizli kalır.
  // Fiyat ve içerik: claude/comeback-fiyatlandirma.md. Önce aylık plan; yıllıkta 7 gün ücretsiz deneme.
  // Siyah sahne yok; yapay aciliyet, geri sayım, sahte indirim yok.
  const PR_PLAN = { ay: { ad: 'Aylık', fiyat: '₺199,99', alt: 'Her ay yenilenir.', tus: 'Premium’a geç' }, yil: { ad: 'Yıllık', fiyat: '₺1.199,99', alt: 'Ayda ₺99,99. İlk 7 gün ücretsiz.', tus: '7 gün ücretsiz başla' } };
  const PR_SATIR = [['Otomatik ilerleme', 'Yükün zamanı gelince kendiliğinden artar.'], ['Uyarlanan kalori', 'Hedefin her hafta tartına göre yenilenir.'], ['Haftalık koç raporu', 'Ne iyi gitti, gelecek hafta ne değişiyor.'], ['Grup, mesaj, yorum', 'Grind’de konuşursun.']];
  // Premium durumu: şimdilik yalnız yöneticinin hediye ettiği (sunucu: kullanicilar.premium_bitis). Mağaza satın alması gelince buraya eklenir.
  const premiumMu = () => !!(hesap && hesap.premium);
  const premiumTarih = (z) => new Date(z).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  const premiumAlt = () => (hesap && hesap.premium ? (hesap.premium.bitis ? premiumTarih(hesap.premium.bitis) + ' tarihine kadar' : 'Süresiz') : '');
  // ---------- Nokta: yetiştirme (6 Aralık 2026; şimdilik yönetici ve deneme açanlarda: esIzin) ----------
  // Ayrıntı ve kararlar: proje belgesi claude/comeback-nokta-yoldas.md. Kazanılan kıyafet ve mekânın koşulu rozetlerle aynı.
  const NK_YOL = 'nokta/4/';
  const NK_HEX = { grafit: 0x26262B, beyaz: 0xF6F5F0, kum: 0xD8CDBA, tas: 0x8C8A84, gece: 0x1E2342, zeytin: 0x5C6946, bordo: 0x6A2231, buz: 0xC9DAEA, kiremit: 0xB0533A };
  const NK_AD = { kobalt: 'Kobalt', grafit: 'Grafit', beyaz: 'Beyaz', kum: 'Kum', tas: 'Taş', gece: 'Gece', zeytin: 'Zeytin', bordo: 'Bordo', buz: 'Buz', kiremit: 'Kiremit' };
  const NK_TEN = [['kobalt', '#2E4BFF', 0x2E4BFF], ['beyaz', '#F2F1EC', 0xF2F1EC], ['grafit', '#34343A', 0x34343A], ['buz', '#D2E1EF', 0xD2E1EF], ['gece', '#232850', 0x232850], ['zeytin', '#6A7852', 0x6A7852], ['bordo', '#7A2838', 0x7A2838], ['kiremit', '#BE5E43', 0xBE5E43]];
  const NK_KRENK = ['grafit', 'beyaz', 'kum', 'tas', 'gece', 'zeytin', 'bordo', 'buz', 'kiremit'];
  const NK_KOSUL = { hafta: 'İlk tam hafta', a10: '10 antrenman', a25: '25 antrenman', h4: '4 hafta üst üste', donus: 'Uzun aradan sonra dönüş', r1: 'İlk rekor', grup: 'Bir Grup’a katıl', beslenme: '7 gün öğün yaz', premium: 'Premium', su4: '4 hafta su hedefi', tk8: '8 hafta takviye' };
  // [id, ad, koşul ('' açık · rozet id · 'grup' · 'premium'), kıyafet; açık takımlarda renk seçilen tondan]
  const NK_KIY = [
    ['o01', 'Sade', '', {}], ['o02', 'Şort', '', { alt: 'sort', r: 1 }], ['o03', 'Antrenman', '', { ust: 'atlet', alt: 'sort', r: 1 }], ['o04', 'Tişört', '', { ust: 'tisort', alt: 'sort', logo: true, r: 1 }], ['o05', 'Eşofman', '', { ust: 'uzunkol', alt: 'uzun', logo: true, r: 1 }],
    ['o06', 'Alın bandı', 'hafta', 'bant'], ['o07', 'Kemer', 'a10', { ust: 'atlet', alt: 'kisaTayt', kemer: 2827810, bileklik: 16184816 }], ['o08', 'Boks', 'a25', { alt: 'sort', altRenk: 16184816, eldiven: 6955569, serit: 6955569 }],
    ['o09', 'Koşu', 'h4', { ust: 'atlet', ustRenk: 16184816, alt: 'kisaTayt', kafa: 'kep', kafaRenk: 16184816, serit: 2500139 }], ['o10', 'Dönüş ceketi', 'donus', { ust: 'uzunkol', ustRenk: 16184816, serit: 1975106, alt: 'uzun', altRenk: 1975106, logo: true }],
    ['o11', 'Rekor', 'r1', 'rekor'], ['o12', 'Grup forması', 'grup', { ust: 'atlet', ustRenk: 1975106, alt: 'uzunSort', altRenk: 1975106, numara: '4', serit: 16184816, logo: true }],
    ['o13', 'Kış', 'premium', { ust: 'uzunkol', alt: 'uzun', kafa: 'bere', ustRenk: 14208442, altRenk: 14208442, kafaRenk: 14208442, serit: 11555642, logo: true }], ['o14', 'Gece', 'premium', { ust: 'uzunkol', alt: 'tayt', ustRenk: 1975106, altRenk: 1975106, serit: 13228778, logo: true }],
    ['o15', 'Salon', 'premium', { ust: 'crop', ustRenk: 6056262, alt: 'kisaTayt', altRenk: 2500139, kemer: 2827810 }], ['o16', 'Basket', 'premium', { ust: 'atlet', ustRenk: 6955569, alt: 'uzunSort', altRenk: 6955569, numara: '14', serit: 16184816 }],
    ['o17', 'Mobilite', 'premium', { ust: 'crop', ustRenk: 13228778, alt: 'tayt', altRenk: 9210500 }], ['o18', 'Kampüs', 'premium', { ust: 'tisort', ustRenk: 14208442, alt: 'sort', altRenk: 1975106, kafa: 'kep', kafaRenk: 1975106, logo: true }]
  ];
  const NK_MEKAN = [['studyo', 'Stüdyo', ''], ['salon', 'Salon', ''], ['ev', 'Ev', 'beslenme'], ['park', 'Park', 'a25']];
  const nkAcikMi = () => !!(S.nokta && S.nokta.acik);
  // Eşyalar rafı (Batu, 6 Aralık): [id, ad, koşul, görsel]; kazanılanlar satılmaz
  const NK_ESYA = { su: [['matara', 'Matara', '', 'matara'], ['galon', 'Galon', 'su4', 'galon'], ['cam', 'Cam şişe', 'premium', 'cam'], ['termos', 'Termos', 'premium', 'termos']],
    takviye: [['shaker', 'Shaker', '', 'shaker'], ['shakerSiyah', 'Siyah shaker', 'tk8', 'shaker-siyah'], ['vitamin', 'Hap kutusu', '', 'vitamin']] };
  const NK_ELDE = { matara: { tur: 'matara' }, galon: { tur: 'galon', renk: 0x4B60C2 }, cam: { tur: 'cam' }, termos: { tur: 'termos', renk: 0x26262B }, shaker: { tur: 'shaker' }, shakerSiyah: { tur: 'shaker', renk: 0x3A3A40 }, vitamin: { tur: 'vitamin' } };
  const nkHafta = (k) => tarihKey(haftaBasi(k + 'T12:00:00'));
  function nkSuHafta() { let h = 0; try { h = suHedef(); } catch (e) { return 0; } if (!(h > 0)) return 0; const w = {}; for (const k in S.gunluk) if ((S.gunluk[k].su || 0) >= h) { const b = nkHafta(k); w[b] = (w[b] || 0) + 1; } return Object.keys(w).filter((b) => w[b] >= 4).length; }
  function nkTkHafta() { const w = {}; for (const k in S.gunluk) { const t = S.gunluk[k].takviye; if (t && Object.keys(t).length) w[nkHafta(k)] = 1; } return Object.keys(w).length; }
  function nkEsyaVar(kosul) { if (!kosul) return true; if (kosul === 'premium') return premiumMu(); if (kosul === 'su4') return nkSuHafta() >= 4; if (kosul === 'tk8') return nkTkHafta() >= 8; return false; }
  function nkEsyaSec(raf) { const e = (S.nokta && S.nokta.esya) || {}; const x = NK_ESYA[raf].find((q) => q[0] === e[raf]); return x && nkEsyaVar(x[2]) ? x[0] : NK_ESYA[raf][0][0]; }
  // Tanışma bir kez sorulur: kurulum bitince ya da antrenman bitince işaretlenir, Bugün'e ilk dönüşte alt sayfa açılır
  function nkTanisIste() { const n = S.nokta || {}; if (n.soruldu || n.acik != null) return; S.nkTanis = 1; }
  // Anlar: su, öğün, takviye kaydında Nokta da yapar (yalnız yetiştirenlerde, Nokta'nın sayfasından kapatılır). Altta küçük kart, 2,8 saniye.
  let nkAnZ = 0;
  function nkAnKapat() { clearTimeout(nkAnZ); const e = document.getElementById('nkAn'); if (!e) return; e.classList.add('cik'); setTimeout(() => e.remove(), azHareket ? 0 : 260); }
  function nkAn(nk, elde) {
    if (!nkAcikMi() || S.nokta.anlar === false) return;
    const st = Object.assign({}, nkStil() || {}, elde ? { elde } : {}, { seffaf: true });
    setTimeout(() => {
      const eski = document.getElementById('nkAn'); if (eski) eski.remove(); clearTimeout(nkAnZ); noktaYukle();
      document.body.insertAdjacentHTML('beforeend', '<div id="nkAn" class="nk-an" role="status"><figure class="hg nk" data-nk="' + nk + '" data-nk-ifade="mutlu" data-nk-stil="' + esc(JSON.stringify(st)) + '" aria-label="' + esc((S.nokta.ad || 'Nokta') + ' de yaptı') + '"></figure><button class="nk-an-x" type="button" aria-label="Kapat">' + IK.kapat + '</button></div>');
      document.querySelector('#nkAn .nk-an-x').addEventListener('click', nkAnKapat); nkAnZ = setTimeout(nkAnKapat, 2800);
    }, 90);
  }
  const nkAnSu = () => nkAn('ic', NK_ELDE[nkEsyaSec('su')]);
  function nkAnOgun(l, tur) {
    const ad = (l || []).map((o) => o.ad || '').join(' · ');
    if (/kahve|(^|[\s,·(])çay|espresso|latte|americano|cappuccino|macchiato|mocha|matcha/i.test(ad)) return nkAn('ic', { tur: 'fincan' });
    if (tur === 'ara') return nkAn('ic', { tur: 'elma' });
    nkAn('kase');
  }
  function nkAnTakviye(t) {
    const m = ((t && t.ad) || '') + ' ' + ((t && t.doz) || ''), sec = nkEsyaSec('takviye');
    const toz = /whey|protein|izolat|kazein|casein|kreatin|creatine|bcaa|eaa|glutamin|gainer|ölçek|olcek|scoop|toz|\d\s*g\b/i.test(m);
    const kapsul = /kapsül|kapsul|tablet|softgel|hap\b|damla|omega|vitamin|magnezyum|çinko|cinko|demir|multivit|\bd3\b|b12|biotin|probiyotik/i.test(m);
    nkAn('shaker', sec === 'vitamin' || (kapsul && !toz) ? NK_ELDE.vitamin : NK_ELDE[sec]);
  }
  function nkBugunKart() {
    if (!nkAcikMi()) return ''; const hb = haftaBasi(), y = haftaYapilan(hb), h = haftaHedefi(hb); noktaYukle();
    // Batu (7 Aralık): yatay çubuk yerine küçük kare; Nokta odasında. 20:16: "seviyesi kocaman yazıyor, nokta gözükmüyor" → ad ve seviye sol üstte küçük cam hapta, Nokta bütün görünür. Yanında haftanın kartı.
    // 8 Aralık ("nokta boş durmasın"): Nokta kartta durmaz; salonda hareket yapar, su içer, yürür (nokta/4/sahne.js yönetmen). Ayakta ve zıplarken bütün görünsün diye kırpma daha geniş.
    const st = esc(JSON.stringify(Object.assign({}, nkStil() || {}, { foto: { kirp: [0.5, 0.53, 1.3] } })));
    return '<a class="t nk-bugun nk-kare" href="#/nokta" aria-label="' + esc(S.nokta.ad || 'Nokta') + ', seviye ' + nkSeviye() + '"><figure class="hg nk nk-oda nk-kare-oda" data-nk="otur" data-nk-yonet="kart" data-nk-mekan="' + esc(S.nokta.mekan || 'salon') + '" data-nk-ifade="mutlu" data-nk-stil="' + st + '"' + nkEsyaAttr() + ' aria-hidden="true"></figure>' +
      '<span class="nk-cam" data-cam-kart="1"><span class="nk-cam-y">' + esc(S.nokta.ad || 'Nokta') + ' · <b class="num">Sv. ' + nkSeviye() + '</b></span></span></a>' +
      haftaKutu(false);
  }
  function nkKazanildi(kosul, rz) {
    if (!kosul) return true; if (kosul === 'premium') return premiumMu();
    if (kosul === 'grup') return !!((sos.gruplar && sos.gruplar.length) || sos.grupId || (S.nokta && S.nokta.grup));
    const r = (rz || rozetDurum()).find((x) => x.id === kosul); return !!(r && r.var);
  }
  function nkStil() {
    if (!nkAcikMi()) return null; const n = S.nokta; const k = NK_KIY.find((x) => x[0] === n.kiy) || NK_KIY[2];
    let kiy = k[3]; if (kiy && typeof kiy === 'object') { kiy = Object.assign({}, kiy); if (kiy.r) { const h = NK_HEX[n.krenk] || NK_HEX.grafit; if (kiy.ust) kiy.ustRenk = h; if (kiy.alt) kiy.altRenk = h; } delete kiy.r; }
    const st = { kiyafet: kiy };
    if (n.ten && n.ten !== 'kobalt') { st.ten = n.ten; if (!n.kafaKobalt) { const t = NK_TEN.find((x) => x[0] === n.ten); if (t) st.kafaRenk = t[2]; } }
    return st;
  }
  const nkStilAttr = () => { const st = nkStil(); return st ? ' data-nk-stil="' + esc(JSON.stringify(st)) + '"' : ''; };
  // Nokta'nın salonu (8 Aralık): yönetmen molada kendi seçtiği su ve takviye eşyasını eline alır
  const nkEsyaAttr = () => (nkAcikMi() ? ' data-nk-esya="' + esc(JSON.stringify({ su: NK_ELDE[nkEsyaSec('su')] || null, takviye: NK_ELDE[nkEsyaSec('takviye')] || null })) + '"' : '');
  function nkSeviye() {
    const g = Object.keys(S.gunluk || {}).filter((k) => S.gunluk[k].antrenman).sort(); if (!g.length) return 1;
    const b = haftaBasi(g[0] + 'T12:00:00'), bu = haftaBasi(); let n = 0;
    for (let i = 0; i < 400 && b <= bu; i++) { if (haftaYapilan(b) >= haftaHedefi(b)) n++; b.setDate(b.getDate() + 7); }
    return n + 1;
  }
  const nkSahne = (oda) => (noktaYukle(), '') + '<figure class="hg nk nk-oda" data-nk="yasam" data-nk-yonet="oda" data-nk-mekan="' + esc(oda) + '" data-nk-ifade="mutlu"' + nkStilAttr() + nkEsyaAttr() + ' aria-label="Nokta odasında"></figure>';
  function ekranNokta() {
    const n = S.nokta || {}; const bas = ust(geri('#/menu/uygulama'), '<span class="alt">Nokta</span>');
    if (!n.acik) return bas + '<h1 class="baslik">Bu Nokta<span class="nokta">.</span></h1>' +
      '<div class="nk">' + nkSahne('studyo') +
      '<p class="nk-p">Hareketleri sana o gösterir. İstersen onu yetiştirirsin: antrenman yaptıkça seviyesi artar, kıyafet ve mekân kazanırsın; rengini ve adını sen seçersin.</p>' +
      '<div class="nk-iki"><button class="btn cerceve" data-act="nk-ac">Yetiştir</button><button class="btn cerceve" data-act="nk-hayir">Şimdilik değil</button></div></div>';
    const rz = rozetDurum(), pr = premiumMu(), sv = nkSeviye(), hb = haftaBasi(), y = haftaYapilan(hb), h = haftaHedefi(hb);
    const kilit = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
    const dolap = NK_KIY.map((k) => { const var_ = nkKazanildi(k[2], rz), sec = (n.kiy || 'o03') === k[0];
      return '<button class="nk-tile" data-act="nk-kiy" data-k="' + k[0] + '" aria-pressed="' + sec + '"' + (var_ ? '' : ' aria-disabled="true"') + '><img src="' + NK_YOL + 'g/' + k[0] + '.webp" alt="" loading="lazy" decoding="async">' +
        '<b>' + esc(k[1]) + '</b><span class="ik">' + (var_ ? (k[2] === 'premium' ? 'Premium' : k[2] ? 'Kazanıldı' : 'Açık') : esc(NK_KOSUL[k[2]] || '')) + '</span>' + (var_ ? '' : '<i class="nk-kilit">' + kilit + '</i>') + '</button>'; }).join('');
    const ten = NK_TEN.map((t, i) => { const ac = i < 3 || pr; return '<button class="nk-renk" data-act="nk-ten" data-t="' + t[0] + '" style="background:' + t[1] + '" aria-label="' + NK_AD[t[0]] + (ac ? '' : ', Premium') + '" aria-pressed="' + ((n.ten || 'kobalt') === t[0]) + '"' + (ac ? '' : ' aria-disabled="true"') + '></button>'; }).join('');
    const kr = NK_KRENK.map((t, i) => { const ac = i < 3 || pr; return '<button class="nk-renk" data-act="nk-krenk" data-t="' + t + '" style="background:#' + NK_HEX[t].toString(16).padStart(6, '0') + '" aria-label="' + NK_AD[t] + (ac ? '' : ', Premium') + '" aria-pressed="' + ((n.krenk || 'grafit') === t) + '"' + (ac ? '' : ' aria-disabled="true"') + '></button>'; }).join('');
    const mk = NK_MEKAN.map((m) => { const var_ = nkKazanildi(m[2], rz); return '<button class="nk-mk" data-act="nk-mekan" data-m="' + m[0] + '" aria-pressed="' + ((n.mekan || 'salon') === m[0]) + '"' + (var_ ? '' : ' aria-disabled="true"') + '><img src="' + NK_YOL + 'g/m_' + m[0] + '.webp" alt="" loading="lazy" decoding="async"><b>' + m[1] + '</b><span class="ik">' + (var_ ? (m[2] ? 'Kazanıldı' : 'Açık') : esc(NK_KOSUL[m[2]])) + '</span></button>'; }).join('');
    return bas + '<h1 class="baslik">' + esc(n.ad || 'Nokta') + '<span class="nokta">.</span></h1>' +
      '<div class="nk">' + nkSahne(n.mekan || 'salon') +
      '<div class="t genis nk-sv"><div class="satir"><span class="k">Seviye ' + sv + '</span><span class="ik num">Bu hafta ' + y + ' / ' + h + '</span></div><div class="nk-cubuk"><i style="width:' + Math.min(100, Math.round(y / Math.max(1, h) * 100)) + '%"></i></div><span class="ik">Her haftalık hedef seviyeyi bir artırır. Seviye düşmez.</span></div>' +
      '<h2 class="nk-bas">Dolap<span class="nokta">.</span></h2><div class="nk-dolap">' + dolap + '</div>' +
      '<h2 class="nk-bas">Eşyalar<span class="nokta">.</span></h2>' + ['su', 'takviye'].map((raf) => '<span class="k nk-raf-ad">' + (raf === 'su' ? 'Su' : 'Takviye') + '</span><div class="nk-dolap nk-raf">' + NK_ESYA[raf].map((e) => { const var_ = nkEsyaVar(e[2]), sec = nkEsyaSec(raf) === e[0];
        return '<button class="nk-tile nk-esya" data-act="nk-esya" data-r="' + raf + '" data-e="' + e[0] + '" aria-pressed="' + sec + '"' + (var_ ? '' : ' aria-disabled="true"') + '><img src="' + NK_YOL + 'g/e_' + e[3] + '.webp" alt="" loading="lazy" decoding="async">' +
          '<b>' + esc(e[1]) + '</b><span class="ik">' + (var_ ? (e[2] === 'premium' ? 'Premium' : e[2] ? 'Kazanıldı' : 'Açık') : esc(NK_KOSUL[e[2]] || '')) + '</span>' + (var_ ? '' : '<i class="nk-kilit">' + kilit + '</i>') + '</button>'; }).join('') + '</div>').join('') +
      '<div class="t genis nk-blok"><button class="nk-anahtar" data-act="nk-anlar" aria-pressed="' + (n.anlar !== false) + '"><span>Nokta anları</span><i></i></button><span class="ik">Su, öğün ya da takviye yazınca Nokta da yapar: içer, yer, shaker’ını sallar. Altta birkaç saniye görünür.</span></div>' +
      '<h2 class="nk-bas">Renk<span class="nokta">.</span></h2><div class="t genis nk-blok"><span class="k">Nokta</span><div class="nk-renkler">' + ten + '</div>' +
        '<button class="nk-anahtar" data-act="nk-kafa" aria-pressed="' + (n.kafaKobalt !== false) + '"><span>Kafa kobalt kalsın</span><i></i></button>' +
        '<span class="k">Kıyafet</span><div class="nk-renkler">' + kr + '</div><span class="ik">Açık takımlara uygulanır. İlk üç ton açık, hepsi Premium’da.</span></div>' +
      '<h2 class="nk-bas">Mekân<span class="nokta">.</span></h2><div class="nk-mekan">' + mk + '</div>' +
      '<h2 class="nk-bas">Adı<span class="nokta">.</span></h2><div class="t genis nk-blok"><label class="k" for="nk-ad">Ad</label><div class="nk-ad"><input id="nk-ad" maxlength="16" autocomplete="off" value="' + esc(n.ad || 'Nokta') + '"><button class="btn cerceve" data-act="nk-ad">Kaydet</button></div><span class="ik">2–16 harf.</span></div>' +
      '<button class="metin-btn kucuk-metin nk-kapat" data-act="nk-kapat">Yetiştirmeyi kapat</button><p class="ik nk-not">Kapatınca hiçbir şey silinmez; Nokta hareketleri yine gösterir.</p></div>';
  }
  function ekranPremium() {
    const p = PR_PLAN[prPlan] || PR_PLAN.ay;
    if (premiumMu()) return '<div class="pr">' + ust(geri('#/')) + '<span class="pr-etiket">COMEBACK<span class="nokta">.</span> Premium</span><h1 class="pr-baslik">Premium’dasın<span class="nokta">.</span></h1>' +
      '<p class="pr-not" style="text-align:left;margin:0 0 18px">Hediye üyelik · ' + esc(premiumAlt()) + '. Ödeme yok, iptal edilecek bir şey yok.</p>' +
      '<ul class="pr-liste">' + PR_SATIR.map((x) => '<li>' + IK.tik + '<span><b>' + x[0] + '.</b>' + x[1] + '</span></li>').join('') + '</ul></div>';
    return '<div class="pr">' + ust(geri('#/')) + '<span class="pr-etiket">COMEBACK<span class="nokta">.</span> Premium</span><h1 class="pr-baslik">İlerlemen durmasın<span class="nokta">.</span></h1>' +
      '<ul class="pr-liste">' + PR_SATIR.map((x) => '<li>' + IK.tik + '<span><b>' + x[0] + '.</b>' + x[1] + '</span></li>').join('') + '</ul>' +
      '<div class="pr-tek"><div class="pr-seg" role="radiogroup" aria-label="Plan" style="--i:' + (prPlan === 'yil' ? 1 : 0) + '">' + ['ay', 'yil'].map((k) => '<button data-act="pr-plan" data-p="' + k + '" role="radio" aria-checked="' + (prPlan === k) + '">' + PR_PLAN[k].ad + '</button>').join('') + '</div><b class="pr-fiyat">' + p.fiyat + '</b><span class="pr-alt">' + p.alt + '</span></div>' +
      '<button class="btn ana buyuk-btn" data-act="pr-al"><span class="pr-tus">' + p.tus + '</span>' + IK.ok + '</button>' +
      '<p class="pr-not">İstediğin zaman iptal edersin. Ücretsiz sürüm hep açık: sınırsız antrenman kaydı ve 3 program. Sağlık verin reklam için kullanılmaz.</p></div>';
  }
  function ekranKoc() {
    if (!S.profil) return ekranKarsilama();
    if (!S.kocSec || kocSecAcik) {
      return ust(geri('#/'), '<span class="alt">Koç</span>') +
        '<h1 class="baslik">Koçun kim olsun<span class="nokta">?</span></h1>' +
        '<p class="ik" style="font-size:15px;line-height:1.5;margin:0">Hepsi aynı bilgiyle, senin programına ve kayıtlarına göre cevap verir. Fark konuşma tarzında. İstediğin zaman değiştirebilirsin.</p>' +
        kocSecici();
    }
    const l = S.koc || [];
    const bicim = (t) => esc(t).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/^\s*[-*•]\s+/gm, '• ').replace(/^#+\s*/gm, '').replace(/\n/g, '<br>');
    const balon = (m) => '<div class="koc-balon ' + (m.rol === 'koc' ? 'koc' : 'ben') + '">' + (m.rol === 'koc' ? bicim(m.metin) : esc(m.metin).replace(/\n/g, '<br>')) + '</div>' + (m.rol === 'koc' && !m.uyari ? aiOy('koc', 'k' + kisaKimlik(m.metin), m.metin) : '');
    const kk = KOCLAR.find((k) => k[0] === S.kocSec.tarz) || KOCLAR[0];
    return ust(geri('#/'), '<button class="metin-btn kucuk-metin" data-act="koc-degis">Koçunu değiştir</button>') +
      '<h1 class="baslik">Koç ' + esc(kocAdi()) + '<span class="nokta">.</span></h1>' +
      '<span class="ik" style="margin-top:-6px">' + kk[2] + '</span>' +
      '<div class="t koyu" style="gap:6px"><span style="font-size:15px;line-height:1.5">Sakatlık, ağrı, yorgunluk, program ya da beslenme: aklına takılanı yaz. Programını ve son antrenmanlarını bilerek cevap verir.</span><span class="ik" style="color:var(--koyu-ikincil)">Doktor değildir, teşhis koymaz. Göğüs ağrısı, nefes darlığı, bayılma gibi durumlarda antrenmanı bırak ve 112’yi ara.</span></div>' +
      (kocAcil ? '<div class="koc-acil" role="alert"><b>Bu belirti acil olabilir.</b> Antrenmanı hemen bırak. Kendini iyi hissetmiyorsan <a href="tel:112">112’yi ara</a> ya da en yakın acile git.</div>' : '') +
      '<div class="koc-akis" id="kocAkis" aria-live="polite">' + (l.length ? l.map(balon).join('') : '<div class="haplar">' + KOC_HIZLI.map((q) => '<button class="hap" data-act="koc-hizli" data-metin="' + esc(q) + '">' + esc(q) + '</button>').join('') + '</div>') +
      (kocYuk ? '<div class="koc-balon koc yaziyor" aria-label="Koç yazıyor"><i></i><i></i><i></i></div><span class="ik koc-bakis">' + esc(kocBakis()) + '</span>' : '') + '</div>' +
      '<form data-form="koc" class="koc-yaz" novalidate><label class="gizli" for="kocMetin">Koça mesajın</label><textarea id="kocMetin" name="metin" rows="1" maxlength="1200" placeholder="Örnek: Squat yaparken dizimin içi ağrıdı." ' + (kocYuk ? 'disabled' : '') + '></textarea><button class="btn ana" type="submit" aria-label="Gönder" ' + (kocYuk ? 'disabled' : '') + '>' + IK.ok + '</button></form>' +
      (l.length ? '<button class="metin-btn" data-act="koc-temizle" style="align-self:center;color:var(--ikincil)">Sohbeti temizle</button>' : '');
  }
  async function kocGonder(metin) {
    metin = String(metin || '').trim(); if (!metin || kocYuk) return;
    if (!hesap) { toast('Koçla konuşmak için giriş yap.'); return; }
    if (navigator.onLine === false) { toast('İnternet yok. Koça yazmak için bağlan.'); return false; }
    S.koc = (S.koc || []).concat([{ rol: 'ben', metin: metin.slice(0, 1200), zaman: Date.now() }]).slice(-40);
    kocYuk = true; kaydet(); render(); kocKaydir();
    try {
      const r = await fetch('/api/comeback/koc', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tur: 'sohbet', mesajlar: S.koc.slice(-12).map((m) => ({ rol: m.rol, metin: m.metin })), baglam: kocBaglam(), koc: S.kocSec || null }) });
      const j = await r.json().catch(() => ({}));
      if (j.acil) kocAcil = true;
      if (r.ok && j.metin) olay('koc_mesaj');
      if (r.ok && j.metin) S.koc.push({ rol: 'koc', metin: j.metin, zaman: Date.now() });
      else toast(j.hata || 'Koç şu an cevap veremiyor.');
    } catch (e) { toast('Bağlantı kurulamadı.'); }
    kocYuk = false; kaydet(); render(); kocKaydir();
  }
  function kocKaydir() { const a = document.getElementById('kocAkis'); if (a && a.lastElementChild) a.lastElementChild.scrollIntoView({ block: 'end', behavior: azHareket ? 'auto' : 'smooth' }); }

  /* ---------- kendi programım: düzenleyici ---------- */
  let pHoca = null; // { id, ad, profil } öğrenci için program yazılıyorsa
  const pProfil = () => (pHoca ? Object.assign({ hedef: 'kas', deneyim: 'orta', sakatlik: [] }, pHoca.profil) : S.profil);
  let ptaslak = null; let pSecGun = 0; let pAra = ''; let pBolge = ''; let pYer = ''; let pEkip = ''; let pYorumYuk = false; let pDonGun = null;
  const pFiltreSifirla = () => { pAra = ''; pBolge = ''; pYer = ''; pEkip = ''; };
  const PBOLGE = [['gogus', 'Göğüs', ['yatay_itme', 'egimli_itme', 'dips']], ['sirt', 'Sırt', ['yatay_cekme', 'dikey_cekme', 'trapez']], ['omuz', 'Omuz', ['dikey_itme', 'yan_omuz', 'arka_omuz', 'rotator']], ['kol', 'Kol', ['biceps', 'triceps']], ['bacak', 'Bacak', ['diz', 'tek_bacak', 'quad_izo', 'hamstring_izo', 'adduktor', 'abduktor', 'baldir']], ['kalca', 'Kalça', ['kalca']], ['karin', 'Karın', ['core_anti_ext', 'core_anti_rot', 'core_lat', 'core_rot', 'tasima', 'kavrama', 'boyun']], ['kondisyon', 'Kondisyon', ['kardiyo', 'surat', 'ceviklik', 'plyo_dikey', 'plyo_inis', 'plyo_yatay', 'plyo_ust']], ['esneme', 'Esneme', ['esneme']]];
  const PYER = [['', 'Her yer'], ['salon', 'Salon'], ['ev', 'Evde dambılla'], ['vucut', 'Ekipmansız'], ['dis', 'Dışarı / park']];
  const PEKIP = [['', 'Tüm ekipman'], ['makine', 'Makine'], ['kablo', 'Kablo'], ['dambil', 'Dambıl'], ['barbell', 'Barbell'], ['kettlebell', 'Kettlebell'], ['bant', 'Bant'], ['vucut', 'Vücut ağırlığı']];
  // aramada kalıba göre ek kelimeler: "itiş", "çekiş", "push", "fly" gibi yazınca da bulunsun
  const KALIP_ARA = {
    yatay_itme: 'itis itme push gogus chest press fly', egimli_itme: 'itis itme push egimli incline ust gogus', dikey_itme: 'itis itme push omuz shoulder press',
    dips: 'itis itme push dips', triceps: 'itis itme push arka kol triceps', yan_omuz: 'itis omuz lateral raise yan omuz', arka_omuz: 'cekis cekme pull omuz arka rear delt',
    rotator: 'omuz rotator', yatay_cekme: 'cekis cekme pull sirt row kurek', dikey_cekme: 'cekis cekme pull sirt kanat lat pulldown barfiks', biceps: 'cekis cekme pull on kol biceps curl pazu',
    trapez: 'cekis sirt trapez shrug', diz: 'bacak squat leg on bacak', kalca: 'bacak kalca glute deadlift popo', tek_bacak: 'bacak lunge tek bacak', hamstring_izo: 'bacak arka bacak hamstring leg curl',
    quad_izo: 'bacak on bacak quad', baldir: 'bacak baldir calf', adduktor: 'bacak ic bacak adductor', abduktor: 'kalca dis kalca abductor', core_anti_ext: 'karin core abs', core_anti_rot: 'karin core',
    core_lat: 'karin yan karin core', core_rot: 'karin yan karin core', tasima: 'karin tasima', kavrama: 'onkol kavrama', boyun: 'boyun', kardiyo: 'kardiyo cardio kondisyon yag yakma',
    surat: 'kondisyon surat sprint kosu', ceviklik: 'kondisyon ceviklik', plyo_dikey: 'kondisyon ziplama', plyo_inis: 'kondisyon', plyo_yatay: 'kondisyon ziplama', plyo_ust: 'kondisyon patlayici'
  };
  const normal = (x) => String(x || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9 ]+/g, ' ');
  const aramaMetni = {};
  const hAra = (h) => aramaMetni[h.id] || (aramaMetni[h.id] = normal([h.ad, h.tr || '', D.HAREKET[h.id].kas, h.ekipman.map((e) => K.EKIPMAN[e]).join(' '), KALIP_ARA[h.kalip] || '', h.id.replace(/_/g, ' ')].join(' ')));
  const ekipUyar = (h, e) => (e === 'vucut' ? h.ekipman.every((x) => x === 'vucut' || x === 'kutu') : h.ekipman.indexOf(e) >= 0);
  const VARSAYILAN_GUN = { 1: [2], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
  function bosOzelProgram(n) {
    const gunler = (VARSAYILAN_GUN[n] || VARSAYILAN_GUN[3]).map((h, i) => ({ id: 'ozel-' + kimlik() + i, gid: 'ozel', ad: 'Gün ' + String.fromCharCode(65 + i), hafta: h, bolge: 'ozel', hareketler: [] }));
    return { surum: 2, ozel: true, ad: 'Kendi programım', gunler, notlar: [], kaynaklar: ['acsm', 'hacim', 'siklik', 'dinlenme', 'tukenis', 'ilerleme'] };
  }
  function ptaslakAl() {
    if (!ptaslak) {
      ptaslak = JSON.parse(JSON.stringify(S.program || bosOzelProgram(S.profil ? S.profil.gun : 3)));
      if (!ptaslak.ozel) { ptaslak.ad = ptaslak.ad + ' · düzenlendi'; }
    }
    return ptaslak;
  }
  /* ---------- ortak antrenman (jam) ---------- */
  let jamGecmisSec = null;
  function jamKaydet() {
    // jam'in son halini cihazda sakla (geçmiş jam'ler)
    if (!S.jam || !jamV || !jamV.uyeler) return;
    S.jamGecmis = (S.jamGecmis || []).filter((g) => g.kod !== S.jam.kod).concat([{ kod: S.jam.kod, ad: jamV.ad || 'Jam', tarih: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }), uyeler: jamV.uyeler.map((x) => ({ ad: x.ad, ben: x.ben, durum: x.durum })) }]).slice(-12);
  }
  let jamV = null; let jamKodGir = ''; let jamYuk = false; let jamZaman = null; let jamPaylas = true;
  async function jamCek() {
    if (!S.jam) return;
    try { const r = await tistek('jam/' + S.jam.kod); if (r.ok) { jamV = r.j; jamDinlenmeUygula(); if (S.sonSeans && S.sonSeans.jam === S.jam.kod) jamKaydet(); } else if (r.j && /süresi doldu|yok/.test(r.j.hata || '')) { S.jam = null; jamV = null; kaydet(); } } catch (e) { /* çevrimdışı */ }
    const h = location.hash; if (h.indexOf('#/bitti') === 0) { const sY = window.scrollY; render(); window.scrollTo(0, sY); return; }
    if (h.indexOf('#/jam') === 0 || (S.seans && (h === '#/' || h === '' || h.indexOf('#/antrenman') === 0))) jamCiz();
  }
  function jamCiz() { const e = document.getElementById('jamSerit'); if (e) e.outerHTML = jamSerit(); else if (location.hash.indexOf('#/jam') === 0) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }
  function jamDurumGonder(bitti, ozet) {
    if (!S.jam || !S.seans && !bitti) return Promise.resolve();
    let hareket = '', set = 0, toplam = 0, hacim = 0;
    if (S.seans) {
      const hl = seansHareket(S.seans); const ks = seansAnahtar({ hareketler: hl });
      hl.forEach((x, i) => { const l = S.seans.setler[ks[i]] || []; set += l.filter(setSayilir).length; toplam += l.filter((y) => y.tur !== 'isinma').length; l.filter(setSayilir).forEach((y) => { hacim += (oku(y.kg) || 0) * (parseInt(y.tekrar, 10) || 0); }); if (!hareket && l.some((y) => !y.ok && !y.atla)) hareket = (D.HAREKET[x.id] || { ad: x.id }).ad; });
    }
    const v = { hareket, set, toplam, hacim: Math.round(hacim), dinlenme: dinlenme && !bitti ? Math.max(0, Math.round((dinlenme.bitis - Date.now()) / 1000)) : 0, bitti: !!bitti };
    if (ozet) Object.assign(v, ozet);
    return tistek('jam/' + S.jam.kod + '/durum', 'POST', v).catch(() => {});
  }
  // ortak dinlenme
  let jamSonDinlenme = 0;
  function jamOrtakMi() { return !!(S.jam && jamV && jamV.ortak); }
  function jamDinlen(sn, iptal) {
    if (!jamOrtakMi() || !S.seans) return;
    tistek('jam/' + S.jam.kod + '/dinlen', 'POST', iptal ? { iptal: true } : { sn, toplam: dinlenme ? dinlenme.toplam : sn }).then((r) => { if (r.ok && r.j.id) { jamSonDinlenme = r.j.id; if (dinlenme && !iptal) dinlenme.id = r.j.id; } }).catch(() => {});
  }
  function jamDinlenmeUygula() {
    const d = jamV && jamV.ortak && jamV.dinlenme; if (!d || !S.seans) return;
    if (d.id === jamSonDinlenme) return;
    const ilk = !jamSonDinlenme; jamSonDinlenme = d.id;
    if (d.kalan > 1) {
      const hedef = Date.now() + d.kalan * 1000;
      if (!dinlenme || Math.abs(dinlenme.bitis - hedef) > 2500) { dinlenmeBaslat(d.kalan, { id: d.id, toplam: d.sn || d.kalan }); if (!ilk || d.kalan > 5) toast(d.kim + ' seti bitirdi · dinlenme ' + d.kalan + ' sn'); }
    } else if (!ilk && dinlenme && dinlenme.bitis - Date.now() > 2000) { dinlenme = null; dinlenmeCiz(); toast(d.kim + ' dinlenmeyi bitirdi. Sıra sende.'); }
  }
  function jamTablo(uyeler, baslik) {
    const l = (uyeler || []).slice().sort((a, b) => (b.durum.hacim || 0) - (a.durum.hacim || 0) || (b.durum.set || 0) - (a.durum.set || 0));
    if (!l.length) return '';
    const enCok = (f) => { const m = Math.max.apply(null, l.map((x) => x.durum[f] || 0)); return m > 0 ? m : -1; };
    const mH = enCok('hacim'), mS = enCok('set'), mR = enCok('rekor');
    return '<div class="t genis jam-tablo"><div class="satir"><span class="k">' + (baslik || 'Jam sıralaması') + '</span><span class="ik">' + l.filter((x) => x.durum.bitti).length + '/' + l.length + ' bitirdi</span></div><div class="liste sira-liste">' +
      l.map((x, i) => '<div class="' + (x.ben ? 'ben' : '') + '"><span class="sira-no num' + (i < 3 && (x.durum.hacim || 0) > 0 ? ' ust' + (i + 1) : '') + '">' + (i + 1) + '</span>' + avatar(x.ad, x.fid, x.fv, 'kucuk') + '<div class="ad"><b>' + esc(x.ad) + (x.ben ? ' · sen' : '') + '</b><span class="ik num">' + (x.durum.set || 0) + ' set' + (x.durum.sure ? ' · ' + x.durum.sure + ' dk' : '') + (x.durum.rekor ? ' · ' + x.durum.rekor + ' rekor' : '') + (x.durum.bitti ? '' : ' · devam ediyor') + '</span>' +
        '<span class="jam-rozetler">' + ((x.durum.hacim || 0) === mH ? '<i>En çok kaldıran</i>' : '') + ((x.durum.set || 0) === mS && l.length > 1 ? '<i>En çok set</i>' : '') + ((x.durum.rekor || 0) === mR ? '<i>Rekor avcısı</i>' : '') + '</span></div><b class="num">' + sayi(x.durum.hacim || 0) + ' kg</b></div>').join('') + '</div></div>';
  }
  let jamSayac = 0;
  function jamBaslatZaman() { if (jamZaman) return; jamZaman = setInterval(() => { if (!S.jam) { clearInterval(jamZaman); jamZaman = null; return; } if (document.visibilityState !== 'visible') return; jamSayac++; const hizli = S.seans && jamOrtakMi(); if (hizli || jamSayac % 2 === 0) { if (jamSayac % 2 === 0) jamDurumGonder(); jamCek(); } }, 3000); }
  let jamAcik = false;
  function jamSerit() {
    if (!S.jam) return '';
    const u = (jamV && jamV.uyeler) || [];
    const say = {}; u.forEach((x) => { if (x.durum.hareket && !x.durum.bitti) say[x.durum.hareket] = (say[x.durum.hareket] || 0) + 1; });
    const grup = Object.keys(say).sort((a, b) => say[b] - say[a])[0];
    const ozet = u.length + ' kişi' + (grup && u.length > 1 ? ' · grup: ' + grup : '') + (jamOrtakMi() ? ' · ortak dinlenme' : '');
    return '<div id="jamSerit" class="jam-mini' + (jamAcik ? ' acik' : '') + '"><button class="jm-bas" data-act="jam-ac" aria-expanded="' + jamAcik + '" aria-controls="jamPanel"><i class="jm-canli" aria-hidden="true"></i><b>Jam</b><span>' + esc(ozet) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      (jamAcik ? '<div class="jm-panel" id="jamPanel">' + (u.length ? u.map((x) => '<div class="jm-uye' + (x.ben ? ' ben' : '') + '"><b>' + esc(x.ad) + (x.ben ? ' · sen' : '') + '</b><span>' + (x.durum.bitti ? 'Bitirdi' : x.durum.hareket ? esc(x.durum.hareket) + ' · ' + x.durum.set + '/' + x.durum.toplam + ' set' : x.once > 600 ? 'Bağlantı yok' : 'Hazırlanıyor') + (x.durum.dinlenme ? ' · dinleniyor ' + x.durum.dinlenme + ' sn' : '') + '</span></div>').join('') : '<span class="jm-bos">Arkadaşların katılınca burada görünür.</span>') +
        '<a class="jm-link" href="#/jam">Jam sayfası · ' + esc(S.jam.kod) + '</a></div>' : '') + '</div>';
  }
  function ekranJam() {
    if (!S.profil) return ekranKarsilama();
    if (!hesap) return ust(geri('#/antrenman')) + '<h1 class="baslik">Jam<span class="nokta">.</span></h1><div class="t"><span>Ortak antrenman için giriş yap.</span></div>';
    if (S.jam && !jamV && !jamYuk) { jamYuk = true; jamCek().then(() => { jamYuk = false; }); }
    const bugunku = bugunkuGun();
    if (!S.jam) {
      return ust(geri('#/antrenman'), '<span class="alt">Ortak antrenman</span>') +
        '<h1 class="baslik">Jam<span class="nokta">.</span></h1>' +
        '<p class="ik" style="font-size:15px;line-height:1.5;margin:0">Arkadaşınla aynı anda antrenman yap: kim hangi harekette, kaçıncı sette, dinleniyor mu, canlı gör. İstersen bugünkü antrenmanını paylaş, o da aynısını yapsın.</p>' +
        '<div class="izgara">' +
        '<div class="t kobalt genis" style="gap:10px"><span class="k">Jam başlat</span>' +
        (bugunku ? '<label class="se-kalici" style="color:#fff"><input type="checkbox" data-act="jam-paylas"' + (jamPaylas ? ' checked' : '') + '> Bugünkü antrenmanımı (' + esc(bugunku.ad) + ') paylaş</label>' : '') +
        '<button class="btn" data-act="jam-olustur" style="background:#fff;color:var(--kobalt);align-self:flex-start"' + (jamYuk ? ' disabled' : '') + '>Kod oluştur</button></div>' +
        ((S.jamGecmis || []).length ? '<div class="t genis" style="gap:4px;padding-bottom:6px"><span class="k">Geçmiş Jam’ler</span><div class="liste">' + S.jamGecmis.slice().reverse().map((g, i) => { const l = g.uyeler.slice().sort((a, b) => (b.durum.hacim || 0) - (a.durum.hacim || 0)); const sira = l.findIndex((x) => x.ben) + 1; return '<button class="gd-satir" data-act="jam-gecmis" data-i="' + (S.jamGecmis.length - 1 - i) + '"><div class="ad"><b>' + esc(g.ad) + ' · ' + esc(g.tarih) + '</b><span class="ik">' + l.length + ' kişi · ' + (sira ? sira + '. oldun' : '') + ' · birinci ' + esc(l[0] ? l[0].ad : '') + '</span></div></button>'; }).join('') + '</div></div>' : '') +
        (jamGecmisSec != null && S.jamGecmis && S.jamGecmis[jamGecmisSec] ? jamTablo(S.jamGecmis[jamGecmisSec].uyeler, esc(S.jamGecmis[jamGecmisSec].ad) + ' · ' + esc(S.jamGecmis[jamGecmisSec].tarih)) : '') +
        '<div class="t genis" style="gap:10px"><span class="k">Arkadaşının koduna katıl</span><div class="kadi-alan"><input id="jamKod" data-in="jam-kod" value="' + esc(jamKodGir) + '" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="ABC12" aria-label="Jam kodu" style="font-size:22px;letter-spacing:.12em;text-transform:uppercase"><button class="btn ana kucuk" data-act="jam-katil">Katıl</button></div></div>' +
        '</div>';
    }
    const V = jamV; const prog = V && V.program;
    return ust(geri('#/antrenman'), '<span class="alt">Ortak antrenman</span>') +
      '<h1 class="baslik">Jam<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      '<div class="t genis jam-kod"><span class="k">Kod · arkadaşına gönder</span><b class="num">' + esc(S.jam.kod) + '</b><div class="haplar"><button class="btn siyah kucuk" data-act="jam-kopya">Kodu kopyala</button></div><span class="ik" style="color:#3E4410">4 saat açık kalır · en fazla 8 kişi</span></div>' +
      (!S.seans && prog && prog.hareketler && prog.hareketler.length ? '<div class="t genis" style="gap:8px"><span class="k">Paylaşılan antrenman · ' + esc(prog.ad || '') + '</span><div class="liste">' + prog.hareketler.map((x) => '<div><div class="ad"><b>' + esc((D.HAREKET[x.id] || { ad: x.id }).ad) + '</b></div><span class="num" style="font-weight:800;font-size:14px">' + (+x.set || 0) + ' × ' + esc(x.tekrar) + '</span></div>').join('') + '</div>' +
        (!S.seans ? '<button class="btn ana buyuk-btn" data-act="jam-basla">Bu antrenmanı birlikte yap' + IK.ok + '</button>' : '') + '</div>' : '') +
      jamSerit() +
      (V ? '<label class="t genis ayar-satir jam-ortak"><span class="yigin"><span class="k">Ortak dinlenme</span><b>Biri seti bitirince herkesin sayacı birlikte başlasın</b><span class="ik">' + (V.sahip ? 'Aynı antrenmanı birlikte yapıyorsanız açık kalsın.' : 'Bunu Jam’i açan kişi değiştirebilir.') + '</span></span><input type="checkbox" data-act="jam-ortak"' + (V.ortak ? ' checked' : '') + (V.sahip ? '' : ' disabled') + ' aria-label="Ortak dinlenme"></label>' : '') +
      (V && V.uyeler && V.uyeler.some((x) => (x.durum.hacim || 0) > 0) ? jamTablo(V.uyeler) : '') +
      (!S.seans && bugunku ? '<button class="btn genis ' + (prog ? 'cerceve' : 'ana') + '" data-act="basla" data-id="' + bugunku.id + '">Kendi antrenmanımı (' + esc(bugunku.ad) + ') başlat</button>' : '') +
      (S.seans ? '<a class="btn ana" href="#/antrenman">Antrenmana dön</a>' : '') +
      '<button class="metin-btn genis" data-act="jam-ayril" style="color:var(--ikincil)">' + (V && V.sahip ? 'Jam’i kapat' : 'Jam’den ayrıl') + '</button>' +
      '</div>';
  }

  /* ---------- beslenme programı ---------- */
  let bpTaslak = { gun: 3, ogun: 4, not: '' }; let bpYuk = false; let bpSec = null;
  function bpBugunIdx() { const b = S.bplan; if (!b) return 0; const fark = Math.floor((new Date(tarihKey()) - new Date(b.baslangic)) / 864e5); return ((fark % b.gunler.length) + b.gunler.length) % b.gunler.length; }
  function bpKalem(x) { const y = D.YEMEK.find((z) => z.ad === x.ad); if (!y) return null; const f = x.g / 100; return { ad: y.ad, g: x.g, k: y.k * f, p: y.p * f, kh: y.kh * f, y: y.y * f, birim: y.birim, pg: y.g }; }
  function bpOgunToplam(o) { return o.kalemler.map(bpKalem).filter(Boolean).reduce((a, x) => ({ k: a.k + x.k, p: a.p + x.p, kh: a.kh + x.kh, y: a.y + x.y }), { k: 0, p: 0, kh: 0, y: 0 }); }
  const bpMiktar = (x) => { const m = /^(\d+)\s+(.+)$/.exec(x.birim || ''); if (m && x.pg) { const n = Math.round((x.g / (x.pg / +m[1])) * 2) / 2; if (n > 0 && n <= 12 && Math.abs(n * (x.pg / +m[1]) - x.g) < x.g * 0.15) return String(n).replace('.5', '½').replace(/^0½/, '½') + ' ' + m[2] + ' · ' + x.g + ' g'; } return x.g + ' g'; };
  function bplanKutu(g) {
    const b = S.bplan;
    if (!b) return '<a class="t genis bp-kutu bp-ince" href="#/bplan" style="flex-direction:row;align-items:center;justify-content:space-between"><span class="yigin"><span class="k">Beslenme programı</span><b>Hedefine göre öğün planı</b></span>' + IK.ok.replace('<svg', '<svg width="20" height="20" style="fill:none;stroke:currentColor;stroke-width:2.4;flex:none"') + '</a>';
    const i = bpBugunIdx(); const d = b.gunler[i]; const yap = (g.bplan || {});
    const n = d.ogunler.filter((o, j) => yap[j]).length;
    return '<div class="t genis bp-kutu"><div class="satir"><span class="k">Bugünkü planın · Gün ' + (i + 1) + ' · ' + n + '/' + d.ogunler.length + ' öğün</span><a class="metin-btn kucuk-metin" href="#/bplan">Tümü</a></div>' +
      d.ogunler.map((o, j) => { const t = bpOgunToplam(o); return '<div class="bp-ogun' + (yap[j] ? ' yapildi' : '') + '"><div class="yigin"><b>' + OGUN_AD[o.ogun] + ' · ' + sayi(t.k) + ' kcal</b><span class="ik">' + o.kalemler.map((x) => esc(x.ad)).join(', ') + '</span></div>' + (yap[j] ? '<button class="metin-btn kucuk-metin" data-act="bp-geri" data-j="' + j + '" style="color:var(--ikincil)">Geri al</button>' : '<button class="btn ana kucuk" data-act="bp-ye" data-j="' + j + '">Yedim</button>') + '</div>'; }).join('') + '</div>';
  }
  function ekranBplan() {
    if (!S.profil) return ekranKarsilama();
    const h = S.hedef; const b = S.bplan;
    const form = '<div class="t genis" style="gap:12px"><span class="k">' + (b ? 'Yeni program hazırla' : 'Programını hazırlayalım') + '</span>' +
      '<div class="yigin"><span class="ik">Kaç günlük döngü?</span><div class="haplar">' + [3, 5, 7].map((n) => '<button class="hap" data-act="bp-sec" data-tur="gun" data-deger="' + n + '" aria-pressed="' + (bpTaslak.gun === n) + '">' + n + ' gün</button>').join('') + '</div></div>' +
      '<div class="yigin"><span class="ik">Günde kaç öğün?</span><div class="haplar">' + [3, 4, 5].map((n) => '<button class="hap" data-act="bp-sec" data-tur="ogun" data-deger="' + n + '" aria-pressed="' + (bpTaslak.ogun === n) + '">' + n + ' öğün</button>').join('') + '</div></div>' +
      '<label class="alan"><span class="ik">Tercihlerin · isteğe bağlı</span><textarea data-in="bp-not" rows="3" maxlength="600" placeholder="Ör. Balık sevmem, kahvaltıda yumurta olsun, öğlen iş yerinde dışarıda yiyorum, bütçe dostu olsun.">' + esc(bpTaslak.not) + '</textarea></label>' +
      (bpYuk ? bpKart() : '') +
      '<button class="btn ana" data-act="bp-hazirla"' + (bpYuk ? ' disabled' : '') + '>' + (bpYuk ? 'Hazırlanıyor' : b ? 'Yeniden hazırla' : 'Programımı hazırla') + IK.ok + '</button>' +
      '<span class="ik">Günlük ' + sayi(h.kcal) + ' kcal ve ' + h.protein + ' g protein hedefine göre, listemizdeki yemeklerle hazırlanır. Hedefini <a href="#/hedef" style="color:var(--kobalt-yazi);font-weight:700">buradan</a> değiştirebilirsin.</span></div>';
    if (!b) return ust(geri('#/beslenme'), '<span class="alt">Beslenme programı</span>') + '<h1 class="baslik">Beslenme programı<span class="nokta">.</span></h1><div class="izgara">' + form + '<p class="not genis">Genel bilgidir; bir hastalığın, alerjin ya da özel bir diyetin varsa bir diyetisyene danış.</p></div>';
    const bi = bpBugunIdx(); const si = bpSec == null ? bi : bpSec; const d = b.gunler[si];
    const gt = d.ogunler.map(bpOgunToplam).reduce((a, x) => ({ k: a.k + x.k, p: a.p + x.p, kh: a.kh + x.kh, y: a.y + x.y }), { k: 0, p: 0, kh: 0, y: 0 });
    const son7 = []; for (let i = 0; i < 7; i++) { const dd = new Date(); dd.setDate(dd.getDate() - i); const k = tarihKey(dd); if (k >= b.baslangic) son7.push(k); }
    const uyum = son7.length ? son7.reduce((a, k) => { const yap = (S.gunluk[k] && S.gunluk[k].bplan) || {}; return a + Object.keys(yap).length; }, 0) / (son7.length * d.ogunler.length) : 0;
    return ust(geri('#/beslenme'), '<span class="alt">Beslenme programı</span>') +
      '<h1 class="baslik">' + esc(b.ad) + '<span class="nokta">.</span></h1>' +
      (b.not ? '<p class="ik" style="font-size:15px;line-height:1.5;margin:0">' + esc(b.not) + '</p>' : '') +
      '<div class="izgara">' +
      '<div class="t h130"><span class="k">Gün ' + (si + 1) + ' toplamı</span><span class="orta num">' + sayi(gt.k) + '</span><span class="k num">kcal · hedef ' + sayi(h.kcal) + '</span></div>' +
      '<div class="t koyu h130"><span class="k">Son 7 gün uyum</span><span class="orta num">%' + Math.round(uyum * 100) + '</span><span class="k" style="color:var(--koyu-ikincil)">“Yedim” dediğin öğünler</span></div>' +
      '<div class="t genis num bp-makro"><span>Protein <b style="color:var(--kobalt-yazi)">' + sayi(gt.p) + ' / ' + h.protein + ' g</b></span><span>Karb. <b>' + sayi(gt.kh) + ' g</b></span><span>Yağ <b>' + sayi(gt.y) + ' g</b></span></div>' +
      '<div class="yatay genis" role="tablist" aria-label="Günler">' + b.gunler.map((x, i) => '<button class="hap" data-act="bp-gun" data-i="' + i + '" aria-pressed="' + (i === si) + '">Gün ' + (i + 1) + (i === bi ? ' · bugün' : '') + '</button>').join('') + '</div>' +
      d.ogunler.map((o, j) => { const t = bpOgunToplam(o); const yap = si === bi && ((gun().bplan || {})[j]); return '<div class="t genis bp-ogun-kart"><div class="satir"><span class="k">' + OGUN_AD[o.ogun] + ' · ' + sayi(t.k) + ' kcal · P ' + sayi(t.p) + ' g</span>' + (si === bi ? (yap ? '<span class="ik">Yedin' + ikS('tik') + '</span>' : '<button class="btn ana kucuk" data-act="bp-ye" data-j="' + j + '">Yedim</button>') : '') + '</div><div class="liste">' + o.kalemler.map(bpKalem).filter(Boolean).map((x) => '<div><div class="ad"><b>' + esc(x.ad) + '</b><span class="ik num">' + esc(bpMiktar(x)) + '</span></div><span class="num" style="font-weight:800">' + sayi(x.k) + ' kcal</span></div>').join('') + '</div></div>'; }).join('') +
      aiOy('bplan', 'b' + kisaKimlik(b.baslangic + b.ad), b.ad + ' · ' + b.gunler.length + ' gün') +
      '<p class="ik genis">“Yedim” deyince o öğündeki her şey günlüğüne eklenir; farklı yediysen günlükten düzeltebilirsin. Program her ' + b.gunler.length + ' günde bir başa döner.</p>' +
      form +
      '<button class="metin-btn genis" data-act="bp-sil" style="color:var(--ikincil)">Programı kaldır</button>' +
      '</div>';
  }
  async function bpHazirla() {
    if (!hesap) { toast('Bunun için giriş yap.'); return; }
    const h = S.hedef;
    // Türkçe kullanan için dünya mutfağı listeye girmez (liste kısa ve isabetli kalsın); başka dilde kullanan hepsini görür
    const dunyaDa = !/^tr/i.test(navigator.language || 'tr') || /pasta|sushi|burrito|taco|curry|köri|ramen|meksika|italyan|japon|hint/i.test(bpTaslak.not || '');
    const yemekler = D.YEMEK.filter((y) => dunyaDa || y.kat !== 'dunya').map((y) => [y.ad, Math.round(y.k), Math.round(y.p * 10) / 10, Math.round(y.kh * 10) / 10, Math.round(y.y * 10) / 10, y.g]);
    bpYuk = true; isBas.bp = Date.now(); render();
    try {
      const r = await fetch('/api/comeback/koc', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tur: 'bplan', gun: bpTaslak.gun, ogun: bpTaslak.ogun, not: bpTaslak.not, hedef: { kcal: h.kcal, protein: h.protein, karb: h.karb, yag: h.yag, amac: S.profil.hedef }, yemekler }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !Array.isArray(j.gunler)) toast(j.hata || 'Program hazırlanamadı.');
      else {
        // her günü kalori hedefine oranla (±%15 içinde) ölçekle, gramları 5'e yuvarla
        j.gunler.forEach((d) => { const t = d.ogunler.reduce((a2, o) => a2 + bpOgunToplam(o).k, 0); if (!t) return; const f = Math.max(0.85, Math.min(1.15, h.kcal / t)); d.ogunler.forEach((o) => o.kalemler.forEach((x) => { x.g = Math.max(5, Math.round((x.g * f) / 5) * 5); })); });
        S.bplan = { ad: j.ad, not: j.not, gunler: j.gunler, baslangic: tarihKey(), ogun: bpTaslak.ogun }; bpSec = null; olay('bplan'); kaydet(true); toast('Beslenme programın hazır.'); }
    } catch (e) { toast('Bağlantı kurulamadı.'); }
    bpYuk = false; render(); window.scrollTo(0, 0);
  }

  /* ---------- yapay zekâ cevabına oy ---------- */
  // anahtar: cevabı tanımlayan kısa kimlik; S.aiOy[anahtar] = 1 | -1
  function aiOy(tur, anahtar, ornek, koyu) {
    const v = (S.aiOy || {})[anahtar] || 0;
    const ik = (yon) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (yon < 0 ? ' style="transform:rotate(180deg)"' : '') + '><path d="M7 10v10H4V10zM7 10l4-7c1.4 0 2.3 1 2 2.4L12.4 9H18a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 16.8 20H7"/></svg>';
    return '<div class="ai-oy' + (koyu ? ' koyu' : '') + '"><span>' + (v ? (v > 0 ? 'Teşekkürler.' : 'Teşekkürler, iyileştireceğiz.') : 'Yararlı mıydı?') + '</span>' +
      '<button data-act="ai-oy" data-tur="' + tur + '" data-anahtar="' + esc(anahtar) + '" data-oy="1" data-ornek="' + esc(String(ornek || '').slice(0, 300)) + '" aria-pressed="' + (v > 0) + '" aria-label="Yararlı">' + ik(1) + '</button>' +
      '<button data-act="ai-oy" data-tur="' + tur + '" data-anahtar="' + esc(anahtar) + '" data-oy="-1" data-ornek="' + esc(String(ornek || '').slice(0, 300)) + '" aria-pressed="' + (v < 0) + '" aria-label="Yararlı değil">' + ik(-1) + '</button>' +
      '<button data-act="ai-bildir" data-tur="' + tur + '" data-anahtar="' + esc(anahtar) + '" data-ornek="' + esc(String(ornek || '').slice(0, 300)) + '" aria-label="Bu cevabı bildir" title="Uygunsuz ya da tehlikeli cevabı bildir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></button></div>';
  }
  const kisaKimlik = (t) => { let h = 0; const s0 = String(t || ''); for (let i = 0; i < s0.length; i++) h = (h * 31 + s0.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

  /* ---------- anlat, yapay zekâ kursun ---------- */
  let pAnlat = ''; let pAnlatYuk = false; let pAnlatOtomatik = false; let pAnlatNot = ''; let pBlok = 0;
  // blok: 4-8 haftalık plan; her hafta set ve yedek tekrar hedefi değişir (antrenman başlarken uygulanır)
  const BLOK_ODAK = { hacim: 'Hacim', yogunluk: 'Yoğunluk', hafif: 'Hafifletme', test: 'Test' };
  function blokHafta() {
    const b = S.program && S.program.blok; if (!b || !b.bas) return null;
    const n = Math.floor((haftaBasi().getTime() - new Date(b.bas + 'T00:00:00').getTime()) / (7 * 864e5)) + 1;
    return { n, toplam: b.hafta, w: n >= 1 && n <= b.hafta ? b.haftalar[n - 1] : null, b };
  }
  function blokSerit() {
    const h = blokHafta(); if (!h) return '';
    if (!h.w) return h.n > h.toplam ? '<a class="t genis blok-serit bitti" href="#/program"><span class="k">' + esc(h.b.ad || 'Blok') + '</span><b>Bloğun bitti. Yeni bir blok planla.</b></a>' : '';
    return '<div class="t genis blok-serit"><span class="blok-hafta num">' + h.n + '<small>/' + h.toplam + '</small></span><span class="yigin" style="gap:2px;min-width:0"><span class="k">' + esc(h.b.ad || 'Blok') + ' · ' + (BLOK_ODAK[h.w.odak] || 'Hafta') + (h.w.set_fark ? ' · ' + (h.w.set_fark > 0 ? '+' : '') + h.w.set_fark + ' set' : '') + (h.w.rir ? ' · ' + esc(h.w.rir) : '') + '</span><b>' + esc(h.w.not || 'Bu haftanın planı hazır.') + '</b></span></div>';
  }
  function anlatKutu(pr) {
    const bos = !pr.gunler.some((g) => g.hareketler.length);
    return '<details class="t genis anlat"' + (bos || pAnlatYuk || pAnlatNot ? ' open' : '') + '><summary><span class="yigin"><span class="k">Koçun kursun</span><b style="font-size:17px">Nasıl bir program istediğini anlat, biz kuralım</b></span></summary>' +
      (pAnlatNot ? '<div class="uyari" style="margin-top:10px">' + esc(pAnlatNot) + '</div>' + aiOy('kur', 'p' + kisaKimlik(pAnlatNot + pAnlat), pAnlat + ' → ' + pAnlatNot) : '') +
      '<label class="alan" style="margin-top:10px"><span class="gizli">İsteğin</span><textarea id="pdAnlat" data-in="pd-anlat" rows="4" maxlength="1200" placeholder="Ör. Haftada 4 gün, itiş-çekiş-bacak. Omuzlarım geri kalmış, onlara biraz daha ağırlık ver. Antrenman en fazla 1 saat sürsün, deadlift sevmiyorum.">' + esc(pAnlat) + '</textarea></label>' +
      '<div class="haplar blok-sec" role="radiogroup" aria-label="Süre">' + [[0, 'Tek hafta'], [4, 'Blok · 4 hafta'], [6, '6 hafta'], [8, '8 hafta']].map((x) => '<button type="button" class="hap" role="radio" data-act="pd-blok" data-deger="' + x[0] + '" aria-checked="' + (pBlok === x[0]) + '" aria-pressed="' + (pBlok === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      (pBlok ? '<span class="ik">Haftadan haftaya ilerler: önce hacim, sonra yoğunluk, sonda hafifletme. Rekorların, son ağırlıkların, hareket notların ve antrenman sonu hislerin koça kendiliğinden gider.</span>' : '') +
      (pAnlatYuk ? kurKart() : '') +
      '<button class="btn ana" data-act="pd-kur"' + (pAnlatYuk ? ' disabled' : '') + '>' + (pAnlatYuk ? (pBlok ? 'Planlanıyor' : 'Kuruluyor') : pBlok ? pBlok + ' haftalık bloğumu planla' : (bos ? 'Programımı kur' : 'Bu isteğe göre baştan kur')) + IK.ok + '</button>' +
      '<span class="ik">Ortamına ve sakatlıklarına uygun hareketlerden kurar. Sonra istediğin gibi düzenleyip kaydedersin.' + (bos ? '' : ' Şu anki taslağın yerine geçer.') + '</span></details>';
  }
  async function programKur() {
    const metin = (pAnlat || '').trim(); if (metin.length < 8 && !pBlok) { toast('Nasıl bir program istediğini biraz anlat.'); const t = document.getElementById('pdAnlat'); if (t) t.focus(); return; }
    if (!hesap) { toast('Bunun için giriş yap.'); return; }
    const p = pProfil() || {}; const ekip = K.ORTAM[p.ortam] ? K.ORTAM[p.ortam].ekipman : null; const sak = p.sakatlik || [];
    const bolgeAd = (h) => (PBOLGE.find((b) => b[2].indexOf(h.kalip) >= 0) || ['', 'Diğer'])[1];
    const katalog = Object.keys(K.HAREKET).map((id) => K.HAREKET[id]).filter((h) => (!ekip || h.ekipman.every((e) => ekip.indexOf(e) >= 0)) && !sak.some((b) => (h.kontra || []).indexOf(b) >= 0))
      .map((h) => [h.id, h.ad, bolgeAd(h), h.ekipman.map((e) => K.EKIPMAN[e]).join('+')]);
    const profil = { cinsiyet: p.cinsiyet === 'k' ? 'kadın' : 'erkek', yas: p.yas, hedef: p.hedef, deneyim: p.deneyim, ortam: p.ortam, gun: p.gun, spor: p.spor, sakatlik: sak.map((b) => (K.SAKATLIK.find((x) => x[0] === b) || [b, b])[1]) };
    pAnlatYuk = true; pAnlatNot = ''; isBas.kur = Date.now(); render();
    try {
      const gecmis = pBlok ? {
        rekor: Object.keys(S.rekor || {}).slice(0, 20).map((id) => [(D.HAREKET[id] || { ad: id }).ad, S.rekor[id].kg, S.rekor[id].tekrar]),
        son: Object.keys(S.son || {}).slice(0, 20).map((id) => { const x = S.son[id] || {}; const st = (x.setler || []).reduce((a, b) => ((+b.kg || 0) > (+a.kg || 0) ? b : a), {}); return [(D.HAREKET[id] || { ad: id }).ad, st.kg, st.tekrar, x.tarih]; }),
        notlar: Object.keys(S.hNot || {}).slice(0, 15).map((id) => [(D.HAREKET[id] || { ad: id }).ad, S.hNot[id]]),
        hisler: hisler(42).slice(0, 10).map((h) => ({ ad: h.ad, zorluk: h.zorluk, agri: h.agri, not: h.not })),
        haftalikAntrenman: Object.keys(S.gunluk || {}).filter((k) => S.gunluk[k].antrenman && k >= tarihKey(new Date(Date.now() - 28 * 864e5))).length + ' antrenman / son 4 hafta'
      } : null;
      const r = await fetch('/api/comeback/koc', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(pBlok ? { tur: 'blok', hafta: pBlok, metin, profil, gecmis, katalog } : { tur: 'kur', metin, profil, katalog }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !Array.isArray(j.gunler)) { toast(j.hata || 'Program kurulamadı.'); }
      else {
        const gunler = []; const kul = {};
        j.gunler.forEach((d) => { let h = d.hafta; while (kul[h]) h = (h + 1) % 7; kul[h] = 1; gunler.push({ id: 'ozel-' + kimlik(), gid: 'ozel', bolge: 'ozel', ad: d.ad, hafta: h, hareketler: d.hareketler.map((x) => { const o = M.ozelHareket(p, x.id); if (!o) return null; o.set = x.set; const tc = M.tekrarCoz(x.tekrar, o.birim); if (tc) Object.assign(o, tc); return o; }).filter(Boolean) }); });
        gunler.sort((a, b) => a.hafta - b.hafta);
        ptaslak = { ad: j.ad, ozel: true, gunler };
        if (Array.isArray(j.haftalar) && j.haftalar.length) ptaslak.blok = { ad: j.ad, hafta: j.haftalar.length, haftalar: j.haftalar };
        pAnlatNot = j.aciklama ? j.aciklama + ' Göz at, istediğin gibi değiştir, sonra "Programı kaydet"e bas.' : 'Taslak hazır. Göz at, istediğin gibi değiştir, sonra "Programı kaydet"e bas.';
        olay('program_kur'); toast('Taslak hazır.');
      }
    } catch (e) { toast('Bağlantı kurulamadı.'); }
    pAnlatYuk = false; render();
  }

  /* ---------- antrenman sonu geri bildirimi ---------- */
  const KAS_GRUP = { gogus: 'Göğüs', sirt_kanat: 'Sırt', sirt_orta: 'Sırt', trapez: 'Sırt', bel: 'Sırt', omuz_on: 'Omuz', omuz_yan: 'Omuz', omuz_arka: 'Omuz', biceps: 'Kol', triceps: 'Kol', onkol: 'Kol', on_bacak: 'Bacak', arka_bacak: 'Bacak', adduktor: 'Bacak', baldir: 'Bacak', kalca: 'Kalça', kalca_yan: 'Kalça', karin: 'Karın', yan_karin: 'Karın' };
  const ZORLUK = ['Çok kolaydı', 'Kolaydı', 'Tam kıvamında', 'Zordu', 'Çok zordu'];
  function hisler(gunSay) {
    const sinir = tarihKey(new Date(Date.now() - (gunSay || 60) * 864e5));
    return Object.keys(S.gunluk).filter((k) => k >= sinir && S.gunluk[k].antrenman && S.gunluk[k].antrenman.fb).sort().reverse()
      .map((k) => { const a = S.gunluk[k].antrenman; return { tarih: k, ad: a.ad, kaslar: a.kaslar || [], zorluk: a.fb.zor, iyi: a.fb.iyi || [], agri: a.fb.agri || [], not: a.fb.not || '' }; });
  }
  function hisOneriler(gunSay) {
    const l = hisler(gunSay); if (l.length < 3) return [];
    const o = [];
    const z = l.filter((x) => x.zorluk).map((x) => x.zorluk); const ort = z.length ? z.reduce((a, b) => a + b, 0) / z.length : 3;
    if (z.length >= 3 && ort >= 4.3) o.push('Antrenmanların çoğu “çok zor” geçiyor. Birkaç hareketin set sayısını bir azalt ya da yükü %5-10 düşür; toparlanman hızlanır.');
    if (z.length >= 3 && ort <= 1.7) o.push('Antrenmanlar kolay geliyor. Kiloları biraz artırmanın ya da büyük hareketlere bir set eklemenin zamanı.');
    const agri = {}; l.forEach((x) => x.agri.forEach((b) => { agri[b] = (agri[b] || 0) + 1; }));
    Object.keys(agri).filter((b) => agri[b] >= 2).forEach((b) => {
      const ad = (K.SAKATLIK.find((x) => x[0] === b) || [b, b])[1];
      const zorlayan = S.program ? [].concat.apply([], S.program.gunler.map((g) => g.hareketler)).filter((x) => K.HAREKET[x.id] && (K.HAREKET[x.id].kontra || []).indexOf(b) >= 0).map((x) => D.HAREKET[x.id].ad) : [];
      o.push('Son ' + l.length + ' antrenmanın ' + agri[b] + '’inde ' + ad.toLocaleLowerCase('tr') + ' ağrısı yazdın.' + (zorlayan.length ? ' Bu bölgeyi zorlayan hareketlerin: ' + Array.from(new Set(zorlayan)).slice(0, 3).join(', ') + '. Bunları değiştirmeyi düşün.' : '') + ' Ağrı sürerse bir uzmana görün.');
    });
    const calis = {}, iyi = {}; l.forEach((x) => { x.kaslar.forEach((g) => { calis[g] = (calis[g] || 0) + 1; }); x.iyi.forEach((g) => { iyi[g] = (iyi[g] || 0) + 1; }); });
    Object.keys(calis).filter((g) => calis[g] >= 3 && (iyi[g] || 0) / calis[g] < 0.25).slice(0, 2).forEach((g) => {
      let oneri = '';
      if (S.program) {
        const x = [].concat.apply([], S.program.gunler.map((d) => d.hareketler)).find((y) => K.HAREKET[y.id] && K.HAREKET[y.id].birincil.some((m) => KAS_GRUP[m] === g));
        if (x) { const a = M.alternatifler(S.profil, x, [])[0]; if (a && D.HAREKET[a]) oneri = ' ' + D.HAREKET[x.id].ad + ' yerine ' + D.HAREKET[a].ad + ' deneyebilirsin.'; }
      }
      o.push(g + ' çalıştığın günlerde o bölgeyi pek hissetmediğini yazıyorsun.' + oneri + ' Hareketi yavaşlatmak ve tepe noktada bir saniye durmak da işe yarar.');
    });
    return o;
  }
  function hisOneriKutu(gunSay) {
    const o = hisOneriler(gunSay); if (!o.length) return '';
    // her notun altında: yardımcı olmamızı ister misin → koç o konuyu bilerek cevaplar
    return '<div class="t genis his-oneri"><span class="k">Antrenman notlarına göre</span><ul>' + o.map((x) => '<li><span>' + esc(x) + '</span><button type="button" class="metin-btn kucuk-metin his-yardim" data-act="his-koc" data-metin="' + esc('Antrenman notlarımda şunu gördüm: ' + x + ' Bu konuda bana nasıl yardımcı olursun?') + '">Yardım ister misin? Koça sor' + IK.ok.replace('<svg', '<svg width="14" height="14" style="fill:none;stroke:currentColor;stroke-width:2.4"') + '</button></li>').join('') + '</ul></div>';
  }
  let fbTaslak = null;
  const fbOzet = (t) => [t.iyi.length ? t.iyi.join(', ') : '', t.agri.length ? 'ağrı: ' + t.agri.map((b) => (K.SAKATLIK.find((y) => y[0] === b) || [b, b])[1].toLocaleLowerCase('tr')).join(', ') : t.agriYok ? 'ağrı yok' : '', t.not ? 'not var' : ''].filter(Boolean).map(esc).join(' · ');
  // antrenman bitti: isteyen daha fazla anlatır (kaslar, ağrı, not) — alt sayfada
  // bir hareketin önceki antrenmanları: cihazdaki set set kayıt + hesaptan gelen aylar; set kaydı olmayan günler özetten
  function hareketOturumlari(id, n) {
    const kok = kokId(id); const gun = Object.assign({}, gUzak, gOku().gun); const out = []; const gunVar = {};
    Object.keys(gun).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).forEach((k) => {
      (gun[k] || []).forEach((sn) => { (sn.h || []).forEach((h) => { if (kokId(h.i) === kok && (h.s || []).length) { out.push({ t: k, bas: sn.bas || 0, s: h.s }); gunVar[k] = 1; } }); });
    });
    ((S.hgec || {})[id] || (S.hgec || {})[kok] || []).forEach((g) => { if (g && g.t && !gunVar[g.t]) out.push({ t: g.t, bas: 0, ozet: g }); });
    out.sort((a, b) => (a.t < b.t ? 1 : a.t > b.t ? -1 : b.bas - a.bas));
    return out.slice(0, n || 10);
  }
  let hgCekildi = false;
  function hgListe(id, br) {
    const l = hareketOturumlari(id, 10);
    if (hesap && !hgCekildi) {
      hgCekildi = true; const d = new Date(); const ay = (x) => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0');
      const o = new Date(d.getFullYear(), d.getMonth() - 1, 1);
      Promise.all([gecmisAyCek(ay(d)), gecmisAyCek(ay(o))]).then(() => { if (altSayfa && altSayfa.tur === 'hareket-bilgi' && hareketOturumlari(id, 10).length !== l.length) { const sf = document.querySelector('.as-sayfa'); const st = sf ? sf.scrollTop : 0; render(); const y = document.querySelector('.as-sayfa'); if (y) y.scrollTop = st; } });
    }
    const setYaz = (z) => { const kg = oku(z[0]); const tk = z[1] == null || z[1] === '' ? '—' : esc(String(z[1])); return br !== 'tekrar' && !kg ? tk + ' ' + br : (kg ? sayi(kg, 2) + ' × ' : '') + tk; };
    const sat = l.map((o) => {
      const d = tgun(o.t); const gunAd = d.getDate() + ' ' + AY[d.getMonth()] + ' · ' + GUN_KISA[haftaGunu(d)];
      let setler = '', hacim = 0;
      if (o.s) {
        let ni = 0, nc = 0;
        setler = o.s.map((z) => { const tur = z[2]; if (tur !== 'i') hacim += (oku(z[0]) || 0) * (parseInt(z[1], 10) || 0); return '<li class="' + (tur === 'i' ? 'isn' : '') + '"><span>' + (tur === 'i' ? 'I' + (++ni) : tur === 'd' ? 'D' : String(++nc)) + '</span><b class="num">' + setYaz(z) + '</b></li>'; }).join('');
      } else { const g = o.ozet; setler = '<li class="ozet"><span>' + (g.s || 1) + '×</span><b class="num">' + (g.kg ? sayi(g.kg, 2) + ' × ' : '') + esc(String(g.tk || '—')) + '</b></li>'; }
      return '<li class="hg-oturum"><div class="hg-ust"><b class="num">' + gunAd + '</b>' + (hacim ? '<span class="num">' + sayi(Math.round(hacim)) + ' kg</span>' : o.ozet ? '<span>en ağır set</span>' : '') + '</div><ol class="hg-setler">' + setler + '</ol></li>';
    }).join('');
    return { n: l.length, html: l.length ? '<ol class="hg-liste">' + sat + '</ol>' : '<p class="gr-bos">Bu hareketi daha önce kaydetmedin. Bugünkü setlerin burada birikir.</p>' };
  }
  AS_EK['hareket-bilgi'] = (a) => {
    const id = a.id; if (!id) return null; const kid = kokId(id); const hr = D.HAREKET[kid] || { ad: kid };
    const sx = S.seans ? seansHareket(S.seans).find((y) => y.id === id) : null;
    const nasil = hr.ipucu ? esc(hr.ipucu) + (sx && sx.not ? ' <b>' + esc(sx.not) + '.</b>' : '') : '';
    const g = hgListe(id, a.b || 'tekrar');
    return { etiket: hr.ad + ' bilgisi', ic: '<h2 class="sik-bas">' + esc(hr.ad) + '<span class="nokta">.</span></h2>' + hareketGorsel(kid) +
      (nasil ? '<div class="hb-bolum"><span class="k">Nasıl yapılır</span><p class="hb-nasil">' + nasil + '</p></div>' : '') +
      '<div class="hb-bolum"><span class="k">Önceki antrenmanlar' + (g.n ? ' · son ' + g.n : '') + '</span>' + g.html + '</div>' +
      '<a class="metin-btn kucuk-metin" href="#/hareket/' + encodeURIComponent(kid) + '" style="align-self:center">Hareketin sayfası, grafik ve rekorlar' + IK.ok + '</a>' };
  };
  AS_EK['fb-daha'] = () => {
    const b = S.sonSeans; if (!b) return null; const t = fbTaslak || (fbTaslak = { zor: 0, iyi: [], agri: [], not: '' });
    const hap = (grup, deger, ad, secili) => '<button type="button" class="hap" data-act="fb" data-grup="' + grup + '" data-deger="' + esc(deger) + '" aria-pressed="' + secili + '">' + esc(ad) + '</button>';
    return { etiket: 'Daha fazla anlat', ic: '<h2 class="sik-bas">Daha fazla anlat<span class="nokta">.</span></h2>' +
      (b.kaslar.length ? '<div class="fb-bolum"><span class="k">Hangi kasları iyi hissettin?</span><div class="haplar">' + b.kaslar.map((g) => hap('iyi', g, g, t.iyi.indexOf(g) >= 0)).join('') + '</div></div>' : '') +
      '<div class="fb-bolum"><span class="k">Bir yerin ağrıdı mı?</span><div class="haplar">' + hap('agri', 'yok', 'Hayır', !t.agri.length && t.agriYok) + K.SAKATLIK.map((x) => hap('agri', x[0], x[1], t.agri.indexOf(x[0]) >= 0)).join('') + '</div>' +
        (t.agri.length ? '<span class="ik">Ağrı keskinse, şişlik ya da uyuşma varsa o bölgeyi dinlendir ve bir uzmana görün. <a href="#/koc" style="color:var(--kobalt-yazi);font-weight:700">Koça danış</a></span>' : '') + '</div>' +
      '<label class="fb-bolum"><span class="k">Not · isteğe bağlı</span><input id="fbNot" class="giris" data-in="fb-not" maxlength="200" value="' + esc(t.not) + '" placeholder="Ör. uykusuzdum."></label>' +
      '<button class="btn ana buyuk-btn" data-act="as-kapat">Tamam</button>' };
  };
  AS_EK['bitti-paylas'] = () => {
    const b = S.sonSeans; if (!b) return null;
    return { etiket: 'Kartı paylaş', ic: '<h2 class="sik-bas">Kartı paylaş<span class="nokta">.</span></h2>' + bkKutu(b) +
      (hesap ? '<div class="bk-akis"><span class="ik">Kartı akışa koy</span><div class="haplar"><button class="hap" data-act="kart-akis" data-kart="bitis" data-g="arkadas">Arkadaşlarıma</button><button class="hap" data-act="kart-akis" data-kart="bitis" data-g="herkes">Herkese, Keşfet’te de</button></div></div>' : '') +
      (b.hl && b.hl.length ? '<button class="btn cerceve" data-act="ka-sondan">Bu antrenmanı kayıtlılara ekle</button>' : '') };
  };
  function ekranBitti() {
    const b = S.sonSeans; if (!b) { location.hash = '#/'; return ''; }
    const t = fbTaslak || (fbTaslak = { zor: 0, iyi: [], agri: [], not: '' });
    const hap = (grup, deger, ad, secili) => '<button type="button" class="hap" data-act="fb" data-grup="' + grup + '" data-deger="' + esc(deger) + '" aria-pressed="' + secili + '">' + esc(ad) + '</button>';
    const soz = b.rekor ? (b.rekor === 1 ? 'Bir yeni rekor. Dün yapamadığını bugün yaptın.' : b.rekor + ' yeni rekor. Dün yapamadığını bugün yaptın.') : b.kisa ? 'Zor bir günde bile geldin. En önemli antrenman buydu.' : b.donus ? 'Uzun bir aradan sonra geri döndün. En zor set buydu.' : 'Kimse görmese de bu setler sayıldı.';
    return ust('', '<span class="alt">Antrenman bitti</span>') +
      '<section class="isik-kapak bitti-kapak"><span class="isik" aria-hidden="true"></span>' +
      '<span class="k">' + esc(b.ad) + '</span>' +
      '<h1 class="baslik">Bugün de geldin<span class="nokta">.</span></h1>' +
      '<p class="bitti-soz">' + soz + '</p>' +
      '<div class="bk-sayi num"><div><b>' + b.set + '</b><span>set</span></div><div><b>' + sayi(b.hacim) + '</b><span>kg</span></div><div><b>' + b.dk + '</b><span>dk</span></div>' + (b.rekor ? '<div class="rekor"><b>' + b.rekor + '</b><span>rekor</span></div>' : '') + '</div>' +
      (b.rozet && b.rozet.length ? '<a class="bk-rozet" href="' + (hesap ? '#/g/profil/rozet' : '#/profilim') + '">' + IK_ROZET + '<span class="bk-rozet-y"><b>' + (b.rozet.length === 1 ? 'Yeni rozet: ' + esc(b.rozet[0]) + '.' : b.rozet.length + ' yeni rozet.') + '</b><span>Bunu sen kazandın.</span></span>' + OK_SAG + '</a>' : '') + '</section>' +
      '<div class="izgara bitti-govde">' +
      (b.jam && jamV && jamV.uyeler ? jamTablo(jamV.uyeler) + '<button class="metin-btn genis" data-act="jam-yenile">Sıralamayı yenile</button>' : '') +
      '<div class="t genis fb-kutu fb-tek"><span class="fb-soru">Nasıl geçti?</span><div class="haplar">' + ZORLUK.map((z, i) => hap('zor', i + 1, z, t.zor === i + 1)).join('') + '</div>' +
        '<button type="button" class="fb-daha" data-act="as-ac" data-tur="fb-daha"><span class="yigin" style="gap:1px"><b>Daha fazla anlat</b><span class="ik">' + (fbOzet(t) || 'kaslar, ağrı, not') + '</span></span>' + OK_SAG + '</button></div>' +
      '<button class="btn ana buyuk-btn genis" data-act="fb-kaydet">Tamam' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>' +
      '<button class="btn cerceve genis" data-act="as-ac" data-tur="bitti-paylas">Kartı paylaş</button>' +
      '</div>';
  }

  /* ---------- takviyeler ---------- */
  const TAKVIYE_HAZIR = [['Kreatin', '5 g'], ['Sitrülin', ''], ['Whey protein', '1 ölçek (30 g)'], ['D vitamini', ''], ['Omega-3', ''], ['Magnezyum', ''], ['Multivitamin', ''], ['Çinko', ''], ['B12 vitamini', ''], ['Kafein', ''], ['Beta-alanin', ''], ['Elektrolit', '']];
  const TK_BIRIM = ['g', 'mg', 'mcg', 'IU', 'kapsül', 'tablet', 'ölçek', 'damla', 'ml', 'adet'];
  let tkDuzen = null;
  const tkDozAyir = (d) => { const m = /^\s*([\d.,]+)\s*(.*)$/.exec(d || ''); return m ? [m[1], m[2] || 'g'] : ['', 'g']; };
  function tkForm(x) {
    const dz = tkDozAyir(x && x.doz);
    return '<form class="tk-form" data-form="takviye" novalidate>' + (x ? '<input type="hidden" name="id" value="' + x.id + '">' : '') +
      '<label class="mini"><span>Adı</span><input name="ad" maxlength="40" required value="' + esc(x ? x.ad : '') + '" placeholder="Ör. L-karnitin"></label>' +
      '<div class="tk-doz"><label class="mini"><span>Miktar</span><input name="miktar" inputmode="decimal" value="' + esc(dz[0]) + '" placeholder="5"></label>' +
      '<label class="mini"><span>Birim</span><select name="birim">' + TK_BIRIM.map((b) => '<option' + (b === dz[1] ? ' selected' : '') + '>' + b + '</option>').join('') + '</select></label></div>' +
      '<label class="mini"><span>Ne zaman</span><select name="zaman"><option value="">Fark etmez</option>' + TAKVIYE_ZAMAN.map((z) => '<option value="' + z[0] + '"' + (x && x.zaman === z[0] ? ' selected' : '') + '>' + z[1] + '</option>').join('') + '</select></label>' +
      '<div class="haplar"><button class="btn ana kucuk" type="submit">' + (x ? 'Kaydet' : 'Listeme ekle') + '</button>' + (x ? '<button type="button" class="btn cerceve kucuk" data-act="tk-duzen" data-id="">Vazgeç</button>' : '') + '</div></form>';
  }
  /* ---------- hatırlatıcılar: su, takviye, antrenman (Web Push; isteyen açar, istediği an kapatır) ---------- */
  const HAT_VAR = { su: false, suAralik: 120, suBas: '09:00', suBit: '21:00', takviye: false, sabah: '08:30', ogle: '13:00', aksam: '20:00', antrenman: false, antrenmanSaat: '18:00' };
  const hatAyar = () => Object.assign({}, HAT_VAR, (S.ayar || {}).hat || {});
  const pushVar = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const iosTarayici = () => iosMu() && !(window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches);
  const saatEkle = (hhmm, dk) => { const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || '18:00'); const t = ((+m[1] * 60 + +m[2] + dk) % 1440 + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
  function hatPlan() {
    const a = hatAyar(); const p = { tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Istanbul'), takviye: [] };
    // önümüzdeki 14 günün planlı antrenmanları (haftalık plan + takvim değişiklikleri)
    const gunler = {}; for (let i = 0; i < 14; i++) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); const g = gunIcin(d); const k = tarihKey(d); if (g && !(S.gunluk[k] && S.gunluk[k].antrenman)) gunler[k] = g.ad; }
    if (a.su) { p.su = { bas: a.suBas, bit: a.suBit, aralik: a.suAralik }; try { p.su.hedef = suHedef(); } catch (e) { /* hedef yoksa metin hedefsiz gider */ } }
    if (a.antrenman && Object.keys(gunler).length) p.antrenman = { saat: a.antrenmanSaat, gunler };
    if (a.takviye) (S.takviye || []).forEach((t) => {
      const z = t.zaman || 'sabah';
      if (z === 'once' || z === 'sonra') { if (Object.keys(gunler).length) p.takviye.push({ ad: t.ad, doz: t.doz || '', saat: saatEkle(a.antrenmanSaat, z === 'once' ? -30 : 90), gunler: Object.keys(gunler) }); }
      else p.takviye.push({ ad: t.ad, doz: t.doz || '', saat: a[z] || a.sabah });
    });
    return p;
  }
  const hatAcikMi = () => { const a = hatAyar(); return a.su || a.takviye || a.antrenman; };
  function b64uDiz(s) { const p = '='.repeat((4 - (s.length % 4)) % 4); const b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, (c) => c.charCodeAt(0)); }
  let hatZ = null; let hatSon = ''; let hatDurum = '';
  async function hatAbonelik(olustur) {
    const reg = await navigator.serviceWorker.ready; let ab = await reg.pushManager.getSubscription();
    if (!ab && olustur) {
      const k = await fetch('/api/comeback/hatirlat/anahtar', { credentials: 'same-origin' }).then((x) => x.json());
      ab = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uDiz(k.anahtar) });
    }
    return ab;
  }
  async function hatEsitle(zorla) {
    if (!pushVar() || !hesap || hesap.rol === 'demo') return;
    try {
      if (!hatAcikMi()) { const ab = await hatAbonelik(false); if (ab) { await fetch('/api/comeback/hatirlat/cik', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ uc: ab.endpoint }) }); await ab.unsubscribe(); } hatSon = ''; return; }
      if (Notification.permission !== 'granted') return;
      const plan = hatPlan(); const ab = await hatAbonelik(true); const imza = ab.endpoint + JSON.stringify(plan);
      if (!zorla && imza === hatSon) return;
      const r = await fetch('/api/comeback/hatirlat/abone', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ abonelik: ab.toJSON(), plan }) });
      if (r.ok) { hatSon = imza; hatDurum = ''; } else hatDurum = 'Hatırlatıcılar kaydedilemedi. Biraz sonra tekrar denenecek.';
    } catch (e) { hatDurum = 'Bu cihaz bildirimleri desteklemiyor ya da izin kapalı.'; }
  }
  const hatPlanla = () => { clearTimeout(hatZ); hatZ = setTimeout(() => hatEsitle(false), 4000); };
  function hatSatir(tur, baslik, alt) { const a = hatAyar(); return '<button class="ayar-satir" data-act="hat-ac" data-tur="' + tur + '" aria-pressed="' + !!a[tur] + '" style="background:none;padding:12px 0;border-top:1px solid var(--zemin)"><span class="yigin" style="min-width:0"><b>' + baslik + '</b><span class="ik">' + alt + '</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button>'; }
  const hatSaat = (alan, deger, etiket) => '<label class="mini hat-saat"><span>' + etiket + '</span><input type="time" data-hat="' + alan + '" value="' + esc(deger) + '" step="300"></label>';
  function hatirlatKutu() {
    const a = hatAyar();
    if (!pushVar()) return '<div class="t genis" style="gap:6px"><span class="k">Hatırlatıcılar</span><span class="ik">' + (iosMu() ? 'iPhone’da hatırlatıcılar için COMEBACK.’ı ana ekrana ekle (Paylaş → Ana Ekrana Ekle), sonra oradan aç.' : 'Bu tarayıcı bildirimleri desteklemiyor.') + '</span></div>';
    if (!hesap || hesap.rol === 'demo') return '<div class="t genis" style="gap:6px"><span class="k">Hatırlatıcılar</span><span class="ik">Hatırlatıcılar için hesabınla giriş yap.</span></div>';
    const izinYok = Notification.permission === 'denied';
    return '<div class="t genis hat-kutu" style="gap:0"><span class="k" style="padding-bottom:4px">Hatırlatıcılar</span>' +
      '<span class="ik" style="padding-bottom:8px">İstediğini aç, istediğin an kapat. Uygulama kapalıyken de gelir.</span>' +
      (izinYok ? '<span class="hata" style="padding:8px 0">Bildirim izni kapalı. Telefonun ayarlarından COMEBACK. için bildirimlere izin ver.</span>' : '') +
      hatSatir('su', 'Su', 'Gün içinde belli aralıklarla bir bardak su.') +
      (a.su ? '<div class="hat-ayar"><div class="haplar">' + [[60, 'Saatte bir'], [120, '2 saatte bir'], [180, '3 saatte bir']].map((x) => '<button class="hap" data-act="hat-aralik" data-deger="' + x[0] + '" aria-pressed="' + (a.suAralik === x[0]) + '">' + x[1] + '</button>').join('') + '</div><div class="hat-saatler">' + hatSaat('suBas', a.suBas, 'Başlangıç') + hatSaat('suBit', a.suBit, 'Bitiş') + '</div></div>' : '') +
      hatSatir('takviye', 'Takviye', (S.takviye || []).length ? 'Listendeki ' + S.takviye.length + ' takviye, seçtiğin zamanda.' : 'Önce takviye listeni oluştur.') +
      (a.takviye ? '<div class="hat-ayar"><div class="hat-saatler">' + hatSaat('sabah', a.sabah, 'Sabah') + hatSaat('ogle', a.ogle, 'Öğle') + hatSaat('aksam', a.aksam, 'Akşam') + '</div><span class="ik">Antrenman öncesi olanlar antrenmandan 30 dk önce, sonrası olanlar 1,5 saat sonra gelir.</span>' + ((S.takviye || []).length ? '' : '<a class="metin-btn" href="#/takviye" style="color:var(--kobalt-yazi);padding:6px 0">Takviyelerimi ekle →</a>') + '</div>' : '') +
      hatSatir('antrenman', 'Antrenman', 'Yalnızca planladığın günlerde.') +
      (a.antrenman ? '<div class="hat-ayar"><div class="hat-saatler">' + hatSaat('antrenmanSaat', a.antrenmanSaat, 'Saat') + '</div></div>' : '') +
      (hatAcikMi() && Notification.permission === 'granted' ? '<button class="metin-btn" data-act="hat-dene" style="color:var(--kobalt-yazi);padding:12px 0 2px;text-align:left">Deneme bildirimi gönder</button>' : '') +
      (hatDurum ? '<span class="ik" style="padding-top:6px">' + esc(hatDurum) + '</span>' : '') + '</div>';
  }
  // takviye hatırlatıcısı: takviye kutusunun başlığındaki "Hatırlat" düğmesi cam açılır pencerede açılır (cam yoksa Ayarlar › Hatırlatıcılar'a gider)
  function tkHatPop() {
    const a = hatAyar(); const acik = !!a.takviye; let ic;
    if (!pushVar()) ic = '<b>Takviye hatırlatıcısı</b><span class="ik">' + (iosMu() ? 'iPhone’da hatırlatıcılar için COMEBACK.’ı ana ekrana ekle (Paylaş → Ana Ekrana Ekle), sonra oradan aç.' : 'Bu tarayıcı bildirimleri desteklemiyor.') + '</span>';
    else if (!hesap || hesap.rol === 'demo') ic = '<b>Takviye hatırlatıcısı</b><span class="ik">Hatırlatıcılar için hesabınla giriş yap.</span>';
    else ic = '<button class="ayar-satir tk-pop-ac" data-act="tk-hat" aria-pressed="' + acik + '"><span class="yigin" style="min-width:0"><b>Takviye hatırlatıcısı</b><span class="ik">Seçtiğin saatte gelir, uygulama kapalıyken de.</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button>' +
      '<div class="hat-saatler"' + (acik ? '' : ' hidden') + '>' + hatSaat('sabah', a.sabah, 'Sabah') + hatSaat('ogle', a.ogle, 'Öğle') + hatSaat('aksam', a.aksam, 'Akşam') + '</div>' +
      (Notification.permission === 'denied' ? '<span class="hata">Bildirim izni kapalı. Telefonun ayarlarından COMEBACK. için bildirimlere izin ver.</span>' : '');
    return '<a class="metin-btn kucuk-metin tk-hat-tus" href="#/ayar/hatirlat" data-cam-pop="tkHatPop">Hatırlat</a><template id="tkHatPop">' + ic + '</template>';
  }
  const TAKVIYE_ZAMAN = [['sabah', 'Sabah'], ['ogle', 'Öğle'], ['aksam', 'Akşam'], ['once', 'Antrenman öncesi'], ['sonra', 'Antrenman sonrası']];
  function takviyeKutu(g) {
    const l = S.takviye || [];
    if (!l.length) return '<a class="t genis takviye-kutu" href="#/takviye" style="flex-direction:row;align-items:center;justify-content:space-between"><span class="yigin"><span class="k b-baslik">' + bIk('takviye') + 'Takviyeler</span><b>Kreatin, vitamin, sitrülin… takip et</b></span>' + IK.ok.replace('<svg', '<svg width="20" height="20" style="fill:none;stroke:currentColor;stroke-width:2.4;flex:none"') + '</a>';
    const al = (g.takviye || {}); const n = l.filter((x) => al[x.id]).length;
    return '<div class="t genis takviye-kutu"><div class="satir"><span class="k b-baslik">' + bIk('takviye') + 'Takviyeler · ' + n + ' / ' + l.length + '</span><span class="tk-bas-tus">' + tkHatPop() + '<a class="metin-btn kucuk-metin" href="#/takviye">Düzenle</a></span></div><div class="haplar">' +
      l.map((x) => '<button class="hap takviye' + (al[x.id] ? ' alindi' : '') + '" data-act="tk-al" data-id="' + x.id + '" aria-pressed="' + !!al[x.id] + '">' + (al[x.id] ? IK.tik.replace('<svg', '<svg width="14" height="14" style="fill:none;stroke:currentColor;stroke-width:3"') : '') + esc(x.ad) + (x.doz ? ' · ' + esc(x.doz) : '') + '</button>').join('') + '</div></div>';
  }
  function ekranTakviye() {
    if (!S.profil) return ekranKarsilama();
    const l = S.takviye || []; const g = gun();
    const ayGun = Object.keys(S.gunluk).filter((k) => k >= tarihKey(new Date(Date.now() - 29 * 864e5)));
    return ust(geri('#/beslenme'), '<span class="alt">Takviye takibi</span>') +
      '<h1 class="baslik">Takviyeler<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      (l.length ? '<div class="t genis" style="padding:12px 16px 4px"><span class="k">Listem · bugün işaretle</span><div class="liste">' + l.map((x) => {
        const say = ayGun.filter((k) => S.gunluk[k].takviye && S.gunluk[k].takviye[x.id]).length;
        if (tkDuzen === x.id) return '<div class="tk-duzen-satir">' + tkForm(x) + '</div>';
        return '<div><button class="tk-tik" data-act="tk-al" data-id="' + x.id + '" aria-pressed="' + !!((g.takviye || {})[x.id]) + '" aria-label="' + esc(x.ad) + ' bugün alındı">' + IK.tik + '</button><div class="ad"><b>' + esc(x.ad) + '</b><span class="ik num">' + [x.doz, (TAKVIYE_ZAMAN.find((z) => z[0] === x.zaman) || ['', ''])[1], 'son 30 günde ' + say + ' gün'].filter(Boolean).join(' · ') + '</span></div><button class="metin-btn kucuk-metin" data-act="tk-duzen" data-id="' + x.id + '">Düzenle</button><button class="sil" data-act="tk-sil" data-id="' + x.id + '" aria-label="' + esc(x.ad) + ' listeden çıkar">' + IK.kapat + '</button></div>';
      }).join('') + '</div></div>' : bosEkran('Takviye listen boş', 'Aşağıdan seç ya da kendin yaz; her gün aldığında tek dokunuşla işaretlersin.')) +
      '<div class="t genis" style="gap:10px"><span class="k">Hızlı ekle</span><input id="tkAra" type="search" autocomplete="off" enterkeyhint="search" placeholder="Takviye ara: kreatin, D vitamini…" aria-label="Takviye ara"><div class="haplar tk-hazir-l">' + TAKVIYE_HAZIR.filter((h) => !l.some((x) => x.ad === h[0])).map((h) => '<button class="hap" data-act="tk-hazir" data-ad="' + esc(h[0]) + '" data-doz="' + esc(h[1]) + '">+ ' + esc(h[0]) + '</button>').join('') + '<button class="hap tk-yeni" data-act="tk-hazir" data-ad="" data-doz="" hidden></button></div><span class="ik tk-ara-yok" hidden>Listede yok. Adıyla eklemek için dokun.</span></div>' +
      '<details class="t genis ac-kutu"><summary><b>Listede yok mu? Kendin ekle</b><span class="ik">Ad, etiketteki miktar, zaman</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>' + tkForm(null) + '</details>' +
      '<p class="not genis">Burası yalnızca takip içindir. Doz ve kullanım için ürün etiketine uy; ilaç kullanıyorsan ya da bir rahatsızlığın varsa önce doktoruna danış.</p>' +
      '</div>';
  }

  /* ---------- rozet tasarımları ---------- */
  const ROZET_IK = {
    bayrak: '<path d="M18 33V15m0 0h11l-2 3.5 2 3.5H18"/>',
    dambil: '<path d="M15 24h18M14 19v10M34 19v10M11 21v6M37 21v6"/>',
    alev: '<path d="M24 34c-4.4 0-7-2.8-7-6.6 0-3.6 2.6-5.6 4-8.4.6 2 1.6 3 2.8 3.4-.2-3 .8-5.8 3.2-8.4.4 3.4 4 5.8 4 10.8 0 5-3 9.2-7 9.2z"/>',
    kupa: '<path d="M18 15h12v5a6 6 0 0 1-12 0zM18 17h-3a3 3 0 0 0 3 5M30 17h3a3 3 0 0 1-3 5M24 26v5M19.5 33h9"/>',
    donus: '<path d="M31.5 20.5A8.5 8.5 0 1 0 32 27M32 15v6h-6"/>',
    takvim: '<rect x="14" y="16" width="20" height="18" rx="3"/><path d="M14 22h20M19 13v5M29 13v5M20 28l2.6 2.4L28 25.5"/>',
    tabak: '<circle cx="25" cy="25" r="8"/><circle cx="25" cy="25" r="4"/><path d="M13 15v6a2 2 0 0 0 2 2v11M15 15v6M17 15v6"/>'
  };
  // Rozet teması: ağırlık plakası. Sayılı rozetlerde sayı plakanın yüzüne basılı, diğerlerinde simge.
  // kademe: 1 limon, 2 kobalt, 3 siyah (zor olanlar)
  const ROZET_GORSEL = {
    ilk: ['bayrak', '', '', 1], a10: ['', '10', 'ANTRENMAN', 1], a25: ['', '25', 'ANTRENMAN', 2], a50: ['', '50', 'ANTRENMAN', 3],
    s7: ['alev', '7', 'GÜN SERİ', 1], s30: ['alev', '30', 'GÜN SERİ', 3], r1: ['kupa', '', '', 1], r10: ['kupa', '10', 'REKOR', 3],
    donus: ['donus', '', '', 2], hafta: ['takvim', '', '', 2], beslenme: ['tabak', '7', 'GÜN ÖĞÜN', 2]
  };
  /* Sahne rozetleri (23 Kasım): her branşa bir illüstrasyon; sayı ve kademe halkası kodda.
     kademe: 1 limon, 2 kobalt, 3 siyah (gecede beyaz), 4 krom. Sahnesi olmayan rozet eski plakayla çizilir. */
  const RZ_SAHNE = { ilk: ['fitness', '1', 1], a10: ['fitness', '10', 1], a25: ['fitness', '25', 2], a50: ['fitness', '50', 3], a100: ['fitness', '100', 4],
    h4: ['seri', '4', 2], h12: ['seri', '12', 3], r1: ['rekor', '1', 1], r10: ['rekor', '10', 3], donus: ['donus', '', 2], hafta: ['hafta', '', 2], beslenme: ['beslenme', '7', 1] };
  // branş → sahne (ilgi alanları)
  const BRANS_SAHNE = { fitness: 'fitness', kalistenik: 'kalistenik', crossfit: 'hiit', hiit: 'hiit', kosu: 'kosu', yuruyus: 'kosu', yuzme: 'yuzme', yoga: 'yoga', pilates: 'yoga', futbol: 'futbol', basketbol: 'basketbol', tenis: 'tenis', padel: 'tenis', boks: 'boks', kickboks: 'boks', dovus: 'boks' };
  function bransRozet(sahne, kd, no, boy) {
    return '<span class="rzs kd' + Math.max(1, kd) + (kd ? '' : ' kilit') + '" style="--b:' + boy + 'px">' + RZ_NOKTA + '<img src="rozet/' + sahne + '.webp?v=1" alt="" loading="lazy" decoding="async">' + (no ? '<b class="num">' + no + '</b>' : '') + '</span>';
  }
  const RZ_NOKTA = (() => { let h = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; h += '<circle cx="' + (50 + 46.4 * Math.cos(a)).toFixed(2) + '" cy="' + (50 + 46.4 * Math.sin(a)).toFixed(2) + '" r=".9"/>'; } return '<svg class="rzs-nk" viewBox="0 0 100 100" aria-hidden="true">' + h + '</svg>'; })();
  const rozetKademe = (id) => (RZ_SAHNE[id] ? RZ_SAHNE[id][2] : (ROZET_GORSEL[id] || [0, 0, 0, 2])[3]);
  function rozetGorsel(id, acik, boy, mini) {
    const z = RZ_SAHNE[id];
    if (!z) return '<span class="rzs-eski' + (mini ? ' mini' : '') + '" style="--b:' + boy + 'px">' + rozetSvg(id, acik) + '</span>';
    return '<span class="rzs kd' + z[2] + (acik ? '' : ' kilit') + (mini ? ' mini' : '') + '" style="--b:' + boy + 'px">' + (mini ? '' : RZ_NOKTA) + '<img src="rozet/' + z[0] + '.webp?v=1" alt="" loading="lazy" decoding="async">' + (mini || !z[1] ? '' : '<b class="num">' + z[1] + '</b>') + '</span>';
  }
  // Unvan işaretleri: kazanılmaz, verilir. Seçilen rozetten ayrı, her zaman isim yanında.
  const UNVAN = { kurucu: 'Kurucu', ekip: 'COMEBACK. ekibi', koc: 'Koç' };
  function unvanSvg(un, boy) {
    if (!UNVAN[un]) return '';
    const kucuk = boy < 40; const id = 'uy' + un + boy;
    const yazi = { kurucu: 'KURUCU · COMEBACK. · KURUCU · COMEBACK. ·', ekip: 'COMEBACK. EKİBİ · COMEBACK. EKİBİ ·', koc: 'KOÇ · COMEBACK. · KOÇ · COMEBACK. ·' }[un];
    const ic = { kurucu: '<path class="uv-dolu" d="M50 31l5.4 11.9 12.9 1.4-9.6 8.7 2.8 12.7L50 59.2 38.5 65.7l2.8-12.7-9.6-8.7 12.9-1.4z"/>',
      ekip: kucuk ? '<path class="uv-dolu" d="M50 18l26 10v20c0 16-11 28-26 33-15-5-26-17-26-33V28z"/><path class="uv-cizgi" style="stroke:var(--kobalt);stroke-width:7" d="M38 49l8 8 16-17"/>' : '<text class="uv-dolu" x="50" y="53.5" text-anchor="middle" font-size="10" font-weight="900" letter-spacing="-.4">COMEBACK.</text>',
      // hoca: boyuna asılan kart (askı ipi + kart); kim hoca herkes bir bakışta anlasın
      koc: kucuk ? '<g class="uv-cizgi" style="stroke-width:7"><path d="M33 16l17 24 17-24"/></g><rect class="uv-dolu" x="29" y="40" width="42" height="46" rx="7"/><rect class="uv-delik" x="43" y="45" width="14" height="5" rx="2.5"/><rect class="uv-delik" x="37" y="60" width="26" height="5" rx="2.5"/><rect class="uv-delik" x="37" y="71" width="17" height="5" rx="2.5"/>'
        : '<g class="uv-cizgi"><path d="M38 24l12 17 12-17"/></g><rect class="uv-dolu" x="36" y="41" width="28" height="32" rx="5"/><rect class="uv-delik" x="45.5" y="44.5" width="9" height="3.4" rx="1.7"/><rect class="uv-delik" x="40" y="55" width="20" height="3.4" rx="1.7"/><rect class="uv-delik" x="40" y="62" width="12" height="3.4" rx="1.7"/>',
      }[un];
    const halka = kucuk ? '' : '<defs><path id="' + id + '" d="M50 50m-39.5 0a39.5 39.5 0 1 1 79 0a39.5 39.5 0 1 1-79 0"/></defs><text class="uv-dolu" font-size="6.4" font-weight="800"><textPath href="#' + id + '" textLength="246" lengthAdjust="spacing">' + yazi + '</textPath></text><circle class="uv-ic" cx="50" cy="50" r="31"/>';
    return '<span class="uv uv-' + un + '" style="--b:' + boy + 'px" role="img" aria-label="' + UNVAN[un] + '" title="' + UNVAN[un] + '"><svg viewBox="0 0 100 100">' + halka + ic + '</svg></span>';
  }
  // isim + kademe renginde nokta + unvan + öne çıkan rozet (forum, sıralama, profil)
  function isimEk(o) {
    o = o || {}; const vt = o.vt && (RZ_SAHNE[o.vt] || ROZET_GORSEL[o.vt]) ? o.vt : '';
    return '<i class="isim-nk" aria-hidden="true"></i>' + (o.un ? unvanSvg(o.un, 18) : '') + (vt ? rozetGorsel(vt, true, 18, true) : '');
  }
  function rozetSvg(id, acik) {
    const g = ROZET_GORSEL[id] || ['bayrak', '', '', 1];
    // plakanın kenarındaki tutma çentikleri
    let centik = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; const x1 = 32 + Math.cos(a) * 27.5, y1 = 32 + Math.sin(a) * 27.5, x2 = 32 + Math.cos(a) * 30.2, y2 = 32 + Math.sin(a) * 30.2; centik += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1); }
    const ic = g[1]
      ? (g[0] ? '<g class="rz-ik kucuk" transform="translate(24.8 8.2) scale(.3)">' + ROZET_IK[g[0]] + '</g>' : '') +
        '<text class="rz-no" x="32" y="' + (g[0] ? 39.5 : 37.5) + '" text-anchor="middle" font-size="' + (g[1].length > 1 ? 19 : 22) + '">' + g[1] + '</text>' +
        '<text class="rz-alt" x="32" y="' + (g[0] ? 47.5 : 46) + '" text-anchor="middle" font-size="' + (g[2].length > 8 ? 4.6 : 5.2) + '">' + g[2] + '</text>'
      : '<g class="rz-ik" transform="translate(9.6 8.6) scale(.93)">' + ROZET_IK[g[0]] + '</g>';
    return '<svg class="rozet-svg kd' + g[3] + '" viewBox="0 0 64 64" aria-hidden="true"><circle class="rz-kenar" cx="32" cy="32" r="31"/><path class="rz-centik" d="' + centik + '"/><circle class="rz-yuz" cx="32" cy="32" r="25.5"/><circle class="rz-halka" cx="32" cy="32" r="22.5"/>' + ic + '</svg>';
  }

  const pdAcik = new Set();
  // taslaktaki bloğun hafta hafta önizlemesi (kaydetmeden önce görünsün)
  function blokOnizleme(pr) {
    const b = pr.blok; if (!b || !Array.isArray(b.haftalar) || !b.haftalar.length) return '';
    return '<div class="t genis blok-onizle"><div class="satir"><span class="yigin" style="gap:2px"><span class="k">Blok · ' + b.hafta + ' hafta</span><b style="font-size:17px">' + esc(b.ad || pr.ad || 'Blok') + '</b></span><button type="button" class="metin-btn kucuk-metin" data-act="pd-blok-sil">Bloğu kaldır</button></div>' +
      '<ol class="blok-liste">' + b.haftalar.map((w, i) => '<li><span class="blok-no num">' + (i + 1) + '</span><span class="yigin" style="gap:1px;min-width:0"><span class="k">' + (BLOK_ODAK[w.odak] || 'Hafta') + (w.set_fark ? ' · ' + (w.set_fark > 0 ? '+' : '') + w.set_fark + ' set' : '') + (w.rir ? ' · ' + esc(w.rir) : '') + '</span>' + (w.not ? '<span class="ik">' + esc(w.not) + '</span>' : '') + '</span></li>').join('') + '</ol>' +
      '<span class="ik">' + (b.bas ? 'Blok ' + esc(b.bas.split('-').reverse().slice(0, 2).join('.')) + ' haftasında başladı.' : 'Kaydettiğin hafta 1. hafta sayılır.') + ' Kilolar her zamanki gibi kendiliğinden ilerler.</span></div>';
  }
  // program ekranının yan işleri: tek kartta satırlar, dokununca altında açılır
  let pdBolum = '';
  let prPlan = 'ay';
  function pdYanKart(pr, an, yorum) {
    const on = pHoca ? [] : hisOneriler(30); const bos = !pr.gunler.some((g) => g.hareketler.length);
    const acik = pdBolum || (!pHoca && (bos || pAnlatYuk || pAnlatNot) ? 'kur' : '') || (pYorumYuk ? 'yorum' : '');
    const onKim = on.length ? kisaKimlik(on.join('|')) : ''; const yeniOn = !!onKim && (S.ayar || {}).oneriGor !== onKim && acik !== 'oneri';
    const sat = (id, baslik, alt, nokta) => '<button type="button" class="mn-satir pd-yan-satir" data-act="pd-bolum" data-b="' + id + '" aria-expanded="' + (acik === id) + '"><span class="mn-yazi"><b>' + baslik + (nokta ? '<i class="pd-yan-nk" role="img" aria-label="yeni"></i>' : '') + '</b><span>' + alt + '</span></span><svg class="mn-ok pd-yan-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>';
    const satirlar = [
      on.length ? sat('oneri', 'Koçun ' + on.length + ' önerisi var', 'Antrenman notlarına göre', yeniOn) : '',
      sat('yorum', 'Koç yorumu', pr.yorum ? 'Programın geneli' : 'Programını ' + esc(adaYonelme(kocAdi())) + ' yorumlat'),
      an.hacim ? sat('set', 'Haftalık set', 'Kas başına dağılım' + (an.uyari.length ? ' · ' + an.uyari.length + ' uyarı' : '')) : '',
      pHoca ? '' : sat('kur', 'Koç kursun', bos ? 'Nasıl bir program istediğini anlat' : 'Baştan program')
    ].join('');
    let govde = '';
    if (acik === 'oneri') govde = hisOneriKutu(30);
    else if (acik === 'yorum') govde = yorum + '<button type="button" class="btn siyah genis" data-act="pd-yorum"' + (pYorumYuk ? ' disabled' : '') + '>' + (pYorumYuk ? 'Yorumlanıyor…' : (pr.yorum ? 'Yeniden yorumlat' : esc(adaYonelme(kocAdi())) + ' yorumlat')) + IK.ok + '</button>';
    else if (acik === 'set') govde = planHacim({ hacim: an.hacim, hacimHedef: an.hacimHedef }) + (an.uyari.length ? '<div class="t genis"><span class="k">Dikkat</span><ul class="madde">' + an.uyari.map((u) => '<li>' + esc(u) + '</li>').join('') + '</ul></div>' : '');
    else if (acik === 'kur') govde = anlatKutu(pr).replace('<details class="t genis anlat">', '<details class="t genis anlat" open>');
    return '<section class="mn-grup genis pd-yan" aria-label="Koç ve döküm"><div class="mn-kutu">' + satirlar + '</div></section>' + govde;
  }
  function ekranProgramDuzen() {
    if (!S.profil && !pHoca) return ekranKarsilama();
    const pr = ptaslakAl();
    const an = M.ozelAnaliz(pr.gunler, pProfil());
    const gunler = pr.gunler.map((g, gi) => {
      const satirlar = g.hareketler.map((x, i) => {
        const h = D.HAREKET[x.id] || { ad: x.id, kas: '' };
        return '<div class="pd-hareket" data-g="' + gi + '" data-i="' + i + '"><div class="pd-bas"><div class="yigin" style="min-width:0"><a class="hareket-ad" href="#/hareket/' + encodeURIComponent(x.id) + '"><b>' + esc(h.ad) + '</b></a><span class="ik">' + esc(h.kas || '') + (x.birim !== 'tekrar' ? ' · ' + BIRIM[x.birim].toLowerCase() : '') + '</span></div>' +
          (g.hareketler.length > 1 ? '<button type="button" class="pd-tut" data-g="' + gi + '" data-i="' + i + '" aria-label="' + esc(h.ad) + ': tutup sürükle ya da ok tuşlarıyla taşı"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg></button>' : '') + '</div>' +
          '<div class="pd-kontrol"><div class="pd-sayac" role="group" aria-label="Set sayısı"><button type="button" data-act="pd-set" data-g="' + gi + '" data-i="' + i + '" data-yon="-1" aria-label="Set azalt">−</button><span class="num">' + (+x.set || 0) + '<small>set</small></span><button type="button" data-act="pd-set" data-g="' + gi + '" data-i="' + i + '" data-yon="1" aria-label="Set artır">+</button></div>' +
          '<label class="pd-tekrar"><span class="gizli">' + esc(h.ad) + ' ' + BIRIM[x.birim].toLowerCase() + '</span><input data-pd="tekrar" data-g="' + gi + '" data-i="' + i + '" value="' + esc(x.tekrar) + '" inputmode="text" maxlength="7" aria-label="' + esc(h.ad) + ' ' + BIRIM[x.birim].toLowerCase() + '"><small>' + BIRIM[x.birim].toLowerCase() + '</small></label>' +
          '<button type="button" class="pd-isinma" data-act="pd-isinma" data-g="' + gi + '" data-i="' + i + '" aria-label="Isınma seti sayısı: ' + (x.isinmaSet || 0) + '. Değiştirmek için dokun">Isınma <b class="num">' + (x.isinmaSet || 0) + '</b></button>' +
          '<div class="pd-is"><button type="button" class="pd-ikon" data-act="pd-sil" data-g="' + gi + '" data-i="' + i + '" aria-label="' + esc(h.ad) + ' çıkar">' + IK.kapat + '</button></div></div></div>' +
          (i < g.hareketler.length - 1 && !(i > 0 && g.hareketler[i - 1].ss) ? '<button type="button" class="pd-ss" data-act="pd-ss" data-g="' + gi + '" data-i="' + i + '" aria-pressed="' + !!x.ss + '" aria-label="' + esc(h.ad) + ' ile sonraki hareketi süper set yap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>' + (x.ss ? 'Süper set · aralarında dinlenme yok' : 'Süper set yap') + '</button>' : '');
      }).join('');
      const acik = pdAcik.has(gi);
      const ozetSatir = '<button type="button" class="pd-gun-ac" data-act="pd-gun-ac" data-g="' + gi + '" aria-expanded="' + acik + '"><span class="yigin" style="min-width:0"><b>' + esc(g.ad) + '</b><span class="ik num">' + (g.hafta != null && g.hafta >= 0 ? GUN_AD[g.hafta] + ' · ' : '') + g.hareketler.length + ' hareket · ~' + an.dk[gi] + ' dk</span></span><svg class="pd-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>';
      if (!acik) return '<section class="t genis pd-gun kapali" id="pdgun-' + gi + '" aria-label="' + esc(g.ad) + '">' + ozetSatir + '</section>';
      return '<section class="t genis pd-gun" id="pdgun-' + gi + '" aria-label="' + esc(g.ad) + '">' + ozetSatir.replace('class="pd-gun-ac"', 'class="pd-gun-ac acik"') +
        '<div class="satir" style="gap:8px"><input class="pd-gunad" data-pd="gunad" data-g="' + gi + '" value="' + esc(g.ad) + '" maxlength="24" aria-label="Gün adı"><span class="ik num">~' + an.dk[gi] + ' dk</span>' +
        (pr.gunler.length < 7 && g.hareketler.length ? '<button type="button" class="pd-ikon" data-act="pd-gunkopya" data-g="' + gi + '" aria-label="' + esc(g.ad) + ' gününü kopyala" title="Günü kopyala"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A1.5 1.5 0 0 1 6.5 5H15"/></svg></button>' : '') +
        (pr.gunler.length > 1 ? '<button type="button" class="pd-ikon" data-act="pd-gunsil" data-g="' + gi + '" aria-label="' + esc(g.ad) + ' gününü sil">' + IK.kapat + '</button>' : '') + '</div>' +
        '<div class="haplar pd-hafta" role="group" aria-label="Haftanın günü">' + GUN_KISA.map((k, h) => { const dolu = pr.gunler.some((y, yi) => yi !== gi && y.hafta === h); return '<button type="button" class="hap" data-act="pd-hafta" data-g="' + gi + '" data-h="' + h + '" aria-pressed="' + (g.hafta === h) + '"' + (dolu ? ' disabled' : '') + '>' + k + '</button>'; }).join('') + '</div>' +
        (satirlar || '<p class="be-mini" style="padding:6px 0"><b>Bu gün boş.</b> Kütüphaneden hareket ekle; set ve tekrarı sonra ayarlarsın.</p>') +
        '<a class="btn cerceve" href="#/program/ekle/' + gi + '" style="min-height:46px">' + IK.arti.replace('<svg', '<svg width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2.4"') + 'Hareket ekle</a></section>';
    }).join('');
    const yorum = pr.yorum ? '<div class="t genis koyu"><span class="k">' + esc(adIlgi(kocAdi())) + ' yorumu</span>' + pr.yorum.ozet.map((x) => '<p style="font-size:15px;line-height:1.5">' + esc(x) + '</p>').join('') +
      (pr.yorum.oneriler && pr.yorum.oneriler.length ? '<ul class="madde" style="color:var(--koyu-yazi)">' + pr.yorum.oneriler.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') + '<span class="ik" style="color:var(--koyu-ikincil)">Genel bilgidir, tıbbi tavsiye değildir.</span>' + aiOy('yorum', 'y' + kisaKimlik(pr.yorum.ozet.join(' ')), pr.yorum.ozet.join(' '), true) + '</div>' : '';
    return ust(geri(pHoca ? '#/hoca/' + encodeURIComponent(pHoca.id) : S.program && S.program.gunler.some((g) => g.hareketler.length) ? '#/antrenman' : '#/profil'), '<span class="alt">' + (pHoca ? esc(pHoca.ad) + ' için' : pr.ozel ? 'Kendi programın' : 'Programı düzenle') + '</span>') +
      '<h1 class="baslik">' + (pHoca ? esc(pHoca.ad) + '’in programı' : 'Programın') + '<span class="nokta">.</span></h1>' +
      (pHoca ? '<label class="t genis alan"><span>Öğrencine not · isteğe bağlı</span><input data-pd="not" value="' + esc(pr.hocaNotu || '') + '" maxlength="300" placeholder="İlk hafta yükleri hafif tut." style="font-size:17px"></label>' : '') +
      '<div class="izgara">' +
      '<label class="t genis alan"><span>Program adı</span><input data-pd="ad" value="' + esc(pr.ad) + '" maxlength="40" style="font-size:22px"></label>' +
      (pHoca ? '' : blokOnizleme(pr)) +
      gunler +
      (pr.gunler.length < 7 ? '<button type="button" class="btn cerceve genis" data-act="pd-gunekle">' + IK.arti.replace('<svg', '<svg width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2.4"') + 'Gün ekle</button>' : '') +
      pdYanKart(pr, an, yorum) +
      (pHoca ? '' : '<div class="genis pd-paylas"><button type="button" class="btn cerceve" data-act="pg-ac" data-kaynak="taslak">Grind’de paylaş</button><button type="button" class="btn cerceve" data-act="paylas-ac" data-kaynak="taslak">Arkadaşına gönder</button></div>') +
      '</div>' +
      '<button class="btn ana buyuk-btn" data-act="pd-kaydet">' + (pHoca ? 'Öğrencime gönder' : 'Programı kaydet') + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>' +
      '<button class="metin-btn" data-act="pd-vazgec" style="align-self:center;color:var(--ikincil)">Değişiklikleri at</button>';
  }
  // antrenman sırasında "Hareket ekle": program düzenlemedeki menünün aynısı, eklenen yalnızca bugünkü antrenmana girer
  let pSeansMod = false;
  function pdSeansGun() {
    const s = S.seans; if (!s) return null;
    const pg = S.program && S.program.gunler.find((x) => x.id === s.gunId);
    return { ad: (pg && pg.ad) || s.ad || 'Antrenman', hareketler: seansHareket(s), ortam: pg && pg.ortam };
  }
  let pKayitMod = false;
  const pdHedefGun = () => (pKayitMod ? kaTaslak : pSeansMod ? pdSeansGun() : ptaslak && ptaslak.gunler[pSecGun]);
  function ekranKayitEkle() {
    if (!kaTaslak) { location.hash = '#/kayitli'; return ''; }
    if (!pKayitMod) pFiltreSifirla();
    pKayitMod = true; pSeansMod = false; pSecGun = -2;
    const g = { ad: kaTaslak.ad || 'Yeni antrenman', hareketler: kaTaslak.hareketler };
    return pdEkleGovde(g, '#/kayitli/duzen/' + (kaTaslak.yeni ? 'yeni' : encodeURIComponent(kaTaslak.id)), esc(g.ad) + ' · hareket ekle', '<a class="btn ana pd-bitti" href="#/kayitli/duzen/' + (kaTaslak.yeni ? 'yeni' : encodeURIComponent(kaTaslak.id)) + '">Bitti · ' + g.hareketler.length + ' hareket' + IK.ok + '</a>');
  }
  function ekranSeansEkle() {
    const g = pdSeansGun(); if (!g) { location.hash = '#/antrenman'; return ''; }
    if (!pSeansMod) pFiltreSifirla();
    pSeansMod = true; pKayitMod = false; pSecGun = -1;
    return pdEkleGovde(g, '#/antrenman', 'Bugünkü antrenman · hareket ekle', '<a class="btn ana pd-bitti" href="#/antrenman">Antrenmana dön' + IK.ok + '</a>');
  }
  function ekranProgramEkle(gi) {
    const pr = ptaslakAl(); const g = pr.gunler[gi];
    if (!g) { location.hash = '#/program'; return ''; }
    if (pSecGun !== gi || pSeansMod || pKayitMod) pFiltreSifirla();
    pSecGun = gi; pSeansMod = false; pKayitMod = false;
    return pdEkleGovde(g, '#/program', esc(g.ad) + ' · hareket ekle', '<a class="btn ana pd-bitti" href="#/program">' + (g.hareketler.length ? 'Bitti · ' + esc(g.ad) + ' · ' + g.hareketler.length + ' hareket' : 'Geri dön') + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</a>');
  }
  function pdEkleGovde(g, geriH, altYazi, bitti) {
    return ust(geri(geriH), '<span class="alt">' + altYazi + '</span>') +
      '<h1 class="baslik">Hareket seç<span class="nokta">.</span></h1>' +
      '<label class="t alan"><span>Ara</span><input id="pdAra" type="search" value="' + esc(pAra) + '" placeholder="Lateral, itiş, kablo, kelebek…" autocomplete="off" style="font-size:20px"></label>' +
      '<div class="pd-filtre">' +
      '<div class="yatay" role="group" aria-label="Nerede">' + PYER.map((b) => '<button class="hap" data-act="pd-filtre" data-tur="yer" data-deger="' + b[0] + '" aria-pressed="' + (pYer === b[0]) + '">' + b[1] + '</button>').join('') + '</div>' +
      '<div class="yatay" role="group" aria-label="Ekipman">' + PEKIP.map((b) => '<button class="hap" data-act="pd-filtre" data-tur="ekip" data-deger="' + b[0] + '" aria-pressed="' + (pEkip === b[0]) + '">' + b[1] + '</button>').join('') + '</div>' +
      '<div class="yatay" role="group" aria-label="Bölge">' + '<button class="hap" data-act="pd-filtre" data-tur="bolge" data-deger="" aria-pressed="' + (!pBolge) + '">Tüm bölgeler</button>' + PBOLGE.map((b) => '<button class="hap" data-act="pd-filtre" data-tur="bolge" data-deger="' + b[0] + '" aria-pressed="' + (pBolge === b[0]) + '">' + b[1] + '</button>').join('') + '</div>' +
      '</div>' +
      '<div id="pdListe">' + (!pAra && !pBolge ? pdKategoriler(g) : pdListe(g)) + '</div>' + bitti;
  }
  function pdKategoriler(g) {
    const PP = pProfil() || {}; const yer = pYer && K.ORTAM[pYer] ? K.ORTAM[pYer].ekipman : null;
    const say = (b) => Object.keys(K.HAREKET).map((id) => K.HAREKET[id]).filter((h) => b[2].indexOf(h.kalip) >= 0 && (!yer || h.ekipman.every((e) => yer.indexOf(e) >= 0)) && (!pEkip || ekipUyar(h, pEkip))).length;
    void PP; void g;
    return '<div class="pd-kat">' + PBOLGE.map((b) => '<button type="button" class="pd-kat-k" data-act="pd-filtre" data-tur="bolge" data-deger="' + b[0] + '"><b>' + esc(b[1]) + '</b><span class="num">' + say(b) + ' hareket</span>' + IK.ok + '</button>').join('') + '</div>';
  }
  function pdListe(g) {
    const PP = pProfil() || {};
    const gYer = (g && g.ortam) || PP.ortam; const ekip = K.ORTAM[gYer] ? K.ORTAM[gYer].ekipman : null;
    const sozcuk = normal(pAra).split(' ').filter(Boolean);
    const bol = PBOLGE.find((b) => b[0] === pBolge);
    const yer = pYer && K.ORTAM[pYer] ? K.ORTAM[pYer].ekipman : null;
    const adet = {}; g.hareketler.forEach((x) => { adet[x.id] = (adet[x.id] || 0) + 1; });
    const liste = Object.keys(K.HAREKET).map((id) => K.HAREKET[id])
      .filter((h) => !bol || bol[2].indexOf(h.kalip) >= 0)
      .filter((h) => !yer || h.ekipman.every((e) => yer.indexOf(e) >= 0))
      .filter((h) => !pEkip || ekipUyar(h, pEkip))
      .filter((h) => !sozcuk.length || sozcuk.every((w) => hAra(h).indexOf(w) >= 0))
      .sort((a, b) => { const u = (h) => (ekip && !h.ekipman.every((e) => ekip.indexOf(e) >= 0) ? 1 : 0); return u(a) - u(b) || a.seviye - b.seviye; });
    const satir = (h) => {
      const uygunDegil = !yer && ekip && !h.ekipman.every((e) => ekip.indexOf(e) >= 0);
      const sakat = (PP.sakatlik || []).some((b) => (h.kontra || []).indexOf(b) >= 0);
      const n = adet[h.id] || 0;
      return '<button type="button" class="pd-sec" data-act="pd-ekle" data-id="' + h.id + '"><span class="yigin"><b>' + esc(h.ad) + '</b><span class="ik">' + (h.tr ? esc(h.tr) + ' · ' : '') + esc(D.HAREKET[h.id].kas || 'Kondisyon') + ' · ' + h.ekipman.map((e) => K.EKIPMAN[e]).join(', ') + '</span>' +
        (uygunDegil || sakat ? '<span class="pd-not">' + [uygunDegil ? 'ortamında ekipmanı yok' : '', sakat ? 'sakatlık bölgeni zorlayabilir' : ''].filter(Boolean).join(' · ') + '</span>' : '') + '</span>' +
        '<span class="pd-ekle-ik">' + (n ? '<span class="pd-adet num">' + (n > 1 ? n + '× ' : '') + 'ekli</span>' : '') + IK.arti.replace('<svg', '<svg width="20" height="20" style="fill:none;stroke:var(--kobalt);stroke-width:2.4;flex:none"') + '</span></button>';
    };
    const aktif = pAra || pBolge || pYer || pEkip;
    return '<div class="satir pd-sonuc"><span class="ik num">' + liste.length + ' hareket</span>' + (aktif ? '<button class="metin-btn kucuk-metin" data-act="pd-filtre" data-tur="hepsi">Filtreleri temizle</button>' : '') + '</div>' +
      '<div class="t" style="padding:4px 12px">' + (liste.length ? liste.map(satir).join('') : '<div style="padding:8px 0">' + bosEkran('Bu filtrelerde hareket yok', 'Bir filtreyi kaldır; aradığın hâlâ yoksa Görüş bildir’den yaz, ekleyelim.', '<button class="btn cerceve kucuk" data-act="pd-filtre" data-tur="hepsi">Filtreleri temizle</button>') + '</div>') + '</div>';
  }

  function ekranPlan() {
    const p = S.profil, h = S.hedef, pr = S.program;
    if (!p) return ekranKarsilama();
    const uyarilar = [];
    if (p.yas >= 60) uyarilar.push('60 yaş üstünde yeni bir programa başlamadan önce doktoruna danışmanı öneririz.');
    if ((p.sakatlik || []).length) uyarilar.push('Ağrın artarsa o hareketi bırak ve bir fizyoterapiste danış.');
    return ust(logo, '<span class="alt">Programın hazır</span>') +
      '<h1 class="baslik">' + esc(p.ad || 'Hazırsın') + (p.ad ? ', hazırsın' : '') + '<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      '<div class="t kobalt genis"><span class="k">Antrenman</span><span class="orta">' + p.gun + ' gün · ' + esc(pr.ad) + '</span><span class="ik">' + pr.gunler.map((g) => GUN_KISA[g.hafta] + ' ' + esc(g.ad)).join(' · ') + '</span></div>' +
      '<div class="t h130"><span class="k">Günlük kalori</span><span class="buyuk num">' + sayi(h.kcal) + '</span><span class="k">kcal</span></div>' +
      '<div class="t h130 num"><span class="k">Makrolar</span><div class="satir"><span>Protein</span><b>' + h.protein + ' g</b></div><div class="satir"><span>Karb.</span><b>' + h.karb + ' g</b></div><div class="satir"><span>Yağ</span><b>' + h.yag + ' g</b></div></div>' +
      '<div class="t koyu genis tum num"><span class="k">Nasıl hesapladık</span><span style="font-size:14px;line-height:1.5">Bazal metabolizman ' + sayi(h.bmr) + ' kcal (Mifflin-St Jeor). Haftada ' + p.gun + ' gün antrenmanla günlük harcaman yaklaşık ' + sayi(h.tdee) + ' kcal. Hedefine göre ' + sayi(h.kcal) + ' kcal ayarladık' + (h.haftalikKg ? ' (haftada yaklaşık ' + sayi(Math.abs(h.haftalikKg), 2) + ' kg ' + (h.haftalikKg < 0 ? 'kayıp' : 'artış') + ')' : '') + '. Protein vücut ağırlığının kilosu başına ' + sayi(h.protein / p.kilo, 1) + ' g.</span></div>' +
      planHacim(pr) +
      (pr.notlar && pr.notlar.length ? '<div class="t genis"><span class="k">Senin için notlar</span><ul class="madde">' + pr.notlar.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul></div>' : '') +
      (pr.kurallar ? '<details class="t genis ac-kutu"><summary><b>Antrenman kuralları</b><span class="ik">Isınma, efor, ilerleme</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><ul class="madde">' + pr.kurallar.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul></details>' : '') +
      kaynakKutu(pr.kaynaklar) +
      '</div>' +
      uyarilar.map((u) => '<div class="uyari">' + esc(u) + '</div>').join('') +
      '<a class="btn cerceve buyuk-btn" href="#/program">' + (pr.ozel ? 'Kendi programımı düzenle' : 'Programı düzenle') + '</a>' +
      '<a class="btn ana buyuk-btn" href="#/">Başlayalım' + IK.ok + '</a>';
  }

  let offAcik = false; let gunDegisAcik = false;
  // önümüzdeki günlerde hangi gün ne var: [{tarih, gun}]
  function yakinGunler(n) { const l = []; for (let i = 1; i <= n; i++) { const d = new Date(); d.setDate(d.getDate() + i); l.push({ d, k: tarihKey(d), gun: gunIcin(d) }); } return l; }
  function zincirVar() { return yakinGunler(7).some((x) => !x.gun); }
  function gunDegisKutu(bugunku) {
    const yakin = yakinGunler(7);
    const l = S.program.gunler.filter((g) => !bugunku || g.id !== bugunku.id);
    return '<div class="t genis off-kutu acik"><div class="satir"><span class="k">Bugün hangisini yapalım?</span><button class="metin-btn kucuk-metin" data-act="gd-ac" style="color:var(--ikincil)">Vazgeç</button></div><div class="gd-liste">' +
      l.map((g) => { const z = yakin.find((x) => x.gun && x.gun.id === g.id); return '<button data-act="gun-degis" data-id="' + g.id + '"><b>' + esc(g.ad) + '</b><span class="ik">' + g.hareketler.length + ' hareket' + (z ? ' · normalde ' + (z.d.getDate() === new Date(Date.now() + 864e5).getDate() ? 'yarın' : GUN_AD[haftaGunu(z.d)]) : '') + '</span></button>'; }).join('') + '</div>' +
      '<span class="ik">' + (bugunku ? esc(bugunku.ad) + ' seçtiğin antrenmanın gününe geçer; yer değiştirirler.' : 'Seçtiğin antrenmanın günü dinlenme olur.') + '</span></div>';
  }
  // ana sayfada tek beslenme kartı: halka, kalan kalori, protein ve fotoğrafla ekleme
  function besKutu(tp, h, kalan) {
    const tamam = hedefTamam(tp.k, h.kcal); const v = Math.round(tamam ? tp.k : Math.abs(kalan));
    return '<div class="t genis bes-kutu' + (tamam ? ' limon' : '') + '"><a class="bes-ana" href="#/beslenme">' + makroHalka(tp, h, 'k', 'mh-kucuk') +
      '<span class="k">' + (tamam ? 'Hedef tamam' : kalan >= 0 ? 'Kalan kalori' : 'Hedefin üstünde') + '</span>' +
      '<span class="buyuk num" data-say="' + v + '">' + sayi(v) + '</span>' +
      '<span class="bes-alt num"><span>' + sayi(tp.k) + ' / ' + sayi(h.kcal) + ' kcal</span><span class="bes-prot"><b>Protein ' + sayi(tp.p) + '</b> / ' + h.protein + ' g<i class="cubuk" role="img" aria-label="Protein hedefinin yüzde ' + yuzde(tp.p, h.protein) + '’i"><span style="width:' + yuzde(tp.p, h.protein) + '%"></span></i></span></span></a>' +
      '<a class="bes-foto" href="#/ekle/foto" aria-label="Fotoğrafla öğün ekle">' + IK.kamera.replace('<svg', '<svg width="22" height="22" style="fill:none;stroke:currentColor;stroke-width:2"') + '<span>Öğün ekle</span></a></div>';
  }
  // ana sayfa: bugünün hareketleri ince halkalarla, en çok 4 satır
  function bugunListe(g) {
    const l = g.hareketler.filter((x) => D.HAREKET[x.id]); if (!l.length) return '';
    const gos = l.slice(0, 4); const kalan = l.length - gos.length;
    return '<ul class="bg-liste">' + gos.map((x) => '<li><i aria-hidden="true"></i><span class="bg-ad">' + esc(D.HAREKET[x.id].ad) + '</span><span class="num">' + (x.set || '') + (x.tekrar ? ' × ' + esc(String(x.tekrar)) : '') + '</span></li>').join('') +
      (kalan > 0 ? '<li class="bg-daha"><i aria-hidden="true"></i><span>' + kalan + ' hareket daha</span></li>' : '') + '</ul>';
  }
  // haftalık tartı: son tartıdan 7 gün geçtiyse ana sayfada küçük bir kutu (zorlamadan, haftada bir)
  function tartiGun() { const l = S.kilo || []; if (!l.length) return 99; return Math.floor((tgun(tarihKey()) - tgun(l[l.length - 1].tarih)) / 864e5); }
  let tartiAcik = false;
  // tartı günü: son tartıdan sonraki 7., 14., 21. … gün. O gün kart çıkar; diğer günler aşağıdaki satırda durur
  const tartiGunuMu = () => { const n = tartiGun(); return n >= 7 && n < 99 && n % 7 === 0; };
  function tartiKutu() {
    if (!S.profil) return '';
    const gecildi = S.ayar && S.ayar.tartiGec === tarihKey();
    if (!(tartiAcik || (tartiGunuMu() && !gecildi))) return '';
    const son = (S.kilo || []).slice(-1)[0];
    return '<form data-form="kilo" class="t genis tarti-kutu" novalidate><div class="satir"><span class="k b-baslik">' + bIk('tarti') + 'Haftalık tartı' + (tartiGunuMu() ? ' · bugün' : '') + '</span><button type="button" class="metin-btn kucuk-metin" data-act="tarti-gec" style="color:var(--ikincil)">' + (tartiGunuMu() ? 'Bugün değil' : 'Kapat') + '</button></div>' +
      '<span class="ik">' + (son ? 'Son tartın ' + sayi(son.kg, 1) + ' kg · ' + tartiGun() + ' gün önce. ' : '') + 'Haftada bir tartıl; beslenmeni gidişatına göre ayarlayalım.</span>' +
      '<div class="satir" style="gap:8px"><input name="kg" inputmode="decimal" placeholder="' + sayi(son ? son.kg : S.profil.kilo, 1) + ' kg" aria-label="Bugünkü kilon" class="tarti-in"><button class="btn ana" type="submit" style="min-height:46px">Kaydet</button></div></form>';
  }
  // Bugün'ün alt kartı: ara sıra gereken işler tek kartta satır satır (tartı, Grind, hoca paneli)
  const hocaOgrenciVar = () => hocaMi() && (hp.liste || []).length > 0;
  const GRIND_MINI = '<span class="gr-mini" aria-hidden="true"><i></i><span>Grind<b>.</b></span></span>';
  /* ---------- sağlık uygulamaları: Apple Sağlık (HealthKit) ve Health Connect ----------
     Yalnız mağaza uygulamasında çalışır (Capacitor eklentisi @capgo/capacitor-health; adı "Health"). Saat ve başka uygulamalar (Garmin, Strava,
     Samsung Health, Google Fit…) verisini bu iki merkeze yazdığı için tek bağlantı hepsini getirir.
     Okunan: adım, mesafe, aktif kalori, antrenmanlar (koşu, yürüyüş, bisiklet…), kilo. Yazılan: yalnız tartı (istenirse).
     Veri telefonda kalır (comeback:saglik): hesaba eşitlenmez, koça gönderilmez, reklam için kullanılmaz. */
  const SG_KEY = 'comeback:saglik';
  const SG_OKU = ['steps', 'distance', 'calories', 'workouts', 'weight'];
  const SG_TUR = { running: 'Koşu', walking: 'Yürüyüş', hiking: 'Doğa yürüyüşü', cycling: 'Bisiklet', bikingStationary: 'Bisiklet', swimming: 'Yüzme', swimmingPool: 'Yüzme', swimmingOpenWater: 'Yüzme', strengthTraining: 'Ağırlık', traditionalStrengthTraining: 'Ağırlık', functionalStrengthTraining: 'Ağırlık', weightlifting: 'Ağırlık', highIntensityIntervalTraining: 'HIIT', crossTraining: 'Karma antrenman', mixedCardio: 'Kardiyo', elliptical: 'Eliptik', rowing: 'Kürek', stairClimbing: 'Merdiven', stairs: 'Merdiven', yoga: 'Yoga', pilates: 'Pilates', dance: 'Dans', jumpRope: 'İp atlama', boxing: 'Boks', kickboxing: 'Kick boks', martialArts: 'Dövüş sporu', soccer: 'Futbol', basketball: 'Basketbol', volleyball: 'Voleybol', tennis: 'Tenis', tableTennis: 'Masa tenisi', climbing: 'Tırmanış', coreTraining: 'Karın', flexibility: 'Esneme', cooldown: 'Soğuma', calisthenics: 'Kalistenik' };
  let SGV = null; const sg = { yuk: false, hata: '', kilo: null };
  // CB_SAGLIK_YOK: paket katmanı (yerel.js) o platformda sağlık bağlantısı henüz hazır değilse koyar (ör. iOS'ta HealthKit yetkisi eklenene kadar)
  const sgEk = () => (!window.CB_SAGLIK_YOK && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Health) || null;
  const sgIos = () => !!(window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'ios');
  const sgAd = () => (sgIos() ? 'Apple Sağlık' : 'Health Connect');
  // bisiklet mesafesi yalnız Apple Sağlık'ta ayrı tutulur; Health Connect'te toplam mesafenin içindedir, bisiklet sürüşleri antrenman listesinden gelir
  const sgOkuTur = () => SG_OKU.concat(sgIos() ? ['distanceCycling'] : []);
  function sgOku() { if (SGV) return SGV; try { SGV = JSON.parse(localStorage.getItem(SG_KEY) || 'null'); } catch (e) { SGV = null; } if (!SGV || typeof SGV !== 'object') SGV = {}; SGV.gun = SGV.gun || {}; SGV.ant = SGV.ant || []; return SGV; }
  function sgYaz() {
    const d = sgOku(); const sinir = Date.now() - 120 * 864e5; const sinirK = tarihKey(new Date(sinir));
    Object.keys(d.gun).forEach((k) => { if (k < sinirK) delete d.gun[k]; }); d.ant = d.ant.filter((a) => a.bas > sinir).slice(-300);
    try { localStorage.setItem(SG_KEY, JSON.stringify(d)); } catch (e) { /* depolama dolu ya da kapalı */ }
  }
  const sgBagli = () => !!sgEk() && !!sgOku().bagli;
  const sgGorunur = () => !!sgEk() || !!(hesap && hesap.rol === 'admin'); // web'de yalnız yönetici önizler
  const sgKm = (m) => sayi((m || 0) / 1000, (m || 0) < 10000 ? 1 : 0);
  async function sgEsitle(zorla) {
    const ek = sgEk(); const d = sgOku(); if (!ek || !d.bagli || sg.yuk) return; if (!zorla && d.son && Date.now() - d.son < 10 * 60000) return;
    sg.yuk = true; sg.hata = '';
    try {
      const bit = new Date(); const bas = new Date(); bas.setHours(0, 0, 0, 0); bas.setDate(bas.getDate() - 13);
      const tur = (dataType) => ek.queryAggregated({ dataType, startDate: bas.toISOString(), endDate: bit.toISOString(), bucket: 'day', aggregation: 'sum' }).then((r) => (r && r.samples) || [], () => null);
      const [adim, mesafe, kalori, bisiklet] = await Promise.all([tur('steps'), tur('distance'), tur('calories'), sgIos() ? tur('distanceCycling') : Promise.resolve(null)]);
      if (adim === null && mesafe === null && kalori === null) throw new Error('okunamadı');
      // son 14 gün baştan yazılır: kaynakta silinen ya da düzelen değer eskisiyle kalmasın
      for (let i = 0; i < 14; i++) { const x = new Date(bas); x.setDate(bas.getDate() + i); d.gun[tarihKey(x)] = {}; }
      const koy = (l, alan) => (l || []).forEach((s) => { const k = tarihKey(new Date(s.startDate)); (d.gun[k] = d.gun[k] || {})[alan] = Math.round(s.value || 0); });
      koy(adim, 'adim'); koy(mesafe, 'm'); koy(kalori, 'kcal'); koy(bisiklet, 'bm');
      const ab = Date.now() - 30 * 864e5;
      const w = await ek.queryWorkouts({ startDate: new Date(ab).toISOString(), endDate: bit.toISOString(), limit: 200, ascending: false }).then((r) => (r && r.workouts) || [], () => null);
      if (w) d.ant = d.ant.filter((a) => a.bas < ab).concat(w.map((x) => ({ id: x.platformId || x.startDate + x.workoutType, tur: x.workoutType, bas: +new Date(x.startDate), dk: Math.round((x.duration || 0) / 60), m: Math.round(x.totalDistance || 0), kcal: Math.round(x.totalEnergyBurned || 0), kaynak: String(x.sourceName || '').slice(0, 40) }))).sort((a, b) => a.bas - b.bas);
      // son tartı (akıllı tartı ya da başka uygulama yazdıysa): kullanıcı isterse COMEBACK. tartısına ekler
      const kl = await ek.readSamples({ dataType: 'weight', startDate: new Date(Date.now() - 60 * 864e5).toISOString(), endDate: bit.toISOString(), limit: 1, ascending: false }).then((r) => (r && r.samples && r.samples[0]) || null, () => null);
      sg.kilo = kl && kl.value > 20 && kl.value < 400 ? { kg: Math.round(kl.value * 10) / 10, tarih: tarihKey(new Date(kl.startDate)), kaynak: String(kl.sourceName || '').slice(0, 40) } : null;
      d.son = Date.now(); sgYaz();
    } catch (e) { sg.hata = sgAd() + ' okunamadı. İzinleri telefonun ayarlarından kontrol et.'; }
    sg.yuk = false;
    if (/^#\/(saglik)?$/.test(location.hash) || location.hash === '' || location.hash === '#/') { const sY = window.scrollY; render(); window.scrollTo(0, sY); }
  }
  async function sgBagla() {
    const ek = sgEk(); if (!ek || sg.yuk) return; sg.yuk = true; sg.hata = ''; render();
    try {
      const a = await ek.isAvailable();
      if (!a || !a.available) { sg.yuk = false; sg.hata = sgIos() ? 'Bu cihazda sağlık verisi kullanılamıyor.' : 'Health Connect bu telefonda kurulu değil ya da güncel değil. Play Store’dan “Health Connect” uygulamasını kur, sonra yeniden dene.'; render(); return; }
      const d = sgOku();
      await ek.requestAuthorization({ read: sgOkuTur(), write: d.kiloYaz === false ? [] : ['weight'] });
      d.bagli = true; d.bagT = Date.now(); if (d.kiloYaz == null) d.kiloYaz = true; sgYaz(); sg.yuk = false;
      await sgEsitle(true);
    } catch (e) { sg.yuk = false; sg.hata = 'Bağlanamadı. Telefonun ayarlarından ' + sgAd() + ' izinlerini açıp yeniden dene.'; }
    render();
  }
  function sgKes() { SGV = { gun: {}, ant: [] }; sg.kilo = null; sg.hata = ''; try { localStorage.removeItem(SG_KEY); } catch (e) { /* yok */ } }
  // tartı kaydı: bağlıysa ve açıksa Sağlık'a da yazılır (sessizce; hata tartıyı engellemez)
  function sgKiloYaz(kg) { const ek = sgEk(); const d = sgOku(); if (!ek || !d.bagli || d.kiloYaz === false) return; try { Promise.resolve(ek.saveSample({ dataType: 'weight', value: kg })).catch(() => {}); } catch (e) { /* yok */ } }
  const SG_IK = { adim: '<path d="M8.5 3.5c1.7 0 2.8 1.6 2.8 4.2 0 2-.5 3.4-.5 5H7c0-1.6-1.3-3-1.3-5 0-2.6 1.1-4.2 2.8-4.2zM7 15h3.8v1.2a1.9 1.9 0 0 1-3.8 0zM15.5 8c1.7 0 2.8 1.6 2.8 4.2 0 2-1.3 3.4-1.3 5h-3.8c0-1.6-.5-3-.5-5C12.7 9.6 13.8 8 15.5 8zM13.2 19.5H17v.3a1.9 1.9 0 0 1-3.8 0z"/>', kalp: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>' };
  const sgBugun = () => sgOku().gun[tarihKey()] || {};
  // Bugün'deki satır: yalnız bağlıyken
  function sgSatir() {
    if (!sgBagli()) return ''; const g = sgBugun();
    return '<a class="mn-satir bg-satir" href="#/saglik"><span class="mn-ik"><svg viewBox="0 0 24 24" aria-hidden="true">' + SG_IK.adim + '</svg></span><span class="mn-yazi"><b>Adım</b><span class="num">' + (g.adim != null ? sayi(g.adim) + ' adım' + (g.m ? ' · ' + sgKm(g.m) + ' km' : '') : 'Bugün henüz veri yok') + '</span></span>' + OK_SAG + '</a>';
  }
  function ekranSaglik() {
    const ek = sgEk(); const d = sgOku(); const bas = ust(geri('#/profil'), '<span class="alt">Sağlık uygulamaları</span>');
    const neOkur = '<ul class="sg-liste"><li><b>Adım, yürüyüş ve koşu mesafesi, aktif kalori</b><span>Telefonunun ve saatinin saydığı; gün gün, Bugün ekranında ve burada görünür.</span></li><li><b>Yürüyüş, koşu, bisiklet, yüzme ve diğer antrenmanlar</b><span>Saatinle ya da başka uygulamayla kaydettiklerin: süre, mesafe, kalori.</span></li><li><b>Kilo</b><span>Akıllı tartın yazdıysa görürsün; istersen tartına eklersin. COMEBACK.’te girdiğin tartı oraya da yazılır.</span></li></ul>';
    const gizli = '<div class="t genis sg-gizli"><span class="k">Gizlilik</span><b>Sağlık verin telefonunda kalır.</b><span class="ik">Hesabına yüklenmez, koça gönderilmez, reklam için kullanılmaz, kimseyle paylaşılmaz. Bağlantıyı istediğin an kesersin; kesince buradaki kopya silinir.</span></div>';
    if (!ek) return bas + '<h1 class="baslik">Sağlık<span class="nokta">.</span></h1><div class="izgara">' +
      '<div class="t genis" style="gap:10px"><span class="k">Apple Sağlık · Health Connect</span><b style="font-size:19px;line-height:1.3">Bu bağlantı App Store ve Google Play uygulamasında çalışır.</b><span class="ik">Tarayıcı sağlık verisine erişemez. Uygulamada bir kez bağlanırsın; saatin ve diğer uygulamaların yazdığı her şey gelir.</span>' + neOkur + '</div>' + gizli + '</div>';
    if (!d.bagli) return bas + '<h1 class="baslik">Sağlık<span class="nokta">.</span></h1><div class="izgara">' +
      '<div class="t genis" style="gap:10px"><span class="k">' + sgAd() + '</span><b style="font-size:19px;line-height:1.3">Adımların ve koşuların COMEBACK.’te görünsün.</b><span class="ik">Bir kez bağlan; saatinin ve diğer uygulamalarının ' + sgAd() + '’a yazdığı her şey buraya gelir.</span>' + neOkur +
      (sg.hata ? '<span class="ik" style="color:var(--hata)">' + esc(sg.hata) + '</span>' : '') +
      '<button class="btn ana" data-act="sg-bagla"' + (sg.yuk ? ' disabled' : '') + '>' + (sg.yuk ? 'Bağlanıyor…' : sgAd() + '’a bağlan') + '</button></div>' + gizli + '</div>';
    const g = sgBugun(); const gunler = []; for (let i = 13; i >= 0; i--) { const x = new Date(); x.setDate(x.getDate() - i); const k = tarihKey(x); gunler.push({ k, d: x, v: (d.gun[k] || {}).adim || 0 }); }
    const enCok = Math.max.apply(null, gunler.map((z) => z.v).concat([1])); const hafta = gunler.slice(-7); const ort = Math.round(hafta.reduce((a, z) => a + z.v, 0) / 7);
    const cubuk = '<div class="sg-cubuk" role="img" aria-label="Son 14 günün adımları">' + gunler.map((z, i) => '<span class="' + (i === 13 ? 'bugun' : '') + '"><i style="height:' + Math.max(3, Math.round(z.v * 80 / enCok)) + 'px"></i><em>' + GUN_KISA[haftaGunu(z.d)].slice(0, 1) + '</em></span>').join('') + '</div>';
    const ant = d.ant.slice().reverse().slice(0, 20);
    const antHtml = ant.length ? '<div class="sg-ant">' + ant.map((a) => { const t = new Date(a.bas); return '<div class="sg-a"><span class="yigin" style="gap:1px;min-width:0"><b>' + esc(SG_TUR[a.tur] || 'Antrenman') + '</b><span class="ik num">' + t.getDate() + ' ' + AY[t.getMonth()] + ' · ' + saatYaz(a.bas) + (a.kaynak ? ' · ' + esc(a.kaynak) : '') + '</span></span><span class="sg-a-sag num">' + [a.m ? sgKm(a.m) + ' km' : '', a.dk ? dkYaz(a.dk) : '', a.kcal ? sayi(a.kcal) + ' kcal' : ''].filter(Boolean).join(' · ') + '</span></div>'; }).join('') + '</div>'
      : '<span class="ik">Son 30 günde kayıtlı antrenman yok. Saatinle ya da telefonunla bir koşu kaydedince burada görünür.</span>';
    const sonKilo = (S.kilo || []).slice(-1)[0]; const kiloOner = sg.kilo && (!sonKilo || sg.kilo.tarih > sonKilo.tarih);
    return bas + '<h1 class="baslik">Sağlık<span class="nokta">.</span></h1><div class="izgara">' +
      '<div class="t koyu genis sg-bugun"><div class="k satir"><span>Bugün</span><span class="num">' + sgAd() + '</span></div><span class="dev num">' + sayi(g.adim || 0) + '<span style="color:var(--mavi-gece)">.</span></span><span class="ik num" style="color:var(--koyu-ikincil)">adım' + (g.m ? ' · ' + sgKm(g.m) + ' km' : '') + (g.bm ? ' · bisiklet ' + sgKm(g.bm) + ' km' : '') + (g.kcal ? ' · ' + sayi(g.kcal) + ' kcal aktif' : '') + '</span></div>' +
      '<div class="t genis" style="gap:10px"><div class="satir"><span class="k">Son 14 gün</span><span class="ik num">7 gün ortalaması ' + sayi(ort) + '</span></div>' + cubuk + '</div>' +
      (kiloOner ? '<div class="t genis" style="gap:8px"><span class="k">Kilo</span><b class="num" style="font-size:17px">' + sgAd() + '’ta ' + sayi(sg.kilo.kg, 1) + ' kg · ' + esc(sg.kilo.tarih.split('-').reverse().slice(0, 2).join('.')) + '</b><span class="ik">' + (sg.kilo.kaynak ? esc(sg.kilo.kaynak) + ' yazmış. ' : '') + 'İstersen COMEBACK. tartına ekle.</span><button class="btn cerceve kucuk" data-act="sg-kilo-al" style="align-self:flex-start">Tartıma ekle</button></div>' : '') +
      '<div class="t genis" style="gap:10px"><div class="satir"><span class="k">Antrenmanlar · son 30 gün</span>' + (ant.length ? '<span class="ik num">' + d.ant.filter((a) => a.bas > Date.now() - 30 * 864e5).length + ' kayıt</span>' : '') + '</div>' + antHtml + '</div>' +
      (sg.hata ? '<div class="t genis"><span class="ik" style="color:var(--hata)">' + esc(sg.hata) + '</span></div>' : '') +
      '<div class="t genis" style="gap:12px"><div class="satir"><span class="yigin" style="gap:2px"><b>Tartıyı ' + sgAd() + '’a da yaz</b><span class="ik">COMEBACK.’te girdiğin kilo oraya da kaydedilir.</span></span><button class="hap" data-act="sg-kilo-yaz" aria-pressed="' + (d.kiloYaz !== false) + '">' + (d.kiloYaz !== false ? 'Açık' : 'Kapalı') + '</button></div>' +
        '<div class="satir" style="gap:8px;justify-content:flex-start;flex-wrap:wrap"><button class="btn cerceve kucuk" data-act="sg-esitle"' + (sg.yuk ? ' disabled' : '') + '>' + (sg.yuk ? 'Eşitleniyor…' : 'Şimdi eşitle') + '</button>' + (sgIos() ? '' : '<button class="btn cerceve kucuk" data-act="sg-ayar">Health Connect ayarları</button>') + '</div>' +
        '<span class="ik num">' + (d.son ? 'Son eşitleme ' + saatYaz(d.son) : 'Henüz eşitlenmedi') + '. Uygulamayı her açtığında yenilenir.</span></div>' +
      gizli + '<button class="metin-btn genis" data-act="sg-kes" style="color:' + (sg.kesOnay ? 'var(--hata)' : 'var(--ikincil)') + '">' + (sg.kesOnay ? 'Emin misin? Kesmek için tekrar bas' : 'Bağlantıyı kes') + '</button>' +
      '</div>';
  }
  function bugunSatirlar() {
    const s = [];
    if (S.profil && !(tartiAcik || (tartiGunuMu() && !(S.ayar && S.ayar.tartiGec === tarihKey())))) {
      const son = (S.kilo || []).slice(-1)[0]; const n = tartiGun();
      s.push('<div class="mn-satir bg-satir"><span class="mn-ik"><svg viewBox="0 0 24 24" aria-hidden="true">' + B_IK.tarti + '</svg></span><span class="mn-yazi"><b>Tartı</b><span class="num">' + (son ? (n === 0 ? 'Bugün ' + sayi(son.kg, 1) + ' kg' : sayi(son.kg, 1) + ' kg · ' + (n === 1 ? 'dün' : n + ' gün önce')) : 'Haftada bir tartıl') + '</span></span>' + (n === 0 ? '' : '<button type="button" class="btn cerceve kucuk bg-satir-btn" data-act="tarti-ac">Tartıl</button>') + '</div>');
    }
    { const ss = sgSatir(); if (ss) s.push(ss); }
    if (hesap) {
      if (!sos.akis && !sos.yuk.akis && !sos.miniDenendi) { sos.miniDenendi = true; sosYukle('akis'); }
      const L = (sos.akis || []).filter((y) => !y.benim); const hb = haftaBasi().getTime(); const kisi = [];
      L.forEach((y) => { if (y.tur === 'antrenman' && y.zaman >= hb && !kisi.some((k) => k.kid === y.kid)) kisi.push(y); });
      const x = L[0];
      const yazi = kisi.length ? kisi.length + ' arkadaşın bu hafta çalıştı' : x ? esc(x.ad.split(' ')[0]) + ' ' + (x.tur === 'antrenman' ? esc((x.veri && x.veri.ad) || 'antrenmanını') + ' bitirdi' : x.tur === 'yazi' ? 'bir şey yazdı' : x.tur === 'program' ? 'program paylaştı' : 'kart paylaştı') : 'Arkadaşlarını ekle, birbirinizi görün';
      const rozet = (okunmamis ? '<i class="mn-sayac num" aria-label="' + okunmamis + ' okunmamış mesaj">' + okunmamis + '</i>' : '') + (sos.istek ? '<i class="mn-sayac num bg-istek" aria-label="' + sos.istek + ' arkadaşlık isteği">' + sos.istek + '</i>' : '');
      s.push('<a class="mn-satir bg-satir" href="#/g" aria-label="COMEBACK. Grind’ı aç"><span class="mn-ik koyu gr-mini-ik">' + GRIND_MINI + '</span><span class="mn-yazi"><b>Grind</b><span>' + yazi + '</span></span>' + rozet + OK_SAG + '</a>');
    }
    if (hocaMi() && !hocaOgrenciVar()) {
      if (!hp.liste && !hp.yuk) setTimeout(() => hpYukle(), 0);
      s.push('<a class="mn-satir bg-satir" href="#/hoca"><span class="mn-ik"><svg viewBox="0 0 24 24" aria-hidden="true">' + MIK.ogrenci + '</svg></span><span class="mn-yazi"><b>Hoca paneli</b><span class="num">' + (hp.liste ? '0 öğrenci' : 'Öğrencilerin') + (hp.kod ? ' · kod ' + esc(hp.kod) : '') + '</span></span>' + OK_SAG + '</a>');
    }
    return s.length ? '<section class="mn-grup genis bg-satirlar" aria-label="Diğer"><div class="mn-kutu">' + s.join('') + '</div></section>' : '';
  }
  // ay başında (ilk 5 gün) geçen ayın raporu ana sayfada
  function aylikRaporKutu() {
    const d = new Date(); if (d.getDate() > 5) return '';
    const g = new Date(d.getFullYear(), d.getMonth() - 1, 1); const onek = g.getFullYear() + '-' + String(g.getMonth() + 1).padStart(2, '0');
    const n = Object.keys(S.gunluk).filter((k) => k.indexOf(onek) === 0 && S.gunluk[k].antrenman).length; if (!n) return '';
    if (S.ayar && S.ayar.raporGor === onek) return '';
    return '<a class="t genis koyu rapor-bant" href="#/rapor" data-act="rapor-ac"><span class="k">' + AY[g.getMonth()] + ' raporun hazır</span><b>' + n + ' gün geldin<span class="nokta">.</span></b><span class="ik">Kas grupların, kiloların, beslenmen ve notlarına göre öneriler.</span></a>';
  }
  function ekranBugun() {
    if (!S.profil) return ekranKarsilama();
    const g = gun(); const tp = toplam(g.ogun); const h = S.hedef;
    const bugunku = bugunkuGun(); const sonra = sonrakiGun();
    const kalan = h.kcal - tp.k;
    const ilkGun = !S.seans && !Object.keys(S.gunluk).some((k) => S.gunluk[k].antrenman);
    let antr;
    if (S.seans) {
      const sg = S.program.gunler.find((x) => x.id === S.seans.gunId);
      antr = '<a class="t kobalt genis ana-kutu h150" href="#/antrenman" style="min-height:210px"><div class="k satir"><span>Devam eden antrenman</span><span class="num">' + Math.round((Date.now() - S.seans.baslangic) / 60000) + ' dk</span></div><span class="dev">' + esc(sg ? sg.ad : (S.seans.ad || 'Antrenman')) + '<span style="color:var(--koyu)">.</span></span><span class="btn beyaz" style="align-self:flex-start;min-height:44px">Devam et' + IK.ok + '</span></a>';
    } else if (g.antrenman) {
      const ga = g.antrenman; const cok = ga.parca && ga.parca.length > 1;
      antr = '<a class="t koyu genis ana-kutu h150' + (cok ? ' bg-cok' : '') + '" href="#/gecmis/bugun" style="min-height:190px">' + (cok
        ? '<div class="k satir"><span>Bugün tamamlandı</span><span class="num">' + ga.parca.length + ' antrenman</span></div><span class="dev num">' + ga.set + ' set<span style="color:var(--mavi-gece)">.</span></span><span class="ik num">' + sayi(ga.hacim) + ' kg hacim · ' + dkYaz(ga.dk) + '</span>' +
          '<span class="bg-parca">' + ga.parca.map((p) => '<span class="bg-p"><span class="yigin"><b>' + esc(p.ad) + '</b><span class="num">' + dkYaz(p.dk) + ' · ' + p.set + ' set · ' + sayi(p.hacim) + ' kg</span></span>' + (p.bas ? '<span class="num bg-p-saat">' + saatYaz(p.bas) + '</span>' : '') + '</span>').join('') + '</span>'
        : '<span class="k">Bugün tamamlandı</span><span class="dev">' + esc(ga.ad) + '<span style="color:var(--mavi-gece)">.</span></span><span class="ik num">' + ga.set + ' set · ' + sayi(ga.hacim) + ' kg hacim · ' + ga.dk + ' dk</span>') + '</a>';
    } else if (bugunku && !bugunku.hareketler.length) {
      antr = '<a class="t kobalt genis ana-kutu h150" href="#/program" style="min-height:190px"><span class="k">Programın</span><span class="dev">Programını yaz<span style="color:var(--koyu)">.</span></span><span class="btn beyaz" style="align-self:flex-start;min-height:44px">Başla' + IK.ok + '</span></a>';
    } else if (bugunku) {
      antr = '<a class="t kobalt genis ana-kutu h150 ' + gunTonu(bugunku) + '" href="#/antrenman" style="min-height:230px"><div class="k satir num"><span>' + (ilkGun ? 'İlk antrenmanın' : 'Bugünün antrenmanı') + (bugunku.ortam ? ' · ' + ORTAM_KISA[bugunku.ortam] : '') + '</span><span>' + bugunku.hareketler.reduce((a, x) => a + (+x.set || 0), 0) + ' set</span></div><span class="dev">' + esc(bugunku.ad) + '<span style="color:var(--koyu)">.</span></span>' + bugunListe(bugunku) + (ilkGun ? '<span class="bg-ilk">Hafif başla. Bugün bir set bile sayılır.</span>' : '') + '<span class="btn beyaz bg-basla">Başla' + IK.ok + '</span></a>';
    } else {
      antr = '<a class="t koyu genis ana-kutu h150" href="#/antrenman" style="min-height:190px"><span class="k">' + (offMu() ? 'Bugünü dinlenmeye ayırdın' : 'Bugün dinlenme günü') + '</span><span class="dev">Dinlen<span style="color:var(--mavi-gece)">.</span></span><span class="ik">' + (sonra ? 'Sıradaki: ' + (sonra.kac === 1 ? 'yarın' : GUN_AD[sonra.hafta]) + ' · ' + esc(sonra.gun.ad) : '') + '</span></a>';
      if (offMu()) antr += '<div class="t genis off-kutu"><span class="ik">Fikrini mi değiştirdin?</span><button class="btn cerceve kucuk" data-act="off-geri">Antrenmanı geri getir</button></div>';
    }
    if (!S.seans && !g.antrenman && bugunku && bugunku.hareketler.length) {
      const yarin = new Date(); yarin.setDate(yarin.getDate() + 1);
      const yarinBos = !gunIcin(yarin);
      antr += offAcik
        ? '<div class="t genis off-kutu acik"><span class="k">Bugün Zor</span><span class="ik">Az da olsa gel. ' + esc(bugunku.ad) + ' antrenmanının 20 dakikalık kısa hâli hazır; bir set bile sayılır. Ya da bugünü dinlenmeye ayır, öğünlerini yazmaya devam edersen serin bozulmaz.</span><div class="haplar">' +
          '<button class="btn ana kucuk" data-act="basla" data-id="' + bugunku.id + '" data-kisa="1">Kısa yap · 20 dk</button>' +
          '<button class="btn siyah kucuk" data-act="off" data-tur="dinlen">Bugünü atla, dinleneyim</button>' +
          (yarinBos ? '<button class="btn cerceve kucuk" data-act="off" data-tur="kaydir">Yarına kaydır</button>' : (zincirVar() ? '<button class="btn cerceve kucuk" data-act="off" data-tur="zincir">Programı bir gün kaydır</button>' : '')) +
          '<button class="metin-btn" data-act="off-ac" style="color:var(--ikincil)">Vazgeç</button></div>' +
          (yarinBos ? '' : '<span class="ik">“Programı bir gün kaydır” bugünü ve sonraki antrenmanları ilk boş güne kadar birer gün ileri atar.</span>') + '</div>'
        : '<div class="off-satir"><button class="metin-btn off-btn" data-act="off-ac">Bugün zor</button><button class="metin-btn off-btn" data-act="gd-ac">Başka antrenman</button></div>';
    }
    if (!S.seans && !g.antrenman && S.program && S.program.gunler.length > (bugunku ? 1 : 0)) {
      if (gunDegisAcik) antr += gunDegisKutu(bugunku);
      else if (!bugunku && !offMu()) antr += '<button class="metin-btn off-btn" data-act="gd-ac">Bugün antrenman yapmak istiyorum</button>';
    }
    if (!S.seans && S.takvim && S.takvim[tarihKey()] && S.takvim[tarihKey()].gunId && !S.takvim[tarihKey()].off && !S.takvim[tarihKey()].plan) antr += '<button class="metin-btn off-btn" data-act="off-geri">Asıl programa dön</button>';
    const ara = S.seans ? null : sonAntrenmanAra();
    if (ara != null && ara >= 10 && !g.antrenman && antr.indexOf('Bugünün antrenmanı') >= 0) antr = antr.replace('<span class="btn beyaz"', '<span class="ik" style="color:rgba(255,255,255,.85)">Geri Dönüş Modu: ' + ara + ' gün aradan sonra yükleri biraz hafifletiyoruz. Bıraktığın yerden.</span><span class="btn beyaz"');
    const sa = new Date().getHours();
    const selam = sa < 5 ? 'İyi geceler' : sa < 12 ? 'Günaydın' : sa < 18 ? 'İyi günler' : 'İyi akşamlar';
    return ust(logo, profilBtn()) +
      '<h1 class="baslik">' + selam + (S.profil.ad ? ', ' + esc(S.profil.ad) : '') + '<span class="nokta">.</span></h1>' +
      haftaPerde() + '<div class="izgara">' + uyelikKart() + aylikRaporKutu() + (nkAcikMi() ? nkBugunKart() : haftaKutu(true)) + (dogumGunuMu(S.profil) ? '<div class="t limon genis dg-kart"><span class="k">Bugün senin günün</span><span class="orta">İyi ki doğdun' + (S.profil.ad ? ', ' + esc(S.profil.ad) : '') + '<span class="nokta">.</span></span><span style="font-size:15px;font-weight:600;line-height:1.45">' + S.profil.yas + ' yaşın güçlü geçsin. Bugün antrenman yaparsan rekoru kutlamaya say.</span></div>' : '') + atananBant() + gelenBant() + (ilkGun ? antr + (haftaPlanKutu(false) || '') : (haftaPlanKutu(false) || '') + antr) + tartiKutu() +
      besKutu(tp, h, kalan) +
      '<a class="t genis koc-mini" href="#/koc"><span class="k">' + (S.kocSec ? 'Koç ' + esc(S.kocSec.ad) : 'Koç') + '</span><b class="koc-mini-b">Bir yerin mi ağrıyor?</b><span class="ik">Sor, programına göre cevaplasın.</span></a>' +
      (hocaOgrenciVar() ? hocaAnaKutu() : '') +
      bugunSatirlar() +
      ekleKutu(false) +
      '</div>';
  }

  /* --- antrenman --- */
  let secilenGun = null; let degisMod = false;
  let degisAcik = null;
  // günün antrenman kartının arka planı: antrenmanın türüne göre sade bir desen (itiş, çekiş, alt gövde, üst gövde, tüm vücut)
  function akTur(g) {
    const ad = String(g.ad || '').toLocaleLowerCase('tr');
    if (/itiş|itis|push|göğüs|gogus/.test(ad)) return 'itis';
    if (/çekiş|cekis|pull|sırt|sirt/.test(ad)) return 'cekis';
    if (/bacak|leg|alt gövde|alt govde|kalça/.test(ad)) return 'alt';
    const t = gunTonu(g); return t === 'ton-alt' ? 'alt' : t === 'ton-ust' ? 'ust' : 'tam';
  }
  const AK_DESEN = {
    itis: '<path d="M40 150l60-50 60 50M40 115l60-50 60 50M40 80l60-50 60 50"/>',
    cekis: '<path d="M40 40l60 50 60-50M40 75l60 50 60-50M40 110l60 50 60-50"/>',
    alt: '<path d="M30 180V120M62 180V92M94 180V64M126 180V36M158 180V8"/>',
    ust: '<circle cx="110" cy="100" r="84"/><circle cx="110" cy="100" r="58"/><circle cx="110" cy="100" r="30"/><circle cx="110" cy="100" r="9"/>',
    tam: '<circle cx="110" cy="100" r="70"/><path d="M20 100h180M110 10v180"/><circle cx="110" cy="100" r="28"/>'
  };
  const AK_IK = {
    rehber: '<path d="M5 4.5h9a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>',
    zor: '<path d="M12 3v4M12 17v4M5 12H3M21 12h-2"/><circle cx="12" cy="12" r="5"/>',
    duzen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    paylas: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6h14v-6"/>',
    akis: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    gecmis: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4M12 8v4l3 2"/>',
    hafta: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    degis: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    kayit: '<path d="M6 4h12v16l-6-4.2L6 20z"/>'
  };
  const akIk = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + AK_IK[k] + '</svg>';
  let akAcik = false;
  function ekranAntrenman() {
    if (!S.profil) return ekranKarsilama();
    if (S.seans) return ekranSeans();
    const pr = S.program;
    if (!pr.gunler.some((g) => g.hareketler.length)) return ust(logo, profilBtn()) + '<h1 class="baslik">Antrenman<span class="nokta">.</span></h1><div class="t kobalt"><span class="k">Programın boş</span><span style="font-size:17px;font-weight:700;line-height:1.4">Günlerini ve hareketlerini seç, set ve tekrarlarını yaz. İstersen koçun yorumlasın.</span></div><a class="btn ana buyuk-btn" href="#/program">Programımı yaz' + IK.ok + '</a>';
    const bugunku = bugunkuGun();
    const sg = pr.gunler.find((x) => x.id === secilenGun) || bugunku || pr.gunler[0];
    const bitti = gun().antrenman;
    const setT = sg.hareketler.reduce((a, x) => a + (+x.set || 0), 0);
    const tur = akTur(sg);
    const mSat = (ik, yazi, ozn) => '<' + (ozn.href ? 'a href="' + ozn.href + '"' : 'button type="button" data-act="' + ozn.act + '"' + (ozn.ek || '')) + ' class="uc-satir" role="menuitem">' + akIk(ik) + '<span>' + yazi + '</span></' + (ozn.href ? 'a' : 'button') + '>';
    const menu = '<div class="uc-kap ust-uc"><button type="button" class="uc-btn" data-act="uc-ac" aria-haspopup="menu" aria-expanded="false" aria-label="Diğer seçenekler"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button>' +
      '<div class="uc-menu" role="menu">' +
        mSat('zor', 'Bugün zor · 20 dk', { act: 'basla', ek: ' data-id="' + sg.id + '" data-kisa="1"' }) +
        mSat('duzen', 'Programı düzenle', { href: '#/program' }) +
        mSat('paylas', 'Bu günü paylaş', { act: 'as-ac', ek: ' data-tur="gun-paylas" data-id="' + sg.id + '"' }) +
        mSat('rehber', 'Hareket rehberi', { href: '#/hareketler' }) +
        mSat('gecmis', 'Geçmiş', { href: '#/gecmis' }) +
      '</div></div>';
    const detay = '<div class="ak-detay"><div class="ak-detay-ic"><div class="liste-ust"><span class="k num">' + sg.hareketler.length + ' hareket</span><button class="metin-btn kucuk-metin" data-act="degis-mod" aria-pressed="' + degisMod + '">' + (degisMod ? 'Bitti' : 'Değiştir') + '</button></div><div class="liste">' + sg.hareketler.map((x, i) => {
        const hk = hedefKilo(x.id);
        const acik = degisAcik === sg.id + ':' + i;
        const alt = acik ? M.alternatifler(gunProfil(sg), x, sg.hareketler.map((y) => y.id)) : [];
        return '<div class="hareket-satir' + (acik ? ' acik' : '') + '"><div class="ad"><b>' + esc(D.HAREKET[x.id].ad) + '</b><span class="ik">' + (x.blok && ['ana', 'yard', 'izo'].indexOf(x.blok) < 0 ? BLOK[x.blok] + ' · ' : '') + esc(D.HAREKET[x.id].kas) + (x.not ? ' · ' + esc(x.not) : '') + '</span></div><span class="num" style="font-weight:800;font-size:14px;text-align:right">' + (+x.set || 0) + ' × ' + esc(x.tekrar) + (hk ? '<br><span class="ik" style="font-weight:600">' + sayi(hk, 1) + ' kg</span>' : '') + '</span>' +
          (degisMod ? '<button class="degis-btn" data-act="degisac" data-id="' + sg.id + ':' + i + '" aria-expanded="' + acik + '" aria-label="' + esc(D.HAREKET[x.id].ad) + ' yerine başka hareket seç">' + IK.degis + '</button>' : '') +
          (acik ? '<div class="degis-liste"><span class="ik">Bu hareket yoksa ya da yapamıyorsan, aynı kası çalıştıran biriyle değiştir:</span><div class="haplar">' +
            (alt.length ? alt.map((id) => '<button class="hap" data-act="degissec" data-id="' + sg.id + ':' + i + ':' + id + '">' + esc(D.HAREKET[id].ad) + '</button>').join('') : '<span class="ik">Ortamına uygun başka hareket bulunamadı.</span>') +
            '</div></div>' : '') + '</div>';
      }).join('') + '</div></div></div>';
    return ust(logo, '<div class="ust-sag">' + profilBtn() + menu + '</div>') +
      '<h1 class="baslik">Antrenman<span class="nokta">.</span></h1>' +
      '<div class="yatay" role="tablist" aria-label="Program günleri">' + pr.gunler.map((g) => '<button class="hap" role="tab" data-act="gunsec" data-id="' + g.id + '" aria-pressed="' + (g.id === sg.id) + '">' + GUN_KISA[g === bugunku ? haftaGunu() : gunHaftasi(g)] + ' · ' + esc(g.ad) + (g === bugunku ? ' · bugün' : '') + '</button>').join('') + '</div>' +
      '<div class="izgara"><div class="t genis ak-kart ak-' + tur + (akAcik ? ' acik' : '') + '">' +
        '<span class="ak-arka" aria-hidden="true"><svg class="ak-desen" viewBox="0 0 220 200">' + AK_DESEN[tur] + '</svg></span>' +
        '<div class="ak-ust"><span class="k num">' + GUN_AD[sg === bugunku ? haftaGunu() : gunHaftasi(sg)] + (sg === bugunku ? ' · bugün' : '') + ' · ' + setT + ' set' + (sg.dk ? ' · ~' + sg.dk + ' dk' : '') + '</span></div>' +
        '<button type="button" class="ak-ad" data-act="ak-ac" aria-expanded="' + akAcik + '"><span class="ak-isim">' + esc(sg.ad) + '<span class="nokta-k">.</span></span><span class="ak-ipucu">' + (akAcik ? 'Gizle' : 'Hareketleri gör') + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></button>' +
      '</div>' +
      '<div class="t genis ak-liste' + (akAcik ? ' acik' : '') + '">' + detay + '</div></div>' +
      (bitti ? '<div class="t limon"><span class="k">Bugün ' + esc(bitti.ad) + ' tamamlandı</span><span style="font-weight:700">İstersen yine de yeni bir antrenman başlatabilirsin.</span></div>' : '') +
      '<button class="btn ana buyuk-btn" data-act="basla" data-id="' + sg.id + '">' + esc(sg.ad) + ' başlat' + IK.ok + '</button>' + blokSerit() +
      '<a class="t genis ka-giris" href="#/kayitli"><span class="yigin" style="gap:2px"><span class="k">Kayıtlı antrenmanlar</span><b>' + ((S.antrKayit || []).length ? (S.antrKayit || []).length + ' kendi antrenmanın + hazır rutinler' : 'Esneme, mobilite, karın, kardiyo ve kendi hazırladıkların') + '</b></span>' + IK.ok + '</a>' +
      (S.jam ? '<a class="t koyu jam-giris" href="#/jam"><span class="k">Jam</span><b>Ortak antrenmandasın · ' + esc(S.jam.kod) + '</b></a>' : '');
  }

  /* ---------- hareket sayfası: her hareketin kendi sayfası (fotoğraf, kaslar, nasıl yapılır, senin geçmişin, benzerleri) ---------- */
  let hareketDonus = '';
  const SEVIYE_AD = { 1: 'Başlangıç', 2: 'Orta', 3: 'İleri' };
  const TIP_AD = { b: 'Çok eklemli', i: 'İzolasyon', s: 'Süreli', p: 'Patlayıcı', k: 'Kardiyo' };
  const KONTRA_AD = { omuz: 'omuz', diz: 'diz', bel: 'bel', dirsek: 'dirsek', bilek: 'bilek', boyun: 'boyun', kalca: 'kalça', ayak: 'ayak bileği' };
  // hareket ilerlemesi: en ağır set ya da tahmini 1 tekrar; her antrenman bir nokta, son nokta dolu
  let hsMetrik = 'kg';
  function hsIlerleme(gec) {
    const l = gec.filter((z) => (hsMetrik === 'e1' ? z.e1 : z.kg) > 0).slice(-16);
    if (l.length < 2) return gec.length ? '<div class="t genis hs-il"><span class="k">İlerleme</span><span class="ik">Bir antrenman daha kaydet, çizgin burada başlasın.</span></div>' : '';
    const v = l.map((z) => (hsMetrik === 'e1' ? z.e1 : z.kg)); const fark = Math.round((v[v.length - 1] - v[0]) * 10) / 10;
    const gun = Math.max(1, Math.round((new Date(l[l.length - 1].t) - new Date(l[0].t)) / 86400000)); const sure = gun >= 14 ? Math.round(gun / 7) + ' haftada' : gun + ' günde';
    const tarih = (t) => { const d = new Date(t); return isNaN(d) ? '' : d.getDate() + ' ' + AY[d.getMonth()].slice(0, 3); };
    const W = 340, H = 150, PX = 10, PY = 16; const mn = Math.min.apply(null, v), mx = Math.max.apply(null, v); const ar = Math.max(1, mx - mn);
    const nk = v.map((x, i) => [PX + (i * (W - 2 * PX)) / (v.length - 1), H - PY - ((x - mn) / ar) * (H - 2 * PY)]);
    const yol = nk.map((n, i) => (i ? 'L' : 'M') + n[0].toFixed(1) + ' ' + n[1].toFixed(1)).join(' ');
    const svg = '<svg class="hs-cizgi" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (hsMetrik === 'e1' ? 'Tahmini 1 tekrar' : 'En ağır set') + ' ' + sayi(v[0], 1) + ' kg’dan ' + sayi(v[v.length - 1], 1) + ' kg’a">' +
      '<line x1="0" x2="' + W + '" y1="' + PY + '" y2="' + PY + '" class="iz"/><line x1="0" x2="' + W + '" y1="' + (H - PY) + '" y2="' + (H - PY) + '" class="iz"/>' +
      '<path d="' + yol + '" class="cizgi"/>' + nk.map((n, i) => '<circle cx="' + n[0].toFixed(1) + '" cy="' + n[1].toFixed(1) + '" r="' + (i === nk.length - 1 ? 5.5 : 3.6) + '" class="' + (i === nk.length - 1 ? 'son' : 'nk') + '"/>').join('') + '</svg>';
    return '<div class="t genis hs-il"><div class="satir"><span class="k">İlerleme</span><div class="haplar hs-met">' + [['kg', 'En ağır set'], ['e1', 'Tahmini 1 tekrar']].map((m) => '<button class="hap" data-act="hs-metrik" data-m="' + m[0] + '" aria-pressed="' + (hsMetrik === m[0]) + '">' + m[1] + '</button>').join('') + '</div></div>' +
      '<div class="hs-ozet"><b class="num' + (fark > 0 ? ' art' : '') + '">' + (fark > 0 ? '+' : fark < 0 ? '−' : '') + sayi(Math.abs(fark), 1) + ' kg</b><span class="ik num">' + sayi(v[0], 1) + ' → ' + sayi(v[v.length - 1], 1) + ' kg · ' + l.length + ' antrenman, ' + sure + '</span></div>' +
      '<div class="hs-grafik-kap"><span class="hs-y num">' + sayi(mx, 1) + '</span>' + svg + '<span class="hs-y alt num">' + sayi(mn, 1) + '</span></div>' +
      '<div class="satir hs-x num"><span>' + tarih(l[0].t) + '</span><span>' + tarih(l[l.length - 1].t) + '</span></div></div>';
  }
  function hareketGrafik(l) {
    const v = l.map((z) => z.e1 || z.kg).filter((x) => x > 0); if (v.length < 2) return '';
    const W = 320, H = 110, P = 8; const mn = Math.min.apply(null, v), mx = Math.max.apply(null, v); const ar = Math.max(1, mx - mn);
    const nk = v.map((x, i) => [P + (i * (W - 2 * P)) / (v.length - 1), H - P - ((x - mn) / ar) * (H - 2 * P)]);
    const yol = nk.map((n, i) => (i ? 'L' : 'M') + n[0].toFixed(1) + ' ' + n[1].toFixed(1)).join(' ');
    const son = nk[nk.length - 1];
    return '<svg class="hs-grafik" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Tahmini en iyi tekrar ' + sayi(v[0], 1) + ' kg’dan ' + sayi(v[v.length - 1], 1) + ' kg’a"><path d="' + yol + ' L' + son[0].toFixed(1) + ' ' + (H - P) + ' L' + P + ' ' + (H - P) + 'Z" class="alan"/><path d="' + yol + '" class="cizgi"/><circle cx="' + son[0].toFixed(1) + '" cy="' + son[1].toFixed(1) + '" r="4.5" class="uc"/></svg>';
  }
  // Hareket rehberi: kütüphanedeki bütün hareketler; ara, bölgeye ve ekipmana göre süz, her birinin sayfasını aç
  let rbAra = ''; let rbBolge = ''; let rbEkip = '';
  const rbTum = () => Object.keys(K.HAREKET).map((id) => K.HAREKET[id]).filter((h) => D.HAREKET[h.id]);
  function rbListe() {
    const sozcuk = normal(rbAra).split(' ').filter(Boolean); const bol = PBOLGE.find((b) => b[0] === rbBolge);
    const l = rbTum().filter((h) => !bol || bol[2].indexOf(h.kalip) >= 0).filter((h) => !rbEkip || ekipUyar(h, rbEkip))
      .filter((h) => !sozcuk.length || sozcuk.every((w) => hAra(h).indexOf(w) >= 0))
      .sort((a, b) => (a.seviye || 1) - (b.seviye || 1) || a.ad.localeCompare(b.ad, 'tr'));
    if (!rbAra && !rbBolge) {
      const say = (b) => rbTum().filter((h) => b[2].indexOf(h.kalip) >= 0 && (!rbEkip || ekipUyar(h, rbEkip))).length;
      return '<div class="pd-kat">' + PBOLGE.map((b) => '<button type="button" class="pd-kat-k" data-act="rb-bolge" data-deger="' + b[0] + '"><b>' + esc(b[1]) + '</b><span class="num">' + say(b) + ' hareket</span>' + IK.ok + '</button>').join('') + '</div>';
    }
    const kam = (h) => { if (!km.mod || !esIzin()) return false; const b = km.mod.kameraBilgi(h.id, h.tip); return b.durum === 'iyi' || b.durum === 'dene'; };
    const satir = (h) => '<a class="pd-sec rb-satir" href="#/hareket/' + encodeURIComponent(h.id) + '"><span class="yigin"><b>' + esc(h.ad) + (hNot(h.id) ? '<i class="rb-not" aria-label="notun var"></i>' : '') + '</b><span class="ik">' + (h.tr ? esc(h.tr) + ' · ' : '') + esc(D.HAREKET[h.id].kas || 'Kondisyon') + ' · ' + h.ekipman.map((e) => K.EKIPMAN[e]).join(', ') + '</span></span>' +
      '<span class="rb-sag">' + (kam(h) ? '<span class="rb-kam" title="Kamerayla sayılır">' + IK_KAM + '</span>' : '') + (SEVIYE_AD[h.seviye] ? '<span class="rb-sev">' + SEVIYE_AD[h.seviye] + '</span>' : '') + OK_SAG + '</span></a>';
    return '<div class="satir pd-sonuc"><span class="ik num">' + l.length + ' hareket</span>' + (rbAra || rbBolge || rbEkip ? '<button class="metin-btn kucuk-metin" data-act="rb-temizle">Filtreleri temizle</button>' : '') + '</div>' +
      '<div class="t" style="padding:4px 12px">' + (l.length ? l.map(satir).join('') : '<div style="padding:8px 0">' + bosEkran('Bu filtrelerde hareket yok', 'Bir filtreyi kaldır; aradığın hâlâ yoksa Görüş bildir’den yaz, ekleyelim.', '<button class="btn cerceve kucuk" data-act="rb-temizle">Filtreleri temizle</button>') + '</div>') + '</div>';
  }
  const IK_KAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5h3l1.6-2.2h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13.2" r="3.2"/></svg>';
  function ekranHareketRehberi() {
    if (esIzin() && !km.mod) kmModYukle().then(() => { if (/^#\/hareketler/.test(location.hash)) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }, () => {});
    const n = rbTum().length;
    return ust(geri(rbGeri || '#/'), '<span class="alt">Hareket rehberi</span>') +
      '<h1 class="baslik">Hareketler<span class="nokta">.</span></h1><p class="ik rb-alt num">' + n + ' hareket. Nasıl yapılır, hangi kası çalıştırır, hangi ekipmanla.</p>' +
      '<label class="t rb-ara" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><input id="rbAra" type="search" autocomplete="off" placeholder="Hareket, kas ya da ekipman ara" value="' + esc(rbAra) + '" aria-label="Hareket ara"></label>' +
      '<div class="yatay" role="group" aria-label="Bölge">' + [['', 'Hepsi']].concat(PBOLGE.map((b) => [b[0], b[1]])).map((b) => '<button class="hap" data-act="rb-bolge" data-deger="' + b[0] + '" aria-pressed="' + (rbBolge === b[0]) + '">' + esc(b[1]) + '</button>').join('') + '</div>' +
      '<div class="yatay" role="group" aria-label="Ekipman">' + PEKIP.map((e) => '<button class="hap" data-act="rb-ekip" data-deger="' + e[0] + '" aria-pressed="' + (rbEkip === e[0]) + '">' + esc(e[1]) + '</button>').join('') + '</div>' +
      '<div id="rbListe">' + rbListe() + '</div>';
  }
  let rbGeri = '';
  /* ---------- kamerayla tekrar sayma ----------
     Görüntü telefonda işlenir; kare kaydedilmez, saklanmaz, hiçbir yere gönderilmez. Model ve kütüphane uygulamanın içinde: comeback/kamera/.
     Aynı motoru iki yer kullanır: gizli deneme ekranı (#/deneme/kamera) ve antrenmanda "eller serbest" (kamera sayar, hedefte set biter, dinlenme başlar, sıradaki söylenir).
     Eller serbest şimdilik yalnız yöneticiye ve deneme ekranından açanlara görünür (esIzin); hareket hareket ölçülüp açılacak. */
  const KM_KEY = 'comeback:kamera-deneme';
  const KM_SES = [['uyari', 'Uyarı'], ['sayi', 'Sayı ve uyarı'], ['kapali', 'Kapalı']];
  const kmAyar = () => { try { return JSON.parse(localStorage.getItem('comeback:kamera-ayar') || '{}'); } catch (e) { return {}; } };
  const kmAyarYaz = (a) => { try { localStorage.setItem('comeback:kamera-ayar', JSON.stringify(Object.assign(kmAyar(), a))); } catch (e) { /* yok */ } };
  const kmSesTur = () => kmAyar().ses || 'uyari';
  const kmTikAcik = () => kmAyar().tik !== false;
  // model: 'oto' (varsayılan) önce hassas modeli dener, telefon yetişemezse (kare başına ortalama 70 ms'den uzun) hızlıya geçer
  const kmModelAyar = () => kmAyar().model || 'oto';
  const kmModelTur = () => (kmModelAyar() === 'hizli' || (kmModelAyar() === 'oto' && kmAyar().yavas) ? 'hizli' : 'hassas');
  // hareket başına kamera sayımı kapalı mı (ayarlardaki büyük liste)
  const kmKapali = (id) => !!(kmAyar().kapali || {})[kokId(id)];
  function kmTikSes() { if (kmTikAcik()) { sesHazirla(); bip('tik'); } }
  // sağ-sol ayrı mı: deneme ekranında kural adına, antrenmanda hareket kimliğine göre hatırlanır
  const kmModSec = (anahtar) => (kmAyar().mod || {})[anahtar] || 'birlikte';
  const km = { baglam: '', kural: 'diz', hedef: 10, akis: null, on: true, model: null, islemci: '', sayac: null, mod: null, modSoz: null, dongu: 0, sonT: -1, sonCik: 0, kare: 0, kareT: 0, fps: 0, sonGor: 0, bitti: null, hata: '', yuk: false, tamam: false, uyariZ: 0 };
  const kmKayitlar = () => { try { return JSON.parse(localStorage.getItem(KM_KEY) || '[]'); } catch (e) { return []; } };
  const kmKayitYaz = (l) => { try { localStorage.setItem(KM_KEY, JSON.stringify(l.slice(-200))); } catch (e) { /* yok */ } };
  const kmKok = () => new URL('kamera/', location.href.split('#')[0].replace(/[^/]*$/, '')).href;
  // sayma kuralları küçük bir dosya; model ve kütüphane (yaklaşık 21 MB) yalnız kamera açılınca yüklenir
  function kmModYukle() {
    if (km.mod) return Promise.resolve(km.mod);
    if (!km.modSoz) { km.modSoz = import(kmKok() + 'sayac.js?v=6').then((m) => { km.mod = m; return m; }); km.modSoz.catch(() => { km.modSoz = null; }); }
    return km.modSoz;
  }
  // sesle söyleme: uygulama paketinde yerel sesli okuma eklentisi, tarayıcıda cihazın Türkçe sesi; ikisi de yoksa sessiz geçer
  let kmSonSoz = 0;
  function kmSoyle(metin, oncelik) {
    if (!metin || kmSesTur() === 'kapali') return; const t = Date.now();
    if (!oncelik && t - kmSonSoz < 900) return; kmSonSoz = t;
    try {
      const yerel = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;
      if (yerel) { Promise.resolve(yerel.stop()).catch(() => {}).then(() => yerel.speak({ text: metin, lang: 'tr-TR', rate: 1 })).catch(() => {}); return; }
      const ss = window.speechSynthesis; if (!ss) return; ss.cancel();
      const u = new SpeechSynthesisUtterance(metin); u.lang = 'tr-TR'; u.rate = 1.05;
      const v = (ss.getVoices() || []).find((x) => /^tr/i.test(x.lang)); if (v) u.voice = v; ss.speak(u);
    } catch (e) { /* yok */ }
  }
  const kmSesVar = () => !!(window.speechSynthesis || (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech));
  const kmDenemeYolu = () => /^#\/deneme\/kamera/.test(location.hash);
  const kmYerinde = () => (km.baglam === 'odak' ? esAcik() && /^#\/antrenman/.test(location.hash) : kmDenemeYolu());
  function kmDur() {
    cancelAnimationFrame(km.dongu); km.dongu = 0;
    if (km.akis) { km.akis.getTracks().forEach((t) => t.stop()); km.akis = null; }
  }
  async function kmAc(baglam) {
    km.baglam = baglam || km.baglam || 'deneme'; km.hata = ''; km.yuk = true; km.bitti = null; render(); sesHazirla();
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error('yok'), { name: 'Desteklenmiyor' });
      const [akis, mod] = await Promise.all([
        navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: km.on ? 'user' : 'environment', width: { ideal: 640 }, height: { ideal: 480 } } }),
        kmModYukle()
      ]);
      if (km.akis) km.akis.getTracks().forEach((t) => t.stop());
      km.akis = akis;
      if (!km.model) { const m = await mod.modelYukle(kmKok(), kmModelTur()); km.model = m.lm; km.islemci = m.islemci; km.modelTur = m.tur; km.sure = []; }
      km.yuk = false;
      if (!kmYerinde()) { kmDur(); return; }
      if (km.baglam === 'deneme') km.sayac = new mod.Sayac(km.kural, kmModSec(km.kural));
      km.sonGor = performance.now(); km.tamam = false; render(); kmBagla();
    } catch (e) {
      kmDur(); km.yuk = false;
      km.hata = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'Kamera izni yok. Telefonun ayarlarından izin verebilirsin; elle giriş her zaman çalışır.'
        : e && e.name === 'Desteklenmiyor' ? 'Bu cihazda kamera açılamıyor.' : e && e.name === 'NotFoundError' ? 'Kamera bulunamadı.' : 'Sayaç açılamadı: ' + String((e && e.message) || e).slice(0, 120);
      render();
    }
  }
  // ekran yeniden çizilince görüntüyü yeni öğeye bağla ve döngüyü sürdür
  function kmBagla() {
    const v = document.getElementById('kmVideo'); if (!v || !km.akis) return;
    if (v.srcObject !== km.akis) { v.srcObject = km.akis; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    if (!km.dongu) km.dongu = requestAnimationFrame(kmKare);
  }
  const kmYaz = (id, metin) => { const e = document.getElementById(id); if (e && e.textContent !== metin) e.textContent = metin; return e; };
  const kmVur = (e) => { if (!e) return; e.classList.remove('vur'); void e.offsetWidth; e.classList.add('vur'); };
  function kmKare() {
    km.dongu = requestAnimationFrame(kmKare);
    const t = performance.now(); const odak = km.baglam === 'odak';
    if (odak && esGoster(t)) return; // dinlenirken ya da sayılmayan harekette model çalışmaz (pil ve ısı)
    const v = document.getElementById('kmVideo'); const c = document.getElementById('kmCizim');
    if (!v || !c || !km.model || !km.sayac || v.readyState < 2 || !v.videoWidth) return;
    if (v.currentTime === km.sonT || t - km.sonCik < 55) return; km.sonT = v.currentTime; km.sonCik = t; // en çok ~18 kare/sn
    // amut gibi baş aşağı hareketlerde görüntü modele 180° çevrilerek verilir; noktalar sonra geri çevrilir
    const cev = !!km.sayac.h.cevir; let kay = v;
    if (cev) { const k = km.cevK || (km.cevK = document.createElement('canvas')); if (k.width !== v.videoWidth) { k.width = v.videoWidth; k.height = v.videoHeight; } const x = k.getContext('2d'); x.setTransform(-1, 0, 0, -1, k.width, k.height); x.drawImage(v, 0, 0); kay = k; }
    let r; const t0 = performance.now(); try { r = km.model.detectForVideo(kay, t); } catch (e) { return; }
    if (km.modelTur === 'hassas' && kmModelAyar() === 'oto' && km.sure) {
      km.sure.push(performance.now() - t0);
      if (km.sure.length >= 40) { const ort = km.sure.slice(10).reduce((a, x) => a + x, 0) / (km.sure.length - 10); km.sure = null;
        if (ort > 70) { kmAyarYaz({ yavas: true }); km.mod.modelYukle(kmKok(), 'hizli').then((m) => { if (km.akis) { km.model = m.lm; km.modelTur = m.tur; km.islemci = m.islemci; } }, () => {}); } }
    }
    km.kare++; if (t - km.kareT >= 1000) { km.fps = Math.round(km.kare * 1000 / (t - km.kareT)); km.kare = 0; km.kareT = t; }
    if (c.width !== v.videoWidth) { c.width = v.videoWidth; c.height = v.videoHeight; }
    let lm = r && r.landmarks && r.landmarks[0]; let o = null;
    if (lm && cev) lm = lm.map((p) => ({ x: 1 - p.x, y: 1 - p.y, z: p.z, visibility: p.visibility }));
    if (lm) { km.sonGor = t; if (!km.bitti) o = km.sayac.isle(lm, v.videoWidth / v.videoHeight, t); }
    km.mod.ciz(c.getContext('2d'), lm || null, c.width, c.height, km.on, !!(o ? o.hazir : km.sayac.hazir));
    const h = km.sayac.h; const tf = km.sayac.taraflar;
    if (o && o.yeni) {
      if (tf) { [['kmSayiL', tf.l], ['kmSayiR', tf.r]].forEach((z) => { const e = document.getElementById(z[0]); if (e && e.textContent !== String(z[1])) { e.textContent = z[1]; kmVur(e); } }); }
      else kmVur(kmYaz('kmSayi', String(km.sayac.sayi)));
    }
    if (o && o.yarim) { km.uyariZ = t; kmSoyle(h.uyari); kmYaz('kmYarim', km.sayac.yarim + ' yarım tekrar sayılmadı'); }
    kmYaz('kmDurum', km.bitti ? '' : km.uyariZ && t - km.uyariZ < 1800 ? h.uyari
      : !lm ? (t - km.sonGor > 5000 ? 'Saymakta zorlandım. Işığı ya da açıyı değiştirmeyi dene.' : 'Telefonu yasla. 2–3 adım geri çekil.')
        : o && o.kosul === false ? (h.kosulYazi || '') : !(o && o.hazir) ? 'Hareket eden yerin kadrajda olsun.' : km.sayac.durum.indexOf('bekle') >= 0 ? 'Hazır. Başla.' : '');
    kmYaz('kmBilgi', km.fps + ' kare/sn · ' + km.islemci + (o && o.olcu != null ? ' · ölçü ' + Math.round(o.olcu) + '° · ' + km.sayac.durum : ''));
    if (odak) esOlay(o, t); else kmDenemeOlay(o);
  }
  function kmDenemeOlay(o) {
    if (!o || !o.yeni) return; kmTikSes(); const tf = km.sayac.taraflar;
    if (o.ogrendi) { kmSoyle('Derinliğini öğrendim. Son iki tekrar sayıldı.', true); kmYaz('kmYarim', ''); }
    const bitti = tf ? tf.l >= km.hedef && tf.r >= km.hedef : km.sayac.sayi >= km.hedef;
    if (bitti && !km.tamam) { km.tamam = true; kmSoyle('Set tamam.', true); if (sesTur() !== 'yok') setTimeout(() => bip('zil'), 500); const k = document.getElementById('kmSahne'); if (k) k.classList.add('tamam'); }
    else if (kmSesTur() === 'sayi') kmSoyle(String(tf ? (o.taraf === 'l' ? tf.l : o.taraf === 'r' ? tf.r : tf.l + tf.r) : km.sayac.sayi), true);
  }
  // sahnenin içi: tek sayı (sağ-sol ayrıysa boş; sayılar kmTarafHtml ile sahnenin üstünde) + dinlenme süresi (ortada, büyük)
  const kmSayiHtml = (hedef) => (km.sayac && km.sayac.taraflar ? '' : '<div class="km-sayi-kap"><b class="km-sayi num" id="kmSayi">' + (km.sayac ? km.sayac.sayi : 0) + '</b><span class="km-hedef num" id="kmHedef">/ ' + hedef + '</span></div>') +
    '<div class="km-dinlen" aria-live="polite"><span>Dinlenme</span><b class="num" id="kmDinlenSure"></b></div>';
  // sağ-sol ayrı sayım: kameranın dışında, üstte; dinlenmede de yeri değişmez
  const kmTarafHtml = (hedef) => (km.sayac && km.sayac.taraflar ? '<div class="km-taraf-bar">' + (km.on ? ['l', 'r'] : ['r', 'l']).map((x) => '<span class="km-taraf"><i>' + (x === 'l' ? 'Sol' : 'Sağ') + '</i><b class="num" id="kmSayi' + x.toUpperCase() + '">' + km.sayac.taraflar[x] + '</b></span>').join('<span class="km-taraf-ara" aria-hidden="true"></span>') + '<span class="km-hedef num" id="kmHedef">/ ' + hedef + '</span></div>' : '');
  function ekranKameraDeneme() {
    const bas = ust(geri('#/profil'), '<span class="alt">Deneme</span>') + '<h1 class="baslik">Tekrar sayacı<span class="nokta">.</span></h1>' +
      '<p class="ik km-not">Deneme ekranı. Görüntü telefonunda işlenir; kaydedilmez, hiçbir yere gönderilmez.</p>';
    if (!km.mod) { kmModYukle().then(() => { if (kmDenemeYolu()) render(); }, () => {}); return bas + iskelet(2); }
    const KR = km.mod.KURAL; const h = KR[km.kural] || KR.diz; const ac = !!km.akis && km.baglam === 'deneme';
    const kayit = kmKayitlar(); const mod = kmModSec(km.kural);
    const ozet = Object.keys(KR).map((x) => { const l = kayit.filter((k) => k.tur === x); if (!l.length) return ''; const tam = l.filter((k) => k.sayilan === k.gercek).length; const bir = l.filter((k) => Math.abs(k.sayilan - k.gercek) <= 1).length; const fps = Math.round(l.reduce((a, k) => a + (k.fps || 0), 0) / l.length);
      return '<li><b>' + esc(KR[x].ad) + '</b><span class="num">' + l.length + ' set · tam doğru %' + Math.round(tam * 100 / l.length) + ' · en çok 1 fark %' + Math.round(bir * 100 / l.length) + ' · ' + fps + ' kare/sn</span></li>'; }).join('');
    const sahne = ac ? kmTarafHtml(km.hedef) + '<div class="km-sahne' + (km.tamam ? ' tamam' : '') + '" id="kmSahne"><video id="kmVideo" class="' + (km.on ? 'ayna' : '') + '" autoplay playsinline muted></video><canvas id="kmCizim" aria-hidden="true"></canvas>' +
      '<p class="km-durum" id="kmDurum" aria-live="polite"></p>' + kmSayiHtml(km.hedef) + '</div>' +
      '<p class="km-yarim num" id="kmYarim">' + (km.sayac && km.sayac.yarim ? km.sayac.yarim + ' yarım tekrar sayılmadı' : '') + '</p>' +
      '<p class="km-bilgi num" id="kmBilgi">yükleniyor</p>' : '';
    const bitti = km.bitti ? '<div class="t genis km-bitti"><span class="k">Set bitti</span><b class="km-soru">Sayılan ' + km.bitti.sayilan + '. Gerçekte kaç yaptın?</b>' + (km.bitti.yarim ? '<span class="ik">' + km.bitti.yarim + ' yarım tekrar sayılmadı.</span>' : '') +
      '<div class="km-adim"><button class="yuvarlak" data-act="km-gercek" data-d="-1" aria-label="Bir azalt">−</button><b class="num" id="kmGercek">' + km.bitti.gercek + '</b><button class="yuvarlak" data-act="km-gercek" data-d="1" aria-label="Bir artır">+</button></div>' +
      '<div class="satir" style="gap:8px"><button class="btn ana kucuk" data-act="km-kaydet" style="flex:1">' + (km.bitti.gercek === km.bitti.sayilan ? 'Doğru.' : 'Kaydet') + '</button><button class="btn cerceve kucuk" data-act="km-at">Kaydetme</button></div></div>' : '';
    return bas +
      '<div class="yatay" role="group" aria-label="Hareket türü">' + Object.keys(KR).map((x) => '<button class="hap" data-act="km-tur" data-tur="' + x + '" aria-pressed="' + (km.kural === x) + '">' + esc(KR[x].ad) + '</button>').join('') + '</div>' +
      (h.taraf ? '<div class="yatay" role="group" aria-label="Nasıl sayılsın">' + [['birlikte', 'İki kol birlikte'], ['ayri', 'Sağ ve sol ayrı']].map((x) => '<button class="hap" data-act="km-mod" data-mod="' + x[0] + '" aria-pressed="' + (mod === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' : '') +
      '<p class="ik km-ipucu">' + esc(h.yer) + (h.taraf ? (mod === 'ayri' ? ' Sağ ve sol ayrı sayılır; sırayla ya da tek kol yapabilirsin.' : ' İki kol birlikte ya da sırayla; her kaldırış bir tekrar.') : '') + '</p>' +
      '<div class="izgara">' +
      (ac ? '<div class="genis">' + sahne + '</div>' + bitti +
        (km.bitti ? '' : '<div class="satir genis km-dugmeler"><button class="btn cerceve kucuk" data-act="km-sifirla">Sıfırla</button><button class="btn cerceve kucuk" data-act="km-cevir">Çevir</button><button class="btn ana kucuk" data-act="km-bitir">Seti bitir</button></div>') +
        '<div class="t genis km-ses"><span class="k">Her tekrarda tık sesi</span><div class="haplar">' + [['ac', 'Açık'], ['kapali', 'Kapalı']].map((x) => '<button class="hap" data-act="km-tik" data-deger="' + x[0] + '" aria-pressed="' + ((x[0] === 'ac') === kmTikAcik()) + '">' + x[1] + '</button>').join('') + '</div><span class="ik">Sayılan her tekrarda kısa bir tık. Yarım tekrarda çalmaz.</span></div>' +
        '<div class="t genis km-ses"><span class="k">Sesli söyle</span><div class="haplar">' + KM_SES.map((x) => '<button class="hap" data-act="km-ses" data-ses="' + x[0] + '" aria-pressed="' + (kmSesTur() === x[0]) + '">' + x[1] + '</button>').join('') + '</div><span class="ik">' + (kmSesVar() ? 'Yarım tekrarda nedenini söyler: “' + esc(h.uyari) + '”' : 'Bu cihazda sesli okuma yok.') + '</span></div>' +
        '<div class="t genis km-hedef-kutu"><span class="k">Hedef tekrar' + (km.sayac && km.sayac.taraflar ? ' · her kol' : '') + '</span><div class="km-adim"><button class="yuvarlak" data-act="km-hedef" data-d="-1" aria-label="Hedefi azalt">−</button><b class="num">' + km.hedef + '</b><button class="yuvarlak" data-act="km-hedef" data-d="1" aria-label="Hedefi artır">+</button></div></div>' +
        '<button class="metin-btn genis" data-act="km-kapat" style="color:var(--ikincil)">Kamerayı kapat</button>'
      : '<div class="t genis km-izin"><span class="k">Kamera</span><b>Kamera yalnız tekrarlarını saymak için açılır. Görüntü telefonundan çıkmaz.</b><span class="ik">Telefonu yasla, 2–3 adım geri çekil. Sayılan tekrarı set sonunda sen onaylarsın.</span>' +
        (km.hata ? '<span class="ik" style="color:var(--hata)">' + esc(km.hata) + '</span>' : '') +
        '<button class="btn ana" data-act="km-ac"' + (km.yuk ? ' disabled' : '') + '>' + (km.yuk ? 'Açılıyor…' : 'Kamerayı aç') + '</button></div>') +
      '<div class="t genis km-antr"><div class="satir"><span class="yigin" style="gap:2px"><b>Antrenmanda kullan</b><span class="ik">Antrenman menüsüne “Kamerayla say” gelir: kamera sayar, hedefte set biter, dinlenme başlar.</span></span><button class="hap" data-act="km-antr" aria-pressed="' + esIzin() + '">' + (esIzin() ? 'Açık' : 'Kapalı') + '</button></div></div>' +
      '<div class="t genis km-kayit"><div class="satir"><span class="k">Deneme kayıtları</span>' + (kayit.length ? '<span class="ik num">' + kayit.length + ' set</span>' : '') + '</div>' +
        (ozet ? '<ul class="km-ozet">' + ozet + '</ul>' : '<span class="ik">Her setten sonra gerçek tekrar sayısını gir; doğruluk burada birikir. Hareket başına 3 set × 10 tekrar, iki farklı ışıkta.</span>') +
        (kayit.length ? '<div class="satir" style="gap:8px;justify-content:flex-start"><button class="btn cerceve kucuk" data-act="km-kopyala">Sonuçları kopyala</button><button class="metin-btn kucuk-metin" data-act="km-temizle" style="color:var(--ikincil)">' + (km.silOnay ? 'Emin misin? Tekrar bas' : 'Temizle') + '</button></div>' : '') + '</div>' +
      '</div>';
  }
  let kmTik = 0, kmTikZ = 0;
  document.addEventListener('visibilitychange', () => { if (document.hidden && km.akis) { kmDur(); km.bitti = null; if (kmDenemeYolu() || (esAcik() && /^#\/antrenman/.test(location.hash))) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } } });

  /* ---------- eller serbest antrenman ----------
     Antrenman ekranında kamera açıkken: tekrar sayılır → hedefe gelince (ya da bir süre tekrar gelmeyince) set biter → dinlenme başlar →
     zil çalar → sıradaki set ya da hareket söylenir. Süreli harekette kronometre kendiliğinden başlar ve hedefte biter.
     Kamerayla sayılmayan harekette ekran her zamanki hâline döner; son söz her zaman kullanıcıda ("Seti bitir" ve set düzeltme çalışır). */
  const es = { d: null, sonTekrar: 0, yari: false, geriZ: 0, gosterilen: '' };
  // yönetici varsayılan açık (kapatabilir); diğerleri ayarlardan açar
  const esIzin = () => (hesap && hesap.rol === 'admin' ? kmAyar().antr !== false : kmAyar().antr === true);
  const esAcik = () => !!(S.seans && S.seans.es) && esIzin();
  function esBilgi(x) {
    if (!km.mod) { kmModYukle().then(() => { if (esAcik() && /^#\/antrenman/.test(location.hash)) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }, () => {}); return { durum: 'yukleniyor' }; }
    if (kmKapali(x.id)) return { durum: 'kapali' };
    if (birimOf(x) !== 'tekrar') return { durum: 'sure' };
    return km.mod.kameraBilgi(x.id, (K.HAREKET[kokId(x.id)] || {}).tip);
  }
  const esHedef = (x, b) => { const ustT = +x.ust || +(String(x.tekrar || '').split(/[-–]/).pop()) || +x.alt || 10; return { hedef: b && b.iki ? ustT * 2 : ustT, alt: +x.alt || ustT }; };
  const esAd = (x) => (D.HAREKET[kokId(x.id)] || { ad: x.id }).ad;
  // şu an sırası gelen hareket ve set
  function esSimdi() {
    const s = S.seans; if (!s) return null; const hl = seansHareket(s); const ks = seansAnahtar({ hareketler: hl }); const oi = odakAdimNo(s, hl, ks);
    if (oi < 0) return { yer: 'isinma' }; if (oi >= hl.length) return { yer: 'soguma' };
    const x = hl[oi]; const k = ks[oi]; const l = s.setler[k] || []; const i = l.findIndex((y) => !y.ok && !y.atla);
    if (i < 0 || (s.atlanan && s.atlanan[k])) return { yer: 'bitti', x, k };
    return { yer: 'set', x, k, l, i, y: l[i] };
  }
  // ekran her çizildiğinde: sayaç sıradaki sete göre kurulur (aynı sette dokunulmaz, sayı korunur)
  function esKur() {
    if (!esAcik()) { if (es.d) es.d = null; return; }
    const c = esSimdi(); if (!c || c.yer !== 'set') { es.d = null; if (c && c.yer === 'soguma' && km.akis && km.baglam === 'odak') kmDur(); return; }
    if (es.d && es.d.k === c.k && es.d.i === c.i) return;
    const b = esBilgi(c.x); const hd = esHedef(c.x, b);
    clearTimeout(es.geriZ);
    es.d = { k: c.k, i: c.i, id: c.x.id, durum: b.durum, kural: b.kural || '', iki: !!b.iki, hedef: hd.hedef, alt: hd.alt };
    es.sonTekrar = performance.now(); es.yari = false; es.gosterilen = ''; km.tamam = false; km.uyariZ = 0;
    if (b.kural && km.mod) { const mod = kmModSec(c.x.id); const ek = { alttan: !!b.alttan }; if (!km.sayac) km.sayac = new km.mod.Sayac(b.kural, mod, ek); else km.sayac.ayar(b.kural, mod, ek); }
  }
  // sahnedeki büyük sayı: dinlenirken kalan süre, çalışırken tekrar. true dönerse o karede model çalıştırılmaz
  function esGoster(t) {
    const d = es.d; if (!d || !S.seans) return true;
    if (dinlenme) {
      const kalan = Math.max(0, Math.round((dinlenme.bitis - Date.now()) / 1000)); const yazi = Math.floor(kalan / 60) + ':' + String(kalan % 60).padStart(2, '0');
      if (es.gosterilen !== 'd' + yazi) { es.gosterilen = 'd' + yazi; const kap = document.getElementById('kmSahne');
        if (kap) kap.classList.add('dinlen'); kmYaz('kmDinlenSure', yazi); kmYaz('kmDurum', ''); const c = document.getElementById('kmCizim'); if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height); }
      es.sonTekrar = t; return true;
    }
    if (es.gosterilen && es.gosterilen[0] === 'd') { es.gosterilen = ''; const kap = document.getElementById('kmSahne'); if (kap) kap.classList.remove('dinlen'); const tf = km.sayac && km.sayac.taraflar;
      if (tf) { kmYaz('kmSayiL', String(tf.l)); kmYaz('kmSayiR', String(tf.r)); } else kmYaz('kmSayi', String(km.sayac ? km.sayac.sayi : 0)); kmYaz('kmHedef', '/ ' + d.hedef); es.sonTekrar = t; }
    if (!d.kural) return true;
    // bir süre tekrar gelmediyse set biter: yorulup bıraktı ya da kadrajdan çıktı
    if (km.sayac && km.sayac.sayi > 0 && t - es.sonTekrar > 8000 && km.sayac.dinlenik) { esSetBitir('bosta'); return true; }
    return false;
  }
  function esOlay(o, t) {
    const d = es.d; if (!d || !o) return;
    if (o.yarim) es.sonTekrar = t;
    if (!o.yeni) return;
    kmTikSes(); es.sonTekrar = t; const n = km.sayac.sayi; const tf = km.sayac.taraflar;
    if (o.ogrendi) { kmSoyle('Derinliğini öğrendim. Son iki tekrar sayıldı.', true); kmYaz('kmYarim', ''); }
    if (d.iki && !es.yari && n >= d.hedef / 2 && n < d.hedef) { es.yari = true; es.sonTekrar = t + 7000; kmSoyle('Diğer taraf.', true); }
    else if (kmSesTur() === 'sayi' && !(tf ? tf.l >= d.hedef && tf.r >= d.hedef : n >= d.hedef)) kmSoyle(String(tf ? (o.taraf === 'l' ? tf.l : tf.r) : n), true);
    if (tf ? tf.l >= d.hedef && tf.r >= d.hedef : n >= d.hedef) esSetBitir('hedef');
  }
  function esSetBitir(neden) {
    const d = es.d; const s = S.seans; if (!d || !s) return; const y = (s.setler[d.k] || [])[d.i]; if (!y || y.ok) return;
    const tf = km.sayac && d.kural ? km.sayac.taraflar : null; const n = km.sayac && d.kural ? km.sayac.sayi : 0;
    let tekrar = tf ? (Math.min(tf.l, tf.r) || Math.max(tf.l, tf.r)) : d.iki ? Math.floor(n / 2) : n;
    if (neden === 'elle' && !tekrar) tekrar = parseInt(y.tekrar, 10) || d.alt; // kamera sayamadıysa kullanıcının yazdığı ya da hedefin altı
    if (!tekrar) return;
    y.tekrar = String(tekrar); if (n) y.km = 1;
    const ad0 = d.k; es.d = null;
    EYLEM.tik({ dataset: { h: d.k, i: String(d.i) } }); // dinlenmeyi başlatır, sıradaki sete ya da harekete geçer, ekranı yeniden çizer
    esDuyur('set', { tekrar, oncekiK: ad0 });
  }
  // sesli duyurular: tek cümle hâlinde (yeni söz bir öncekini keser)
  function esDuyur(ne, ek) {
    if (!esAcik()) return; const c = esSimdi(); if (!c) return; const d = es.d;
    const hedefYazi = (x) => { const b = esBilgi(x); if (b.durum === 'sure') { const v = kronoHedef(c.y || {}, x); return v ? (v >= 60 && v % 60 === 0 ? v / 60 + ' dakika' : v + ' saniye') : ''; } const h = esHedef(x, b); return (b.iki ? h.hedef / 2 + ' tekrar, her taraf' : h.hedef + ' tekrar'); };
    const setNo = () => { const calis = c.l.filter((z) => z.tur !== 'isinma'); return c.y.tur === 'isinma' ? 'Isınma seti' : 'Set ' + (calis.indexOf(c.y) + 1); };
    let soz = '';
    if (ne === 'set') {
      soz = ek.sure ? 'Süre tamam. ' : 'Set tamam. ' + ek.tekrar + ' tekrar. ';
      if (c.yer === 'soguma') soz += 'Setler bitti. Soğumaya geç.';
      else if (c.yer === 'set') { const sn = dinlenme ? Math.round((dinlenme.bitis - Date.now()) / 1000) : 0; if (sn > 5) soz += (sn >= 60 && sn % 30 === 0 ? (sn % 60 === 0 ? sn / 60 + ' dakika' : Math.floor(sn / 60) + ' buçuk dakika') : sn + ' saniye') + ' dinlen. '; if (c.k !== ek.oncekiK) soz += 'Sırada ' + esAd(c.x) + '. '; if (!dinlenme) { soz += 'Dinlenmeden devam.'; if (esBilgi(c.x).durum === 'sure') esSureBaslat(c); } }
    } else if (ne === 'basla' || ne === 'dinlenme') {
      if (c.yer !== 'set') return;
      const b = esBilgi(c.x);
      soz = (ne === 'dinlenme' ? '' : '') + esAd(c.x) + '. ' + setNo() + '. ' + hedefYazi(c.x) + '. ';
      if (b.durum === 'sure') { soz += 'Beş saniye sonra başlıyor.'; esSureBaslat(c); }
      else if (b.kural) soz += 'Hazır olunca başla.';
      else soz += 'Bu hareket kamerayla sayılmıyor. Bitince ekrana dokun.';
    }
    void d; if (soz) kmSoyle(soz.trim(), true);
  }
  // süreli hareket: 5 saniye sonra kronometre kendiliğinden başlar (hedefe gelince kronoCiz bitirir)
  function esSureBaslat(c) {
    clearTimeout(es.geriZ); const k = c.k, i = c.i;
    es.geriZ = setTimeout(() => { const s2 = esSimdi(); if (!esAcik() || !s2 || s2.yer !== 'set' || s2.k !== k || s2.i !== i || krono || dinlenme) return; if (sesTur() !== 'yok') bip('git'); EYLEM.krono({ dataset: { h: k, i: String(i) } }); }, 5500);
  }
  // dinlenme bitince: sıradaki set duyurulur
  function esDinlenmeBitti() { if (!esAcik()) return; es.sonTekrar = performance.now(); setTimeout(() => esDuyur('dinlenme'), 900); }
  function esAcKapa(ac) {
    if (!S.seans) return;
    if (!ac) { S.seans.es = false; kaydet(); clearTimeout(es.geriZ); es.d = null; if (km.baglam === 'odak') kmDur(); const sY = window.scrollY; render(); window.scrollTo(0, sY); return; }
    S.seans.es = true; kaydet(); kmAc('odak').then(() => { const c = esSimdi(); if (km.akis && c && c.yer === 'set' && !dinlenme) esDuyur('basla'); });
  }
  AS_EK['es-bilgi'] = () => ({ etiket: 'Kamerayla say', ic: '<h2 class="sik-bas">Kamerayla say<span class="nokta">.</span></h2>' +
    '<div class="hb-bolum"><p class="hb-nasil">Telefonu seni gören bir yere yasla. Tekrarları kamera sayar; hedefe gelince set biter, dinlenme başlar, zil çalınca devam edersin.</p>' +
    '<p class="hb-nasil"><b>Kamera yalnız tekrarlarını saymak için açılır. Görüntü telefonundan çıkmaz, kaydedilmez.</b></p>' +
    '<p class="hb-nasil">Her hareket kamerayla sayılmaz. Sayılmayan harekette ekran her zamanki gibi çalışır; set bitince dokunman yeter.</p></div>' +
    '<button class="btn ana buyuk-btn" data-act="as-is" data-is="es-onay">Kamerayı aç</button>' });
  // antrenman ekranındaki sahne: soluk görüntü, çizgi figür, büyük sayı
  function esSahneHtml(x, k, l, sec, b) {
    const y = l[sec]; const calis = l.filter((z) => z.tur !== 'isinma'); const no = y.tur === 'isinma' ? 'Isınma seti' : 'Set ' + (calis.indexOf(y) + 1) + ' / ' + calis.length;
    const hd = esHedef(x, b); const KR = km.mod.KURAL[b.kural] || {}; const kg = oku(y.kg) || 0; const hh = K.HAREKET[kokId(x.id)] || {};
    const agirlik = kg > 0 || (hh.ekipman || []).some((e) => ['vucut', 'kutu', 'barfiks', 'paralel', 'alan'].indexOf(e) < 0);
    const adim = hh.artis && hh.artis < 2.5 ? hh.artis : 2.5; const mod = kmModSec(x.id);
    const kgSatir = agirlik ? '<div class="es-kg"><button class="od-adim-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + sec + '" data-alan="kg" data-d="-' + adim + '" aria-label="Kiloyu azalt">−</button><b class="num">' + (kg ? sayi(kg, 2) : '0') + '<i> kg</i></b><button class="od-adim-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + sec + '" data-alan="kg" data-d="' + adim + '" aria-label="Kiloyu artır">+</button></div>' : '';
    if (!km.akis || km.baglam !== 'odak') return '<div class="es es-kapali"><b>Kamera kapalı.</b><span class="ik">' + esc(KR.yer || '') + '</span>' + (km.hata ? '<span class="ik" style="color:var(--hata)">' + esc(km.hata) + '</span>' : '') +
      '<button class="btn ana" data-act="es-kamera"' + (km.yuk ? ' disabled' : '') + '>' + (km.yuk ? 'Açılıyor…' : 'Kamerayı aç') + '</button>' + kgSatir + '</div>';
    return '<div class="es">' + kmTarafHtml(hd.hedef) + '<div class="km-sahne es-sahne' + (km.tamam ? ' tamam' : '') + '" id="kmSahne"><video id="kmVideo" class="' + (km.on ? 'ayna' : '') + '" autoplay playsinline muted></video><canvas id="kmCizim" class="' + (km.on ? '' : '') + '" aria-hidden="true"></canvas>' +
      '<span class="es-set num">' + no + (b.durum === 'dene' ? '' : '') + '</span><p class="km-durum" id="kmDurum" aria-live="polite"></p>' + kmSayiHtml(hd.hedef) + '</div>' +
      '<div class="es-satir">' + kgSatir + (KR.taraf ? '<button class="hap kucuk" data-act="es-mod" data-id="' + esc(x.id) + '" aria-pressed="' + (mod === 'ayri') + '">Sağ ve sol ayrı</button>' : '') + '<button class="metin-btn kucuk-metin" data-act="es-cevir">Çevir</button></div>' +
      '<p class="km-yarim num" id="kmYarim">' + (km.sayac && km.sayac.yarim && es.d && es.d.k === k ? km.sayac.yarim + ' yarım tekrar sayılmadı' : '') + '</p>' +
      '<p class="km-bilgi num" id="kmBilgi"></p></div>';
  }
  const esBant = (b) => '<p class="es-bant">' + (b.durum === 'kapali' ? 'Bu hareket için kamera sayımı kapalı. Ayarlar → Kamerayla sayım.' : b.durum === 'sure' ? 'Süre tutulur. Kronometre kendiliğinden başlar.' : b.durum === 'yukleniyor' ? 'Kamera hazırlanıyor.' : 'Bu hareket kamerayla sayılmıyor. Bitince “Seti bitir”e dokun.') + '</p>';
  // hareket sayfasında kamera bilgisi (eller serbest açık olanlara)
  function kamKutu(id, h) {
    if (!esIzin()) return ''; if (!km.mod) { kmModYukle().then(() => { if (location.hash.indexOf('#/hareket/') === 0) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }, () => {}); return ''; }
    const b = km.mod.kameraBilgi(id, h.tip); const KR = b.kural ? km.mod.KURAL[b.kural] : null;
    const yazi = b.durum === 'iyi' ? 'Kamerayla sayılır.' : b.durum === 'dene' ? 'Kamerayla sayılır; koşul zor, sayım şaşabilir.' : b.durum === 'sure' ? 'Süre tutulur; kronometre kendiliğinden başlar.' : 'Kamerayla sayılmaz.';
    return '<div class="t genis" style="gap:6px"><span class="k b-baslik">' + IK_KAM.replace('<svg', '<svg width="16" height="16" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"') + 'Eller serbest</span><b style="font-size:16px">' + yazi + '</b>' +
      (b.neden ? '<span class="ik">' + esc(b.neden) + '</span>' : '') + (KR ? '<span class="ik">' + esc(KR.yer) + (b.iki ? ' İki taraf arka arkaya sayılır.' : '') + '</span>' : '') + '</div>';
  }
  function ekranHareketSayfa(id) {
    const h = K.HAREKET[id]; const d = D.HAREKET[id];
    if (!h || !d) return ust(geri(hareketDonus || '#/antrenman'), '<span class="alt">Hareket</span>') + '<h1 class="baslik">Hareket bulunamadı<span class="nokta">.</span></h1><div class="izgara">' + bosEkran('Bu hareket kütüphanede yok', 'Adı değişmiş ya da kaldırılmış olabilir. Kayıtların duruyor.', '<a class="btn ana kucuk" href="#/antrenman">Antrenmana dön' + IK.ok + '</a>') + '</div>';
    const geriYol = hareketDonus || '#/antrenman';
    const gor = hareketGorsel(id) || '<figure class="hs-foto bos" aria-label="' + esc(h.ad) + '"><span class="hs-foto-ad">' + esc(h.ad) + '<span class="nokta">.</span></span></figure>';
    const kas = (l, cls) => l.map((m) => '<span class="hs-kas ' + cls + '">' + esc(K.KAS[m] || m) + '</span>').join('');
    const ek = (h.ekipman || []).map((e) => (K.EKIPMAN || {})[e] || e).join(' · ');
    const son = S.son[id]; const rek = S.rekor[id]; const gec = (S.hgec || {})[id] || [];
    const benzer = Object.keys(K.HAREKET).filter((k) => k !== id && K.HAREKET[k].kalip === h.kalip).slice(0, 6);
    const kontra = (h.kontra || []).filter(Boolean);
    return ust(geri(geriYol), '<span class="alt">' + esc(TIP_AD[h.tip] || 'Hareket') + '</span>') +
      '<h1 class="baslik">' + esc(h.ad) + '<span class="nokta">.</span></h1>' + (h.tr ? '<p class="ik hs-tr">' + esc(h.tr) + '</p>' : '') +
      (hNot(id) ? hnSatir(id) : '<button class="metin-btn kucuk-metin hn-ekle" data-act="hn-ac" data-id="' + esc(id) + '">' + IK_NOT + 'Not ekle</button>') +
      '<div class="izgara hs">' + '<div class="genis hs-gorsel">' + gor + '</div>' +
      '<div class="t genis" style="gap:10px"><span class="k">Çalışan kaslar</span><div class="hs-kaslar">' + kas(h.birincil, 'ana') + kas(h.ikincil, '') + '</div>' +
        '<div class="hs-bilgi num"><div><span class="ik">Ekipman</span><b>' + esc(ek || 'Ekipman yok') + '</b></div><div><span class="ik">Seviye</span><b>' + (SEVIYE_AD[h.seviye] || '—') + '</b></div>' + (h.artis ? '<div><span class="ik">Kilo artışı</span><b>' + sayi(h.artis, 1) + ' kg</b></div>' : '') + '</div></div>' +
      (h.ipucu ? '<div class="t genis kobalt" style="gap:8px"><span class="k">Nasıl yapılır</span><span style="font-size:17px;font-weight:700;line-height:1.45">' + esc(h.ipucu) + '</span></div>' : '') +
      kamKutu(id, h) +
      (kontra.length ? '<div class="t genis" style="gap:6px"><span class="k">Dikkat</span><span style="font-size:15px;line-height:1.5">' + esc(kontra.map((k) => KONTRA_AD[k] || k).join(', ')) + ' bölgende ağrı ya da sakatlık varsa hafif kiloyla dene; ağrı olursa bırak ve benzer bir hareket seç.</span></div>' : '') +
      '<div class="t genis" style="gap:10px"><span class="k">Senin kaydın</span>' +
        (son ? '<div class="hs-bilgi num"><div><span class="ik">Son yaptığın</span><b>' + esc(String(son.tarih || '').split('-').reverse().slice(0, 2).join('.')) + ' · ' + son.setler.filter((y) => y.tur !== 'isinma').map((y) => (y.kg ? sayi(y.kg, 1) + '×' : '') + y.tekrar).join(', ') + '</b></div>' + (rek ? '<div><span class="ik">Rekorun</span><b>' + sayi(rek.kg, 1) + ' kg × ' + rek.tekrar + '</b></div>' : '') + '</div>' : '<span class="ik">Bu hareketi henüz kaydetmedin. İlk setinden sonra gelişimin burada görünür.</span>') +
        '</div>' + hsIlerleme(gec) +
      (benzer.length ? '<div class="t genis" style="gap:4px"><span class="k">Benzer hareketler</span><div class="hs-benzer">' + benzer.map((k) => '<a href="#/hareket/' + encodeURIComponent(k) + '"><b>' + esc(K.HAREKET[k].ad) + '</b><span class="ik">' + esc((K.HAREKET[k].ekipman || []).map((e) => (K.EKIPMAN || {})[e] || e).join(' · ')) + '</span>' + IK.ok + '</a>').join('') + '</div></div>' : '') +
      '</div>';
  }

  // hareket görseli: kullanıcının cinsiyetine göre (yoksa diğeri); başlangıç ve bitiş üst üste, yavaşça geçiş yapar
  // hareket görseli: canlı Nokta (nokta/1/sahne.js, ilk gerekince yüklenir). Eski fotoğraf yalnız 3B açılamazsa görünür.
  let nkSoz = null;
  function noktaYukle() {
    if (nkSoz) return nkSoz;
    nkSoz = import(new URL(NK_YOL + 'sahne.js?v=8', location.href.split('#')[0].replace(/[^/]*$/, '')).href).then((m) => { m.basla(); return m; });
    nkSoz.catch(() => { document.body.classList.add('nk-kapali'); });
    return nkSoz;
  }
  function hareketGorselEski(id) {
    const g = (window.CB_GORSEL || {})[id]; if (!g) return '';
    const tam = (l) => l && (l.indexOf('tut') >= 0 || (l.indexOf('bas') >= 0 && l.indexOf('bit') >= 0));
    const c0 = S.profil && S.profil.cinsiyet === 'k' ? 'k' : 'e';
    const c = tam(g[c0]) ? c0 : tam(g[c0 === 'k' ? 'e' : 'k']) ? (c0 === 'k' ? 'e' : 'k') : null;
    if (!c) return '';
    const ad = esc(D.HAREKET[id] ? D.HAREKET[id].ad : id);
    return '<img src="gorsel/' + id + '_' + c + '_' + (g[c].indexOf('tut') >= 0 ? 'tut' : 'bas') + '.webp" alt="' + ad + '" loading="lazy" decoding="async" width="960" height="720">';
  }
  // Nokta'nın ağırlığı son setin kilosundan (yük kademesi; kademeyi sahne.js tarifin ekipmanına göre bulur). Antrenmandaysa bu seansın son biten seti, değilse son antrenmanın son çalışma seti.
  function nkSonKg(id) {
    const kok = kokId(id), w = (l) => (l || []).filter((x) => x && x.tur !== 'isinma' && x.tur !== 'drop' && oku(x.kg) > 0);
    const s = S.seans; if (s) { const hl = seansHareket(s), ks = seansAnahtar({ hareketler: hl }); for (let i = 0; i < hl.length; i++) if (kokId(hl[i].id) === kok) { const l = w(s.setler[ks[i]]), ok = l.filter((x) => x.ok); const x = ok.length ? ok[ok.length - 1] : l[0]; if (x) return oku(x.kg); } }
    const son = (S.son || {})[id] || (S.son || {})[kok]; const l = w(son && son.setler); return l.length ? oku(l[l.length - 1].kg) : 0;
  }
  function hareketGorsel(id) {
    if (!D.HAREKET[id] && !(window.CB_GORSEL || {})[id]) return '';
    noktaYukle();
    const ad = esc(D.HAREKET[id] ? D.HAREKET[id].ad : id);
    const kg = nkSonKg(id), st = Object.assign({}, nkStil() || {}, kg > 0 ? { kg } : {});
    return '<figure class="hg nk" data-nk="' + esc(id) + '" data-nk-ad="' + ad + '"' + (Object.keys(st).length ? ' data-nk-stil="' + esc(JSON.stringify(st)) + '"' : '') + ' aria-label="' + ad + '">' + hareketGorselEski(id) + '</figure>';
  }


  // ısınma ve soğuma: günün ağırlıklı bölgesine göre (genel ısınma + dinamik hareket; soğumada statik esneme)
  const ISINMA = {
    genel: [['Hafif kardiyo', '3–5 dk · bisiklet, kürek ya da tempolu yürüyüş; hafif terleyene kadar']],
    alt: [['Vücut ağırlığıyla squat', '10 tekrar, yavaş ve derin'], ['Kalça açma (dünyanın en iyi esnemesi)', 'her yan 5 tekrar'], ['Yürüyüş lunge', 'her bacak 6'], ['Bacak sallama', 'öne-arkaya ve yana, her bacak 10'], ['Glute bridge', '10 tekrar, tepede 1 sn sık']],
    ust: [['Kol çevirme', 'öne ve arkaya 10’ar'], ['Bantla pull-apart', '15 tekrar'], ['Duvar kayması (wall slide)', '10 tekrar'], ['Kedi-deve', '8 tekrar, sırtı yuvarla ve aç'], ['Hafif şınav', '8 tekrar']],
    tum: [['Inchworm (el yürüyüşü)', '5 tekrar'], ['Vücut ağırlığıyla squat', '10 tekrar'], ['Kol çevirme', 'öne ve arkaya 10’ar'], ['Kalça açma', 'her yan 4 tekrar'], ['Jumping jack', '20 tekrar']]
  };
  const SOGUMA = {
    alt: [['Ön bacak esnemesi', 'ayakta, her bacak 30 sn'], ['Arka bacak esnemesi', 'oturarak, 30 sn'], ['Güvercin duruşu (kalça)', 'her yan 30 sn'], ['Baldır esnemesi', 'duvara dayan, her bacak 30 sn']],
    ust: [['Göğüs esnemesi', 'kapı kenarında, 30 sn'], ['Lat esnemesi', 'bara tutun, kalçayı geri it, 30 sn'], ['Omuz arkası', 'kolu göğsün önünden çek, her kol 20 sn'], ['Triceps esnemesi', 'dirsek başın arkasında, her kol 20 sn']],
    tum: [['Çocuk duruşu', '45 sn, derin nefes'], ['Ön bacak esnemesi', 'her bacak 30 sn'], ['Göğüs esnemesi', 'kapı kenarında, 30 sn'], ['Arka bacak esnemesi', '30 sn']]
  };
  function gunBolge(g) {
    let alt = 0, ust = 0;
    g.hareketler.forEach((x) => { const h = K.HAREKET[x.id]; if (!h) return; h.birincil.forEach((m) => { if (['on_bacak', 'arka_bacak', 'kalca', 'baldir', 'adduktor'].indexOf(m) >= 0) alt += x.set; else if (m !== 'karin' && m !== 'bel') ust += x.set; }); });
    return alt > ust * 2 ? 'alt' : ust > alt * 2 ? 'ust' : 'tum';
  }
  const rutinListe = (l) => '<ol class="rutin">' + l.map((x) => '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>').join('') + '</ol>';

  // seansın hareket listesi: başlarken programdan kopyalanır, değiştirme/atlama yalnızca bugünü etkiler
  const seansHareket = (s) => s.hareketler || ((S.program.gunler.find((g) => g.id === s.gunId) || { hareketler: [] }).hareketler);
  const setEtiket = (l, i) => { const y = l[i]; const ayni = l.slice(0, i + 1).filter((z) => (z.tur || '') === (y.tur || '')).length; return y.tur === 'isinma' ? 'I' + ayni : y.tur === 'drop' ? '↳D' : y.tur === 'ek' ? '+' + ayni : String(ayni); };
  // dinlenme: programın önerdiği süre; kişi bir hareket için değiştirdiyse o hareketin her antrenmanında onu kullan
  const dinOneri = (x) => (x.dinlenme === 0 ? 0 : x.dinlenme || 90);
  const dinOzelMi = (x) => !!(S.ayar && S.ayar.dinOzel && S.ayar.dinOzel[x.id]);
  const dinSn = (x) => (dinOzelMi(x) ? S.ayar.dinOzel[x.id] : dinOneri(x));
  const dakYaz = (sn) => Math.floor(sn / 60) + ':' + String(sn % 60).padStart(2, '0');
  let dinAcik = null;
  function dinSecici(x, k) {
    const o = dinOneri(x); const su = dinSn(x); const ozel = dinOzelMi(x);
    const sec = [45, 60, 90, 120, 150, 180, 240].filter((v) => v !== o);
    return '<div class="din-panel"><span class="k">Setler arası dinlenme</span><div class="haplar">' +
      '<button class="hap" data-act="din-sec" data-id="' + x.id + '" data-sn="0" aria-pressed="' + !ozel + '">Önerilen · ' + dakYaz(o) + '</button>' +
      sec.map((v) => '<button class="hap" data-act="din-sec" data-id="' + x.id + '" data-sn="' + v + '" aria-pressed="' + (ozel && su === v) + '">' + dakYaz(v) + '</button>').join('') + '</div>' +
      '<span class="ik">Ağır, çok eklemli hareketlerde 2–3 dk; tek eklemli hareketlerde 60–90 sn yeterli. Seçtiğin süre bu hareketin sonraki antrenmanlarında da kalır.</span></div>';
  }
  // takip detayı: yeni başlayana sade, ileri seviyeye her şey. Varsayılan deneyimden gelir, menüden değişir
  const TAKIP = { sade: ['Sade', 'Kilo, tekrar ve tik. Drop set, ısınma seti ekleme ve RIR gizli.'], standart: ['Standart', 'Isınma seti ekleme ve yedekte kalan tekrar (RIR) görünür.'], detayli: ['Detaylı', 'Her şey açık: drop set, ısınma seti, RIR.'] };
  const takipVarsayilan = () => (S.profil && S.profil.deneyim === 'baslangic' ? 'sade' : S.profil && S.profil.deneyim === 'ileri' ? 'detayli' : 'standart');
  const takipSeviye = () => (S.ayar && TAKIP[S.ayar.takip] ? S.ayar.takip : takipVarsayilan());
  const setSayilir = (y) => y.ok && !y.atla && y.tur !== 'isinma';
  // Bugün zor: günün antrenmanının ~20 dakikalık asgari hâli. En önemli 3 hareket, her birinde 2 çalışma seti; geri kalanı bugün atlanır.
  // Kesilen setler ve atlanan hareketler saklanır; "Tam antrenmana dön" hepsini geri getirir.
  const KISA_ONCELIK = { ana: 0, guc: 1, yard: 2, vurgu: 3, izo: 4, odak: 5, core: 6, onleme: 7, kardiyo: 8 };
  function kisalt(s) {
    const hl = seansHareket(s); const ks = seansAnahtar({ hareketler: hl });
    const sira = hl.map((x, i) => i).sort((a, b) => ((KISA_ONCELIK[hl[a].blok] != null ? KISA_ONCELIK[hl[a].blok] : 2) - (KISA_ONCELIK[hl[b].blok] != null ? KISA_ONCELIK[hl[b].blok] : 2)) || a - b);
    const tut = new Set(sira.slice(0, 3)); const ilkTut = sira.slice(0, 3).sort((a, b) => a - b)[0];
    const kayit = { atlanan: [], kesilen: {} };
    hl.forEach((x, i) => {
      const k = ks[i];
      if (!tut.has(i)) { if (!s.atlanan[k]) { s.atlanan[k] = true; kayit.atlanan.push(k); } return; }
      const l = s.setler[k] || []; const isinma = l.filter((y) => y.tur === 'isinma'); const calis = l.filter((y) => y.tur !== 'isinma');
      const isTut = i === ilkTut ? isinma.slice(0, 1) : []; const bas = isinma.slice(isTut.length); const son = calis.slice(2);
      if (!bas.length && !son.length) return;
      s.setler[k] = isTut.concat(calis.slice(0, 2)); kayit.kesilen[k] = { bas, son };
    });
    s.kisa = kayit;
  }
  function kisaGeriAl(s) {
    if (!s || !s.kisa) return;
    s.kisa.atlanan.forEach((k) => { delete s.atlanan[k]; });
    Object.keys(s.kisa.kesilen).forEach((k) => { const l = s.setler[k]; if (!l) return; const c = s.kisa.kesilen[k]; s.setler[k] = c.bas.concat(l).concat(c.son); });
    delete s.kisa;
  }
  let seAcik = null; let degisKalici = false;
  const sureYaz = (ms) => { const t = Math.max(0, Math.floor(ms / 1000)); const sa = Math.floor(t / 3600); const dk = Math.floor((t % 3600) / 60); const sn = t % 60; return (sa ? sa + ':' + String(dk).padStart(2, '0') : dk) + ':' + String(sn).padStart(2, '0'); };
  setInterval(() => { const e = document.getElementById('seansSure'); if (e && S.seans) e.innerHTML = rakamHtml(sureYaz(Date.now() - S.seans.baslangic)); }, 1000);
  /* ---------- odak: antrenmanda tek hareket ekranı ----------
     Varsayılan görünüm. Üstte hareket adımları, ortada tek hareket; aktif sette büyük kilo/tekrar ayarı ve plaka dökümü.
     Hareket bitince sıradakine kendiliğinden geçer; yana kaydırarak ya da adımlara dokunarak gezilir. */
  const IK_GERIAL = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';
  const odakMi = () => !(S.ayar && S.ayar.seansGorunum === 'liste');
  function hareketBittiMi(s, k) { const l = s.setler[k] || []; return (s.atlanan && s.atlanan[k]) || (l.length && l.every((y) => y.ok || y.atla)); }
  function odakIdx(s, hl, ks) {
    if (typeof s.odak === 'number' && s.odak >= 0 && s.odak < hl.length) return s.odak;
    const i = ks.findIndex((k) => !hareketBittiMi(s, k)); return i < 0 ? Math.max(0, hl.length - 1) : i;
  }
  function odakAdim(s, hl, ks, oi) {
    return '<nav class="odak-adim" aria-label="Hareketler"><button class="odak-ok" data-act="odak-git" data-i="' + (oi - 1) + '" aria-label="Önceki hareket"' + (oi ? '' : ' disabled') + '>' + IK.geri + '</button>' +
      '<div class="odak-noktalar">' + hl.map((x, i) => '<button class="odak-n' + (i === oi ? ' su' : '') + (hareketBittiMi(s, ks[i]) ? ' bitti' : '') + (s.atlanan && s.atlanan[ks[i]] ? ' atla' : '') + '" data-act="odak-git" data-i="' + i + '" aria-label="' + (i + 1) + '. hareket: ' + esc((D.HAREKET[x.id] || { ad: x.id }).ad) + '"' + (i === oi ? ' aria-current="step"' : '') + '><span class="num">' + (i + 1) + '</span></button>').join('') + '</div>' +
      '<button class="odak-ok ileri" data-act="odak-git" data-i="' + (oi + 1) + '" aria-label="Sonraki hareket"' + (oi < hl.length - 1 ? '' : ' disabled') + '>' + IK.geri + '</button>' +
      '<span class="odak-say num">' + (oi + 1) + ' / ' + hl.length + '</span></nav>';
  }
  // plaka: bar 20 kg, her yana en büyükten küçüğe
  const PLAKA = [25, 20, 15, 10, 5, 2.5, 1.25];
  function plakaHesap(kg) { let yan = (kg - 20) / 2; if (!(yan > 0)) return null; const l = []; PLAKA.forEach((p) => { while (yan >= p - 1e-6) { l.push(p); yan -= p; } }); return { l, kalan: Math.round(yan * 100) / 100 }; }
  function plakaHtml(kg) {
    const p = plakaHesap(kg); if (!p) return kg > 0 && kg <= 20 ? '<div class="plaka ik">Yalnızca bar (20 kg)</div>' : '';
    const boy = { 25: 46, 20: 42, 15: 36, 10: 30, 5: 24, 2.5: 18, 1.25: 14 };
    return '<div class="plaka" aria-label="Her yana ' + p.l.map((x) => sayi(x, 2)).join(' + ') + ' kg"><span class="plaka-bar" aria-hidden="true"></span>' + p.l.map((x) => '<i class="p' + String(x).replace('.', '_') + '" style="height:' + boy[x] + 'px" aria-hidden="true"></i>').join('') +
      '<span class="plaka-yazi num">Bar 20 + her yana ' + p.l.map((x) => '<span class="nw">' + sayi(x, 2) + '</span>').join(' + ') + (p.kalan ? ' · ' + sayi(p.kalan * 2, 2) + ' kg eksik' : '') + '</span></div>';
  }
  function aktifPanel(x, k, i, y, et) {
    const kg = oku(y.kg) || 0; const h = K.HAREKET[x.id] || {}; const barbell = (h.ekipman || []).indexOf('barbell') >= 0;
    const adim = h.artis && h.artis < 2.5 ? h.artis : 2.5;
    return '<div class="aktif-panel" data-h="' + k + '"><span class="k">' + (y.tur === 'isinma' ? 'Isınma seti ' : 'Set ') + esc(et) + '</span>' +
      '<div class="ap-satir"><div class="ap-alan"><button class="ap-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + i + '" data-alan="kg" data-d="-' + adim + '" aria-label="Kiloyu ' + sayi(adim, 2) + ' azalt">−</button><div class="ap-deger"><b class="num" data-ap="kg">' + (kg ? sayi(kg, 2) : '—') + '</b><span>kg</span></div><button class="ap-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + i + '" data-alan="kg" data-d="' + adim + '" aria-label="Kiloyu ' + sayi(adim, 2) + ' artır">+</button></div>' +
      '<div class="ap-alan"><button class="ap-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + i + '" data-alan="tekrar" data-d="-1" aria-label="Tekrarı azalt">−</button><div class="ap-deger"><b class="num" data-ap="tekrar">' + (y.tekrar || x.alt || '—') + '</b><span>tekrar</span></div><button class="ap-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + i + '" data-alan="tekrar" data-d="1" aria-label="Tekrarı artır">+</button></div></div>' +
      (barbell ? plakaHtml(kg) : '') +
      '<button class="btn ana buyuk-btn ap-bitir" data-act="tik" data-h="' + k + '" data-i="' + i + '">Seti bitir' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button></div>';
  }
  /* ---------- odak v2: ısınma → hareketler → soğuma, tek ekran ----------
     Üstte COMEBACK noktaları: yapılmamış = kobalt çember, bitmiş = dolu kobalt nokta; ilki ısınma, sonuncusu soğuma.
     Her nokta, "Sıradaki" ve menüdeki hareket listesi bir adıma götürür. Setlerin hepsine dokunulur, kilo önceden yazılır. */
  let odMenu = false; let odIpucu = false; let odSec = null; let odEkle = false; let odAra = '';
  // antrenman sırasında eklenecek hareketler: arama boşsa şu anki hareketin alternatifleri
  function odEkleListe() {
    if (!S.seans) return '';
    const hl = seansHareket(S.seans); const soz = normal(odAra).split(' ').filter(Boolean);
    let l;
    if (!soz.length) { const x = hl[Math.max(0, Math.min(hl.length - 1, S.seans.odak || 0))]; l = (x ? M.alternatifler(S.profil, x, hl.map((y) => y.id)) : []).map((id) => K.HAREKET[id]).filter(Boolean); }
    else l = Object.keys(K.HAREKET).map((id) => K.HAREKET[id]).filter((h) => soz.every((w) => hAra(h).indexOf(w) >= 0)).sort((a, b) => a.seviye - b.seviye).slice(0, 30);
    return (soz.length ? '' : '<span class="k od-ekle-k">' + (l.length ? 'Bu harekete benzeyenler' : 'Aramaya başla') + '</span>') +
      (l.length ? l.map((h) => '<button class="od-ekle-sec" data-act="od-ekle-sec" data-id="' + h.id + '"><span><b>' + esc(D.HAREKET[h.id].ad) + '</b><span class="ik">' + esc((D.HAREKET[h.id].kas || 'Kondisyon') + ' · ' + h.ekipman.map((e) => K.EKIPMAN[e]).join(', ')) + '</span></span>' + IK.arti.replace('<svg', '<svg width="18" height="18"') + '</button>').join('') : (soz.length ? '<p class="ik" style="padding:8px 4px">Bu aramada hareket yok.</p>' : ''));
  }
  const odIsindi = (s) => !!s.isindi || Object.values(s.setler || {}).some((l) => l.some((y) => y.ok));
  function odakAdimNo(s, hl, ks) {
    if (typeof s.odak === 'number' && s.odak >= -1 && s.odak <= hl.length) return s.odak;
    if (!odIsindi(s)) return -1;
    const i = ks.findIndex((k) => !hareketBittiMi(s, k)); return i < 0 ? hl.length : i;
  }
  function odakNoktalar(s, hl, ks, oi) {
    // 8 Aralık (Batu: "en üstte noktalar var ya ona başka bişey bulalım" → şerit): her hareket bir çizgi parçası, setleri bittikçe soldan dolar
    const n = (i, sinif, etiket, d, t) => '<button class="od-n ' + sinif + (i === oi ? ' su' : '') + '" data-act="odak-git" data-i="' + i + '"' + (t ? ' data-t="' + t + '"' : '') + ' style="--d:' + (Math.round((d || 0) * 1000) / 1000) + '" aria-label="' + esc(etiket) + '"' + (i === oi ? ' aria-current="step"' : '') + '><i></i></button>';
    const ilerle = (k) => { const l = (s.setler[k] || []).filter((y) => y.tur !== 'isinma'); return [l.length ? l.filter((y) => y.ok || y.atla).length / l.length : 0, l.length]; };
    return '<nav class="od-noktalar" aria-label="Antrenman adımları">' +
      n(-1, 'ek' + (odIsindi(s) ? ' bitti' : ''), 'Isınma', odIsindi(s) ? 1 : 0) +
      hl.map((x, i) => { const p = ilerle(ks[i]); return n(i, (hareketBittiMi(s, ks[i]) ? 'bitti' : '') + (s.atlanan && s.atlanan[ks[i]] ? ' atla' : '') + (x.ss && i < hl.length - 1 ? ' ss' : ''), (i + 1) + '. hareket: ' + (D.HAREKET[x.id] || { ad: x.id }).ad + ', ' + Math.round(p[0] * p[1]) + ' / ' + p[1] + ' set', p[0], p[1]); }).join('') +
      n(hl.length, 'ek', 'Soğuma', oi >= hl.length ? 1 : 0) + '</nav>';
  }
  // ilk kez yapılan hareket için kısa not: süreli ya da vücut ağırlığıysa kilo demiyoruz
  function ilkYazi(x) { const h = K.HAREKET[x.id] || {}; const b = birimOf(x); if (b !== 'tekrar') return 'İlk kez yapıyorsun. Rahat nefes al, zorlamadan tut.'; if ((h.ekipman || []).join() === 'vucut') return 'İlk kez yapıyorsun. Önce formuna odaklan.'; return 'İlk kez yapıyorsun. Rahat bir kiloyla başla.'; }
  function odakSetler(l, k, sec, aktifIdx, x) {
    const sureli = x && birimOf(x) !== 'tekrar';
    return '<div class="od-setler" role="list" aria-label="Setler">' + l.map((y, i) => {
      const et = setEtiket(l, i); const ok = y.ok && !y.atla;
      const sinif = 'od-set' + (i === sec ? ' su' : '') + (ok ? ' ok' : '') + (ok && y.rk ? ' rk' : '') + (y.atla ? ' atla' : '') + (y.tur ? ' ' + y.tur : '') + (i === aktifIdx && i !== sec ? ' sira' : '');
      const ic = '<span class="od-set-no num">' + et + '</span><span class="od-set-d num">' + (y.atla ? 'atlandı' : sureli && !y.kg ? (y.tekrar ? esc(y.tekrar) : (x.alt || '—')) + ' ' + birimOf(x) : (y.kg ? esc(y.kg) : '—') + '×' + (y.tekrar ? esc(y.tekrar) : '—')) + '</span>';
      return '<button role="listitem" class="' + sinif + '" data-act="' + (y.atla ? 'set-atla' : 'od-set') + '" data-h="' + k + '" data-i="' + i + '" aria-pressed="' + (i === sec) + '" aria-label="' + et + '. set' + (ok ? ', bitti' : '') + (y.atla ? ', atlandı. Geri almak için dokun' : '') + '">' + ic + '</button>';
    }).join('') + '</div>';
  }
  // ortadaki giriş: hangi set, kilo ve tekrar
  function odakGiris(x, k, l, sec, aktifIdx, once) {
    const y = l[sec]; const kg = oku(y.kg) || 0; const h = K.HAREKET[x.id] || {}; const barbell = (h.ekipman || []).indexOf('barbell') >= 0;
    const adim = h.artis && h.artis < 2.5 ? h.artis : 2.5; const bitmis = y.ok && !y.atla;
    const calis = l.filter((z) => z.tur !== 'isinma'); const bitti = calis.filter((z) => z.ok && !z.atla).length;
    const no = y.tur === 'isinma' ? 'Isınma seti' : 'Set ' + (calis.indexOf(y) + 1) + '<i> / ' + calis.length + '</i>';
    const satir = (ad, deger, birim, d, etiket) => '<div class="od-adim"><button class="od-adim-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + sec + '" data-alan="' + ad + '" data-d="-' + d + '" aria-label="' + etiket + ' azalt">−</button>' +
      '<label class="od-adim-d"><input class="od-adim-in num' + (String(deger).length >= 5 ? ' uzun' : '') + '" data-ap="' + ad + '" data-in="' + ad + '" data-h="' + k + '" data-i="' + sec + '" inputmode="' + (ad === 'kg' ? 'decimal' : 'numeric') + '" enterkeyhint="done" autocomplete="off" placeholder="0" value="' + esc(deger) + '" style="width:' + (Math.max(1, String(deger).length) + 0.4) + 'ch" aria-label="' + (ad === 'kg' ? 'Kilo' : 'Tekrar') + ', dokunup yazabilirsin"><span>' + birim + '</span></label>' +
      '<button class="od-adim-btn" data-act="ap-deg" data-h="' + k + '" data-i="' + sec + '" data-alan="' + ad + '" data-d="' + d + '" aria-label="' + etiket + ' artır">+</button></div>';
    // geçen seferin aynı seti ile karşılaştır
    const oCalis = once ? once.setler.filter((z) => z.tur !== 'isinma') : [];
    const oSet = y.tur !== 'isinma' ? oCalis[calis.indexOf(y)] : null;
    let gecenHtml = '';
    if (oSet) {
      const f = Math.round((kg - (oku(oSet.kg) || 0)) * 100) / 100;
      const hap = !kg ? '' : f > 0 ? '<b class="od-fark art num">+' + sayi(f, 2) + ' kg</b>' : f < 0 ? '<b class="od-fark num">−' + sayi(-f, 2) + ' kg</b>' : '<b class="od-fark num">aynı kilo</b>';
      gecenHtml = ''; void hap;
    } else if (!once) gecenHtml = '<span class="od-gecen">' + ilkYazi(x) + '</span>';
    return '<div class="od-giris" data-h="' + k + '">' + odakGecen(x, once, false) +
      '<div class="od-giris-ust"><span class="od-giris-no num">' + no + '</span><span class="od-sayac-nokta" aria-hidden="true">' + calis.map((z, i) => '<i class="' + (i < bitti ? 'ok' : '') + (z === y ? ' su' : '') + '"></i>').join('') + '</span></div>' +
      (sec !== aktifIdx ? '<div class="od-panel-ust"><span class="k">' + (bitmis ? 'Bitti · düzenliyorsun' : 'Önceden yazıyorsun') + '</span>' + (aktifIdx >= 0 ? '<button class="metin-btn kucuk-metin" data-act="od-set-kapat">Sıradaki sete dön</button>' : '') + '</div>' : '') +
      satir('kg', kg ? sayi(kg, 2) : '', 'kg', adim, 'Kiloyu ' + sayi(adim, 2)) +
      satir('tekrar', y.tekrar || x.alt || '', 'tekrar', 1, 'Tekrarı') +
      (barbell ? plakaHtml(kg) : '') +
      gecenHtml + '</div>';
  }
  function odakGecen(x, once, artir) {
    if (!once || !once.setler || !once.setler.length) return '';
    const cl = once.setler.filter((z) => z.tur !== 'isinma'); const vol = cl.reduce((a, z) => a + (oku(z.kg) || 0) * (parseInt(z.tekrar, 10) || 0), 0);
    const d = once.tarih && /^\d{4}-\d{2}-\d{2}$/.test(once.tarih) ? tgun(once.tarih) : null; let ni = 0, nc = 0;
    const sat = once.setler.slice(0, 7).map((z) => '<li class="' + (z.tur === 'isinma' ? 'isn' : '') + '"><span>' + (z.tur === 'isinma' ? 'I' + (++ni) : z.tur === 'drop' ? 'D' : String(++nc)) + '</span><b class="num">' + (oku(z.kg) ? sayi(oku(z.kg), 2) + ' kg × ' : '') + esc(String(z.tekrar)) + '</b></li>').join('');
    const sr = S.seans && S.seans.rk && S.seans.rk[x.id]; const r = sr || S.rekor[x.id];
    const hedef = artir || birimOf(x) !== 'tekrar' ? '' : r && r.kg && r.tekrar ? sayi(r.kg, 2) + ' kg ile ' + ((+r.tekrar || 0) + 1) + ' tekrar yeni rekor olur.' : '';
    return '<div class="od-gs" role="button" tabindex="0" data-act="as-ac" data-tur="hareket-bilgi" data-id="' + esc(x.id) + '" data-b="' + esc(birimOf(x)) + '" aria-label="Önceki antrenmanları aç"><div class="od-gs-ust"><span>Geçen sefer' + (d ? ' · ' + d.getDate() + ' ' + AY[d.getMonth()] : '') + '</span>' + (vol ? '<b class="num">' + sayi(vol) + ' kg</b>' : '') + '</div><ol class="od-gs-liste">' + sat + '</ol>' + (hedef ? '<p class="od-gs-hedef">' + hedef + '</p>' : '') + '</div>';
  }
  function odakBitirBtn(k, l, sec) {
    const y = l[sec]; const bitmis = y.ok && !y.atla;
    return bitmis ? '<button class="btn ana buyuk-btn ap-bitir" data-act="od-set-kapat">Tamam</button>'
      : '<button class="btn ana buyuk-btn ap-bitir" data-act="tik" data-h="' + k + '" data-i="' + sec + '">Seti bitir' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>';
  }
  // görsel yoksa orta alan: set sayacı ve geçen seferki setler
  function odakOrta(x, l, sec, once) {
    const calis = l.filter((y) => y.tur !== 'isinma'); const bitti = calis.filter((y) => y.ok && !y.atla).length;
    const su = sec >= 0 ? l[sec] : null;
    const no = su ? (su.tur === 'isinma' ? 'Isınma' : 'Set ' + (calis.indexOf(su) + 1)) : 'Bitti';
    const gecen = once ? once.setler.filter((y) => y.tur !== 'isinma').map((y) => sayi(y.kg, 1) + '×' + y.tekrar) : [];
    return '<div class="od-sayac"><span class="od-sayac-no num">' + no + (su && su.tur !== 'isinma' ? '<i> / ' + calis.length + '</i>' : '') + '</span>' +
      '<span class="od-sayac-nokta" aria-hidden="true">' + calis.map((y, i) => '<i class="' + (i < bitti ? 'ok' : '') + '"></i>').join('') + '</span>' +
      (gecen.length ? '<span class="od-gecen num">Geçen sefer · ' + gecen.join('  ') + '</span>' : '<span class="od-gecen">' + ilkYazi(x) + '</span>') + '</div>';
  }
  function odakMenuHtml(s, x, k, hl, ks, l, aktifIdx, oi) {
    const sat = (act, yazi, ek) => '<button class="od-m" data-act="' + act + '"' + (ek || '') + '>' + yazi + '</button>';
    const hareket = oi >= 0 && oi < hl.length;
    const seg = hareket && odSeg !== 'antrenman' && !odEkle ? 'hareket' : 'antrenman';
    const bolum = hareket ? '<div class="od-seg" role="tablist" aria-label="Menü bölümü">' + [['hareket', 'Bu hareket'], ['antrenman', 'Antrenman']].map((z) => '<button type="button" role="tab" data-act="od-seg" data-s="' + z[0] + '" aria-selected="' + (seg === z[0]) + '">' + z[1] + '</button>').join('') + '</div>' : '';
    return '<div class="od-perde" data-act="od-menu" aria-hidden="true"></div><div class="od-sayfa od-menu-sayfa seg-' + seg + '" role="dialog" aria-modal="true" aria-label="Antrenman menüsü"><span class="od-tutamak" aria-hidden="true"></span>' + bolum +
      (seg === 'hareket' ? '<div class="od-seg-ic">' : '') +
      (hareket && seg === 'hareket' ? '<div class="od-grup"><span class="k">' + esc((D.HAREKET[x.id] || { ad: x.id }).ad) + '</span>' +
        sat('se-ac', 'Değiştir ya da atla', ' data-h="' + k + '" aria-expanded="' + (seAcik === k) + '"') + (seAcik === k ? acKap('se', seSecenek(x, k, hl)) : '') +
        (dinOneri(x) ? sat('din-ac', 'Dinlenme · ' + dakYaz(dinSn(x)), ' data-h="' + k + '" aria-expanded="' + (dinAcik === k) + '"') + (dinAcik === k ? acKap('din', dinSecici(x, k)) : '') : '') +
        sat('set-ekle', '+ Set ekle', ' data-h="' + k + '" data-tur="ek"') +
        (takipSeviye() !== 'sade' ? sat('set-ekle', '+ Isınma seti', ' data-h="' + k + '" data-tur="isinma"') : '') +
        (takipSeviye() === 'detayli' ? sat('set-ekle', '+ Drop set', ' data-h="' + k + '" data-tur="drop"') : '') +
        (aktifIdx >= 0 ? sat('set-atla', 'Bu seti atla', ' data-h="' + k + '" data-i="' + aktifIdx + '"') : '') + '</div>' : '') +
      (seg === 'hareket' ? '<div class="od-grup"><a class="od-m" href="#/koc">Bir yerin mi ağrıdı? Koça danış</a></div></div></div>' : '') +
      (seg === 'hareket' ? '' : '<div class="od-grup"><span class="k">Hareketler</span>' +
        '<button class="od-m od-sira" data-act="odak-git" data-i="-1"><i class="od-mn' + (odIsindi(s) ? ' bitti' : '') + '"></i>Isınma</button>' +
        (hl.length > 1 ? '<span class="od-tasi-ipucu">Sırasını değiştirmek için basılı tut, sürükle.</span>' : '') +
        hl.map((y, i) => '<button class="od-m od-sira od-tasinir' + (i === oi ? ' su' : '') + '" data-act="odak-git" data-i="' + i + '"><i class="od-mn' + (hareketBittiMi(s, ks[i]) ? ' bitti' : '') + '"></i><span>' + esc((D.HAREKET[y.id] || { ad: y.id }).ad) + '</span><span class="od-m-sag num">' + (+y.set || 0) + ' set</span></button>').join('') +
        '<button class="od-m od-sira" data-act="odak-git" data-i="' + hl.length + '"><i class="od-mn"></i>Soğuma</button>' +
        '<button class="od-m od-ekle-btn" data-act="od-ekle-ac" aria-expanded="' + odEkle + '">' + IK.arti.replace('<svg', '<svg width="18" height="18"') + 'Hareket ekle</button>' +
        (odEkle ? '<div class="od-ekle"><input id="odAra" type="search" placeholder="Hareket ara: squat, makine, dambıl…" autocomplete="off" enterkeyhint="search" value="' + esc(odAra) + '" aria-label="Eklenecek hareketi ara"><div id="odEkleListe">' + odEkleListe() + '</div></div>' : '') + '</div>' +
      '<div class="od-grup">' + '<a class="od-m" href="#/koc">Bir yerin mi ağrıdı? Koça danış</a>' +
        (esIzin() ? sat('es-ac', esAcik() ? 'Kamerayla sayımı kapat' : 'Kamerayla say · eller serbest') : '') +
        sat('gorunum', 'Liste görünümüne geç', ' data-deger="liste"') + (s.kisa ? sat('kisa-iptal', 'Tam antrenmana dön') : '') + '</div>' +
      '<button class="btn siyah buyuk-btn" data-act="bitir">' + (bitirOnay ? 'Bitirmek için bir kez daha bas' : 'Antrenmanı bitir' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"')) + '</button>' +
      '<button class="metin-btn" data-act="iptal" style="align-self:center;color:' + (iptalOnay ? 'var(--hata)' : 'var(--ikincil)') + '">' + (iptalOnay ? 'Emin misin? Kaydetmeden çıkmak için tekrar bas' : 'Kaydetmeden çık') + '</button></div>');
  }
  let odSeg = 'hareket';
  let odSonSec = '';
  // antrenman sırasında hareketlerin yerini değiştir (menüde basılı tut, sürükle); setler hareketle birlikte taşınır
  let odTasiZaman = 0;
  function seansTasi(from, to) {
    const s = S.seans; if (!s || from === to) return; const hl = seansHareket(s); if (!s.hareketler) s.hareketler = JSON.parse(JSON.stringify(hl));
    const ks0 = seansAnahtar({ hareketler: s.hareketler }); const atla = s.atlanan || {};
    const l = s.hareketler.map((x, i) => ({ x, set: s.setler[ks0[i]] || [], atla: !!atla[ks0[i]], su: i === s.odak }));
    const [e] = l.splice(from, 1); l.splice(to, 0, e);
    s.hareketler = l.map((z) => z.x); const ks1 = seansAnahtar({ hareketler: s.hareketler });
    const ys = {}, ya = {}; l.forEach((z, i) => { ys[ks1[i]] = z.set; if (z.atla) ya[ks1[i]] = true; });
    s.setler = ys; s.atlanan = ya; const yeniOdak = l.findIndex((z) => z.su); if (yeniOdak >= 0) s.odak = yeniOdak;
    odSec = null; kaydet(true);
  }
  (function odTasiKur() {
    let t = null;
    document.addEventListener('pointerdown', (e) => {
      const el = e.target.closest && e.target.closest('.od-tasinir'); if (!el || !S.seans) return;
      const y0 = e.clientY; clearTimeout(el._z);
      el._z = setTimeout(() => {
        const liste = Array.from(el.parentElement.querySelectorAll('.od-tasinir')); const i = liste.indexOf(el); if (i < 0) return;
        const konum = liste.map((x) => { const r = x.getBoundingClientRect(); return { ust: r.top, h: r.height }; });
        t = { el, liste, i, hedef: i, konum, y0, h: konum[i].h };
        el.classList.add('surukle'); liste.forEach((x, j) => { if (j !== i) x.style.transition = 'transform 200ms cubic-bezier(.23,1,.32,1)'; });
        if (navigator.vibrate) navigator.vibrate(8);
      }, 380);
      const iptal = () => { clearTimeout(el._z); document.removeEventListener('pointerup', iptal); document.removeEventListener('pointercancel', iptal); };
      document.addEventListener('pointerup', iptal); document.addEventListener('pointercancel', iptal);
      el._y0 = y0;
    });
    document.addEventListener('pointermove', (e) => {
      if (!t) { const el = e.target.closest && e.target.closest('.od-tasinir'); if (el && el._z && Math.abs(e.clientY - (el._y0 || e.clientY)) > 8) clearTimeout(el._z); return; }
      e.preventDefault(); const dy = e.clientY - t.y0; t.el.style.transform = 'translateY(' + dy + 'px) scale(1.02)';
      const merkez = t.konum[t.i].ust + t.h / 2 + dy; let hedef = t.i;
      t.konum.forEach((k, j) => { if (j < t.i && merkez < k.ust + k.h / 2) hedef = Math.min(hedef, j); if (j > t.i && merkez > k.ust + k.h / 2) hedef = Math.max(hedef, j); });
      t.hedef = hedef;
      t.liste.forEach((x, j) => { if (j === t.i) return; let kay = 0; if (t.i < hedef && j > t.i && j <= hedef) kay = -t.h; else if (t.i > hedef && j < t.i && j >= hedef) kay = t.h; x.style.transform = kay ? 'translateY(' + kay + 'px)' : ''; });
    }, { passive: false });
    const birak = () => { if (!t) return; const { i, hedef } = t; t.liste.forEach((x) => { x.style.transform = ''; x.style.transition = ''; }); t.el.classList.remove('surukle'); t = null; odTasiZaman = Date.now(); if (hedef !== i) { seansTasi(i, hedef); const sc = document.querySelector('.od-sayfa'); const st = sc ? sc.scrollTop : 0; render(); const sc2 = document.querySelector('.od-sayfa'); if (sc2) sc2.scrollTop = st; } };
    document.addEventListener('touchmove', (e) => { if (t) e.preventDefault(); }, { passive: false });
    document.addEventListener('pointerup', birak); document.addEventListener('pointercancel', birak);
  })();
  function ekranOdak() {
    esKur(); // eller serbest: sayaç sıradaki sete göre kurulu olsun (sahne doğru sayıyla çizilsin)
    const s = S.seans; const sg = S.program.gunler.find((x) => x.id === s.gunId) || { ad: s.ad || 'Antrenman', hareketler: seansHareket(s) };
    const hl = seansHareket(s); const ks = seansAnahtar({ hareketler: hl });
    const oi = odakAdimNo(s, hl, ks);
    const ust0 = '<header class="od-ust"><a class="od-ikon" href="#/" aria-label="Ana sayfa">' + IK.geri + '</a>' +
      '<div class="od-gun"><div class="od-gun-ust"><span>' + esc(sg.ad) + (s.kisa ? ' · kısa' : '') + '</span><b class="num" id="seansSure">' + sureYaz(Date.now() - s.baslangic) + '</b></div>' + odakNoktalar(s, hl, ks, oi) + '</div>' +
      '<button class="od-ikon" data-act="od-menu" aria-label="Antrenman menüsü" aria-expanded="' + odMenu + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button></header>';
    const sonraki = (from) => { for (let j = from + 1; j < hl.length; j++) if (!hareketBittiMi(s, ks[j])) return j; return -1; };
    const sir = (i) => '<button class="od-siradaki" data-act="odak-git" data-i="' + i + '"><span>Sıradaki</span><b>' + (i >= hl.length ? 'Soğuma' : esc((D.HAREKET[hl[i].id] || { ad: hl[i].id }).ad)) + '</b>' + IK.geri + '</button>';
    const sayac = '<span class="od-say num">' + (oi < 0 ? 'Isınma' : oi >= hl.length ? 'Soğuma' : (oi + 1) + ' / ' + hl.length) + '</span>';
    let govde;
    if (oi < 0 || oi >= hl.length) {
      const isinma = oi < 0;
      govde = '<section class="od-kart od-rutin"><div class="od-bas"><h2 class="od-ad">' + (isinma ? 'Isınma' : 'Soğuma') + '<span class="nokta">.</span></h2>' +
        '<span class="od-hedef">' + (isinma ? '~7 dk · Doğru ısınmadan ağırlığa başlama. Sakatlanma riskini azaltır, ilk setlerin daha güçlü olur.' : '~4 dk · Nabzını yavaşça düşür, çalıştığın kasları esnet.') + '</span></div>' +
        '<div class="od-orta od-liste">' + rutinListe(isinma ? ISINMA.genel.concat(ISINMA[gunBolge(sg)]) : SOGUMA[gunBolge(sg)]) + '</div>' +
        '<div class="od-alt">' + (isinma ? '<button class="btn ana buyuk-btn" data-act="od-isindim">Isındım, başla' + IK.ok + '</button>' + (esIzin() ? '<button class="metin-btn es-ac-btn" data-act="es-ac" aria-pressed="' + esAcik() + '">' + (esAcik() ? 'Kamerayla sayım açık · kapat' : 'Kamerayla say · eller serbest') + '</button>' : '')
          : '<button class="btn ana buyuk-btn" data-act="bitir">' + (bitirOnay ? 'Bitirmek için bir kez daha bas' : 'Antrenmanı bitir' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"')) + '</button>' + (ks.some((kk) => !hareketBittiMi(s, kk)) ? '<span class="ik od-not">Bitmemiş hareketlerin var; yukarıdaki çemberlerden dönebilirsin.</span>' : '')) + '</div></section>';
      return '<div class="od">' + ust0 + jamSerit() + govde + (odMenu ? odakMenuHtml(s, null, null, hl, ks, [], -1, oi) : '') + '</div>';
    }
    const x = hl[oi]; const k = ks[oi]; const hr = D.HAREKET[x.id] || { ad: x.id };
    const l = s.setler[k] || []; const aktifIdx = l.findIndex((y) => !y.ok && !y.atla);
    const sec = odSec && odSec.k === k && l[odSec.i] && !l[odSec.i].atla ? odSec.i : aktifIdx;
    const odOnceki = odSonSec; odSonSec = k + ':' + sec;
    const atlandi = s.atlanan && s.atlanan[k];
    const once = S.son[k] || S.son[x.id];
    const sonKg = once ? Math.max.apply(null, once.setler.filter((y) => y.tur !== 'isinma').map((y) => y.kg || 0).concat([0])) : 0;
    const oner = hedefKilo(k); const artir = sonKg && oner && oner > sonKg && aktifIdx >= 0;
    const sn = sonraki(oi); const sir0 = sn >= 0 ? sir(sn) : sir(hl.length);
    const giris = !atlandi && sec >= 0 && birimOf(x) !== 'sn' && birimOf(x) !== 'dk';
    // eller serbest: sırası gelen sette, kamerayla sayılan harekette sahne; sayılmayanda her zamanki ekran + kısa not
    const esB = esAcik() && !atlandi && aktifIdx >= 0 && sec === aktifIdx ? esBilgi(x) : null; const esSay = !!(esB && esB.kural && giris && km.mod);
    let alt;
    if (atlandi) alt = '<div class="od-bos"><b>Bugün atlandı.</b><button class="btn cerceve" data-act="se-geri" data-h="' + k + '">Geri al</button></div>';
    else if (sec >= 0 && (birimOf(x) === 'sn' || birimOf(x) === 'dk')) alt = kronoDugme(k, sec, l[sec], x);
    else if (esSay) alt = '<button class="btn ana buyuk-btn ap-bitir" data-act="es-bitir">Seti bitir' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"') + '</button>';
    else if (sec >= 0) alt = odakBitirBtn(k, l, sec);
    else alt = '<div class="od-bos"><b>' + esc(hr.ad) + ' tamam<span class="nokta">.</span></b>' + sir0.replace('od-siradaki', 'od-siradaki buyuk') + '</div>';
    govde = '<section class="od-kart odak-kart" aria-label="' + esc(hr.ad) + '">' +
      '<div class="od-bas"><div class="od-ad-satir"><a class="od-ad" href="#/hareket/' + encodeURIComponent(x.id) + '">' + esc(hr.ad) + '</a>' +
        '<button class="od-soru od-bilgi-btn" data-act="as-ac" data-tur="hareket-bilgi" data-id="' + esc(x.id) + '" data-b="' + esc(birimOf(x)) + '" aria-label="Bilgi: nasıl yapılır ve önceki antrenmanlar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg></button>' +
        (hNot(x.id) ? '' : '<button class="od-soru od-not-btn" data-act="hn-ac" data-id="' + esc(x.id) + '" aria-label="Not ekle">' + IK_NOT + '</button>') + '</div>' +
      '<span class="od-hedef num">' + ((x.ss && oi < hl.length - 1) || (oi > 0 && hl[oi - 1] && hl[oi - 1].ss) ? '<b class="od-ss">Süper set ' + (x.ss ? '1' : '2') + '/2</b> ' : '') + (+x.set || 0) + ' × ' + esc(x.tekrar) + (x.rir && takipSeviye() !== 'sade' ? ' · ' + esc(x.rir) : '') + (s.rk && s.rk[x.id] ? ' · <b class="od-eniyi">en iyin ' + sayi(s.rk[x.id].kg, 1) + '×' + s.rk[x.id].tekrar + '</b>' : S.rekor[x.id] ? ' · rekor ' + sayi(S.rekor[x.id].kg, 1) + '×' + S.rekor[x.id].tekrar : '') + '</span>' + hnSatir(x.id) + '</div>' +
      (artir ? '<p class="od-ipucu">Geçen sefer ' + sayi(sonKg, 1) + ' kg ile hedefi tuttun. Hazırsan <b>' + sayi(oner, 1) + ' kg</b> dene.</p>' : '') +
      '<div class="od-orta' + (giris ? ' od-orta-giris' : '') + (odOnceki && odOnceki !== odSonSec && odOnceki.split(':')[0] === k ? ' od-gecis' : '') + (esSay ? ' od-orta-es' : esB ? ' od-orta-bant' : '') + '">' + (esSay ? esSahneHtml(x, k, l, sec, esB) : (esB ? esBant(esB) : '') + (giris ? odakGiris(x, k, l, sec, aktifIdx, once) : (hareketGorsel(x.id) || (atlandi ? '' : odakOrta(x, l, sec, once))))) + '</div>' +
      (atlandi ? '' : odakSetler(l, k, sec, aktifIdx, x)) +
      '<div class="od-alt">' + alt + '</div>' +
      '</section>';
    return '<div class="od">' + ust0 + jamSerit() + govde + (odMenu ? odakMenuHtml(s, x, k, hl, ks, l, aktifIdx, oi) : '') + '</div>';
  }
  function ekranSeans() {
    if (odakMi()) return ekranOdak();
    const s = S.seans; const sg = S.program.gunler.find((x) => x.id === s.gunId) || { ad: s.ad || 'Antrenman', hareketler: seansHareket(s) };
    const hl = seansHareket(s); const ks = seansAnahtar({ hareketler: hl });
    const sayilan = Object.keys(s.setler).filter((k) => !(s.atlanan && s.atlanan[k])).map((k) => s.setler[k]);
    const tamam = sayilan.reduce((a, l) => a + l.filter((x) => x.ok || x.atla).length, 0);
    const toplamSet = sayilan.reduce((a, l) => a + l.length, 0);
    const oi = odakIdx(s, hl, ks);
    return ust('<a class="ikon-btn" href="#/" aria-label="Ana sayfa">' + IK.geri + '</a>', '<span class="alt num">' + tamam + ' / ' + toplamSet + ' set</span>') +
      '<div class="seans-bas"><h1 class="baslik">' + esc(sg.ad) + '<span class="nokta">.</span></h1><div class="seans-saat"><span class="k">Süre</span><b class="num" id="seansSure">' + sureYaz(Date.now() - s.baslangic) + '</b></div></div>' +
      (s.donus ? '<div class="t limon" style="gap:4px"><span class="k">Geri Dönüş Modu</span><span style="font-weight:600;line-height:1.45">Geri döndün. ' + s.donus.ara + ' gün oldu, önemli değil. Hiçbir zaman çok geç değil. Vücudun sana yetişsin diye bugünkü yükleri son kaldırdığının %' + Math.round(s.donus.oran * 100) + '’ine indirdik. Rahat geliyorsa sonraki antrenmanda kaldığın yerden devam.</span></div>' : '') +
      (s.kisa ? '<div class="t koyu kisa-bant"><span class="k">Bugün Zor · ~20 dk</span><b>Az da olsa geldin. Bir set bile sayılır.</b><span class="ik">En önemli ' + Math.min(3, hl.length) + ' hareket, her birinde 2 set. Geri kalanı bugün atlandı.</span><button class="metin-btn" data-act="kisa-iptal">Tam antrenmana dön</button></div>' : '') +
      jamSerit() +
      '<details class="t rutin-kutu"' + (odakMi() || Object.values(s.setler).some((l) => l.some((y) => y.ok)) ? '' : ' open') + '><summary><span class="k">Isınma · ~7 dk</span><span class="ik">açmak için dokun</span></summary>' + rutinListe(ISINMA.genel.concat(ISINMA[gunBolge(sg)])) + '</details>' +
      (odakMi() ? odakAdim(s, hl, ks, oi) : '') +
      '<div class="seans-izgara' + (odakMi() ? ' odak' : '') + '">' + (odakMi() ? [hl[oi]] : hl).map((x, xi0) => {
        const xi = odakMi() ? oi : xi0; const k = ks[xi]; const hr = D.HAREKET[x.id] || { ad: x.id }; const l = s.setler[k] || []; const once = S.son[k] || S.son[x.id];
        if (s.atlanan && s.atlanan[k]) return '<section class="t atlandi" aria-label="' + esc(hr.ad) + ' atlandı"><div class="satir"><div class="yigin"><b>' + esc(hr.ad) + '</b><span class="ik">Bugün atlandı</span></div><button class="btn cerceve kucuk" data-act="se-geri" data-h="' + k + '">Geri al</button></div></section>';
        const aktifIdx = l.findIndex((y) => !y.ok && !y.atla);
        const sonKg = once ? Math.max.apply(null, once.setler.filter((y) => y.tur !== 'isinma').map((y) => y.kg || 0).concat([0])) : 0;
        const oner = hedefKilo(k); const artir = sonKg && oner && oner > sonKg;
        const acik = seAcik === k;
        return '<section class="t' + (odakMi() ? ' odak-kart' : '') + '" aria-label="' + esc(hr.ad) + '" style="padding-bottom:6px"><div class="satir"><div class="yigin"><a class="hareket-ad" href="#/hareket/' + encodeURIComponent(x.id) + '"><b class="hk-baslik">' + esc(hr.ad) + '</b></a><span class="ik num">Hedef ' + (+x.set || 0) + ' × ' + esc(x.tekrar) + (x.rir && takipSeviye() !== 'sade' ? ' · ' + esc(x.rir) : '') + (S.rekor[x.id] ? ' · rekor ' + sayi(S.rekor[x.id].kg, 1) + ' × ' + S.rekor[x.id].tekrar : '') + '</span></div>' +
          '<button class="pd-ikon se-menu" data-act="se-ac" data-h="' + k + '" aria-expanded="' + acik + '" aria-label="' + esc(hr.ad) + ' seçenekleri"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button></div>' +
          (dinOneri(x) ? '<button class="din-cip" data-act="din-ac" data-h="' + k + '" aria-expanded="' + (dinAcik === k) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>Dinlenme <b class="num">' + dakYaz(dinSn(x)) + '</b><span>' + (dinOzelMi(x) ? 'senin' : 'önerilen') + '</span></button>' : '') +
          (dinAcik === k ? acKap('din', dinSecici(x, k)) : '') +
          (acik ? acKap('se', seSecenek(x, k, hl)) : '') +
          hareketGorsel(x.id) +
          (artir ? '<p class="ipucu">Geçen sefer ' + sayi(sonKg, 1) + ' kg ile hedefi tuttun. Hazır hissediyorsan <b>' + sayi(oner, 1) + ' kg</b> dene; kiloyu sen değiştirmezsen geçen seferki gibi kalır.</p>' : '') +
          (hr.ipucu ? '<p class="ipucu">' + esc(hr.ipucu) + (x.not ? ' <b>' + esc(x.not) + '.</b>' : '') + '</p>' : '') +
          (odakMi() && aktifIdx >= 0 && birimOf(x) === 'tekrar' ? aktifPanel(x, k, aktifIdx, l[aktifIdx], setEtiket(l, aktifIdx)) : '') +
          '<div class="setler"><div class="set bas"><span>Set</span><span>Önceki</span><span style="text-align:center">Kg</span><span style="text-align:center">' + BIRIM[birimOf(x)] + '</span><span></span></div>' +
          l.map((y, i) => {
            const ayniTur = l.slice(0, i).filter((z) => (z.tur || '') === (y.tur || '')).length;
            const o = once && once.setler.filter((z) => (z.tur || '') === (y.tur || ''))[ayniTur];
            const et = setEtiket(l, i);
            return '<div class="set' + (i === aktifIdx ? ' aktif' : '') + (y.tur ? ' ' + y.tur : '') + (y.atla ? ' atla' : '') + '"><span class="no num">' + et + '</span>' + (y.tur ? '<span class="once"><button class="set-sil" data-act="set-sil" data-h="' + k + '" data-i="' + i + '" aria-label="' + et + ' setini sil">' + IK.kapat.replace('<svg', '<svg class="ik-k" aria-hidden="true"') + ' Sil</button></span>' : '<span class="once num">' + (y.atla ? 'atlandı' : o ? sayi(o.kg, 1) + ' × ' + o.tekrar : '—') + '</span>') +
              '<input aria-label="' + et + '. set kilo" inputmode="decimal" data-in="kg" data-h="' + k + '" data-i="' + i + '" value="' + esc(y.kg) + '" placeholder="—"' + (y.atla ? ' disabled' : '') + '>' +
              '<input aria-label="' + et + '. set ' + BIRIM[birimOf(x)].toLowerCase() + '" inputmode="numeric" data-in="tekrar" data-h="' + k + '" data-i="' + i + '" value="' + esc(y.tekrar) + '" placeholder="' + (x.alt || '') + '"' + (y.atla ? ' disabled' : '') + '>' +
              (y.atla ? '<button class="tik geri" data-act="set-atla" data-h="' + k + '" data-i="' + i + '" aria-label="Atlanan seti geri al">' + IK_GERIAL + '</button>' : '<button class="tik" data-act="tik" data-h="' + k + '" data-i="' + i + '" aria-pressed="' + (y.ok ? 'true' : 'false') + '" aria-label="' + et + '. seti ' + (y.ok ? 'geri al' : 'tamamla') + '">' + IK.tik + '</button>') + '</div>';
          }).join('') + '</div>' +
          '<div class="set-ek"><button class="metin-btn" data-act="set-ekle" data-h="' + k + '" data-tur="ek">+ Set</button>' + (takipSeviye() === 'detayli' ? '<button class="metin-btn" data-act="set-ekle" data-h="' + k + '" data-tur="drop">+ Drop set</button>' : '') + (takipSeviye() !== 'sade' ? '<button class="metin-btn" data-act="set-ekle" data-h="' + k + '" data-tur="isinma">+ Isınma</button>' : '') +
          (aktifIdx >= 0 ? '<button class="metin-btn" data-act="set-atla" data-h="' + k + '" data-i="' + aktifIdx + '" style="color:var(--ikincil)">Bu seti atla</button>' : '') + '</div>' +
          ((birimOf(x) === 'sn' || birimOf(x) === 'dk') && aktifIdx >= 0 ? kronoDugme(k, aktifIdx, l[aktifIdx], x) : '') + '</section>';
      }).join('') + '</div>' +
      '<details class="t rutin-kutu"><summary><span class="k">Soğuma ve esneme · ~4 dk</span><span class="ik">bitirmeden önce</span></summary>' + rutinListe(SOGUMA[gunBolge(sg)]) + '</details>' +
      '<a class="t koyu" href="#/koc" style="flex-direction:row;align-items:center;justify-content:space-between;gap:12px"><span style="font-weight:700">Bir yerin mi ağrıdı? Koça danış</span>' + IK.ok.replace('<svg', '<svg width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2.4;flex:none"') + '</a>' +
      '<button class="metin-btn gorunum-btn" data-act="gorunum" data-deger="' + (odakMi() ? 'liste' : 'odak') + '">' + (odakMi() ? 'Bütün hareketleri liste olarak gör' : 'Tek tek göster') + '</button>' +
      '<button class="btn siyah buyuk-btn" data-act="bitir">' + (bitirOnay ? 'Bitirmek için bir kez daha bas' : 'Antrenmanı bitir' + IK.tik.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:2.6"')) + '</button>' +
      '<button class="metin-btn" data-act="iptal" style="align-self:center;color:' + (iptalOnay ? 'var(--hata)' : 'var(--ikincil)') + '">' + (iptalOnay ? 'Emin misin? Kaydetmeden çıkmak için tekrar bas' : 'Kaydetmeden çık') + '</button>';
  }
  function seSecenek(x, k, hl) {
    const l = S.seans.setler[k] || []; const son = l[l.length - 1];
    const sg0 = S.seans && S.program ? S.program.gunler.find((g) => g.id === S.seans.gunId) : null;
    const alt = M.alternatifler(gunProfil(sg0), x, hl.map((y) => y.id)).slice(0, 8);
    return '<div class="se-panel"><div class="haplar">' +
      '<button class="btn cerceve kucuk" data-act="se-atla" data-h="' + k + '">Hareketi atla</button>' +
      (son && son.tur && !son.ok ? '<button class="btn cerceve kucuk" data-act="set-cikar" data-h="' + k + '">Son eklenen seti kaldır</button>' : '') + '</div>' +
      '<span class="k" style="margin-top:6px">Yerine yap' + (alt.length ? '' : ': uygun alternatif yok') + '</span>' +
      (alt.length ? '<div class="se-alt">' + alt.filter((a) => K.HAREKET[a]).map((a) => '<button data-act="se-degis" data-h="' + k + '" data-id="' + a + '"><b>' + esc(D.HAREKET[a].ad) + '</b><span class="ik">' + esc(K.HAREKET[a].ekipman.map((e) => K.EKIPMAN[e]).join(', ')) + '</span></button>').join('') + '</div>' +
        '<label class="se-kalici"><input type="checkbox" data-in="degis-kalici"' + (degisKalici ? ' checked' : '') + '> Programımda da kalıcı olarak değiştir</label>' : '') + '</div>';
  }
  // set listesi oluştur: ısınma setleri + çalışma setleri; kilo geçen seferkiyle aynı gelir
  function setOlustur(x, k, oran) {
    const so = S.son[k] || S.son[x.id];
    const b = birimOf(x);
    const yuv = (kg) => Math.max(0, Math.round(kg / 2.5) * 2.5);
    const kgYaz = (kg) => (kg ? String(kg).replace('.', ',') : '');
    const onceki = so ? so.setler.filter((y) => !y.tur || y.tur === 'ek') : [];
    const sonNormal = onceki.length ? onceki[Math.min(onceki.length - 1, x.set - 1)].kg : 0;
    let ilk = sonNormal || hedefKilo(k) || 0;
    if (oran < 1 && ilk) ilk = yuv(ilk * oran);
    const tekrar = String(b === 'dk' || b === 'sn' ? x.ust || parseInt(x.tekrar, 10) : x.alt);
    const l = [];
    const isOnce = so ? so.setler.filter((y) => y.tur === 'isinma') : [];
    const isinma = Math.max(0, Math.min(4, x.isinmaSet || 0));
    let onc = 0;
    [0.5, 0.7, 0.85, 0.9].slice(0, isinma).forEach((f, j) => { const kg = Math.max(isOnce[j] && oran >= 1 ? isOnce[j].kg : ilk ? yuv(ilk * f) : 0, onc); onc = kg; l.push({ kg: kgYaz(kg), tekrar: String([10, 6, 4, 3][j]), ok: false, tur: 'isinma' }); });
    for (let j = 0; j < x.set; j++) {
      let kg = onceki[j] ? onceki[j].kg : ilk;
      if (oran < 1 && onceki[j]) kg = yuv(kg * oran);
      l.push({ kg: kgYaz(kg || (j ? ilk : ilk)), tekrar, ok: false });
    }
    return l;
  }
  // kısa, rahatsız etmeyen bitiş sesi
  let sesCtx = null;
  /* kronometre: plank gibi süreli hareketler. Başlat → sayar, hedefe gelince zil; Bitir → süre sete yazılır, set tamamlanır. */
  let krono = null; let kronoZ = null;
  const kronoYaz = (sn) => Math.floor(sn / 60) + ':' + String(sn % 60).padStart(2, '0');
  function kronoHedef(y, x) { const v = oku(y.tekrar) || oku(x.alt) || oku(String(x.tekrar || '').split(/[-–]/).pop()) || 0; return birimOf(x) === 'dk' ? v * 60 : v; }
  function kronoDugme(k, i, y, x) {
    const acik = krono && krono.h === k && krono.i === i; const gecen = acik ? Math.floor((Date.now() - krono.bas) / 1000) : 0; const hedef = kronoHedef(y, x);
    return '<div class="krono' + (acik ? ' acik' : '') + '" data-krono="' + k + ':' + i + '"><span class="krono-sure num" aria-live="off">' + kronoYaz(gecen) + '</span>' +
      '<span class="krono-hedef ik">' + (hedef ? 'hedef ' + kronoYaz(hedef) : 'süre tut') + '</span>' +
      '<button type="button" class="btn ' + (acik ? 'ana' : 'siyah') + ' krono-btn" data-act="krono" data-h="' + k + '" data-i="' + i + '">' + (acik ? 'Bitir' : 'Kronometreyi başlat') + '</button></div>';
  }
  function kronoCiz() {
    if (!krono) return; const e = document.querySelector('[data-krono="' + krono.h + ':' + krono.i + '"] .krono-sure'); if (!e) return;
    const gecen = Math.floor((Date.now() - krono.bas) / 1000); e.innerHTML = rakamHtml(kronoYaz(gecen));
    if (krono.hedef && gecen >= krono.hedef && !krono.caldi) { krono.caldi = true; sesHazirla(); bip(null, 1); if (navigator.vibrate) navigator.vibrate([120, 80, 120]); e.closest('.krono').classList.add('tamam'); if (esAcik()) { const kh = krono.h, ki = krono.i; setTimeout(() => { if (krono && krono.h === kh && krono.i === ki) { const y0 = ((S.seans || {}).setler || {})[kh]; const tk = krono.hedef; EYLEM.krono({ dataset: { h: kh, i: String(ki) } }); void y0; void tk; esDuyur('set', { sure: true, oncekiK: kh }); } }, 700); } }
  }
  function sesHazirla() { try { if (!sesCtx) sesCtx = new (window.AudioContext || window.webkitAudioContext)(); if (sesCtx.state === 'suspended') sesCtx.resume(); } catch (e) { sesCtx = null; } }
  // dinlenme sesleri: [ad, notalar: [frekans, başlangıç sn, süre sn, dalga, ses yüksekliği]]
  const SESLER = {
    cift: ['Çift ton', [[660, 0, 0.14, 'sine', 0.09], [880, 0.16, 0.14, 'sine', 0.09]]],
    zil: ['Zil · COMEBACK sesi', [[1318, 0, 0.9, 'sine', 0.07], [1975, 0, 0.6, 'sine', 0.03]]],
    damla: ['Damla', [[1200, 0, 0.09, 'sine', 0.08], [1600, 0.1, 0.08, 'sine', 0.06]]],
    gong: ['Gong', [[196, 0, 1.4, 'sine', 0.12], [392, 0, 0.9, 'sine', 0.04]]],
    uclu: ['Üçlü bip', [[880, 0, 0.08, 'square', 0.035], [880, 0.16, 0.08, 'square', 0.035], [1175, 0.32, 0.16, 'square', 0.035]]],
    yukselen: ['Yükselen', [[523, 0, 0.12, 'triangle', 0.09], [659, 0.12, 0.12, 'triangle', 0.09], [784, 0.24, 0.22, 'triangle', 0.09]]],
    yok: ['Sessiz · sadece titreşim', []]
  };
  // marka sesleri (ayar listesinde görünmez): antrenman bitişi ve rekor; hepsi Zil ailesinden
  const MARKA_SES = {
    bitis: [[196, 0, 1.1, 'sine', 0.10], [1318, 0.12, 0.9, 'sine', 0.06], [1975, 0.12, 0.6, 'sine', 0.025]],
    sayim: [[880, 0, 0.12, 'sine', 0.07]],
    // kamera her tekrarı saydığında: kısa, yumuşak tık (Batu, 6 Aralık: sayıldı mı anlayayım)
    tik: [[1760, 0, 0.05, 'sine', 0.09], [3520, 0, 0.025, 'sine', 0.025]],
    set: [[1046, 0, 0.12, 'sine', 0.05], [1568, 0.07, 0.2, 'sine', 0.035]],
    git: [[1318, 0, 0.5, 'sine', 0.08], [1975, 0, 0.35, 'sine', 0.03]],
    rekor: [[98, 0, 1.3, 'sine', 0.16], [196, 0, 0.8, 'sine', 0.05], [1318, 0.32, 1.0, 'sine', 0.065], [1975, 0.32, 0.7, 'sine', 0.03]]
  };
  const sesTur = () => (S.ayar && S.ayar.ses === false ? 'yok' : (S.ayar && SESLER[S.ayar.sesTur] ? S.ayar.sesTur : 'zil'));
  // ses seviyesi: notaların kazancı bu katsayıyla çarpılır; sıkıştırıcı patlamayı önler
  const SEVIYE = { kisik: ['Kısık', 1.5], orta: ['Orta', 4], yuksek: ['Yüksek', 8], cok: ['Çok yüksek', 13] };
  const sesSeviye = () => (S.ayar && SEVIYE[S.ayar.sesSeviye] ? S.ayar.sesSeviye : 'yuksek');
  let sesCikis = null, oturumZ = 0;
  function bip(tur, tekrar) {
    const t0 = MARKA_SES[tur] ? ['', MARKA_SES[tur]] : SESLER[tur || sesTur()]; if (!sesCtx || !t0 || !t0[1].length) return;
    try {
      // iPhone'da (Safari 16.4+) müziği durdurmadan kısar, ses bitince müzik normale döner
      if (navigator.audioSession) { try { navigator.audioSession.type = 'transient'; clearTimeout(oturumZ); oturumZ = setTimeout(() => { try { navigator.audioSession.type = 'auto'; } catch (e) { /* yok */ } }, 2600); } catch (e) { /* yok */ } }
      if (!sesCikis) { const k = sesCtx.createDynamicsCompressor(); k.threshold.value = -10; k.knee.value = 6; k.ratio.value = 8; k.attack.value = 0.002; k.release.value = 0.2; k.connect(sesCtx.destination); sesCikis = k; }
      const kat = SEVIYE[sesSeviye()][1];
      const sure = Math.max.apply(null, t0[1].map((n) => n[1] + n[2]));
      for (let r = 0; r < (tekrar || 1); r++) {
        const t = sesCtx.currentTime + 0.03 + r * (sure + 0.35);
        t0[1].forEach((n) => {
          const o = sesCtx.createOscillator(); const g = sesCtx.createGain();
          o.type = n[3]; o.frequency.value = n[0];
          g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(Math.min(0.95, n[4] * kat), t + n[1] + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
          o.connect(g); g.connect(sesCikis); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.02);
        });
      }
    } catch (e) { /* ses yok */ }
  }
  // uygulama arka plandayken dinlenme bitince bildirim (izin verildiyse)
  const bildirimVar = () => 'Notification' in window && 'serviceWorker' in navigator;
  // uygulama arka plandayken dinlenme bitince tek bildirim; uygulama açıkken asla (servis çalışanı süreyi tutar, geri dönünce iptal)
  const dinBildirimAcik = () => bildirimVar() && Notification.permission === 'granted' && (S.ayar || {}).dinBildirim !== false;
  // bildirimde "Sırada …": sıradaki bitmemiş hareketin adı; bulunamazsa boş (bildirim "Bir set daha." der)
  function dinSirada() { try { const s = S.seans; if (!s) return ''; const hl = seansHareket(s); const ks = seansAnahtar({ hareketler: hl }); const h = hl[odakAdimNo(s, hl, ks)]; return h ? ((D.HAREKET[h.id] || {}).ad || '') : ''; } catch (e) { return ''; } }
  function dinArkaPlan() {
    const sw = navigator.serviceWorker && navigator.serviceWorker.controller; if (!sw) return;
    if (document.visibilityState === 'hidden' && dinlenme && dinlenme.bitis > Date.now() + 1500 && dinBildirimAcik()) sw.postMessage({ tur: 'dinlenme', bitis: dinlenme.bitis, sirada: dinSirada() });
    else sw.postMessage({ tur: 'dinlenme-iptal' });
  }
  let iptalOnay = false; let bitirOnay = false; let bitirDalga = false; let bitirZaman = 0;
  // Görünüm: gunduz (hep açık) · antrenman (antrenmanda gece, varsayılan) · gece (hep siyah) · sistem (telefona göre)
  const TEMA = {
    gunduz: ['Gündüz', 'Her yerde açık renk, antrenmanda da.', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>'],
    antrenman: ['Antrenman', 'Antrenman sırasında siyah, gerisi açık renk.', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.25 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM15.75 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM2.75 10.5v3M21.25 10.5v3M8.25 12h7.5"/></svg>'],
    gece: ['Gece', 'Her yerde siyah. Gece salonda ve karanlıkta göz yormaz.', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'],
    sistem: ['Telefon', 'Telefonun gece modunu izler.', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>']
  };
  const TEMA_SIRA = ['gunduz', 'antrenman', 'gece', 'sistem'];
  const temaAyar = () => { const a = S.ayar || {}; if (TEMA[a.tema]) return a.tema; return a.gece === false ? 'gunduz' : 'antrenman'; };
  const temaRenk = document.querySelector('meta[name="theme-color"]');
  const sistemKaranlik = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function temaUygula() {
    const t = temaAyar(); const yer = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
    const gece = t === 'gece' || (t === 'antrenman' && yer === 'antrenman' && !!S.seans) || (t === 'sistem' && !!sistemKaranlik && sistemKaranlik.matches);
    document.body.classList.toggle('gece', gece);
    document.documentElement.classList.remove('gece-erken');
    document.documentElement.style.background = gece ? '#000' : '';
    if (temaRenk) temaRenk.setAttribute('content', gece ? '#000000' : '#ECECE8');
    try { localStorage.setItem('comeback:tema', t); } catch (e) { /* yok */ }
  }
  if (sistemKaranlik) { try { sistemKaranlik.addEventListener('change', temaUygula); } catch (e) { if (sistemKaranlik.addListener) sistemKaranlik.addListener(temaUygula); } }
  function anahtarCevir(el, acik) {
    if (!el) return; el.setAttribute('aria-pressed', String(!!acik));
    const a = el.querySelector('.anahtar'); if (!a) return;
    a.classList.remove('vurus'); void a.offsetWidth; if (acik) a.classList.add('vurus');
  }
  function temaSecici() {
    const t = temaAyar(); const i = TEMA_SIRA.indexOf(t);
    return '<div class="t genis tema-kutu" style="gap:10px"><span class="k">Görünüm</span>' +
      '<div class="tema-sec" role="radiogroup" aria-label="Görünüm" style="--i:' + i + '"><span class="tema-pil" aria-hidden="true"></span>' +
      TEMA_SIRA.map((k) => '<button type="button" role="radio" aria-checked="' + (k === t) + '" data-act="tema" data-tema="' + k + '">' + TEMA[k][2] + '<span>' + TEMA[k][0] + '</span></button>').join('') +
      '</div><span class="ik" id="temaNot">' + TEMA[t][1] + '</span></div>';
  }
  // uygulama simgesi: ana ekrana eklerken kullanılan simge (logo her zaman tam COMEBACK.)
  const SIMGE = {
    // 8 Aralık (Batu): varsayılan simge gece zemin + köşeden kobalt ışık (K3), beyaz COME / BACK., kobalt nokta. Eski kobalt simge seçenek olarak kaldı.
    gece: ['Gece', 'ikon-192.png?v=21', 'apple-touch-icon.png?v=21', 'manifest.webmanifest?v=12'],
    kobalt: ['Kobalt', 'ikon-kobalt-192.png?v=20', 'apple-touch-icon-kobalt.png?v=20', 'manifest-kobalt.webmanifest?v=12'],
    krom: ['Krom', 'ikon-krom-192.png?v=20', 'apple-touch-icon-krom.png?v=20', 'manifest-krom.webmanifest?v=12'],
    gunduz: ['Gündüz', 'ikon-gunduz-192.png?v=20', 'apple-touch-icon-gunduz.png?v=20', 'manifest-gunduz.webmanifest?v=12'],
    beyaz: ['Beyaz', 'ikon-beyaz-192.png?v=20', 'apple-touch-icon-beyaz.png?v=20', 'manifest-beyaz.webmanifest?v=12'],
    limon: ['Limon', 'ikon-limon-192.png?v=20', 'apple-touch-icon-limon.png?v=20', 'manifest-limon.webmanifest?v=12'],
    tekrar: ['Tekrar', 'ikon-tekrar-192.png?v=20', 'apple-touch-icon-tekrar.png?v=20', 'manifest-tekrar.webmanifest?v=12']
  };
  const simgeAyar = () => { const s = (S.ayar || {}).simge; return SIMGE[s] ? s : 'gece'; };
  function simgeUygula() {
    const s = SIMGE[simgeAyar()];
    const m = document.querySelector('link[rel="manifest"]'); if (m && m.getAttribute('href') !== s[3]) m.setAttribute('href', s[3]);
    const a = document.querySelector('link[rel="apple-touch-icon"]'); if (a && a.getAttribute('href') !== s[2]) a.setAttribute('href', s[2]);
    try { localStorage.setItem('comeback:simge', simgeAyar()); } catch (e) { /* yok */ }
    // uygulama içindeki logo ve alt menü seçilen simgenin renklerini alır
    if (document.documentElement.getAttribute('data-simge') !== simgeAyar()) document.documentElement.setAttribute('data-simge', simgeAyar());
  }
  function simgeSecici() {
    const s = simgeAyar();
    return '<div class="t genis" style="gap:10px"><span class="k">Uygulama simgesi</span>' +
      '<div class="simge-sec" role="radiogroup" aria-label="Uygulama simgesi">' +
      Object.keys(SIMGE).map((k) => '<button type="button" role="radio" aria-checked="' + (k === s) + '" data-act="simge" data-simge="' + k + '"><img src="' + SIMGE[k][1] + '" alt="" width="64" height="64" loading="lazy"><span>' + SIMGE[k][0] + '</span></button>').join('') +
      '</div><span class="ik" id="simgeNot">' + (tekBasina() ? 'Yeni simge, uygulamayı ana ekrandan kaldırıp yeniden eklediğinde görünür. Verilerin hesabında durur.' : 'Uygulamayı ana ekrana eklediğinde bu simge görünür.') + '</span></div>';
  }
  // antrenman sürerken ekran kapanmasın (Screen Wake Lock); ayardan kapatılabilir
  let ekranKilidi = null; let kilitIstek = false;
  const ekranAcikAyar = () => !(S.ayar && S.ayar.ekranAcik === false);
  const kilitVar = () => 'wakeLock' in navigator;
  function ekranKilit() {
    if (!kilitVar()) return;
    const iste = !!S.seans && (ekranAcikAyar() || esAcik()) && document.visibilityState === 'visible';
    if (iste && !ekranKilidi && !kilitIstek) {
      kilitIstek = true;
      navigator.wakeLock.request('screen').then((w) => { ekranKilidi = w; w.addEventListener('release', () => { if (ekranKilidi === w) ekranKilidi = null; }); if (!(S.seans && ekranAcikAyar())) { w.release(); ekranKilidi = null; } }).catch(() => {}).finally(() => { kilitIstek = false; });
    } else if (!iste && ekranKilidi && document.visibilityState === 'visible') { ekranKilidi.release().catch(() => {}); ekranKilidi = null; }
  }
  document.addEventListener('visibilitychange', () => { dinArkaPlan(); if (document.visibilityState === 'visible') { ekranKilit(); if (dinlenme) dinlenmeCiz(); } });

  /* dinlenme sayacı */
  let dinlenme = null; let dinlenmeZaman = null;
  function dinlenmeBaslat(sn, kaynak) {
    if (!sn) return;
    dinlenme = { bitis: Date.now() + sn * 1000, toplam: kaynak && kaynak.toplam ? kaynak.toplam : sn, id: kaynak ? kaynak.id : null };
    clearInterval(dinlenmeZaman);
    dinlenmeZaman = setInterval(dinlenmeCiz, 1000);
    dinlenmeCiz();
  }
  // odak ekranında sayaç, Seti bitir düğmesinin tam üstüne aynı boyda oturur
  function dinKonum(el) {
    el = el || document.getElementById('dinlenme'); if (!el) return;
    const alt = document.body.classList.contains('odak-tam') && !odMenu && document.querySelector('.od-alt');
    const kosan = alt && alt.getAnimations ? alt.getAnimations().filter((x) => x.playState === 'running') : [];
    if (kosan.length) { if (!el.classList.contains('od-yer')) el.classList.add('od-bekle'); Promise.all(kosan.map((x) => x.finished.catch(() => 0))).then(() => dinKonum()); return; }
    el.classList.remove('od-bekle');
    const btn = alt && alt.querySelector('.buyuk-btn'); const r = alt && (btn || alt).getBoundingClientRect();
    if (r && r.height > 30) {
      // bitmemiş harekette Seti bitir düğmesinin yerinde; bitmiş harekette alttaki kutunun tamamını kaplar ve yazı ortalanır
      el.classList.add('od-yer'); el.classList.toggle('genis', !btn); el.style.top = r.top + 'px'; el.style.left = r.left + 'px'; el.style.width = r.width + 'px'; el.style.height = r.height + 'px';
      if (!el.classList.contains('od-hazir')) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('od-hazir')));
    } else if (el.classList.contains('od-yer')) { el.classList.remove('od-yer', 'od-hazir'); ['top', 'left', 'width', 'height'].forEach((k) => { el.style[k] = ''; }); }
  }
  // dinlenme çubuğu yumuşak çıkar (kimliği hemen bırakır ki yenisi kurulabilsin)
  function dinCik(el) { if (!el) return; if (azHareket) { el.remove(); return; } el.removeAttribute('id'); el.classList.add('cik'); setTimeout(() => el.remove(), 210); }
  function dinlenmeCiz() {
    let el = document.getElementById('dinlenme');
    if (!dinlenme || !S.seans) { if (el && (!S.seans || !el.classList.contains('bitti'))) dinCik(el); clearInterval(dinlenmeZaman); return; }
    if (el && el.classList.contains('bitti')) { el.remove(); el = null; }
    const kalan = Math.max(0, Math.round((dinlenme.bitis - Date.now()) / 1000));
    if (!el) {
      el = document.createElement('div'); el.id = 'dinlenme'; el.className = 'dinlenme'; el.setAttribute('role', 'timer'); el.setAttribute('aria-label', 'Dinlenme sayacı');
      el.innerHTML = '<div class="cubuk"><span></span></div><span class="sure"></span><span class="din-et">dinlen</span><i class="din-ara" aria-hidden="true"></i><button data-act="dinlenme-ek">+30 sn</button><button data-act="dinlenme-atla">Atla</button>';
      document.body.appendChild(el);
    }
    dinKonum(el);
    el.querySelector('.sure').innerHTML = rakamHtml(Math.floor(kalan / 60) + ':' + String(kalan % 60).padStart(2, '0'));
    if (kalan >= 1 && kalan <= 3 && dinlenme.sonBip !== kalan && dinlenme.toplam > 10) { dinlenme.sonBip = kalan; if (sesTur() !== 'yok') { sesHazirla(); bip('sayim'); } if (navigator.vibrate) navigator.vibrate(12); }
    el.querySelector('.cubuk>span').style.width = (100 - yuzde(kalan, dinlenme.toplam)) + '%';
    el.style.setProperty('--din', Math.max(0, Math.min(1, kalan / (dinlenme.toplam || 1))).toFixed(4));
    if (kalan === 0) {
      dinlenme = null; clearInterval(dinlenmeZaman);
      if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
      sesHazirla(); bip(null, 2);
      if (el.classList.contains('od-yer')) odDinBitti(el); else dinlenmeBittiGoster(el);
      esDinlenmeBitti();
    }
  }
  // canlı şerit: antrenman sürerken başka sekmede çubuğun üstünde durur (halka, hareket, kalan süre); dokununca açılır
  let canliAcik = false;
  function canliDurum() {
    const s = S.seans; if (!s) return null;
    const hl = seansHareket(s); const ks = seansAnahtar({ hareketler: hl }); const oi = odakAdimNo(s, hl, ks);
    const hAd = (z) => (D.HAREKET[z.id] || { ad: z.id }).ad;
    let top = 0, tam = 0; ks.forEach((k1) => (s.setler[k1] || []).forEach((z) => { if (z.tur === 'isinma') return; top++; if (z.ok || z.atla) tam++; }));
    const ilerleme = top ? tam / top : 0;
    if (oi < 0) return { ad: 'Isınma', alt: 'Antrenman başlıyor', sira: '', setler: [], sonra: hl[0] ? hAd(hl[0]) : '', ilerleme };
    if (oi >= hl.length) return { ad: 'Soğuma', alt: 'Setler bitti', sira: '', setler: [], sonra: '', ilerleme: 1 };
    const x = hl[oi]; const l = s.setler[ks[oi]] || []; const ai = l.findIndex((y) => !y.ok && !y.atla); const y = ai >= 0 ? l[ai] : null;
    const calis = l.filter((z) => z.tur !== 'isinma');
    const no = !y ? 'Hareket tamam' : y.tur === 'isinma' ? 'Isınma seti' : 'Set ' + (calis.indexOf(y) + 1) + ' / ' + calis.length;
    const sira = y ? (oku(y.kg) ? sayi(oku(y.kg), 2) + ' kg × ' : '') + (y.tekrar || x.alt || x.tekrar || '') : '';
    // açılınca: bu hareketin setleri (biten, şimdiki, gelecek) ve sonraki hareket
    let cn = 0; const setler = l.map((z, zi) => { const isn = z.tur === 'isinma'; if (!isn) cn++; return { et: isn ? 'Isınma' : cn + '. set', d: z.atla ? 'atla' : z.ok ? 'ok' : zi === ai ? 'simdi' : 'sonra', deger: (oku(z.kg) ? sayi(oku(z.kg), 2) + ' kg × ' : '') + (z.tekrar || x.alt || x.tekrar || '') }; });
    let sonra = ''; for (let j = oi + 1; j < hl.length; j++) { if (!(s.atlanan && s.atlanan[ks[j]]) && (s.setler[ks[j]] || []).some((z) => !z.ok && !z.atla)) { sonra = hAd(hl[j]); break; } }
    return { ad: hAd(x), alt: no, sira, setler, sonra, ilerleme };
  }
  function canliCiz() {
    let el = document.getElementById('canli');
    const yer = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
    const goster = !!S.seans && !nav.hidden && yer !== 'antrenman' && !document.body.classList.contains('odak-tam');
    document.body.classList.toggle('canli-var', goster);
    if (!goster) { if (el) { if (azHareket) el.remove(); else { el.removeAttribute('id'); el.classList.add('cik'); setTimeout(() => el.remove(), 200); } } canliAcik = false; return; }
    const d = canliDurum(); if (!d) return;
    const kalan = dinlenme ? Math.max(0, Math.round((dinlenme.bitis - Date.now()) / 1000)) : 0;
    const oran = dinlenme ? Math.max(0, Math.min(1, kalan / (dinlenme.toplam || 1))) : 0;
    const sure = dinlenme ? Math.floor(kalan / 60) + ':' + String(kalan % 60).padStart(2, '0') : sureYaz(Date.now() - S.seans.baslangic);
    const din = !!dinlenme;
    // iskelet yalnız içerik değişince kurulur; süre ve halka her saniye yerinde güncellenir (geçişler oynayabilsin)
    const yapi = JSON.stringify([d.ad, d.alt, d.setler, d.sonra, din]);
    if (!el) { el = document.createElement('div'); el.id = 'canli'; el.className = 'canli'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Devam eden antrenman'); document.body.appendChild(el);
      // şeridin yüksekliği (açılırken de) dinlenme bitti kutusunun yerini belirler
      const ey = el; const olc = () => document.body.style.setProperty('--canli-y', ey.offsetHeight + 'px'); if (window.ResizeObserver) new ResizeObserver(olc).observe(ey); else olc(); }
    if (el.dataset.yapi !== yapi) {
      el.dataset.yapi = yapi;
      el.innerHTML = '<button type="button" class="canli-ust" data-act="canli-ac">' +
        '<svg class="canli-halka" viewBox="0 0 36 36" aria-hidden="true"><circle class="iz" cx="18" cy="18" r="14"/><circle class="dolu" cx="18" cy="18" r="14" pathLength="100" stroke-dasharray="100" transform="rotate(-90 18 18)"/></svg>' +
        '<span class="canli-yazi"><b>' + esc(d.ad) + '</b><span>' + esc(d.alt) + (din ? ' · dinlenme' : '') + '</span></span><span class="canli-sure num"></span></button>' +
        '<div class="canli-ac-kap"><div class="canli-ic">' +
        (d.setler.length ? '<ol class="canli-setler" aria-label="Bu hareketin setleri">' + d.setler.map((z) => '<li class="canli-set d-' + z.d + '"><span>' + z.et + (z.d === 'simdi' ? ' · şimdi' : z.d === 'ok' ? ' · tamam' : z.d === 'atla' ? ' · atlandı' : '') + '</span><b class="num">' + rakamHtml(esc(z.deger)) + '</b></li>').join('') + '</ol>' : '') +
        '<div class="canli-alt"><span class="canli-sira">' + (d.sonra ? '<span>Sonraki hareket</span><b>' + esc(d.sonra) + '</b>' : d.setler.length ? '<span>Sonraki hareket</span><b>Son hareket bu</b>' : '') + '</span>' +
        (din ? '<button type="button" class="canli-btn" data-act="dinlenme-ek">+30 sn</button>' : '') + '<a class="canli-btn ana" href="#/antrenman">Antrenmana dön</a></div></div></div>';
    }
    const us = el.querySelector('.canli-ust'); us.setAttribute('aria-expanded', String(canliAcik)); us.setAttribute('aria-label', 'Devam eden antrenman: ' + d.ad + ', ' + d.alt);
    const icK = el.querySelector('.canli-ic'); if (icK) icK.inert = !canliAcik;
    const su = el.querySelector('.canli-sure'); if (su.dataset.s !== sure) { su.dataset.s = sure; su.innerHTML = rakamHtml(sure); }
    const dolu = el.querySelector('.dolu'); const ofs = (din ? 100 - oran * 100 : 100 - d.ilerleme * 100).toFixed(1); if (dolu.dataset.o !== ofs) { dolu.dataset.o = ofs; dolu.style.strokeDashoffset = ofs; }
    el.classList.toggle('acik', canliAcik); el.classList.toggle('dinleniyor', din);
  }
  let canliZaman = setInterval(() => { if (S.seans && document.getElementById('canli') && !document.hidden) canliCiz(); }, 1000); void canliZaman;
  document.addEventListener('click', (e) => { if (canliAcik && !(e.target.closest && e.target.closest('#canli'))) { canliAcik = false; canliCiz(); } }, true);
  // dinlenme bitince çubuk "Dinlenme bitti. Bir set daha." kartına dönüşür; dokununca ya da 8 sn sonra kapanır
  let bittiZaman = null;
  // odakta: düğme yeniden dolar, "Seti bitir" geri gelir; kısa bir an "Bir set daha." yazar
  function odDinBitti(el) {
    el.remove(); const b = document.querySelector('.od-alt .ap-bitir'); if (!b) return;
    const eski = b.innerHTML; b.classList.add('din-bitti'); b.innerHTML = 'Dinlenme bitti. Bir set daha.';
    setTimeout(() => { if (b.isConnected) { b.innerHTML = eski; b.classList.remove('din-bitti'); } }, 2200);
  }
  function dinlenmeBittiGoster(el) {
    ['top', 'left', 'width', 'height'].forEach((k) => { el.style[k] = ''; });
    el.className = 'dinlenme bitti'; el.setAttribute('role', 'status'); el.setAttribute('aria-label', 'Dinlenme bitti');
    el.innerHTML = '<span class="yigin"><b>Dinlenme bitti.</b><span>Bir set daha.</span></span><button data-act="dinlenme-kapat">Tamam</button>';
    clearTimeout(bittiZaman);
    // arka plandan dönülürse kart beklesin: süre sayfa görünürken işlesin
    const kapat = () => { if (document.hidden) { bittiZaman = setTimeout(kapat, 1500); return; } const e = document.getElementById('dinlenme'); if (e && e.classList.contains('bitti')) dinCik(e); };
    bittiZaman = setTimeout(kapat, 8000);
  }

  /* --- beslenme --- */
  // beslenme özeti: tek kart, halka + kalan + üç makro
  // beslenme kutularının başındaki küçük simgeler
  const B_IK = {
    // 8 Aralık (Batu: "tek aile olarak yeniden çiz"): 24 ızgara, 1,8–1,9 çizgi, yuvarlak uç ve köşe (2,5), aynı optik boy
    kalori: '<path d="M12 3.3c.6 2.6 5.2 4.9 5.2 10.1a5.2 5.2 0 0 1-10.4 0c0-2.5 1.3-4.2 2.5-5.2.2 1.6 1 2.7 2.1 3.2-.3-2.8-.4-5.6.6-8.1z"/>',
    takviye: '<rect x="2.9" y="8.6" width="18.2" height="6.8" rx="3.4" transform="rotate(-45 12 12)"/><path d="M9.6 9.6l4.8 4.8"/>',
    catal: '<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9.5 20h5"/><path d="M12 11.5c.2-3.2 2-5.4 5-6-.2 3-2 5.3-5 6"/><path d="M11.4 11.4C10.6 9 8.9 7.6 6.5 7.3c.2 2.1 1.3 3.5 3.2 4.1"/>',
    tarti: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M8 10.2a5 5 0 0 1 8 0"/><path d="M12 10.6l1.6-2.4"/>',
    tabak: '<path d="M4 12.5h16a8 8 0 0 1-16 0z" transform="translate(0 -1)"/><path d="M9.5 20h5"/><path d="M9 3.6c-.9 1 .9 2 0 3.1M12 3.3c-.9 1 .9 2 0 3.1M15 3.6c-.9 1 .9 2 0 3.1"/>'
  };
  const bIk = (k) => '<span class="b-ik" aria-hidden="true"><svg viewBox="0 0 24 24">' + B_IK[k] + '</svg></span>';
  // su bardağı: günün suyu kadar dolu; her bardak eklenince ağzına kadar dolar, sonra yerine iner
  function suBardak(oran) {
    return '<span class="su-bardak" aria-hidden="true" style="--d:' + Math.max(0.06, Math.min(1, oran)).toFixed(3) + '"><svg viewBox="0 0 24 24"><defs><clipPath id="suKes"><path d="M6.6 4.6h10.8l-1.3 14.5a1.6 1.6 0 0 1-1.6 1.5H9.5a1.6 1.6 0 0 1-1.6-1.5z"/></clipPath></defs><g clip-path="url(#suKes)"><rect class="su-dolu" x="0" y="4" width="24" height="17"/></g><path class="su-cizgi" d="M6 4h12l-1.4 15.2a2 2 0 0 1-2 1.8H9.4a2 2 0 0 1-2-1.8z"/></svg></span>';
  }
  // Beslenme özeti (Batu, 7 Aralık: "tabs'ı kalori, protein vs. için kullanabiliriz"): üstte cam sekme (Kalori · Protein · Karb. · Yağ); seçilen büyük yazılır, halka onu gösterir. Sekme yerinde değişir, mercek kayar.
  let boGor = 'k';
  const BO_M = { p: ['Protein', 'protein', 'p'], kh: ['Karb.', 'karb', 'kh'], y: ['Yağ', 'yag', 'y'] };
  // Batu (8 Aralık): "apple watchlarda yuvarlaklar oluyor ya iç içe renkli renkli bizde öyle yapalım, protein kırmızı yağ mavi karbonhidrat sarı; hedefime ulaştıysam tam dolu olsun"
  const MH = [['p', 'protein', 'Protein'], ['kh', 'karb', 'Karbonhidrat'], ['y', 'yag', 'Yağ']];
  function makroHalka(tp, h, sec, sinif) {
    const r = [52, 38, 24];
    const et = MH.map((m) => m[2] + ' hedefinin yüzde ' + yuzde(tp[m[0]], h[m[1]]) + '’i').join(', ');
    return '<svg class="mh ' + (sinif || '') + '" viewBox="0 0 120 120" role="img" aria-label="' + et + '" data-sec="' + (sec || 'k') + '">' + MH.map((m, i) => { const p = yuzde(tp[m[0]], h[m[1]]); return '<g class="mh-' + m[0] + (p >= 100 ? ' tam' : '') + '" style="--p:' + p + ';--s:' + i + '"><circle class="iz" cx="60" cy="60" r="' + r[i] + '"/><circle class="dolu' + (p ? '' : ' bos') + '" cx="60" cy="60" r="' + r[i] + '" pathLength="100"/></g>'; }).join('') + '</svg>';
  }
  const mhNokta = (k) => '<i class="mh-n ' + k + '" aria-hidden="true"></i>';
  // sayılar yerinde kayar (Batu, 8 Aralık: "tabs gibi; tıklayınca çıksın hepsi sıra sıra"): [data-cam-sayi] cam katmanında NumberFlow olur,
  // sekme değişince yalnız data-v / data-sonek değişir, rakamlar yeni değere döner. Cam yoksa düz yazı.
  const boSayi = (v, sonek) => '<span data-cam-sayi data-v="' + Math.round(v) + '"' + (sonek ? ' data-sonek="' + sonek + '"' : '') + '>' + sayi(Math.round(v)) + (sonek ? '<small class="bo-birim">' + sonek + '</small>' : '') + '</span>';
  function boYazi(tp, h) {
    const a = '<div class="bo-yazi" id="boYazi">';
    if (boGor === 'k' || !BO_M[boGor]) {
      const kalan = h.kcal - tp.k; const tamam = hedefTamam(tp.k, h.kcal); const v = Math.round(tamam ? tp.k : Math.abs(kalan));
      return a + '<span class="k b-baslik">' + bIk('kalori') + (tamam ? 'Hedef tamam' : kalan >= 0 ? 'Kalan kalori' : 'Hedefin üstünde') + '</span><span class="buyuk num">' + boSayi(v, '') + '</span><span class="ik num">' + boSayi(tp.k, '') + ' / ' + boSayi(h.kcal, ' kcal') + '</span></div>';
    }
    const m = BO_M[boGor]; const ad = (MH.find((x) => x[0] === m[2]) || [])[2] || m[0]; const al = tp[m[2]] || 0; const hd = h[m[1]] || 0; const tam = hd > 0 && al >= hd;
    // hedefe ulaşınca kalan sıfır değil, yenen yazılır (halka da tam dolu)
    return a + '<span class="k b-baslik">' + mhNokta(m[2]) + (tam ? ad + ' hedefi tamam' : 'Kalan ' + ad.toLocaleLowerCase('tr-TR')) + '</span><span class="buyuk num">' + boSayi(tam ? al : hd - al, ' g') + '</span><span class="ik num">' + boSayi(al, '') + ' / ' + boSayi(hd, ' g') + '</span></div>';
  }
  function boUst(tp, h) {
    return '<div class="bo-ust" id="boUst">' + boYazi(tp, h) + makroHalka(tp, h, boGor, 'bo-hk') + '</div>';
  }
  function besOzet(tp, h, kalan) {
    const tamam = hedefTamam(tp.k, h.kcal);
    // Batu (8 Aralık): "kalori protein altta yazma; tabs gibi yapalım, tıklayınca çıksın". Makrolar sekmede, renk noktasıyla; değer üstte, halka onu öne çıkarır.
    const sekme = '<div class="bo-sekme" role="tablist" aria-label="Beslenme özeti" data-cam-seg>' + [['k', 'Kalori'], ['p', 'Protein'], ['kh', 'Karb.'], ['y', 'Yağ']].map((x) => '<button type="button" role="tab" data-act="bo-gor" data-v="' + x[0] + '" aria-selected="' + (boGor === x[0]) + '">' + (x[0] === 'k' ? '' : mhNokta(x[0])) + x[1] + '</button>').join('') + '</div>';
    return '<div class="t genis bo-kutu' + (tamam ? ' limon' : '') + '">' + sekme + boUst(tp, h) + '</div>';
  }

  function ekranBeslenme() {
    if (!S.profil) return ekranKarsilama();
    const g = gun(); const tp = toplam(g.ogun); const h = S.hedef;
    const kalan = h.kcal - tp.k;
    const grup = ['kahvalti', 'ogle', 'ara', 'aksam'].map((t) => {
      const l = g.ogun.filter((o) => o.ogun === t); if (!l.length) return '';
      return '<div class="t genis" style="padding:12px 16px 4px;align-self:start"><div class="satir"><span style="font-size:13px;font-weight:800">' + OGUN_AD[t] + '</span><span class="satir" style="gap:10px"><span class="ik num">' + sayi(toplam(l).k) + ' kcal</span><button class="metin-btn kucuk-metin" data-act="ogun-kaydet" data-tur="' + t + '">Kaydet</button></span></div><div class="liste">' +
        l.map((o) => '<div><div class="ad"><b>' + esc(o.ad) + '</b><span class="ik num">' + sayi(o.g) + ' g · ' + sayi(o.k) + ' kcal · P ' + sayi(o.p) + ' g</span></div><button class="sil" data-act="ogun-sil" data-id="' + o.id + '" aria-label="' + esc(o.ad) + ' kaydını sil">' + IK.kapat + '</button></div>').join('') + '</div></div>';
    }).join('');
    return ust(logo, profilBtn()) +
      '<h1 class="baslik">Beslenme<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      besOzet(tp, h, kalan) +
      '<a class="t kobalt genis" href="#/ekle/foto" style="flex-direction:row;align-items:center;justify-content:space-between;min-height:76px"><div class="yigin"><span class="k">Hızlı ekle</span><b style="font-size:17px">Tabağının fotoğrafını çek</b></div><span class="ikon-btn" style="background:#fff;color:var(--kobalt)">' + IK.kamera + '</span></a>' +
      '<div class="genis bes-ekle"><a class="hap" href="#/ekle/ara">' + IK.ara.replace('<svg', '<svg width="16" height="16" style="fill:none;stroke:currentColor;stroke-width:2.2"') + 'Listeden ara</a><a class="hap" href="#/ekle/elle">' + IK.arti.replace('<svg', '<svg width="16" height="16" style="fill:none;stroke:currentColor;stroke-width:2.2"') + 'Elle gir</a></div>' +
      (grup || '<div class="t bos genis" style="align-items:flex-start"><b class="be-baslik" style="font-size:22px">Tabak boş<span class="nokta">.</span></b><span class="ik">İlk öğününü fotoğrafla ya da listeden ekle.</span></div>') +
      gidisatKutu() + besIkili() + oneriKutu(h.kcal - tp.k, h.protein - tp.p) + (S.bplan ? bplanKutu(g) : '') +
      suKutu(g) + takviyeKutu(g) + tekrarKutu(g) +
      '</div>';
  }

  // gidişat: son 3–5 haftanın tartıları hedefle uyuşmuyorsa günlük kaloriyi küçük bir adımla düzeltmeyi öner
  function kiloEgilim() {
    const l = (S.kilo || []).filter((x) => tgun(x.tarih) >= new Date(Date.now() - 35 * 864e5)); if (l.length < 3) return null;
    const gun = (tgun(l[l.length - 1].tarih) - tgun(l[0].tarih)) / 864e5; if (gun < 14) return null;
    // en küçük kareler: haftalık değişim (kg/hafta)
    const x = l.map((z) => (tgun(z.tarih) - tgun(l[0].tarih)) / 864e5 / 7); const y = l.map((z) => z.kg);
    const mx = x.reduce((a, b) => a + b, 0) / x.length, my = y.reduce((a, b) => a + b, 0) / y.length;
    const egim = x.reduce((a, xi, i) => a + (xi - mx) * (y[i] - my), 0) / Math.max(1e-6, x.reduce((a, xi) => a + (xi - mx) * (xi - mx), 0));
    return { hafta: Math.round(gun / 7), egim: Math.round(egim * 100) / 100, n: l.length };
  }
  function gidisatOnerisi() {
    const e = kiloEgilim(); if (!e || !S.hedef) return null; const amac = S.profil.hedef;
    if (S.ayar && S.ayar.gidisat && (Date.now() - S.ayar.gidisat) < 14 * 864e5) return null;
    const kg = S.kilo[S.kilo.length - 1].kg;
    if (amac === 'yag') {
      if (e.egim > -0.1) return { d: -150, metin: 'Son ' + e.hafta + ' haftada kilon ' + (e.egim >= 0 ? 'yerinde sayıyor' : 'çok yavaş iniyor') + ' (haftada ' + sayi(e.egim, 2) + ' kg). Yağ yakmak için günlük hedefini 150 kcal azaltalım.' };
      if (e.egim < -0.01 * kg) return { d: 150, metin: 'Son ' + e.hafta + ' haftada haftada ' + sayi(Math.abs(e.egim), 1) + ' kg veriyorsun; bu hızla kas da gider. Günlük hedefini 150 kcal artıralım.' };
    }
    if (amac === 'kas') {
      if (e.egim < 0.05) return { d: 150, metin: 'Son ' + e.hafta + ' haftada kilon artmıyor (haftada ' + sayi(e.egim, 2) + ' kg). Kas kazanmak için günlük hedefini 150 kcal artıralım.' };
      if (e.egim > 0.5) return { d: -150, metin: 'Son ' + e.hafta + ' haftada haftada ' + sayi(e.egim, 1) + ' kg alıyorsun; bunun bir kısmı yağ. Günlük hedefini 150 kcal azaltalım.' };
    }
    return null;
  }
  function gidisatKutu() {
    const o = gidisatOnerisi(); if (!o) return '';
    return '<div class="t genis gidisat"><span class="k b-baslik">' + bIk('tarti') + 'Gidişatına göre</span><span class="gs-metin">' + esc(o.metin) + '</span>' +
      '<div class="haplar"><button class="btn ana kucuk" data-act="gidisat-uygula" data-d="' + o.d + '">Hedefi ' + sayi(S.hedef.kcal + o.d) + ' kcal yap</button><button class="metin-btn kucuk-metin" data-act="gidisat-gec" style="color:var(--ikincil)">Şimdilik kalsın</button></div>' +
      (S.bplan ? '<span class="ik">Beslenme programın eski hedefe göre; istersen yeni hedefle yeniden hazırla.</span>' : '') + '</div>';
  }
  // yan yana iki kutu: beslenme programı ve günün saatine göre "ne yesem?"
  function besIkili() {
    const ad = { kahvalti: ['Sabah', 'ne yesem?'], ogle: ['Öğlen', 'ne yesem?'], ara: ['Ara öğün', 'ne olsun?'], aksam: ['Akşam', 'ne yesem?'] }[ogunTuru()];
    return '<div class="bes-ikili genis">' +
      '<a class="t bes-mini" href="#/bplan">' + bIk('catal') + '<b>Beslenme<br>programı</b><span class="ik">' + (S.bplan ? 'Gün ' + (bpBugunIdx() + 1) : 'Hedefine göre') + '</span></a>' +
      '<button type="button" class="t koyu bes-mini" data-act="oneri"' + (oneriYuk ? ' disabled aria-busy="true"' : '') + '>' + bIk('tabak') + '<b>' + ad[0] + '<br>' + ad[1] + '</b><span class="ik">' + (oneriYuk ? 'Düşünüyor…' : oneri ? 'Başka öner' : 'Kalan kalorine göre') + '</span></button></div>';
  }
  /* su, tekrar, kayıtlı öğün, yemek önerisi */
  const suHedef = () => Math.round(((S.kilo.length ? S.kilo[S.kilo.length - 1].kg : S.profil.kilo) * 35) / 250) * 250; // ~35 ml/kg
  function suKutu(g) {
    const ml = g.su || 0; const h = suHedef(); const bardak = Math.round(ml / 250);
    return '<div class="t genis su-kutu"><div class="satir"><span class="k b-baslik">' + suBardak(ml / h) + 'Su</span><span class="ik num"><b style="color:var(--murekkep)">' + sayi(ml / 1000, 2) + ' L</b> / ~' + sayi(h / 1000, 1) + ' L · ' + bardak + ' bardak</span></div>' +
      '<div class="su-satir"><div class="cubuk" role="img" aria-label="Su hedefinin yüzde ' + yuzde(ml, h) + '’i"><span style="width:' + yuzde(ml, h) + '%;background:var(--kobalt)"></span></div>' +
      '<button class="yuvarlak" data-act="su" data-ml="-250" aria-label="Bir bardak çıkar"' + (ml ? '' : ' disabled') + '>−</button><button class="btn ana kucuk" data-act="su" data-ml="250">+ Bardak</button></div>' +
      '<details class="su-diger"><summary>Başka miktar</summary><div class="haplar su-haplar"><button class="btn cerceve kucuk" data-act="su" data-ml="500">+ 0,5 L</button><button class="btn cerceve kucuk" data-act="su" data-ml="1000">+ 1 L</button></div>' +
      '<form data-form="su" class="su-elle" novalidate><input name="miktar" inputmode="decimal" placeholder="1,5 L ya da 330 ml" aria-label="Su miktarı, litre ya da mililitre"><button class="btn siyah kucuk" type="submit">Ekle</button></form></details></div>';
  }
  function dunKey() { const d = new Date(); d.setDate(d.getDate() - 1); return tarihKey(d); }
  function tekrarKutu(g) {
    const dun = S.gunluk[dunKey()];
    const dunTur = dun ? ['kahvalti', 'ogle', 'ara', 'aksam'].filter((t) => dun.ogun.some((o) => o.ogun === t) && !g.ogun.some((o) => o.ogun === t)) : [];
    const kayitli = S.kayitliOgun || [];
    if (!dunTur.length && !kayitli.length) return '';
    return '<div class="t genis"><span class="k">Tek dokunuşla ekle</span><div class="haplar">' +
      dunTur.map((t) => '<button class="hap" data-act="dunden" data-tur="' + t + '">Dünkü ' + OGUN_AD[t].toLocaleLowerCase('tr') + ' · ' + sayi(toplam(dun.ogun.filter((o) => o.ogun === t)).k) + ' kcal</button>').join('') +
      kayitli.map((k, i) => '<span class="hap-grup"><button class="hap siyah" data-act="kayitli-ekle" data-i="' + i + '">' + esc(k.ad) + ' · ' + sayi(toplam(k.kalemler).k) + ' kcal</button><button class="hap-sil" data-act="kayitli-sil" data-i="' + i + '" aria-label="' + esc(k.ad) + ' kayıtlı öğününü sil">' + IK.kapat + '</button></span>').join('') +
      '</div></div>';
  }
  let oneri = null; let oneriYuk = false;
  function oneriKutu(kalanK, kalanP) {
    const tur = ogunTuru();
    const baslik = tur === 'aksam' ? 'Akşam ne yesem?' : tur === 'kahvalti' ? 'Kahvaltıda ne yesem?' : tur === 'ogle' ? 'Öğlen ne yesem?' : 'Ara öğün ne olsun?';
    if (!oneri && !oneriYuk) return '';
    let ic = '<span class="ik" style="color:var(--koyu-ikincil)">' + (oneriYuk ? esc(oneriBakis()) : 'Şu an öneri gelmedi. Biraz sonra tekrar dene.') + '</span>';
    if (oneri && oneri.liste.length) ic = oneri.liste.map((x, i) => '<div class="oneri"><div class="satir"><b>' + esc(x.ad) + '</b><button class="btn beyaz kucuk-btn" data-act="oneri-ekle" data-i="' + i + '">Ekle</button></div><span class="ik num" style="color:var(--koyu-ikincil)">~' + sayi(x.k) + ' kcal · P ' + sayi(x.p) + ' g · ' + sayi(x.g) + ' g</span>' + (x.tarif ? '<p class="oneri-tarif">' + esc(x.tarif) + '</p>' : '') + '</div>').join('') + aiOy('yemek', 'o' + kisaKimlik(oneri.liste.map((x) => x.ad).join('|')), oneri.liste.map((x) => x.ad).join(' / '), true);
    return '<div class="t koyu genis" style="gap:10px"><div class="satir"><span class="k">' + baslik + '</span>' + (oneri ? '<button class="metin-btn kucuk-metin" data-act="oneri" style="color:var(--mavi-gece)">Başka öner</button>' : '') + '</div>' + ic +
      '</div>';
  }

  /* öğün ekleme */
  let taslak = null;      // porsiyon ekranı için seçilen ürün (100 g değerleri)
  let aramaSonuc = null;  // marka araması sonuçları
  let fotoSonuc = null;   // fotoğraf analizi
  function ekleSekme(aktif) {
    const s = [['foto', 'Fotoğraf'], ['ara', 'Ara'], ['elle', 'Elle']];
    return '<div class="yatay" role="tablist" aria-label="Ekleme yolu">' + s.map((x) => '<a class="hap" role="tab" href="#/ekle/' + x[0] + '" aria-pressed="' + (x[0] === aktif) + '" style="text-decoration:none">' + x[1] + '</a>').join('') + '</div>';
  }
  function ekranEkle(yol) {
    if (!S.profil) return ekranKarsilama();
    const bas = ust(geri('#/beslenme', 'Beslenmeye dön'), '<span class="alt">' + OGUN_AD[ogunTuru()] + ' · ' + saat() + '</span>') + '<h1 class="baslik">Öğün ekle<span class="nokta">.</span></h1>' + ekleSekme(yol);
    if (yol === 'ara') {
      return bas + '<form data-form="ara" class="t" role="search"><label class="alan"><span>Yemek ya da ürün adı</span><input name="q" id="araQ" autocomplete="off" placeholder="ör. tavuk, ayran" style="font-size:24px" value="' + esc(aramaQ) + '"></label></form>' +
        yemKatHaplar() +
        '<div class="t" style="padding:4px 16px"><div class="liste" id="yerelListe">' + yerelListe(aramaQ) + '</div></div>' +
        '<div id="markaSonuc">' + markaListe() + '</div>' +
        '<div id="fsSonuc">' + fsListe() + '</div>' +
        '<p class="not">Liste değerleri 100 g başına ve yaklaşıktır. Temel besinlerin bir kısmı USDA besin veritabanından (SR28), marka ürünleri Open Food Facts açık veritabanından gelir; her ürün kayıtlı olmayabilir.</p>';
    }
    if (yol === 'barkod') { location.replace('#/ekle/foto'); return ''; }
    if (yol === 'barkod-eski') {
      const kamera = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && typeof WebAssembly === 'object';
      return bas + (kamera ? '<div class="foto barkod-alan" id="barkodAlan"><video id="barkodVideo" playsinline muted></video><span class="barkod-cerceve" aria-hidden="true"><i></i></span><span class="durum" id="barkodDurum">Kamera kapalı</span><button class="barkod-fener" id="barkodFener" data-act="fener" aria-pressed="false" aria-label="Fener" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 2h6l-1 6h3l-7 14 1-9H8z"/></svg></button></div><button class="btn ana" data-act="barkod-kamera">' + IK.kamera + 'Kamerayla okut</button>' : '<div class="uyari">Bu tarayıcı kamerayla barkod okumayı desteklemiyor. Barkodun altındaki numarayı yazabilirsin.</div>') +
        '<form data-form="barkod" class="t"><label class="alan"><span>Barkod numarası</span><input name="kod" inputmode="numeric" autocomplete="off" placeholder="8690000000000" style="font-size:26px"></label><button class="btn siyah" type="submit">Ürünü bul</button></form><div id="barkodSonuc"></div>';
    }
    if (yol === 'elle') {
      return bas + '<form data-form="elle" class="izgara">' +
        '<label class="t genis alan"><span>Ne yedin?</span><input name="ad" maxlength="60" placeholder="Ev yapımı mantı" style="font-size:22px" required></label>' +
        '<label class="t alan"><span>Kalori, kcal</span><input name="k" inputmode="numeric" placeholder="450"></label>' +
        '<label class="t alan"><span>Miktar, g</span><input name="g" inputmode="numeric" placeholder="250"></label>' +
        '<div class="t genis"><span class="k">Biliyorsan makrolar (g)</span><div class="form-satir" style="grid-template-columns:repeat(3,minmax(0,1fr))"><label class="mini"><span>Protein</span><input name="p" inputmode="decimal"></label><label class="mini"><span>Karb.</span><input name="kh" inputmode="decimal"></label><label class="mini"><span>Yağ</span><input name="y" inputmode="decimal"></label></div></div>' +
        '<label class="t genis onay"><input type="checkbox" name="kaydet"><span>Ürünlerime kaydet: bir dahaki sefere aramada çıksın (miktarı girersen 100 g değerine çeviririz).</span></label>' +
        '<p class="hata genis" id="elleHata" role="alert" hidden></p>' +
        '<button class="btn ana buyuk-btn genis" type="submit">Ekle' + IK.ok + '</button></form>';
    }
    // foto
    return bas +
      '<label class="foto" style="cursor:pointer" id="fotoAlan">' + (fotoSonuc && fotoSonuc.resim ? '<img src="' + fotoSonuc.resim + '" alt="Çektiğin tabak fotoğrafı">' : '') +
      '<span class="durum" id="fotoDurum">' + (fotoSonuc ? esc(fotoSonuc.durum) : 'Fotoğraf çek ya da seç') + '</span>' +
      '<input type="file" accept="image/*" capture="environment" data-in="foto" style="position:absolute;width:1px;height:1px;opacity:0" aria-label="Tabak fotoğrafı çek"></label>' +
      (fotoSonuc && /inceleniyor/.test(fotoSonuc.durum) ? fotoAdimlar() : '') +
      '<div class="foto-secim"><label class="btn ana kucuk">' + 'Fotoğraf çek<input type="file" accept="image/*" capture="environment" data-in="foto" class="gizli-dosya" aria-label="Kamerayla fotoğraf çek"></label>' +
      '<label class="btn cerceve kucuk">Galeriden yükle<input type="file" accept="image/*" data-in="foto" class="gizli-dosya" aria-label="Galeriden fotoğraf seç"></label></div>' +
      '<p class="ik" style="margin:-4px 0 0">Tabak ya da paket: paketli üründe besin değeri tablosu ya da ürünün ön yüzü görünsün. Daha önce çektiğin fotoğrafı da yükleyebilirsin.</p>' +
      (fotoSonuc && fotoSonuc.kalemler ? '' : '<label class="t alan foto-not"><span>Ne yiyorsun? · isteğe bağlı</span><input id="fotoNot" data-in="foto-not" maxlength="300" value="' + esc(fotoNot) + '" placeholder="Ör. tavuk sote ve pilav, yarısını yedim" autocomplete="off" style="font-size:17px"></label>') +
      (fotoSonuc && fotoSonuc.resim && !fotoSonuc.kalemler && !/inceleniyor/.test(fotoSonuc.durum) ? '<button class="btn cerceve" data-act="foto-tekrar">Notla birlikte tekrar dene</button>' : '') +
      (fotoSonuc && fotoSonuc.kalemler ? fotoKalemler() : '<p class="not">Yapay zekâ tabağındaki yemekleri ve gramajları tahmin eder; sen düzeltip kaydedersin. Ne yediğini kısaca yazarsan tahmin çok daha isabetli olur.</p>');
  }
  let aramaQ = '';
  const kucuk = (s) => s.toLocaleLowerCase('tr-TR');
  let yemKat = '';
  const yemAra = {};
  const yAra = (y) => yemAra[y.ad] || (yemAra[y.ad] = ' ' + normal(y.ad + ' ' + (y.es || '') + ' ' + (y.marka || '')).replace(/\s+/g, ' ') + ' ');
  // son 10 günde yediklerin: ada göre tekil, en yeni önce
  /* --- FatSecret (ABD besin veritabanı) ---
     Kullanım koşulu: FatSecret içeriği (ad, değerler) en çok 24 saat tutulur; kalıcı yalnız kimlikler.
     Öğün kaydında kalıcı alanlar: fs { fid, sid, miktar }, g, ogun, saat. Ad ve değerler nesneye sayılamayan
     (non-enumerable) alan olarak konur: ekranda ve toplamda okunur, JSON'a (yerel kayıt, sunucu) hiç yazılmaz.
     Bu veri yapay zekâ koçuna ve önerilere verilmez (fsHaric). Ayrıntı: claude/comeback-fatsecret-politika.md */
  const FS_KEY = 'comeback:fs'; const FS_SURE = 24 * 3600e3;
  // Atıf: fatsecret'in kendi rozeti, kendi sunucusundan ve değiştirilmeden (platform.fatsecret.com/attribution). Görsel yüklenmezse alt yazı görünür.
  const FS_ROZET = 'https://platform.fatsecret.com/api/static/images/powered_by_fatsecret_horizontal_';
  const FS_ATIF = '<a class="fs-atif" href="https://platform.fatsecret.com" target="_blank" rel="noopener" aria-label="Powered by fatsecret Platform API"><img class="gu" alt="Nutrition information provided by fatsecret Platform API" src="' + FS_ROZET + 'brand.svg" height="18" loading="lazy"><img class="ge" alt="Nutrition information provided by fatsecret Platform API" src="' + FS_ROZET + 'white.png" srcset="' + FS_ROZET + 'white@2x.png 2x" height="18" loading="lazy"></a>';
  let fsAcik = null, fsSonuc = null, fsOn = null; const fsBekleyen = {};
  const fsHaric = (l) => (l || []).filter((o) => !o.fs);
  function fsOnbellek() { if (fsOn) return fsOn; try { fsOn = JSON.parse(localStorage.getItem(FS_KEY) || '{}') || {}; } catch (e) { fsOn = {}; } return fsOn; }
  function fsOnYaz() { const c = fsOnbellek(); const sinir = Date.now() - FS_SURE; Object.keys(c).forEach((k) => { if (!c[k] || !(c[k].t > sinir)) delete c[k]; }); try { localStorage.setItem(FS_KEY, JSON.stringify(c)); } catch (e) { /* depolama kapalı */ } }
  const fsTaze = (fid) => { const x = fsOnbellek()[fid]; return x && Date.now() - x.t < FS_SURE ? x.g : null; };
  function fsKoy(gida) { if (gida && gida.fid) fsOnbellek()[gida.fid] = { t: Date.now(), g: gida }; }
  // kayıttaki FatSecret gıdasına ad ve değerleri önbellekten giydirir; önbellekte yoksa ya da 24 saati geçtiyse yeniden ister
  function fsDoldur(o) {
    const g = fsTaze(o.fs.fid); const p = g && g.porsiyon.find((x) => x.sid === o.fs.sid); const m = +o.fs.miktar || 0;
    const v = p ? { ad: g.ad + (g.marka ? ' · ' + g.marka : ''), k: p.k * m, p: p.p * m, kh: p.kh * m, y: p.y * m, fsBekle: false } : { ad: 'ABD veritabanı ürünü', k: 0, p: 0, kh: 0, y: 0, fsBekle: true };
    Object.keys(v).forEach((a) => Object.defineProperty(o, a, { value: v[a], writable: true, configurable: true, enumerable: false }));
    if (!p) fsCek(o.fs.fid);
  }
  function fsBagla() {
    const gl = S.gunluk || {};
    Object.keys(gl).forEach((k) => (gl[k].ogun || []).forEach((o) => { if (o && o.fs && o.fs.fid && (!Object.prototype.hasOwnProperty.call(o, 'k') || o.fsBekle || !fsTaze(o.fs.fid))) fsDoldur(o); }));
  }
  async function fsCek(fid) {
    if (!hesap || (fsBekleyen[fid] && Date.now() - fsBekleyen[fid] < 60000)) return; fsBekleyen[fid] = Date.now();
    try {
      const r = await fetch('/api/comeback/fs?id=' + encodeURIComponent(fid)); const j = await r.json();
      if (r.ok && j.gida) { fsKoy(j.gida); fsOnYaz(); delete fsBekleyen[fid]; if (['', '#/', '#/beslenme'].indexOf(location.hash) >= 0) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }
    } catch (e) { /* çevrimdışı: bir dakika sonra, bir sonraki çizimde yeniden denenir */ }
  }
  async function fsAra(q) {
    q = q.trim(); if (q.length < 2 || !hesap) return;
    const ciz = () => { const k = document.getElementById('fsSonuc'); if (k) k.innerHTML = fsListe(); };
    try {
      if (fsAcik !== true) { const d = await fetch('/api/comeback/fs?durum=1').then((r) => r.json()); fsAcik = !!(d && d.acik); if (!fsAcik) return; }
      fsSonuc = { yukleniyor: true }; ciz();
      const r = await fetch('/api/comeback/fs?ara=' + encodeURIComponent(q)); const j = await r.json();
      fsSonuc = r.ok ? { liste: (j.liste || []).filter((g) => g && g.porsiyon && g.porsiyon.some((x) => x.gram > 0)) } : { hata: j.hata || 'Arama şu an yapılamıyor.' };
      if (fsSonuc.liste) { fsSonuc.liste.forEach(fsKoy); fsOnYaz(); }
    } catch (e) { fsSonuc = fsAcik ? { hata: 'Bağlantı kurulamadı. İnternetini kontrol et.' } : null; }
    if (q !== aramaQ.trim()) return; ciz();
  }
  const fsPor = (g) => g.porsiyon.filter((x) => x.gram > 0).sort((a, b) => (b.varsayilan ? 1 : 0) - (a.varsayilan ? 1 : 0))[0];
  function fsListe() {
    if (!fsSonuc) return '';
    const bas = '<div class="satir fs-bas"><span class="k">ABD veritabanı</span>' + FS_ATIF + '</div>';
    if (fsSonuc.yukleniyor) return '<div class="t">' + bas + '<span class="ik">Aranıyor…</span></div>';
    if (fsSonuc.hata) return '<div class="t">' + bas + '<span class="hata">' + esc(fsSonuc.hata) + '</span></div>';
    if (!fsSonuc.liste.length) return '<div class="t">' + bas + '<span class="ik">ABD veritabanında bu adla ürün bulunamadı. İngilizce adıyla dene.</span></div>';
    return '<div class="t" style="padding:14px 16px 4px">' + bas + '<div class="liste">' + fsSonuc.liste.map((g, i) => { const x = fsPor(g); return '<button data-act="fs-sec" data-i="' + i + '" style="border:none;background:none;text-align:left;width:100%;padding:0"><div class="ad"><b>' + esc(g.ad) + '</b><span class="ik num">' + esc(g.marka || '') + (g.marka ? ' · ' : '') + sayi(x.k) + ' kcal / ' + esc(x.ad) + '</span></div><span class="yuvarlak" aria-hidden="true">+</span></button>'; }).join('') + '</div><span class="ik" style="padding:8px 0 12px">Bu veritabanından eklediklerin koça ve önerilere gösterilmez.</span></div>';
  }
  function sonYenenler() {
    const l = []; const gor = {};
    Object.keys(S.gunluk || {}).sort().reverse().slice(0, 10).forEach((k) => (S.gunluk[k].ogun || []).slice().reverse().forEach((o) => {
      if (o.fs || gor[o.ad] || !(o.g > 0) || o.kaynak === 'foto') return; gor[o.ad] = 1; // FatSecret gıdası değerleriyle kopyalanamaz
      const ana = (S.urunlerim || []).concat(D.YEMEK).find((y) => y.ad === o.ad);
      l.push(ana || { ad: o.ad, k: (o.k / o.g) * 100, p: (o.p / o.g) * 100, kh: (o.kh / o.g) * 100, y: (o.y / o.g) * 100, g: Math.round(o.g), birim: 'son yediğin' });
    }));
    return l.slice(0, 8);
  }
  const yemSatir = (y) => '<button data-act="yerel-sec" data-ad="' + esc(y.ad) + '" style="border:none;background:none;text-align:left;width:100%;padding:0"><div class="ad"><b>' + esc(y.ad) + '</b><span class="ik num">' + esc(y.birim || '1 porsiyon') + ' (' + Math.round(y.g) + ' g) · ' + sayi((y.k * y.g) / 100) + ' kcal</span></div><span class="yuvarlak" aria-hidden="true">+</span></button>';
  function yerelListe(q) {
    const sozcuk = normal(q).split(' ').filter(Boolean);
    const hepsi = (S.urunlerim || []).concat(D.YEMEK);
    if (sozcuk.length) {
      const puan = (y) => { const m = yAra(y); if (!sozcuk.every((w) => m.indexOf(w) >= 0)) return -1; const a = ' ' + normal(y.ad); return (a.indexOf(' ' + sozcuk[0]) === 0 ? 3 : 0) + (a.indexOf(' ' + sozcuk[0]) >= 0 ? 2 : 0) + (a.indexOf(sozcuk[0]) >= 0 ? 1 : 0); };
      const l = hepsi.map((y) => [y, puan(y)]).filter((x) => x[1] >= 0).sort((a, b) => b[1] - a[1] || a[0].ad.length - b[0].ad.length).slice(0, 40).map((x) => x[0]);
      if (!l.length) return '<div><span class="ik">Listemizde yok. Market ürünleri aşağıda; orada da yoksa “Elle” sekmesinden ekle.</span></div>';
      return l.map(yemSatir).join('');
    }
    if (yemKat) {
      const l = (yemKat === 'benim' ? S.urunlerim || [] : D.YEMEK.filter((y) => y.kat === yemKat)).slice().sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
      return l.length ? l.map(yemSatir).join('') : '<div><span class="ik">Burada henüz bir şey yok.</span></div>';
    }
    const son = sonYenenler();
    return (son.length ? '<div class="yem-baslik"><span class="k">Son yediklerin</span></div>' + son.map(yemSatir).join('') : '') +
      ((S.urunlerim || []).length ? '<div class="yem-baslik"><span class="k">Ürünlerim</span></div>' + S.urunlerim.slice(0, 6).map(yemSatir).join('') : '') +
      (!son.length && !(S.urunlerim || []).length ? '<div><span class="ik">Yukarıdan bir kategori seç ya da adını yaz: domates, tavuk, ayran…</span></div>' : '');
  }
  function yemKatHaplar() {
    return '<div class="yatay yem-kat" role="group" aria-label="Kategori">' + [['', 'Önerilen']].concat((S.urunlerim || []).length ? [['benim', 'Ürünlerim']] : [], D.YEMEK_KAT).map((k) => '<button class="hap" data-act="yem-kat" data-deger="' + k[0] + '" aria-pressed="' + (yemKat === k[0]) + '">' + k[1] + '</button>').join('') + '</div>';
  }
  function markaListe() {
    if (!aramaSonuc) return '';
    if (aramaSonuc.yukleniyor) return '<div class="t"><span class="ik">Aranıyor…</span></div>';
    if (aramaSonuc.hata) return '<div class="t"><span class="hata">' + esc(aramaSonuc.hata) + '</span></div>';
    if (!aramaSonuc.urunler.length) return '<div class="t"><span class="ik">Bu adla ürün bulunamadı. Barkodla deneyebilirsin.</span></div>';
    return '<div class="t" style="padding:4px 16px"><div class="liste">' + aramaSonuc.urunler.map((u, i) => '<button data-act="marka-sec" data-i="' + i + '" style="border:none;background:none;text-align:left;width:100%;padding:0"><div class="ad"><b>' + esc(u.ad) + '</b><span class="ik num">' + esc(u.marka || '') + (u.marka ? ' · ' : '') + sayi(u.k) + ' kcal / 100 g</span></div><span class="yuvarlak" aria-hidden="true">+</span></button>').join('') + '</div></div>';
  }
  function fotoKalemler() {
    const t = fotoSonuc.kalemler.reduce((a, x) => a + x.k, 0);
    return '<div class="izgara"><div class="t h130"><span class="k">Bu tabak</span><span class="buyuk num">' + sayi(t) + '</span><span class="k">kcal · tahmini</span></div>' +
      '<div class="t h130 num"><div class="satir"><span>Protein</span><b style="color:var(--kobalt-yazi)">' + sayi(fotoSonuc.kalemler.reduce((a, x) => a + x.p, 0)) + ' g</b></div><div class="satir"><span>Karb.</span><b>' + sayi(fotoSonuc.kalemler.reduce((a, x) => a + x.kh, 0)) + ' g</b></div><div class="satir"><span>Yağ</span><b>' + sayi(fotoSonuc.kalemler.reduce((a, x) => a + x.y, 0)) + ' g</b></div></div></div>' +
      '<div class="t fk-liste">' + fotoSonuc.kalemler.map((x, i) => '<div class="fk' + (x.emin === 'dusuk' ? ' supheli' : '') + '">' +
        '<div class="fk-ust"><b class="fk-ad">' + esc(x.ad) + '</b><button class="fk-sil" data-act="foto-sil-kalem" data-i="' + i + '" aria-label="' + esc(x.ad) + ' tabakta yok, çıkar">' + IK.kapat + '</button></div>' +
        '<div class="fk-alt"><span class="ik num">' + sayi(x.k) + ' kcal · ' + sayi(x.p) + ' g protein' + (x.veri ? ' · veriyle doğrulandı' : '') + '</span>' +
        '<span class="fk-adim"><button class="yuvarlak" data-act="foto-g" data-i="' + i + '" data-yon="-1" aria-label="' + esc(x.ad) + ' porsiyonunu azalt">−</button><span class="num">' + sayi(x.g) + ' g</span><button class="yuvarlak" data-act="foto-g" data-i="' + i + '" data-yon="1" aria-label="' + esc(x.ad) + ' porsiyonunu artır">+</button></span></div>' +
        (x.emin === 'dusuk' ? '<div class="fk-soru"><span><b>Emin değilim.</b> ' + esc(x.soru || 'Bu ne, anlatır mısın?') + '</span><button class="metin-btn kucuk-metin" data-act="foto-anlat" data-i="' + i + '">Anlat</button></div>' : '') +
        '</div>').join('') + '</div>' +
      '<label class="t alan fk-anlat' + (fotoSonuc.kalemler.some((x) => x.emin === 'dusuk') ? ' vurgu' : '') + '"><span>' + (fotoSonuc.kalemler.some((x) => x.emin === 'dusuk') ? 'Emin olamadıklarım var. Ne yediğini anlat, yeniden hesaplayayım.' : 'Yanlış mı? Yapay zekâya ne yediğini anlat.') + '</span><textarea id="fotoNot" data-in="foto-not" maxlength="300" rows="2" placeholder="Ör. köfte değil sucuk, pilav yarım porsiyon" autocomplete="off">' + esc(fotoNot) + '</textarea></label>' +
      aiOy('foto', 'f' + kisaKimlik(fotoSonuc.kalemler.map((x) => x.ad + x.g).join('|')), fotoSonuc.kalemler.map((x) => x.ad + ' ' + x.g + ' g').join(', ')) +
      '<button class="btn cerceve" data-act="foto-tekrar">Anlattığıma göre yeniden hesapla</button>' +
      '<button class="btn ana buyuk-btn" data-act="foto-kaydet">Öğüne kaydet<span class="num" style="font-weight:600;color:var(--kobalt-yumusak)">' + sayi(S.hedef.kcal - toplam(gun().ogun).k - t) + ' kcal kalır</span></button>';
  }

  function ekranPorsiyon() {
    if (!taslak) { location.hash = '#/ekle/ara'; return ''; }
    const u = taslak; const g = u.secilenG || u.g || 100;
    const k = (u.k * g) / 100;
    const hizli = [u.g, 50, 100, 150, 200, 250].filter((x, i, a) => x && a.indexOf(x) === i).sort((a, b) => a - b);
    const bm = /^(\d+)\s+(.+)$/.exec(u.birim || ''); const tekG = bm ? u.g / +bm[1] : null;
    const katlar = bm && tekG ? [[0.5, '½'], [1, '1'], [2, '2'], [3, '3']].map((x) => [Math.round(tekG * x[0]), x[1] + ' ' + bm[2]]).filter((x) => x[0] > 0) : [];
    return ust(geri(taslak.donus || '#/ekle/ara'), '<span class="alt">Porsiyon</span>') +
      '<h1 class="baslik" style="font-size:32px">' + esc(u.ad) + '<span class="nokta">.</span></h1>' +
      (u.marka ? '<p class="not">' + esc(u.marka) + '</p>' : '') +
      '<div class="izgara">' +
      '<div class="t h130"><span class="k">Bu porsiyon</span><span class="buyuk num" id="porK">' + sayi(k) + '</span><span class="k">kcal</span></div>' +
      '<div class="t h130 num" id="porM"><div class="satir"><span>Protein</span><b style="color:var(--kobalt-yazi)">' + sayi((u.p * g) / 100, 1) + ' g</b></div><div class="satir"><span>Karb.</span><b>' + sayi((u.kh * g) / 100, 1) + ' g</b></div><div class="satir"><span>Yağ</span><b>' + sayi((u.y * g) / 100, 1) + ' g</b></div></div>' +
      '<label class="t genis alan"><span>Miktar, gram' + (u.birim ? ' · ' + esc(u.birim) + ' = ' + u.g + ' g' : '') + '</span><input id="porG" data-in="porsiyon" inputmode="numeric" value="' + g + '"></label>' +
      (katlar.length ? '<div class="t genis"><span class="k">Kaç tane?</span><div class="haplar">' + katlar.map((x) => '<button class="hap siyah" data-act="por-hizli" data-g="' + x[0] + '" aria-pressed="' + (x[0] === g) + '">' + esc(x[1]) + '</button>').join('') + '</div></div>' : '') +
      '<div class="t genis"><span class="k">Hızlı seç</span><div class="haplar">' + hizli.map((x) => '<button class="hap" data-act="por-hizli" data-g="' + x + '" aria-pressed="' + (x === g) + '">' + x + ' g</button>').join('') + '</div></div>' +
      '<fieldset class="t genis"><legend>Öğün</legend><div class="haplar">' + Object.keys(OGUN_AD).map((t) => '<button type="button" class="hap siyah" data-act="hap" data-grup="ogun" data-deger="' + t + '" aria-pressed="' + (t === (u.ogun || ogunTuru())) + '">' + OGUN_AD[t] + '</button>').join('') + '</div></fieldset>' +
      '</div>' +
      '<p class="not">Değerler 100 g başına ' + sayi(u.k) + ' kcal üzerinden hesaplanır' + (u.kaynak === 'off' ? ' (Open Food Facts).' : u.kaynak === 'fs' ? '. ' + FS_ATIF : ' ve yaklaşıktır.') + '</p>' +
      '<button class="btn ana buyuk-btn" data-act="por-ekle">Öğüne ekle' + IK.ok + '</button>';
  }

  /* --- ilerleme --- */
  // Senin COMEBACK'in: ilk antrenmandan bugüne emeğin özeti (beden değil, iş)
  function seninComeback() {
    const tg = Object.keys(S.gunluk).filter((k) => S.gunluk[k].antrenman).sort(); if (tg.length < 2) return '';
    const set = tg.reduce((a, k) => a + (S.gunluk[k].antrenman.set || 0), 0); const dk = tg.reduce((a, k) => a + (S.gunluk[k].antrenman.dk || 0), 0);
    // Türkçe ayrılma eki: Ekim'den, Kasım'dan, Aralık'tan; yıl yazılırsa yıla göre (2025'ten, 2026'dan)
    const AY_EK = ['tan', 'tan', 'tan', 'dan', 'tan', 'dan', 'dan', 'tan', 'den', 'den', 'dan', 'tan'];
    const YIL_EK = ['dan', 'den', 'den', 'ten', 'ten', 'ten', 'dan', 'den', 'den', 'dan'];
    const ilkT = new Date(tg[0]); const baskaYil = ilkT.getFullYear() !== new Date().getFullYear();
    const ilkYazi = ilkT.getDate() + ' ' + AY[ilkT.getMonth()] + (baskaYil ? ' ' + ilkT.getFullYear() + '’' + YIL_EK[ilkT.getFullYear() % 10] : '’' + AY_EK[ilkT.getMonth()]);
    const gel = Object.keys(S.ilk || {}).filter((h) => S.rekor[h] && D.HAREKET[h] && e1rm(S.rekor[h].kg, S.rekor[h].tekrar) > e1rm(S.ilk[h].kg, S.ilk[h].tekrar) + 0.01)
      .sort((a, b) => (e1rm(S.rekor[b].kg, S.rekor[b].tekrar) - e1rm(S.ilk[b].kg, S.ilk[b].tekrar)) - (e1rm(S.rekor[a].kg, S.rekor[a].tekrar) - e1rm(S.ilk[a].kg, S.ilk[a].tekrar))).slice(0, 3);
    return '<div class="t koyu genis senin"><span class="k">Senin COMEBACK’in</span><span class="orta">' + esc(ilkYazi) + ' beri<span style="color:var(--mavi-gece)">.</span></span>' +
      '<div class="senin-sayilar num"><span class="senin-say"><b>' + tg.length + '</b>antrenman</span><span class="senin-say"><b>' + sayi(set) + '</b>set</span><span class="senin-say"><b>' + (dk >= 120 ? sayi(dk / 60, 1) : dk) + '</b>' + (dk >= 120 ? 'saat' : 'dk') + '</span></div>' +
      (gel.length ? '<div class="senin-liste">' + gel.map((h) => '<div><span>' + esc(D.HAREKET[h].ad) + '</span><b class="num">' + sayi(S.ilk[h].kg, 1) + ' → ' + sayi(S.rekor[h].kg, 1) + ' kg</b></div>').join('') + '</div>' : '') +
      '<span class="senin-son">Kimse görmedi. Sen yaptın.</span></div>';
  }

  /* ---------- antrenman geçmişi ekranları ---------- */
  const tgun = (k) => new Date(k + 'T12:00:00');
  const dkYaz = (dk) => (dk >= 60 ? Math.floor(dk / 60) + '\u00a0sa' + (dk % 60 ? ' ' + (dk % 60) + '\u00a0dk' : '') : dk + '\u00a0dk');
  const saatYaz = (ms) => { const d = new Date(ms); return isNaN(d) ? '' : String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  function gecmisGunler() {
    const g = gOku(); const l = new Set(Object.keys(S.gunluk).filter((k) => S.gunluk[k] && S.gunluk[k].antrenman));
    Object.keys(g.gun).forEach((k) => { if ((g.gun[k] || []).length) l.add(k); });
    return Array.from(l).sort().reverse();
  }
  // bir günün seansları: cihazda varsa ayrıntılı, yoksa günlükteki özet
  // geçmiş: bir ayın set set kayıtları tek istekte (gün ayrıntısı ve Geçmiş listesi bunu kullanır)
  const gAyCekildi = {};
  function gecmisAyCek(ay) {
    if (!hesap || !/^\d{4}-\d{2}$/.test(ay)) return Promise.resolve();
    if (gAyCekildi[ay]) return gAyCekildi[ay];
    gAyCekildi[ay] = istek('gecmis?ay=' + ay).then((r) => {
      if (!r.ok || !r.j.liste) { delete gAyCekildi[ay]; return; }
      const yerelG = gOku().gun; let d = false; r.j.liste.forEach((x) => { if (!(yerelG[x.tarih] || []).length) { gUzak[x.tarih] = x.seanslar || []; if (gunToplamKur(x.tarih, x.seanslar)) d = true; } }); if (d) kaydet();
    }).catch(() => { delete gAyCekildi[ay]; });
    return gAyCekildi[ay];
  }
  function gunToplamKur(k, sl) {
    const g = S.gunluk[k]; if (!g || !g.antrenman || !sl || sl.length < 2 || (g.antrenman.n || 1) >= sl.length) return false;
    const kas = []; sl.forEach((x) => (x.kaslar || []).forEach((m) => { if (kas.indexOf(m) < 0) kas.push(m); }));
    const parca = sl.map((x) => ({ ad: x.ad || 'Antrenman', set: x.set || 0, hacim: x.hacim || 0, dk: x.dk || 0, bas: x.bas || 0 }));
    g.antrenman = Object.assign({}, g.antrenman, { ad: parca[parca.length - 1].ad, set: parca.reduce((a, p) => a + p.set, 0), hacim: parca.reduce((a, p) => a + p.hacim, 0), dk: parca.reduce((a, p) => a + p.dk, 0), kaslar: kas.length ? kas : g.antrenman.kaslar, n: parca.length, parca });
    return true;
  }
  function gunToplamOnar() { let d = false; try { const gg = gOku().gun; Object.keys(gg).forEach((k) => { if (gunToplamKur(k, gg[k])) d = true; }); } catch (e) { /* yok */ } return d; }
  function gunSeanslari(k) {
    const l = gOku().gun[k] || gUzak[k];
    if (l && l.length) return l;
    const a = S.gunluk[k] && S.gunluk[k].antrenman; if (!a) return [];
    return a.parca && a.parca.length > 1 ? a.parca.map((p) => Object.assign({ ozet: 1, kaslar: a.kaslar }, p, p.bas && p.dk ? { bit: p.bas + p.dk * 60000 } : {})) : [Object.assign({ ozet: 1 }, a, a.bas && a.dk ? { bit: a.bas + a.dk * 60000 } : {})];
  }
  // beslenme geçmişi: antrenman geçmişi gibi gün gün; her gün kalori, protein, su ve hedef tuttu mu
  function bgGunler() { return Object.keys(S.gunluk).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && k <= tarihKey() && ((S.gunluk[k].ogun || []).length || S.gunluk[k].su)).sort().reverse(); }
  function ekranBesGecmis(t) {
    if (!S.profil) return ekranKarsilama();
    const h = S.hedef;
    if (t && S.gunluk[t]) {
      const g = S.gunluk[t]; const d = tgun(t); const tp = toplam(g.ogun || []);
      const grup = ['kahvalti', 'ogle', 'ara', 'aksam'].map((o) => { const l = (g.ogun || []).filter((x) => x.ogun === o); if (!l.length) return '';
        return '<div class="t genis" style="padding:12px 16px 4px"><div class="satir"><span class="k">' + OGUN_AD[o] + '</span><span class="ik num">' + sayi(toplam(l).k) + ' kcal</span></div><div class="liste">' + l.map((x) => '<div><div class="ad"><b>' + esc(x.ad) + '</b><span class="ik num">' + sayi(x.g) + ' g · ' + sayi(x.k) + ' kcal · P ' + sayi(x.p) + ' g</span></div></div>').join('') + '</div></div>'; }).join('');
      return ust(geri('#/bgecmis'), '<span class="alt">' + GUN_AD[haftaGunu(d)] + '</span>') + '<h1 class="baslik">' + d.getDate() + ' ' + AY[d.getMonth()] + '<span class="nokta">.</span></h1><div class="izgara">' +
        '<div class="t genis' + (hedefTamam(tp.k, h.kcal) ? ' limon' : '') + '"><span class="k b-baslik">' + bIk('kalori') + (hedefTamam(tp.k, h.kcal) ? 'Hedef tuttu' : 'Günün toplamı') + '</span><span class="buyuk num">' + sayi(tp.k) + '<span style="font-size:16px;font-weight:700"> kcal</span></span><span class="ik num">Protein ' + sayi(tp.p) + ' g · Karb. ' + sayi(tp.kh) + ' g · Yağ ' + sayi(tp.y) + ' g' + (g.su ? ' · Su ' + sayi(g.su / 1000, 1) + ' L' : '') + '</span></div>' +
        (grup || bosEkran('Öğün yazılmamış', 'Bu gün yalnızca su kaydı var.')) + '</div>';
    }
    const gl = bgGunler();
    if (!gl.length) return ust(geri('#/menu/beslenme'), '<span class="alt">Beslenme</span>') + '<h1 class="baslik">Beslenme geçmişi<span class="nokta">.</span></h1><div class="izgara">' + bosEkran('Henüz kayıt yok', 'Yazdığın her öğün burada gün gün durur: kalori, protein, su.', '<a class="btn ana kucuk" href="#/beslenme">Beslenmeye git' + IK.ok + '</a>') + '</div>';
    const aylar = {}; gl.forEach((k) => { (aylar[k.slice(0, 7)] = aylar[k.slice(0, 7)] || []).push(k); });
    return ust(geri('#/menu/beslenme'), '<span class="alt">Beslenme</span>') + '<h1 class="baslik">Beslenme geçmişi<span class="nokta">.</span></h1><div class="izgara">' +
      Object.keys(aylar).sort().reverse().map((ay) => {
        const gunler = aylar[ay]; const [y, m] = ay.split('-'); const tut = gunler.filter((k) => hedefTamam(toplam(S.gunluk[k].ogun || []).k, h.kcal)).length;
        const ort = Math.round(gunler.reduce((a, k) => a + toplam(S.gunluk[k].ogun || []).k, 0) / gunler.length);
        return '<section class="t genis gc-ay"><div class="satir"><span class="k">' + AY[+m - 1] + ' ' + y + '</span><span class="k num">Ort. ' + sayi(ort) + ' kcal · ' + tut + ' gün hedefte</span></div><div class="gc-liste">' +
          gunler.map((k) => { const d = tgun(k); const g = S.gunluk[k]; const tp = toplam(g.ogun || []); const ok = hedefTamam(tp.k, h.kcal);
            return '<a class="gc-satir" href="#/bgecmis/' + k + '"><span class="gc-tarih num"><b>' + d.getDate() + '</b><span>' + GUN_KISA[haftaGunu(d)] + '</span></span><span class="gc-orta"><b class="num">' + sayi(tp.k) + ' kcal' + (ok ? ' <i class="bg-tik" aria-label="hedef tuttu"></i>' : '') + '</b><span class="num">P ' + sayi(tp.p) + ' g · ' + (g.ogun || []).length + ' kalem' + (g.su ? ' · ' + sayi(g.su / 1000, 1) + ' L su' : '') + '</span></span><svg class="mn-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>'; }).join('') + '</div></section>';
      }).join('') + '</div>';
  }
  function gcSatir(k, x) {
    const d = tgun(k); const rek = (x.rk || []).length;
    return '<a class="gc-satir" href="#/gecmis/' + k + '"><span class="gc-tarih num"><b>' + d.getDate() + '</b><span>' + GUN_KISA[haftaGunu(d)] + '</span></span>' +
      '<span class="gc-orta"><b>' + esc(x.ad || 'Antrenman') + (x.kisa ? ' <small>kısa</small>' : '') + '</b><span class="num">' + x.set + '\u00a0set · ' + sayi(x.hacim) + '\u00a0kg · ' + dkYaz(x.dk || 0) + '</span></span>' +
      (rek ? '<span class="gc-rek num">' + rek + ' rekor</span>' : '') + '<svg class="mn-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>';
  }
  function sonAntrenmanKart() {
    const k = gecmisGunler()[0]; if (!k) return '';
    const l = gunSeanslari(k); const x = l[l.length - 1]; const d = tgun(k);
    const ne = k === tarihKey() ? 'Bugün' : Math.round((tgun(tarihKey()) - d) / 864e5) === 1 ? 'Dün' : d.getDate() + ' ' + AY[d.getMonth()];
    return '<a class="t genis gc-son" href="#/gecmis/' + k + '"><div class="satir"><span class="k">Son antrenmanın · ' + ne + '</span><span class="k gc-tum">Tüm geçmiş</span></div>' +
      '<b class="gc-son-ad">' + esc(x.ad || 'Antrenman') + '<span class="nokta">.</span></b><span class="ik num">' + x.set + ' set' + (x.isn ? ' + ' + x.isn + ' ısınma' : '') + ' · ' + sayi(x.hacim) + ' kg · ' + dkYaz(x.dk || 0) + '</span></a>';
  }
  function ekranGecmis(t) {
    if (!S.profil) return ekranKarsilama();
    if (t === 'bugun') t = tarihKey();
    if (t && /^\d{4}-\d{2}-\d{2}$/.test(t)) return ekranGecmisGun(t);
    const gl = gecmisGunler();
    if (!gl.length) return ust(geri('#/ilerleme'), '<span class="alt">Geçmiş</span>') + '<h1 class="baslik">Geçmiş<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + bosEkran('Henüz antrenman yok', 'Bitirdiğin her antrenman burada set set durur: ısınmalar, kilolar, tekrarlar, süre.', '<a class="btn ana kucuk" href="#/antrenman">Antrenmana git' + IK.ok + '</a>') + '</div>';
    const aylar = {}; gl.forEach((k) => { (aylar[k.slice(0, 7)] = aylar[k.slice(0, 7)] || []).push(k); });
    Object.keys(aylar).sort().reverse().slice(0, 2).forEach((ay) => { if (aylar[ay].some((k) => !(gOku().gun[k] || []).length && !(k in gUzak))) gecmisAyCek(ay); });
    return ust(geri('#/ilerleme'), '<span class="alt">Geçmiş</span>') + '<h1 class="baslik">Geçmiş<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + Object.keys(aylar).sort().reverse().map((ay) => {
        const gunler = aylar[ay]; const sl = []; gunler.forEach((k) => gunSeanslari(k).slice().reverse().forEach((x) => sl.push([k, x])));
        const dk = sl.reduce((a, z) => a + (z[1].dk || 0), 0); const [y, m] = ay.split('-');
        return '<section class="t genis gc-ay" aria-label="' + AY[+m - 1] + ' ' + y + '"><div class="satir"><span class="k">' + AY[+m - 1] + ' ' + y + '</span><span class="k num">' + sl.length + ' antrenman · ' + dkYaz(dk) + '</span></div>' +
          '<div class="gc-liste">' + sl.map((z) => gcSatir(z[0], z[1])).join('') + '</div></section>';
      }).join('') + '</div>';
  }
  function ekranGecmisGun(t) {
    const d = tgun(t); const baslik = d.getDate() + ' ' + AY[d.getMonth()];
    const ustK = ust(geri('#/gecmis'), '<span class="alt">' + GUN_AD[haftaGunu(d)] + '</span>') + '<h1 class="baslik">' + baslik + '<span class="nokta">.</span></h1>';
    const yerel = gOku().gun[t];
    if ((!yerel || !yerel.length) && hesap && !(t in gUzak)) {
      gUzak[t] = null;
      // ayın tamamı tek istekte gelir: önceki / sonraki güne geçiş beklemez
      gecmisAyCek(t.slice(0, 7)).then(() => { if (gUzak[t] === null) gUzak[t] = []; })
        .then(() => { if (location.hash === '#/gecmis/' + t) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } });
    }
    const bekliyor = (!yerel || !yerel.length) && gUzak[t] === null;
    const ozetVar = !!(S.gunluk[t] && S.gunluk[t].antrenman);
    if (bekliyor && !ozetVar) return ustK + iskelet(3);
    const l = gunSeanslari(t);
    const gl = gecmisGunler(); const i = gl.indexOf(t); const onceki = gl[i + 1], sonraki = i > 0 ? gl[i - 1] : null;
    const gez = '<div class="gc-gez">' + (onceki ? '<a class="btn cerceve kucuk" href="#/gecmis/' + onceki + '">' + ikS('geri', 'on') + tgun(onceki).getDate() + ' ' + AY[tgun(onceki).getMonth()].slice(0, 3) + '</a>' : '<span></span>') +
      (sonraki ? '<a class="btn cerceve kucuk" href="#/gecmis/' + sonraki + '">' + tgun(sonraki).getDate() + ' ' + AY[tgun(sonraki).getMonth()].slice(0, 3) + OK_SAG.replace('mn-ok', 'ik-satir') + '</a>' : '<span></span>') + '</div>';
    if (!l.length) return ustK + '<div class="izgara">' + bosEkran('Bu gün antrenman yok', 'Geçmişe dönüp başka bir güne bak.', '<a class="btn ana kucuk" href="#/gecmis">Geçmiş' + IK.ok + '</a>') + '</div>';
    const fbGun = S.gunluk[t] && S.gunluk[t].antrenman && S.gunluk[t].antrenman.fb;
    return ustK + '<div class="izgara">' + l.map((x, si) => gcSeans(x, si === l.length - 1 ? x.fb || fbGun : x.fb, bekliyor, t, si)).join('') + gez + '</div>';
  }
  let gcSilOnay = null; let gcSilZaman = 0;
  function gcSeans(x, fb, bekliyor, t, si) {
    const bas = x.bas ? saatYaz(x.bas) : '', bit = x.bit ? saatYaz(x.bit) : '';
    const kafa = '<div class="t koyu genis gc-kafa"><div class="satir"><span class="k">' + (bas ? bas + (bit ? ' – ' + bit : '') : 'Antrenman') + '</span>' + (x.kisa ? '<span class="k">Bugün zor · kısa</span>' : x.jam ? '<span class="k">Ortak antrenman</span>' : '') + '</div>' +
      '<b class="gc-ad">' + esc(x.ad || 'Antrenman') + '<span class="nokta">.</span></b>' +
      '<div class="gc-sayilar num"><div><b>' + dkYaz(x.dk || 0) + '</b><span>süre</span></div><div><b>' + x.set + '</b><span>çalışma seti</span></div>' + (x.isn ? '<div><b>' + x.isn + '</b><span>ısınma</span></div>' : '') + '<div><b>' + sayi(x.hacim) + '</b><span>kg hacim</span></div>' + ((x.rk || []).length ? '<div><b>' + x.rk.length + '</b><span>rekor</span></div>' : '') + '</div></div>';
    let govde = '';
    if (x.h && x.h.length) {
      govde = x.h.map((h) => {
        let n = 0; const vol = h.s.reduce((a, z) => a + (z[2] === 'i' ? 0 : z[0] * z[1]), 0);
        const setler = h.s.map((z) => { const tur = z[2] === 'i' ? 'Isınma' : z[2] === 'd' ? 'Drop' : String(++n); return '<li class="' + (z[2] === 'i' ? 'isn' : z[2] === 'd' ? 'drop' : '') + '"><span>' + tur + '</span><b class="num">' + (z[0] ? sayi(z[0], 1) + ' kg × ' : '') + z[1] + (z[0] ? '' : ' tekrar') + '</b></li>'; }).join('');
        const rek = (x.rk || []).indexOf(h.i) >= 0;
        return '<section class="t genis gc-h"><div class="satir"><a class="gc-h-ad" href="#/hareket/' + encodeURIComponent(h.i) + '">' + esc(h.a) + '</a><span class="gc-cip">' + (rek ? '<i class="rek">Rekor</i>' : '') + (h.ss ? '<i>Süper set</i>' : '') + (vol ? '<span class="num">' + sayi(vol) + ' kg</span>' : '') + '</span></div><ol class="gc-setler">' + setler + '</ol>' + (h.n ? '<p class="gc-not gc-h-not">' + esc(h.n) + '</p>' : '') + '</section>';
      }).join('');
    } else if (bekliyor) govde = iskelet(2);
    else govde = '<div class="t genis gc-yok"><span class="ik">Bu antrenmanın set set kaydı yok. Isınmalar, kilolar ve tekrarlar 22 Kasım 2026’dan sonraki antrenmanlarda tutuluyor.</span>' + ((x.kaslar || []).length ? '<span class="ik">Çalışan kaslar: ' + esc(x.kaslar.join(', ')) + '</span>' : '') + '</div>';
    let his = '';
    if (fb && (fb.zor || (fb.iyi || []).length || (fb.agri || []).length || fb.not)) {
      const agri = (fb.agri || []).map((b) => (K.SAKATLIK.find((y) => y[0] === b) || [b, b])[1]);
      his = '<div class="t genis gc-his"><span class="k">Nasıl geçti</span>' + (fb.zor ? '<b>' + esc(ZORLUK[fb.zor - 1] || '') + '</b>' : '') +
        ((fb.iyi || []).length ? '<span class="ik">İyi hissettiğin: ' + esc(fb.iyi.join(', ')) + '</span>' : '') + (agri.length ? '<span class="ik">Ağrı: ' + esc(agri.join(', ')) + '</span>' : '') + (fb.not ? '<p class="gc-not">' + esc(fb.not) + '</p>' : '') + '</div>';
    }
    const onay = t && gcSilOnay === t + ':' + si;
    const sil = t && !bekliyor ? '<div class="genis gc-sil-satir"><button class="metin-btn" data-act="gc-sil" data-t="' + t + '" data-i="' + si + '" style="color:' + (onay ? 'var(--hata)' : 'var(--ikincil)') + '">' + (onay ? 'Silmek için bir kez daha bas' : 'Bu antrenmanı sil') + '</button></div>' : '';
    return kafa + govde + his + sil;
  }
  function ekranIlerleme() {
    if (!S.profil) return ekranKarsilama();
    const kilolar = S.kilo.slice(-12);
    const gunler = Object.keys(S.gunluk).sort();
    const haftaBas = new Date(); haftaBas.setDate(haftaBas.getDate() - haftaGunu()); const hb = tarihKey(haftaBas);
    const buHafta = gunler.filter((k) => k >= hb && S.gunluk[k].antrenman).length;
    const hicAntr = !gunler.some((k) => S.gunluk[k].antrenman) && !S.seans;
    const rekorlar = Object.keys(S.rekor).sort((a, b) => (S.rekor[b].tarih > S.rekor[a].tarih ? 1 : -1));
    let grafik = '<p class="be-mini"><b>Çizgi ikinci tartıda başlar.</b> Bugün tart, haftaya bir daha. Gerisini biz çizeriz.</p>';
    if (kilolar.length >= 2) {
      const min = Math.min.apply(null, kilolar.map((x) => x.kg)) - 0.5, max = Math.max.apply(null, kilolar.map((x) => x.kg)) + 0.5;
      const W = 320, H = 110;
      const pts = kilolar.map((x, i) => [8 + (i * (W - 16)) / (kilolar.length - 1), 12 + (H - 26) * (1 - (x.kg - min) / (max - min))]);
      grafik = '<svg class="grafik" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="Kilo ' + sayi(kilolar[0].kg, 1) + ' kilogramdan ' + sayi(kilolar[kilolar.length - 1].kg, 1) + ' kilograma"><line class="izgara-c" x1="0" y1="' + (H - 6) + '" x2="' + W + '" y2="' + (H - 6) + '"/><polyline class="cizgi" points="' + pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '"/><circle class="son" cx="' + pts[pts.length - 1][0] + '" cy="' + pts[pts.length - 1][1] + '" r="5"/></svg>';
    }
    const fark = kilolar.length >= 2 ? kilolar[kilolar.length - 1].kg - kilolar[0].kg : 0;
    return ust(logo, profilBtn()) + '<h1 class="baslik">İlerleme<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      '<div class="t koyu h150">' + seriKart('Hafta serisi') + '</div>' +
      '<div class="t kobalt h150"><span class="k">' + (sozDurum(haftaBasi()) ? 'Haftalık Plan' : 'Bu hafta') + '</span><span class="buyuk num">' + buHafta + '<span style="font-size:20px;letter-spacing:0;color:var(--kobalt-yumusak)"> / ' + (sozDurum(haftaBasi()) ? sozDurum(haftaBasi()).soz : S.profil.gun) + '</span></span><span class="k">antrenman</span></div>' +
      '<a class="t genis ist-giris" href="#/istatistik"><span class="yigin"><span class="k">İstatistik</span><b>Haftalık, aylık, yıl başından ve en baştan</b><span class="ik">Kilolar, vücut ağırlığı, kas grupları, beslenme.</span></span>' + IK.ok + '</a>' +
      sonAntrenmanKart() + seninComeback() +
      '<div class="t genis"><div class="satir"><span class="k">Kilo</span><span class="num" style="font-weight:800">' + (kilolar.length ? sayi(kilolar[kilolar.length - 1].kg, 1) + ' kg' : '') + (kilolar.length >= 2 ? ' <span style="color:var(--kobalt-yazi)">' + (fark > 0 ? '+' : '') + sayi(fark, 1) + '</span>' : '') + '</span></div>' + grafik +
      '<form data-form="kilo" class="satir" style="margin-top:4px"><label class="mini" style="flex:1"><span>Bugünkü tartın, kg</span><input name="kg" inputmode="decimal" placeholder="' + sayi(S.profil.kilo, 1) + '"></label><button class="btn siyah" type="submit" style="align-self:flex-end;min-height:44px">Kaydet</button></form></div>' +
      (hicAntr ? bosEkran('İlerlemen ilk antrenmanla başlar', 'Kasların, rekorların, 6 aylık ızgaran ve rozetlerin ilk antrenmanı bitirdiğin gün burada dolmaya başlar.', '<a class="btn ana kucuk" href="#/antrenman">Antrenmana git' + IK.ok + '</a>') : (rekorlar.length ? rekorKutu(rekorlar) : '<div class="t genis" style="padding:12px 16px 4px"><span class="k">Rekorların</span><div class="liste"><div style="display:block;border:0">' + bosEkran('Henüz rekor yok', 'İlk seti kaydet. İlk rekor zaten o.', '<a class="btn ana kucuk" href="#/antrenman">Antrenmana git' + IK.ok + '</a>') + '</div></div></div>') +
      antrenmanIzgara() + kartKoleksiyon()) +
      mGrup('Daha fazlası', [mSatir('#/gecmis', 'program', 'Antrenman geçmişi', 'Her antrenman, set set'), ACIK.siralama ? mSatir('#/siralama', 'siralama', 'Sıralama', 'Bütün üyeler arasında haftalık ve aylık') : '', mSatir('#/olcu', 'hedef', 'Ölçüler', (S.olcu || []).length ? 'Bel ' + sayi(S.olcu[S.olcu.length - 1].bel || 0, 1) + ' cm' : 'Bel, göğüs, kol'), mSatir('#/rapor', 'plan', 'Aylık rapor', AY[new Date().getMonth()] + ' özeti')]) +
      (hicAntr ? '' : '<button class="btn cerceve buyuk-btn genis" data-act="paylas">Bu haftanı paylaş · hikâye görseli</button>') +
      '</div>';
  }

  /* ---------- vücut ölçüleri ve fotoğraflar (fotoğraflar yalnızca bu cihazda, IndexedDB) ---------- */
  // ölçüler: [anahtar, ad, sol anahtarı (çiftse)]
  const OLCU_GRUP = [
    ['Gövde', [['boyun', 'Boyun'], ['omuz', 'Omuz çevresi'], ['gogus', 'Göğüs'], ['bel', 'Bel'], ['karin', 'Karın'], ['kalca', 'Kalça']]],
    ['Kollar', [['sag_kol', 'Pazu', 'sol_kol'], ['sag_onkol', 'Ön kol', 'sol_onkol']]],
    ['Bacaklar', [['sag_uyluk', 'Uyluk', 'sol_uyluk'], ['sag_baldir', 'Baldır', 'sol_baldir']]],
    ['Diğer', [['yag', 'Yağ oranı']]]
  ];
  const OLCU_ESKI = [['kol', 'Kol'], ['bacak', 'Uyluk']];
  const OLCU_HEPSI = [].concat.apply([], OLCU_GRUP.map((g) => [].concat.apply([], g[1].map((o) => o[2] ? [[o[0], o[1] + ' sağ'], [o[2], o[1] + ' sol']] : [[o[0], o[1]]])))).concat(OLCU_ESKI);
  const OLCU = OLCU_HEPSI;
  const OLCU_NASIL = [['Boyun', 'gırtlağın hemen altından'], ['Omuz', 'iki omuzun en geniş yerinden, kollar yanda'], ['Göğüs', 'meme ucu hizasından, nefesi verdikten sonra'], ['Bel', 'en ince yerinden ya da göbeğin 2 cm üstünden'], ['Karın', 'göbek deliği hizasından'], ['Kalça', 'kalçanın en çıkık yerinden'], ['Pazu', 'kol gevşek ve yanda, en kalın yerinden; kasılı ölçüyorsan hep kasılı ölç'], ['Ön kol', 'dirseğin hemen altındaki en kalın yerden'], ['Uyluk', 'kasık ile diz arasının en kalın yerinden'], ['Baldır', 'ayakta, en kalın yerinden']];
  const FOTO_ACI = [['on', 'Önden'], ['yan', 'Yandan'], ['arka', 'Arkadan']];
  function fotoDb() {
    return new Promise((ok, red) => { const r = indexedDB.open('comeback-foto', 1); r.onupgradeneeded = () => r.result.createObjectStore('foto'); r.onsuccess = () => ok(r.result); r.onerror = () => red(r.error); });
  }
  async function fotoIslem(tur, anahtar, deger) {
    const db = await fotoDb();
    return new Promise((ok, red) => {
      const t = db.transaction('foto', tur === 'oku' || tur === 'liste' ? 'readonly' : 'readwrite'); const st = t.objectStore('foto');
      const r = tur === 'yaz' ? st.put(deger, anahtar) : tur === 'sil' ? st.delete(anahtar) : tur === 'liste' ? st.getAllKeys() : st.get(anahtar);
      r.onsuccess = () => ok(r.result); r.onerror = () => red(r.error);
    });
  }
  let fotoListe = null; let fotoUrl = {}; let fotoAci = 'on'; let karsilastir = 50;
  async function fotoYukle() {
    try {
      const anahtarlar = (await fotoIslem('liste')).sort();
      for (const a of anahtarlar) if (!fotoUrl[a]) { const b = await fotoIslem('oku', a); if (b) fotoUrl[a] = URL.createObjectURL(b); }
      fotoListe = anahtarlar;
    } catch (e) { fotoListe = []; }
    if (location.hash.indexOf('#/olcu') === 0) render();
  }
  function kucultBlob(file, uzun) {
    return new Promise((ok, red) => {
      const img = new Image(); const u = URL.createObjectURL(file);
      img.onload = () => { const sc = Math.min(1, uzun / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => (b ? ok(b) : red(new Error('foto'))), 'image/jpeg', 0.82); };
      img.onerror = () => { URL.revokeObjectURL(u); red(new Error('foto')); }; img.src = u;
    });
  }
  /* --- tahmini yağ oranı: üç yöntem, ortalama ve aralık ---
     ABD Donanması (Hodgdon ve Beckett 1984): boy, boyun, bel (erkekte göbek hizası), kadında kalça da.
     RFM (Woolcott ve Bergman 2018, Sci Rep 8:10980): boy ve bel. Deurenberg (1991, Br J Nutr 65:105): BKİ, yaş, cinsiyet; yalnız 18 yaş üstü.
     Hepsi tahmindir; yağ oranı kaydı kullanıcı "kaydet" demedikçe yazılmaz. */
  function yagHesap(deger) {
    const p = S.profil || {}; const kadin = p.cinsiyet === 'k'; const boy = +p.boy || 0; const yas = +p.yas || 0;
    const sk = (S.kilo || []).slice(-1)[0]; const kilo = sk ? +sk.kg : +p.kilo || 0;
    const boyun = deger('boyun'), bel = deger('bel'), karin = deger('karin'), kalca = deger('kalca');
    const sinirla = (x) => (isFinite(x) && x >= 3 && x <= 60 ? Math.round(x * 10) / 10 : null);
    const lg = Math.log10; const l = [];
    // Donanma: erkekte bel göbek hizasında ölçülür (karın), kadında en ince yerden (bel)
    const dBel = kadin ? bel || karin : karin || bel;
    l.push({ ad: 'Çevre ölçüleri', alt: 'ABD Donanması formülü · boy, boyun, bel' + (kadin ? ', kalça' : ''), eksik: !boy ? 'boy' : !boyun ? 'boyun' : !dBel ? 'bel' : kadin && !kalca ? 'kalça' : '',
      d: boy && boyun && dBel && (!kadin || kalca) ? sinirla(kadin ? 495 / (1.29579 - 0.35004 * lg(dBel + kalca - boyun) + 0.221 * lg(boy)) - 450 : (dBel > boyun ? 495 / (1.0324 - 0.19077 * lg(dBel - boyun) + 0.15456 * lg(boy)) - 450 : NaN)) : null });
    const rBel = karin || bel;
    l.push({ ad: 'Boy ve bel', alt: 'RFM · boyunun bel çevrene oranı', eksik: !boy ? 'boy' : !rBel ? 'bel' : '', d: boy && rBel ? sinirla((kadin ? 76 : 64) - 20 * (boy / rBel)) : null });
    const bki = boy && kilo ? kilo / Math.pow(boy / 100, 2) : 0;
    l.push({ ad: 'Boy, kilo ve yaş', alt: 'Deurenberg formülü · beden kitle indeksi', eksik: !boy ? 'boy' : !kilo ? 'kilo' : !(yas >= 18) ? 'yaş' : '', d: bki && yas >= 18 ? sinirla(1.2 * bki + 0.23 * yas - 10.8 * (kadin ? 0 : 1) - 5.4) : null });
    const v = l.filter((x) => x.d != null).map((x) => x.d);
    return { l, ort: v.length ? Math.round((v.reduce((a, x) => a + x, 0) / v.length) * 10) / 10 : null, en: v.length ? Math.min.apply(null, v) : null, ek: v.length ? Math.max.apply(null, v) : null, boy, kilo, yas, bki, kadin, rBel, sk };
  }
  function yagKart(deger) {
    const y = yagHesap(deger); const p = S.profil || {};
    const bilgi = [y.boy ? 'Boy ' + y.boy + ' cm' : '', y.kilo ? 'Kilo ' + sayi(y.kilo, 1) + ' kg' : '', y.yas ? 'Yaş ' + y.yas : '', p.cinsiyet === 'k' ? 'Kadın' : p.cinsiyet ? 'Erkek' : '', y.bki ? 'BKİ ' + sayi(y.bki, 1) : '', y.boy && y.rBel ? 'Bel / boy ' + sayi(y.rBel / y.boy, 2) : ''].filter(Boolean);
    const EK = { boy: 'Profiline boyunu yaz.', kilo: 'Tartını gir.', 'yaş': 'Profiline doğum tarihini yaz.', boyun: 'Boyun ölçünü gir.', bel: 'Bel ölçünü gir.', 'kalça': 'Kalça ölçünü gir.' };
    return '<div class="t genis yag-kart"><div class="satir"><span class="k">Tahmini yağ oranı</span>' + (y.ort != null ? '<button class="metin-btn kucuk-metin" data-act="yag-kaydet" data-deger="' + y.ort + '">Ölçülere kaydet</button>' : '') + '</div>' +
      (y.ort != null ? '<div class="yag-ana"><b class="num">%' + sayi(y.ort, 1) + '</b>' + (y.en !== y.ek ? '<span class="ik num">%' + sayi(y.en, 1) + ' – %' + sayi(y.ek, 1) + ' arası</span>' : '') + '</div>'
        : '<p class="ik" style="margin:2px 0 4px;line-height:1.45">Hesap için boyun, bel' + (p.cinsiyet === 'k' ? ', kalça' : '') + ' ölçün ya da kilon gerekiyor.</p>') +
      '<div class="yag-bilgi ik num">' + bilgi.map(esc).join(' · ') + ' <a href="#/profilim" class="kucuk-metin">Değiştir</a></div>' +
      '<ul class="yag-liste">' + y.l.map((x) => '<li><span class="yigin"><b>' + x.ad + '</b><span class="ik">' + x.alt + '</span></span>' + (x.d != null ? '<b class="num">%' + sayi(x.d, 1) + '</b>' : '<span class="ik">' + (EK[x.eksik] || '—') + '</span>') + '</li>').join('') + '</ul>' +
      '<span class="ik" style="line-height:1.45">Üçü de tahmindir; gerçek değerden birkaç puan sapabilir. Kaslı vücutta boy-kilo hesabı yüksek çıkar. Değişimi görmek için hep aynı yerden, aynı saatte ölç.</span></div>';
  }
  // 3 boyutlu ölçü şeması (comeback/olcu/sema.js): gerçek oranlı manken, ölçü halkaları, sürükleyerek döner. Açılamazsa 2B şema.
  let o3Soz = null; let o3Sec = 'bel';
  function o3Yukle() { if (o3Soz) return o3Soz; o3Soz = import(new URL('olcu/sema.js?v=1', location.href.split('#')[0].replace(/[^/]*$/, '')).href).then((m) => { m.basla(); return m; }); o3Soz.catch(() => { document.body.classList.add('o3-kapali'); }); return o3Soz; }
  const O3_LISTE = [['boyun', 'Boyun'], ['omuz', 'Omuz'], ['gogus', 'Göğüs'], ['sag_kol', 'Pazu'], ['bel', 'Bel'], ['karin', 'Karın'], ['sag_onkol', 'Ön kol'], ['kalca', 'Kalça'], ['sag_uyluk', 'Uyluk'], ['sag_baldir', 'Baldır']];
  const o3Nasil = (k) => { const ad = (O3_LISTE.find((x) => x[0] === k) || [])[1]; const n = OLCU_NASIL.find((x) => x[0] === ad); return n ? n[1] : ''; };
  function olcuSema3() {
    o3Yukle(); const ad = (O3_LISTE.find((x) => x[0] === o3Sec) || [])[1] || '';
    return '<div class="o3" data-o3 data-o3-sec="' + o3Sec + '" data-o3-ad="' + esc(ad) + '" role="img" aria-label="Döndürülebilir insan mankeni; seçili ölçü: ' + esc(ad) + '"><span class="o3-etiket" aria-hidden="true">' + esc(ad) + '</span><span class="o3-ipucu ik" aria-hidden="true">Çevirmek için sürükle</span>' + olcuSema() + '</div>' +
      '<div class="haplar o3-haplar" role="group" aria-label="Ölçü seç">' + O3_LISTE.map((x) => '<button class="hap" data-act="o3-sec" data-k="' + x[0] + '" aria-pressed="' + (x[0] === o3Sec) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div class="o3-secili"><b id="o3Ad">' + esc(ad) + '</b><span id="o3Nasil">' + esc(o3Nasil(o3Sec)) + '</span><button class="metin-btn kucuk-metin" data-act="o3-gir">Bu ölçüyü gir</button></div>';
  }
  // ön görünüşte ölçü yerleri (3B açılamazsa görünür); etikete dokununca o ölçünün kutusuna gider
  function olcuSema() {
    const S1 = [ // [anahtar, ad, y, x1, x2, yan (s/sağ), etiket y]
      ['boyun', 'Boyun', 74, 160, 180, 'r'], ['omuz', 'Omuz', 94, 104, 236, 'l'], ['gogus', 'Göğüs', 124, 116, 224, 'r'], ['sag_kol', 'Pazu', 142, 84, 104, 'l'],
      ['bel', 'Bel', 170, 134, 206, 'l'], ['karin', 'Karın', 192, 131, 209, 'r'], ['sag_onkol', 'Ön kol', 208, 80, 98, 'l'], ['kalca', 'Kalça', 228, 124, 216, 'r'],
      ['sag_uyluk', 'Uyluk', 284, 128, 166, 'l'], ['sag_baldir', 'Baldır', 352, 182, 210, 'r']];
    const govde = '<g class="sema-govde"><circle cx="170" cy="38" r="24"/><rect x="159" y="58" width="22" height="24" rx="8"/>' +
      '<path d="M112 86 Q170 74 228 86 Q238 90 236 104 L226 150 Q210 170 207 178 Q216 206 218 232 L214 250 L126 250 L122 232 Q124 206 133 178 Q130 170 114 150 L104 104 Q102 90 112 86Z"/>' +
      '<path d="M104 92 Q88 98 86 124 L82 170 Q78 200 78 236 Q80 248 90 246 Q98 236 98 206 L104 164 L110 124Z"/><path d="M236 92 Q252 98 254 124 L258 170 Q262 200 262 236 Q260 248 250 246 Q242 236 242 206 L236 164 L230 124Z"/>' +
      '<path d="M126 244 L168 244 L166 330 Q164 380 162 414 Q160 426 148 426 Q140 422 142 410 Q138 360 134 330 Q126 290 126 244Z"/><path d="M214 244 L172 244 L174 330 Q176 380 178 414 Q180 426 192 426 Q200 422 198 410 Q202 360 206 330 Q214 290 214 244Z"/></g>';
    const cizgi = S1.map((x) => { const [k, ad, y, a, b, yan] = x; const tx = yan === 'l' ? 70 : 270; const ux = yan === 'l' ? a : b;
      return '<g class="sema-olcu" data-act="olcu-odak" data-k="' + k + '" role="button" tabindex="0" aria-label="' + ad + ' ölçüsünün kutusuna git"><ellipse cx="' + (a + b) / 2 + '" cy="' + y + '" rx="' + (b - a) / 2 + '" ry="3.2"/><line x1="' + ux + '" y1="' + y + '" x2="' + (yan === 'l' ? tx + 4 : tx - 4) + '" y2="' + y + '"/><text x="' + tx + '" y="' + (y + 4) + '" text-anchor="' + (yan === 'l' ? 'end' : 'start') + '">' + ad + '</text></g>'; }).join('');
    return '<svg class="olcu-sema" viewBox="0 0 340 440" role="img" aria-label="Önden insan şeması: boyun, omuz, göğüs, pazu, bel, karın, ön kol, kalça, uyluk ve baldır ölçülerinin yeri">' + govde + cizgi + '</svg>';
  }
  function ekranOlcu() {
    if (!S.profil) return ekranKarsilama();
    const l = (S.olcu || []).slice().sort((a, b) => (a.tarih < b.tarih ? -1 : 1));
    const son = l[l.length - 1];
    const ilkOf = (k) => l.find((x) => x[k] != null);
    const sonOf = (k) => { for (let i = l.length - 1; i >= 0; i--) if (l[i][k] != null) return l[i]; return null; };
    const deger = (k) => { const x = sonOf(k); return x ? x[k] : null; };
    const fark = (k) => { const a = ilkOf(k); const z = sonOf(k); if (!a || !z || a === z) return ''; const son = z; const d = son[k] - a[k]; return '<span class="olcu-fark ' + (d < 0 ? 'eksi' : d > 0 ? 'arti' : '') + '">' + (d > 0 ? '+' : '') + sayi(d, 1) + '</span>'; };
    const tarihOf = (a) => { const d = new Date(a.slice(0, 10)); return d.getDate() + ' ' + AY[d.getMonth()] + ' ' + d.getFullYear(); };
    const birim = (k) => (k === 'yag' ? ' %' : ' cm');
    const kutu = (k, ad) => '<div><span class="ik">' + ad + '</span><b class="num">' + sayi(deger(k), 1) + '<small>' + birim(k) + '</small></b>' + fark(k) + '</div>';
    const ozet = son ? OLCU_GRUP.map((g) => {
      const satir = g[1].map((o) => {
        if (o[2]) { // sağ/sol çifti
          const sg = deger(o[0]), sl = deger(o[2]); if (sg == null && sl == null) return '';
          const fk = sg != null && sl != null ? Math.abs(sg - sl) : null;
          return '<div class="olcu-cift"><span class="k">' + o[1] + '</span><div class="olcu-izgara">' + (sg != null ? kutu(o[0], 'Sağ') : '') + (sl != null ? kutu(o[2], 'Sol') : '') + '</div>' + (fk != null ? '<span class="ik num">Sağ–sol farkı ' + sayi(fk, 1) + ' cm' + (fk >= 1.5 ? ' · zayıf tarafa tek taraflı hareket eklemeyi düşün' : '') + '</span>' : '') + '</div>';
        }
        return deger(o[0]) != null ? kutu(o[0], o[1]) : '';
      }).filter(Boolean);
      if (!satir.length) return '';
      return '<div class="olcu-grup"><span class="k">' + g[0] + '</span><div class="olcu-izgara">' + satir.filter((x) => x.indexOf('olcu-cift') < 0).join('') + '</div>' + satir.filter((x) => x.indexOf('olcu-cift') >= 0).join('') + '</div>';
    }).join('') : '';
    const girdi = (k, ad) => '<label class="mini"><span>' + ad + '</span><input id="olcu_' + k + '" name="' + k + '" inputmode="decimal" placeholder="' + (deger(k) != null ? sayi(deger(k), 1) : '—') + '"></label>';
    const eski = son && OLCU_ESKI.some((o) => son[o[0]] != null) ? '<span class="ik">Eski kayıtların: ' + OLCU_ESKI.filter((o) => son[o[0]] != null).map((o) => o[1] + ' ' + sayi(son[o[0]], 1) + ' cm').join(' · ') + '</span>' : '';
    return ust(geri('#/ilerleme'), '<span class="alt">Vücut</span>') +
      '<h1 class="baslik">Ölçüler<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      (son ? '<div class="t genis"><div class="satir"><span class="k">Son ölçüm · ' + esc(tarihOf(son.tarih)) + '</span>' + (l.length > 1 ? '<span class="ik">ilk ölçüme göre</span>' : '') + '</div>' + ozet + eski + '</div>' : '') +
      yagKart(deger) +
      (l.length > 1 ? olcuGecmis(l) : '') +
      '<div class="t genis olcu-nereden"><span class="k">Nereden ölçülür</span>' + olcuSema3() + '<details class="olcu-nasil"><summary>Hepsi bir arada</summary><ul class="olcu-nasil-liste">' + OLCU_NASIL.map((x) => '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>').join('') + '</ul></details><span class="ik">Mezurayı sıkmadan, cilde düz değecek şekilde sar. Hep aynı yerden, aynı saatte ölç.</span></div>' +
      '<form data-form="olcu" class="t genis" novalidate style="gap:12px"><span class="k">Bugünkü ölçülerin · cm</span>' +
      '<fieldset class="olcu-fs"><legend>Genel</legend><div class="olcu-form"><label class="mini"><span>Boy · cm</span><input value="' + esc(S.profil.boy || '') + '" disabled aria-describedby="olcuBoyNot"></label><label class="mini"><span>Kilo · kg</span><input name="olcu_kilo" inputmode="decimal" placeholder="' + ((S.kilo || []).length ? sayi(S.kilo[S.kilo.length - 1].kg, 1) : '—') + '"></label></div><span class="ik" id="olcuBoyNot">Boyu profilinden değiştirirsin; kilo yazarsan bugünkü tartın olarak da kaydedilir.</span></fieldset>' +
      OLCU_GRUP.map((g) => '<fieldset class="olcu-fs"><legend>' + g[0] + '</legend><div class="olcu-form' + (g[1].some((o) => o[2]) ? ' cift' : '') + '">' + g[1].map((o) => o[2] ? girdi(o[0], o[1] + ' · sağ') + girdi(o[2], o[1] + ' · sol') : girdi(o[0], o[1] + (o[0] === 'yag' ? ', %' : ''))).join('') + '</div></fieldset>').join('') +
      '<span class="ik">Hepsini girmen gerekmez; ölçtüklerini yaz. Sabah, aç karnına ve hep aynı yerden ölç.</span><button class="btn siyah" type="submit">Kaydet</button></form>' +
      '</div>';
  }
  function olcuGecmis(l) {
    const anahtar = OLCU_HEPSI.filter((o) => l.filter((x) => x[o[0]] != null).length >= 2);
    if (!anahtar.length) return '';
    const sec = anahtar.find((o) => o[0] === olcuSec) || anahtar[0];
    const nok = l.filter((x) => x[sec[0]] != null).slice(-12);
    const deg = nok.map((x) => x[sec[0]]); const mn = Math.min.apply(null, deg), mx = Math.max.apply(null, deg); const ar = mx - mn || 1;
    const W = 320, H = 110;
    const pts = nok.map((x, i) => [12 + (i * (W - 24)) / Math.max(1, nok.length - 1), 14 + (H - 34) * (1 - (x[sec[0]] - mn) / ar)]);
    return '<div class="t genis"><div class="satir"><span class="k">Gelişim</span><span class="ik num">' + nok.length + ' ölçüm</span></div>' +
      '<div class="yatay olcu-sec">' + anahtar.map((o) => '<button class="hap" data-act="olcu-sec" data-deger="' + o[0] + '" aria-pressed="' + (o[0] === sec[0]) + '">' + o[1] + '</button>').join('') + '</div>' +
      '<svg class="olcu-grafik" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(sec[1]) + ' gelişimi"><polyline points="' + pts.map((p) => p.join(',')).join(' ') + '"/>' + pts.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === pts.length - 1 ? 4.5 : 3) + '"/>').join('') +
      '<text x="12" y="' + (H - 4) + '">' + sayi(deg[0], 1) + '</text><text x="' + (W - 12) + '" y="' + (H - 4) + '" text-anchor="end">' + sayi(deg[deg.length - 1], 1) + (sec[0] === 'yag' ? ' %' : ' cm') + '</text></svg></div>';
  }
  let olcuSec = 'bel';

  /* ---------- sıralama ---------- */
  let sira = { donem: 'hafta', olcut: 'hacim', veri: null, yuk: false };
  function haftaAyOzet() {
    const bas = new Date(); bas.setDate(bas.getDate() - haftaGunu()); const hb = tarihKey(bas); const ay = tarihKey().slice(0, 7);
    const t = (f) => Object.keys(S.gunluk).filter(f).map((k) => S.gunluk[k].antrenman).filter(Boolean).reduce((a, x) => ({ hacim: a.hacim + (x.hacim || 0), set: a.set + (x.set || 0), antr: a.antr + 1 }), { hacim: 0, set: 0, antr: 0 });
    return { hafta: t((k) => k >= hb), ay: t((k) => k.indexOf(ay) === 0) };
  }
  async function skorGonder() { if (!hesap) return; try { await tistek('siralama/skor', 'POST', haftaAyOzet()); } catch (e) { /* yok */ } }
  async function siraYukle() {
    sira.yuk = true;
    try { const r = await tistek('siralama?donem=' + sira.donem + '&olcut=' + sira.olcut); sira.veri = r.ok ? r.j : { hata: r.j.hata || 'Yüklenemedi.' }; } catch (e) { sira.veri = { hata: 'Bağlantı kurulamadı.' }; }
    sira.yuk = false; if (location.hash.indexOf('#/siralama') === 0) render();
  }
  function ekranSiralama() {
    if (!S.profil) return ekranKarsilama();
    if (!hesap) return ust(geri('#/ilerleme')) + '<h1 class="baslik">Sıralama<span class="nokta">.</span></h1><div class="t"><span>Sıralamayı görmek için giriş yap.</span></div>';
    if (!sira.veri && !sira.yuk) siraYukle();
    const V = sira.veri; const ben = haftaAyOzet()[sira.donem];
    const OLC = [['hacim', 'Hacim'], ['set', 'Set'], ['antr', 'Antrenman']];
    const deg = (x) => sira.olcut === 'hacim' ? sayi(x.hacim) + ' kg' : sira.olcut === 'set' ? (+x.set || 0) + ' set' : x.antr + ' antrenman';
    const govde = !V ? iskelet(3) : V.hata ? '<p class="ik" style="padding:12px 4px">' + esc(V.hata) + '</p>' :
      (V.liste.length ? '<div class="liste sira-liste">' + V.liste.map((x) => '<div class="' + (x.ben ? 'ben' : '') + '"><span class="sira-no num' + (x.sira <= 3 ? ' ust' + x.sira : '') + '">' + x.sira + '</span>' + avatar(x.ad, x.fid, x.fv, 'kucuk') + '<div class="ad"><b>' + (x.kid ? '<a class="kisi-bag" href="#/kisi/' + encodeURIComponent(x.kid) + '">' + esc(x.ad) + isimEk(x) + '</a>' : esc(x.ad) + isimEk(x)) + (x.ben ? ' · sen' : '') + '</b><span class="ik num">' + [sayi(x.hacim) + ' kg', (+x.set || 0) + ' set', x.antr + ' antrenman'].join(' · ') + '</span></div><b class="num">' + deg(x) + '</b></div>').join('') + '</div>' : '<p class="ik" style="padding:12px 4px">' + (sira.donem === 'hafta' ? 'Bu hafta' : 'Bu ay') + ' henüz kimse sıralamada değil. İlk sen ol.</p>');
    return ust(geri('#/ilerleme'), '<span class="alt">Bütün üyeler</span>') +
      '<h1 class="baslik">Sıralama<span class="nokta">.</span></h1>' +
      '<div class="izgara">' +
      (V && !V.hata && !V.katildi ? '<div class="t kobalt genis" style="gap:8px"><span class="k">Katılmak senin elinde</span><b style="font-size:20px;line-height:1.25">Sıralamada görünmek ister misin?</b><span style="opacity:.9;line-height:1.45">Katılırsan adın ve soyadının baş harfi (ör. ' + esc(gorunenAd()) + ') ile haftalık ve aylık hacmin, set ve antrenman sayın diğer üyelere görünür. İstediğin zaman çıkabilirsin.</span><button class="btn" data-act="sira-katil" data-acik="1" style="background:#fff;color:var(--kobalt);align-self:flex-start">Sıralamaya katıl</button></div>' : '') +
      '<div class="t h130"><span class="k">' + (sira.donem === 'hafta' ? 'Bu haftan' : 'Bu ayın') + '</span><span class="orta num">' + sayi(ben.hacim) + '<span class="ik" style="color:inherit"> kg</span></span><span class="k num">' + ben.set + ' set · ' + ben.antr + ' antrenman</span></div>' +
      '<div class="t koyu h130"><span class="k">Sıran</span><span class="orta num">' + (V && V.benim ? V.benim.sira + '<span style="font-size:17px;color:var(--koyu-ikincil)"> / ' + V.toplam + '</span>' : '—') + '</span><span class="k" style="color:var(--koyu-ikincil)">' + (V && V.katildi ? (V.benim ? OLC.find((o) => o[0] === sira.olcut)[1].toLocaleLowerCase('tr') + ' sıralaması' : 'antrenman bitirince görünürsün') : 'katılmadın') + '</span></div>' +
      '<div class="yatay genis" role="group" aria-label="Dönem">' + [['hafta', 'Bu hafta'], ['ay', 'Bu ay']].map((d) => '<button class="hap" data-act="sira-sec" data-tur="donem" data-deger="' + d[0] + '" aria-pressed="' + (sira.donem === d[0]) + '">' + d[1] + '</button>').join('') + '</div>' +
      '<div class="yatay genis sira-olcut" role="group" aria-label="Ölçüt">' + OLC.map((o) => '<button class="hap" data-act="sira-sec" data-tur="olcut" data-deger="' + o[0] + '" aria-pressed="' + (sira.olcut === o[0]) + '">' + o[1] + '</button>').join('') + '</div>' +
      '<div class="t genis" style="padding:6px 16px">' + govde + '</div>' +
      (V && V.katildi ? '<button class="metin-btn genis" data-act="sira-katil" data-acik="0" style="color:var(--ikincil)">Sıralamadan çık</button>' : '') +
      '<p class="not genis">Hafta pazartesi başlar. Hacim = kilo × tekrar (ısınma setleri hariç). Ağır kaldıranlar hacimde öne geçer; set ve antrenman sekmeleri herkese eşit şans verir.</p>' +
      '</div>';
  }
  const gorunenAd = () => { const p = String((hesap && hesap.ad) || '').trim().split(/\s+/); return p.length > 1 ? p[0] + ' ' + p[p.length - 1][0].toLocaleUpperCase('tr') + '.' : p[0] || 'Ad S.'; };

  /* ---------- aylık rapor ---------- */
  /* ---------- İstatistik: bu hafta · bu ay · yıl başından · en baştan; önceki dönemle karşılaştırma ---------- */
  let istDonem = 'ay';
  const IST_DONEM = [['hafta', 'Bu hafta'], ['ay', 'Bu ay'], ['yil', 'Yıl başından'], ['tum', 'En baştan']];
  function istAralik(d) {
    const bugun = tarihKey(); const n = new Date();
    if (d === 'hafta') { const b = haftaBasi(); const o = new Date(b); o.setDate(o.getDate() - 7); const os = new Date(o); os.setDate(os.getDate() + haftaGunu()); return { bas: tarihKey(b), son: bugun, obas: tarihKey(o), oson: tarihKey(os), once: haftaGunu() === 6 ? 'geçen hafta' : 'geçen hafta aynı günde' }; }
    if (d === 'ay') { const b = new Date(n.getFullYear(), n.getMonth(), 1); const o = new Date(n.getFullYear(), n.getMonth() - 1, 1); const oAySon = new Date(n.getFullYear(), n.getMonth(), 0).getDate(); const os = new Date(n.getFullYear(), n.getMonth() - 1, Math.min(n.getDate(), oAySon)); return { bas: tarihKey(b), son: bugun, obas: tarihKey(o), oson: tarihKey(os), once: 'geçen ay aynı günde' }; }
    if (d === 'yil') { const b = new Date(n.getFullYear(), 0, 1); const o = new Date(n.getFullYear() - 1, 0, 1); const os = new Date(n.getFullYear() - 1, n.getMonth(), n.getDate()); return { bas: tarihKey(b), son: bugun, obas: tarihKey(o), oson: tarihKey(os), once: 'geçen yılın aynı dönemi' }; }
    return { bas: '0000-00-00', son: bugun };
  }
  function istOzet(bas, son) {
    const k = Object.keys(S.gunluk).filter((x) => x >= bas && x <= son);
    const a = k.filter((x) => S.gunluk[x].antrenman).map((x) => S.gunluk[x].antrenman);
    const og = k.filter((x) => (S.gunluk[x].ogun || []).length).map((x) => toplam(S.gunluk[x].ogun));
    return { gun: a.length, set: a.reduce((t, x) => t + (x.set || 0), 0), hacim: a.reduce((t, x) => t + (x.hacim || 0), 0), dk: a.reduce((t, x) => t + (x.dk || 0), 0),
      kcal: og.length ? og.reduce((t, x) => t + x.k, 0) / og.length : 0, pro: og.length ? og.reduce((t, x) => t + x.p, 0) / og.length : 0, ogGun: og.length, hedefGun: og.filter((x) => hedefTamam(x.k, S.hedef.kcal)).length };
  }
  function istFark(simdi, once, birim, ters) {
    if (once == null || (!simdi && !once)) return '';
    const f = simdi - once; if (Math.abs(f) < 0.05) return '<span class="ist-fark">aynı</span>';
    const iyi = ters ? f < 0 : f > 0;
    return '<span class="ist-fark ' + (iyi ? 'art' : 'az') + '">' + (f > 0 ? IST_OK + '<span class="gizli">arttı: </span>' : IST_OK.replace('ist-ok', 'ist-ok asagi') + '<span class="gizli">azaldı: </span>') + sayi(Math.abs(f), Math.abs(f) < 10 && f % 1 ? 1 : 0) + (birim || '') + '</span>';
  }
  function ekranIstatistik() {
    if (!S.profil) return ekranKarsilama();
    const r = istAralik(istDonem); const o = istOzet(r.bas, r.son); const on = r.obas ? istOzet(r.obas, r.oson) : null;
    // kas grupları: dönemdeki set (çok eklemlide ikincil kas yarım sayılır)
    const kas = istKas(r.bas, r.son);
    // kaldırdığın kilolar: dönemde en az 2 kez yapılan hareketlerde ilk → son (tahmini 1 tekrar)
    const kald = Object.keys(S.hgec || {}).map((id) => { const l = (S.hgec[id] || []).filter((z) => z.t >= r.bas && z.t <= r.son && (z.e1 || z.kg) > 0); if (l.length < 2 || !D.HAREKET[id]) return null;
      const a = l[0].e1 || l[0].kg, b = l[l.length - 1].e1 || l[l.length - 1].kg; return { id, ad: D.HAREKET[id].ad, a, b, f: Math.round((b - a) * 10) / 10, n: l.length, kg: l[l.length - 1].kg, tk: l[l.length - 1].tk }; }).filter(Boolean).sort((x, y) => y.n - x.n).slice(0, 8);
    const kl = (S.kilo || []).filter((x) => x.tarih >= r.bas && x.tarih <= r.son);
    const kutu = (k, deger, alt, ek) => '<div class="t ist-kutu' + (ek || '') + '"><span class="k">' + k + '</span><b class="ist-sayi num">' + deger + '</b><span class="ik num">' + alt + '</span></div>';
    return ust(geri('#/ilerleme'), '<span class="alt">İlerleme</span>') + '<h1 class="baslik">İstatistik<span class="nokta">.</span></h1>' +
      '<div class="yatay" role="tablist" aria-label="Dönem">' + IST_DONEM.map((d) => '<button class="hap" role="tab" data-act="ist-donem" data-d="' + d[0] + '" aria-pressed="' + (istDonem === d[0]) + '">' + d[1] + '</button>').join('') + '</div>' +
      '<div class="izgara">' +
      kutu('Antrenman', o.gun + '<small> gün</small>', on ? istFark(o.gun, on.gun, ' gün') + ' <span>' + r.once + ' ' + on.gun + '</span>' : sayi(o.dk / 60, 1) + ' saat', ' kobalt') +
      kutu('Toplam set', sayi(o.set), on ? istFark(o.set, on.set, '') : (o.gun ? 'antrenman başı ' + Math.round(o.set / o.gun) : '')) +
      kutu('Kaldırılan', (o.hacim >= 10000 ? sayi(o.hacim / 1000, 1) + '<small> ton</small>' : sayi(o.hacim) + '<small> kg</small>'), on ? istFark(o.hacim / 1000, on.hacim / 1000, ' ton') : 'toplam hacim') +
      kutu('Süre', sayi(o.dk / 60, 1) + '<small> saat</small>', o.gun ? 'ortalama ' + Math.round(o.dk / o.gun) + ' dk' : '—') +
      '<div class="t genis"><div class="satir"><span class="k">Vücut ağırlığı</span><span class="k num">' + kl.length + ' tartı</span></div>' +
        (kl.length >= 2 ? '<div class="ist-kilo"><b class="num">' + sayi(kl[0].kg, 1) + ' → ' + sayi(kl[kl.length - 1].kg, 1) + ' kg</b>' + istFark(kl[kl.length - 1].kg, kl[0].kg, ' kg', S.profil.hedef === 'yag') + '</div>' + istCizgi(kl.map((x) => x.kg))
          : '<span class="ik">' + (kl.length ? sayi(kl[0].kg, 1) + ' kg · bir tartı daha, çizgin başlasın.' : 'Bu dönemde tartı yok. Haftada bir tartılman yeter.') + '</span>') + '</div>' +
      '<div class="t genis"><div class="satir"><span class="k">Kaldırdığın kilolar</span><span class="k">tahmini 1 tekrar</span></div>' +
        (kald.length ? '<div class="ist-liste">' + kald.map((x) => '<a class="ist-satir" href="#/hareket/' + encodeURIComponent(x.id) + '"><span class="ist-ad"><b>' + esc(x.ad) + '</b><span class="ik num">' + x.n + ' antrenman · son ' + sayi(x.kg, 1) + ' kg × ' + (x.tk || '') + '</span></span><span class="ist-sag num"><span class="ist-deger">' + sayi(x.b, 1) + ' kg</span>' + istFark(x.b, x.a, ' kg') + '</span></a>').join('') + '</div>'
          : '<span class="ik">Bir hareketi bu dönemde iki kez kaydedince artışı ya da düşüşü burada görürsün.</span>') + '</div>' +
      istKasKutu(kas, 'Bu dönemde') +
      '<div class="t genis"><div class="satir"><span class="k b-baslik">' + bIk('catal') + 'Beslenme</span><span class="k num">' + o.ogGun + ' gün kayıt</span></div>' +
        (o.ogGun ? '<div class="ist-bes num"><div><b>' + sayi(o.kcal) + '</b><span>ort. kcal' + (on && on.ogGun ? ' · ' + r.once + ' ' + sayi(on.kcal) : '') + '</span></div><div><b>' + sayi(o.pro) + ' g</b><span>ort. protein · hedef ' + S.hedef.protein + '</span></div><div><b>' + o.hedefGun + '</b><span>gün hedefte</span></div></div>'
          : '<span class="ik">Öğünlerini yazdıkça ortalamaların burada çıkar.</span>') + '</div>' +
      '<a class="t genis mn-satir-t" href="#/rapor"><span class="yigin"><span class="k">Aylık rapor</span><b>' + AY[new Date().getMonth()] + ' özeti ve notlarına göre öneriler</b></span>' + IK.ok + '</a>' +
      '</div>';
  }
  function istKas(bas, son) {
    const kas = {}; Object.keys(S.hgec || {}).forEach((id) => { const h = K.HAREKET[id]; if (!h || h.tip === 'k' || h.tip === 'p') return;
      (S.hgec[id] || []).filter((z) => z.t >= bas && z.t <= son).forEach((z) => { KAS_GRUBU.forEach((g) => { if (g[1].some((m) => h.birincil.indexOf(m) >= 0)) kas[g[0]] = (kas[g[0]] || 0) + z.s; else if (g[1].some((m) => (h.ikincil || []).indexOf(m) >= 0)) kas[g[0]] = (kas[g[0]] || 0) + z.s * 0.5; }); }); });
    return kas;
  }
  function istKasKutu(kas, donemAd) {
    const mx = Math.max.apply(null, [1].concat(Object.keys(kas).map((k) => kas[k])));
    return '<div class="t genis"><div class="satir"><span class="k">Kas gruplarına düşen set</span><span class="k num">' + sayi(Object.keys(kas).reduce((t, k) => t + kas[k], 0)) + ' set</span></div><div class="ist-kas">' +
      KAS_GRUBU.map((g) => { const v = Math.round(kas[g[0]] || 0); return '<div class="ist-kas-s"><span>' + g[0] + '</span><i><b style="--w:' + Math.round((v / mx) * 100) + '%"></b></i><span class="num">' + v + '</span></div>'; }).join('') + '</div>' +
      (Object.keys(kas).length ? '<span class="ik">' + (() => { const az = KAS_GRUBU.filter((g) => !(kas[g[0]] >= 1)).map((g) => g[0].toLocaleLowerCase('tr')); return az.length ? donemAd + ' hiç çalışmadığın: ' + az.join(', ') + '.' : 'Bütün kas grupların çalıştı.'; })() + '</span>' : '') + '</div>';
  }
  function istCizgi(v) {
    if (v.length < 2) return ''; const W = 320, H = 70, P = 6; const mn = Math.min.apply(null, v), mx = Math.max.apply(null, v); const ar = Math.max(0.5, mx - mn);
    const nk = v.map((x, i) => [P + (i * (W - 2 * P)) / (v.length - 1), H - P - ((x - mn) / ar) * (H - 2 * P)]);
    return '<svg class="ist-cizgi" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + nk.map((n, i) => (i ? 'L' : 'M') + n[0].toFixed(1) + ' ' + n[1].toFixed(1)).join(' ') + '"/><circle cx="' + nk[nk.length - 1][0].toFixed(1) + '" cy="' + nk[nk.length - 1][1].toFixed(1) + '" r="4"/></svg>';
  }
  let raporAy = 0; // 0 bu ay, 1 geçen ay…
  function ekranRapor() {
    if (!S.profil) return ekranKarsilama();
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - raporAy);
    const onek = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    const ayAd = AY[d.getMonth()] + ' ' + d.getFullYear();
    const gunler = Object.keys(S.gunluk).filter((k) => k.indexOf(onek) === 0).sort();
    const antr = gunler.filter((k) => S.gunluk[k].antrenman).map((k) => S.gunluk[k].antrenman);
    const set = antr.reduce((a, x) => a + x.set, 0), hacim = antr.reduce((a, x) => a + x.hacim, 0), dk = antr.reduce((a, x) => a + x.dk, 0);
    const ogunGun = gunler.filter((k) => S.gunluk[k].ogun.length);
    const kcal = ogunGun.map((k) => toplam(S.gunluk[k].ogun));
    const ortK = kcal.length ? kcal.reduce((a, x) => a + x.k, 0) / kcal.length : 0, ortP = kcal.length ? kcal.reduce((a, x) => a + x.p, 0) / kcal.length : 0;
    const uyum = kcal.filter((x) => Math.abs(x.k - S.hedef.kcal) <= S.hedef.kcal * 0.1).length;
    const su = gunler.map((k) => S.gunluk[k].su || 0).filter((x) => x > 0);
    const kilo = S.kilo.filter((x) => x.tarih.indexOf(onek) === 0);
    const ayAdKucuk = AY[d.getMonth()];
    const rekor = Object.keys(S.rekor).filter((h) => (S.rekor[h].tarih || '').split(' ')[1] === ayAdKucuk);
    const olc = (S.olcu || []).filter((x) => x.tarih.indexOf(onek) === 0);
    const haftaGunSay = [0, 0, 0, 0, 0, 0, 0]; gunler.filter((k) => S.gunluk[k].antrenman).forEach((k) => { haftaGunSay[haftaGunu(new Date(k))]++; });
    const enGun = Math.max.apply(null, haftaGunSay) ? GUN_AD[haftaGunSay.indexOf(Math.max.apply(null, haftaGunSay))] : '—';
    return ust(geri('#/ilerleme'), '<span class="alt">Aylık rapor</span>') +
      '<h1 class="baslik">' + ayAd + '<span class="nokta">.</span></h1>' +
      '<div class="yatay">' + [0, 1, 2].map((i) => { const x = new Date(); x.setDate(1); x.setMonth(x.getMonth() - i); return '<button class="hap" data-act="rapor-ay" data-deger="' + i + '" aria-pressed="' + (raporAy === i) + '">' + AY[x.getMonth()] + '</button>'; }).join('') + '</div>' +
      '<div class="izgara">' +
      '<div class="t kobalt h150"><span class="k">Antrenman</span><span class="buyuk num">' + antr.length + '</span><span class="k">en çok ' + esc(enGun) + '</span></div>' +
      '<div class="t koyu h150"><span class="k">Toplam</span><span class="orta num">' + sayi(set) + ' set</span><span class="ik num">' + sayi(hacim) + ' kg · ' + sayi(dk) + ' dk</span></div>' +
      '<div class="t h150"><span class="k">Ortalama kalori</span><span class="orta num">' + (kcal.length ? sayi(ortK) : '—') + '</span><span class="k">' + kcal.length + ' gün kayıt · ' + uyum + ' gün hedefte</span></div>' +
      '<div class="t h150"><span class="k">Ortalama protein</span><span class="orta num">' + (kcal.length ? sayi(ortP) + '<span class="ik"> g</span>' : '—') + '</span><span class="ik">hedef ' + S.hedef.protein + ' g' + (su.length ? ' · su ort. ' + sayi(su.reduce((a, b) => a + b, 0) / su.length / 1000, 1) + ' L' : '') + '</span></div>' +
      '<div class="t genis"><span class="k">Kilo</span><span class="orta num">' + (kilo.length >= 2 ? sayi(kilo[0].kg, 1) + ' → ' + sayi(kilo[kilo.length - 1].kg, 1) + ' kg <span style="color:var(--kobalt-yazi)">(' + (kilo[kilo.length - 1].kg - kilo[0].kg >= 0 ? '+' : '') + sayi(kilo[kilo.length - 1].kg - kilo[0].kg, 1) + ')</span>' : kilo.length ? sayi(kilo[0].kg, 1) + ' kg' : '—') + '</span>' +
      (olc.length >= 2 && olc[0].bel != null && olc[olc.length - 1].bel != null ? '<span class="ik">Bel ' + sayi(olc[0].bel, 1) + ' → ' + sayi(olc[olc.length - 1].bel, 1) + ' cm</span>' : '') + '</div>' +
      (() => { const h = antr.filter((a) => a.fb); if (!h.length) return ''; const z = h.filter((a) => a.fb.zor); const ort = z.length ? z.reduce((x, a) => x + a.fb.zor, 0) / z.length : 0; const iyi = {}; h.forEach((a) => a.fb.iyi.forEach((g) => { iyi[g] = (iyi[g] || 0) + 1; }));
        const enIyi = Object.keys(iyi).sort((a, b) => iyi[b] - iyi[a]).slice(0, 3);
        return '<div class="t genis"><span class="k">Antrenman notların · ' + h.length + ' antrenman</span><span style="font-weight:700">' + (ort ? 'Ortalama zorluk: ' + ZORLUK[Math.round(ort) - 1].toLocaleLowerCase('tr') : 'Zorluk işaretlenmemiş') + (enIyi.length ? ' · en iyi hissettiğin: ' + enIyi.join(', ') : '') + '</span></div>'; })() +
      istKasKutu(istKas(onek + '-01', onek + '-31'), 'Bu ay') +
      hisOneriKutu(31) +
      '<div class="t genis" style="padding:12px 16px 4px"><span class="k">Bu ayın rekorları · ' + rekor.length + '</span><div class="liste">' + (rekor.length ? rekor.map((h) => '<div><div class="ad"><b>' + esc(D.HAREKET[h].ad) + '</b><span class="ik">' + esc(S.rekor[h].tarih) + '</span></div><span class="num" style="font-weight:800">' + sayi(S.rekor[h].kg, 1) + ' kg × ' + S.rekor[h].tekrar + '</span></div>').join('') : '<div><span class="ik">Bu ay rekor yok. Bir sonraki ay senin.</span></div>') + '</div></div>' +
      '</div>';
  }

  /* haftalık iş kartı: 1080×1920, siyah sahne. Beden değil emek: gün, set, süre. */
  function haftaKarti() {
    const W = 1080, H = 1920; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const F = getComputedStyle(document.body).fontFamily;
    const haftaBas = haftaBasi(); const hb = tarihKey(haftaBas);
    const gunler = Object.keys(S.gunluk).filter((k) => k >= hb).sort();
    const antr = gunler.filter((k) => S.gunluk[k].antrenman).map((k) => S.gunluk[k].antrenman);
    const set = antr.reduce((a, y) => a + y.set, 0), dk = antr.reduce((a, y) => a + y.dk, 0);
    const rekor = Object.keys(S.rekor).filter((h) => { const t = S.rekor[h].tarih; return gunler.some((k) => new Date(k).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) === t); }).length;
    const yaz = (t, X, Y, boyut, kalinlik, renk, ls, hiza) => { x.fillStyle = renk; x.font = kalinlik + ' ' + boyut + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = (ls || 0) + 'px'; x.textAlign = hiza || 'left'; x.fillText(t, X, Y); x.textAlign = 'left'; return x.measureText(t).width; };
    // zemin: siyah, ortada çok hafif kobalt ışık
    x.fillStyle = '#0B0B0D'; x.fillRect(0, 0, W, H);
    const gl = x.createRadialGradient(W * 0.5, 980, 40, W * 0.5, 980, 760); gl.addColorStop(0, 'rgba(46,75,255,.20)'); gl.addColorStop(1, 'rgba(46,75,255,0)'); x.fillStyle = gl; x.fillRect(0, 0, W, H);
    const bitis = new Date(haftaBas); bitis.setDate(bitis.getDate() + 6);
    yaz(haftaBas.getDate() + ' ' + AY[haftaBas.getMonth()] + ' – ' + bitis.getDate() + ' ' + AY[bitis.getMonth()], 90, 170, 36, 700, '#8B8A92', 1);
    // başlık
    if (antr.length) { yaz('Kimse', 90, 360, 150, 900, '#F3F1EC', -7); const w2 = yaz('izlemedi', 90, 500, 150, 900, '#F3F1EC', -7); yaz('.', 90 + w2 + 4, 500, 150, 900, '#4A63FF', 0); }
    else { yaz('Her şey bir', 90, 360, 130, 900, '#F3F1EC', -6); const w2 = yaz('setle başlar', 90, 490, 130, 900, '#F3F1EC', -6); yaz('.', 90 + w2 + 4, 490, 130, 900, '#4A63FF', 0); }
    // ana sayı: antrenman
    const wN = yaz(String(antr.length), 80, 960, 330, 900, '#FFFFFF', -16);
    yaz('antrenman', 80 + wN + 34, 860, 48, 800, '#F3F1EC', -1);
    const soz = sozDurum(haftaBas); const hedef = soz ? soz.soz : (S.profil ? S.profil.gun : 0);
    if (hedef) yaz((soz ? 'plan: ' : 'hedef: ') + hedef + ' gün', 80 + wN + 34, 930, 40, 700, '#6E86FF', 0);
    // gün noktaları
    const GH = ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'];
    for (let i = 0; i < 7; i++) {
      const d = new Date(haftaBas); d.setDate(d.getDate() + i); const k = tarihKey(d); const v = !!(S.gunluk[k] && S.gunluk[k].antrenman);
      const cx = 140 + i * 133, cy = 1080;
      x.beginPath(); x.arc(cx, cy, 38, 0, Math.PI * 2);
      if (v) { x.fillStyle = '#2E4BFF'; x.fill(); } else { x.lineWidth = 3; x.strokeStyle = '#2C2C33'; x.stroke(); }
      yaz(GH[i], cx, cy + 112, 32, 700, v ? '#F3F1EC' : '#5A5960', 0, 'center');
    }
    // alt sayılar
    x.fillStyle = '#222228'; x.fillRect(90, 1270, 900, 2);
    const kol = [[sayi(set), 'set'], [String(dk), 'dakika'], [String(rekor), rekor === 1 ? 'rekor' : 'rekor']];
    kol.forEach((k, i) => { const X = 90 + i * 320; yaz(k[0], X, 1410, 110, 900, '#F3F1EC', -5); yaz(k[1], X, 1470, 34, 700, '#8B8A92', 0); });
    // imza: Make the COMEBACK.
    yaz('Make the', 90, 1640, 44, 700, '#B9B6AE', -1);
    const wC = yaz('COMEBACK', 86, 1760, 120, 900, '#F3F1EC', -6); yaz('.', 86 + wC + 2, 1760, 120, 900, '#4A63FF', 0);
    yaz('comeback.com.tr', 90, 1840, 30, 700, '#5A5960', 1);
    return c;
  }

  /* söz kartı: 1080×1920, siyah sahne. Kişinin kendine verdiği haftalık söz; tutulunca tek limon an. */
  function sozKarti() {
    const W = 1080, H = 1920; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const F = getComputedStyle(document.body).fontFamily;
    const bas = haftaBasi(); const d = sozDurum(bas) || { soz: 0, yapilan: 0, gunler: [] };
    const tuttu = d.soz > 0 && d.yapilan >= d.soz;
    const yaz = (t, X, Y, boyut, kalinlik, renk, ls, hiza) => { x.fillStyle = renk; x.font = kalinlik + ' ' + boyut + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = (ls || 0) + 'px'; x.textAlign = hiza || 'left'; x.fillText(t, X, Y); x.textAlign = 'left'; return x.measureText(t).width; };
    x.fillStyle = '#0B0B0D'; x.fillRect(0, 0, W, H);
    const gl = x.createRadialGradient(W * 0.5, 900, 40, W * 0.5, 900, 760); gl.addColorStop(0, 'rgba(46,75,255,.22)'); gl.addColorStop(1, 'rgba(46,75,255,0)'); x.fillStyle = gl; x.fillRect(0, 0, W, H);
    const son = new Date(bas); son.setDate(son.getDate() + 6);
    yaz(bas.getDate() + ' ' + AY[bas.getMonth()] + ' – ' + son.getDate() + ' ' + AY[son.getMonth()], 90, 170, 36, 700, '#8B8A92', 1);
    yaz('Plan', 90, 380, 170, 900, '#F3F1EC', -8);
    const w2 = yaz(tuttu ? 'tamam' : 'hazır', 90, 540, 170, 900, '#F3F1EC', -8); yaz('.', 90 + w2 + 4, 540, 170, 900, tuttu ? '#D9F05A' : '#4A63FF', 0);
    const wN = yaz(String(d.soz), 80, 920, 330, 900, tuttu ? '#D9F05A' : '#FFFFFF', -16);
    yaz('gün', 80 + wN + 34, 820, 56, 800, '#F3F1EC', -1);
    yaz(d.yapilan + ' / ' + d.soz + ' yapıldı', 80 + wN + 34, 900, 40, 700, '#6E86FF', 0);
    const GH = ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'];
    for (let i = 0; i < 7; i++) {
      const g = d.gunler[i] || {}; const cx = 140 + i * 133, cy = 1060;
      x.beginPath(); x.arc(cx, cy, 38, 0, Math.PI * 2);
      if (g.yapildi) { x.fillStyle = '#2E4BFF'; x.fill(); } else if (g.plan) { x.lineWidth = 5; x.strokeStyle = '#2E4BFF'; x.stroke(); } else { x.lineWidth = 3; x.strokeStyle = '#2C2C33'; x.stroke(); }
      yaz(GH[i], cx, cy + 112, 32, 700, g.yapildi || g.plan ? '#F3F1EC' : '#5A5960', 0, 'center');
    }
    x.fillStyle = '#222228'; x.fillRect(90, 1290, 900, 2);
    yaz(tuttu ? 'Kimse izlemedi. Sen yine de geldin.' : 'Kendime söz verdim. Gerisi bende.', 90, 1390, 50, 800, '#F3F1EC', -1);
    yaz('Make the', 90, 1640, 44, 700, '#B9B6AE', -1);
    const wC = yaz('COMEBACK', 86, 1760, 120, 900, '#F3F1EC', -6); yaz('.', 86 + wC + 2, 1760, 120, 900, '#4A63FF', 0);
    yaz('comeback.com.tr', 90, 1840, 30, 700, '#5A5960', 1);
    return c;
  }


  /* ---------- antrenman sonu kartı: 4 tema, 1080×1920 ---------- */
  const BK_TEMA = [['afis', 'Afiş'], ['rakam', 'Rakam'], ['nokta', 'Noktalar'], ['rekor', 'Rekor'], ['hafta', 'Hafta']];
  const bkTema = () => { const t = (S.ayar || {}).kartTema; return BK_TEMA.some((x) => x[0] === t) ? t : 'afis'; };
  let bkOn = { anahtar: '', url: '' };
  function bkKutu(b) {
    const t = bkTema(); setTimeout(bkOnizle, 0);
    return '<div class="t genis bk-kutu"><div class="satir"><span class="k">Antrenman kartın</span><span class="ik">istediğin temayı seç</span></div>' +
      '<div class="haplar bk-tema" role="radiogroup" aria-label="Kart teması">' + BK_TEMA.map((x) => '<button class="hap" role="radio" data-act="bk-tema" data-t="' + x[0] + '" aria-checked="' + (x[0] === t) + '" aria-pressed="' + (x[0] === t) + '">' + x[1] + '</button>').join('') + '</div>' +
      (t === 'afis' ? krRenkSec(krRenk()) : '') +
      '<div class="bk-onizle"><img id="bkImg" alt="Antrenman kartı önizlemesi: ' + esc(b.ad) + ', ' + b.set + ' set"' + (bkOn.anahtar === t + krRenk() + b.tarih + b.set ? ' src="' + bkOn.url + '"' : '') + '></div>' +
      '<button class="btn ana" data-act="bk-paylas">Hikâyede paylaş' + IK.ok + '</button></div>';
  }
  function bkOnizle() {
    const im = document.getElementById('bkImg'); const b = S.sonSeans; if (!im || !b) return; const t = bkTema(); const an = t + krRenk() + b.tarih + b.set;
    if (bkOn.anahtar === an) { if (im.getAttribute('src') !== bkOn.url) im.src = bkOn.url; return; }
    try { const c = bitisKarti(b, t); bkOn = { anahtar: an, url: c.toDataURL('image/jpeg', 0.86) }; im.src = bkOn.url; } catch (e) { /* çizilemedi */ }
  }
  // günün programı: "Bugün çekiş günü" hikâye görseli (1080×1920)
  function gunKarti(g) {
    const W = 1080, H = 1920; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const F = getComputedStyle(document.body).fontFamily; const P = 84;
    const yaz = (t, X, Y, boyut, kal, renk, ls, hiza) => { x.fillStyle = renk; x.font = kal + ' ' + boyut + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = (ls || 0) + 'px'; x.textAlign = hiza || 'left'; x.fillText(t, X, Y); return x.measureText(t).width; };
    const sigdir = (t, boyut, kal, gen) => { let b2 = boyut; x.font = kal + ' ' + b2 + 'px ' + F; while (b2 > 30 && x.measureText(t).width > gen) { b2 -= 4; x.font = kal + ' ' + b2 + 'px ' + F; } return b2; };
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    yaz('COME', P, P + 46, 54, 900, '#F3F1EC', -2); const wl = yaz('BACK', P, P + 92, 54, 900, '#F3F1EC', -2); yaz('.', P + wl + 2, P + 92, 54, 900, '#4A63FF', 0);
    const d = new Date(); yaz(GUN_AD[haftaGunu(d)] + ' · ' + d.getDate() + ' ' + AY[d.getMonth()], W - P, P + 46, 39, 700, '#A3A098', 0, 'right');
    yaz('Bugün', P, 420, 56, 700, '#A3A098');
    const bs = sigdir(g.ad, 150, 900, W - 2 * P); const wa = yaz(g.ad, P - 6, 420 + bs, bs, 900, '#F3F1EC', -6); yaz('.', P + wa, 420 + bs, bs, 900, '#4A63FF', 0);
    const l = g.hareketler.filter((h) => D.HAREKET[h.id]).slice(0, 9); let y = 420 + bs + 150;
    l.forEach((h, i) => { x.beginPath(); x.arc(P + 14, y - 16, 12, 0, Math.PI * 2); x.lineWidth = 3; x.strokeStyle = '#4A63FF'; x.stroke();
      const ad = D.HAREKET[h.id].ad; const fs = sigdir(ad, 54, 800, W - 2 * P - 300); yaz(ad, P + 56, y, fs, 800, '#F3F1EC', -1); yaz((+h.set || 0) + ' × ' + h.tekrar, W - P, y, 46, 700, '#A3A098', 0, 'right'); y += 112; void i; });
    if (g.hareketler.length > 9) yaz('+' + (g.hareketler.length - 9) + ' hareket daha', P + 56, y, 42, 700, '#A3A098');
    yaz('Kimse izlemiyor. Yine de geliyorum.', P, H - P - 10, 44, 600, '#B9B6AE');
    return c;
  }
  function bitisKarti(b, tema) {
    if (tema === 'afis') return bitisAfis(b, krRenk());
    const W = 1080, H = 1920; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const F = getComputedStyle(document.body).fontFamily; const P = 84;
    const yaz = (t, X, Y, boyut, kal, renk, ls, hiza) => { x.fillStyle = renk; x.font = kal + ' ' + boyut + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = (ls || 0) + 'px'; x.textAlign = hiza || 'left'; x.fillText(t, X, Y); return x.measureText(t).width; };
    const sigdir = (t, boyut, kal, gen, ls) => { let b2 = boyut; x.font = kal + ' ' + b2 + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = (ls || 0) + 'px'; while (b2 > 30 && x.measureText(t).width > gen) { b2 -= 4; x.font = kal + ' ' + b2 + 'px ' + F; } return b2; };
    const kisalt = (t, boyut, kal, gen) => { x.font = kal + ' ' + boyut + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = '0px'; if (x.measureText(t).width <= gen) return t; let s2 = t; while (s2.length > 3 && x.measureText(s2 + '…').width > gen) s2 = s2.slice(0, -1); return s2.trim() + '…'; };
    const logo = (X, Y, yazi, nokta) => { yaz('COME', X, Y, 54, 900, yazi, -2); const w = yaz('BACK', X, Y + 46, 54, 900, yazi, -2); yaz('.', X + w + 2, Y + 46, 54, 900, nokta, 0); };
    const nokta = (cx, cy, r, dolu, renk, cizgi) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); if (dolu) { x.fillStyle = renk; x.fill(); } else { x.lineWidth = cizgi || 3; x.strokeStyle = renk; x.stroke(); } };
    const tarih = (() => { const d = new Date(b.tarih); return isNaN(d) ? '' : d.getDate() + ' ' + AY[d.getMonth()]; })();
    const kg = sayi(b.hacim); const hk = b.hk || [];
    if (tema === 'rakam') {
      x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
      logo(P, P + 46, '#F3F1EC', '#4A63FF'); yaz(tarih, W - P, P + 40, 39, 700, '#A3A098', 0, 'right');
      yaz(b.ad, P, 720, sigdir(b.ad, 48, 700, W - 2 * P), 700, '#A3A098');
      const wn = yaz(String(b.set), P - 10, 1150, 450, 900, '#F3F1EC', -28);
      yaz('set', P + wn + 24, 1150, 84, 900, '#F3F1EC', -2); yaz('.', P + wn + 24 + x.measureText('set').width + 6, 1150, 84, 900, '#4A63FF', 0);
      x.fillStyle = '#2C2C33'; x.fillRect(P, 1380, W - 2 * P, 3);
      [[String(b.dk), 'dakika'], [String(hk.length || '—'), 'hareket'], [kg, 'kg kaldırdın']].forEach((k, i) => { const X = P + i * 304; yaz(k[0], X, 1500, 78, 900, '#F3F1EC', -3); yaz(k[1], X, 1556, 36, 700, '#A3A098'); });
      yaz('Bugün de geldin. Kimse görmese de', P, 1740, 44, 500, '#B9B6AE'); yaz('bu setler sayıldı.', P, 1800, 44, 500, '#B9B6AE');
      return c;
    }
    if (tema === 'nokta') {
      x.fillStyle = '#2E4BFF'; x.fillRect(0, 0, W, H);
      yaz(tarih + ' · ' + b.dk + ' dk', P, P + 40, 39, 700, '#DCE2FF'); logo(W - P - 290, P + 46, '#FFFFFF', '#D9F05A');
      const bs = sigdir(b.ad + '.', 120, 900, W - 2 * P, -6); const wa = yaz(b.ad, P, 390, bs, 900, '#FFFFFF', -6); yaz('.', P + wa + 4, 390, bs, 900, '#D9F05A', 0);
      const l = hk.slice(0, 8); const satir = 132; const top = Math.max(520, 520 + (8 - l.length) * satir / 2);
      l.forEach((h, i) => {
        const Y = top + i * satir; const dn = Math.min(h.top || h.ok, 6);
        yaz(kisalt(h.ad, 46, 800, 420), P, Y + 58, 46, 800, '#FFFFFF');
        for (let j = 0; j < dn; j++) nokta(560 + j * 44, Y + 42, 15, j < h.ok, '#FFFFFF', 3);
        yaz(h.kg ? sayi(h.kg, 1) + ' × ' + h.tk : h.tk + ' tekrar', W - P, Y + 58, 40, 800, '#FFFFFF', 0, 'right');
        if (i < l.length - 1) { x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(P, Y + satir - 18, W - 2 * P, 2); }
      });
      yaz(b.set + ' set · ' + kg + ' kg', P, H - P - 10, 46, 800, '#FFFFFF');
      return c;
    }
    if (tema === 'rekor') {
      x.fillStyle = '#D9F05A'; x.fillRect(0, 0, W, H);
      logo(P, P + 46, '#16161A', '#2E4BFF'); yaz(tarih, W - P, P + 40, 39, 700, '#3D4410', 0, 'right');
      const r = (b.rk || [])[0]; const en = hk.reduce((a, h) => (e1rm(h.kg, h.tk) > e1rm(a.kg, a.tk) ? h : a), { kg: 0, tk: 0, ad: '' });
      const v = r ? { ad: r.ad, kg: r.kg, tk: r.tk } : en;
      const bas = r ? 'Yeni rekor' : 'Günün en iyi seti'; const bb = sigdir(bas + '.', 138, 900, W - 2 * P, -7);
      const wb = yaz(bas, P, 760, bb, 900, '#16161A', -7); yaz('.', P + wb + 4, 760, bb, 900, '#2E4BFF', 0);
      yaz(kisalt(v.ad || b.ad, 56, 800, W - 2 * P), P, 880, 56, 800, '#16161A');
      if (v.kg) { const wk = yaz(sayi(v.kg, 1), P - 8, 1180, 290, 900, '#16161A', -18); yaz('kg × ' + v.tk, P + wk + 20, 1180, 90, 900, '#16161A', -2); }
      else yaz(v.tk + ' tekrar', P, 1180, 200, 900, '#16161A', -10);
      if (r && r.once) { const fark = Math.round((r.kg - r.once) * 100) / 100; if (fark > 0) { const ty = '+' + sayi(fark, 2) + ' kg önceki rekordan'; x.font = '800 42px ' + F; const tw = x.measureText(ty).width; x.fillStyle = '#16161A'; x.beginPath(); x.roundRect(P, 1250, tw + 64, 84, 42); x.fill(); yaz(ty, P + 32, 1306, 42, 800, '#D9F05A'); } }
      x.fillStyle = 'rgba(22,22,26,.2)'; x.fillRect(P, 1640, W - 2 * P, 3);
      yaz(kisalt(b.ad, 42, 800, 520), P, 1720, 42, 800, '#16161A'); yaz(b.set + ' set · ' + b.dk + ' dk', W - P, 1720, 42, 800, '#16161A', 0, 'right');
      yaz(r ? 'Bunu sen yaptın.' : 'Bir set daha.', P, 1810, 46, 600, '#3D4410');
      return c;
    }
    // hafta
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, W, H);
    logo(P, P + 46, '#16161A', '#2E4BFF'); yaz(tarih, W - P, P + 40, 39, 700, '#5F5D57', 0, 'right');
    const hb = haftaBasi(); const hbk = tarihKey(hb); const bu = tarihKey();
    const n = Object.keys(S.gunluk).filter((k) => k >= hbk && S.gunluk[k].antrenman).length || 1;
    yaz('Bu hafta', P, 640, 132, 900, '#16161A', -7); const w2 = yaz(n + '. antrenman', P, 780, 120, 900, '#16161A', -6); yaz('.', P + w2 + 4, 780, 120, 900, '#2E4BFF', 0);
    let plan = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(hb); d.setDate(d.getDate() + i); const k = tarihKey(d); const v = !!(S.gunluk[k] && S.gunluk[k].antrenman); let pl = false; try { pl = !!gunIcin(d); } catch (e) { /* yok */ } if (pl || v) plan++;
      const cx = P + 33 + i * ((W - 2 * P - 66) / 6), cy = 990;
      if (k === bu) { nokta(cx, cy, 46, true, '#E6EAFF'); }
      if (v) nokta(cx, cy, 33, true, '#2E4BFF'); else nokta(cx, cy, 32, false, pl && k > bu ? '#2E4BFF' : '#DEDDD7', 3);
      yaz(GUN_KISA[i], cx, cy + 96, 36, 700, k === bu ? '#16161A' : '#5F5D57', 0, 'center');
    }
    yaz('Plan ' + plan + ' gün. ' + b.ad + ' tamam.', P, 1230, 44, 500, '#5F5D57');
    x.fillStyle = '#ECECE8'; x.beginPath(); x.roundRect(P, 1500, W - 2 * P, 300, 60); x.fill();
    [[String(b.set), 'set'], [String(b.dk), 'dakika'], [kg, 'kg']].forEach((k, i) => { const X = P + 48 + i * 300; yaz(k[0], X, 1650, 72, 900, '#16161A', -3); yaz(k[1], X, 1710, 36, 700, '#5F5D57'); });
    return c;
  }


  /* ---------- Kobalt afiş kart ailesi (B): düzen × renk teması, 1080×1920 ---------- */
  const KR_RENK = [['kobalt', 'Kobalt'], ['gece', 'Gece'], ['beyaz', 'Beyaz'], ['krom', 'Krom']];
  const KR_PAL = {
    kobalt: { bg: '#2E4BFF', yazi: '#FFFFFF', ik: '#DCE2FF', nokta: '#0B0B0D', iz: 'rgba(255,255,255,.2)', cub: '#FFFFFF', chip: 'rgba(255,255,255,.14)', bant: '#0B0B0D', bYazi: '#FFFFFF', bIk: '#8B8A92', bNokta: '#3D5CFF', cizgi: 'rgba(255,255,255,.3)', halka: 'rgba(255,255,255,.08)' },
    gece: { bg: '#0B0B0D', isik: 'rgba(46,75,255,.28)', yazi: '#F3F1EC', ik: '#8B8A92', nokta: '#3D5CFF', iz: 'rgba(255,255,255,.12)', cub: '#3D5CFF', chip: 'rgba(255,255,255,.08)', bant: '#2E4BFF', bYazi: '#FFFFFF', bIk: '#DCE2FF', bNokta: '#0B0B0D', cizgi: 'rgba(255,255,255,.18)', halka: 'rgba(61,92,255,.16)' },
    beyaz: { bg: '#F3F1EC', yazi: '#16161A', ik: '#6B6A64', nokta: '#2E4BFF', iz: 'rgba(22,22,26,.1)', cub: '#2E4BFF', chip: 'rgba(22,22,26,.07)', bant: '#2E4BFF', bYazi: '#FFFFFF', bIk: '#DCE2FF', bNokta: '#0B0B0D', cizgi: 'rgba(22,22,26,.2)', halka: 'rgba(46,75,255,.08)' },
    krom: { bg: '#18181C', krom: true, yazi: '#ECECF0', ik: '#9C9CA6', nokta: '#3D5CFF', iz: 'rgba(255,255,255,.12)', cub: '#D4D4DA', chip: 'rgba(255,255,255,.08)', bant: '#ECECF0', bYazi: '#16161A', bIk: '#5F5D57', bNokta: '#2E4BFF', cizgi: 'rgba(255,255,255,.2)', halka: 'rgba(255,255,255,.05)' }
  };
  const krRenk = () => { const t = (S.ayar || {}).kartRenk; return KR_PAL[t] ? t : 'kobalt'; };
  function krTuval(renk) {
    const W = 1080, H = 1920, P = 88; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const F = getComputedStyle(document.body).fontFamily; const pal = KR_PAL[renk] || KR_PAL.kobalt;
    const metal = (y1, y2) => { const g = x.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.35, '#D4D4DA'); g.addColorStop(.52, '#6D6D75'); g.addColorStop(.7, '#ECECF0'); g.addColorStop(1, '#8D8D95'); return g; };
    x.fillStyle = pal.bg; x.fillRect(0, 0, W, H);
    if (pal.isik) { const g = x.createRadialGradient(W * .8, 260, 40, W * .8, 260, 1100); g.addColorStop(0, pal.isik); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    if (pal.krom) { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2B2B31'); g.addColorStop(.5, '#141417'); g.addColorStop(1, '#232328'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    const font = (b, k, ls) => { x.font = k + ' ' + b + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = (ls || 0) + 'px'; };
    const yaz = (t, X, Y, b, k, renk2, ls, hiza) => { font(b, k, ls); x.fillStyle = renk2; x.textAlign = hiza || 'left'; x.fillText(t, X, Y); const w = x.measureText(t).width; x.textAlign = 'left'; return w; };
    const olc = (t, b, k, ls) => { font(b, k, ls); return x.measureText(t).width; };
    const sigdir = (t, b, k, gen, ls) => { while (b > 40 && olc(t, b, k, ls) > gen) b -= 4; return b; };
    // büyük yazı: kromda metal geçiş, ötekilerde düz
    const buyuk = (t, X, Y, b, ls) => { const dolgu = pal.krom ? metal(Y - b * .8, Y) : pal.yazi; return yaz(t, X, Y, b, 900, dolgu, ls); };
    const cizgili = (t, X, Y, b, ls) => { font(b, 900, ls); x.lineWidth = Math.max(4, b / 42); x.strokeStyle = pal.krom ? metal(Y - b * .8, Y) : pal.yazi; x.lineJoin = 'round'; x.strokeText(t, X, Y); return x.measureText(t).width; };
    const ust = (sol, sag) => { yaz(sol, P, P + 44, 40, 800, pal.ik, 3); if (sag) yaz(sag, W - P, P + 44, 40, 800, pal.ik, 3, 'right'); };
    const logo = (Y, yaziR, noktaR) => { const w = yaz('COMEBACK', P, Y, 66, 900, yaziR || pal.yazi, -3); yaz('.', P + w + 2, Y, 66, 900, noktaR || pal.nokta, 0); };
    const hap = (t, X, Y, limon) => { font(40, 800, 0); const w = x.measureText(t).width + 56; x.fillStyle = limon ? '#D9F05A' : pal.chip; x.beginPath(); x.roundRect(X, Y - 52, w, 76, 38); x.fill(); yaz(t, X + 28, Y, 40, 800, limon ? '#16161A' : pal.yazi, 0); return w; };
    const cubuk = (X, Y, w, h, oran) => { x.fillStyle = pal.iz; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); if (oran > 0) { x.fillStyle = pal.krom ? metal(Y, Y + h) : pal.cub; x.beginPath(); x.roundRect(X, Y, Math.max(h, w * oran), h, h / 2); x.fill(); } };
    const halka = (cx, cy, r, k) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.lineWidth = k; x.strokeStyle = pal.halka; x.stroke(); };
    return { c, x, W, H, P, pal, yaz, olc, sigdir, buyuk, cizgili, ust, logo, hap, cubuk, halka, font };
  }
  function haftaVeri() {
    const bas = haftaBasi(); const hb = tarihKey(bas); const son = new Date(bas); son.setDate(son.getDate() + 6);
    const gunler = []; for (let i = 0; i < 7; i++) { const d = new Date(bas); d.setDate(d.getDate() + i); const a = S.gunluk[tarihKey(d)] && S.gunluk[tarihKey(d)].antrenman; gunler.push(a ? a.set || 1 : 0); }
    const antr = Object.keys(S.gunluk).filter((k) => k >= hb && k <= tarihKey(son) && S.gunluk[k].antrenman).map((k) => S.gunluk[k].antrenman);
    const soz = sozDurum(bas); const hedef = soz ? soz.soz : (S.profil ? S.profil.gun : 0);
    const rekor = Object.keys(S.hgec || {}).reduce((t, id) => t + ((S.rekor[id] && (S.hgec[id] || []).some((z) => z.t >= hb && z.kg === S.rekor[id].kg && z.tk === S.rekor[id].tekrar)) ? 1 : 0), 0);
    return { bas, son, no: haftaNo(bas), gunler, n: antr.length, hedef, set: antr.reduce((t, a) => t + (a.set || 0), 0), dk: antr.reduce((t, a) => t + (a.dk || 0), 0), hacim: antr.reduce((t, a) => t + (a.hacim || 0), 0), rekor, kas: istKas(hb, tarihKey(son)) };
  }
  const krSure = (dk) => Math.floor(dk / 60) + ':' + String(dk % 60).padStart(2, '0');
  const tonYaz = (kg) => (kg >= 1000 ? sayi(kg / 1000, 1) + ' t' : sayi(kg) + ' kg');
  const aralikYaz = (a, b) => a.getDate() + (a.getMonth() !== b.getMonth() ? ' ' + AY[a.getMonth()].toLocaleUpperCase('tr') : '') + '–' + b.getDate() + ' ' + AY[b.getMonth()].toLocaleUpperCase('tr');
  const HK_DUZEN = [['serit', 'Hafta şeridi'], ['dev', 'Dev sayı'], ['kas', 'Kas dağılımı']];
  function haftaAfis(duzen, renk) {
    const v = haftaVeri(); const k = krTuval(renk); const { x, W, H, P, pal } = k;
    if (duzen === 'dev') {
      k.ust('HAFTA ' + v.no, aralikYaz(v.bas, v.son));
      // dev sayı içi dolu; eğik çizgiyle arasında boşluk (harf aralığı eksi olduğundan genişliğe geri eklenir)
      const sayiT = String(v.n); const wn = k.buyuk(sayiT, P - 36, 1080, 880, -60) + 60;
      if (v.hedef) k.yaz('/' + v.hedef, P - 36 + wn + 36, 1080, 280, 900, pal.ik, -12);
      const soz = v.hedef && v.n >= v.hedef ? 'Söz tutuldu' : v.n ? 'Bu hafta geldim' : 'Hafta yeni başladı';
      const ws = k.buyuk(soz, P, 1230, 84, -3); k.yaz('.', P + ws + 2, 1230, 84, 900, pal.nokta, 0);
      x.fillStyle = pal.bant; x.fillRect(0, 1450, W, H - 1450);
      [[String(v.set), 'set'], [krSure(v.dk), 'saat'], [String(v.rekor), 'rekor']].forEach((s2, i) => { const X = P + i * 312; k.yaz(s2[0], X, 1590, 84, 900, i === 2 && v.rekor ? (pal.krom ? pal.bNokta : '#D9F05A') : pal.bYazi, -3); k.yaz(s2[1], X, 1645, 40, 700, pal.bIk, 0); });
      k.logo(H - P - 4, pal.bYazi, pal.bNokta); return k.c;
    }
    if (duzen === 'kas') {
      k.halka(W - 40, 1150, 400, 110);
      k.ust('HAFTA ' + v.no, v.n + ' ANTRENMAN');
      const sira = KAS_GRUBU.map((g) => [g[0], Math.round(v.kas[g[0]] || 0)]).filter((z) => z[1] > 0).sort((a, b) => b[1] - a[1]);
      const satir = sira.length >= 2 ? [sira[0][0] + ' ve ' + sira[1][0].toLocaleLowerCase('tr'), 'önde'] : sira.length ? [sira[0][0], 'önde'] : ['Her set', 'sayılır'];
      const bb = k.sigdir(satir[0], 168, 900, W - 2 * P, -8);
      k.buyuk(satir[0], P, 400, bb, -8); const w2 = k.buyuk(satir[1], P, 400 + bb * .92, bb, -8); k.yaz('.', P + w2 + 4, 400 + bb * .92, bb, 900, pal.nokta, 0);
      const l = sira.slice(0, 6); const mx = Math.max(1, ...l.map((z) => z[1])); const y0 = 820;
      l.forEach((z, i) => { const Y = y0 + i * 112; k.yaz(z[0], P, Y + 22, 46, 800, pal.yazi, 0); k.cubuk(P + 270, Y - 6, W - 2 * P - 380, 30, z[1] / mx); k.yaz(String(z[1]), W - P, Y + 22, 44, 800, pal.ik, 0, 'right'); });
      if (!l.length) k.yaz('Bu hafta henüz set yok.', P, y0 + 22, 46, 700, pal.ik);
      let X = P; X += k.hap(v.set + ' set', X, 1700) + 16; X += k.hap(krSure(v.dk) + ' saat', X, 1700) + 16; if (v.rekor) k.hap(v.rekor + ' rekor', X, 1700, true);
      k.logo(H - P - 4); return k.c;
    }
    // şerit
    k.ust(aralikYaz(v.bas, v.son), v.n + (v.hedef ? ' / ' + v.hedef : '') + ' GÜN');
    const hb = k.sigdir('HAFTA', 250, 900, W - 2 * P, -14); k.cizgili('HAFTA', P - 6, 190 + hb * .86, hb, -14);
    const wn = k.buyuk(String(v.no), P - 6, 190 + hb * 1.72, hb, -14); k.yaz('.', P - 6 + wn + 6, 190 + hb * 1.72, hb, 900, pal.nokta, 0);
    const mx = Math.max(1, ...v.gunler); const bw = (W - 2 * P - 6 * 28) / 7; const tab = 1440, yuk = 420;
    v.gunler.forEach((sy, i) => { const X = P + i * (bw + 28); const h = sy ? Math.max(60, yuk * sy / mx) : 22; x.fillStyle = sy ? (pal.krom ? '#D4D4DA' : pal.cub) : pal.iz; x.beginPath(); x.roundRect(X, tab - h, bw, h, 22); x.fill(); k.yaz(KISA_GUN[i].slice(0, 1), X + bw / 2, tab + 64, 40, 800, pal.ik, 0, 'center'); });
    x.fillStyle = pal.cizgi; x.fillRect(P, 1560, W - 2 * P, 3);
    [[String(v.set), 'set'], [krSure(v.dk), 'saat'], [tonYaz(v.hacim), 'kaldırılan']].forEach((s2, i) => { const X = i === 2 ? W - P : P + i * 330; k.yaz(s2[0], X, 1660, 84, 900, pal.yazi, -3, i === 2 ? 'right' : 'left'); k.yaz(s2[1], X, 1712, 40, 700, pal.ik, 0, i === 2 ? 'right' : 'left'); });
    k.logo(H - P - 4); return k.c;
  }
  // antrenman bitti: afiş (B4)
  function bitisAfis(b, renk) {
    const k = krTuval(renk); const { x, W, H, P, pal } = k; const d = new Date(b.tarih);
    k.halka(W - 30, 1050, 420, 120);
    k.ust((isNaN(d) ? '' : GUN_AD[haftaGunu(d)] + ' · ' + d.getDate() + ' ' + AY[d.getMonth()]).toLocaleUpperCase('tr'), b.dk + ' DK');
    // başlık: iki satıra sığdır
    const kel = String(b.ad).split(' '); let s1 = b.ad, s2 = '';
    if (kel.length > 1 && k.olc(b.ad, 184, 900, -8) > W - 2 * P) { s1 = kel.slice(0, -1).join(' '); s2 = kel[kel.length - 1]; }
    const bb = Math.min(k.sigdir(s1, 184, 900, W - 2 * P, -8), s2 ? k.sigdir(s2 + '.', 184, 900, W - 2 * P, -8) : 999);
    let Y = 200 + bb; const w1 = k.buyuk(s1, P, Y, bb, -8);
    if (s2) { Y += bb * .9; const w2 = k.buyuk(s2, P, Y, bb, -8); k.yaz('.', P + w2 + 4, Y, bb, 900, pal.nokta, 0); } else k.yaz('.', P + w1 + 4, Y, bb, 900, pal.nokta, 0);
    const r = (b.rk || [])[0]; if (r) k.hap('Yeni rekor · ' + r.ad + ' ' + sayi(r.kg, 1) + ' kg', P, Y + 150, true);
    const l = (b.hk || []).filter((h) => h.kg || h.tk).sort((a, c) => e1rm(c.kg || 0, c.tk || 0) - e1rm(a.kg || 0, a.tk || 0)).slice(0, 4);
    let y = 1500 - l.length * 112;
    l.forEach((h) => { x.fillStyle = pal.cizgi; x.fillRect(P, y - 70, W - 2 * P, 3); const ad = h.ad.length > 22 ? h.ad.slice(0, 21) + '…' : h.ad; k.yaz(ad, P, y, 50, 700, pal.yazi, 0); k.yaz(h.kg ? sayi(h.kg, 1) + ' × ' + h.tk : h.tk + ' tekrar', W - P, y, 50, 900, pal.yazi, 0, 'right'); y += 112; });
    [[String(b.set), 'set'], [tonYaz(b.hacim || 0), 'kaldırılan']].forEach((s3, i) => { const X = P + i * 250; k.yaz(s3[0], X, 1660, 88, 900, pal.yazi, -3); k.yaz(s3[1], X, 1712, 40, 700, pal.ik, 0); });
    k.logo(H - P - 4); return k.c;
  }
  // haftalık kart stüdyosu: düzen + renk seç, önizle, paylaş
  let hkOn = { anahtar: '', url: '' };
  function ekranHaftaKart() {
    if (!S.profil) return ekranKarsilama();
    const dz = (S.ayar || {}).haftaDuzen || 'serit'; const rn = krRenk(); setTimeout(hkOnizle, 0);
    return ust(geri('#/ilerleme'), '<span class="alt">Paylaş</span>') + '<h1 class="baslik">Haftanı paylaş<span class="nokta">.</span></h1>' +
      '<div class="izgara"><div class="t genis bk-kutu"><span class="k">Düzen</span><div class="haplar" role="radiogroup">' + HK_DUZEN.map((z) => '<button class="hap" role="radio" data-act="hk-duzen" data-d="' + z[0] + '" aria-pressed="' + (dz === z[0]) + '" aria-checked="' + (dz === z[0]) + '">' + z[1] + '</button>').join('') + '</div>' +
      krRenkSec(rn) +
      '<div class="bk-onizle"><img id="hkImg" alt="Haftalık paylaşım kartı önizlemesi"' + (hkOn.anahtar === dz + rn ? ' src="' + hkOn.url + '"' : '') + '></div>' +
      '<button class="btn ana" data-act="hk-paylas">Hikâyede paylaş' + IK.ok + '</button>' +
      (hesap ? '<div class="haplar" style="justify-content:center"><button class="hap" data-act="kart-akis" data-kart="hafta" data-g="arkadas">Akışa koy · arkadaşlar</button></div>' : '') + '</div></div>';
  }
  // ---------- yıl kartı: 12 ay, ay ay nokta. Her nokta bir gün, dolu nokta antrenman. Gün saymaz; yılı gösterir. ----------
  // Bir yılı dolmamışsa ilk antrenman ayından başlar, kalan aylar boş halka olarak önde durur (geçmişi boş göstermez).
  const AY_K = ['OCA', 'ŞUB', 'MAR', 'NİS', 'MAY', 'HAZ', 'TEM', 'AĞU', 'EYL', 'EKİ', 'KAS', 'ARA'];
  function yilVeri() {
    const simdi = new Date(); const bk = tarihKey(simdi);
    const ilk = Object.keys(S.gunluk || {}).filter((z) => S.gunluk[z] && S.gunluk[z].antrenman).sort()[0];
    let bas = new Date(simdi.getFullYear(), simdi.getMonth() - 11, 1, 12);
    if (ilk) { const i = new Date(+ilk.slice(0, 4), +ilk.slice(5, 7) - 1, 1, 12); if (i > bas) bas = i; } else bas = new Date(simdi.getFullYear(), simdi.getMonth(), 1, 12);
    const aylar = []; let toplam = 0; const hafta = {}; let dolu = null;
    for (let m = 0; m < 12; m++) {
      const a = new Date(bas.getFullYear(), bas.getMonth() + m, 1, 12); const gs = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(); const g = []; let n = 0;
      for (let d = 1; d <= gs; d++) { const t = new Date(a.getFullYear(), a.getMonth(), d, 12); const z = tarihKey(t); const v = !!(S.gunluk[z] && S.gunluk[z].antrenman); g.push(z > bk ? 2 : v ? 1 : 0); if (v) { n++; hafta[tarihKey(haftaBasi(t))] = 1; } }
      toplam += n; const o = { ay: a.getMonth(), yil: a.getFullYear(), g, n }; aylar.push(o); if (n && (!dolu || n > dolu.n)) dolu = o;
    }
    return { aylar, toplam, hafta: Object.keys(hafta).length, dolu };
  }
  function yilAfis(renk) {
    const v = yilVeri(); const k = krTuval(renk); const { x, W, H, P, pal } = k; const a0 = v.aylar[0], a1 = v.aylar[11];
    k.ust('YILIM', AY_K[a0.ay] + (a0.yil !== a1.yil ? ' ' + a0.yil : '') + ' – ' + AY_K[a1.ay] + ' ' + a1.yil);
    k.buyuk(String(v.toplam), P - 12, 470, 330, -14);
    const ws = k.buyuk('antrenman', P, 590, 92, -3); k.yaz('.', P + ws + 2, 590, 92, 900, pal.nokta, 0);
    const X0 = P + 124, r = 9.5, adim = (W - P - X0 - 2 * r) / 30, y0 = 742, sat = 64;
    v.aylar.forEach((a, i) => {
      const Y = y0 + i * sat; k.yaz(AY_K[a.ay], P, Y + 12, 32, 800, a.n ? pal.yazi : pal.ik, 2);
      a.g.forEach((d, j) => {
        x.beginPath(); x.arc(X0 + r + j * adim, Y, d === 2 ? r - 1 : r, 0, Math.PI * 2);
        if (d === 1) { x.fillStyle = pal.cub; x.fill(); } else if (d === 0) { x.fillStyle = pal.iz; x.fill(); } else { x.lineWidth = 2; x.strokeStyle = pal.iz; x.stroke(); }
      });
    });
    let X = P; if (v.hafta) X += k.hap(v.hafta + ' hafta geldim', X, 1612) + 16; if (v.dolu) k.hap('En dolu ay: ' + AY[v.dolu.ay], X, 1612);
    k.logo(H - P - 4); return k.c;
  }
  let ylOn = { anahtar: '', url: '' };
  const ylAnahtar = () => krRenk() + tarihKey() + ':' + Object.keys(S.gunluk || {}).length;
  function ekranYilKart() {
    if (!S.profil) return ekranKarsilama();
    const rn = krRenk(); setTimeout(ylOnizle, 0);
    return ust(geri('#/ilerleme'), '<span class="alt">Paylaş</span>') + '<h1 class="baslik">Yılını paylaş<span class="nokta">.</span></h1>' +
      '<div class="izgara"><div class="t genis bk-kutu"><span class="ik">Her nokta bir gün. Dolu olanlar geldiğin günler.</span>' + krRenkSec(rn) +
      '<div class="bk-onizle"><img id="ylImg" alt="Yıllık nokta kartı önizlemesi"' + (ylOn.anahtar === ylAnahtar() ? ' src="' + ylOn.url + '"' : '') + '></div>' +
      '<button class="btn ana" data-act="yl-paylas">Hikâyede paylaş' + IK.ok + '</button>' +
      (hesap ? '<div class="haplar" style="justify-content:center"><button class="hap" data-act="kart-akis" data-kart="yil" data-g="arkadas">Akışa koy · arkadaşlar</button></div>' : '') + '</div></div>';
  }
  function ylOnizle() {
    const im = document.getElementById('ylImg'); if (!im) return; const an = ylAnahtar();
    if (ylOn.anahtar === an) { if (im.getAttribute('src') !== ylOn.url) im.src = ylOn.url; return; }
    try { ylOn = { anahtar: an, url: yilAfis(krRenk()).toDataURL('image/jpeg', 0.86) }; im.src = ylOn.url; } catch (e) { /* çizilemedi */ }
  }
  const krRenkSec = (rn) => '<span class="k" style="margin-top:4px">Renk</span><div class="kr-renkler" role="radiogroup" aria-label="Kart rengi">' + KR_RENK.map((z) => '<button type="button" class="kr-renk kr-' + z[0] + '" role="radio" data-act="kr-renk" data-r="' + z[0] + '" aria-checked="' + (rn === z[0]) + '" aria-label="' + z[1] + '"><i></i><span>' + z[1] + '</span></button>').join('') + '</div>';
  function hkOnizle() {
    const im = document.getElementById('hkImg'); if (!im) return; const dz = (S.ayar || {}).haftaDuzen || 'serit'; const rn = krRenk(); const an = dz + rn;
    if (hkOn.anahtar === an && hkOn.gun === tarihKey()) { if (im.getAttribute('src') !== hkOn.url) im.src = hkOn.url; return; }
    try { hkOn = { anahtar: an, gun: tarihKey(), url: haftaAfis(dz, rn).toDataURL('image/jpeg', 0.86) }; im.src = hkOn.url; } catch (e) { /* çizilemedi */ }
  }
  async function gorselPaylas(c, ad, baslik) {
    const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
    const dosya = new File([blob], ad, { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [dosya] })) { await navigator.share({ files: [dosya], title: baslik }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ad; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000); toast('Görsel indirildi.');
  }

  /* --- profil --- */
  let sifirOnay = false; let silAcik = false; let gorusTur = 'oneri';
  function ekranGorus() {
    const turler = [['oneri', 'Öneri'], ['hata', 'Hata'], ['begeni', 'Beğendim'], ['diger', 'Diğer']];
    return ust(geri('#/profil'), '<span class="alt">Görüş bildir</span>') +
      '<h1 class="baslik">Ne düşünüyorsun<span class="nokta">.</span></h1>' +
      '<p class="ik" style="padding:0 4px 6px;font-size:15px">Yazdığın her şeyi okuyoruz.</p>' +
      '<form data-form="gorus" class="izgara" novalidate>' +
      '<div class="t genis"><span class="k">Konu</span><div class="haplar">' + turler.map((x) => '<button type="button" class="hap" data-act="gorus-tur" data-deger="' + x[0] + '" aria-pressed="' + (x[0] === gorusTur) + '">' + x[1] + '</button>').join('') + '</div></div>' +
      '<label class="t genis alan"><span>Mesajın</span><textarea name="metin" rows="6" maxlength="2000" required placeholder="Örnek: Barkod okurken kamera geç açılıyor." style="font:inherit;font-size:17px;line-height:1.5;border:0;background:transparent;resize:vertical;color:inherit;outline:none;width:100%"></textarea></label>' +
      '<p class="hata genis" id="formHata" role="alert" hidden></p>' +
      '<button class="btn ana buyuk-btn genis" type="submit" id="formBtn">Gönder' + IK.ok + '</button>' +
      '</form>';
  }
  /* ---------- profil resmi ---------- */
  const basHarf = (ad) => esc((String(ad || 'C').trim()[0] || 'C').toLocaleUpperCase('tr'));
  function avatar(ad, fid, fv, cls) {
    return '<span class="av' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (fid && fv ? '<img src="/api/comeback/topluluk/foto/' + encodeURIComponent(fid) + '?v=' + fv + '" alt="" loading="lazy" decoding="async">' : basHarf(ad)) + '</span>';
  }
  const benAvatar = (cls) => avatar((S.profil && S.profil.ad) || (hesap && hesap.ad), hesap && hesap.id, hesap && hesap.foto, cls);
  // seçilen resmi ortadan kare kırpar, 192 px JPEG'e küçültür
  function avatarHazirla(dosya) {
    return new Promise((ok, red) => {
      const url = URL.createObjectURL(dosya); const im = new Image();
      im.onload = () => {
        const k = Math.min(im.naturalWidth, im.naturalHeight); const c = document.createElement('canvas'); c.width = c.height = 192;
        const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
        x.drawImage(im, (im.naturalWidth - k) / 2, (im.naturalHeight - k) / 2, k, k, 0, 0, 192, 192);
        URL.revokeObjectURL(url);
        let q = 0.85; let d = c.toDataURL('image/jpeg', q);
        while (d.length > 55000 && q > 0.4) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
        ok(d);
      };
      im.onerror = () => { URL.revokeObjectURL(url); red(new Error('okunamadı')); };
      im.src = url;
    });
  }
  // kırpma: resmi sürükle, iki parmakla ya da kaydırıcıyla yakınlaştır; daire içindeki kısım kaydedilir
  const KA = 280; let kirp = null;
  function kirpAc(dosya) {
    if (!hesap) { toast('Profil resmi için giriş yap.'); return; }
    const url = URL.createObjectURL(dosya); const im = new Image();
    im.onload = () => {
      kirp = { im, url, z: 1, x: 0, y: 0, s0: KA / Math.min(im.naturalWidth, im.naturalHeight), p: new Map() };
      const el = document.createElement('div'); el.id = 'kirp'; el.className = 'kirp-arka'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Profil resmini kırp');
      el.innerHTML = '<div class="kirp-kutu"><b class="kirp-baslik">Resmini ayarla</b><span class="ik">Sürükleyerek kaydır, yakınlaştırmak için iki parmak ya da kaydırıcı.</span>' +
        '<div class="kirp-alan" id="kirpAlan"><img alt="" draggable="false" src="' + url + '"><span class="kirp-maske" aria-hidden="true"></span></div>' +
        '<label class="kirp-zoom"><span aria-hidden="true">−</span><input type="range" id="kirpZ" min="1" max="4" step="0.01" value="1" aria-label="Yakınlaştır"><span aria-hidden="true">+</span></label>' +
        '<div class="satir" style="flex-direction:row;gap:8px"><button class="btn cerceve" data-act="kirp-iptal" style="flex:1">Vazgeç</button><button class="btn ana" data-act="kirp-kaydet" style="flex:1">Kaydet</button></div></div>';
      document.body.appendChild(el); document.body.style.overflow = 'hidden';
      const alan = el.querySelector('#kirpAlan');
      alan.addEventListener('pointerdown', (e) => { alan.setPointerCapture(e.pointerId); kirp.p.set(e.pointerId, { x: e.clientX, y: e.clientY }); });
      alan.addEventListener('pointermove', (e) => {
        if (!kirp || !kirp.p.has(e.pointerId)) return;
        const once = kirp.p.get(e.pointerId); const l = Array.from(kirp.p.values());
        if (kirp.p.size === 1) { kirp.x += e.clientX - once.x; kirp.y += e.clientY - once.y; }
        else if (kirp.p.size === 2) {
          const diger = l.find((q) => q !== once); const d0 = Math.hypot(once.x - diger.x, once.y - diger.y); const d1 = Math.hypot(e.clientX - diger.x, e.clientY - diger.y);
          if (d0 > 10) kirp.z = Math.max(1, Math.min(4, kirp.z * d1 / d0));
        }
        kirp.p.set(e.pointerId, { x: e.clientX, y: e.clientY }); kirpCiz();
      });
      const bitir = (e) => { if (kirp) kirp.p.delete(e.pointerId); };
      alan.addEventListener('pointerup', bitir); alan.addEventListener('pointercancel', bitir);
      alan.addEventListener('wheel', (e) => { e.preventDefault(); kirp.z = Math.max(1, Math.min(4, kirp.z * (e.deltaY < 0 ? 1.08 : 0.93))); kirpCiz(); }, { passive: false });
      el.querySelector('#kirpZ').addEventListener('input', (e) => { kirp.z = +e.target.value; kirpCiz(); });
      kirpCiz(); el.querySelector('[data-act="kirp-kaydet"]').focus();
    };
    im.onerror = () => { URL.revokeObjectURL(url); toast('Bu resim açılamadı. Başka bir resim dene.'); };
    im.src = url;
  }
  function kirpCiz() {
    if (!kirp) return; const k = kirp.s0 * kirp.z; const w = kirp.im.naturalWidth * k; const h = kirp.im.naturalHeight * k;
    kirp.x = Math.max(-(w - KA) / 2, Math.min((w - KA) / 2, kirp.x)); kirp.y = Math.max(-(h - KA) / 2, Math.min((h - KA) / 2, kirp.y));
    const img = document.querySelector('#kirpAlan img'); if (img) { img.style.width = w + 'px'; img.style.height = h + 'px'; img.style.transform = 'translate(' + (KA / 2 - w / 2 + kirp.x) + 'px,' + (KA / 2 - h / 2 + kirp.y) + 'px)'; }
    const r = document.getElementById('kirpZ'); if (r && Math.abs(+r.value - kirp.z) > 0.005) r.value = kirp.z;
  }
  function kirpKapat() { const el = document.getElementById('kirp'); if (el) el.remove(); document.body.style.overflow = ''; if (kirp) URL.revokeObjectURL(kirp.url); kirp = null; }
  function kirpSonuc() {
    const k = kirp.s0 * kirp.z; const w = kirp.im.naturalWidth * k; const h = kirp.im.naturalHeight * k;
    const sol = KA / 2 - w / 2 + kirp.x, ust_ = KA / 2 - h / 2 + kirp.y;
    const c = document.createElement('canvas'); c.width = c.height = 192; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    x.drawImage(kirp.im, -sol / k, -ust_ / k, KA / k, KA / k, 0, 0, 192, 192);
    let q = 0.85; let d = c.toDataURL('image/jpeg', q);
    while (d.length > 55000 && q > 0.4) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
    return d;
  }
  let avatarYuk = false;
  async function avatarYukle(dosya, hazir) {
    if (!hesap) { toast('Profil resmi için giriş yap.'); return; }
    avatarYuk = true; render();
    try {
      const d = hazir || await avatarHazirla(dosya);
      const r = await istek('foto', 'POST', { foto: d });
      if (r.ok) { hesap.foto = r.j.foto; toast('Profil resmin güncellendi.'); } else toast(r.j.hata || 'Yüklenemedi.');
    } catch (e) { toast('Bu resim açılamadı. Başka bir resim dene.'); }
    avatarYuk = false; render();
  }

  /* ---------- mesaj sayacı ---------- */
  let okunmamis = 0; let okunmamisZaman = null;
  // Gelenler: arkadaş istekleri, grup dürtmeleri, gelen/atanan programlar, okunmamış mesaj tek yerde
  let bild = { durt: [] };
  const BILD_GOR = 'comeback:bild-gor';
  const bildGor = () => { try { return +localStorage.getItem(BILD_GOR) || 0; } catch (e) { return 0; } };
  const yeniDurt = () => bild.durt.filter((x) => x.zaman > bildGor()).length;
  const gelenSayi = () => (okunmamis ? 1 : 0) + (sos.istek ? 1 : 0) + ((gelenler || []).length) + (hocaDurum && hocaDurum.atanan ? 1 : 0) + yeniDurt();
  let navOnceki = null;
  // boş ekran: markanın sesiyle bir başlık, bir cümle, tek eylem
  // yükleniyor: sayfanın şeklini gösteren iskelet satırları (yazı yerine)
  function iskelet(n) { let h = '<div class="iskelet" role="status" aria-label="Yükleniyor">'; for (let i = 0; i < n; i++) h += '<div class="t genis isk-kart"><i style="width:' + [62, 44, 76][i % 3] + '%"></i><i style="width:' + [88, 70, 54][i % 3] + '%"></i></div>'; return h + '</div>'; }
  const bosEkran = (baslik, metin, eylem) => '<div class="t genis bos-ekran"><b class="be-baslik">' + baslik + '<span class="nokta">.</span></b><span class="be-metin">' + metin + '</span>' + (eylem || '') + '</div>';
  // hareket değişince kart parça parça kayar, yeni nokta bir kez nabız atar
  function odakKay(yon) {
    const e = document.querySelector('.od-kart'); if (!e || !e.animate || azHareket) return;
    Array.prototype.forEach.call(e.children, (c, i) => c.animate([{ transform: 'translateX(' + (yon * 24) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340, delay: i * 35, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
    const n = document.querySelector('.od-n.su i'); if (n) n.animate([{ transform: 'none' }, { transform: 'scaleY(1.9)', offset: 0.5 }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.34,1.5,.64,1)' });
  }
  // set bitince: set kartı, sayaç noktası ve (hareket bittiyse) üstteki nokta dolar
  // set biterken rekor mu? (ilk kayıt rekor sayılmaz; aynı antrenmanda bir önceki rekoru geçen set yeniden sayılır)
  function setRekorMu(h, y) {
    const s = S.seans; if (!s) return null; const hl = seansHareket(s); const x = hl[seansAnahtar({ hareketler: hl }).indexOf(h)]; if (!x) return null;
    const hd = D.HAREKET[x.id]; if (!hd || hd.tip === 's' || birimOf(x) !== 'tekrar' || y.tur === 'isinma') return null;
    const kg = oku(y.kg) || 0, tk = parseInt(y.tekrar, 10) || 0; if (!kg || !tk) return null;
    const r = S.rekor[x.id]; if (!r || !r.kg) return null;
    s.rk = s.rk || {}; const onc = s.rk[x.id];
    if (e1rm(kg, tk) <= Math.max(e1rm(r.kg, r.tekrar), onc ? e1rm(onc.kg, onc.tekrar) : 0) + 0.01) return null;
    s.rk[x.id] = { kg, tekrar: tk }; y.rk = 1; return { ad: hd.ad, once: r, kg, tk };
  }
  function setRekorGeriAl(h, y) {
    const s = S.seans; if (!s || !y.rk) return; delete y.rk; const hl = seansHareket(s); const x = hl[seansAnahtar({ hareketler: hl }).indexOf(h)]; if (!x || !s.rk) return;
    const kalan = (s.setler[h] || []).filter((z) => z.rk && z.ok); if (!kalan.length) delete s.rk[x.id]; else { const en = kalan.reduce((a, z) => (e1rm(oku(z.kg) || 0, parseInt(z.tekrar, 10) || 0) > e1rm(a.kg, a.tekrar) ? { kg: oku(z.kg) || 0, tekrar: parseInt(z.tekrar, 10) || 0 } : a), { kg: 0, tekrar: 0 }); s.rk[x.id] = en; }
  }
  // sessiz zafer: limon iz + üç satır; dinlenme sayacı beklemez, konfeti yok
  let rekorZaman = 0;
  function rekorAni(rk, h, i) {
    const eski = document.querySelector('.od-rekor'); if (eski) eski.remove(); clearTimeout(rekorZaman);
    const yer = document.querySelector('.odak-kart .od-orta') || document.querySelector('.od-kart.odak-kart'); if (!yer) return;
    const once = rk.once;
    const nkR = nkAcikMi() ? (noktaYukle(), '<figure class="hg nk nk-rk" data-nk="kutla" data-nk-ifade="mutlu" data-nk-stil="' + esc(JSON.stringify(Object.assign({}, nkStil() || {}, { kiyafet: 'rekor', seffaf: true }))) + '" aria-hidden="true"></figure>') : '';
    yer.insertAdjacentHTML('beforeend', '<div class="od-rekor' + (nkR ? ' nk-var' : '') + '" role="status">' + nkR + '<span class="od-rk-1">Yeni rekor<i>.</i></span><b class="od-rk-2">Bunu sen yaptın.</b><span class="od-rk-3">Önceki ' + sayi(once.kg, 2) + ' kg × ' + once.tekrar + '. Bugün ' + sayi(rk.kg, 2) + ' kg × ' + rk.tk + '.</span></div>');
    const cip = document.querySelector('.od-set[data-h="' + h + '"][data-i="' + i + '"]'); if (cip) cip.classList.add('rk');
    rekorZaman = setTimeout(() => { const e = document.querySelector('.od-rekor'); if (!e) return; e.classList.add('cik'); setTimeout(() => e.remove(), 420); }, nkR ? 3200 : 2600);
  }
  function odKutla(h, i, bu, gecti) {
    if (azHareket) return;
    const an = (el, kf, o) => { if (el && el.animate) el.animate(kf, Object.assign({ duration: 440, easing: 'cubic-bezier(.34,1.5,.64,1)' }, o || {})); };
    an(document.querySelector('.od-set[data-h="' + h + '"][data-i="' + i + '"]'), [{ transform: 'scale(.86)' }, { transform: 'scale(1.06)', offset: 0.6 }, { transform: 'none' }]);
    const d = document.querySelectorAll('.od-sayac-nokta i.ok'); an(d[d.length - 1], [{ transform: 'scale(.2)' }, { transform: 'scale(1.6)', offset: 0.6 }, { transform: 'none' }]);
    // üst şeritte bu hareketin parçası bir set kadar uzar (hareket bittiyse tamamlanıp hafifçe kabarır)
    const seg = document.querySelector(gecti ? '.od-n[data-i="' + bu + '"]' : '.od-n.su');
    if (seg) { const d = parseFloat(seg.style.getPropertyValue('--d')) || 0; const t = +seg.dataset.t || 0; const ic = seg.querySelector('i');
      if (ic && d > 0 && t) { try { ic.animate([{ transform: 'scaleX(' + Math.max(0, (d - 1 / t) / d).toFixed(3) + ')' }, { transform: 'none' }], { duration: 560, delay: 120, easing: 'cubic-bezier(.23,1,.32,1)', pseudoElement: '::after', fill: 'backwards' }); } catch (z) { /* eski tarayıcı */ } }
      if (gecti) an(ic, [{ transform: 'none' }, { transform: 'scaleY(1.9)', offset: 0.55 }, { transform: 'none' }], { duration: 560, delay: 360 }); }
  }
  function odGirisGec() { const g = document.querySelector('.od-giris'); if (g && g.animate && !azHareket) g.animate([{ opacity: 0.35, transform: 'scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' }); }
  (function () { let x0 = null, y0 = 0, t0 = 0;
    document.addEventListener('touchstart', (e) => { const k = e.target.closest('.odak-kart,.od-rutin'); if (!k || e.target.closest('input,button,a,.plaka')) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
    document.addEventListener('touchend', (e) => { if (x0 == null || !S.seans) return; const dx = e.changedTouches[0].clientX - x0; const dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.7 || Date.now() - t0 > 700) return;
      const hl = seansHareket(S.seans); const oi = odakAdimNo(S.seans, hl, seansAnahtar({ hareketler: hl })); const n = oi + (dx < 0 ? 1 : -1); if (n < -1 || n > hl.length) return;
      EYLEM['odak-git']({ dataset: { i: String(n) } }); }, { passive: true });
  })();
  /* antrenman bitince tek seferlik kutlama: kobalt ve krem parçalar başlıktan dökülür; rekor varsa limon da katılır */
  // Comeback modundan dönüş: kaç gün uzak kaldıysa o sayı büyük gelir, hızla 0'a iner, sonra "Geri döndün." (bir kez; dokununca geçer)
  function donusEkrani() {
    const eski = document.getElementById('donus'); if (eski) eski.remove();
    let gun = sonAntrenmanAra(); if (!(gun > 0)) gun = 30; gun = Math.min(gun, 999);
    const el = document.createElement('div'); el.id = 'donus'; el.className = 'donus'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<span class="dn-ust">COMEBACK.</span><div class="dn-orta"><span class="dn-say num" aria-hidden="true">' + gun + '</span><span class="dn-k">gün uzaktaydın</span>' +
      '<div class="dn-son"><span class="dn-b">Geri döndün<span class="nokta">.</span></span><span class="dn-a">Üyeliğin yeniden açık. Bugün ilk seti&nbsp;at.</span></div></div><span class="dn-gec">Devam etmek için dokun</span>' +
      '<span class="gizli">' + gun + ' gün uzaktaydın. Geri döndün. Üyeliğin yeniden açık.</span>';
    document.body.appendChild(el);
    const say = el.querySelector('.dn-say');
    let bitti = false; const kapat = () => { if (bitti) return; bitti = true; el.classList.add('git'); setTimeout(() => el.remove(), 380); };
    el.addEventListener('click', kapat);
    const son = () => { say.textContent = '0'; el.classList.add('sifir'); setTimeout(kapat, 3200); };
    if (azHareket) { son(); return; }
    const t0 = performance.now() + 450; const SURE = 1100;
    (function kare(t) {
      if (bitti) return;
      const g = Math.max(0, Math.min(1, (t - t0) / SURE)); const e = 1 - Math.pow(1 - g, 3); // önce hızlı, sona doğru yavaş
      const v = Math.round(gun * (1 - e)); if (say.textContent !== String(v)) say.textContent = v;
      el.classList.toggle('yakin', v <= Math.max(3, gun * 0.15));
      if (g < 1) requestAnimationFrame(kare); else son();
    })(performance.now());
  }
  // sessiz zafer (marka ilkesi: "konfeti yok, zafer sessiz yaşanır"): başlığın arkasında bir kez kobalt ışık yanar, altında ince bir çizgi çekilir; rekorda limon
  function kutla(rekor) {
    if (azHareket) return; const b = document.querySelector('.baslik'); if (!b) return; const r = b.getBoundingClientRect();
    const renk = rekor ? '#D9F05A' : '#5D75FF';
    const isik = document.createElement('div'); isik.className = 'zafer-isik'; isik.setAttribute('aria-hidden', 'true');
    const cap = Math.max(160, r.width * 0.9); isik.style.cssText = 'left:' + (r.left + r.width / 2 - cap / 2) + 'px;top:' + (r.top + r.height / 2 - cap * 0.35) + 'px;width:' + cap + 'px;height:' + (cap * 0.7) + 'px;background:radial-gradient(closest-side,' + renk + ',transparent)';
    const ciz = document.createElement('div'); ciz.className = 'zafer-cizgi'; ciz.setAttribute('aria-hidden', 'true');
    ciz.style.cssText = 'left:' + (r.left + 4) + 'px;top:' + (r.bottom + 2) + 'px;width:' + Math.min(r.width - 8, 220) + 'px;background:' + renk;
    document.body.append(isik, ciz); setTimeout(() => { isik.remove(); ciz.remove(); }, 1800);
  }
  // dokunulan öğe küçük bir yayla yerine oturur
  function sicra(sec) { const e = document.querySelector(sec); if (e && e.animate && !azHareket) e.animate([{ transform: 'scale(.86)' }, { transform: 'scale(1.06)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' }); }
  function navRozet() { const n = hesap ? gelenSayi() : 0; document.querySelectorAll('.ust-profil').forEach((a) => a.classList.toggle('yeni', n > 0)); const z = document.querySelector('.mn-gelen'); if (z) z.classList.toggle('yeni', n > 0); }
  async function okunmamisYukle() {
    if (!hesap || document.hidden) return;
    try {
      tistek('bildirim').then((b) => { if (!b.ok) return; const once = sos.istek + ':' + bild.durt.length; sos.istek = b.j.istek || 0; bild.durt = b.j.durt || []; navRozet(); if (once !== sos.istek + ':' + bild.durt.length && (location.hash === '#/profil' || location.hash === '#/bildirim')) render(); }).catch(() => {});
      const r = await tistek('mesaj-ozet');
      if (r.ok && (r.j.okunmamis || 0) !== okunmamis) {
        okunmamis = r.j.okunmamis || 0; navRozet();
        const y = location.hash; if (y === '#/profil' || y === '#/mesajlar') { if (y === '#/mesajlar') mk.liste = null; render(); }
      }
    } catch (e) { /* çevrimdışı */ }
  }
  function okunmamisBaslat() { if (okunmamisZaman || !hesap) return; okunmamisYukle(); okunmamisZaman = setInterval(okunmamisYukle, 60000); }

  /* ---------- mesaj kutusu ---------- */
  const mk = { liste: null, yuk: false };
  async function mkYukle() {
    if (mk.yuk) return; mk.yuk = true;
    try { const r = await tistek('mesaj-kutu'); mk.liste = r.ok ? r.j.liste : { hata: r.j.hata || 'Mesajlar açılamadı.' }; } catch (e) { mk.liste = { hata: 'İnternet bağlantısı yok.' }; }
    mk.yuk = false; render();
  }
  function ekranMesajlar() {
    if (!hesap) { location.hash = '#/profil'; return ''; }
    if (!mk.liste) { mkYukle(); return ust(geri('#/profil'), '<span class="alt">Mesajlar</span>') + '<h1 class="baslik">Mesajlar<span class="nokta">.</span></h1>' + iskelet(3); }
    const L = mk.liste;
    const govde = L.hata ? '<div class="t genis"><span>' + esc(L.hata) + '</span></div>'
      : !L.length ? '<div class="t genis" style="gap:8px"><b style="font-size:17px">Gelen kutusu boş</b><span class="ik" style="line-height:1.5">' + (hocaMi() ? 'Öğrencilerinle ve arkadaşlarınla yazışmaların burada toplanır. Öğrencin kodunla bağlanınca ya da bir arkadaşının profilinde “Mesaj gönder” deyince yazışma açılır.' : 'Arkadaşlarınla ve hocanla yazışmaların burada toplanır. Bir arkadaşının profilinde “Mesaj gönder” de ya da hocanın koduyla bağlan.') + '</span><span class="satir" style="gap:8px;flex-wrap:wrap;justify-content:flex-start;margin-top:4px">' + (hocaMi() ? '<a class="btn siyah" href="#/hoca" style="min-height:44px">Hoca paneline git</a><a class="btn cerceve" href="#/arkadas" style="min-height:44px">Arkadaş ekle</a>' : '<a class="btn siyah" href="#/arkadas" style="min-height:44px">Arkadaş ekle</a><a class="btn cerceve" href="#/profil" style="min-height:44px">Hoca koduyla bağlan</a>') + '</span></div>'
      : '<div class="mn-kutu genis">' + L.map((x) => '<a class="mn-satir mk-satir' + (x.yeni ? ' yeni' : '') + '" href="#/mesaj/' + encodeURIComponent(x.id) + '">' + avatar(x.ad, x.id, x.foto, 'orta') +
        '<span class="mn-yazi"><b>' + esc(x.ad) + '<small>' + (x.hoca ? 'Hocan' : x.arkadas ? 'Arkadaşın' : 'Öğrencin') + '</small></b><span>' + (x.son ? (x.benden ? 'Sen: ' : '') + esc(x.son) : 'Henüz mesaj yok, ilk mesajı sen yaz.') + '</span></span>' +
        '<span class="mk-sag">' + (x.zaman ? '<span class="num">' + zamanOnce(x.zaman) + '</span>' : '') + (x.yeni ? '<i class="num" aria-label="' + x.yeni + ' okunmamış mesaj">' + x.yeni + '</i>' : '') + '</span></a>').join('') + '</div>';
    return ust(geri('#/profil')) +
      '<h1 class="baslik">Mesajlar<span class="nokta">.</span></h1>' +
      '<p class="ik" style="padding:0 4px 6px">' + (hocaMi() ? 'Öğrencilerinle ve arkadaşlarınla yazışmaların.' : 'Arkadaşlarınla ve hocanla yazışmaların.') + ' Yalnızca arkadaşın ya da bağlı olduğun kişiyle yazışabilirsin.</p>' +
      '<div class="izgara">' + govde + '</div>';
  }

  /* ---------- ana sayfa sıralama kartı ---------- */
  let sOzet = null; let sOzetZaman = 0; let sOzetYuk = false;
  try { sOzet = JSON.parse(localStorage.getItem('cb-sira-ozet') || 'null'); } catch (e) { /* yok */ }
  async function sOzetYukle() {
    if (!hesap || sOzetYuk || Date.now() - sOzetZaman < 180000) return;
    sOzetYuk = true; sOzetZaman = Date.now();
    try {
      await skorGonder();
      const r = await tistek('siralama/ozet');
      if (r.ok) { sOzet = r.j; try { localStorage.setItem('cb-sira-ozet', JSON.stringify(r.j)); } catch (e) { /* yok */ } if (!location.hash || location.hash === '#/') render(); }
    } catch (e) { /* çevrimdışı */ }
    sOzetYuk = false;
  }
  function siraKart() {
    if (!hesap) return '';
    sOzetYukle();
    const o = sOzet;
    if (!o) return '<a class="t genis sira-kart" href="#/siralama"><span class="k">Bu hafta · sıralama</span><span class="ik">Yükleniyor…</span></a>';
    const ilk = (o.ilk || []).map((x) => '<span class="sk-kisi' + (x.ben ? ' ben' : '') + '">' + avatar(x.ad, x.fid, x.fv, 'kucuk') + '<span><b class="num">' + x.sira + '.</b> ' + esc(x.ben ? 'Sen' : x.ad) + '</span></span>').join('');
    if (!o.katildi) return '<a class="t genis sira-kart" href="#/siralama"><div class="sk-ust"><span class="k">Bu hafta · sıralama</span>' + (o.toplam >= 3 ? '<span class="k num">' + sayi(o.toplam) + ' kişi yarışıyor</span>' : '') + '</div><b class="sk-baslik">' + (o.toplam >= 3 ? 'Sen de listeye gir' : 'Bu hafta ilk sen ol') + '</b><span class="ik">Haftalık hacmin diğer üyelerle yarışsın. Katılmak senin elinde, istediğin zaman çıkarsın.</span>' + (ilk ? '<div class="sk-ilk">' + ilk + '</div>' : '') + '<span class="btn siyah kucuk" style="align-self:flex-start">Sıralamaya katıl' + IK.ok + '</span></a>';
    if (!o.benim) return '<a class="t genis sira-kart" href="#/siralama"><div class="sk-ust"><span class="k">Bu hafta · sıralama</span><span class="k num">' + sayi(o.toplam) + ' kişi</span></div><b class="sk-baslik">Bu hafta henüz listede değilsin</b><span class="ik">Bir antrenman bitir, hacmin sayılsın ve sıran çıksın.</span>' + (ilk ? '<div class="sk-ilk">' + ilk + '</div>' : '') + '</a>';
    const yuzde = o.toplam > 1 ? Math.max(1, Math.round(o.benim.sira / o.toplam * 100)) : 0;
    return '<a class="t genis sira-kart var" href="#/siralama"><div class="sk-ust"><span class="k">Bu hafta · hacim sıralaması</span><span class="k">Tümü →</span></div>' +
      '<div class="sk-sira"><span class="sk-no num">' + o.benim.sira + '<i>.</i></span><span class="sk-yan"><b class="num">' + sayi(o.toplam) + ' kişi arasında</b><span class="num">' + sayi(o.benim.hacim) + ' kg kaldırdın' + (yuzde && o.benim.sira > 3 ? ' · ilk %' + yuzde + '’tesin' : '') + '</span></span></div>' +
      (ilk ? '<div class="sk-ilk">' + ilk + '</div>' : '') + '</a>';
  }

  /* ---------- haftalık plan: hafta başında hangi günler geleceğini sor ---------- */
  const KISA_GUN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  function haftaBasi(dt) { const d = new Date(dt || new Date()); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - haftaGunu(d)); return d; }
  // pazar günü gelecek haftayı, diğer günler bu haftayı planlar
  function planHaftasi() { const b = haftaBasi(); if (haftaGunu() === 6) b.setDate(b.getDate() + 7); return b; }
  const antrenmanGunleri = () => (S.program ? S.program.gunler.filter((g) => g.hareketler.length) : []);
  let hpTaslak = null;
  function hpVarsayilan(bas) {
    const p = (S.haftaPlan || {})[tarihKey(bas)]; if (p) return p.gunler.slice();
    return antrenmanGunleri().map((g) => g.hafta).filter((h) => h >= 0 && h <= 6).sort();
  }
  function haftaPlanUygula(bas, secili) {
    S.takvim = S.takvim || {}; S.haftaPlan = S.haftaPlan || {};
    const ag = antrenmanGunleri().slice().sort((a, b) => a.hafta - b.hafta);
    const bugunK = tarihKey(); let sira = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(bas); d.setDate(d.getDate() + i); const k = tarihKey(d);
      if (S.takvim[k] && S.takvim[k].plan) delete S.takvim[k];
      if (k < bugunK || (S.gunluk[k] && S.gunluk[k].antrenman)) { if (secili.indexOf(i) >= 0) sira++; continue; }
      if (secili.indexOf(i) >= 0) { if (ag.length) S.takvim[k] = { gunId: ag[sira % ag.length].id, plan: 1 }; sira++; }
      else if (gunIcin(d)) S.takvim[k] = { off: true, plan: 1 };
    }
    S.haftaPlan[tarihKey(bas)] = { gunler: secili.slice().sort(), zaman: Date.now() };
    // eski haftaları temizle
    Object.keys(S.haftaPlan).forEach((k) => { if (k < tarihKey(haftaBasi(new Date(Date.now() - 35 * 864e5)))) delete S.haftaPlan[k]; });
  }
  // haftalık söz: planlanan gün sayısı kişinin kendine verdiği sözdür; yapılan antrenmanlarla karşılaştırılır
  function sozDurum(bas) {
    const p = (S.haftaPlan || {})[tarihKey(bas)]; if (!p || !p.gunler.length) return null;
    let yapilan = 0; const gunler = [];
    for (let i = 0; i < 7; i++) { const d = new Date(bas); d.setDate(d.getDate() + i); const k = tarihKey(d); const v = !!(S.gunluk[k] && S.gunluk[k].antrenman); if (v) yapilan++; gunler.push({ plan: p.gunler.indexOf(i) >= 0, yapildi: v, gecti: k < tarihKey(), bugun: k === tarihKey() }); }
    return { soz: p.gunler.length, yapilan, gunler };
  }
  // Bu hafta (Batu, 7 Aralık): haftalık takip ve haftalık plan tek kutuda. Plan yoksa "Haftalık planın seni bekliyor."; dokununca planlayıcı alttan açılır.
  // Pazar ve pazartesi plan yapılmamışsa büyük plan kartı yine en üstte (haftaPlanKutu(false)); yapılınca kutunun içinde kalır.
  let hpAcik = false, hpGiris = false;
  function haftaKutu(genis) {
    if (!S.program || !antrenmanGunleri().length) return '';
    const bas = haftaBasi(); const p = (S.haftaPlan || {})[tarihKey(bas)]; const plan = p ? p.gunler : hpVarsayilan(bas); const bugunK = tarihKey();
    let y = 0; const gun = [];
    for (let i = 0; i < 7; i++) { const d = new Date(bas); d.setDate(d.getDate() + i); const k = tarihKey(d); const v = !!(S.gunluk[k] && S.gunluk[k].antrenman); if (v) y++; gun.push({ plan: plan.indexOf(i) >= 0, ok: v, bugun: k === bugunK }); }
    const h = plan.length;
    return '<button type="button" class="t nk-hafta hafta-kutu' + (genis ? ' genis' : '') + (p ? '' : ' bekliyor') + '" data-act="hp-ac" aria-haspopup="dialog">' +
      '<span class="k">Bu hafta</span>' +
      (p ? '<b class="num nk-hafta-say">' + y + '<small> / ' + h + '</small></b>' : '<b class="hafta-bekliyor">Haftalık planın seni bekliyor.</b>') +
      '<span class="hk-gunler" aria-hidden="true">' + gun.map((g, i) => '<i class="hk-gun' + (g.ok ? ' ok' : '') + (g.plan ? ' plan' : '') + (g.bugun ? ' bugun' : '') + '">' + KISA_GUN[i].charAt(0) + '</i>').join('') + '</span>' +
      '<span class="ik">' + (p ? 'antrenman · planı aç' : 'Planla') + '</span></button>';
  }
  function haftaPerde() {
    if (!hpAcik) return '';
    const g = hpGiris; hpGiris = false;
    return '<div class="hp-perde' + (g ? ' giris' : '') + '"><button type="button" class="hp-arka" data-act="hp-kapat" aria-label="Haftalık planı kapat"></button><div class="hp-sayfa" role="dialog" aria-label="Haftalık plan"><span class="hp-tutamak" aria-hidden="true"></span>' +
      haftaPlanKutu(true) + sozKutu() + '<button type="button" class="metin-btn hp-kapat" data-act="hp-kapat">Kapat</button></div></div>';
  }
  function sozKutu() {
    const bas = haftaBasi(); const d = sozDurum(bas); if (!d) return '';
    const tuttu = d.yapilan >= d.soz;
    return '<div class="t genis soz-kutu"><div class="satir"><span class="k">Haftalık Plan</span><span class="soz-sayi num"><b>' + d.yapilan + '</b> / ' + d.soz + ' gün</span></div>' +
      '<div class="soz-gunler" aria-hidden="true">' + d.gunler.map((g, i) => '<span class="' + [g.yapildi ? 'ok' : '', g.plan ? 'plan' : '', g.gecti && g.plan && !g.yapildi ? 'kacti' : '', g.bugun ? 'bugun' : ''].join(' ').trim() + '">' + KISA_GUN[i].charAt(0) + '</span>').join('') + '</div>' +
      (tuttu ? '<span class="ik">Planını tamamladın. Fazlası senden.</span>' : '') + '</div>';
  }
  function sozSonuc() {
    // pazar: bu hafta, pazartesi: geçen hafta
    const ref = new Date(planHaftasi()); ref.setDate(ref.getDate() - 7); const d = sozDurum(ref); if (!d) return '';
    const bu = haftaGunu() === 6;
    if (d.yapilan >= d.soz) return '<span class="soz-sonuc">' + (bu ? 'Bu hafta' : 'Geçen hafta') + ' sözünü tuttun: ' + d.yapilan + ' / ' + d.soz + '.</span>';
    return '<span class="soz-sonuc">' + (bu ? 'Bu hafta şimdilik' : 'Geçen hafta') + ' ' + d.yapilan + ' / ' + d.soz + '.' + (bu ? '' : ' Sorun değil. Bıraktığın yerden.') + '</span>';
  }
  function haftaPlanKutu(tam) {
    if (!S.program || !antrenmanGunleri().length) return '';
    const bas = planHaftasi(); const anahtar = tarihKey(bas); const kayitli = (S.haftaPlan || {})[anahtar];
    if (!tam && (kayitli || (S.ayar && S.ayar.hpGec === anahtar) || [6, 0].indexOf(haftaGunu()) < 0)) return '';
    if (!hpTaslak || hpTaslak.hafta !== anahtar) hpTaslak = { hafta: anahtar, gunler: hpVarsayilan(bas) };
    const son = new Date(bas); son.setDate(son.getDate() + 6);
    const aralik = bas.getDate() + (bas.getMonth() !== son.getMonth() ? ' ' + AY[bas.getMonth()] : '') + '–' + son.getDate() + ' ' + AY[son.getMonth()];
    const n = hpTaslak.gunler.length; const pn = antrenmanGunleri().length;
    const bugunI = tarihKey(bas) === tarihKey(haftaBasi()) ? haftaGunu() : -1;
    return '<div class="t genis hp-kutu' + (tam ? '' : ' kobalt') + '" style="gap:12px"><div class="satir" style="flex-direction:row;align-items:baseline;justify-content:space-between;gap:8px"><span class="k">' + (haftaGunu() === 6 ? 'Gelecek hafta' : 'Bu hafta') + ' · ' + aralik + '</span>' + (!tam ? '<button class="metin-btn kucuk-metin" data-act="hp-gec" style="color:inherit;opacity:.8">Şimdi değil</button>' : '') + '</div>' +
      (!tam ? sozSonuc() : '') +
      '<span class="orta" style="font-size:22px;line-height:1.2">' + (kayitli && tam ? 'Sözün hazır, istersen değiştir.' : (haftaGunu() === 6 ? 'Gelecek hafta' : 'Bu hafta') + ' kaç gün geliyorsun? Kendine söz ver.') + '</span>' +
      '<div class="hp-gunler" role="group" aria-label="Antrenman günleri">' + KISA_GUN.map((g, i) => '<button class="hp-gun" data-act="hp-gun" data-i="' + i + '" aria-pressed="' + (hpTaslak.gunler.indexOf(i) >= 0) + '"' + (bugunI > i ? ' disabled' : '') + '>' + g + '</button>').join('') + '</div>' +
      '<span class="' + (tam ? 'ik' : '') + '" style="font-size:14px;line-height:1.45' + (tam ? '' : ';opacity:.9') + '">' + n + ' gün seçtin' + (n !== pn ? ', programın ' + pn + ' gün. Seçtiğin günlere antrenmanları sırayla dağıtırız' + (n < pn ? '; yetişmeyenler sonraki haftaya kayar.' : '; fazla günlerde programın baştan döner.') : '. Antrenmanlar bu günlere sırayla yerleşir.') + '</span>' +
      '<button class="btn ' + (tam ? 'ana' : 'beyaz') + '" data-act="hp-kaydet" style="align-self:flex-start"' + (n ? '' : ' disabled') + '>Söz veriyorum · ' + n + ' gün</button></div>';
  }
  // ana sayfada bu hafta: hangi günler geleceğin, hangileri bitti; gelecek günlere dokununca plan değişir
  function haftaKart() {
    if (!S.program || !antrenmanGunleri().length) return '';
    const bas = haftaBasi(); const p = (S.haftaPlan || {})[tarihKey(bas)];
    const secili = p ? p.gunler : hpVarsayilan(bas); const bugunK = tarihKey();
    let yapilan = 0; let sirada = null;
    const hucre = KISA_GUN.map((g, i) => {
      const d = new Date(bas); d.setDate(d.getDate() + i); const k = tarihKey(d);
      const bitti = !!(S.gunluk[k] && S.gunluk[k].antrenman); if (bitti) yapilan++;
      const plan = secili.indexOf(i) >= 0; const gecti = k < bugunK; const bugun = k === bugunK;
      const pg = plan && !gecti && !bitti ? gunIcin(d) : null;
      if (pg && !sirada) sirada = { i, ad: pg.ad, bugun };
      const sinif = ['hk-gun', bitti ? 'bitti' : '', plan ? 'plan' : '', gecti && plan && !bitti ? 'kacti' : '', bugun ? 'bugun' : ''].join(' ').replace(/\s+/g, ' ').trim();
      const ic = '<span class="hk-ad">' + g + '</span><span class="hk-no num">' + d.getDate() + '</span><span class="hk-isaret" aria-hidden="true"></span>';
      const durum = bitti ? 'antrenman yapıldı' : plan ? (gecti ? 'planlıydı, yapılmadı' : 'antrenman günü') : 'dinlenme';
      // dokununca plan değişmez; o günün antrenmanı altta açılır (plan değişikliği: Antrenman → ⋯ → Haftalık plan)
      return '<button type="button" class="' + sinif + (hkSec === i ? ' sec' : '') + '" data-act="hk-goster" data-i="' + i + '" aria-pressed="' + (hkSec === i) + '" aria-label="' + GUN_AD[i] + ' ' + d.getDate() + ', ' + durum + '. Ne var, görmek için dokun.">' + ic + '</button>';
    }).join('');
    const n = secili.length;
    const alt = sirada ? (sirada.bugun ? 'Bugün: ' : 'Sıradaki: ' + GUN_AD[sirada.i] + ' · ') + esc(sirada.ad) : (n ? 'Bu haftanın planlı günleri bitti.' : 'Bu hafta plan yok.');
    return '<div class="t genis hk-kutu"><div class="satir" style="flex-direction:row;align-items:baseline;justify-content:space-between;gap:8px"><span class="k">' + (p ? 'Haftalık Plan' : 'Bu hafta') + '</span><span class="k num">' + yapilan + ' / ' + n + ' gün</span></div>' +
      '<div class="hk-gunler" role="group" aria-label="Bu haftanın günleri">' + hucre + '</div>' +
      (hkSec != null ? hkDetay(bas, hkSec, secili) : '<div class="hk-son"><span class="hk-alt">' + alt + '</span></div>') + '</div>';
  }
  // haftalık kartta seçilen günün önizlemesi: o gün ne var (antrenman, yapıldıysa özeti, dinlenme)
  let hkSec = null;
  function hkDetay(bas, i, secili) {
    const d = new Date(bas); d.setDate(d.getDate() + i); const k = tarihKey(d); const bugunK = tarihKey();
    const yap = S.gunluk[k] && S.gunluk[k].antrenman; const g = !yap && secili.indexOf(i) >= 0 ? gunIcin(d) : null;
    const ok = (yon, dis) => '<button type="button" class="hk-ok" data-act="hk-goster" data-i="' + (i + yon) + '"' + (dis ? ' disabled' : '') + ' aria-label="' + (yon < 0 ? 'Önceki gün' : 'Sonraki gün') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (yon < 0 ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg></button>';
    let ic;
    if (yap) ic = '<span class="k">Yapıldı</span><b class="hk-d-ad">' + esc(yap.ad) + '<span class="nokta">.</span></b><span class="ik num">' + yap.set + ' set · ' + sayi(yap.hacim) + ' kg · ' + yap.dk + ' dk</span><a class="metin-btn kucuk-metin" href="#/gecmis/' + k + '">Set set gör' + IK.ok.replace('<svg', '<svg width="14" height="14" style="fill:none;stroke:currentColor;stroke-width:2.4"') + '</a>';
    else if (g && g.hareketler.length) ic = '<span class="k">' + (k === bugunK ? 'Bugün' : k < bugunK ? 'Planlıydı' : 'Planlı') + ' · ' + g.hareketler.reduce((a, x) => a + (+x.set || 0), 0) + ' set</span><b class="hk-d-ad">' + esc(g.ad) + '<span class="nokta">.</span></b>' +
      '<ul class="hk-d-liste">' + g.hareketler.filter((x) => D.HAREKET[x.id]).map((x) => '<li><span>' + esc(D.HAREKET[x.id].ad) + '</span><span class="num">' + (x.set || '') + (x.tekrar ? ' × ' + esc(String(x.tekrar)) : '') + '</span></li>').join('') + '</ul>' +
      (k === bugunK && !S.seans ? '<button class="btn ana kucuk" data-act="basla" data-id="' + g.id + '" style="align-self:flex-start">Başla' + IK.ok + '</button>' : '');
    else ic = '<span class="k">' + (k < bugunK ? 'Geçti' : 'Plan dışı') + '</span><b class="hk-d-ad">Dinlenme<span class="nokta">.</span></b><span class="ik">Dinlenmek de antrenmanın parçası.</span>';
    return '<div class="hk-detay"><div class="hk-d-ust">' + ok(-1, i === 0) + '<span class="k">' + GUN_AD[i] + ' ' + d.getDate() + ' ' + AY[d.getMonth()] + '</span>' + ok(1, i === 6) + '</div><div class="hk-d-ic">' + ic + '</div></div>';
  }
  function ekranHaftaPlan() {
    if (!S.profil) return ekranKarsilama();
    const bas = planHaftasi(); const p = (S.haftaPlan || {})[tarihKey(bas)];
    return ust(geri('#/antrenman')) + '<h1 class="baslik">Haftalık plan<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + haftaPlanKutu(true) +
      (p ? '<div class="t genis"><span class="k">Bu haftanın takvimi</span>' + KISA_GUN.map((g, i) => { const d = new Date(bas); d.setDate(d.getDate() + i); const pg = gunIcin(d); return '<div class="satir num" style="padding:6px 0;border-top:' + (i ? '1px solid var(--zemin)' : '0') + '"><span>' + GUN_AD[i] + ' ' + d.getDate() + '</span><b>' + (pg ? esc(pg.ad) : '<span class="ik">dinlenme</span>') + '</b></div>'; }).join('') + '</div>' : '') +
      '<p class="ik genis" style="padding:0 4px">Pazar günü gelecek haftayı, pazartesi bu haftayı planlaman için ana sayfada hatırlatırız.</p></div>';
  }

  // Menü (sağ üstteki profil resminden) — uygulamanın her köşesine buradan gidilir
  const MIK = {
    // 8 Aralık (Batu: "tek aile olarak yeniden çiz"): 24 ızgara, 1,8–1,9 çizgi, yuvarlak uç ve köşe (2,5), aynı optik boy
    kamera: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M8.5 7l1.3-2.3h4.4L15.5 7"/><circle cx="12" cy="13.2" r="3.2"/>',
    nokta: '<circle cx="12" cy="9.8" r="6.3"/><path d="M9.8 9v1M14.2 9v1M10 12.1c1.1.9 2.9.9 4 0"/><path d="M7.6 20.5c.9-1.7 2.5-2.6 4.4-2.6s3.5.9 4.4 2.6"/>',
    yildiz: '<path d="M12 3.9l2.45 5 5.5.8-4 3.9.95 5.5L12 16.5l-4.9 2.6.95-5.5-4-3.9 5.5-.8z"/>',
    program: '<path d="M4 6.5h11M4 11.5h11M4 16.5h6.5"/><path d="M14 16.8l2.2 2.2 3.8-4.5"/>',
    plan: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.8h17M8 3.3v3.4M16 3.3v3.4"/><path d="M7.8 13.8h.01M12 13.8h.01M16.2 13.8h.01M7.8 17h.01M12 17h.01" stroke-width="2.4"/>',
    jam: '<circle cx="9" cy="8.5" r="3.2"/><circle cx="16.6" cy="9.6" r="2.5"/><path d="M3.5 19.5c.6-3 2.8-4.9 5.5-4.9s4.9 1.9 5.5 4.9"/><path d="M15.4 14.5c.4-.1.8-.1 1.2-.1 2.1 0 3.6 1.5 4 4.1"/>',
    gonder: '<path d="M20.5 3.5L10.2 13.8"/><path d="M20.5 3.5l-6.3 16.6a.5.5 0 0 1-.93.04L10.2 13.8 3.85 10.73a.5.5 0 0 1 .04-.93z"/>',
    hedef: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    bplan: '<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9.5 20h5"/><path d="M12 11.5c.2-3.2 2-5.4 5-6-.2 3-2 5.3-5 6"/><path d="M7.5 3.5v3M6 5h3" />',
    takviye: '<rect x="2.9" y="8.6" width="18.2" height="6.8" rx="3.4" transform="rotate(-45 12 12)"/><path d="M9.6 9.6l4.8 4.8"/>',
    topluluk: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.2A.5.5 0 0 1 6 19.8V17h.5A2.5 2.5 0 0 1 4 14.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.4"/>',
    siralama: '<path d="M3.5 20.5h17"/><path d="M9 20.5V9.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11"/><path d="M3.5 20.5v-5.5a1 1 0 0 1 1-1H9M15 12.5h4.5a1 1 0 0 1 1 1v7"/><path d="M12 3.5l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2z" stroke-width="1.3"/>',
    ogrenci: '<path d="M2.8 9.2L12 4.8l9.2 4.4L12 13.6z"/><path d="M6.5 11.3v4.2c1.4 1.4 3.4 2.2 5.5 2.2s4.1-.8 5.5-2.2v-4.2"/><path d="M21.2 9.2v5"/>',
    gorus: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.2A.5.5 0 0 1 6 19.8V17h.5A2.5 2.5 0 0 1 4 14.5z"/><path d="M12 7.5v3.5M12 13.6h.01"/>',
    yonetim: '<path d="M12 3.3l7.2 2.7v5.6c0 4.3-3 7.6-7.2 9-4.2-1.4-7.2-4.7-7.2-9V6z"/><path d="M8.9 12.2l2.2 2.2 4-4.3"/>',
    mesaj: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.2A.5.5 0 0 1 6 19.8V17h.5A2.5 2.5 0 0 1 4 14.5z"/><path d="M8 9h8M8 12.5h5"/>',
    gizlilik: '<rect x="4.8" y="10.5" width="14.4" height="10" rx="2.5"/><path d="M8.3 10.5V8a3.7 3.7 0 0 1 7.4 0v2.5"/><path d="M12 14.3v2.4"/>',
    kosul: '<path d="M6.5 3.5h7l4.5 4.5v10A2.5 2.5 0 0 1 15.5 20.5h-9A2.5 2.5 0 0 1 4 18V6a2.5 2.5 0 0 1 2.5-2.5z"/><path d="M13.5 3.5V8H18"/><path d="M7.8 12.5h6.4M7.8 16h4.2"/>',
    kisi: '<circle cx="12" cy="8.3" r="3.8"/><path d="M4.8 20.3c.9-3.6 3.6-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
    ses: '<path d="M4 9.8v4.4a1 1 0 0 0 1 1h3l4.5 3.8V5L8 8.8H5a1 1 0 0 0-1 1z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/>',
    agirlik: '<path d="M5.25 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM15.75 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM2.75 10.5v3M21.25 10.5v3M8.25 12h7.5"/>',
    gorunum: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor"/>',
    zil: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z"/><path d="M10 20.8a2.2 2.2 0 0 0 4 0"/>',
    catal: '<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9.5 20h5"/><path d="M12 11.5c.2-3.2 2-5.4 5-6-.2 3-2 5.3-5 6"/><path d="M11.4 11.4C10.6 9 8.9 7.6 6.5 7.3c.2 2.1 1.3 3.5 3.2 4.1"/>',
    ayar: '<path d="M18.53 10.49 L20.48 10.59 L20.48 13.41 L18.53 13.51 L17.69 15.55 L19.00 17.00 L17.00 19.00 L15.55 17.69 L13.51 18.53 L13.41 20.48 L10.59 20.48 L10.49 18.53 L8.45 17.69 L7.00 19.00 L5.00 17.00 L6.31 15.55 L5.47 13.51 L3.52 13.41 L3.52 10.59 L5.47 10.49 L6.31 8.45 L5.00 7.00 L7.00 5.00 L8.45 6.31 L10.49 5.47 L10.59 3.52 L13.41 3.52 L13.51 5.47 L15.55 6.31 L17.00 5.00 L19.00 7.00 L17.69 8.45Z"/><circle cx="12" cy="12" r="2.9"/>',
    gelen: '<path d="M3.5 13.5l2.3-6.9A2.5 2.5 0 0 1 8.2 4.8h7.6a2.5 2.5 0 0 1 2.4 1.8l2.3 6.9V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/><path d="M3.5 13.5h4.6l1.4 2.5h5l1.4-2.5h4.6"/>',
    mola: '<circle cx="12" cy="13.2" r="7.3"/><path d="M10 2.9h4M12 2.9v3"/><path d="M12 13.2V9.6M18.2 6.8l1.1-1.1"/>',
    gecmis: '<path d="M4.2 12a7.8 7.8 0 1 0 2.3-5.5L4.2 8.8"/><path d="M4.2 4.5v4.3h4.3"/><path d="M12 8v4.3l3 1.8"/>',
    veri: '<ellipse cx="12" cy="6.3" rx="7" ry="2.8"/><path d="M5 6.3v11.4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.3"/><path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>'
  };
  const OK_SAG = '<svg class="mn-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  function mSatir(href, ik, baslik, alt, renk, sayac) {
    const ikon = ik === 'logo' ? '<span class="mn-logo" aria-hidden="true"><span>COME</span><span>BACK<i>.</i></span></span>' : '<svg viewBox="0 0 24 24" aria-hidden="true">' + MIK[ik] + '</svg>';
    return '<a class="mn-satir" href="' + href + '"' + (href.indexOf('http') === 0 || href.indexOf('.html') > 0 ? ' target="_blank" rel="noopener"' : '') + '><span class="mn-ik' + (ik === 'logo' ? ' simge-gece' : renk ? ' ' + renk : '') + '">' + ikon + '</span><span class="mn-yazi"><b>' + baslik + '</b>' + (alt ? '<span>' + alt + '</span>' : '') + '</span>' + (sayac ? '<i class="mn-sayac num" aria-label="' + sayac + ' yeni">' + sayac + '</i>' : '') + OK_SAG + '</a>';
  }
  function mGrup(ad, satirlar) {
    const ic = satirlar.filter(Boolean).join(''); if (!ic) return '';
    return '<section class="mn-grup genis"' + (ad ? ' aria-label="' + ad + '"><h2 class="mn-baslik">' + ad + '</h2>' : '>') + '<div class="mn-kutu">' + ic + '</div></section>';
  }
  // Menü: sağ üstteki profil resminden açılır. Üstte profil, Gelen kutusu; altında beş kategori, her biri kendi sayfasında
  const MENU_KAT = [
    ['antrenman', 'Antrenman ayarları', 'agirlik', 'Program, haftalık plan, takip ve zil'],
    ['beslenme', 'Beslenme', 'catal', 'Günlük hedef, beslenme programı, takviyeler'],
    ['topluluk', 'Topluluk ayarları', 'topluluk', 'Mesajlar, arkadaşlar, hocam, akış'],
    ['uygulama', 'Uygulama ayarları', 'ayar', 'Tema, simge, hatırlatıcılar, hesap'],
    ['comeback', 'COMEBACK.', 'logo', 'Yardım ve görüş, gizlilik, koşullar']
  ];
  function menuKat(kat) {
    const tk = S.takviye || [];
    if (kat === 'antrenman') return mGrup('', [
      mSatir('#/plan', 'program', 'Programım', esc(S.program.ad) + ' · ayrıntılar ve düzenleme'),
      mSatir('#/haftaplan', 'plan', 'Haftalık plan', 'Haftada kaç gün, hangi günler'),
      mSatir('#/ayar/antrenman', 'agirlik', 'Takip ve zil', 'Takip detayı, dinlenme zili, ekran açık kalsın'),
      esIzin() || (hesap && hesap.rol === 'admin') ? mSatir('#/ayar/kamera', 'kamera', 'Kamerayla sayım', 'Eller serbest, ses, hangi hareketler sayılsın') : '',
      mSatir('#/gecmis', 'gecmis', 'Antrenman geçmişi', 'Her antrenman, set set')
    ]) + mGrup('Birlikte', [
      mSatir('#/jam', 'jam', 'Ortak antrenman', 'Arkadaşınla aynı anda, Jam ile'),
      mSatir('#/paylas/grind', 'topluluk', 'Programı Grind’de paylaş', 'Açıklamasıyla akışa koy, istersen profilde sabitle'),
      mSatir('#/paylas', 'gonder', 'Program gönder', 'Arkadaşına programını yolla')
    ]) + (hesap && uyelik().durum !== 'muaf' ? mGrup('Üyelik', [mSatir(askidaMi() ? '#/comeback' : '#/mazeret', 'mola', askidaMi() ? 'Comeback' : 'Ara vereceğim', askidaMi() ? 'Üyeliğin askıda · geri dön' : uyelik().durum === 'mazeret' ? 'Mazeretin açık' : 'Sakatlık, hastalık, tatil: süren işlemesin')]) : '');
    if (kat === 'beslenme') return mGrup('', [
      mSatir('#/hedef', 'hedef', 'Günlük hedef', sayi(S.hedef.kcal) + ' kcal · ' + S.hedef.protein + ' g protein'),
      mSatir('#/bplan', 'catal', 'Beslenme programı', S.bplan ? esc(S.bplan.ad) : 'Yapay zekâ ile hazırla'),
      mSatir('#/takviye', 'takviye', 'Takviyeler', tk.length ? tk.map((x) => esc(x.ad)).slice(0, 3).join(', ') : 'Takviye takibini aç'),
      mSatir('#/bgecmis', 'gecmis', 'Beslenme geçmişi', 'Gün gün ne yedin, ne kadar')
    ]);
    if (kat === 'topluluk') return mGrup('', [
      hesap ? mSatir('#/mesajlar', 'mesaj', 'Mesajlar', okunmamis ? okunmamis + ' okunmamış mesaj' : (hocaMi() ? 'Öğrencilerin ve arkadaşlarınla yazış' : 'Arkadaşlarınla ve hocanla yazış'), okunmamis ? 'kobalt' : '', okunmamis) : '',
      hesap ? (grindIzin() ? mSatir('#/g', 'topluluk', 'COMEBACK. Grind', 'Akış, Keşfet, mesajlar, profil', 'kobalt') : mSatir('#/topluluk', 'topluluk', 'Akış ve gruplar', 'Arkadaşların, Keşfet, grup')) : '',
      hesap ? mSatir('#/arkadas', 'kisi', 'Arkadaşlar', sos.istek ? sos.istek + ' yeni istek' : 'Ekle, istekleri gör', sos.istek ? 'limon' : '', sos.istek) : '',
      hocaMi() ? mSatir('#/hoca', 'ogrenci', 'Hoca paneli', 'Öğrencilerin, programlar, antrenmanlar') : '',
      hesap && hesap.rol === 'koc' && !hesap.hocaBelge ? mSatir('#/hoca-ol', 'kosul', 'Belgeni yükle', 'Son gün ' + hbSonGun(), 'koyu') : '',
      hesap && (hesap.rol === 'uye') ? mSatir('#/hoca-ol', 'ogrenci', 'Hoca ol', 'Belgeni yükle, doğrulanmış hoca ol') : '',
      mSatir(hesap ? '#/g/oku' : '#/topluluk/rehber', 'plan', hesap ? 'Oku' : 'Rehber', hesap ? 'Kısa yazılar: antrenman, beslenme, kas grupları' : 'Her kas grubu için kısa yazılar'),
      mSatir('#/hareketler', 'program', 'Hareket rehberi', 'Bütün hareketler: nasıl yapılır, çalışan kaslar'),
      hesap ? mSatir('#/ayar/topluluk', 'gizlilik', 'Akışta kim görsün', (GORUNUR.find((x) => x[0] === akisAyar()) || ['', ''])[1]) : ''
    ]) + hocaKutu().replace('class="t h130"', 'class="t genis"');
    if (kat === 'uygulama') return mGrup('', [
      mSatir('#/ayar/gorunum', 'gorunum', 'Görünüm', 'Tema, uygulama simgesi, animasyonlar'),
      mSatir('#/ayar/hatirlat', 'zil', 'Hatırlatıcılar', 'Su, takviye, antrenman'),
      mSatir('#/nokta', 'nokta', 'Nokta', nkAcikMi() ? 'Seviye ' + nkSeviye() + ' · dolap, renk, mekân' : 'Yetiştir: kıyafet, renk, mekân'),
      premiumMu() ? mSatir('#/premium', 'yildiz', 'Premium', 'Hediye üyelik · ' + premiumAlt()) : '',
      sgGorunur() ? mSatir('#/saglik', 'hedef', 'Sağlık uygulamaları', sgBagli() ? sgAd() + ' bağlı · adım, koşu, kilo' : 'Apple Sağlık, Health Connect: adım, koşu, kilo') : '',
      mSatir('#/ayar/hesap', 'veri', 'Hesap ve veriler', hesap ? esc(hesap.eposta) : 'Cihazı sıfırla')
    ]);
    if (kat === 'comeback') return mGrup('', [
      mSatir('#/gorus', 'gorus', 'Yardım ve görüş', 'Sorun, hata, öneri · hepsini okuyoruz'),
      mSatir('gizlilik.html', 'gizlilik', 'Gizlilik', 'Hangi veriyi neden saklıyoruz'),
      mSatir('kosullar.html', 'kosul', 'Kullanım koşulları', 'Kurallar, devam kuralı, sorumluluklar'),
      hesap && hesap.rol === 'admin' ? mSatir('#/yonetim', 'yonetim', 'Yönetim', 'Yalnızca sen görürsün', 'koyu') : '',
      hesap && hesap.rol === 'admin' ? mSatir('#/deneme/kamera', 'program', 'Kamera denemesi', 'Tekrar sayacı · yalnızca sen görürsün') : ''
    ]) + '<p class="mn-soz genis">Make the COMEBACK<span class="nokta">.</span></p>';
    return '';
  }
  function ekranMenuKat(kat) {
    if (!S.profil) return ekranKarsilama();
    const k = MENU_KAT.find((x) => x[0] === kat); if (!k) { location.hash = '#/profil'; return ''; }
    return ust(geri('#/profil', 'Menüye dön'), '<span class="alt">Menü</span>') + '<h1 class="baslik">' + (kat === 'comeback' ? 'COMEBACK' : esc(k[1])) + '<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + menuKat(kat) + '</div>' + (kat === 'comeback' ? surumNot() : '');
  }
  function ekranProfil() {
    if (!S.profil) return ekranKarsilama();
    const p = S.profil; const n = hesap ? gelenSayi() : 0;
    const kilo = S.kilo.length ? S.kilo[S.kilo.length - 1].kg : p.kilo;
    return ust(geri('#/', 'Ana sayfaya dön'), '<span class="alt">Menü</span>') +
      '<div class="izgara mn-sayfa">' +
      '<a class="t genis mn-profil" href="' + (hesap ? '#/g/profil' : '#/profilim') + '">' + benAvatar('buyuk') + '<span class="mn-yazi"><b>' + esc(p.ad || 'Profilim') + isimEk({ vt: p.vitrin && benimRozet(p.vitrin) ? p.vitrin : '', un: hesap && hesap.unvan }) + '</b><span class="num">' + p.yas + ' yaş · ' + p.boy + ' cm · ' + sayi(kilo, 1) + ' kg</span><span>Profilim · düzenle, rozetler, bilgiler</span></span>' + OK_SAG + '</a>' +
      (hesap ? '<a class="t genis mn-gelen' + (n ? ' yeni' : '') + '" href="#/bildirim"><span class="mn-zil" aria-hidden="true"><svg viewBox="0 0 24 24">' + MIK.zil + '</svg></span><span class="mn-yazi"><b>Gelen kutusu</b><span>' + (n ? 'Sana gelen ' + n + ' yeni şey var' : 'İstekler, davetler, programlar, mesajlar') + '</span></span>' + (n ? '<i class="mn-sayac num" aria-label="' + n + ' yeni">' + n + '</i>' : '') + OK_SAG + '</a>' : '') +
      mGrup('', MENU_KAT.map((k) => mSatir('#/menu/' + k[0], k[2], k[1], k[3]))) +
      '</div>' + surumNot();
  }
  const surumNot = () => '<p class="surum-not" data-act="surum-tik">COMEBACK. · sürüm ' + uygSurum + '</p>';
  // Hesap ayarları: şifre ve e-posta değiştirme (tek seferde biri açık)
  let hesapForm = ''; let hfMesaj = '';
  function hesapDegisKutu() {
    if (!hesap || hesap.rol === 'demo') return '';
    const satir = (ne, b, a) => '<button type="button" class="ayar-satir" data-act="hf-ac" data-ne="' + ne + '" aria-expanded="' + (hesapForm === ne) + '" style="background:none;padding:12px 0;border-top:1px solid var(--zemin)"><span class="yigin" style="min-width:0"><b>' + b + '</b><span class="ik">' + a + '</span></span>' + (hesapForm === ne ? '' : OK_SAG) + '</button>';
    const dugme = (y) => '<p class="hata" id="formHata" role="alert" hidden></p><div class="satir" style="flex-direction:row;gap:8px"><button type="button" class="btn cerceve" data-act="hf-kapat" style="flex:1">Vazgeç</button><button class="btn ana" id="formBtn" type="submit" style="flex:1">' + y + '</button></div>';
    let ic = '';
    if (hesapForm === 'sifre') ic = '<form data-form="sifre-degistir" class="hf-form" novalidate>' + sifreAlani('eski', 'current-password', 'Mevcut şifren') + sifreAlani('yeni', 'new-password', 'Yeni şifre · en az 8 karakter') + sifreAlani('yeni2', 'new-password', 'Yeni şifre tekrar') + '<span class="ik">Değişince diğer cihazlardaki oturumların kapanır; bu telefonda açık kalırsın.</span>' + dugme('Şifreyi değiştir') + '</form>';
    else if (hesapForm === 'eposta') ic = hfMesaj ? '<div class="hf-form"><b>Gelen kutuna bak.</b><span class="ik" style="line-height:1.5">' + esc(hfMesaj) + ' Bağlantı 60 dakika geçerli; gereksiz klasörüne de bak.</span><button type="button" class="btn cerceve" data-act="hf-kapat" style="align-self:flex-start;min-height:40px">Tamam</button></div>'
      : '<form data-form="eposta-degistir" class="hf-form" novalidate><label class="t genis alan"><span>Yeni e-posta</span><input name="eposta" type="email" autocomplete="email" inputmode="email" required placeholder="ornek@eposta.com" style="font-size:20px;letter-spacing:-.01em"></label>' + sifreAlani('sifre', 'current-password', 'Onay için şifren') + '<span class="ik">Yeni adrese bir onay bağlantısı gönderiyoruz. Bağlantıyı açana kadar e-postan değişmez; eski adresine de haber veririz.</span>' + dugme('Bağlantı gönder') + '</form>';
    return '<div class="t genis" style="gap:0;padding-bottom:4px"><span class="k" style="padding-bottom:6px">Giriş bilgileri</span>' +
      satir('sifre', 'Şifreyi değiştir', 'Mevcut şifrenle yeni şifre belirle') + (hesapForm === 'sifre' ? ic : '') +
      satir('eposta', 'E-postayı değiştir', esc(hesap.eposta)) + (hesapForm === 'eposta' ? ic : '') + '</div>';
  }
  let bildOnceki = 0;
  function ekranBildirim() {
    if (sonRota !== 'bildirim') bildOnceki = bildGor();
    const l = [];
    if (sos.istek) l.push(['#/arkadas', 'ogrenci', sos.istek + ' arkadaşlık isteği', 'Bak, kabul et ya da geç', 'limon']);
    if (okunmamis) l.push(['#/mesajlar', 'mesaj', okunmamis + ' okunmamış mesaj', 'Aç, oku', 'kobalt']);
    if (hocaDurum && hocaDurum.atanan) l.push(['#/hoca-program', 'program', 'Hocan program gönderdi', esc(hocaDurum.atanan.program.ad || 'Yeni program') + ' · bak, beğenirsen kabul et', 'koyu']);
    (gelenler || []).forEach((a) => l.push(['#/gelen/' + a.id, 'gonder', esc(a.gonderen) + ' sana program gönderdi', esc(a.program.ad || 'Program') + ' · bak, beğenirsen al', '']));
    bild.durt.forEach((d) => l.push(['#/topluluk/grup/' + encodeURIComponent(d.grup), 'jam', esc(d.ad) + ': Bekliyoruz.', esc(d.grupAd) + ' · ' + zamanOnce(d.zaman), d.zaman > bildOnceki ? 'limon' : '']));
    try { localStorage.setItem(BILD_GOR, String(Date.now())); } catch (e) { /* yok */ } setTimeout(navRozet, 0);
    return ust(geri('#/profil'), '<span class="alt">Menü</span>') + '<h1 class="baslik">Gelen kutusu<span class="nokta">.</span></h1>' +
      '<div class="izgara">' + (l.length ? mGrup('', l.map((x) => mSatir(x[0], x[1], x[2], x[3], x[4]))) : bosEkran('Yeni bir şey yok', 'Arkadaş istekleri, gruptan gelen "Bekliyoruz.", sana gönderilen programlar ve mesajlar burada toplanır.')) + '</div>';
  }
  // grup davet bağlantısı (#/katil/<kod>): katılmadan önce bir kez sor
  function ekranGrupDavet(kod) {
    return ust(geri('#/topluluk/grup')) + '<h1 class="baslik">Grup daveti<span class="nokta">.</span></h1><div class="izgara">' +
      '<div class="t genis kobalt"><span class="k">Davet kodu</span><span class="orta num" style="letter-spacing:.08em">' + esc(kod) + '</span><span class="ik" style="color:inherit;opacity:.85">Katılınca grubun haftalık hedefine ortak olursun; bitirdiğin antrenmanlar gruba düşer.</span></div>' +
      '<button class="btn ana buyuk-btn genis" data-act="gr-davet-katil" data-kod="' + esc(kod) + '">Gruba katıl' + IK.ok + '</button>' +
      '<a class="metin-btn genis" href="#/topluluk/grup" style="text-align:center;color:var(--ikincil)">Şimdi değil</a></div>';
  }
  // e-posta değişikliği onayı (#/eposta/<token>): girişli ya da girişsiz açılabilir
  let epOnay = null;
  function ekranEpostaOnay(token) {
    if (!epOnay || epOnay.token !== token) {
      epOnay = { token, durum: 'yuk' };
      istek('eposta-onay', 'POST', { token }).then((r) => { epOnay.durum = r.ok ? 'ok' : 'hata'; epOnay.metin = r.ok ? r.j.eposta : (r.j.hata || 'Onaylanamadı.'); if (r.ok && hesap) hesap.eposta = r.j.eposta; render(); })
        .catch(() => { epOnay.durum = 'hata'; epOnay.metin = 'Bağlantı kurulamadı. İnternetini kontrol edip sayfayı yenile.'; render(); });
    }
    const don = hesap ? '<a class="btn ana buyuk-btn genis" href="#/ayar/hesap">Hesap ayarlarına dön' + IK.ok + '</a>' : '<a class="btn ana buyuk-btn genis" href="#/giris">Giriş yap' + IK.ok + '</a>';
    return ust(geri(hesap ? '#/ayar/hesap' : '#/', 'Geri'), '<span class="alt">E-posta onayı</span>') +
      (epOnay.durum === 'yuk' ? '<h1 class="baslik">Onaylanıyor<span class="nokta">.</span></h1>' + iskelet(1)
        : epOnay.durum === 'ok' ? '<h1 class="baslik">E-postan değişti<span class="nokta">.</span></h1><div class="izgara"><div class="t genis kobalt"><span class="k">Yeni adresin</span><b style="font-size:18px;word-break:break-all">' + esc(epOnay.metin) + '</b><span class="ik" style="color:inherit;opacity:.85">Bundan sonra bu adresle giriş yaparsın.</span></div>' + don + '</div>'
        : '<h1 class="baslik">Olmadı<span class="nokta">.</span></h1><div class="izgara"><div class="t genis"><span class="ik" style="font-size:15px;line-height:1.5">' + esc(epOnay.metin) + '</span></div>' + don + '</div>');
  }
  // hesap silindikten sonra: sakin bir veda, suçlama yok
  function ekranVeda() {
    return '<div class="veda"><div class="veda-logo">' + logo + '</div><h1 class="baslik">Hesabın silindi<span class="nokta">.</span></h1>' +
      '<p class="ik" style="font-size:16px;line-height:1.55;max-width:34ch">Bütün kayıtların sunucudan kalıcı olarak kaldırıldı. Buraya kadar yürüdüğün yol yine de senin.</p>' +
      '<p style="font-size:16px;font-weight:700;line-height:1.5;max-width:34ch;margin:0">Dönmek istediğin gün kapı açık. Sıfırdan başlamak da bir comeback.</p>' +
      '<a class="btn cerceve" href="#/" style="align-self:flex-start;margin-top:8px">Başa dön</a></div>';
  }
  const SIL_NEDEN = ['Kullanmıyorum', 'Aradığımı bulamadım', 'Fazla karışık', 'Başka uygulamaya geçiyorum', 'Gizlilik', 'Diğer'];
  let silNeden = '';
  // Profilim: kişisel bilgiler, hesap; silme ve sıfırlama en altta kapalı bölümde
  let silSet = null, silSetZ = 0;
  let veriAcik = false;
  function profilResimKutu() {
    return (hesap ? '<div class="t genis pf-resim">' + benAvatar('dev' + (avatarYuk ? ' yukleniyor' : '')) + '<div class="yigin" style="gap:8px;min-width:0"><span class="k">Profil resmi</span><span class="ik" style="line-height:1.45">Akışta, mesajlarda ve ortak antrenmanda görünür.</span><div class="haplar"><label class="btn ana kucuk" style="cursor:pointer"><input type="file" accept="image/*" data-in="avatar" class="gizli">' + (hesap.foto ? 'Değiştir' : 'Resim seç') + '</label>' + (hesap.foto ? '<button class="btn cerceve kucuk" data-act="avatar-sil">Kaldır</button>' : '') + '</div>' + (hocaMi() ? '<a class="metin-btn kucuk-metin hs-sec-bag" href="#/hoca-avatar">Fotoğraf yerine hoca silüeti seç' + IK.ok + '</a>' : '') + '</div></div>' : '');
  }
  function profilBilgiKutu() {
    const p = S.profil;
    const ad = { kas: 'Kas kazanmak', yag: 'Yağ yakmak', guc: 'Güçlenmek', kondisyon: 'Kondisyon' }[p.hedef];
    const spor = { fitness: 'Fitness', futbol: 'Futbol', basketbol: 'Basketbol', kosu: 'Koşu', yuzme: 'Yüzme', dovus: 'Dövüş sporları' }[p.spor];
    const kilo = S.kilo.length ? S.kilo[S.kilo.length - 1].kg : p.kilo;
    return '<div class="t koyu genis num"><span class="k">Bilgilerin</span><span style="font-weight:700;font-size:15px">' + (p.cinsiyet === 'k' ? 'Kadın' : 'Erkek') + ' · ' + p.yas + ' yaş · ' + p.boy + ' cm · ' + sayi(kilo, 1) + ' kg</span><span class="ik">' + ad + ' · ' + spor + ' · haftada ' + p.gun + ' gün' + ((p.odak || []).length ? ' · odak: ' + p.odak.map((o) => (M.ODAK[o] ? M.ODAK[o].ad : o).toLowerCase()).join(', ') : '') + ((p.sakatlik || []).length ? ' · dikkat: ' + p.sakatlik.map((k) => (K.SAKATLIK.find((x) => x[0] === k) || [k, k])[1].toLowerCase()).join(', ') : '') + '</span></div>';
  }
  const profilBaglar = () => mGrup('Profil', [
    hesap ? mSatir('#/kisi/' + encodeURIComponent(hesap.id) + '/onizle', 'gorunum', 'Başkaları böyle görür', 'Açık profilinin önizlemesi') : '',
    mSatir('#/kurulum', 'kisi', 'Bilgilerimi güncelle', 'Kilo, boy, yaş, spor'),
    mSatir('#/hedef', 'hedef', 'Hedefimi değiştir', 'Kas, yağ yakma, gün, odak, çalışma yeri')
  ]);
  // hesapsız (çevrimdışı) kullanımda eski tek sayfa; hesap varken #/profilim → Grind profilinin "Bilgiler" sekmesi
  function ekranProfilim() {
    if (!S.profil) return ekranKarsilama();
    return ust(geri('#/profil'), '<span class="alt">Profilim</span>') +
      '<div class="izgara">' + profilHero() + profilSayilar() + profilBrans() + profilRozetler() + profilResimKutu() + profilBilgiKutu() + profilBaglar() + kadiKutu() + '</div>';
  }
  function veriBolum() {
    return !veriAcik ? '<button class="mn-satir mn-dugme" data-act="veri-ac" aria-expanded="false"><span class="mn-ik"><svg viewBox="0 0 24 24" aria-hidden="true">' + MIK.veri + '</svg></span><span class="mn-yazi"><b>Hesap ve veriler</b><span>Hesabı silme, cihazı sıfırlama</span></span>' + OK_SAG + '</button>'
      : '<div class="t genis" style="gap:12px"><div class="satir" style="flex-direction:row;align-items:center"><span class="k">Hesap ve veriler</span><button class="metin-btn kucuk-metin" data-act="veri-kapat" aria-expanded="true" style="color:var(--ikincil)">Kapat</button></div>' +
        (hesap ? (silAcik ? '<form data-form="hesap-sil" novalidate style="display:flex;flex-direction:column;gap:10px"><span class="k" style="color:var(--hata)">Hesabı kalıcı sil</span><span style="font-size:14px;line-height:1.5">Hesabın, programın, öğün ve antrenman kayıtların, paylaşımların, arkadaşlıkların ve sağlık verilerin sunucudan kalıcı olarak silinir. Bu geri alınamaz.</span><span class="k" style="padding-top:4px">Neden ayrılıyorsun? · isteğe bağlı</span><div class="haplar">' + SIL_NEDEN.map((x) => '<button type="button" class="hap" data-act="sil-neden" data-deger="' + x + '" aria-pressed="' + (silNeden === x) + '">' + x + '</button>').join('') + '</div><span class="ik">Yazdığın neden adınla eşleşmeden saklanır; bir sonrakini daha iyi yapmamıza yarar.</span>' + sifreAlani('sifre', 'current-password', 'Onay için şifren') + '<p class="hata" id="formHata" role="alert" hidden></p><div class="satir" style="flex-direction:row;gap:8px"><button type="button" class="btn cerceve" data-act="sil-kapat" style="flex:1">Vazgeç</button><button class="btn" id="formBtn" type="submit" style="flex:1;background:var(--hata);color:#fff">Kalıcı sil</button></div></form>'
          : '<div class="yigin" style="gap:4px"><b>Hesabımı sil</b><span class="ik">Hesabın ve sunucudaki bütün kayıtların kalıcı olarak silinir.</span><button class="btn cerceve" data-act="sil-ac" style="align-self:flex-start;min-height:40px;color:var(--hata)">Hesabımı sil</button></div>') : '') +
        '<div class="yigin" style="gap:4px;border-top:1px solid var(--zemin);padding-top:12px"><b>Bu cihazdaki verileri sıfırla</b><span class="ik">' + (hesap ? 'Programın ve bütün kayıtların sıfırlanır, hesabın da bu boş hâliyle eşitlenir. Hesabın açık kalır, baştan kurulum yaparsın.' : 'Bu telefondaki bütün kayıtlar silinir.') + '</span><button class="btn cerceve" data-act="sifirla" style="align-self:flex-start;min-height:40px;color:var(--hata)">' + (sifirOnay ? 'Emin misin? Tekrar bas' : 'Verileri sıfırla') + '</button></div></div>';
  }
  // ayar alt sayfaları: her biri tek konu
  // antrenman kartı arka planı: varsayılan kobalt ışık (gün türüne göre desenli); ötekiler her gün için tek ve sabit
  const AK_STIL = [['isik', 'Kobalt ışık'], ['duz', 'Düz kobalt'], ['gece', 'Gece'], ['celik', 'Çelik']];
  const akStil = () => { const s = (S.ayar || {}).akKart; return AK_STIL.some((x) => x[0] === s) ? s : 'isik'; };
  function akStilSecici() {
    return '<div class="t genis" style="gap:10px"><span class="k">Antrenman kartı</span><div class="ak-stiller" role="group" aria-label="Antrenman kartının arka planı">' + AK_STIL.map((x) => '<button type="button" class="ak-stil" data-act="ak-stil" data-deger="' + x[0] + '" aria-pressed="' + (akStil() === x[0]) + '"><i class="ak-on ak-on-' + x[0] + '" aria-hidden="true"></i><span>' + x[1] + '</span></button>').join('') + '</div><span class="ik">Antrenman sekmesindeki gün kartının arka planı. Kobalt ışıkta desen günün türüne göre değişir; ötekilerde her gün aynıdır.</span></div>';
  }
  /* --- Ayarlar → Kamerayla sayım (#/ayar/kamera): eller serbest, ses, model ve hareket başına aç/kapa --- */
  let kzAra = ''; let kzSuz = 'hepsi';
  const kzYer = (h) => { const ev = (K.ORTAM.ev || {}).ekipman || [], dis = (K.ORTAM.dis || {}).ekipman || []; return h.ekipman.every((e) => ev.indexOf(e) >= 0) ? 'ev' : h.ekipman.every((e) => ev.indexOf(e) >= 0 || dis.indexOf(e) >= 0) ? 'dis' : 'salon'; };
  const KZ_DURUM = { iyi: 'Rahat sayılır', dene: 'Sayılır · koşulu zor', sure: 'Süre tutulur' };
  function kzTum() {
    if (!km.mod) return [];
    return rbTum().map((h) => { const b = km.mod.kameraBilgi(h.id, h.tip); return { h, b, yer: kzYer(h) }; });
  }
  function kzListe() {
    if (!km.mod) return '<p class="ik" style="padding:12px 0">Hareketler hazırlanıyor…</p>';
    const sozcuk = normal(kzAra).split(' ').filter(Boolean); const kap = kmAyar().kapali || {};
    const l = kzTum().filter((x) => x.b.durum !== 'yok').filter((x) => kzSuz === 'hepsi' || (kzSuz === 'acik' ? !kap[x.h.id] : kzSuz === 'kapali' ? !!kap[x.h.id] : kzSuz === 'ev' ? x.yer !== 'salon' : x.yer === 'salon'))
      .filter((x) => !sozcuk.length || sozcuk.every((w) => hAra(x.h).indexOf(w) >= 0))
      .sort((a, c) => (a.b.durum === 'sure') - (c.b.durum === 'sure') || (a.b.durum === 'dene') - (c.b.durum === 'dene') || a.h.ad.localeCompare(c.h.ad, 'tr'));
    const acikSay = l.filter((x) => !kap[x.h.id]).length;
    return '<div class="satir pd-sonuc"><span class="ik num">' + l.length + ' hareket · ' + acikSay + ' açık</span>' + (l.length ? '<span class="kz-toplu"><button class="metin-btn kucuk-metin" data-act="kz-toplu" data-deger="ac">Hepsini aç</button><button class="metin-btn kucuk-metin" data-act="kz-toplu" data-deger="kapa">Hepsini kapat</button></span>' : '') + '</div>' +
      '<div class="t" style="padding:2px 16px">' + (l.length ? l.map((x) => '<button class="ayar-satir kz-satir" data-act="kz-hareket" data-id="' + esc(x.h.id) + '" aria-pressed="' + !kap[x.h.id] + '"><span class="yigin" style="min-width:0"><b>' + esc(x.h.ad) + '</b><span class="ik">' + esc([x.h.tr || '', KZ_DURUM[x.b.durum] || '', x.b.kural && km.mod.KURAL[x.b.kural] ? km.mod.KURAL[x.b.kural].ad : '', x.b.iki ? 'iki taraf' : ''].filter(Boolean).join(' · ')) + '</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button>').join('') : '<p class="ik" style="padding:14px 0">Bu aramada hareket yok.</p>') + '</div>';
  }
  function ekranKameraAyar() {
    if (!km.mod) kmModYukle().then(() => { if (location.hash === '#/ayar/kamera') { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }, () => {});
    const a = kmAyar(); const yok = km.mod ? kzTum().filter((x) => x.b.durum === 'yok') : [];
    const anahtar = (act, acik, baslik, alt, ust) => '<button class="ayar-satir" data-act="' + act + '" aria-pressed="' + !!acik + '" style="background:none;padding:12px 0;' + (ust ? 'border-top:1px solid var(--zemin)' : '') + '"><span class="yigin" style="min-width:0"><b>' + baslik + '</b><span class="ik">' + alt + '</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button>';
    const MODEL = [['oto', 'Otomatik'], ['hassas', 'Hassas'], ['hizli', 'Hızlı']];
    return ust(geri('#/menu/antrenman'), '<span class="alt">Antrenman</span>') + '<h1 class="baslik">Kamerayla sayım<span class="nokta">.</span></h1>' +
      '<p class="ik" style="margin:-4px 0 14px;line-height:1.5">Telefonu seni görecek bir yere koy; kamera tekrarlarını sayar, hedefte dinlenmeyi başlatır. Görüntü telefondan çıkmaz, kaydedilmez.</p><div class="izgara">' +
      '<div class="t genis" style="padding:4px 16px">' +
        anahtar('km-antr', esIzin(), 'Antrenmanda kullan', 'Isınma ekranında “Kamerayla say” görünür.') +
        anahtar('km-tik', kmTikAcik(), 'Her tekrarda tık sesi', 'Sayılan her tekrarda kısa bir tık. Yarım tekrarda çalmaz.', true) +
      '</div>' +
      '<div class="t genis" style="gap:10px"><span class="k">Sesli söyle</span><div class="haplar">' + KM_SES.map((x) => '<button class="hap" data-act="km-ses" data-ses="' + x[0] + '" aria-pressed="' + (kmSesTur() === x[0]) + '">' + x[1] + '</button>').join('') + '</div></div>' +
      '<div class="t genis" style="gap:10px"><span class="k">Doğruluk</span><div class="haplar">' + MODEL.map((x) => '<button class="hap" data-act="km-model" data-deger="' + x[0] + '" aria-pressed="' + (kmModelAyar() === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
        '<span class="ik" style="line-height:1.45">' + (kmModelAyar() === 'hassas' ? 'Daha doğru model. Eski telefonlarda ısınabilir, yavaşlayabilir.' : kmModelAyar() === 'hizli' ? 'Hafif model. Pil ve ısı için iyi; hızlı ve küçük hareketleri daha çok kaçırır.' : 'Önce hassas model; telefonun yetişemezse kendiliğinden hızlıya geçer.' + (a.yavas ? ' Bu telefonda hızlı model kullanılıyor.' : '')) + '</span></div>' +
      '<a class="btn cerceve genis" href="#/deneme/kamera" style="justify-content:center">Kamerayı dene</a>' +
      '<div class="t genis" style="gap:4px"><span class="k">Hareketler</span><span class="ik" style="line-height:1.45">Kapattığın harekette kamera saymaz; set bitince “Seti bitir”e dokunursun.</span></div>' +
      '<label class="t rb-ara genis" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><input id="kzAra" type="search" autocomplete="off" placeholder="Hareket ara" value="' + esc(kzAra) + '"></label>' +
      '<div class="haplar genis">' + [['hepsi', 'Hepsi'], ['ev', 'Ev'], ['salon', 'Salon'], ['acik', 'Açık'], ['kapali', 'Kapalı']].map((x) => '<button class="hap" data-act="kz-suz" data-deger="' + x[0] + '" aria-pressed="' + (kzSuz === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div class="genis" id="kzListe">' + kzListe() + '</div>' +
      (yok.length ? '<details class="t genis kz-yok"><summary><span class="k">Kamerayla sayılamayanlar · ' + yok.length + '</span></summary><ul>' + yok.map((x) => '<li><b>' + esc(x.h.ad) + '</b><span class="ik">' + esc(x.b.neden || '') + '</span></li>').join('') + '</ul></details>' : '') +
      '</div>';
  }
  function ekranAyar(bolum) {
    if (!S.profil) return ekranKarsilama();
    if (bolum === 'kamera') return ekranKameraAyar();
    const B = { antrenman: 'Takip ve zil', gorunum: 'Görünüm', hatirlat: 'Hatırlatıcılar', hesap: 'Hesap', topluluk: 'Akış' };
    if (!B[bolum]) bolum = 'antrenman';
    let ic = '';
    if (bolum === 'antrenman') ic =
      '<div class="t genis" style="gap:10px"><span class="k">Antrenman takibi</span><div class="haplar">' + Object.keys(TAKIP).map((k) => '<button class="hap" data-act="takip-sec" data-deger="' + (k === takipVarsayilan() ? '' : k) + '" aria-pressed="' + (takipSeviye() === k) + '">' + TAKIP[k][0] + (k === takipVarsayilan() ? ' · seviyene göre' : '') + '</button>').join('') + '</div>' +
        '<span class="ik">' + TAKIP[takipSeviye()][1] + '</span>' +
        (kilitVar() ? '<button class="ayar-satir" data-act="ekran-acik" aria-pressed="' + ekranAcikAyar() + '" style="background:none;padding:12px 0 0;margin-top:6px;border-top:1px solid var(--zemin)"><span class="yigin" style="min-width:0"><b>Antrenmanda ekran açık kalsın</b><span class="ik">Antrenman sürerken telefon kendiliğinden kararmaz. Bitirince normale döner.</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button>' : '') +
        (bildirimVar() ? '<button class="ayar-satir" data-act="din-bildirim" aria-pressed="' + dinBildirimAcik() + '" style="background:none;padding:12px 0 0;margin-top:6px;border-top:1px solid var(--zemin)"><span class="yigin" style="min-width:0"><b>Uygulamadan çıkınca dinlenme bildirimi</b><span class="ik">Dinlenirken telefonu kilitlersen süre bitince tek bildirim gelir. Uygulama açıkken bildirim gelmez.</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button>' : '') +
        '</div>' +
      '<div class="t genis" style="gap:10px"><span class="k">Zil · dinlenme bitince çalan ses</span><div class="haplar">' + Object.keys(SESLER).map((k) => '<button class="hap" data-act="ses-sec" data-deger="' + k + '" aria-pressed="' + (sesTur() === k) + '">' + SESLER[k][0] + '</button>').join('') + '</div>' +
        '<span class="k" style="margin-top:6px">Ses seviyesi</span><div class="haplar">' + Object.keys(SEVIYE).map((k) => '<button class="hap" data-act="ses-seviye" data-deger="' + k + '" aria-pressed="' + (sesSeviye() === k) + '">' + SEVIYE[k][0] + '</button>').join('') + '</div>' +
        '<span class="ik">Dokununca bir kez çalar. Titreşim her zaman açık. Müzik dinlerken ses gelince müzik kısa süre kısılır, sonra devam eder (iPhone’da iOS 16.4 ve üstü).</span>' +
        '</div>' +
      '';
    else if (bolum === 'topluluk') ic =
      (hesap ? '<div class="t genis" style="gap:10px"><span class="k">Akış · bitirdiğin antrenmanı kimler görsün</span><div class="haplar">' + GORUNUR.map((x) => '<button class="hap" data-act="akis-ayar" data-deger="' + x[0] + '" aria-pressed="' + (akisAyar() === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
        '<span class="ik">Antrenmanın adı, süresi, set sayısı, toplam kilo, ilk üç hareket ve rekor sayısı paylaşılır. Vücut ölçülerin, ağrıların ve notların paylaşılmaz.</span></div>' : '') +
      (hesap ? (grGizli == null ? (tistek('gizlilik').then((r) => { if (r.ok) { grGizli = !!r.j.gizli; if (location.hash === '#/ayar/topluluk') render(); } }), '') : '') +
        '<div class="t genis" style="gap:4px"><button class="ayar-satir" data-act="gr-gizli" aria-pressed="' + !!grGizli + '" style="background:none;padding:4px 0"><span class="yigin" style="gap:2px;text-align:left"><b>Gizli profil</b><span class="ik">Açıkken paylaşımlarını yalnızca arkadaşların görür, Keşfet’e düşmez.</span></span><span class="anahtar" aria-hidden="true"><i></i></span></button></div>' : '') +
      '';
    else if (bolum === 'gorunum') ic =
      temaSecici() +
      akStilSecici() +
      simgeSecici() +
      '<div class="t genis" style="gap:10px"><span class="k">Animasyonlar</span><div class="haplar">' + [['', 'Tam'], ['az', 'Az']].map((x) => '<button class="hap" data-act="anim-sec" data-deger="' + x[0] + '" aria-pressed="' + (((S.ayar || {}).anim || '') === x[0]) + '">' + x[1] + '</button>').join('') + '</div><span class="ik">' + (sistemAzHareket ? 'Telefonunda “hareketi azalt” açık; animasyonlar zaten sade.' : 'Az: açılış perdesi, geri sayım, kutlama ve geçiş hareketleri kapanır; sayaçlar ve gerekli geri bildirim kalır.') + '</span></div>' +
      ekleKutu(true);
    else if (bolum === 'hatirlat') ic = hatirlatKutu();
    else {
      const veri = veriBolum();
      ic =
      (hesap ? '<div class="t genis satir" style="flex-direction:row"><div class="yigin" style="min-width:0"><span class="k">Hesap</span><b style="overflow:hidden;text-overflow:ellipsis">' + esc(hesap.eposta) + '</b><span class="ik">Kayıtların hesabında saklanıyor.</span></div><button class="btn cerceve" data-act="cikis" style="min-height:44px;flex-shrink:0">Çıkış yap</button></div>' : '') +
      hesapDegisKutu() +
      (hesap ? '<div class="t genis satir" style="flex-direction:row"><div class="yigin" style="min-width:0"><span class="k">Yapay zekâ izni</span><b>' + (hesap.aiOnay ? 'Açık' : 'Kapalı') + '</b><span class="ik">Koç, fotoğrafla kalori ve program kurma için verilerin Anthropic’e (ABD) gider.</span></div><button class="btn cerceve" data-act="ai-izin" style="min-height:44px;flex-shrink:0">' + (hesap.aiOnay ? 'Kapat' : 'Aç') + '</button></div>' : '') +
      '<div class="genis" style="display:flex;flex-direction:column;margin-top:18px">' + (veriAcik ? veri : '<div class="mn-kutu">' + veri + '</div>') + '</div>' +
      '<div class="genis hesap-alt"><a href="#/gorus">Yardım ve görüş</a><a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik</a><a href="kosullar.html" target="_blank" rel="noopener">Kullanım koşulları</a></div>' +
      '';
    }
    return ust(geri('#/menu/' + ({ antrenman: 'antrenman', topluluk: 'topluluk' }[bolum] || 'uygulama'))) + '<h1 class="baslik">' + B[bolum] + '<span class="nokta">.</span></h1><div class="izgara">' + ic + '</div>';
  }

  /* ---------- hafta kartları ve haftalık kapanış ----------
     Hafta bitince (pazar akşamı ya da pazartesi ilk açılış) planı tamamlayan, aşan ya da aradan sonra geri dönen
     kişiye tam ekran kapanış ve numaralı bir hafta kartı. Kartlar İlerleme'de koleksiyon olarak birikir; paylaşım yok. */
  function haftaNo(d0) { const d = new Date(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate())); const g = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - g); const y = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return Math.ceil(((d - y) / 864e5 + 1) / 7); }
  function haftaSonucu(bas) {
    const y = haftaYapilan(bas); if (!y) return null; const hedef = haftaHedefi(bas);
    const g1 = new Date(bas); g1.setDate(g1.getDate() - 7); const g2 = new Date(bas); g2.setDate(g2.getDate() - 14);
    let tur = null;
    if (y > hedef) tur = 'asti'; else if (y >= hedef) tur = 'tuttu';
    else if (!haftaYapilan(g1) && !haftaYapilan(g2) && Object.keys(S.gunluk).some((k) => k < tarihKey(g2) && S.gunluk[k].antrenman)) tur = 'dondu';
    if (!tur) return null;
    const p = (S.haftaPlan || {})[tarihKey(bas)];
    const gunler = []; for (let i = 0; i < 7; i++) { const d = new Date(bas); d.setDate(d.getDate() + i); const gg = S.gunluk[tarihKey(d)]; gunler.push(gg && gg.antrenman ? 2 : p && p.gunler.indexOf(i) >= 0 ? 1 : 0); }
    return { hafta: tarihKey(bas), yil: bas.getFullYear(), no: haftaNo(bas), tur, hedef, yapilan: y, gunler };
  }
  const KART_AD = { tuttu: 'Tuttun', asti: 'Aştın', dondu: 'Geri döndün' };
  function kartHtml(k, cls) {
    const b = new Date(k.hafta + 'T12:00:00'); const son = new Date(b); son.setDate(son.getDate() + 6);
    const ar = b.getDate() + (b.getMonth() !== son.getMonth() ? ' ' + AY[b.getMonth()] : '') + '–' + son.getDate() + ' ' + AY[son.getMonth()];
    return '<div class="hkart t-' + k.tur + (cls ? ' ' + cls : '') + '"><div class="hkart-ust num"><span>COMEBACK. ' + k.yil + '</span><span>#' + String(k.no).padStart(2, '0') + '</span></div>' +
      '<div class="hkart-desen" aria-hidden="true"><span class="hkart-no num">' + k.yapilan + '</span></div>' +
      '<div class="hkart-ad">' + KART_AD[k.tur] + '<span class="nokta">.</span></div>' +
      '<div class="hkart-alt num"><span>' + ar + '</span><span>' + k.yapilan + ' / ' + k.hedef + '</span></div>' +
      '<div class="hkart-gun" aria-hidden="true">' + k.gunler.map((x) => '<i class="g' + x + '"></i>').join('') + '</div></div>';
  }
  function kartKoleksiyon() {
    const l = (S.kartlar || []).slice().reverse();
    return '<div class="t genis" style="gap:10px"><div class="satir"><span class="k">Hafta kartların</span><span class="k num">' + l.length + '</span></div>' +
      (l.length ? '<div class="hkart-liste">' + l.map((k) => '<button type="button" class="hkart-btn" data-act="kart-ac" data-h="' + k.hafta + '" aria-label="' + k.yil + ' ' + k.no + '. hafta kartı: ' + KART_AD[k.tur] + '">' + kartHtml(k, 'mini') + '</button>').join('') + '</div>'
        : '<span class="ik">Haftalık planını tamamladığın her hafta numaralı bir kart kazanırsın. Aşarsan ya da aradan sonra dönersen kartın değişir.</span>') + '</div>';
  }
  function kapanisGoster(k, yeni) {
    const eski = document.getElementById('kapanis'); if (eski) eski.remove();
    const baslik = { tuttu: 'Planını tamamladın', asti: 'Planını aştın', dondu: 'Geri döndün' }[k.tur];
    const alt = k.tur === 'dondu' ? 'Aradan sonra bu hafta ' + k.yapilan + ' antrenman. En zor set buydu.' : k.hedef + ' dedin, ' + k.yapilan + ' yaptın. ' + (k.tur === 'asti' ? 'Fazlası senden.' : 'Kimse izlemedi, sen yine geldin.');
    const el = document.createElement('div'); el.id = 'kapanis'; el.className = 'kapanis t-' + k.tur; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', baslik);
    el.innerHTML = '<div class="kp-sahne">' + (yeni ? '<div class="kp-bir"><span class="k num">' + k.yil + ' · ' + k.no + '. hafta</span><span class="kp-sayi num" data-say="' + k.yapilan + '">0</span><span class="kp-baslik">' + baslik + '<span class="nokta">.</span></span><span class="kp-alt">' + esc(alt) + '</span>' +
      '<button type="button" class="btn beyaz buyuk-btn kp-ac" data-act="kapanis-kart">Kartını aç' + IK.ok + '</button></div>' : '') +
      '<div class="kp-iki"' + (yeni ? ' hidden' : '') + '><div class="kp-kart">' + kartHtml(k) + '</div><button type="button" class="btn ' + (k.tur === 'asti' ? 'siyah' : 'beyaz') + ' kp-kapat" data-act="kapanis-kapat">' + (yeni ? 'Koleksiyonuma ekle' : 'Kapat') + '</button></div></div>';
    document.body.appendChild(el); document.body.classList.add('kilit');
    if (yeni) { const n = el.querySelector('.kp-sayi'); const t0 = performance.now(); const hedef = k.yapilan; (function say(t) { const p = Math.min(1, (t - t0) / 900); n.textContent = Math.round(hedef * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(say); })(t0);
      if (sesTur() !== 'yok') { sesHazirla(); bip(k.tur === 'asti' ? 'rekor' : 'bitis'); } if (navigator.vibrate) navigator.vibrate([40, 60, 120]); }
    const b = el.querySelector('button'); if (b) setTimeout(() => b.focus(), 300);
  }
  function kapanisKontrol() {
    if (!S.profil || S.seans || document.getElementById('kapanis')) return;
    S.kapanis = S.kapanis || {}; S.kartlar = S.kartlar || [];
    const adaylar = []; const onceki = haftaBasi(); onceki.setDate(onceki.getDate() - 7); adaylar.push(onceki);
    if (haftaGunu() === 6 && new Date().getHours() >= 17) adaylar.push(haftaBasi());
    for (const bas of adaylar) {
      const k0 = tarihKey(bas); if (S.kapanis[k0]) continue;
      if (tarihKey(bas) === tarihKey(haftaBasi())) { const s0 = haftaSonucu(bas); if (!s0) continue; }
      S.kapanis[k0] = 1; const sonuc = haftaSonucu(bas);
      Object.keys(S.kapanis).forEach((x) => { if (x < tarihKey(new Date(Date.now() - 70 * 864e5))) delete S.kapanis[x]; });
      if (!sonuc) { kaydet(); continue; }
      S.kartlar = S.kartlar.filter((x) => x.hafta !== sonuc.hafta).concat([sonuc]).slice(-260); kaydet(true);
      setTimeout(() => kapanisGoster(sonuc, true), 450); return;
    }
  }

  /* ---------- 3-2-1: antrenmana giriş ---------- */
  // başlangıç sayımı: altta üç küçük nokta, her saniye biri dolar ve ortaya bir söz gelir (Hazır. Nefes al. Başla.)
  function geriSay(g) {
    if (azHareket) return; const eski = document.getElementById('gerisay'); if (eski) eski.remove();
    const ilk = g.hareketler[0]; const h = ilk && D.HAREKET[ilk.id];
    const SOZ = ['Hazır', 'Nefes al', 'GO'];
    const el = document.createElement('div'); el.id = 'gerisay'; el.className = 'gerisay gs2'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'assertive');
    el.innerHTML = '<div class="gs-bas"><span class="k">Antrenman başlıyor</span><span class="gs-ad">' + esc(g.ad) + '<span class="nokta">.</span></span></div>' +
      '<div class="gs-soz"></div>' +
      '<div class="gs-alt"><span class="gs-noktalar" aria-hidden="true"><i></i><i></i><i></i></span>' + (h ? '<span class="gs-ilk">Sıradaki · <b>' + esc(h.ad) + '</b> · ' + ilk.set + ' set</span>' : '') + '<span class="gs-atla">Geçmek için dokun</span></div>';
    document.body.appendChild(el);
    const soz = el.querySelector('.gs-soz'); const nk = el.querySelectorAll('.gs-noktalar i'); let bitti = false; const zaman = [];
    const kapat = () => { if (bitti) return; bitti = true; zaman.forEach(clearTimeout); el.classList.add('git'); setTimeout(() => el.remove(), 380); };
    el.addEventListener('click', kapat);
    const adim = (i) => {
      if (bitti) return;
      nk[i].classList.add('dolu');
      const eskiS = soz.querySelector('span'); if (eskiS) { eskiS.classList.add('cik'); setTimeout(() => eskiS.remove(), 320); }
      const sp = document.createElement('span'); sp.className = 'gs-s' + (i === 2 ? ' son' : ''); sp.innerHTML = SOZ[i] + '<i>.</i>'; soz.appendChild(sp);
      if (i === 2) el.classList.add('go'); // son an: ekran kobalta döner, dev GO.
      if (sesTur() !== 'yok') bip(i === 2 ? null : 'sayim'); if (navigator.vibrate) navigator.vibrate(i === 2 ? 40 : 15);
    };
    [0, 1, 2].forEach((i) => zaman.push(setTimeout(() => adim(i), 120 + i * 1000)));
    zaman.push(setTimeout(kapat, 3350));
  }

  /* ---------- açılış: kobalt perde, yazı maskeden yükselir, nokta düşer, perde yukarı çekilir (oturumda bir kez, dokununca geçer) ---------- */
  const AC_RENK = { kobalt: ['#2B48FF', '#FFFFFF', '#D8F53F'], gece: ['#0C0C10', '#FFFFFF', '#3D5BFF'], krom: ['#000000', '#E6E6EA', '#3D5CFF'], gunduz: ['#ECECE8', '#16161A', '#2B48FF'], beyaz: ['#FFFFFF', '#2B48FF', '#16161A'], limon: ['#D8F53F', '#16161A', '#2B48FF'], tekrar: ['#000000', '#F3F1EC', '#3D5CFF'] };
  function acilisCiz() {
    try { if (sessionStorage.getItem('cb-acilis')) return; sessionStorage.setItem('cb-acilis', '1'); } catch (e) { return; }
    if (azHareket || !document.body.animate) return;
    let sg = 'gece'; try { sg = localStorage.getItem('comeback:simge') || 'gece'; } catch (e) { /* yok */ } // 8 Aralık: varsayılan simge gece
    const r = AC_RENK[sg] || AC_RENK.gece;
    const el = document.createElement('div'); el.id = 'acilis'; el.className = 'acilis2'; el.setAttribute('aria-hidden', 'true');
    el.style.cssText = '--ac-bg:' + r[0] + ';--ac-fg:' + r[1] + ';--ac-nk:' + r[2];
    el.innerHTML = '<div class="ac-kat"><div class="ac-logo"><span class="ac-m"><span>COME</span></span><span class="ac-m"><span>BACK<i>.</i></span></span></div></div>';
    document.body.appendChild(el);
    const kat = el.querySelector('.ac-kat'); const logo = el.querySelector('.ac-logo'); const sp = el.querySelectorAll('.ac-m>span'); const nk = logo.querySelector('i');
    const E = { cik: 'cubic-bezier(.23,1,.32,1)', gec: 'cubic-bezier(.77,0,.175,1)', yay: 'cubic-bezier(.34,1.56,.64,1)' };
    const an = (x, kf, o) => x.animate(kf, Object.assign({ fill: 'both', easing: E.cik }, o));
    const tum = [];
    tum.push(an(sp[0], [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 640, delay: 120 }));
    tum.push(an(sp[1], [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 640, delay: 220 }));
    tum.push(an(nk, [{ transform: 'translateY(-1.3em)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 700, easing: E.yay }));
    tum.push(an(logo, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-64px)', opacity: 0 }], { duration: 560, delay: 1450, easing: E.gec, fill: 'forwards' }));
    tum.push(an(kat, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 680, delay: 1450, easing: E.gec, fill: 'forwards' }));
    const ic = document.getElementById('app');
    if (ic) ic.animate([{ transform: 'translateY(28px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 640, delay: 1600, easing: E.cik, fill: 'backwards' });
    let bitti = false;
    const kaldir = () => { if (bitti) return; bitti = true; el.remove(); };
    el.addEventListener('click', () => { if (bitti) return; tum.forEach((x) => x.pause()); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-out', fill: 'forwards' }).onfinish = kaldir; if (ic) ic.getAnimations().forEach((x) => x.finish()); });
    setTimeout(kaldir, 2250);
  }

  /* ---------- kas haritası: bu hafta hangi kas ne kadar çalıştı (birincil 1 set, ikincil 0,5) ---------- */
  function haftaKasHacmi() {
    const v = {}; const bas = tarihKey(haftaBasi());
    Object.keys(S.hgec || {}).forEach((id) => { const h = K.HAREKET[id]; if (!h || h.tip === 'k' || h.tip === 'p') return;
      (S.hgec[id] || []).filter((z) => z.t >= bas).forEach((z) => { h.birincil.forEach((m) => { v[m] = (v[m] || 0) + z.s; }); h.ikincil.forEach((m) => { v[m] = (v[m] || 0) + z.s * 0.5; }); }); });
    return v;
  }
  // bu hafta kas gruplarına düşen set: ince çubuklar, hedef kas başına 10 set (kesik çizgi)
  const KAS_GRUBU = [['Göğüs', ['gogus']], ['Sırt', ['sirt_kanat', 'sirt_orta']], ['Omuz', ['omuz_on', 'omuz_yan', 'omuz_arka']], ['Kol', ['biceps', 'triceps']], ['Ön bacak', ['on_bacak']], ['Arka bacak', ['arka_bacak']], ['Kalça', ['kalca']], ['Baldır', ['baldir']], ['Karın', ['karin', 'yan_karin']]];
  let rozetHepsi = false;
  function rozetKutu() {
    const l = rozetDurum(); const var_ = l.filter((r) => r.var); const gos = rozetHepsi ? l : var_;
    return '<div class="t genis rz-kutu"><div class="satir"><span class="k">Rozetler</span><button class="metin-btn kucuk-metin" data-act="rozet-hepsi" aria-expanded="' + rozetHepsi + '">' + var_.length + ' / ' + l.length + (rozetHepsi ? ' · gizle' : ' · tümü') + '</button></div>' +
      (gos.length ? '<div class="rz-serit">' + gos.map((r) => '<div class="rozet rz-mini' + (r.var ? ' var' : '') + '" title="' + esc(r.acik) + '">' + rozetGorsel(r.id, r.var, 64) + '<b>' + esc(r.ad) + '</b>' + (rozetHepsi && !r.var ? '<span>' + esc(r.acik) + '</span>' : '') + '</div>').join('') + '</div>' : '<span class="ik">İlk antrenmanını bitirince ilk rozetin gelir.</span>') + '</div>';
  }
  // noktalı vücut: her harf bir kas bölgesi (yarım satır, ortadan aynalanır); h baş, n boyun, f ön kol, x eklem/el/ayak
  const VUCUT = {
    on: ['.......hh', '......hhh', '......hhh', '.......hh', '.......nn', '...ooogg g'.replace(' ', ''), '..ooogggg', '..oo.gggg', '..kk.gggg', '..kk.cccc', '..kk.cccc', '..ff.cccc', '.ff...ccc', '.ff...ccc', '.f...xxxx', '.x...bbb.', '.....bbb.', '.....bbb.', '.....bbb.', '.....bbb.', '......xx.', '......ll.', '......ll.', '......l..', '......xx.'],
    arka: ['.......hh', '......hhh', '......hhh', '.......hh', '.......nn', '...ooosss', '..ooossss', '..kk.ssss', '..kk.ssss', '..kk.ssss', '..kk.ssss', '..ff.ssss', '.ff...sss', '.ff...sss', '.f...rrrr', '.x...rrr.', '.....ppp.', '.....ppp.', '.....ppp.', '.....ppp.', '......xx.', '......ll.', '......ll.', '......l..', '......xx.']
  };
  const VUCUT_KOD = { g: 'Göğüs', s: 'Sırt', o: 'Omuz', k: 'Kol', b: 'Ön bacak', p: 'Arka bacak', r: 'Kalça', l: 'Baldır', c: 'Karın' };
  const KAS_HEDEF = 10;
  let kasSec = null; let rekorAcik = false;
  function vucutSvg(yon, deger) {
    const A = 11; const hucre = [];
    VUCUT[yon].forEach((y0, y) => { (y0 + y0.slice(0, 8).split('').reverse().join('')).split('').forEach((c, x) => { if (c !== '.') hucre.push({ x, y, c }); }); });
    const bolge = {}; hucre.forEach((h) => { (bolge[h.c] = bolge[h.c] || []).push(h); });
    // bölge, haftalık setin hedefe oranı kadar alttan yukarı dolar
    Object.keys(bolge).forEach((c) => { const g = VUCUT_KOD[c]; if (!g) return; const l = bolge[c].slice().sort((a, b) => b.y - a.y || Math.abs(a.x - 8) - Math.abs(b.x - 8)); const n = deger[g] || 0; const k = Math.round(Math.min(1, n / KAS_HEDEF) * l.length); l.forEach((h, i) => { h.dolu = i < k; h.var = n > 0; h.g = g; }); });
    const ci = hucre.map((h) => {
      const cx = h.x * A + A / 2, cy = h.y * A + A / 2;
      if (!h.g) return '<circle cx="' + cx + '" cy="' + cy + '" r="1.8" class="vn-n"/>';
      const sonuk = kasSec && kasSec !== h.g ? ' sonuk' : '';
      return h.dolu ? '<circle cx="' + cx + '" cy="' + cy + '" r="3.6" class="vn-d' + sonuk + '"/>' : '<circle cx="' + cx + '" cy="' + cy + '" r="3.1" class="vn-b' + (h.var ? ' var' : '') + sonuk + '"/>';
    }).join('');
    return '<svg viewBox="0 0 ' + 17 * A + ' ' + 25 * A + '" class="vucut" aria-hidden="true">' + ci + '</svg>';
  }
  function kasHaritasi() {
    const v = haftaKasHacmi(); const deger = {};
    KAS_GRUBU.forEach((g) => { deger[g[0]] = Math.round(Math.max.apply(null, g[1].map((m) => v[m] || 0))); });
    const top = Object.keys(deger).reduce((a, k) => a + deger[k], 0);
    const tam = KAS_GRUBU.filter((g) => deger[g[0]] >= KAS_HEDEF).length;
    const sec = kasSec ? deger[kasSec] || 0 : 0;
    return '<div class="t genis kc-kutu"><div class="satir"><span class="k">Bu hafta kaslar</span><span class="k num">' + (top ? tam + ' / ' + KAS_GRUBU.length + ' hedefte' : 'hedef kas başına ' + KAS_HEDEF + '+ set') + '</span></div>' +
      '<div class="vucut-ikili" role="img" aria-label="' + esc(KAS_GRUBU.map((g) => g[0] + ' ' + deger[g[0]] + ' set').join(', ')) + '"><figure>' + vucutSvg('on', deger) + '<figcaption>Ön</figcaption></figure><figure>' + vucutSvg('arka', deger) + '<figcaption>Arka</figcaption></figure></div>' +
      '<p class="kc-ozet">' + (kasSec ? '<b>' + kasSec + '</b> · bu hafta <b class="num">' + sec + '</b> set' + (sec >= KAS_HEDEF ? '. Hedefte.' : ', hedefe ' + (KAS_HEDEF - sec) + ' set kaldı.') : top ? 'Dolu nokta hedefe ulaşan kas, halka henüz yolda. Bir kasa dokun, rekorların da ona göre süzülsün.' : 'İlk antrenmanını bitirince kaslar burada dolmaya başlar.') + '</p>' +
      '<div class="haplar kc-cipler">' + KAS_GRUBU.map((g) => '<button class="hap kc-cip' + (deger[g[0]] >= KAS_HEDEF ? ' tam' : '') + '" data-act="kas-sec" data-g="' + g[0] + '" aria-pressed="' + (kasSec === g[0]) + '">' + g[0] + ' <b class="num">' + deger[g[0]] + '</b></button>').join('') + '</div></div>';
  }
  const kasGrubuOf = (id) => { const h = K.HAREKET[id]; const m = h && h.birincil && h.birincil[0]; const g = KAS_GRUBU.find((x) => x[1].indexOf(m) >= 0); return g ? g[0] : null; };
  function rekorKutu(rekorlar) {
    const rl = rekorlar.filter((h) => !kasSec || kasGrubuOf(h) === kasSec);
    const gos = rekorAcik ? rl : rl.slice(0, 3);
    return '<div class="t genis" style="padding:12px 16px 4px"><div class="satir"><span class="k">Rekorların' + (kasSec ? ' · ' + kasSec : '') + '</span>' + (rl.length ? '<span class="k num">' + rl.length + '</span>' : '') + '</div><div class="liste">' +
      (gos.length ? gos.map((h) => '<a class="rk-satir" href="#/hareket/' + encodeURIComponent(h) + '"><div class="ad"><b>' + esc(D.HAREKET[h].ad) + '</b><span class="ik">' + esc(S.rekor[h].tarih) + '</span></div><b class="num">' + sayi(S.rekor[h].kg, 1) + ' kg × ' + S.rekor[h].tekrar + '</b></a>').join('') : '<div><span class="ik">' + (kasSec ? kasSec + ' için henüz rekor yok.' : 'Antrenman yaptıkça en iyi setlerin burada birikir.') + '</span></div>') + '</div>' +
      (rl.length > 3 ? '<button class="metin-btn kucuk-metin rekor-ac" data-act="rekor-ac" aria-expanded="' + rekorAcik + '">' + (rekorAcik ? 'Daha az göster' : 'Tümünü göster · ' + rl.length) + '</button>' : '') + '</div>';
  }

  /* ---------- son 6 ay antrenman ızgarası (gün saymaz, yalnızca görür) ---------- */
  function antrenmanIzgara() {
    const bugun = tarihKey(); const bas = haftaBasi(); bas.setDate(bas.getDate() - 25 * 7);
    let toplam = 0; let hucre = '';
    for (let w = 0; w < 26; w++) for (let d = 0; d < 7; d++) {
      const g = new Date(bas); g.setDate(g.getDate() + w * 7 + d); const k = tarihKey(g);
      const v = S.gunluk[k] && S.gunluk[k].antrenman; if (v) toplam++;
      hucre += '<i class="' + (k > bugun ? 'gel' : v ? 'on' : '') + (k === bugun ? ' bu' : '') + '" style="grid-column:' + (w + 1) + ';grid-row:' + (d + 1) + '"></i>';
    }
    return '<div class="t genis" style="gap:10px"><div class="satir"><span class="k">Son 6 ay</span><span class="k num">' + toplam + ' antrenman</span></div><div class="aizgara" role="img" aria-label="Son 6 ayda ' + toplam + ' antrenman">' + hucre + '</div><div class="aizgara-alt ik"><span>' + bas.getDate() + ' ' + AY[bas.getMonth()] + '</span><span>Bugün</span></div>' + (toplam ? '<a class="hap aiz-yil" href="#/kart/yil">Yılını görsele çevir' + IK.ok + '</a>' : '') + '</div>';
  }
  // günün tonu: bacak günü derin kobalt, üst gövde mora yakın kobalt, karışık gün parlak kobalt
  function gunTonu(g) {
    let u = 0, a = 0; (g.hareketler || []).forEach((x) => { const h = D.HAREKET[x.id]; if (!h) return; if (h.bolge === 'alt') a++; else if (h.bolge === 'ust') u++; });
    return a > u * 1.5 ? 'ton-alt' : u > a * 1.5 ? 'ton-ust' : 'ton-tam';
  }

  /* ---------- yönlendirme ---------- */
  /* İlerleme'nin en dibinde küçük sürpriz: noktalardan COMEBACK.; parmakla dağılır, bırakınca yerine döner */
  let nsDur = null;
  function noktaSon() {
    if (nsDur) { nsDur(); nsDur = null; }
    const kap = document.getElementById('noktaSon'); if (!kap) return;
    const cv = kap.querySelector('canvas'); const ctx = cv.getContext('2d'); if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1); const W = kap.clientWidth || 340, H = 170;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.scale(dpr, dpr);
    // yazıyı gizli tuvale çiz, noktaları örnekle
    const o = document.createElement('canvas'); o.width = W; o.height = H; const oc = o.getContext('2d');
    const yazi = (n) => { oc.font = '900 ' + n + 'px "Schibsted Grotesk", system-ui, sans-serif'; oc.textBaseline = 'middle'; };
    yazi(100); const fs = Math.min(72, Math.floor(100 * (W * 0.84) / oc.measureText('COMEBACK.').width)); yazi(fs);
    const yz = 'COMEBACK'; const gw = oc.measureText(yz + '.').width; const x0 = (W - gw) / 2; oc.fillText(yz, x0, H / 2);
    const nx = x0 + oc.measureText(yz).width + fs * 0.16; const veri = oc.getImageData(0, 0, W, H).data;
    const adim = W < 360 ? 4 : 5; const P = [];
    for (let y = 0; y < H; y += adim) for (let x = 0; x < W; x += adim) if (veri[(y * W + x) * 4 + 3] > 120) P.push({ hx: x, hy: y, x: x + (Math.random() - 0.5) * 60, y: y + (Math.random() - 0.5) * 60, vx: 0, vy: 0, k: 0 });
    const nr = fs * 0.12; for (let a = 0; a < Math.PI * 2; a += 0.5) for (let r = 0; r <= nr; r += adim * 0.8) P.push({ hx: nx + Math.cos(a) * r, hy: H / 2 + fs * 0.22 + Math.sin(a) * r, x: nx, y: H, vx: 0, vy: 0, k: 1 });
    const cs = getComputedStyle(document.body); const murekkep = cs.getPropertyValue('--murekkep').trim() || '#16161A'; const kobalt = cs.getPropertyValue('--kobalt').trim() || '#2E4BFF';
    let px = -999, py = -999, rf = 0, gor = false;
    const ciz = () => { ctx.clearRect(0, 0, W, H); for (const p of P) { ctx.fillStyle = p.k ? kobalt : murekkep; ctx.globalAlpha = p.k ? 1 : 0.86; ctx.beginPath(); ctx.arc(p.x, p.y, adim * 0.34, 0, 6.283); ctx.fill(); } ctx.globalAlpha = 1; };
    const adimAt = () => {
      for (const p of P) {
        const dx = p.x - px, dy = p.y - py, d2 = dx * dx + dy * dy;
        if (d2 < 3600) { const d = Math.sqrt(d2) || 1, f = (60 - d) / 60 * 2.4; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx += (p.hx - p.x) * 0.045; p.vy += (p.hy - p.y) * 0.045; p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
      }
      ciz(); if (gor) rf = requestAnimationFrame(adimAt);
    };
    if (azHareket) { P.forEach((p) => { p.x = p.hx; p.y = p.hy; }); ciz(); return; }
    const yer = (e) => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
    const bitir = () => { px = py = -999; };
    cv.addEventListener('pointermove', yer); cv.addEventListener('pointerdown', yer); cv.addEventListener('pointerleave', bitir); cv.addEventListener('pointerup', bitir); cv.addEventListener('pointercancel', bitir);
    const io = new IntersectionObserver((l) => { const g = l[0].isIntersecting; if (g && !gor) { gor = true; rf = requestAnimationFrame(adimAt); } else if (!g) { gor = false; cancelAnimationFrame(rf); } });
    io.observe(kap);
    nsDur = () => { gor = false; cancelAnimationFrame(rf); io.disconnect(); };
  }
  // üstte cam başlık (iOS'taki gibi): sayfanın büyük başlığı yukarı kayıp kaybolunca, ekranın tepesinde küçük cam başlık belirir
  const ustCam = (() => { const u = document.createElement('div'); u.className = 'ust-cam'; u.setAttribute('aria-hidden', 'true'); u.innerHTML = '<span></span>'; document.body.appendChild(u); let ac0 = false, metin = '';
    const g = () => { const b = document.querySelector('#app .baslik'); const ac = !!b && b.getBoundingClientRect().bottom < 6;
      if (b && b.innerHTML !== metin) { metin = b.innerHTML; u.firstChild.innerHTML = metin; }
      if (ac !== ac0) { ac0 = ac; u.classList.toggle('acik', ac); } };
    addEventListener('scroll', g, { passive: true }); return g; })();
  function render() {
    requestAnimationFrame(() => ustCam());
    try { fsBagla(); } catch (e) { /* besin önbelleği okunamadı; kayıt bozulmaz */ }
    const yol = (location.hash.slice(1) || '/').split('?')[0];
    const parca = yol.split('/').filter(Boolean);
    if (S.nkTanis && S.profil && !parca.length && !altSayfa && !S.seans) { S.nkTanis = 0; S.nokta = Object.assign({}, S.nokta || {}, { soruldu: true }); altSayfa = { tur: 'nk-tanis' }; kaydet(); }
    if (parca[0] !== 'hareket') hareketDonus = location.hash || '#/';
    if (km.akis && !(km.baglam === 'odak' ? parca[0] === 'antrenman' && esAcik() : parca[0] === 'deneme' && parca[1] === 'kamera')) { kmDur(); km.bitti = null; }
    if (parca[0] !== 'hareketler' && parca[0] !== 'hareket') rbGeri = location.hash || '#/';
    if (hesap) {
      const a0 = parca[0], b0 = parca[1] || ''; let yeniYol = '';
      if (a0 === 'topluluk') {
        if (!ACIK.forum && (b0 === 'forum' || b0 === 'yeni')) yeniYol = '#/g/kesfet';
        else if (!ACIK.meydan && (b0 === 'meydan' || b0 === 'meydan-yeni')) yeniYol = '#/g';
        else if (!ACIK.etkinlik && (b0 === 'etkinlik' || b0 === 'etkinlik-yeni')) yeniYol = '#/g';
        else if (b0 === 'rehber' && !parca[2]) yeniYol = '#/g/oku';
      } else if (a0 === 'g') {
        if (b0 === 'makaleler') yeniYol = '#/g/oku';
        else if (b0 === 'etkinlik' && !ACIK.etkinlik) yeniYol = '#/g';
      } else if (a0 === 'siralama' && !ACIK.siralama) yeniYol = '#/ilerleme';
      else if (a0 === 'profilim' && S.profil) yeniYol = '#/g/profil/bilgi';
      if (yeniYol) { yerineGit(yeniYol); return; }
    }
    let html = ''; let sekme = '';
    const grSek = grindIzin() ? grindSekme(parca) : ''; grindAktif = !!grSek;
    if (parca[0] === 'g' && !grSek) { location.hash = hesap ? '#/topluluk' : '#/'; return; }
    const acik = !!hesap || cevrimdisi; // hesapsız yalnızca karşılama, kayıt ve giriş
    if (parca[0] === 'kayit') html = ekranKayit();
    else if (parca[0] === 'bekleme') html = ekranBekleme();
    else if (parca[0] === 'giris') html = ekranGiris();
    else if (parca[0] === 'sifre') html = ekranSifre(parca[1]);
    else if (parca[0] === 'eposta' && parca[1]) html = ekranEpostaOnay(parca[1]);
    else if (parca[0] === 'veda' && !hesap) html = ekranVeda();
    else if (parca[0] === 'katil' && parca[1] && !hesap) { try { sessionStorage.setItem('cb-grup-kod', parca[1].slice(0, 8)); } catch (e) { /* yok */ } html = ekranGiris(); }
    else if (parca[0] === 'katil' && parca[1] && hesap) { html = ekranGrupDavet(parca[1].slice(0, 8).toUpperCase()); sekme = 'profil'; }
    else if (parca[0] === 'hareket' && parca[1] && (hesap || cevrimdisi)) html = ekranHareketSayfa(decodeURIComponent(parca[1]));
    else if (parca[0] === 'hareketler' && (hesap || cevrimdisi)) html = ekranHareketRehberi();
    else if (parca[0] === 'deneme' && parca[1] === 'kamera') html = ekranKameraDeneme();
    else if (parca[0] === 'saglik' && (hesap || cevrimdisi)) { if (sonRota !== 'saglik') { sg.kesOnay = false; sgEsitle(false); } html = ekranSaglik(); sekme = 'profil'; }
    else if (parca[0] === 'basvuru' && !hesap) html = ekranKurulum(true);
    else if (parca[0] === 'topluluk' && parca[1] === 'rehber' && !hesap) html = ekranRehber(parca[2]);
    else if (!acik) { html = ekranKarsilama(); parca.length = 0; }
    else if (!parca.length) { html = ekranBugun(); sekme = 'bugun'; }
    else if (parca[0] === 'kurulum') html = ekranKurulum();
    else if (parca[0] === 'plan') { html = ekranPlan(); sekme = 'profil'; }
    else if (parca[0] === 'program') { html = parca[1] === 'ekle' ? (parca[2] === 'seans' ? ekranSeansEkle() : parca[2] === 'kayit' ? ekranKayitEkle() : ekranProgramEkle(+parca[2] || 0)) : ekranProgramDuzen(); sekme = 'antrenman'; }
    else if (parca[0] === 'antrenman') { html = ekranAntrenman(); sekme = 'antrenman'; }
    else if (parca[0] === 'beslenme') { html = ekranBeslenme(); sekme = 'beslenme'; }
    else if (parca[0] === 'ekle') { html = ekranEkle(parca[1] || 'foto'); sekme = 'beslenme'; }
    else if (parca[0] === 'porsiyon') { html = ekranPorsiyon(); sekme = 'beslenme'; }
    else if (parca[0] === 'ilerleme') { html = ekranIlerleme(); sekme = 'ilerleme'; }
    else if (parca[0] === 'profil') { html = ekranProfil(); sekme = 'profil'; }
    else if (parca[0] === 'menu') { html = ekranMenuKat(parca[1] || ''); sekme = 'profil'; }
    else if (parca[0] === 'haftaplan') { html = ekranHaftaPlan(); sekme = 'profil'; }
    else if (parca[0] === 'profilim') { if (sonRota !== 'profilim') { veriAcik = false; silAcik = false; sifirOnay = false; } html = ekranProfilim(); sekme = 'profil'; }
    else if (parca[0] === 'comeback') { html = ekranComeback(); sekme = 'bugun'; }
    else if (parca[0] === 'mazeret') { html = ekranMazeret(); sekme = 'bugun'; }
    else if (askidaMi() && (['koc', 'siralama', 'jam', 'bplan', 'arkadas', 'kisi'].indexOf(parca[0]) >= 0 || (parca[0] === 'topluluk' && parca[1] !== 'rehber') || (parca[0] === 'ekle' && (parca[1] || 'foto') === 'foto'))) { html = ekranAskiKapi({ koc: 'Koç', siralama: 'Sıralama', jam: 'Ortak antrenman', bplan: 'Beslenme programı', topluluk: 'Topluluk', ekle: 'Fotoğraf analizi' }[parca[0]]); sekme = parca[0] === 'ekle' || parca[0] === 'bplan' ? 'beslenme' : 'bugun'; }
    else if (parca[0] === 'ayar') { if (sonRota !== 'ayar/' + parca[1]) { veriAcik = false; silAcik = false; sifirOnay = false; hesapForm = ''; hfMesaj = ''; silNeden = ''; } html = ekranAyar(parca[1]); sekme = 'profil'; }
    else if (parca[0] === 'gorus') { html = ekranGorus(); sekme = 'profil'; }
    else if (parca[0] === 'bildirim' && hesap) { html = ekranBildirim(); sekme = 'profil'; }
    else if (parca[0] === 'arkadas') { html = ekranArkadas(); sekme = 'profil'; }
    else if (parca[0] === 'kayitli') { html = parca[1] === 'duzen' ? ekranKayitDuzen(decodeURIComponent(parca[2] || 'yeni')) : ekranKayitli(); sekme = 'antrenman'; }
    else if (parca[0] === 'g') {
      const b = parca[1] || '';
      if (!b) html = ekranAkis('akis');
      else if (b === 'kesfet') html = ekranAkis('kesfet');
      else if (b === 'oku' || b === 'makaleler') html = ekranOku();
      else if (b === 'makale') html = ekranMakale(decodeURIComponent(parca[2] || ''));
      else if (b === 'etkinlik') html = ekranEtkinlik(null, sosSekme('etkinlik'));
      else if (b === 'mesajlar') { if (sonRota !== 'g/mesajlar') mk.liste = null; html = ekranMesajlar().replace(geri('#/profil'), grindLogo); }
      else if (b === 'gonderi') html = ekranGonderi(parseInt(parca[2], 10) || 0);
      else if (b === 'profil') { if (parca[2] === 'yorum' && sonRota !== parca.join('/')) grYorum = null; if (!parca[2] && hesap && S.profil) { if (sonRota !== 'g/profil' && kisiOnbellek[hesap.id]) benimProfilTazele(); html = ekranKisi(hesap.id, 'benim'); } else html = ekranGrindProfil(parca[2] || ''); }
      else html = ekranAkis('akis');
    }
    else if (parca[0] === 'topluluk') { html = ekranTopluluk(parca[1] || '', parca[2] ? decodeURIComponent(parca[2]) : null); sekme = 'profil'; }
    else if (parca[0] === 'mesajlar') { if (sonRota !== 'mesajlar') mk.liste = null; html = ekranMesajlar(); sekme = 'profil'; }
    else if (parca[0] === 'mesaj') { html = ekranMesaj(decodeURIComponent(parca[1] || '')); sekme = 'profil'; }
    else if (parca[0] === 'hedef') { if (sonRota !== 'hedef') hedefTaslak = null; html = ekranHedef(); sekme = 'profil'; }
    else if (parca[0] === 'olcu') { html = ekranOlcu(); sekme = 'ilerleme'; }
    else if (parca[0] === 'rapor') { html = ekranRapor(); sekme = 'ilerleme'; }
    else if (parca[0] === 'istatistik') { if (sonRota !== 'istatistik') olay('istatistik'); html = ekranIstatistik(); sekme = 'ilerleme'; }
    else if (parca[0] === 'gecmis') { html = ekranGecmis(parca[1]); sekme = 'ilerleme'; }
    else if (parca[0] === 'bgecmis') { html = ekranBesGecmis(parca[1]); sekme = 'beslenme'; }
    else if (parca[0] === 'kisi' && parca[1]) { if (parca[2] === 'onizle' && sonRota !== parca.join('/')) delete kisiOnbellek[decodeURIComponent(parca[1])]; html = ekranKisi(decodeURIComponent(parca[1]), parca[2] === 'onizle'); sekme = 'profil'; }
    else if (parca[0] === 'premium') html = ekranPremium();
    else if (parca[0] === 'nokta') { html = ekranNokta(); sekme = 'profil'; }
    else if (parca[0] === 'koc') { html = ekranKoc(); sekme = 'bugun'; }
    else if (parca[0] === 'hoca-ol') { if (sonRota !== 'hoca-ol') { hb.veri = null; hb.yeniden = false; } html = ekranHocaOl(); sekme = 'profil'; }
    else if (parca[0] === 'hoca-avatar') { html = ekranHocaAvatar(); sekme = 'profil'; }
    else if (parca[0] === 'hoca') { html = ekranHoca(parca[1] ? decodeURIComponent(parca[1]) : null); sekme = 'profil'; }
    else if (parca[0] === 'hoca-program') { html = ekranHocaProgram(); sekme = 'bugun'; }
    else if (parca[0] === 'jam') { html = ekranJam(); sekme = 'antrenman'; }
    else if (parca[0] === 'bplan') { html = ekranBplan(); sekme = 'beslenme'; }
    else if (parca[0] === 'siralama') { html = ekranSiralama(); sekme = 'ilerleme'; }
    else if (parca[0] === 'bitti') { html = ekranBitti(); sekme = 'antrenman'; }
    else if (parca[0] === 'takviye') { html = ekranTakviye(); sekme = 'beslenme'; }
    else if (parca[0] === 'kart') { html = parca[1] === 'yil' ? ekranYilKart() : ekranHaftaKart(); sekme = 'ilerleme'; }
    else if (parca[0] === 'paylas') { html = parca[1] === 'grind' ? ekranProgGrind() : ekranPaylas(); sekme = 'antrenman'; }
    else if (parca[0] === 'gelen') { html = ekranGelen(parca[1]); sekme = 'bugun'; }
    else if (parca[0] === 'yonetim') { html = ekranYonetim(); sekme = 'profil'; }
    else { html = ekranBugun(); sekme = 'bugun'; }
    const odS0 = app.querySelector('.od-sayfa'); const odTop = odS0 ? odS0.scrollTop : -1;
    // yumuşak katman: aynı sayfada yeniden çizimse parçaların yerini al (yazı yazılırken alma)
    const ykAyni = sonRota !== null && parca.join('/') === sonRota; const ykYazi = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && app.contains(document.activeElement);
    ykOnce = ykAyni && !azHareket && !ykYazi ? ykAl() : null;
    const hyS = odS0, hyP = odS0 ? app.querySelector('.od-perde') : null;
    if (ykAyni && app.classList.contains('gec')) { app.classList.remove('gec', 'sekme'); clearTimeout(gecZaman); }
    // yatay hap satırları (günler, topluluk sekmeleri) yeniden çizilince başa kaymasın
    const yEski = Array.prototype.map.call(app.querySelectorAll('.yatay'), (e) => e.scrollLeft); const grupEski = sonRota != null ? sonRota.split('/')[0] : null;
    app.innerHTML = html; rakamAyir(app);
    if (grupEski === (parca[0] || '')) app.querySelectorAll('.yatay').forEach((e, i) => { if (yEski[i]) e.scrollLeft = yEski[i]; });
    app.querySelectorAll('.yatay').forEach((e) => { const a = e.querySelector('[aria-pressed="true"]'); if (!a) return; const sol = a.offsetLeft - e.offsetLeft; if (sol < e.scrollLeft + 8 || sol + a.offsetWidth > e.scrollLeft + e.clientWidth - 8) e.scrollTo({ left: Math.max(0, sol - 24), behavior: azHareket || grupEski !== (parca[0] || '') ? 'auto' : 'smooth' }); });
    if (odTop >= 0) { const o = app.querySelector('.od-sayfa'); if (o) { o.classList.add('kalici'); o.scrollTop = odTop; const pr = app.querySelector('.od-perde'); if (pr) pr.classList.add('kalici'); } }
    if (dinlenme) dinKonum();
    perdeAyar();
    temaUygula(); simgeUygula();
    if (hesap) okunmamisBaslat(); navRozet(); araSus(); sesEkle(); krIlerleme();
    const menu = acik && !!S.profil && ['kurulum', 'kayit', 'giris', 'bekleme', 'sifre', 'eposta', 'veda', 'premium'].indexOf(parca[0]) < 0;
    const odakTam = !!app.querySelector('.od');
    document.body.classList.toggle('odak-tam', odakTam);
    nav.hidden = !menu || odakTam; app.classList.toggle('tam', !menu || odakTam);
    app.classList.toggle('dar', ['kurulum', 'ekle', 'porsiyon', 'kayit', 'giris', 'bekleme', 'sifre', 'eposta', 'veda'].indexOf(parca[0]) >= 0);
    if (grindAktif) {
      sekme = grSek;
      // ekranların ortak logosu ve "Topluluk." başlığı Grind kimliğine döner
      if (app.innerHTML.indexOf('class="logo logo-tek"') >= 0) app.querySelectorAll('a.logo.logo-tek').forEach((a) => { a.outerHTML = grindLogo; });
      const bAd = { 'g-akis': 'Akış', 'g-kesfet': 'Keşfet', 'g-etkinlik': 'Etkinlik' }[grSek];
      app.querySelectorAll('.ust .alt').forEach((x) => { if (x.textContent === 'Topluluk') x.remove(); });
      if (bAd) app.querySelectorAll('h1.baslik').forEach((h) => { if (h.textContent === 'Topluluk.' && h.firstChild) h.firstChild.textContent = bAd; });
    }
    if (hesap) cezaYukle();
    if ((!parca.length || grindAktif) && hesap) {
      const ek = cezaKart() + (grindAktif && !hesap.kadi ? '<a class="t ceza-kart kobalt-k" href="#/profilim"><b>Kullanıcı adını seç.</b><span class="ik">Toplulukta seni bununla bulurlar.</span></a>' : '');
      const u = app.querySelector('.ust'); if (ek && u) u.insertAdjacentHTML('afterend', ek);
    }
    if (sikSayfa) app.insertAdjacentHTML('beforeend', sikayetCekmece());
    if (altSayfa) { const odk = app.querySelector('.od'); (odk || app).insertAdjacentHTML('beforeend', altSayfaHtml()); }
    if (hnSayfa) { const odk = app.querySelector('.od'); (odk || app).insertAdjacentHTML('beforeend', hnCekmece()); }
    if (hyS && !app.querySelector('.od-sayfa') && !scKapandi) sayfaHayalet(hyS, hyP, odTop);
    scKapandi = false;
    if (grindAktif !== navGrind) {
      nav.innerHTML = grindAktif ? GR_NAV : navAna; nav.classList.toggle('grind-nav', grindAktif); document.body.classList.toggle('grind', grindAktif);
      if (navGrind !== null && !azHareket) { app.classList.remove('grind-gir', 'grind-cik'); void app.offsetWidth; app.classList.add(grindAktif ? 'grind-gir' : 'grind-cik'); setTimeout(() => app.classList.remove('grind-gir', 'grind-cik'), 700); }
      navGrind = grindAktif; navOnceki = null; pilIlk = false;
      const pl = nav.querySelector('.nav-pil'); if (pl) pl.classList.remove('hazir');
    }
    nav.querySelectorAll('a[data-tab]').forEach((a) => {
      if (a.dataset.tab === sekme) {
        // sekme değişince ikon kendi küçük hareketini yapar (ev zıplar, dambıl kalkar, halka dolar, çizgi çizilir)
        if (a.getAttribute('aria-current') !== 'page' && navOnceki !== null && !azHareket) { a.classList.remove('oynat'); void a.offsetWidth; a.classList.add('oynat'); setTimeout(() => a.classList.remove('oynat'), 700); }
        a.setAttribute('aria-current', 'page');
      } else a.removeAttribute('aria-current');
    });
    navOnceki = sekme;
    if (!parca[0] && acik) kapanisKontrol();
    if (S.seans && dinlenme) dinlenmeCiz(); else { const d = document.getElementById('dinlenme'); if (d && !(S.seans && d.classList.contains('bitti'))) dinCik(d); }
    ekranKilit();
    noktaSon();
    canliCiz();
    esKur(); if (km.akis) kmBagla();

    // hareket: yalnızca sayfa değişince
    const rota = parca.join('/');
    const yeni = rota !== sonRota; sonRota = rota;
    if (yeni) {
      app.classList.remove('gec', 'sekme', 'kay-ileri', 'kay-geri'); void app.offsetWidth; app.classList.add('gec'); if (kayYon && !azHareket) app.classList.add(kayYon > 0 ? 'kay-ileri' : 'kay-geri');
      if (sekmeKardes) app.classList.add('sekme'); // aynı sayfanın sekmeleri arasında: başlık yerinde durur, yalnızca içerik süzülür
      gecBas = performance.now(); gecSekmeMi = sekmeKardes;
      let s = 0;
      app.querySelectorAll('.baslik, .t, .btn.buyuk-btn, .mn-grup').forEach((el) => { el.style.setProperty('--s', Math.min(s++, 9)); });
      clearTimeout(gecZaman); gecZaman = setTimeout(() => app.classList.remove('gec', 'kay-ileri', 'kay-geri'), 1100);
      if (!azHareket && !sayilan[parca[0] || '']) { sayilan[parca[0] || ''] = 1; app.querySelectorAll('[data-say]').forEach(say); }
    }
    else if (ykOnce) ykUygula(ykOnce);
    if (!yeni && gecSekmeMi && !azHareket) { const gd = performance.now() - gecBas; if (gd < 330) app.querySelectorAll('.gr-ik').forEach((e) => { e.classList.add('gr-sur'); e.style.animationDelay = '-' + Math.round(gd) + 'ms'; }); else gecSekmeMi = false; }
    ykOnce = null; ykBasilan = null; acYeni = null; kayYon = 0; cdGuncelle(false); if (document.body.dataset.ak !== akStil()) document.body.dataset.ak = akStil();
    pilKonum(yeni && pilIlk);
  }
  let scKapandi = false;   // alt sayfa sürüklenerek kapandıysa ikinci (hayalet) çıkış oynamaz
  let kayYon = 0;          // yatay kaydırmayla ya da başlık sekmesiyle geçişte içerik o yönden girer (1: sağdan, -1: soldan)
  let gecBas = 0; let gecSekmeMi = false;   // kardeş sekme geçişi sürerken veri gelip yeniden çizilirse başlık animasyonu kaldığı yerden sürer
  let sonRota = null; let gecZaman; let pilIlk = false; let sekmeKardes = false; const sayilan = {};

  /* ---------- yumuşak katman ----------
     Uygulama her durum değişikliğinde sayfayı baştan çizer; aynı sayfada kalındığında bu yüzden her şey "pat" diye değişirdi.
     Bu katman çizimden önce parçaların imzasını ve yerini alır, çizimden sonra:
       · yeni gelen parça yumuşak girer (opaklık + 8 px + hafif bulanıklık, 280 ms)
       · yerinde kalıp kayan parça kayarak yerleşir (FLIP, 300 ms)
       · basılan seçim (hap, sekme, açılır satır) yeni durumuna oturur
       · kapanan alt sayfa aşağı iner, perdesi söner
     Sayfa değişiminde çalışmaz (onun kendi girişi var); yazı yazarken ve "hareketi azalt" açıkken de çalışmaz. */
  const YK_KAP = ':scope > *, .izgara > *, div.yigin > *, section.yigin > *, .od-sayfa > *, .od-seg-ic > *, .mn-kutu > *, .gc-liste > *, .pd-gunler > *, .ak-liste > *, .bg-parca > *';
  const ykDurum = /\b(acik|sec|su|ok|kalici|rk|tut|dol|gec|aktif|yk-gir|yk-sec|yk-pop|kapali|yukleniyor)\b/g;
  function ykImza(e) {
    const c = (typeof e.className === 'string' ? e.className : '').replace(ykDurum, '').trim().split(/\s+/).sort().join('.');
    const k = e.id || e.getAttribute('data-id') || e.getAttribute('data-h') || e.getAttribute('data-gun') || e.getAttribute('data-b') || e.getAttribute('data-k') || e.getAttribute('href') || '';
    return e.tagName + '.' + c + '|' + k + '|' + (e.textContent || '').replace(/[\d\s.,:×%+\-–·]+/g, '').slice(0, 26);
  }
  const ykDisi = (e) => !!(e.closest && e.closest('.odak-kart, .od-ust, .od-alt, svg, canvas, .kutla, .dn-kap, .iskelet'));
  let ykOnce = null; let ykSon = { t: 0, imza: null }; let ykBasilan = null;
  function ykAl() {
    const m = new Map(); const sY = window.scrollY;
    app.querySelectorAll(YK_KAP).forEach((e) => { if (ykDisi(e)) return; const r = e.getBoundingClientRect(); if (!r.width && !r.height) return; const i = ykImza(e); let l = m.get(i); if (!l) m.set(i, (l = [])); l.push({ y: r.top + sY, x: r.left, sabit: !!e.closest('.od-sayfa') }); });
    return { m, menu: app.querySelectorAll('.uc-kap.acik').length, tp: app.querySelectorAll('.tp-menu').length };
  }
  function ykUygula(once) {
    if (!once || azHareket) return; const sY = window.scrollY; const vh = window.innerHeight; const simdi = Date.now();
    const yeniImza = new Set(); const tazeMi = ykSon.imza && simdi - ykSon.t < 320; let nGir = 0, nKay = 0; const girenler = [];
    app.querySelectorAll(YK_KAP).forEach((e) => {
      if (ykDisi(e)) return; const r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
      const i = ykImza(e); const l = once.m.get(i); const eski = l && l.length ? l.shift() : null;
      if (!eski) {
        if (r.bottom < -80 || r.top > vh + 80) return;
        if (girenler.some((g) => g.contains(e))) { yeniImza.add(i); return; }
        const cs = getComputedStyle(e); if (cs.animationName !== 'none' || cs.position === 'fixed' || cs.position === 'absolute') return;
        girenler.push(e); yeniImza.add(i); nGir++;
      } else if (tazeMi && ykSon.imza.has(i)) {
        // art arda iki çizim: az önce girmeye başlayan parça girişini kaldığı yerden sürdürür
        e.classList.add('yk-gir'); e.style.animationDelay = '-' + (simdi - ykSon.t) + 'ms'; yeniImza.add(i); girenler.push(e);
      } else if (!eski.sabit) {
        const dy = eski.y - (r.top + sY); const dx = eski.x - r.left;
        if ((Math.abs(dy) < 3 && Math.abs(dx) < 3) || Math.abs(dy) > 900 || nKay > 48) return;
        if (r.bottom < -200 && eski.y - sY < -200) return; if (r.top > vh + 200 && eski.y - sY > vh + 200) return;
        const cs = getComputedStyle(e); if (cs.position === 'fixed' || cs.position === 'absolute' || cs.position === 'sticky' || cs.transform !== 'none' || cs.display === 'inline') return;
        nKay++; try { e.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }], { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' }); } catch (x) { /* yok */ }
      }
    });
    // sayfanın çoğu değiştiyse tek tek değil, hep birlikte ve daha kısa girer
    girenler.forEach((e) => { if (!e.classList.contains('yk-gir')) { e.classList.add('yk-gir'); if (nGir > 14) e.classList.add('yk-cok'); } });
    if (girenler.length) setTimeout(() => girenler.forEach((e) => { e.classList.remove('yk-gir', 'yk-cok'); e.style.animationDelay = ''; }), 420);
    ykSon = { t: tazeMi && !nGir ? ykSon.t : simdi, imza: yeniImza.size ? yeniImza : (tazeMi ? ykSon.imza : null) };
    // re-render ile açılan açılır menü (kayıtlı antrenman ⋯ gibi)
    if (app.querySelectorAll('.uc-kap.acik').length > once.menu) app.querySelectorAll('.uc-kap.acik .uc-menu').forEach((e) => e.classList.add('yk-pop'));
    if (app.querySelectorAll('.tp-menu').length > (once.tp || 0)) app.querySelectorAll('.tp-menu').forEach((e) => e.classList.add('yk-pop'));
    // basılan seçim yeni durumuna otursun
    if (ykBasilan) { const b = ykBasilan; ykBasilan = null; let e = null; try { e = app.querySelector(b.sec); } catch (x) { /* yok */ }
      if (e && !ykDisi(e) && !girenler.some((g) => g.contains(e)) && ykHal(e) !== b.hal) { e.classList.add('yk-sec'); setTimeout(() => e.classList.remove('yk-sec'), 260); } }
  }
  const ykHal = (e) => ['aria-pressed', 'aria-selected', 'aria-expanded', 'aria-checked', 'aria-current'].map((a) => e.getAttribute(a) || '').join('|') + (e.open ? 'o' : '');
  function ykBasildi(el) {
    try {
      let sec = el.tagName.toLowerCase(); const d = el.dataset; let n = 0;
      Object.keys(d).forEach((k) => { if (k === 'dn' || d[k].length > 60) return; sec += '[data-' + k.replace(/[A-Z]/g, (h) => '-' + h.toLowerCase()) + '="' + String(d[k]).replace(/["\\]/g, '\\$&') + '"]'; n++; });
      ykBasilan = n ? { sec, hal: ykHal(el) } : null;
    } catch (e) { ykBasilan = null; }
  }
  // açılır bölüm (details): yalnız kullanıcı açınca içerik yumuşak gelir (yeniden çizimde tekrar oynamaz)
  document.addEventListener('click', (e) => { const sm = e.target.closest && e.target.closest('summary'); const d = sm && sm.parentElement; if (!d || d.tagName !== 'DETAILS' || d.open || azHareket) return;
    requestAnimationFrame(() => { if (!d.open) return; d.classList.add('yk-ac'); setTimeout(() => d.classList.remove('yk-ac'), 340); }); }, true);
  // kapanan alt sayfa: eski sayfa ve perdesi bir an gövdede kalır, aşağı inip söner
  // açılır panel: yeniden çizimde yalnız yeni açılan panel animasyonla açılır; kapanırken önce kapanış oynar, sonra çizilir
  let acYeni = null;
  const acKap = (anahtar, ic) => '<div class="ac-kap' + (acYeni === anahtar ? ' ac-yeni' : '') + '" data-p="' + anahtar + '"><div class="ac-ic">' + ic + '</div></div>';
  function panelKapat(anahtar, sonra) { const p = document.querySelector('.ac-kap[data-p="' + anahtar + '"]'); if (!p || azHareket) { sonra(); return; } p.classList.remove('ac-yeni'); p.classList.add('ac-kapan'); setTimeout(sonra, 190); }
  // gövdeye eklenen kartlar (sınır, yapay zekâ izni) da aşağı inerek kapanır
  function kartKapat(el) { if (!el) return; const s = el.querySelector('.od-sayfa'), p = el.querySelector('.od-perde'); if (s && !scKapandi) sayfaHayalet(s, p, 0); el.remove(); }
  function sayfaHayalet(s, p, top) {
    if (azHareket || !s) return;
    const eski = document.getElementById('hayalet'); if (eski) eski.remove();
    const k = document.createElement('div'); k.id = 'hayalet'; k.setAttribute('aria-hidden', 'true'); try { k.inert = true; } catch (e) { /* yok */ }
    if (p) { p.classList.add('kalici'); k.appendChild(p); } s.classList.add('kalici'); k.appendChild(s);
    k.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
    document.body.appendChild(k); if (top > 0) s.scrollTop = top;
    void k.offsetWidth; k.classList.add('cik'); setTimeout(() => k.remove(), 340);
  }

  const navAna = nav.innerHTML; let navGrind = null;
  // aynı ekranın sekmeleri (Akış/Keşfet/Grup…, Fotoğraf/Ara/Elle): arasında geçerken sayfa başa atlamaz
  const sekmeGrup = (h) => { h = (h || '').split('?')[0]; if (/^#\/topluluk(\/(kesfet|grup|etkinlik|forum|meydan|rehber))?$/.test(h) || /^#\/g(\/(kesfet|oku|makaleler|etkinlik))?$/.test(h)) return 'topluluk'; if (/^#\/ekle\/(foto|ara|elle)$/.test(h)) return 'ekle'; return ''; };
  const sistemAzHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let azHareket = sistemAzHareket || !!(S.ayar && S.ayar.anim === 'az');
  document.body.classList.toggle('az-hareket', azHareket && !sistemAzHareket);
  // tabular rakamda nokta ve virgül de rakam genişliğine açılıyor ("2 . 600", "Karb ."); bu alanlardaki nokta ve virgülü dar hâliyle yaz
  const rakamHtml = (s) => String(s).replace(/[.,:]/g, '<i class="sn">$&</i>');
  const RAKAM_SEC = '.num,.buyuk,.dev,[data-say],.kp-sayi,.gs-no,.ap-deger b,.hkart-no,.kr-zil-ic b';
  function rakamAyir(kok) {
    if (!kok || !kok.querySelectorAll) return;
    const gez = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/[.,:]/.test(n.nodeValue) && n.parentNode && n.parentNode.closest && n.parentNode.closest(RAKAM_SEC) && !n.parentNode.closest('.sn,script,style,textarea,input,select,option,svg,canvas') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) });
    const l = []; while (gez.nextNode()) l.push(gez.currentNode);
    l.forEach((n) => { const k = document.createElement('span'); k.innerHTML = rakamHtml(esc(n.nodeValue)); const f = document.createDocumentFragment(); while (k.firstChild) f.appendChild(k.firstChild); n.parentNode.replaceChild(f, n); });
  }
  function say(el) {
    const hedef = parseInt(el.dataset.say, 10); if (!(hedef > 0)) return;
    const bas = performance.now(); const sure = 650;
    const adim = (t) => {
      const o = Math.min(1, (t - bas) / sure); const e = 1 - Math.pow(1 - o, 3);
      el.innerHTML = rakamHtml(sayi(Math.round(hedef * e)));
      if (o < 1) requestAnimationFrame(adim);
    };
    el.textContent = '0'; requestAnimationFrame(adim);
  }
  // iPhone tarzı sekme çubuğu: seçili sekmenin arkasındaki hap yerine kayar
  function pilKonum(animasyon) {
    const pil = nav.querySelector('.nav-pil'); const a = nav.querySelector('a[aria-current="page"]');
    if (nav.hidden || !a) { pil.classList.remove('hazir'); return; }
    if (!animasyon || !pil.classList.contains('hazir')) pil.style.transition = 'none';
    pil.style.width = a.offsetWidth + 'px'; pil.style.height = a.offsetHeight + 'px';
    pil.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
    pil.classList.add('hazir'); pilIlk = true;
    void pil.offsetWidth; pil.style.transition = '';
  }
  let boyutZaman;
  window.addEventListener('resize', () => { clearTimeout(boyutZaman); boyutZaman = setTimeout(() => pilKonum(false), 80); });
  function git(h) { if (location.hash === h) render(); else location.hash = h; }
  // geçmişe yeni kayıt eklemeden başka sayfaya düş (gizlenen ya da birleşen sayfaların eski bağlantıları)
  // alt sayfanın arka planı: bulanıklık ve zemin rengi sayfanın üst kenarına göre hizalanır
  function perdeAyar() {
    const s = document.querySelector('.od-sayfa'); if (!s) return;
    const yuzde = Math.max(12, Math.min(88, Math.round((s.offsetHeight / Math.max(1, innerHeight)) * 100)));
    document.querySelectorAll('.od-perde').forEach((p) => p.style.setProperty('--su', yuzde + '%'));
  }
  try { if ((navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)) document.body.classList.add('hafif'); } catch (e) { /* yok */ }
  function yerineGit(h) { try { history.replaceState(null, '', h); } catch (e) { location.hash = h; return; } sonHash = location.hash; if (gzYigin.length) gzYigin[gzYigin.length - 1] = h; render(); }
  // öncesi/sonrası fotoğraf özelliği kaldırıldı: cihazda kalan eski fotoğrafları bir kez sil
  try { if (!S.fotoKaldirildi) { indexedDB.deleteDatabase('comeback-foto'); S.fotoKaldirildi = true; kaydet(); } } catch (e) { /* yok */ }
  if (S.jam) setTimeout(() => { jamCek(); jamBaslatZaman(); }, 1500);
  // devam eden antrenmanda sıradaki seti içeren hareketin başına kaydır
  function aktifeKaydir(yumusak) {
    const set = document.querySelector('.seans-izgara .set.aktif'); const kutu = set && set.closest('section');
    if (!kutu) return false;
    const y = Math.max(0, kutu.getBoundingClientRect().top + window.scrollY - 12);
    const az = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: y, behavior: yumusak && !az ? 'smooth' : 'auto' });
    return true;
  }
  // açık sekmeye yeniden dokununca: en üstteysen sıradaki harekete, değilsen en başa
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]'); if (!a || a.getAttribute('href') !== location.hash) return;
    e.preventDefault();
    const az = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (location.hash === '#/antrenman' && S.seans && window.scrollY < 40 && aktifeKaydir(true)) return;
    window.scrollTo({ top: 0, behavior: az ? 'auto' : 'smooth' });
  });
  let sonHash = location.hash;
  // gezinme yığını ve kaydırma konumları: geri tuşu bir önceki sayfaya döner, sekmelere ve geri dönülen sayfalara kaldığın yerden girersin
  const gzYigin = [location.hash || '#/']; const gzKonum = {};
  const KOK_SEKME = ['#/', '', '#/antrenman', '#/beslenme', '#/ilerleme', '#/g', '#/g/kesfet', '#/g/etkinlik', '#/g/mesajlar', '#/g/profil'];
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-geri]'); if (!a || e.defaultPrevented) return;
    if (gzYigin.length > 1) { e.preventDefault(); history.back(); }
  }, true);
  function konumaDon(y) {
    if (!(y > 0)) { window.scrollTo(0, 0); return; }
    const dene = (n) => { const max = document.documentElement.scrollHeight - innerHeight; window.scrollTo(0, Math.min(y, Math.max(0, max))); if (max < y && n > 0) setTimeout(() => dene(n - 1), 120); };
    dene(6);
  }
  window.addEventListener('hashchange', () => {
    const onceki = sonHash; sonHash = location.hash;
    if (onceki != null) gzKonum[onceki || '#/'] = window.scrollY;
    const h = location.hash || '#/';
    const geriDonus = gzYigin.length > 1 && gzYigin[gzYigin.length - 2] === h;
    if (geriDonus) gzYigin.pop(); else { gzYigin.push(h); if (gzYigin.length > 60) gzYigin.splice(0, gzYigin.length - 60); }
    const konumluDon = (geriDonus || KOK_SEKME.indexOf(h) >= 0) && gzKonum[h] != null && !(location.hash === '#/antrenman' && S.seans);
    const m = /^#\/program\/ekle\/(\d+)/.exec(onceki || '');
    if (m && !/^#\/program\/ekle\//.test(location.hash)) { pFiltreSifirla(); if (location.hash === '#/program') pDonGun = +m[1]; }
    iptalOnay = false; bitirOnay = false; gcSilOnay = null; sifirOnay = false; offAcik = false; altSayfa = null; if (barkodAkis) barkodDurdur();
    const kardes = !!sekmeGrup(onceki) && sekmeGrup(onceki) === sekmeGrup(location.hash);
    const y0 = kardes ? document.querySelector('#app .yatay') : null; const yTop = y0 ? y0.getBoundingClientRect().top : null;
    sekmeKardes = kardes; render(); sekmeKardes = false;
    const y1 = yTop != null ? document.querySelector('#app .yatay') : null;
    if (konumluDon) konumaDon(gzKonum[h]);
    else if (y1) window.scrollTo(0, Math.max(0, y1.getBoundingClientRect().top + window.scrollY - Math.max(0, yTop))); else window.scrollTo(0, 0);
    // antrenman sürerken sekmeye dönünce kaldığın harekete in
    if (location.hash === '#/antrenman' && S.seans && !/^#\/antrenman/.test(onceki || '')) aktifeKaydir(false);
    if (pDonGun != null) { const e = document.getElementById('pdgun-' + pDonGun); pDonGun = null; if (e) { let y = 0; for (let n = e; n; n = n.offsetParent) y += n.offsetTop; window.scrollTo(0, Math.max(0, y - 12)); } }
  });

  /* ---------- eylemler ---------- */
  const EYLEM = {
    'nk-ac'() { S.nokta = Object.assign({ mekan: 'salon', kiy: 'o03', ten: 'kobalt', kafaKobalt: true, krenk: 'grafit' }, S.nokta || {}, { acik: true, soruldu: true }); kaydet(true); render(); window.scrollTo(0, 0); },
    'nk-hayir'() { S.nokta = Object.assign({}, S.nokta || {}, { acik: false, soruldu: true }); kaydet(true); location.hash = '#/menu/uygulama'; },
    'nk-kapat'() { S.nokta = Object.assign({}, S.nokta || {}, { acik: false }); kaydet(true); toast('Yetiştirme kapandı. Kazandıkların duruyor.'); location.hash = '#/menu/uygulama'; },
    'nk-kiy'(el) { if (el.getAttribute('aria-disabled') === 'true') { toast(el.querySelector('.ik').textContent + ' ile açılır.'); return; } S.nokta.kiy = el.dataset.k; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-ten'(el) { if (el.getAttribute('aria-disabled') === 'true') { toast('Bu renk Premium’da.'); return; } S.nokta.ten = el.dataset.t; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-tanis-ac'() { S.nokta = Object.assign({ mekan: 'salon', kiy: 'o03', ten: 'kobalt', kafaKobalt: true, krenk: 'grafit' }, S.nokta || {}, { acik: true, soruldu: true }); altSayfa = null; kaydet(true); git('#/nokta'); },
    'nk-tanis-hayir'() { S.nokta = Object.assign({}, S.nokta || {}, { acik: false, soruldu: true }); altSayfa = null; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast('İstediğin zaman Menü → Uygulama → Nokta’dan açarsın.'); },
    'nk-esya'(el) { if (el.getAttribute('aria-disabled') === 'true') { toast(el.querySelector('.ik').textContent === 'Premium' ? 'Bu eşya Premium’da.' : el.querySelector('.ik').textContent + ' ile açılır.'); return; } S.nokta.esya = Object.assign({}, S.nokta.esya || {}, { [el.dataset.r]: el.dataset.e }); kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-anlar'() { S.nokta.anlar = S.nokta.anlar === false; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-kafa'() { S.nokta.kafaKobalt = S.nokta.kafaKobalt === false; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-krenk'(el) { if (el.getAttribute('aria-disabled') === 'true') { toast('Bu renk Premium’da.'); return; } S.nokta.krenk = el.dataset.t; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-mekan'(el) { if (el.getAttribute('aria-disabled') === 'true') { toast(el.querySelector('.ik').textContent + ' ile açılır.'); return; } S.nokta.mekan = el.dataset.m; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'nk-ad'() { const i = document.getElementById('nk-ad'); const v = String((i && i.value) || '').replace(/\s+/g, ' ').trim().slice(0, 16); if (v.length < 2) { toast('Ad 2–16 harf olsun.'); return; } S.nokta.ad = v; kaydet(true); toast('Kaydedildi.'); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    hap(el) {
      const grup = el.dataset.grup;
      if (el.dataset.coklu) {
        const ac = el.getAttribute('aria-pressed') !== 'true';
        if (ac && grup === 'odak' && document.querySelectorAll('[data-grup="odak"][aria-pressed="true"]').length >= 2) { toast('En fazla 2 bölge seçebilirsin.'); return; }
        el.setAttribute('aria-pressed', String(ac)); return;
      }
      document.querySelectorAll('[data-grup="' + grup + '"]').forEach((b) => b.setAttribute('aria-pressed', b === el ? 'true' : 'false'));
      if (grup === 'ogun' && taslak) taslak.ogun = el.dataset.deger;
      if (grup === 'yazan') { const z = document.getElementById('anlatAlan'); if (z) z.hidden = el.dataset.deger !== 'anlat'; }
      if (grup === 'spor') { const z = document.getElementById('sezonAlan'); if (z) z.hidden = el.dataset.deger === 'fitness'; }
    },
    gun(el) {
      const s = document.getElementById('gunSay');
      s.textContent = Math.max(2, Math.min(6, parseInt(s.textContent, 10) + parseInt(el.dataset.yon, 10)));
    },
    gunsec(el) { secilenGun = el.dataset.id; degisAcik = null; render(); },
    'surum-tik'() { const t = Date.now(); kmTik = t - kmTikZ < 1500 ? kmTik + 1 : 1; kmTikZ = t; if (kmTik >= 5) { kmTik = 0; git('#/deneme/kamera'); } },
    'km-ac'() { kmAc('deneme'); },
    'km-kapat'() { kmDur(); km.bitti = null; render(); },
    'km-tur'(el) { km.kural = el.dataset.tur; km.bitti = null; km.tamam = false; km.uyariZ = 0; if (km.sayac) km.sayac.ayar(km.kural, kmModSec(km.kural)); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-mod'(el) { const m = kmAyar().mod || {}; m[km.kural] = el.dataset.mod; kmAyarYaz({ mod: m }); km.bitti = null; km.tamam = false; if (km.sayac) km.sayac.ayar(km.kural, kmModSec(km.kural)); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-model'(el) { kmAyarYaz({ model: el.dataset.deger, yavas: false }); km.model = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'kz-suz'(el) { kzSuz = el.dataset.deger; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'kz-hareket'(el) { const kap = Object.assign({}, kmAyar().kapali || {}); const id = el.dataset.id; if (kap[id]) delete kap[id]; else kap[id] = 1; kmAyarYaz({ kapali: kap }); el.setAttribute('aria-pressed', String(!kap[id])); es.d = null; const n = document.querySelector('#kzListe .pd-sonuc .ik'); if (n) { const t = document.querySelectorAll('#kzListe .kz-satir').length, a = document.querySelectorAll('#kzListe .kz-satir[aria-pressed="true"]').length; n.textContent = t + ' hareket · ' + a + ' açık'; } },
    'kz-toplu'(el) { const kap = Object.assign({}, kmAyar().kapali || {}); document.querySelectorAll('#kzListe .kz-satir').forEach((b) => { if (el.dataset.deger === 'ac') delete kap[b.dataset.id]; else kap[b.dataset.id] = 1; }); kmAyarYaz({ kapali: kap }); es.d = null; const y = document.getElementById('kzListe'); if (y) y.innerHTML = kzListe(); },
    'km-tik'(el) { const ac = el.dataset.deger ? el.dataset.deger === 'ac' : !kmTikAcik(); kmAyarYaz({ tik: ac }); if (ac) { sesHazirla(); bip('tik'); } const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'km-ses'(el) { kmAyarYaz({ ses: el.dataset.ses }); if (el.dataset.ses !== 'kapali') kmSoyle(el.dataset.ses === 'sayi' ? 'Bir.' : (km.sayac ? km.sayac.h.uyari : 'Daha derin.'), true); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-antr'() { kmAyarYaz({ antr: !esIzin() }); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-sifirla'() { if (km.sayac) km.sayac.sifirla(); km.tamam = false; km.bitti = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-cevir'() { km.on = !km.on; kmDur(); kmAc('deneme'); },
    'km-hedef'(el) { km.hedef = Math.max(1, Math.min(50, km.hedef + (+el.dataset.d || 0))); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-bitir'() { if (!km.sayac) return; km.bitti = { sayilan: km.sayac.sayi, gercek: km.sayac.sayi, yarim: km.sayac.yarim }; const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-gercek'(el) { if (!km.bitti) return; km.bitti.gercek = Math.max(0, Math.min(99, km.bitti.gercek + (+el.dataset.d || 0))); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-kaydet'() { if (!km.bitti) return; const l = kmKayitlar(); l.push({ t: Date.now(), tur: km.kural, mod: kmModSec(km.kural), yarim: km.bitti.yarim || 0, sayilan: km.bitti.sayilan, gercek: km.bitti.gercek, fps: km.fps, islemci: km.islemci, kamera: km.on ? 'on' : 'arka', cihaz: navigator.userAgent.slice(0, 160) }); kmKayitYaz(l); km.bitti = null; km.tamam = false; if (km.sayac) km.sayac.sifirla(); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-at'() { km.bitti = null; km.tamam = false; if (km.sayac) km.sayac.sifirla(); const sY = window.scrollY; render(); window.scrollTo(0, sY); kmBagla(); },
    'km-kopyala'() { const l = kmKayitlar(); const m = l.map((k) => new Date(k.t).toLocaleString('tr-TR') + ' · ' + k.tur + (k.mod && k.mod !== 'birlikte' ? ' (' + k.mod + ')' : '') + ' · sayılan ' + k.sayilan + (k.yarim ? ' · ' + k.yarim + ' yarım' : '') + ' · gerçek ' + k.gercek + ' · ' + k.fps + ' kare/sn · ' + k.islemci + ' · ' + k.kamera + ' kamera').join('\n') + '\n' + (l[0] ? l[l.length - 1].cihaz : ''); try { navigator.clipboard.writeText(m).then(() => toast('Sonuçlar kopyalandı.'), () => toast('Kopyalanamadı.')); } catch (e) { toast('Kopyalanamadı.'); } },
    'km-temizle'() { if (!km.silOnay) { km.silOnay = true; render(); kmBagla(); setTimeout(() => { km.silOnay = false; }, 4000); return; } km.silOnay = false; kmKayitYaz([]); render(); kmBagla(); },
    // sağlık uygulamaları
    'sg-bagla'() { sgBagla(); },
    'sg-esitle'() { sgEsitle(true).then(() => { if (!sg.hata) toast('Eşitlendi.'); }); render(); },
    'sg-ayar'() { const ek = sgEk(); if (ek && ek.openHealthConnectSettings) Promise.resolve(ek.openHealthConnectSettings()).catch(() => toast('Ayarlar açılamadı.')); },
    'sg-kilo-yaz'() { const d = sgOku(); d.kiloYaz = d.kiloYaz === false; sgYaz(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sg-kilo-al'() { if (!sg.kilo || !S.profil) return; const k = sg.kilo.tarih; S.kilo = (S.kilo || []).filter((x) => x.tarih !== k).concat({ tarih: k, kg: sg.kilo.kg }).sort((a, b) => (a.tarih < b.tarih ? -1 : 1)); if (S.kilo[S.kilo.length - 1].tarih === k) S.profil.kilo = sg.kilo.kg; kaydet(true); toast('Tartına eklendi.'); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sg-kes'() { if (!sg.kesOnay) { sg.kesOnay = true; const sY = window.scrollY; render(); window.scrollTo(0, sY); setTimeout(() => { sg.kesOnay = false; }, 4000); return; } sg.kesOnay = false; sgKes(); toast('Bağlantı kesildi. Buradaki kopya silindi.'); render(); },
    // eller serbest antrenman
    'es-ac'() { if (!S.seans || !esIzin()) return; if (esAcik()) { esAcKapa(false); toast('Kamerayla sayım kapandı.'); return; } if (!kmAyar().izinGor) { altSayfa = { tur: 'es-bilgi' }; const sY = window.scrollY; render(); window.scrollTo(0, sY); return; } esAcKapa(true); },
    'es-onay'() { kmAyarYaz({ izinGor: true }); esAcKapa(true); },
    'es-kamera'() { kmAc('odak').then(() => { const c = esSimdi(); if (km.akis && c && c.yer === 'set' && !dinlenme) esDuyur('basla'); }); },
    'es-bitir'() { if (!es.d) { const c = esSimdi(); if (c && c.yer === 'set') EYLEM.tik({ dataset: { h: c.k, i: String(c.i) } }); return; } esSetBitir('elle'); },
    'es-cevir'() { km.on = !km.on; kmDur(); kmAc('odak'); },
    'es-mod'(el) { const m = kmAyar().mod || {}; m[el.dataset.id] = kmModSec(el.dataset.id) === 'ayri' ? 'birlikte' : 'ayri'; kmAyarYaz({ mod: m }); es.d = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'rb-bolge'(el) { rbBolge = rbBolge === el.dataset.deger && el.closest('.yatay') ? '' : el.dataset.deger; render(); if (!el.closest('.yatay')) window.scrollTo(0, 0); },
    'rb-ekip'(el) { rbEkip = el.dataset.deger; render(); },
    'rb-temizle'() { rbAra = ''; rbBolge = ''; rbEkip = ''; render(); },
    'oku-kat'(el) { okuKat = el.dataset.k || 'hepsi'; render(); },
    'ak-ac'(el) {
      akAcik = !akAcik; el.setAttribute('aria-expanded', String(akAcik));
      const k = el.closest('.ak-kart'); if (k) k.classList.toggle('acik', akAcik);
      const l = document.querySelector('.ak-liste'); if (l) l.classList.toggle('acik', akAcik);
      const ip = el.querySelector('.ak-ipucu'); if (ip) ip.firstChild.textContent = akAcik ? 'Gizle' : 'Hareketleri gör';
    },
    'uc-ac'(el) { const k = el.closest('.uc-kap'); const ac = !k.classList.contains('acik'); ucKapat(); if (ac) { k.classList.add('acik'); el.setAttribute('aria-expanded', 'true'); } },
    degisac(el) { degisAcik = degisAcik === el.dataset.id ? null : el.dataset.id; render(); },
    degissec(el) {
      const [gid, i, yeni] = el.dataset.id.split(':'); const g = S.program.gunler.find((x) => x.id === gid); if (!g) return;
      const eski = g.hareketler[+i]; g.hareketler[+i] = M.degistir(S.profil, eski, yeni);
      degisAcik = null; kaydet(); render(); toast(D.HAREKET[eski.id].ad + ' yerine ' + D.HAREKET[yeni].ad + '.');
    },
    basla(el) {
      const g = S.program.gunler.find((x) => x.id === el.dataset.id);
      const setler = {};
      const ara = sonAntrenmanAra(); const oran = donusOran(ara);
      const hl = JSON.parse(JSON.stringify(g.hareketler)); const ks = seansAnahtar({ hareketler: hl });
      const bh = blokHafta();
      if (bh && bh.w) hl.forEach((x) => { if (bh.w.set_fark && birimOf(x) === 'tekrar') x.set = Math.max(1, Math.min(8, (+x.set || 3) + bh.w.set_fark)); if (bh.w.rir && birimOf(x) === 'tekrar') x.rir = bh.w.rir; });
      hl.forEach((x, xi) => { setler[ks[xi]] = setOlustur(x, ks[xi], oran); });
      S.seans = { blokHafta: bh && bh.w ? bh.n : undefined, gunId: g.id, tarih: tarihKey(), baslangic: Date.now(), setler, hareketler: hl, atlanan: {}, donus: oran < 1 ? { ara, oran } : null };
      if (el.dataset.kisa) { kisalt(S.seans); olay('kisa'); }
      sesHazirla(); seAcik = null; offAcik = false;
      kaydet(true);
      if (location.hash.indexOf('#/antrenman') !== 0) git('#/antrenman'); else render();
      window.scrollTo(0, 0); geriSay(g);
    },
    'kapanis-kart'() { const el = document.getElementById('kapanis'); if (!el) return; el.querySelector('.kp-bir').hidden = true; const iki = el.querySelector('.kp-iki'); iki.hidden = false; iki.classList.add('ac'); const b = iki.querySelector('button'); if (b) b.focus(); },
    'kapanis-kapat'() { const el = document.getElementById('kapanis'); if (el) { el.classList.add('git'); setTimeout(() => el.remove(), 320); } document.body.classList.remove('kilit'); if (location.hash.indexOf('#/ilerleme') === 0) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } },
    'kart-ac'(el) { const k = (S.kartlar || []).find((x) => x.hafta === el.dataset.h); if (k) kapanisGoster(k, false); },
    'odak-git'(el) {
      if (!S.seans || Date.now() - odTasiZaman < 500) return; const hl = seansHareket(S.seans); const i = +el.dataset.i; if (!(i >= -1 && i <= hl.length)) return;
      const yon = i > odakAdimNo(S.seans, hl, seansAnahtar({ hareketler: hl })) ? 1 : -1;
      S.seans.odak = i; kaydet(); seAcik = null; dinAcik = null; odMenu = false; odIpucu = false; odSec = null; render(); window.scrollTo(0, 0); odakKay(yon);
    },
    'ap-deg'(el) {
      if (!adimDegis(el.dataset)) return; const d = +el.dataset.d;
      kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
      const b = document.querySelector('[data-ap="' + el.dataset.alan + '"]'); if (b && b.animate && !azHareket) b.animate([{ transform: 'translateY(' + (d > 0 ? 6 : -6) + 'px)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' });
    },
    'ses-yaz'(el) { const sec = el.dataset.hedef; if (sesRec && sesSec === sec) { sesDur(); return; } if (sesRec) sesDur(); sesBasla(sec); },
    'ak-stil'(el) { S.ayar = S.ayar || {}; S.ayar.akKart = el.dataset.deger; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'anim-sec'(el) { S.ayar = S.ayar || {}; S.ayar.anim = el.dataset.deger; kaydet(true); azHareket = sistemAzHareket || S.ayar.anim === 'az'; document.body.classList.toggle('az-hareket', azHareket && !sistemAzHareket); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast(S.ayar.anim === 'az' ? 'Animasyonlar sade.' : 'Animasyonlar tam.'); },
    'gorunum'(el) { S.ayar = S.ayar || {}; S.ayar.seansGorunum = el.dataset.deger === 'liste' ? 'liste' : ''; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    tik(el) {
      const y = S.seans.setler[el.dataset.h][+el.dataset.i];
      y.ok = !y.ok; const rkSet = y.ok ? setRekorMu(el.dataset.h, y) : (setRekorGeriAl(el.dataset.h, y), null);
      kaydet(true); sesHazirla(); if (S.jam) setTimeout(jamDurumGonder, 50);
      const hl0 = seansHareket(S.seans); const dz = hl0[seansAnahtar({ hareketler: hl0 }).indexOf(el.dataset.h)] || {};
      const lst = S.seans.setler[el.dataset.h]; const sonraki = lst.slice(+el.dataset.i + 1).find((z) => !z.ok && !z.atla);
      // odakta hareket bitince sıradaki bitmemiş harekete geç
      let gecti = false; let ss = null;
      odSec = null;
      // süper set: A'nın setinden sonra dinlenmeden B'ye, B'nin setinden sonra dinlenip A'ya
      if (y.ok && y.tur !== 'isinma' && odakMi()) {
        const ksS = seansAnahtar({ hareketler: hl0 }); const bu = ksS.indexOf(el.dataset.h);
        const es = hl0[bu] && hl0[bu].ss ? bu + 1 : (bu > 0 && hl0[bu - 1] && hl0[bu - 1].ss ? bu - 1 : -1);
        if (es >= 0 && es < ksS.length && !(S.seans.atlanan || {})[ksS[es]] && (S.seans.setler[ksS[es]] || []).some((z) => !z.ok && !z.atla && z.tur !== 'isinma')) { ss = { ileri: es > bu }; S.seans.odak = es; gecti = true; }
      }
      if (!ss && y.ok && !sonraki && odakMi()) { const ks0 = seansAnahtar({ hareketler: hl0 }); const bu = ks0.indexOf(el.dataset.h); let n = -1; for (let j = 1; j <= ks0.length; j++) { const c = (bu + j) % ks0.length; if (!hareketBittiMi(S.seans, ks0[c])) { n = c; break; } } if (n >= 0 && n !== bu) { S.seans.odak = n; gecti = true; } else if (n < 0) { S.seans.odak = hl0.length; gecti = true; } }
      const buI = seansAnahtar({ hareketler: hl0 }).indexOf(el.dataset.h);
      const sY = window.scrollY; render(); window.scrollTo(0, gecti ? 0 : sY); if (gecti) odakKay(ss && !ss.ileri ? -1 : 1);
      if (y.ok && odakMi()) odKutla(el.dataset.h, el.dataset.i, buI, gecti);
      if (y.ok && rkSet && odakMi()) rekorAni(rkSet, el.dataset.h, el.dataset.i);
      if (y.ok) {
        if (sesTur() !== 'yok') { if (rkSet) setTimeout(() => bip('rekor'), 400); else bip('set'); } if (navigator.vibrate) navigator.vibrate(18);
        if (ss && ss.ileri) { dinlenme = null; dinlenmeCiz(); toast('Süper set: dinlenmeden devam.'); }
        else if (ss) { const sn = dinSn(dz) || 90; dinlenmeBaslat(sn); jamDinlen(sn); }
        else if (sonraki && sonraki.tur === 'drop') { dinlenme = null; dinlenmeCiz(); toast('Drop set: kiloyu düşür, hemen devam.'); }
        else if (sonraki) { // ısınma hafif: setler arası 30 sn, son ısınmadan ilk çalışma setine 60 sn
          const sn = y.tur === 'isinma' ? (sonraki.tur === 'isinma' ? 30 : Math.min(60, dinSn(dz) || 60)) : dinSn(dz); dinlenmeBaslat(sn); jamDinlen(sn); }
        else if (Object.keys(S.seans.setler).some((h) => !(S.seans.atlanan || {})[h] && S.seans.setler[h].some((z) => !z.ok && !z.atla))) { const sn = dinSn(dz) || 90; dinlenmeBaslat(sn); jamDinlen(sn); toast('Hareket bitti. Dinlen, sonra sıradakine geç.'); }
        const b = document.querySelector('[data-act="tik"][data-h="' + el.dataset.h + '"][data-i="' + el.dataset.i + '"]');
        if (b && b.animate && !azHareket) b.animate([{ transform: 'scale(.82)' }, { transform: 'scale(1.06)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
      } else { dinlenme = null; dinlenmeCiz(); }
    },
    'kisa-iptal'() { kisaGeriAl(S.seans); kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast('Tam antrenman geri geldi.'); },
    simge(el) {
      const s = el.dataset.simge; if (!SIMGE[s] || s === simgeAyar()) return;
      S.ayar = S.ayar || {}; S.ayar.simge = s; kaydet(true); simgeUygula();
      el.closest('.simge-sec').querySelectorAll('[data-simge]').forEach((b) => b.setAttribute('aria-checked', String(b === el)));
      if (tekBasina()) toast('Simge seçildi. Görmek için uygulamayı ana ekrandan kaldırıp yeniden ekle.');
    },
    tema(el) {
      const t = el.dataset.tema; if (!TEMA[t] || t === temaAyar()) return;
      S.ayar = S.ayar || {}; S.ayar.tema = t; delete S.ayar.gece; kaydet(true);
      const kutu = el.closest('.tema-sec');
      if (kutu) { kutu.style.setProperty('--i', TEMA_SIRA.indexOf(t)); kutu.querySelectorAll('[data-tema]').forEach((b) => b.setAttribute('aria-checked', String(b === el))); }
      const n = document.getElementById('temaNot'); if (n) n.textContent = TEMA[t][1];
      const az = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !az) document.startViewTransition(temaUygula); else temaUygula();
    },
    'canli-ac'() { canliAcik = !canliAcik; canliCiz(); },
    'dinlenme-ek'() { if (dinlenme) { dinlenme.bitis += 30000; dinlenme.toplam += 30; dinlenmeCiz(); jamDinlen(Math.round((dinlenme.bitis - Date.now()) / 1000)); } },
    'dinlenme-kapat'() { dinCik(document.getElementById('dinlenme')); },
    'din-ac'(el) { const h = el.dataset.h; const ciz = () => { dinAcik = dinAcik === h ? null : h; if (dinAcik) { acYeni = 'din'; if (odakMi()) seAcik = null; } if (odakMi() && S.seans && dinAcik) odMenu = true; const sY = window.scrollY; render(); window.scrollTo(0, sY); }; if (dinAcik === h) panelKapat('din', ciz); else ciz(); },
    'din-sec'(el) {
      S.ayar = S.ayar || {}; S.ayar.dinOzel = S.ayar.dinOzel || {}; const sn = +el.dataset.sn;
      if (sn) S.ayar.dinOzel[el.dataset.id] = sn; else delete S.ayar.dinOzel[el.dataset.id];
      dinAcik = null; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY);
      toast(sn ? 'Bu harekette dinlenme artık ' + dakYaz(sn) + '.' : 'Önerilen süreye döndü.');
    },
    'din-bildirim'(el) {
      S.ayar = S.ayar || {};
      if (dinBildirimAcik()) { S.ayar.dinBildirim = false; kaydet(true); anahtarCevir(el, false); return; }
      S.ayar.dinBildirim = true; kaydet(true);
      if (Notification.permission === 'granted') { anahtarCevir(el, true); return; }
      Notification.requestPermission().then((d) => { anahtarCevir(el, d === 'granted'); toast(d === 'granted' ? 'Dinlenme bitince bildirim gelecek.' : 'Bildirim izni verilmedi. Telefonun ayarlarından açabilirsin.'); });
    },
    'ekran-acik'(el) { S.ayar = S.ayar || {}; S.ayar.ekranAcik = !ekranAcikAyar(); kaydet(true); ekranKilit(); anahtarCevir(el, S.ayar.ekranAcik); },
    'takip-sec'(el) { S.ayar = S.ayar || {}; if (el.dataset.deger) S.ayar.takip = el.dataset.deger; else delete S.ayar.takip; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'dinlenme-atla'() { const vardi = !!dinlenme; dinlenme = null; dinlenmeCiz(); if (vardi) jamDinlen(0, true); if (vardi) esDinlenmeBitti(); },
    iptal() {
      if (!iptalOnay) { iptalOnay = true; const sY = window.scrollY; render(); window.scrollTo(0, sY); return; }
      S.seans = null; iptalOnay = false; dinlenme = null; kaydet(true); git('#/antrenman');
    },
    bitir(el) {
      // yanlışlıkla basılmasın: ilk basış sorar, ikinci basış (4 sn içinde) bitirir
      if (!S.seans) return;
      if (!Object.keys(S.seans.setler || {}).some((h) => (S.seans.setler[h] || []).some((x) => x.ok && !x.atla && x.tur !== 'isinma'))) { toast('Önce en az bir seti tamamla.'); return; }
      if (!bitirOnay) { bitirOnay = true; clearTimeout(bitirZaman); bitirZaman = setTimeout(() => { if (!bitirOnay) return; bitirOnay = false; if (S.seans && document.querySelector('[data-act="bitir"]')) { const sY0 = window.scrollY; render(); window.scrollTo(0, sY0); } }, 4000); const sY = window.scrollY; render(); window.scrollTo(0, sY); return; }
      // ikinci basış: sayfa kobalt dalgayla döner, özet dalganın arkasından gelir (cam yoksa ya da az harekette doğrudan)
      if (!bitirDalga && el && window.cbCam && window.cbCam.sweep && !azHareket) { bitirDalga = true; clearTimeout(bitirZaman); window.cbCam.sweep(el, () => { try { EYLEM.bitir(el); } finally { bitirDalga = false; } }); return; }
      bitirOnay = false; clearTimeout(bitirZaman); odMenu = false; odEkle = false;
      const s = S.seans; const g = S.program.gunler.find((x) => x.id === s.gunId) || { ad: s.ad || 'Ortak antrenman', hareketler: seansHareket(s) };
      let set = 0, hacim = 0, yeni = 0, isn = 0; const hk = []; const rk = {}; const detay = [];
      const tarih = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
      const gecerli = new Set(seansAnahtar({ hareketler: seansHareket(s) }));
      Object.keys(s.setler).forEach((h) => {
        if (!gecerli.has(h)) return;
        const yapilan = s.setler[h].filter((x) => x.ok && !x.atla).map((x) => Object.assign({ kg: oku(x.kg) || 0, tekrar: parseInt(x.tekrar, 10) || 0 }, x.tur ? { tur: x.tur } : {}));
        if (!yapilan.length) return;
        const calisan = yapilan.filter((x) => x.tur !== 'isinma');
        set += calisan.length; isn += yapilan.length - calisan.length;
        hacim += calisan.reduce((a, x) => a + x.kg * x.tekrar, 0);
        const kh0 = kokId(h); const hid = seansHareket(s)[Array.from(gecerli).indexOf(h)];
        S.son[h] = { tarih: s.tarih, setler: yapilan };
        if (hid && hid.id !== kh0) S.son[hid.id] = { tarih: s.tarih, setler: yapilan };
        // hareket sayfası için geçmiş: her antrenmanda en ağır set ve tahmini 1 tekrar maksimum (son 40 kayıt)
        { const gid = hid ? hid.id : kh0; S.hgec = S.hgec || {}; const l0 = (S.hgec[gid] || []).filter((z) => z.t !== s.tarih);
          const en = calisan.reduce((a, x) => (x.kg > a.kg || (x.kg === a.kg && x.tekrar > a.tekrar) ? x : a), { kg: 0, tekrar: 0 });
          l0.push({ t: s.tarih, kg: en.kg, tk: en.tekrar, s: calisan.length, e1: en.kg && en.tekrar ? Math.round(en.kg * (1 + Math.min(en.tekrar, 12) / 30) * 10) / 10 : 0 });
          S.hgec[gid] = l0.slice(-40); }
        { const en2 = calisan.reduce((a, x) => (x.kg > a.kg || (x.kg === a.kg && x.tekrar > a.tekrar) ? x : a), { kg: 0, tekrar: 0 }); const hd = D.HAREKET[hid ? hid.id : kh0];
          if (calisan.length) hk.push({ ad: hd ? hd.ad : h, top: s.setler[h].filter((z) => z.tur !== 'isinma').length, ok: calisan.length, kg: en2.kg, tk: en2.tekrar });
          detay.push(Object.assign({ i: hid ? hid.id : kh0, a: hd ? hd.ad : h, s: yapilan.map((x) => [x.kg, x.tekrar, x.tur === 'isinma' ? 'i' : x.tur === 'drop' ? 'd' : 0]) }, hid && hid.ss ? { ss: 1 } : {}, s.hn && s.hn[hid ? hid.id : kh0] ? { n: String(s.hn[hid ? hid.id : kh0]).slice(0, 200) } : {})); }
        const kh = hid ? hid.id : kh0; if (!D.HAREKET[kh] || D.HAREKET[kh].tip === 's') return;
        calisan.forEach((x) => {
          if (!x.kg || !x.tekrar) return;
          const r = S.rekor[kh];
          if (!r || e1rm(x.kg, x.tekrar) > e1rm(r.kg, r.tekrar) + 0.01) { if (r && r.tarih !== tarih) { yeni++; rk[kh] = { ad: D.HAREKET[kh].ad, once: r.kg }; } S.rekor[kh] = { kg: x.kg, tekrar: x.tekrar, tarih }; if (rk[kh]) { rk[kh].kg = x.kg; rk[kh].tk = x.tekrar; } }
          S.ilk = S.ilk || {}; if (!S.ilk[kh] || (S.ilk[kh].tarih === s.tarih && e1rm(x.kg, x.tekrar) > e1rm(S.ilk[kh].kg, S.ilk[kh].tekrar))) S.ilk[kh] = { kg: x.kg, tekrar: x.tekrar, tarih: s.tarih };
        });
      });
      if (!set) { toast('Önce en az bir seti tamamla.'); return; }
      const ksB = seansAnahtar({ hareketler: seansHareket(s) }); const kaslar = [];
      seansHareket(s).forEach((x, xi) => { if (!(s.setler[ksB[xi]] || []).some(setSayilir)) return; ((K.HAREKET[x.id] || {}).birincil || []).forEach((m) => { const gr = KAS_GRUP[m]; if (gr && kaslar.indexOf(gr) < 0) kaslar.push(gr); }); });
      const dkB = Math.max(1, Math.round((Date.now() - s.baslangic) / 60000));
      { const gk = gun(s.tarih); const onc = gk.antrenman; const yeniP = { ad: g.ad, set, hacim: Math.round(hacim), dk: dkB, bas: s.baslangic };
        if (onc) {
          // aynı gün ikinci antrenman: Bugün, Geçmiş ve istatistikler aynı toplamı görsün
          const parca = (onc.parca || [{ ad: onc.ad, set: onc.set || 0, hacim: onc.hacim || 0, dk: onc.dk || 0, bas: onc.bas || 0 }]).concat([yeniP]);
          const tumKas = (onc.kaslar || []).slice(); kaslar.forEach((m) => { if (tumKas.indexOf(m) < 0) tumKas.push(m); });
          gk.antrenman = Object.assign({}, onc, { ad: g.ad, set: (onc.set || 0) + set, hacim: (onc.hacim || 0) + Math.round(hacim), dk: (onc.dk || 0) + dkB, kaslar: tumKas, n: parca.length, parca });
          if (!s.kisa) delete gk.antrenman.kisa; delete gk.antrenman.fb;
        } else gk.antrenman = Object.assign({ ad: g.ad, set, hacim: Math.round(hacim), dk: dkB, kaslar, bas: s.baslangic }, s.kisa ? { kisa: true } : {}); }
      { const gg = gOku(); (gg.gun[s.tarih] = gg.gun[s.tarih] || []).push(Object.assign({ ad: g.ad, bas: s.baslangic, bit: Date.now(), dk: dkB, set, hacim: Math.round(hacim), isn, kaslar, h: detay, rk: Object.keys(rk), spor: (S.profil && S.profil.spor) || 'fitness' }, s.kisa ? { kisa: 1 } : {}, S.jam ? { jam: 1 } : {}));
        if (gg.bek.indexOf(s.tarih) < 0) gg.bek.push(s.tarih); gYaz(); gecmisGonder(); }
      S.sonSeans = { hl: JSON.parse(JSON.stringify(seansHareket(s))).slice(0, 14), tarih: s.tarih, ad: g.ad, set, hacim: Math.round(hacim), dk: dkB, rekor: yeni, kaslar, donus: !!s.donus, kisa: !!s.kisa, hk: hk.slice(0, 8), rk: Object.keys(rk).map((k) => rk[k]).slice(0, 3) }; fbTaslak = null;
      if (S.jam) S.jamRekor = yeni;
      antrenmanAkisa(S.sonSeans);
      if (s.donus) S.donusYapildi = true;
      const yeniR = yeniRozetler(); if (yeniR.length) S.sonSeans.rozet = yeniR.map((r) => r.ad).slice(0, 8);
      olay('antrenman_bitti'); nkTanisIste();
      const jamOzet = S.jam ? { sure: Math.max(1, Math.round((Date.now() - s.baslangic) / 60000)), rekor: yeni } : null;
      if (S.jam) { const kod = S.jam.kod; setTimeout(() => { if (S.sonSeans) S.sonSeans.jam = kod; }, 0); jamDurumGonder(true, jamOzet).then(() => jamCek()); }
      S.seans = null; dinlenme = null; S.sonSeans.rekor = yeni; kaydet(true); skorGonder();
      if (sesTur() !== 'yok') { sesHazirla(); bip(yeni ? 'rekor' : 'bitis'); }
      if (navigator.vibrate) navigator.vibrate(yeni ? [60, 80, 160] : [40]);
      // rozet ve rekor haberi bildirimle değil, bitiş kartının içinde (ekranBitti)
      git('#/bitti'); setTimeout(() => kutla(!!yeni), 260);
    },
    async 'soz-paylas'() { await gorselPaylas(sozKarti(), 'comeback-soz.png', 'COMEBACK. haftalık planım'); olay('paylas'); },
    async paylas() {
      if (!/^#\/kart/.test(location.hash)) { git('#/kart/hafta'); return; }
      const c = haftaKarti(); olay('paylas');
      const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
      const dosya = new File([blob], 'comeback-hafta.png', { type: 'image/png' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [dosya] })) { await navigator.share({ files: [dosya], title: 'COMEBACK. haftam' }); return; }
      } catch (e) { if (e && e.name === 'AbortError') return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'comeback-hafta.png'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000); toast('Görsel indirildi.');
    },
    'foto-aci'(el) { fotoAci = el.dataset.deger; karsilastir = 50; render(); },
    async 'foto-sil'(el) { if (el.dataset.onay !== '1') { el.dataset.onay = '1'; toast('Silmek için tekrar bas.'); return; } try { await fotoIslem('sil', el.dataset.a); } catch (e) { /* yok */ } if (fotoUrl[el.dataset.a]) URL.revokeObjectURL(fotoUrl[el.dataset.a]); delete fotoUrl[el.dataset.a]; fotoListe = (fotoListe || []).filter((a) => a !== el.dataset.a); render(); },
    'hk-duzen'(el) { S.ayar = S.ayar || {}; S.ayar.haftaDuzen = el.dataset.d; kaydet(); document.querySelectorAll('[data-act="hk-duzen"]').forEach((b) => { const a = b === el; b.setAttribute('aria-pressed', String(a)); b.setAttribute('aria-checked', String(a)); }); hkOnizle(); },
    'kr-renk'(el) { S.ayar = S.ayar || {}; S.ayar.kartRenk = el.dataset.r; kaydet(); document.querySelectorAll('[data-act="kr-renk"]').forEach((b) => b.setAttribute('aria-checked', String(b === el))); hkOnizle(); bkOnizle(); ylOnizle(); },
    async 'yl-paylas'() { olay('paylas'); try { await gorselPaylas(yilAfis(krRenk()), 'comeback-yil.png', 'COMEBACK. yılım'); } catch (e) { toast('Görsel hazırlanamadı.'); } },
    async 'hk-paylas'() { olay('paylas'); try { await gorselPaylas(haftaAfis((S.ayar || {}).haftaDuzen || 'serit', krRenk()), 'comeback-hafta.png', 'COMEBACK. haftam'); } catch (e) { toast('Görsel hazırlanamadı.'); } },
    'rapor-ay'(el) { raporAy = +el.dataset.deger; render(); },
    'ist-donem'(el) { istDonem = el.dataset.d; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    su(el) { const g = gun(); g.su = Math.max(0, (g.su || 0) + (+el.dataset.ml)); if (+el.dataset.ml > 0) { olay('su'); nkAnSu(); } kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); if (+el.dataset.ml > 0 && !azHareket) { const b = document.querySelector('.su-bardak'); if (b) b.classList.add('dol'); }
      const o = document.querySelector('.su-kutu .orta'); if (o && o.animate && !azHareket) o.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px) scale(1.04)', offset: 0.4 }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.34,1.5,.64,1)' }); },
    dunden(el) {
      const t = el.dataset.tur; const dun = S.gunluk[dunKey()]; if (!dun) return;
      const dl = dun.ogun.filter((o) => o.ogun === t); dl.forEach((o) => gun().ogun.push(Object.assign({}, o, { id: kimlik(), saat: saat() }))); if (dl.length) nkAnOgun(dl, t);
      kaydet(true); toast('Dünkü ' + OGUN_AD[t].toLocaleLowerCase('tr') + ' eklendi.'); render();
    },
    'ogun-kaydet'(el) {
      const t = el.dataset.tur; const l = gun().ogun.filter((o) => o.ogun === t); if (!l.length) return;
      const ad = OGUN_AD[t] + ' · ' + l.map((o) => o.ad.split(' · ')[0]).slice(0, 2).join(', ');
      S.kayitliOgun = (S.kayitliOgun || []).concat([{ ad: ad.slice(0, 40), tur: t, kalemler: l.map((o) => ({ ad: o.ad, g: o.g, k: o.k, p: o.p, kh: o.kh, y: o.y })) }]).slice(-12);
      kaydet(true); toast('Kaydedildi. Beslenme ekranından tek dokunuşla ekleyebilirsin.'); render();
    },
    'kayitli-ekle'(el) {
      const k = (S.kayitliOgun || [])[+el.dataset.i]; if (!k) return;
      k.kalemler.forEach((x) => gun().ogun.push(Object.assign({}, x, { id: kimlik(), ogun: ogunTuru(), saat: saat(), kaynak: 'kayitli' }))); nkAnOgun(k.kalemler, ogunTuru());
      kaydet(true); toast(k.ad + ' eklendi.'); render();
    },
    'kayitli-sil'(el) { const l = S.kayitliOgun || []; const i = +el.dataset.i; const x = l.splice(i, 1)[0]; kaydet(true); render(); if (x) geriAl('Kayıtlı öğün silindi.', () => { (S.kayitliOgun = S.kayitliOgun || []).splice(i, 0, x); }); },
    async oneri() {
      if (!hesap) { toast('Öneri için giriş yap.'); return; }
      const g = gun(); const tp = toplam(fsHaric(g.ogun)); const h = S.hedef;
      oneriYuk = true; oneri = null; render();
      try {
        const r = await fetch('/api/comeback/koc', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tur: 'yemek', ogun: OGUN_AD[ogunTuru()], kalan_kcal: Math.round(h.kcal - tp.k), kalan_protein: Math.round(h.protein - tp.p), hedef: S.profil.hedef, bugun: fsHaric(g.ogun).map((o) => o.ad).slice(0, 12) }) });
        const j = await r.json().catch(() => ({}));
        if (r.ok && Array.isArray(j.liste)) { oneri = { liste: j.liste }; olay('koc_mesaj'); } else toast(j.hata || 'Öneri alınamadı.');
      } catch (e) { toast('Bağlantı kurulamadı.'); }
      oneriYuk = false; render();
    },
    'oneri-ekle'(el) {
      const x = oneri && oneri.liste[+el.dataset.i]; if (!x) return;
      gun().ogun.push({ id: kimlik(), ad: x.ad, g: x.g, k: x.k, p: x.p, kh: x.kh, y: x.y, ogun: ogunTuru(), saat: saat(), kaynak: 'oneri' }); nkAnOgun([x], ogunTuru());
      kaydet(true); toast(x.ad + ' eklendi.'); render();
    },
    'ogun-sil'(el) { const g = gun(); const i = g.ogun.findIndex((o) => o.id === el.dataset.id); if (i < 0) return; const x = g.ogun.splice(i, 1)[0]; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); geriAl(x.ad + ' silindi.', () => { g.ogun.splice(i, 0, x); }); },
    'yem-kat'(el) {
      yemKat = el.dataset.deger; aramaQ = ''; const i = document.getElementById('araQ'); if (i) i.value = '';
      const yx = (document.querySelector('.yem-kat') || {}).scrollLeft || 0; const sY = window.scrollY; render(); window.scrollTo(0, sY);
      const r = document.querySelector('.yem-kat'); if (r) r.scrollLeft = yx;
    },
    'yerel-sec'(el) {
      const y = (S.urunlerim || []).concat(D.YEMEK).find((x) => x.ad === el.dataset.ad) || sonYenenler().find((x) => x.ad === el.dataset.ad); if (!y) return;
      taslak = Object.assign({}, y, { secilenG: y.g, kaynak: 'liste', donus: '#/ekle/ara' }); git('#/porsiyon');
    },
    'marka-ara'() { markaAra(aramaQ); },
    'marka-sec'(el) {
      const u = aramaSonuc && aramaSonuc.urunler[+el.dataset.i]; if (!u) return;
      taslak = Object.assign({}, u, { secilenG: u.g || 100, kaynak: 'off', donus: '#/ekle/ara' }); git('#/porsiyon');
    },
    'fs-sec'(el) {
      const g = fsSonuc && fsSonuc.liste && fsSonuc.liste[+el.dataset.i]; if (!g) return; const x = fsPor(g); const o = 100 / x.gram;
      taslak = { ad: g.ad, marka: g.marka, k: x.k * o, p: x.p * o, kh: x.kh * o, y: x.y * o, g: Math.round(x.gram), birim: x.ad, secilenG: Math.round(x.gram), kaynak: 'fs', fs: { fid: g.fid, sid: x.sid, gram: x.gram }, donus: '#/ekle/ara' }; git('#/porsiyon');
    },
    'por-hizli'(el) { taslak.secilenG = +el.dataset.g; render(); },
    'por-ekle'() {
      const g = taslak.secilenG || 0; if (!(g > 0)) { toast('Gram miktarını gir.'); return; }
      if (taslak.kaynak === 'fs') { const o = { id: kimlik(), fs: { fid: taslak.fs.fid, sid: taslak.fs.sid, miktar: Math.round((g / taslak.fs.gram) * 1000) / 1000 }, g, ogun: taslak.ogun || ogunTuru(), saat: saat(), kaynak: 'fs' }; fsDoldur(o); gun().ogun.push(o); }
      else gun().ogun.push({ id: kimlik(), ad: taslak.ad + (taslak.marka ? ' · ' + taslak.marka : ''), g, k: (taslak.k * g) / 100, p: (taslak.p * g) / 100, kh: (taslak.kh * g) / 100, y: (taslak.y * g) / 100, ogun: taslak.ogun || ogunTuru(), saat: saat() });
      olay(taslak.donus === '#/ekle/barkod' ? 'ogun_barkod' : 'ogun_liste'); nkAnOgun([taslak], taslak.ogun || ogunTuru());
      kaydet(true); toast(taslak.ad + ' eklendi.'); taslak = null; git('#/beslenme');
    },
    'foto-g'(el) {
      const x = fotoSonuc.kalemler[+el.dataset.i]; const adim = x.g >= 100 ? 25 : 10;
      const yeni = Math.max(adim, x.g + adim * +el.dataset.yon); const o = yeni / x.g;
      x.g = yeni; x.k *= o; x.p *= o; x.kh *= o; x.y *= o; render();
    },
    'foto-sil-kalem'(el) { fotoSonuc.kalemler.splice(+el.dataset.i, 1); if (!fotoSonuc.kalemler.length) fotoSonuc.kalemler = null; render(); },
    'foto-anlat'(el) {
      const x = fotoSonuc && fotoSonuc.kalemler && fotoSonuc.kalemler[+el.dataset.i]; const n = document.getElementById('fotoNot'); if (!x || !n) return;
      const on = x.ad + ': '; if (n.value.indexOf(on) < 0) n.value = (n.value.trim() ? n.value.trim() + ', ' : '') + on; fotoNot = n.value;
      n.scrollIntoView({ block: 'center', behavior: azHareket ? 'auto' : 'smooth' }); n.focus({ preventScroll: true }); try { n.setSelectionRange(n.value.length, n.value.length); } catch (e) { /* yok */ }
    },
    'foto-tekrar'() { if (!fotoSonuc || !fotoSonuc.resim) return; const n = document.getElementById('fotoNot'); if (n) fotoNot = n.value; if (!fotoNot.trim()) { toast('Önce ne yediğini kısaca yaz.'); if (n) n.focus(); return; } fotoAnaliz(null, fotoSonuc.resim); },
    'foto-kaydet'() {
      const tur = ogunTuru();
      fotoSonuc.kalemler.forEach((x) => gun().ogun.push({ id: kimlik(), ad: x.ad, g: x.g, k: x.k, p: x.p, kh: x.kh, y: x.y, ogun: tur, saat: saat(), kaynak: 'foto' }));
      olay('ogun_foto'); nkAnOgun(fotoSonuc.kalemler, tur);
      kaydet(true); toast('Tabağın kaydedildi.'); fotoSonuc = null; fotoNot = ''; git('#/beslenme');
    },
    'barkod-kamera'() { barkodBaslat(); },
    fener(el) { fenerDegistir(el); },
    'sifre-goster'(el) {
      const i = el.parentNode.querySelector('input'); const ac = i.type === 'password';
      i.type = ac ? 'text' : 'password'; el.setAttribute('aria-label', ac ? 'Şifreyi gizle' : 'Şifreyi göster');
    },
    'sifremi-unuttum'() { sifreGonderildi = ''; git('#/sifre'); },
    async cikis() {
      await senkronGonder();
      // bu cihazın bildirim aboneliği bu hesapla birlikte kapanır: sonraki kullanıcıya eski hatırlatmalar gelmesin
      try { if ('serviceWorker' in navigator && 'PushManager' in window) { const rg = await navigator.serviceWorker.getRegistration(); const ab = rg && await rg.pushManager.getSubscription(); if (ab) { await fetch('/api/comeback/hatirlat/cik', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ uc: ab.endpoint }) }).catch(() => {}); await ab.unsubscribe().catch(() => {}); } } } catch (e) { /* yine de çık */ }
      try { hatSon = ''; } catch (e) { /* yok */ }
      try { await istek('cikis', 'POST', {}); } catch (e) { /* yine de çık */ }
      hesap = null; S = bos(); try { localStorage.removeItem(ANAHTAR); localStorage.removeItem('cb-sira-ozet'); localStorage.removeItem(GKEY); G = null; localStorage.removeItem(FS_KEY); fsOn = null; } catch (e) { /* yok */ } sgKes();
      toast('Çıkış yapıldı.'); git('#/');
    },
    'bekleme-hedef'(el) { beklemeHedef = el.getAttribute('aria-pressed') === 'true' ? '' : el.dataset.deger; el.parentNode.querySelectorAll('.hap').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.deger === beklemeHedef))); },
    async 'yon-karar'(el) {
      const d = el.dataset;
      if (d.ceza === 'kalici' && !confirm('Bu kişi toplulukta kalıcı olarak paylaşım yapamayacak. Emin misin?')) return;
      const neden = d.ceza ? (prompt('Kullanıcının göreceği neden (kısa):', 'Topluluk kurallarına aykırı içerik.') || '') : '';
      if (d.ceza && !neden) return;
      if (d.tur && d.id && d.ceza) await tistek('moderasyon', 'POST', { tur: d.tur, id: +d.id, gizli: true });
      const r = await tistek('karar', 'POST', { rapor: d.rapor ? +d.rapor : 0, kullanici: d.k || '', duzelt: d.duzelt || '', ceza: d.ceza || '', neden });
      toast(r.ok ? 'Kaydedildi.' : (r.j.hata || 'Olmadı. Bir daha dene.')); yon.veri = null; render();
    },
    async 'yon-ceza-kaldir'(el) { const r = await tistek('ceza-kaldir', 'POST', { kullanici: el.dataset.k }); toast(r.ok ? 'Ceza kaldırıldı.' : 'Olmadı.'); yon.veri = null; render(); },
    async 'yon-mod'(el) { const r = await tistek('moderasyon', 'POST', { tur: el.dataset.tur, id: +el.dataset.id, gizli: el.dataset.gizli === '1' }); toast(r.ok ? 'Kaydedildi.' : 'Olmadı. Bir daha dene.'); yon.veri = null; render(); },
    async 'yon-rol'(el) { const r = await istek('yonetim/rol', 'POST', { eposta: el.dataset.eposta, rol: el.dataset.rol }); toast(r.ok ? 'Güncellendi.' : (r.j.hata || 'Olmadı. Bir daha dene.')); yon.veri = null; render(); },
    'yon-sekme'(el) { yon.sekme = el.dataset.deger; render(); },
    async 'yon-premium-kaldir'(el) {
      if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin?'; setTimeout(() => { if (el.isConnected) { el.dataset.onay = ''; el.textContent = 'Kaldır'; } }, 3000); return; }
      const r = await istek('yonetim/premium', 'POST', { eposta: el.dataset.eposta, gun: 0 }).catch(() => ({ ok: false, j: {} })); toast(r.ok ? 'Premium kaldırıldı.' : (r.j.hata || 'Olmadı.')); if (r.ok) { yon.veri = null; render(); }
    },
    'yon-yenile'() { yon.veri = null; render(); },
    async 'yon-onay'(el) {
      el.disabled = true;
      const r = await istek('yonetim/onay', 'POST', { eposta: el.dataset.eposta, durum: el.dataset.durum }).catch(() => ({ ok: false, j: {} }));
      if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Kaydedilemedi.'); return; }
      toast(el.dataset.durum === 'onayli' ? 'Onaylandı. Artık bu e-postayla kayıt olabilir.' : 'Reddedildi.');
      yon.veri = null; render();
    },
    'yag-kaydet'(el) {
      const d = +el.dataset.deger; if (!(d > 0)) return; const t = tarihKey(); const once = (S.olcu || []).find((x) => x.tarih === t);
      S.olcu = (S.olcu || []).filter((x) => x.tarih !== t).concat(Object.assign({}, once || { tarih: t }, { yag: d })); kaydet(true); toast('Yağ oranın bugünün ölçülerine kaydedildi.'); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'o3-sec'(el) {
      o3Sec = el.dataset.k; const ad = (O3_LISTE.find((x) => x[0] === o3Sec) || [])[1] || '';
      document.querySelectorAll('[data-act="o3-sec"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === o3Sec)));
      const k = document.querySelector('.o3[data-o3]'); if (k) { k.dataset.o3Ad = ad; k.dataset.o3Sec = o3Sec; k.setAttribute('aria-label', 'Döndürülebilir insan mankeni; seçili ölçü: ' + ad); }
      const a = document.getElementById('o3Ad'), n = document.getElementById('o3Nasil'); if (a) a.textContent = ad; if (n) n.textContent = o3Nasil(o3Sec);
    },
    'o3-gir'() { EYLEM['olcu-odak']({ dataset: { k: o3Sec } }); },
    'olcu-odak'(el) { const i = document.getElementById('olcu_' + el.dataset.k); if (!i) return; const az = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; i.scrollIntoView({ behavior: az ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => { try { i.focus({ preventScroll: true }); } catch (e) { i.focus(); } }, az ? 0 : 380); },
    'olcu-sec'(el) { olcuSec = el.dataset.deger; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sira-sec'(el) { sira[el.dataset.tur] = el.dataset.deger; sira.veri = null; render(); },
    async 'sira-katil'(el) {
      const acik = el.dataset.acik === '1';
      const r = await tistek('siralama/katil', 'POST', { acik }); if (!r.ok) { toast(r.j.hata || 'Kaydedilemedi.'); return; }
      if (acik) { olay('siralama'); await skorGonder(); toast('Sıralamaya katıldın.'); } else toast('Sıralamadan çıktın; skorların silindi.');
      sira.veri = null; render();
    },
    fb(el) {
      const t = fbTaslak || (fbTaslak = { zor: 0, iyi: [], agri: [], not: '' }); const g = el.dataset.grup, d = el.dataset.deger;
      const n = document.getElementById('fbNot'); if (n) t.not = n.value;
      if (g === 'zor') t.zor = t.zor === +d ? 0 : +d;
      else if (g === 'iyi') { const i = t.iyi.indexOf(d); if (i >= 0) t.iyi.splice(i, 1); else t.iyi.push(d); }
      else if (d === 'yok') { t.agri = []; t.agriYok = !t.agriYok; }
      else { t.agriYok = false; const i = t.agri.indexOf(d); if (i >= 0) t.agri.splice(i, 1); else t.agri.push(d); }
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'fb-kaydet'() {
      const b = S.sonSeans; const t = fbTaslak; if (!b || !t) { S.sonSeans = null; fbTaslak = null; altSayfa = null; kaydet(); git('#/'); return; }
      const n = document.getElementById('fbNot'); if (n) t.not = n.value.trim().slice(0, 200);
      altSayfa = null;
      if (!t.zor && !t.iyi.length && !t.agri.length && !t.agriYok && !t.not) { S.sonSeans = null; fbTaslak = null; kaydet(); git('#/'); return; }
      const a = gun(b.tarih).antrenman; if (a) a.fb = { zor: t.zor || 0, iyi: t.iyi.slice(), agri: t.agri.slice(), not: t.not || '' }; { const gl = gOku().gun[b.tarih]; if (gl && gl.length && a && a.fb) { gl[gl.length - 1].fb = a.fb; if (G.bek.indexOf(b.tarih) < 0) G.bek.push(b.tarih); gYaz(); gecmisGonder(); } }
      S.sonSeans = null; fbTaslak = null; olay('antrenman_his'); kaydet(true);
      toast(t.agri.length ? 'Kaydedildi. Ağrıyan bölgeyi bir sonraki antrenmanda zorlama.' : 'Kaydedildi. Teşekkürler.'); git('#/');
    },
    'fb-gec'() { S.sonSeans = null; fbTaslak = null; kaydet(); git('#/'); },
    'pd-blok'(el) { pBlok = +el.dataset.deger || 0; const t = document.getElementById('pdAnlat'); if (t) pAnlat = t.value; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'pd-blok-sil'() { const pr = ptaslakAl(); delete pr.blok; render(); },
    'pd-kur'() { const t = document.getElementById('pdAnlat'); if (t) pAnlat = t.value; programKur(); },
    'tk-al'(el) {
      const g = gun(); g.takviye = g.takviye || {}; const id = el.dataset.id; const t = (S.takviye || []).find((x) => x.id === id);
      // protein tozu alınınca günlük kaloriye ve proteine de yazılır; geri alınınca silinir
      const proteinMi = t && /whey|protein tozu|izolat|kazein|casein/i.test(t.ad);
      if (g.takviye[id]) { delete g.takviye[id]; if (proteinMi) g.ogun = g.ogun.filter((o) => o.tk !== id); }
      else {
        g.takviye[id] = 1; olay('takviye'); nkAnTakviye(t);
        if (proteinMi) {
          const d = String(t.doz || ''); const gm = d.match(/(\d+(?:[.,]\d+)?)\s*g\b/i); const ol = d.match(/(\d+(?:[.,]\d+)?)\s*ölçek/i);
          const gr = gm ? oku(gm[1]) : ol ? oku(ol[1]) * 30 : 30;
          g.ogun.push({ id: kimlik(), ad: t.ad, g: gr, k: gr * 4, p: gr * 0.78, kh: gr * 0.08, y: gr * 0.06, ogun: ogunTuru(), saat: saat(), kaynak: 'takviye', tk: id });
          toast(t.ad + ' öğünlerine eklendi: +' + Math.round(gr * 0.78) + ' g protein, ' + Math.round(gr * 4) + ' kcal.');
        }
      }
      kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    async 'tk-hat'(el) {
      S.ayar = S.ayar || {}; const a = hatAyar(); const ac = !a.takviye;
      if (ac && Notification.permission !== 'granted') { const d = await Notification.requestPermission(); if (d !== 'granted') { toast('Bildirim izni verilmedi. Ayarlardan açabilirsin.'); return; } }
      a.takviye = ac; S.ayar.hat = a; kaydet(true);
      el.setAttribute('aria-pressed', String(ac)); const sa = el.parentElement && el.parentElement.querySelector('.hat-saatler'); if (sa) sa.hidden = !ac;
      await hatEsitle(true);
      toast('Takviye hatırlatıcısı ' + (ac ? 'açık.' : 'kapalı.'));
    },
    'tk-hazir'(el) { if (!el.dataset.ad) return; S.takviye = (S.takviye || []).concat([{ id: kimlik(), ad: el.dataset.ad, doz: el.dataset.doz || '', zaman: '' }]); kaydet(true); render(); toast(el.dataset.ad + ' eklendi.'); },
    'tk-duzen'(el) { tkDuzen = el.dataset.id || null; render(); },
    'tk-sil'(el) { const l = S.takviye || []; const i = l.findIndex((x) => x.id === el.dataset.id); if (i < 0) return; const x = l.splice(i, 1)[0]; kaydet(true); render(); geriAl(x.ad + ' listeden çıktı.', () => { (S.takviye = S.takviye || []).splice(i, 0, x); }); },
    async 'ai-bildir'(el) {
      const neden = prompt('Bu cevapta ne yanlış? (uygunsuz, tehlikeli, yanlış bilgi…)', '');
      if (neden === null) return;
      S.aiOy = S.aiOy || {}; S.aiOy[el.dataset.anahtar] = -1; kaydet();
      const r = hesap ? await istek('ai-oy', 'POST', { tur: el.dataset.tur, oy: -1, bildir: true, neden: String(neden).slice(0, 200), ornek: el.dataset.ornek }).catch(() => ({ ok: false })) : { ok: false };
      toast(r.ok ? 'Bildirildi. 24 saat içinde inceliyoruz.' : 'Gönderilemedi. Yardım ve görüş’ten yazabilirsin.');
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'ai-izin'() {
      if (!hesap) return;
      if (hesap.aiOnay) { istek('ai-onay', 'POST', { onay: false }).then((r) => { if (r.ok) { hesap.aiOnay = false; toast('Yapay zekâ izni kaldırıldı. Bu özellikleri kullanmak istediğinde yeniden sorarız.'); render(); } else toast('Olmadı. Bir daha dene.'); }); return; }
      aiOnaySor().then((v) => { if (v) { toast('İzin verildi.'); render(); } });
    },
    'hb-yeniden'() { hb.yeniden = true; render(); },
    'ai-oy'(el) {
      S.aiOy = S.aiOy || {}; const a = el.dataset.anahtar; const oy = +el.dataset.oy;
      if (S.aiOy[a] === oy) return; S.aiOy[a] = oy; kaydet();
      if (hesap) istek('ai-oy', 'POST', { tur: el.dataset.tur, oy, ornek: el.dataset.ornek }).catch(() => {});
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'hp-gun'(el) { if (!hpTaslak) return; const i = +el.dataset.i; const j = hpTaslak.gunler.indexOf(i); if (j >= 0) hpTaslak.gunler.splice(j, 1); else hpTaslak.gunler.push(i); const sY = window.scrollY; render(); window.scrollTo(0, sY); sicra('.hp-gun[data-i="' + i + '"]'); },
    'bo-gor'(el) { const once = boGor; boGor = el.dataset.v || 'k'; const k = el.closest('.bo-kutu'); if (!k) { render(); return; } k.querySelectorAll('[data-act="bo-gor"]').forEach((b) => b.setAttribute('aria-selected', String(b === el))); if (once === boGor) return; const y = document.getElementById('boYazi'); const hk = k.querySelector('.bo-hk');
      if (y) { const g = gun(); const t = document.createElement('div'); t.innerHTML = boYazi(toplam(g.ogun), S.hedef); const n = t.firstElementChild;
        const es = y.querySelectorAll('[data-cam-sayi]'), ys = n.querySelectorAll('[data-cam-sayi]');
        if (es.length === ys.length && es[0] && es[0].dataset.camHazir) {
          // cam'lı: başlık süzülür, rakamlar yerinde yeni değere döner
          es.forEach((e, i) => { e.dataset.sonek = ys[i].dataset.sonek || ''; e.dataset.v = ys[i].dataset.v; });
          const a0 = y.querySelector('.b-baslik'), b0 = n.querySelector('.b-baslik'); if (a0 && b0) { a0.innerHTML = b0.innerHTML; a0.classList.remove('gir'); void a0.offsetWidth; a0.classList.add('gir'); }
        } else { n.classList.add('gir'); y.replaceWith(n); } }
      if (hk) hk.setAttribute('data-sec', boGor); },
    'hp-ac'() { hpAcik = true; hpGiris = true; hpTaslak = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'hp-kapat'() { const pd = document.querySelector('.hp-perde'); const kapa = () => { hpAcik = false; const sY = window.scrollY; render(); window.scrollTo(0, sY); }; if (pd && !azHareket) { pd.classList.add('cikis'); setTimeout(kapa, 250); } else kapa(); },
    'hp-kaydet'() { if (!hpTaslak || !hpTaslak.gunler.length) return; hpAcik = false; haftaPlanUygula(planHaftasi(), hpTaslak.gunler); kaydet(true); olay('haftaplan'); toast('Söz verildi: bu hafta ' + hpTaslak.gunler.length + ' gün. Gerisi sende.'); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'hk-goster'(el) { const i = +el.dataset.i; hkSec = hkSec === i && el.classList.contains('hk-gun') ? null : Math.max(0, Math.min(6, i)); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'hk-gun'(el) {
      const bas = haftaBasi(); const i = +el.dataset.i; const p = (S.haftaPlan || {})[tarihKey(bas)];
      const secili = (p ? p.gunler : hpVarsayilan(bas)).slice(); const j = secili.indexOf(i);
      if (j >= 0) secili.splice(j, 1); else secili.push(i);
      haftaPlanUygula(bas, secili); kaydet(true);
      const sY = window.scrollY; render(); window.scrollTo(0, sY); sicra('.hk-gun[data-i="' + i + '"]');
      toast(GUN_AD[i] + (j >= 0 ? ' dinlenme günü oldu.' : ' antrenman günü oldu.') + ' Bu hafta ' + secili.length + ' gün.');
    },
    'hp-gec'() { S.ayar = S.ayar || {}; S.ayar.hpGec = tarihKey(planHaftasi()); kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ses-seviye'(el) { S.ayar = S.ayar || {}; S.ayar.sesSeviye = el.dataset.deger; kaydet(true); sesHazirla(); bip(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'bildirim-izin'() { if (!bildirimVar()) return; Notification.requestPermission().then((d) => { toast(d === 'granted' ? 'Bildirimler açık.' : 'Bildirim izni verilmedi.'); S.ayar = S.ayar || {}; S.ayar.bildirimSoruldu = 1; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); }); },
    async 'hat-ac'(el) {
      const tur = el.dataset.tur; S.ayar = S.ayar || {}; const a = hatAyar(); const ac = !a[tur];
      if (ac && Notification.permission !== 'granted') { const d = await Notification.requestPermission(); if (d !== 'granted') { toast('Bildirim izni verilmedi. Ayarlardan açabilirsin.'); const sY = window.scrollY; render(); window.scrollTo(0, sY); return; } }
      a[tur] = ac; S.ayar.hat = a; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY);
      await hatEsitle(true); if (hatDurum) { const y = window.scrollY; render(); window.scrollTo(0, y); }
      toast(({ su: 'Su', takviye: 'Takviye', antrenman: 'Antrenman' })[tur] + ' hatırlatıcısı ' + (ac ? 'açık.' : 'kapalı.'));
    },
    'hat-aralik'(el) { S.ayar = S.ayar || {}; const a = hatAyar(); a.suAralik = +el.dataset.deger; S.ayar.hat = a; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); hatEsitle(true); },
    async 'hat-dene'() {
      try { const ab = await hatAbonelik(false); if (!ab) { await hatEsitle(true); } const ab2 = await hatAbonelik(false); if (!ab2) { toast('Önce bir hatırlatıcı aç.'); return; }
        const r = await fetch('/api/comeback/hatirlat/dene', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ uc: ab2.endpoint }) });
        toast(r.ok ? 'Deneme bildirimi gönderildi. Birkaç saniye içinde gelir.' : 'Bildirim gönderilemedi. Biraz sonra tekrar dene.');
      } catch (e) { toast('Bildirim gönderilemedi.'); }
    },
    'bildirim-gec'() { S.ayar = S.ayar || {}; S.ayar.bildirimSoruldu = 1; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ses-sec'(el) { S.ayar = S.ayar || {}; S.ayar.sesTur = el.dataset.deger; S.ayar.ses = el.dataset.deger !== 'yok'; kaydet(true); sesHazirla(); bip(el.dataset.deger); if (navigator.vibrate) navigator.vibrate([120, 80, 120]); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ses-ayar'() { S.ayar = S.ayar || {}; S.ayar.ses = S.ayar.ses === false; kaydet(true); if (S.ayar.ses) { sesHazirla(); bip(); } render(); },
    'pd-ss'(el) { const l = ptaslak.gunler[+el.dataset.g].hareketler; const i = +el.dataset.i; const x = l[i]; x.ss = !x.ss; if (x.ss) { if (l[i + 1]) l[i + 1].ss = false; if (l[i - 1]) l[i - 1].ss = false; } const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'pd-isinma'(el) { const x = ptaslak.gunler[+el.dataset.g].hareketler[+el.dataset.i]; x.isinmaSet = ((x.isinmaSet || 0) + 1) % 4; if (x.isinmaSet) x.isinma = false; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'pd-set'(el) { const x = ptaslak.gunler[+el.dataset.g].hareketler[+el.dataset.i]; x.set = Math.max(1, Math.min(10, (+x.set || 0) + (+el.dataset.yon))); render(); },
    'pd-tasi'(el) { const l = ptaslak.gunler[+el.dataset.g].hareketler; const i = +el.dataset.i; const j = i + (+el.dataset.yon); if (j < 0 || j >= l.length) return; const t = l[i]; l[i] = l[j]; l[j] = t; render(); },
    'pd-sil'(el) { ptaslak.gunler[+el.dataset.g].hareketler.splice(+el.dataset.i, 1); render(); },
    'pd-gunsil'(el) { const g = ptaslak.gunler[+el.dataset.g]; if (g.hareketler.length && el.dataset.onay !== '1') { el.dataset.onay = '1'; toast(g.ad + ' silinsin mi? Onaylamak için tekrar bas.'); return; } ptaslak.gunler.splice(+el.dataset.g, 1); render(); },
    'pd-hafta'(el) { ptaslak.gunler[+el.dataset.g].hafta = +el.dataset.h; ptaslak.gunler.sort((a, b) => a.hafta - b.hafta); render(); },
    'pd-gunekle'() { const bos = [0, 1, 2, 3, 4, 5, 6].find((h) => !ptaslak.gunler.some((g) => g.hafta === h)); if (bos == null) return; ptaslak.gunler.push({ id: 'ozel-' + kimlik(), gid: 'ozel', ad: 'Gün ' + String.fromCharCode(65 + ptaslak.gunler.length), hafta: bos, bolge: 'ozel', hareketler: [] }); ptaslak.gunler.sort((a, b) => a.hafta - b.hafta); render(); },
    // Plan geçişi: ekran yeniden çizilmez; hap kayar, fiyat ve düğme yazısı yumuşakça değişir.
    'pr-plan'(el) {
      const yeni = el.dataset.p === 'yil' ? 'yil' : 'ay'; if (yeni === prPlan) return; prPlan = yeni; const p = PR_PLAN[yeni];
      const kok = el.closest('.pr'); const seg = kok && kok.querySelector('.pr-seg'); if (!seg) { render(); return; }
      seg.style.setProperty('--i', yeni === 'yil' ? 1 : 0);
      seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.p === yeni)));
      const yaz = (s, t) => { const e = kok.querySelector(s); if (!e) return; e.textContent = t; e.classList.remove('pr-gec'); void e.offsetWidth; e.classList.add('pr-gec'); };
      yaz('.pr-fiyat', p.fiyat); yaz('.pr-tek .pr-alt', p.alt); yaz('.pr-tus', p.tus);
    },
    'pr-al'() { toast('Premium mağaza sürümüyle açılır.'); },
    'pd-bolum'(el) {
      const b = el.dataset.b; pdBolum = pdBolum === b ? '' : b;
      if (pdBolum === 'oneri') { const on = hisOneriler(30); if (on.length) { S.ayar = S.ayar || {}; S.ayar.oneriGor = kisaKimlik(on.join('|')); kaydet(); } }
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
      if (pdBolum) { const k = document.querySelector('.pd-yan'); const s = k && k.nextElementSibling; if (s && s.getBoundingClientRect().bottom > innerHeight - 90) s.scrollIntoView({ block: 'nearest', behavior: azHareket ? 'auto' : 'smooth' }); }
    },
    'pd-gun-ac'(el) { const g = +el.dataset.g; if (pdAcik.has(g)) pdAcik.delete(g); else pdAcik.add(g); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'pd-filtre'(el) {
      const t = el.dataset.tur, d = el.dataset.deger || '';
      if (t === 'hepsi') pFiltreSifirla(); else if (t === 'yer') pYer = d; else if (t === 'ekip') pEkip = d; else pBolge = d;
      const sY = window.scrollY; const yx = Array.from(document.querySelectorAll('.pd-filtre .yatay')).map((r) => r.scrollLeft);
      render(); window.scrollTo(0, sY);
      document.querySelectorAll('.pd-filtre .yatay').forEach((r, i) => { r.scrollLeft = t === 'hepsi' ? 0 : yx[i] || 0; });
    },
    'pd-ekle'(el) {
      if (pSeansMod) { if (!S.seans) return; location.hash = '#/antrenman'; EYLEM['od-ekle-sec'](el); return; }
      if (pKayitMod) { if (!kaTaslak) return; const y = M.ozelHareket(S.profil || {}, el.dataset.id); if (!y) return; kaTaslak.hareketler.push(y); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast((D.HAREKET[y.id] || { ad: '' }).ad + ' eklendi.'); return; }
      const x = M.ozelHareket(pProfil(), el.dataset.id); if (!x) return;
      const g = ptaslak.gunler[pSecGun]; g.hareketler.push(x); pdAcik.add(pSecGun);
      if (!g.hareketler.some((y) => y.isinma && y !== x) && x.blok === 'ana' && K.HAREKET[x.id].artis > 0 && g.hareketler.filter((y) => y.id === x.id).length === 1) x.isinma = true;
      const sY = window.scrollY; const yx = Array.from(document.querySelectorAll('.pd-filtre .yatay')).map((r) => r.scrollLeft);
      render(); window.scrollTo(0, sY); document.querySelectorAll('.pd-filtre .yatay').forEach((r, i) => { r.scrollLeft = yx[i] || 0; });
      const n = g.hareketler.filter((y) => y.id === x.id).length;
      toast(D.HAREKET[x.id].ad + (n > 1 ? ' ' + n + '. kez' : '') + ' eklendi. ' + g.hareketler.length + ' hareket oldu.');
    },
    'pd-gunkopya'(el) {
      const gi = +el.dataset.g; const g = ptaslak.gunler[gi]; if (!g) return;
      let bos = null; for (let i = 1; i <= 7 && bos == null; i++) { const h = (g.hafta + i) % 7; if (!ptaslak.gunler.some((y) => y.hafta === h)) bos = h; }
      if (bos == null) { toast('Haftada boş gün kalmadı.'); return; }
      const kopya = JSON.parse(JSON.stringify(g)); kopya.id = 'ozel-' + kimlik(); kopya.hafta = bos; kopya.ad = (g.ad + ' (kopya)').slice(0, 24);
      ptaslak.gunler.push(kopya); ptaslak.gunler.sort((a, b) => a.hafta - b.hafta);
      render(); const yi = ptaslak.gunler.indexOf(kopya); const e = document.getElementById('pdgun-' + yi);
      if (e) e.scrollIntoView({ block: 'start', behavior: azHareket ? 'auto' : 'smooth' });
      toast(g.ad + ' ' + GUN_AD[bos].toLocaleLowerCase('tr') + ' gününe kopyalandı. Adını ve gününü değiştirebilirsin.');
    },
    'paylas-ac'(el) {
      if (!hesap) { toast('Program göndermek için giriş yap.'); return; }
      const kaynak = el.dataset.kaynak === 'taslak' ? ptaslak : S.program;
      if (!kaynak || !kaynak.gunler.some((g) => g.hareketler.length)) { toast('Önce programa birkaç hareket ekle.'); return; }
      paylasPr = ozetProgram(kaynak); paylasOnay = null; git('#/paylas');
    },
    'pg-ac'(el) {
      if (!hesap) { toast('Paylaşmak için giriş yap.'); return; }
      const kaynak = el.dataset.kaynak === 'taslak' ? ptaslak : S.program;
      if (!kaynak || !kaynak.gunler.some((g) => g.hareketler.length)) { toast('Önce programa birkaç hareket ekle.'); return; }
      pgBaslat(kaynak, el.dataset.donus || (el.dataset.kaynak === 'taslak' ? '#/program' : '#/antrenman')); git('#/paylas/grind');
    },
    'pg-gor'(el) { if (!pgTaslak) return; pgTaslak.gor = el.dataset.deger; document.querySelectorAll('[data-act="pg-gor"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.deger === pgTaslak.gor))); },
    'pg-sabit'(el) { if (!pgTaslak) return; pgTaslak.sabit = !pgTaslak.sabit; el.setAttribute('aria-pressed', String(pgTaslak.sabit)); },
    'gn-prog-al'(el) {
      const x = gnBul(+el.dataset.id); const pr = x && x.veri && x.veri.program; if (!pr) return;
      if (ptaslak && el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Taslağın değişecek. Tekrar bas'; return; }
      const t = programHazirla(pr); if (!t.gunler.length) { toast('Bu programdaki hareketler bulunamadı.'); return; }
      pHoca = null; ptaslak = t; olay('program_al'); git('#/program'); toast('Programın değişmedi. Bak, düzenle; beğenirsen “Programı kaydet”e bas.');
    },
    async 'gn-sabit'(el) {
      const id = +el.dataset.id; const ac = el.dataset.s === '1'; sos.menu = null;
      const r = await tistek('gonderi/' + id + '/sabit', 'POST', { sabit: ac }); if (!r.ok) { toast(r.j.hata || 'Olmadı.'); render(); return; }
      gnHepsi().forEach((x) => { if (x && x.benim) x.sabit = ac && x.id === id; });
      const k = hesap && kisiOnbellek[hesap.id]; if (k && k.gonderi) k.gonderi.sort((a, b) => (b.sabit ? 1 : 0) - (a.sabit ? 1 : 0) || b.zaman - a.zaman);
      toast(ac ? 'Profilinde en üstte.' : 'Sabitleme kaldırıldı.'); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'paylas-degis'() { paylasOnay = null; render(); },
    async 'paylas-gonder'() {
      if (!paylasPr || !paylasOnay || paylasYuk) return;
      paylasYuk = true; render();
      try {
        const r = await tistek('paylas', 'POST', { kime: paylasOnay.kadi, program: paylasPr, not: paylasOnay.not || '' });
        if (!r.ok) toast(r.j.hata || 'Gönderilemedi.');
        else { olay('program_paylas'); toast('Gönderildi. @' + paylasOnay.kadi + ' kabul edince onun programı olur.'); const d = ptaslak ? '#/program' : '#/antrenman'; paylasPr = null; paylasOnay = null; paylasYuk = false; git(d); return; }
      } catch (e) { toast('Bağlantı kurulamadı.'); }
      paylasYuk = false; render();
    },
    async gelen(el) {
      const a = (gelenler || []).find((x) => String(x.id) === el.dataset.id); if (!a) return; const kabul = el.dataset.kabul === '1';
      const r = await tistek('paylasim/' + a.id + '/yanit', 'POST', { kabul }); if (!r.ok) { toast('Kaydedilemedi.'); return; }
      gelenler = gelenler.filter((x) => x !== a);
      if (kabul) {
        const pr = programTamamla(programHazirla(a.program), S.profil);
        if (!pr.gunler.length) { toast('Bu programdaki hareketler bulunamadı.'); git('#/'); return; }
        S.program = pr; S.profil.gun = pr.gunler.length; S.seans = null; ptaslak = null; kaydet(true); olay('program_al'); toast(pr.ad + ' artık senin programın.'); git('#/antrenman'); return;
      }
      git('#/');
    },
    async 'gelen-duzenle'(el) {
      const a = (gelenler || []).find((x) => String(x.id) === el.dataset.id); if (!a) return;
      const r = await tistek('paylasim/' + a.id + '/yanit', 'POST', { kabul: true }); if (!r.ok) { toast('Kaydedilemedi.'); return; }
      gelenler = gelenler.filter((x) => x !== a); pHoca = null;
      ptaslak = programHazirla(a.program); git('#/program');
      toast('Düzenle, sonra "Programı kaydet"e bas.');
    },
    'koc-tarz'(el) {
      const k = KOCLAR.find((x) => x[0] === el.dataset.tarz); const inp = document.getElementById('kocAd');
      const onceki = kocTaslak || S.kocSec || { tarz: 'kararli', ad: 'Arnold' }; const eskiVarsayilan = KOCLAR.some((x) => x[1] === (inp ? inp.value.trim() : onceki.ad));
      kocTaslak = { tarz: k[0], ad: eskiVarsayilan || !inp || !inp.value.trim() ? k[1] : inp.value.trim() }; render();
    },
    'koc-kaydet'() {
      const t = kocTaslak || S.kocSec || { tarz: 'kararli', ad: 'Arnold' }; const inp = document.getElementById('kocAd');
      const ad = (inp && inp.value.trim()) || (KOCLAR.find((x) => x[0] === t.tarz) || KOCLAR[0])[1];
      S.kocSec = { tarz: t.tarz, ad: ad.slice(0, 20) }; kocTaslak = null; kocSecAcik = false; kaydet(true); render();
      toast('Koçun artık ' + S.kocSec.ad + '.');
    },
    'koc-degis'() { kocSecAcik = true; kocTaslak = null; render(); },
    krono(el) {
      if (!S.seans) return; const h = el.dataset.h; const i = +el.dataset.i; const y = (S.seans.setler[h] || [])[i]; if (!y) return;
      const hl = seansHareket(S.seans); const x = hl[seansAnahtar({ hareketler: hl }).indexOf(h)] || {};
      if (krono && krono.h === h && krono.i === i) {
        const gecen = Math.max(1, Math.floor((Date.now() - krono.bas) / 1000)); krono = null; clearInterval(kronoZ);
        y.tekrar = String(birimOf(x) === 'dk' ? Math.max(1, Math.round(gecen / 60)) : gecen);
        if (!y.ok) EYLEM.tik({ dataset: { h, i: String(i) } }); else { kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); }
        return;
      }
      sesHazirla(); dinlenme = null; dinlenmeCiz();
      krono = { h, i, bas: Date.now(), hedef: kronoHedef(y, x), caldi: false }; clearInterval(kronoZ); kronoZ = setInterval(kronoCiz, 250);
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'set-ekle'(el) {
      if (!S.seans) return; const l = S.seans.setler[el.dataset.h]; if (!l) return; const tur = el.dataset.tur || 'ek';
      if (l.length >= 20) { toast('Bir harekette en fazla 20 set.'); return; }
      let sonOk = -1; l.forEach((z, i) => { if (z.ok && z.tur !== 'isinma') sonOk = i; });
      const calisan = l.filter((z) => !z.tur || z.tur === 'ek' || z.tur === 'drop');
      // drop: sıradaki (henüz yapılmamış) çalışma setine eklenir; set öncesi planlanır. Hepsi bittiyse son yapılan sete.
      let hedefI = l.findIndex((z) => !z.ok && !z.atla && z.tur !== 'isinma' && z.tur !== 'drop');
      if (hedefI < 0) hedefI = sonOk;
      const son = (tur === 'drop' && hedefI >= 0 ? l[hedefI] : null) || calisan[calisan.length - 1] || l[l.length - 1] || {};
      const kg = oku(son.kg) || 0; const yuv = (v) => Math.max(0, Math.round(v / 2.5) * 2.5);
      let yer = l.length;
      let yeni;
      if (tur === 'isinma') { yer = l.filter((z) => z.tur === 'isinma').length; yeni = { kg: kg ? String(yuv(kg * 0.5)).replace('.', ',') : '', tekrar: '8', ok: false, tur }; }
      else if (tur === 'drop') { if (hedefI >= 0) { yer = hedefI + 1; while (l[yer] && l[yer].tur === 'drop') yer++; } yeni = { kg: kg ? String(yuv(kg * 0.75)).replace('.', ',') : '', tekrar: '', ok: false, tur }; }
      else yeni = { kg: son.kg || '', tekrar: '', ok: false, tur: 'ek' };
      l.splice(yer, 0, yeni);
      kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
      // klavye kendiliğinden açılmasın: yeni satır kısa bir vurguyla gösterilir, yazmak isteyen dokunur
      const g = document.querySelector('[data-in="kg"][data-h="' + el.dataset.h + '"][data-i="' + yer + '"]'); const satir = g && g.closest('.set');
      if (satir && satir.animate && !azHareket) satir.animate([{ background: 'color-mix(in srgb, var(--kobalt) 22%, transparent)' }, { background: 'transparent' }], { duration: 900, easing: 'cubic-bezier(.23,1,.32,1)' });
      if (tur === 'drop') toast(l[yer - 1] && !l[yer - 1].ok ? 'Drop sıradaki sete eklendi: o seti bitirince kiloyu düşür, dinlenmeden devam.' : 'Drop set eklendi: hemen ardından, dinlenmeden.');
    },
    'set-sil'(el) {
      if (!S.seans) return; const l = S.seans.setler[el.dataset.h]; const i = +el.dataset.i; if (!l || !l[i] || !l[i].tur) return;
      if (!el.dataset.tutuldu && Date.now() - (window.__tutSil || 0) < 600) return;
      if (!el.dataset.tutuldu && silSet !== el.dataset.h + ':' + i) { silSet = el.dataset.h + ':' + i; toast('Silmek için basılı tut (ya da bir kez daha dokun).'); clearTimeout(silSetZ); silSetZ = setTimeout(() => { silSet = null; }, 3000); return; }
      silSet = null; l.splice(i, 1); kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast('Set silindi.');
    },
    'set-cikar'(el) {
      if (!S.seans) return; const l = S.seans.setler[el.dataset.h]; if (!l) return;
      let i = -1; for (let j = l.length - 1; j >= 0; j--) if (l[j].tur && !l[j].ok) { i = j; break; }
      if (i < 0) return; l.splice(i, 1); kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'set-isinma'(el) {
      const l = S.seans && S.seans.setler[el.dataset.h]; const i = +el.dataset.i; const y = l && l[i]; if (!y || y.ok) return;
      l.splice(i, 1);
      if (y.tur === 'isinma') { y.tur = 'ek'; let yer = l.filter((z) => z.tur === 'isinma').length; l.splice(yer, 0, y); toast('Çalışma seti oldu.'); }
      else { y.tur = 'isinma'; l.splice(l.filter((z) => z.tur === 'isinma').length, 0, y); toast('Isınma seti oldu.'); }
      odSec = null; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'set-atla'(el) {
      const y = S.seans && (S.seans.setler[el.dataset.h] || [])[+el.dataset.i]; if (!y) return;
      y.atla = !y.atla; y.ok = false; kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'cb-soz'(el) { cbSoz = +el.dataset.n || 3; render(); },
    async 'cb-basla'(el) {
      el.disabled = true; el.classList.add('isliyor');
      const r = await istek('uyelik/comeback', 'POST', { soz: cbSoz }).catch(() => ({ ok: false, j: {} }));
      if (!r.ok) { el.disabled = false; el.classList.remove('isliyor'); toast(r.j.hata || 'Bağlantı kurulamadı.'); return; }
      hesap.uyelik = r.j.uyelik; olay('comeback_basla'); toast('Söz verdin. İlk antrenman seni bekliyor.'); git('#/');
    },
    'mz-tur'(el) { mzTur = el.dataset.deger; render(); },
    'mz-gun'(el) { mzGun = +el.dataset.n || 7; render(); },
    async 'mz-kaydet'(el) {
      if (!mzTur) return; el.disabled = true; el.classList.add('isliyor');
      const r = await istek('uyelik/mazeret', 'POST', { tur: mzTur, gun: mzGun }).catch(() => ({ ok: false, j: {} }));
      if (!r.ok) { el.disabled = false; el.classList.remove('isliyor'); toast(r.j.hata || 'Bağlantı kurulamadı.'); return; }
      hesap.uyelik = r.j.uyelik; mzTur = ''; toast('Mazeretin kaydedildi. Geçmiş olsun, dönünce bekliyoruz.'); git('#/');
    },
    'od-menu'() { odMenu = !odMenu; odSeg = 'hareket'; if (!odMenu) { seAcik = null; dinAcik = null; odEkle = false; odAra = ''; } iptalOnay = false; render(); },
    'od-seg'(el) { odSeg = el.dataset.s === 'antrenman' ? 'antrenman' : 'hareket'; iptalOnay = false; render(); const sf = document.querySelector('.od-sayfa'); if (sf) sf.scrollTop = 0; },
    'degis-mod'() { degisMod = !degisMod; degisAcik = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'rozet-hepsi'() { rozetHepsi = !rozetHepsi; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sinir-kapat'() { kartKapat(document.getElementById('sinirKart')); },
    'od-ipucu'() { if (odIpucu) panelKapat('ipucu', () => { odIpucu = false; render(); }); else { odIpucu = true; acYeni = 'ipucu'; render(); } },
    'od-isindim'() { if (!S.seans) return; S.seans.isindi = true; const hl = seansHareket(S.seans); const ks = seansAnahtar({ hareketler: hl }); const i = ks.findIndex((k) => !hareketBittiMi(S.seans, k)); S.seans.odak = i < 0 ? 0 : i; kaydet(); render(); odakKay(1); if (esAcik()) setTimeout(() => esDuyur('basla'), 500); },
    'od-set'(el) { if (!S.seans) return; const l = S.seans.setler[el.dataset.h] || []; const i = +el.dataset.i; const akt = l.findIndex((y) => !y.ok && !y.atla); odSec = i === akt ? null : { k: el.dataset.h, i }; render(); odGirisGec(); },
    'od-set-kapat'() { odSec = null; render(); odGirisGec(); },
    'jam-ac'() { jamAcik = !jamAcik; jamCiz(); },
    'pf-bio'() { pfBio = true; render(); const t = document.getElementById('pfBio'); if (t) t.focus(); },
    'pf-bio-kaydet'() { const t = document.getElementById('pfBio'); S.profil.bio = t ? t.value.replace(/\s+/g, ' ').trim().slice(0, 160) : ''; pfBio = false; kaydet(true); profilAcikGonder(); render(); },
    'pf-ilgi-ac'() { pfIlgi = !pfIlgi; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'pf-ilgi'(el) { const p = S.profil; const l = (p.ilgi && p.ilgi.length ? p.ilgi : [p.spor || 'fitness']).slice(); const i = l.indexOf(el.dataset.id);
      if (i >= 0) { if (l.length > 1) l.splice(i, 1); } else if (l.length < 6) l.push(el.dataset.id); else { toast('En çok 6 ilgi alanı.'); return; }
      p.ilgi = l; kaydet(true); profilAcikGonder(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'rz-ac'(el) { rzDetay = el.dataset.id; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'rz-kapat'() { rzDetay = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'pf-vitrin'(el) { const id = el.dataset.id; rzDetay = null; S.profil.vitrin = S.profil.vitrin === id ? '' : id; kaydet(true); profilAcikGonder(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'hs-metrik'(el) { hsMetrik = el.dataset.m === 'e1' ? 'e1' : 'kg'; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'bk-tema'(el) { S.ayar = S.ayar || {}; const eski = bkTema(); S.ayar.kartTema = el.dataset.t; kaydet(); if ((eski === 'afis') !== (el.dataset.t === 'afis')) { const sY = window.scrollY; render(); window.scrollTo(0, sY); return; } document.querySelectorAll('[data-act="bk-tema"]').forEach((b) => { const s2 = b.dataset.t === el.dataset.t; b.setAttribute('aria-checked', String(s2)); b.setAttribute('aria-pressed', String(s2)); }); bkOnizle(); const im = document.getElementById('bkImg'); if (im && im.animate && !azHareket) im.animate([{ opacity: 0.4, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' }); },
    async 'gun-paylas'(el) { const g = S.program.gunler.find((x) => x.id === el.dataset.id); if (!g) return; try { await gorselPaylas(gunKarti(g), 'comeback-bugun.png', 'COMEBACK. · bugün ' + g.ad); } catch (e) { toast('Görsel hazırlanamadı.'); } },
    async 'bk-paylas'() { if (!S.sonSeans) return; try { await gorselPaylas(bitisKarti(S.sonSeans, bkTema()), 'comeback-antrenman.png', 'COMEBACK. antrenmanım'); } catch (e) { toast('Görsel hazırlanamadı.'); } },
    'kas-sec'(el) { kasSec = kasSec === el.dataset.g ? null : el.dataset.g; rekorAcik = false; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'rekor-ac'() { rekorAcik = !rekorAcik; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ka-kat'(el) { kaKat = el.dataset.deger; kaAcik = ''; render(); },
    'ka-uc'(el) { kaAcik = kaAcik === el.dataset.id ? '' : el.dataset.id; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ka-basla'(el) { const w = kaBul(el.dataset.id); if (!w || !w.hareketler.length) return; if (S.seans) { toast('Önce devam eden antrenmanı bitir.'); return; } kaBaslat(w); },
    'ka-kopya'(el) { const w = kaBul(el.dataset.id); if (!w) return; if (!S.antrKayit) S.antrKayit = []; const y = JSON.parse(JSON.stringify(w)); y.id = 'k-' + kimlik(); delete y.hazir; if (!w.hazir) y.ad = (w.ad + ' (kopya)').slice(0, 40); y.t = Date.now(); S.antrKayit.unshift(y); kaydet(true); kaAcik = ''; kaKat = '__ben'; toast('Listene eklendi.'); render(); },
    'ka-sil'(el) { S.antrKayit = (S.antrKayit || []).filter((x) => x.id !== el.dataset.id); kaydet(true); kaAcik = ''; toast('Silindi.'); render(); },
    'ka-programa'(el) {
      const w = kaBul(el.dataset.id); if (!w || !S.program) return; const dolu = new Set(S.program.gunler.map((g) => g.hafta)); let h = [0, 1, 2, 3, 4, 5, 6].find((d) => !dolu.has(d)); if (h == null) { toast('Programında boş gün yok. Önce bir günü kaldır.'); return; }
      S.program.gunler.push({ id: 'ozel-' + kimlik(), gid: 'ozel', bolge: 'ozel', ad: w.ad.slice(0, 24), hafta: h, hareketler: JSON.parse(JSON.stringify(w.hareketler)) }); S.program.gunler.sort((a, b) => a.hafta - b.hafta); S.profil.gun = S.program.gunler.length; kaydet(true); kaAcik = ''; toast(GUN_AD[h] + ' gününe eklendi.'); render();
    },
    'ka-gunden'(el) { const g = S.program && S.program.gunler.find((x) => x.id === el.dataset.id); if (!g) return; if (!S.antrKayit) S.antrKayit = []; S.antrKayit.unshift({ id: 'k-' + kimlik(), ad: g.ad, kat: 'Güç', hareketler: JSON.parse(JSON.stringify(g.hareketler)), t: Date.now() }); kaydet(true); toast(g.ad + ' kayıtlılara eklendi.'); },
    'ka-sondan'() { const b = S.sonSeans; if (!b || !b.hl) return; if (!S.antrKayit) S.antrKayit = []; S.antrKayit.unshift({ id: 'k-' + kimlik(), ad: b.ad, kat: 'Güç', hareketler: JSON.parse(JSON.stringify(b.hl)), t: Date.now() }); kaydet(true); toast('Kayıtlılara eklendi.'); },
    'ka-tkat'(el) { if (!kaTaslak) return; kaTaslak.kat = el.dataset.deger; const y = document.getElementById('kaKatYeni'); if (y) y.value = ''; document.querySelectorAll('[data-act="ka-tkat"]').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); },
    'ka-hr-set'(el) { const x = kaTaslak && kaTaslak.hareketler[+el.dataset.i]; if (!x) return; x.set = Math.max(1, Math.min(10, (+x.set || 1) + (+el.dataset.d))); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ka-hr-yukari'(el) { const i = +el.dataset.i; const L = kaTaslak && kaTaslak.hareketler; if (!L || i < 1) return; const t = L[i - 1]; L[i - 1] = L[i]; L[i] = t; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ka-hr-sil'(el) { if (!kaTaslak) return; kaTaslak.hareketler.splice(+el.dataset.i, 1); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'ka-kaydet'() {
      const T = kaTaslak; if (!T) return; const ad = String(T.ad || '').replace(/[<>]/g, '').trim().slice(0, 40);
      if (!ad) { toast('Bir ad ver.'); const a = document.getElementById('kaAd'); if (a) a.focus(); return; }
      if (!T.hareketler.length) { toast('En az bir hareket ekle.'); return; }
      if (!S.antrKayit) S.antrKayit = []; const kayit = { id: T.id, ad, kat: String(T.kat || 'Diğer').replace(/[<>]/g, '').trim().slice(0, 20) || 'Diğer', hareketler: T.hareketler, t: Date.now() };
      const i = S.antrKayit.findIndex((x) => x.id === T.id); if (i >= 0) S.antrKayit[i] = kayit; else S.antrKayit.unshift(kayit);
      kaTaslak = null; pKayitMod = false; kaydet(true); toast('Kaydedildi.'); git('#/kayitli');
    },
    'hn-ac'(el) { hnSayfa = el.dataset.id; hnKapsam = !S.seans ? 'her' : hNotBu(el.dataset.id) ? 'bu' : (S.hNot || {})[el.dataset.id] ? 'her' : 'bu'; const sY = window.scrollY; render(); window.scrollTo(0, sY); setTimeout(() => { const t = document.getElementById('hnMetin'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }, 80); },
    'hn-kapat'() { hnSayfa = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    // geçmişten antrenman silme (yanlış kayıt): iki basış; gün özeti, hareket geçmişi ve rekor yeniden hesaplanır, sunucuya günün kalan seansları gider
    'gc-sil'(el) {
      const t = el.dataset.t, i = +el.dataset.i; const ciz = () => { const sY = window.scrollY; render(); window.scrollTo(0, sY); };
      if (gcSilOnay !== t + ':' + i) { gcSilOnay = t + ':' + i; clearTimeout(gcSilZaman); gcSilZaman = setTimeout(() => { if (!gcSilOnay) return; gcSilOnay = null; if (location.hash === '#/gecmis/' + t) ciz(); }, 4000); ciz(); return; }
      gcSilOnay = null; clearTimeout(gcSilZaman);
      const g = gOku(); const l = gunSeanslari(t).slice(); const x = l[i]; if (!x) { ciz(); return; }
      l.splice(i, 1); g.gun[t] = l.filter((y) => !y.ozet); gUzak[t] = g.gun[t]; if (g.bek.indexOf(t) < 0) g.bek.push(t); gYaz();
      const gk = S.gunluk[t];
      if (gk) {
        if (!l.length) delete gk.antrenman;
        else { const kas = []; l.forEach((y) => (y.kaslar || []).forEach((m) => { if (kas.indexOf(m) < 0) kas.push(m); }));
          const parca = l.map((y) => ({ ad: y.ad || 'Antrenman', set: y.set || 0, hacim: y.hacim || 0, dk: y.dk || 0, bas: y.bas || 0 })); const onc = gk.antrenman || {};
          gk.antrenman = Object.assign({}, onc, { ad: parca[parca.length - 1].ad, set: parca.reduce((a, p) => a + p.set, 0), hacim: parca.reduce((a, p) => a + p.hacim, 0), dk: parca.reduce((a, p) => a + p.dk, 0), bas: parca[0].bas || onc.bas, kaslar: kas.length ? kas : onc.kaslar });
          if (l.length > 1) { gk.antrenman.n = l.length; gk.antrenman.parca = parca; } else { delete gk.antrenman.n; delete gk.antrenman.parca; } }
      }
      (x.h || []).forEach((h) => {
        const id = h.i; if (!id) return; const gundeVar = l.some((y) => (y.h || []).some((z) => z.i === id));
        if (!gundeVar && S.hgec && S.hgec[id]) S.hgec[id] = S.hgec[id].filter((z) => z.t !== t);
        const r = S.rekor && S.rekor[id]; if (!r) return;
        const buSeans = (h.s || []).some((z) => z[2] !== 'i' && z[0] === r.kg && z[1] === r.tekrar); if (!buSeans) return;
        const kl = ((S.hgec || {})[id] || []).filter((z) => z.kg && z.tk);
        if (kl.length) { const en = kl.reduce((a, z) => (e1rm(z.kg, z.tk) > e1rm(a.kg, a.tk) ? z : a)); S.rekor[id] = { kg: en.kg, tekrar: en.tk, tarih: tgun(en.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) }; }
        else delete S.rekor[id];
      });
      kaydet(true); gecmisGonder(); ciz(); toast('Antrenman silindi.');
    },
    'hn-kapsam'(el) { hnKapsam = el.dataset.k === 'her' ? 'her' : 'bu'; el.parentElement.querySelectorAll('[data-act="hn-kapsam"]').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); const a = document.getElementById('hnAcik'); if (a) a.textContent = HN_ACIK[hnKapsam]; },
    'hn-kaydet'(el) { const t = document.getElementById('hnMetin'); const v = String(t ? t.value : '').replace(/[<>]/g, '').trim().slice(0, 200); const id = el.dataset.id; if (!S.hNot) S.hNot = {};
      if (S.seans && hnKapsam === 'bu') { S.seans.hn = S.seans.hn || {}; if (v) S.seans.hn[id] = v; else delete S.seans.hn[id]; delete S.hNot[id]; }
      else { if (v) S.hNot[id] = v; else delete S.hNot[id]; if (S.seans && S.seans.hn) delete S.seans.hn[id]; }
      kaydet(true); hnSayfa = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'hn-sil'(el) { if (S.hNot) delete S.hNot[el.dataset.id]; if (S.seans && S.seans.hn) delete S.seans.hn[el.dataset.id]; kaydet(true); hnSayfa = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sik-ac'(el) { sikSayfa = { tur: el.dataset.tur, id: el.dataset.id, mid: +el.dataset.mid || 0, ad: el.dataset.ad || '' }; sikSec = ''; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sik-kapat'() { sikSayfa = null; sikSec = ''; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'as-ac'(el) { ucKapat(); altSayfa = Object.assign({}, el.dataset); delete altSayfa.act; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'as-kapat'() { altSayfa = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'as-is'(el) { const is = el.dataset.is; altSayfa = null; const sY = window.scrollY; render(); window.scrollTo(0, sY); if (EYLEM[is]) EYLEM[is](el); },
    'sik-sec'(el) { sikSec = el.dataset.deger; document.querySelectorAll('.sik-sec').forEach((b) => b.setAttribute('aria-checked', String(b === el))); document.querySelectorAll('[data-act="sik-gonder"]').forEach((b) => { b.disabled = false; }); },
    async 'sik-gonder'(el) {
      const S0 = sikSayfa; if (!S0 || !sikSec) return; const engel = el.dataset.engel === '1';
      document.querySelectorAll('[data-act="sik-gonder"]').forEach((b) => { b.disabled = true; });
      const r = S0.tur === 'mesaj' ? await tistek('mesaj/' + encodeURIComponent(S0.id) + '/sikayet', 'POST', { id: S0.mid, neden: sikSec, engelle: engel })
        : await tistek('profil-sikayet', 'POST', { id: S0.id, alan: sikSec });
      if (!r.ok) { toast(r.j.hata || 'Gönderilemedi.'); document.querySelectorAll('[data-act="sik-gonder"]').forEach((b) => { b.disabled = false; }); return; }
      if (engel && S0.tur === 'profil') await tistek('engel', 'POST', { kullanici: S0.id });
      sikSayfa = null; sikSec = '';
      toast(engel ? 'Şikâyetin bize ulaştı ve kişiyi engelledin.' : 'Şikâyetin bize ulaştı. İnceleyeceğiz.');
      if (engel) { mk.liste = null; sos.akis = null; sos.kesfet = null; location.hash = S0.tur === 'mesaj' ? (grindIzin() ? '#/g/mesajlar' : '#/mesajlar') : '#/g'; } else render();
    },
    async 'ceza-tamam'(el) { const id = +(el && el.dataset.id) || 0; await tistek('ceza/goruldu', 'POST', id ? { id } : {}); if (cezaDurum) cezaDurum.yeni = id ? (cezaDurum.yeni || []).filter((c) => c.id !== id) : []; render(); },
    'gr-yazi-gor'(el) { grYaziGor = el.dataset.deger; document.querySelectorAll('[data-act="gr-yazi-gor"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.deger === grYaziGor))); },
    async 'gr-yorum-sil'(el) { if (!grDetay || !grDetay.g) return; const r = await tistek('gonderi/' + grDetay.g.id + '/yorum/' + el.dataset.y + '/sil', 'POST'); if (!r.ok) { toast(r.j.hata || 'Silinemedi.'); return; } grDetay.yorum = grDetay.yorum.filter((y) => String(y.yid) !== el.dataset.y); grYorum = null; render(); },
    async 'gr-yorum-sikayet'(el) { if (!grDetay || !grDetay.g) return; const r = await tistek('gonderi/' + grDetay.g.id + '/yorum/' + el.dataset.y + '/sikayet', 'POST', { neden: 'uygunsuz' }); toast(r.ok ? 'Şikâyetin bize ulaştı. Teşekkürler.' : (r.j.hata || 'Gönderilemedi.')); },
    async 'gr-gizli'(el) { const g = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', String(g)); const r = await tistek('gizlilik', 'POST', { gizli: g }); if (!r.ok) { el.setAttribute('aria-pressed', String(!g)); toast((r.j && r.j.hata) || 'Kaydedilemedi.'); return; } grGizli = !!r.j.gizli; if (hesap) delete kisiOnbellek[hesap.id]; toast(grGizli ? 'Profilin gizli. Paylaşımlarını yalnızca arkadaşların görür.' : 'Profilin herkese açık.'); },
    'kur-ulke'(el) { const k = document.getElementById('kurSehir'); if (k) k.innerHTML = '<span>Şehir</span>' + sehirAlani(el.value, '', 'sehir'); },
    'et-sehir'(el) { if (!S.ayar) S.ayar = {}; S.ayar.etSehir = el.value || ''; kaydet(); render(); },
    'gr-kaydet'(el) { const yeni = kayitliDegis(el.dataset.tur, el.dataset.id, el.dataset.baslik); el.setAttribute('aria-pressed', yeni); el.setAttribute('aria-label', yeni ? 'Kaydedilenlerden çıkar' : 'Kaydet'); toast(yeni ? 'Kaydedildi. Profil → Kaydedilenler.' : 'Kaydedilenlerden çıkarıldı.'); },
    'od-ekle-ac'() { odMenu = false; odEkle = false; location.hash = '#/program/ekle/seans'; },
    'od-ekle-sec'(el) {
      const s = S.seans; if (!s) return; const hl = seansHareket(s); if (!s.hareketler) s.hareketler = JSON.parse(JSON.stringify(hl));
      const yeni = M.ozelHareket(S.profil, el.dataset.id); if (!yeni) return;
      const ks0 = seansAnahtar({ hareketler: s.hareketler }); const oi = s.odak; const yer = oi >= 0 && oi < s.hareketler.length ? oi + 1 : s.hareketler.length;
      s.hareketler.splice(yer, 0, yeni); const ks1 = seansAnahtar({ hareketler: s.hareketler });
      const eskiSet = s.setler; const eskiAtla = s.atlanan || {}; const ys = {}; const ya = {};
      ks1.forEach((k1, i) => { if (i === yer) ys[k1] = setOlustur(yeni, k1, 1); else { const j = i < yer ? i : i - 1; ys[k1] = eskiSet[ks0[j]] || []; if (eskiAtla[ks0[j]]) ya[k1] = true; } });
      s.setler = ys; s.atlanan = ya; s.odak = yer; odEkle = false; odAra = ''; odMenu = false; odSec = null;
      kaydet(true); render(); window.scrollTo(0, 0); odakKay(1);
      toast(D.HAREKET[yeni.id].ad + ' eklendi, sadece bugün.');
    },
    'se-ac'(el) { const h = el.dataset.h; const ciz = () => { seAcik = seAcik === h ? null : h; if (seAcik) { acYeni = 'se'; if (odakMi()) dinAcik = null; } if (odakMi() && S.seans && seAcik) odMenu = true; const sY = window.scrollY; render(); window.scrollTo(0, sY); }; if (seAcik === h) panelKapat('se', ciz); else ciz(); },
    'se-atla'(el) {
      S.seans.atlanan = S.seans.atlanan || {}; S.seans.atlanan[el.dataset.h] = true; seAcik = null;
      (S.seans.setler[el.dataset.h] || []).forEach((y) => { if (!y.ok) y.atla = true; });
      kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast('Hareket bugün atlandı.');
    },
    'se-geri'(el) {
      if (S.seans.atlanan) delete S.seans.atlanan[el.dataset.h];
      (S.seans.setler[el.dataset.h] || []).forEach((y) => { y.atla = false; });
      kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'se-degis'(el) {
      const s = S.seans; const hl = seansHareket(s); if (!s.hareketler) s.hareketler = JSON.parse(JSON.stringify(hl));
      const ks0 = seansAnahtar({ hareketler: s.hareketler }); const xi = ks0.indexOf(el.dataset.h); if (xi < 0) return;
      const eski = s.hareketler[xi]; const yeni = M.degistir(S.profil, eski, el.dataset.id); if (!yeni) return;
      yeni.isinmaSet = eski.isinmaSet;
      s.hareketler[xi] = yeni; const ks1 = seansAnahtar({ hareketler: s.hareketler });
      const eskiSet = s.setler; const ys = {}; const eskiAtla = s.atlanan || {}; const ya = {};
      ks1.forEach((k1, i) => { if (i === xi) ys[k1] = setOlustur(yeni, k1, 1); else { ys[k1] = eskiSet[ks0[i]] || []; if (eskiAtla[ks0[i]]) ya[k1] = true; } });
      s.setler = ys; s.atlanan = ya; seAcik = null;
      if (degisKalici) { const pg = S.program.gunler.find((g) => g.id === s.gunId); if (pg && pg.hareketler[xi] && pg.hareketler[xi].id === eski.id) pg.hareketler[xi] = Object.assign({}, yeni); }
      kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY);
      toast(D.HAREKET[eski.id].ad + ' yerine ' + D.HAREKET[yeni.id].ad + (degisKalici ? '. Programında da değişti.' : ', sadece bugün.'));
    },
    'off-ac'() { offAcik = !offAcik; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'jam-gecmis'(el) { jamGecmisSec = jamGecmisSec === +el.dataset.i ? null : +el.dataset.i; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    async 'jam-yenile'() { await jamCek(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    async 'jam-ortak'(el) { if (!S.jam) return; const r = await tistek('jam/' + S.jam.kod + '/ortak', 'POST', { acik: el.checked }); if (!r.ok) { toast(r.j.hata || 'Değiştirilemedi.'); el.checked = !el.checked; return; } if (jamV) jamV.ortak = el.checked; toast(el.checked ? 'Dinlenme süreleri artık ortak.' : 'Herkes kendi dinlenme süresini kullanıyor.'); },
    'jam-paylas'(el) { jamPaylas = el.checked; },
    async 'jam-olustur'() {
      const b = bugunkuGun(); jamYuk = true; render();
      const r = await tistek('jam/olustur', 'POST', { ad: b ? b.ad : 'Ortak antrenman', program: jamPaylas && b ? { ad: b.ad, hareketler: b.hareketler } : null });
      jamYuk = false; if (!r.ok) { toast(r.j.hata || 'Açılamadı.'); render(); return; }
      S.jam = { kod: r.j.kod }; kaydet(); olay('jam'); jamV = null; await jamCek(); jamBaslatZaman(); render();
    },
    async 'jam-katil'() {
      const i = document.getElementById('jamKod'); const kod = (i ? i.value : jamKodGir).toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (kod.length !== 5) { toast('Kod 5 karakter.'); return; }
      const r = await tistek('jam/' + kod + '/katil', 'POST', {}); if (!r.ok) { toast(r.j.hata || 'Katılamadın.'); return; }
      S.jam = { kod }; kaydet(); olay('jam'); jamV = null; await jamCek(); jamBaslatZaman(); render();
      toast(r.j.program && r.j.program.hareketler && r.j.program.hareketler.length && !S.seans ? 'Jam’e katıldın. Ortak antrenman hazır: "Bu antrenmanı birlikte yap"a bas.' : 'Jam’e katıldın.');
    },
    'jam-basla'() {
      const pr = jamV && jamV.program; if (!pr || !pr.hareketler) return;
      const hl = pr.hareketler.filter((x) => D.HAREKET[x.id]).map((x) => Object.assign({ blok: 'ana', rir: '', not: '' }, x));
      const setler = {}; const ks = seansAnahtar({ hareketler: hl });
      hl.forEach((x, xi) => { setler[ks[xi]] = setOlustur(x, ks[xi], 1); });
      S.seans = { gunId: 'jam:' + S.jam.kod, ad: pr.ad || 'Ortak antrenman', tarih: tarihKey(), baslangic: Date.now(), setler, hareketler: hl, atlanan: {}, donus: null };
      sesHazirla(); kaydet(true); jamDurumGonder(); git('#/antrenman');
    },
    'jam-kopya'() { const t = 'COMEBACK. Jam kodum: ' + S.jam.kod + ' · Antrenman > Jam > Koda katıl'; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Kopyalandı.')).catch(() => toast('Kod: ' + S.jam.kod)); },
    async 'jam-ayril'() { if (!S.jam) return; jamKaydet(); tistek('jam/' + S.jam.kod + '/ayril', 'POST', {}).catch(() => {}); S.jam = null; jamV = null; kaydet(); render(); toast('Jam’den çıktın.'); },
    'bp-sec'(el) { bpTaslak[el.dataset.tur] = +el.dataset.deger; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'bp-hazirla'() { bpHazirla(); },
    'bp-gun'(el) { bpSec = +el.dataset.i; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'bp-ye'(el) {
      const b = S.bplan; if (!b) return; const j = +el.dataset.j; const o = b.gunler[bpBugunIdx()].ogunler[j]; if (!o) return;
      const g = gun(); g.bplan = g.bplan || {}; if (g.bplan[j]) return;
      const idler = o.kalemler.map(bpKalem).filter(Boolean).map((x) => { const id = kimlik(); g.ogun.push({ id, ad: x.ad, g: x.g, k: x.k, p: x.p, kh: x.kh, y: x.y, ogun: o.ogun, saat: saat(), kaynak: 'plan' }); return id; });
      g.bplan[j] = idler; kaydet(true); const sY = window.scrollY; render(); window.scrollTo(0, sY); toast(OGUN_AD[o.ogun] + ' günlüğüne eklendi.');
    },
    'bp-geri'(el) { const g = gun(); const j = +el.dataset.j; const idler = (g.bplan || {})[j]; if (!idler) return; g.ogun = g.ogun.filter((x) => (Array.isArray(idler) ? idler : []).indexOf(x.id) < 0); delete g.bplan[j]; kaydet(true); render(); },
    'bp-sil'() { const x = S.bplan; S.bplan = null; kaydet(true); render(); geriAl('Beslenme programı kaldırıldı.', () => { S.bplan = x; }); },
    'gd-ac'() { gunDegisAcik = !gunDegisAcik; offAcik = false; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'gun-degis'(el) {
      const x = S.program.gunler.find((g) => g.id === el.dataset.id); if (!x) return;
      S.takvim = S.takvim || {}; takvimTemizle(); const bugun = tarihKey(); const t = bugunkuGun();
      const z = yakinGunler(7).find((y) => y.gun && y.gun.id === x.id);
      S.takvim[bugun] = { gunId: x.id, kaynak: z ? z.k : '' };
      if (z) { if (t) S.takvim[z.k] = { gunId: t.id, kaynak: bugun }; else S.takvim[z.k] = { off: true, kaynak: bugun }; }
      gunDegisAcik = false; olay('gun_degis'); kaydet(true); render();
      toast('Bugün ' + x.ad + '.' + (t && z ? ' ' + t.ad + ' ' + (GUN_AD[haftaGunu(z.d)] || '').toLocaleLowerCase('tr') + ' gününe geçti.' : ''));
    },
    off(el) {
      const g = bugunkuGun(); if (!g) return; S.takvim = S.takvim || {}; takvimTemizle();
      const bugun = tarihKey();
      if (el.dataset.tur === 'kaydir') { const y = new Date(); y.setDate(y.getDate() + 1); S.takvim[tarihKey(y)] = { gunId: g.id, kaynak: bugun }; }
      if (el.dataset.tur === 'zincir') {
        // bugünkü antrenman yarına, yarınki ertesi güne… ilk boş güne kadar
        let tasinan = g; let onceki = bugun;
        for (const y of yakinGunler(7)) { const var_ = y.gun; S.takvim[y.k] = { gunId: tasinan.id, kaynak: onceki }; if (!var_) break; tasinan = var_; onceki = y.k; }
      }
      S.takvim[bugun] = { off: true, gunId0: g.id };
      offAcik = false; olay('off_gun'); kaydet(true); render();
      toast(el.dataset.tur === 'kaydir' ? g.ad + ' yarına kaydı. Bugün dinlen.' : el.dataset.tur === 'zincir' ? 'Program bir gün kaydı. Bugün dinlen.' : 'Bugün dinlen. ' + g.ad + ' bu hafta atlandı; program seni bekliyor.');
    },
    'off-geri'() {
      const bugun = tarihKey(); if (!S.takvim || !S.takvim[bugun]) return;
      delete S.takvim[bugun];
      // bugünden başlayan zinciri de geri al
      let anahtar = bugun; for (let i = 0; i < 8; i++) { const k = Object.keys(S.takvim).find((x) => S.takvim[x].kaynak === anahtar); if (!k) break; delete S.takvim[k]; anahtar = k; }
      kaydet(true); render(); toast('Bugünün antrenmanı geri geldi.');
    },
    async 'pd-yorum'() {
      const pr = ptaslak; if (!pr.gunler.some((g) => g.hareketler.length)) { toast('Önce birkaç hareket ekle.'); return; }
      if (!hesap) { toast(adIlgi(kocAdi()) + ' yorumu için giriş yap.'); return; }
      pYorumYuk = true; render();
      try {
        const ozet = { ad: pr.ad, gunler: pr.gunler.map((g) => ({ ad: g.ad, gun: GUN_AD[g.hafta], hareketler: g.hareketler.map((x) => D.HAREKET[x.id].ad + ' ' + (+x.set || 0) + 'x' + x.tekrar + (x.birim !== 'tekrar' ? ' ' + BIRIM[x.birim].toLowerCase() : '')) })) };
        const p = pProfil(); const profil = { cinsiyet: p.cinsiyet === 'k' ? 'kadın' : 'erkek', yas: p.yas, hedef: p.hedef, deneyim: p.deneyim, ortam: p.ortam, spor: p.spor, sakatlik: (p.sakatlik || []).map((b) => (K.SAKATLIK.find((x) => x[0] === b) || [b, b])[1]) };
        const r = await fetch('/api/comeback/koc', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tur: 'program', program: ozet, profil, analiz: M.ozelAnaliz(pr.gunler, p).uyari, hisler: hisler(45).slice(0, 12).map((x) => ({ tarih: x.tarih, gun: x.ad, zorluk: x.zorluk, calistigi: x.kaslar, iyi_hissettigi: x.iyi, agri: x.agri, not: x.not })) }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) toast(j.hata || 'Yorum alınamadı.'); else { olay('program_yorum'); pr.yorum = { ozet: j.ozet || [], oneriler: j.oneriler || [], zaman: Date.now() }; }
      } catch (e) { toast('Bağlantı kurulamadı.'); }
      pYorumYuk = false; render();
    },
    'pd-kaydet'() {
      const pr = ptaslak;
      pr.gunler = pr.gunler.filter((g) => g.hareketler.length);
      if (!pr.gunler.length) { toast('En az bir güne hareket ekle.'); ptaslak.gunler.length || ptaslak.gunler.push(bosOzelProgram(1).gunler[0]); render(); return; }
      programTamamla(pr, pProfil()); pr.ad = String(pr.ad || 'Kendi programım').trim().slice(0, 40) || 'Kendi programım';
      if (pHoca) {
        const hedefId = pHoca.id; const not = pr.hocaNotu || ''; delete pr.hocaNotu; delete pr.yorum; pr.hocadan = hesap.ad;
        histek('ogrenci/' + encodeURIComponent(hedefId) + '/program', 'POST', { program: pr, not }).then((r) => {
          if (!r.ok) { toast(r.j.hata || 'Gönderilemedi.'); return; }
          toast('Program öğrencine gönderildi. Kabul edince onun programı olur.'); pHoca = null; ptaslak = null; hp.ogr = null; git('#/hoca/' + encodeURIComponent(hedefId));
        }).catch(() => toast('Bağlantı kurulamadı.'));
        return;
      }
      if (S.seans) S.seans = null;
      if (pr.blok && !pr.blok.bas) pr.blok.bas = tarihKey(haftaBasi());
      olay('program_ozel'); S.program = pr; S.profil.gun = pr.gunler.length; ptaslak = null; kaydet(true); toast('Programın kaydedildi.'); git('#/antrenman');
    },
    'pd-vazgec'() { if (pHoca) { const id = pHoca.id; pHoca = null; ptaslak = null; git('#/hoca/' + encodeURIComponent(id)); return; } ptaslak = null; git(S.program && S.program.gunler.some((g) => g.hareketler.length) ? '#/antrenman' : '#/profil'); },
    'koc-hizli'(el) { kocGonder(el.dataset.metin); },
    'gidisat-uygula'(el) { const d = +el.dataset.d; S.hedef.kcal = Math.max(1200, S.hedef.kcal + d); S.hedef.karb = Math.max(50, Math.round((S.hedef.karb || 0) + d / 4)); S.ayar = S.ayar || {}; S.ayar.gidisat = Date.now(); kaydet(true); olay('gidisat'); toast('Yeni günlük hedefin ' + sayi(S.hedef.kcal) + ' kcal. İki hafta sonra yine bakarız.'); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'gidisat-gec'() { S.ayar = S.ayar || {}; S.ayar.gidisat = Date.now(); kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'tarti-gec'() { tartiAcik = false; S.ayar = S.ayar || {}; S.ayar.tartiGec = tarihKey(); kaydet(); const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'tarti-ac'() { tartiAcik = true; render(); const f = document.querySelector('.tarti-kutu'); if (f) { f.scrollIntoView({ block: 'center', behavior: azHareket ? 'auto' : 'smooth' }); const i = f.querySelector('input'); if (i) setTimeout(() => i.focus({ preventScroll: true }), azHareket ? 0 : 320); } },
    'rapor-ac'(el, e) { const d = new Date(); const g = new Date(d.getFullYear(), d.getMonth() - 1, 1); S.ayar = S.ayar || {}; S.ayar.raporGor = g.getFullYear() + '-' + String(g.getMonth() + 1).padStart(2, '0'); kaydet(); raporAy = 1; git('#/rapor'); },
    'his-koc'(el) { const m = el.dataset.metin; git('#/koc'); setTimeout(() => kocGonder(m), 350); },
    'koc-temizle'() { S.koc = []; kocAcil = false; kaydet(); render(); },
    'hp-program'(el) {
      const o = hp.ogr; if (!o) return;
      pHoca = { id: o.ogrenci.id, ad: o.ogrenci.ad, profil: o.ozet.profil };
      const kaynak = el.dataset.bos === '1' || !o.ozet.program ? bosOzelProgram(o.ozet.profil.gun || 3) : JSON.parse(JSON.stringify(o.ozet.program));
      kaynak.gunler.forEach((g) => { g.id = g.id || 'ozel-' + kimlik(); g.gid = g.gid || 'ozel'; g.bolge = g.bolge || 'ozel'; g.hareketler.forEach((x) => { x.sure = x.birim && x.birim !== 'tekrar'; }); });
      kaynak.ad = kaynak.ad || (pHoca.ad + ' programı'); kaynak.ozel = true;
      ptaslak = kaynak; git('#/program');
    },
    'hp-yenile'() { hp.liste = null; render(); },
    async 'hp-kod-yenile'() { const r = await histek('kod', 'POST'); if (r.ok) { hp.kod = r.j.kod; toast('Yeni kod hazır. Eski kod artık çalışmaz.'); render(); } },
    async 'hp-kod-paylas'() {
      const metin = 'COMEBACK. uygulamasında Menü → Topluluk ayarları → Hocam alanına şu kodu yaz: ' + hp.kod;
      try { if (navigator.share) { await navigator.share({ text: metin }); return; } } catch (e) { if (e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(metin); toast('Kopyalandı.'); } catch (e) { toast(metin); }
    },
    async 'hp-cikar'(el) {
      if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin? Tekrar bas'; return; }
      const r = await histek('ogrenci/' + encodeURIComponent(hp.ogrId) + '/cikar', 'POST'); if (r.ok) { hp.liste = null; hp.ogr = null; toast('Öğrenci listeden çıkarıldı.'); git('#/hoca'); }
    },
    async 'hoca-ayril'(el) {
      if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin? Tekrar bas'; return; }
      const r = await histek('ayril', 'POST'); if (r.ok) { hocaDurum = { hoca: null, atanan: null }; toast('Hocandan ayrıldın. Artık verilerini göremez.'); render(); }
    },
    async atanan(el) {
      const a = hocaDurum && hocaDurum.atanan; if (!a) return; const kabul = el.dataset.kabul === '1';
      const r = await histek('atanan/' + a.id + '/yanit', 'POST', { kabul }); if (!r.ok) { toast('Kaydedilemedi.'); return; }
      if (kabul) { S.program = a.program; S.program.ozel = true; S.profil.gun = a.program.gunler.length; S.seans = null; kaydet(true); toast('Hocanın programı artık senin programın.'); }
      hocaDurum.atanan = null; git(kabul ? '#/antrenman' : '#/');
    },
    async ekle() {
      if (kurulumIstemi) { const e = kurulumIstemi; kurulumIstemi = null; e.prompt(); try { await e.userChoice; } catch (er) { /* yok */ } render(); return; }
      ekleAcik = !ekleAcik; render();
    },
    'ekle-kapat'() { try { localStorage.setItem('cb-ekle-kapat', '1'); } catch (e) { /* yok */ } render(); },
    'hedef-sec'(el) {
      const g = el.dataset.grup; const d = el.dataset.deger; const p = hedefTaslak;
      if (g === 'ortam') { const l = ortamlar(p).slice(); const i = l.indexOf(d); if (i >= 0) { if (l.length === 1) return; l.splice(i, 1); } else l.push(d); p.ortam = l[0]; if (l.length > 1) p.ortamlar = l; else delete p.ortamlar; }
      else if (g === 'odak') { const l = p.odak || []; const i = l.indexOf(d); if (i >= 0) l.splice(i, 1); else { if (l.length >= 2) { toast('En fazla 2 bölge seçebilirsin.'); return; } l.push(d); } p.odak = l; }
      else if (g === 'gun' || g === 'sure') p[g] = parseInt(d, 10); else p[g] = d;
      if (g === 'protSeviye' && d === 'ozel' && !p.protG) p.protG = M.hedefHesapla(Object.assign({}, p, { protSeviye: '' })).protein;
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    'hedef-kaydet'(el) {
      const p = hedefTaslak; if (!p) return;
      const programDa = el.dataset.program === '1';
      S.profil = p; S.hedef = hedefHesapla(p);
      if (programDa) { S.program = programOlustur(p); S.seans = null; }
      hedefTaslak = null; kaydet(true); olay('kurulum');
      toast(programDa ? 'Hedefin ve programın güncellendi.' : 'Kalori hedefin güncellendi.'); git(programDa ? '#/plan' : '#/profil');
    },
    'tp-kat'(el) { tp.kat = el.dataset.deger; tp.liste = null; render(); },
    'tp-menu'(el) { const k = el.dataset.tur + el.dataset.id; tp.menu = tp.menu === k ? null : k; render(); },
    async 'tp-sikayet'(el) { const r = await tistek('sikayet', 'POST', { tur: el.dataset.tur, id: +el.dataset.id, neden: 'uygunsuz' }); tp.menu = null; toast(r.ok ? 'Şikâyetin alındı. İnceleyeceğiz.' : (r.j.hata || 'Olmadı. Bir daha dene.')); render(); },
    async 'tp-engel'(el) { const r = await tistek('engel', 'POST', { kullanici: el.dataset.k }); tp.menu = null; if (r.ok) { toast('Engellendi. Yazılarını artık görmeyeceksin.'); tp.konu = null; tp.liste = null; } render(); },
    async 'tp-sil'(el) { const r = await tistek('sil', 'POST', { tur: el.dataset.tur, id: +el.dataset.id }); tp.menu = null; if (!r.ok) { toast(r.j.hata || 'Silinemedi.'); return; } toast('Silindi.'); tp.liste = null; if (el.dataset.tur === 'konu') { tp.konu = null; git('#/topluluk/forum'); } else { tp.konu = null; render(); } },
    async 'tp-meydan-paylas'(el) { const t = 'COMEBACK. uygulamasında "' + el.dataset.ad + '" meydan okumasına katıl: Topluluk → Meydan okuma → kod ' + el.dataset.kod; try { if (navigator.share) { await navigator.share({ text: t }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(t); toast('Kopyalandı.'); } catch (e) { toast(t); } },
    'gn-menu'(el) { const k = 'g' + el.dataset.id; sos.menu = sos.menu === k ? null : k; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    async 'gn-sil'(el) { if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin? Tekrar bas'; return; } const r = await tistek('gonderi/' + el.dataset.id + '/sil', 'POST'); sos.menu = null; if (!r.ok) { toast(r.j.hata || 'Silinemedi.'); return; } sosTemizle(+el.dataset.id); toast('Silindi.'); render(); },
    async 'gn-sikayet'(el) { const r = await tistek('gonderi/' + el.dataset.id + '/sikayet', 'POST', { neden: 'uygunsuz' }); sos.menu = null; toast(r.ok ? 'Şikâyetin alındı. İnceleyeceğiz.' : (r.j.hata || 'Olmadı.')); render(); },
    async 'gn-engel'(el) { const r = await tistek('engel', 'POST', { kullanici: el.dataset.k }); sos.menu = null; if (r.ok) { toast('Engellendi. Paylaşımlarını artık görmeyeceksin.'); sos.akis = null; sos.kesfet = null; sos.grup = null; tp.liste = null; } render(); },
    async 'gn-saygi'(el) {
      const id = +el.dataset.id; const on = el.getAttribute('aria-pressed') === 'true';
      const guncelle = (sen, n) => { [sos.akis, sos.kesfet, sos.grup && sos.grup.akis, kisiGonderiler()].forEach((l) => (l || []).forEach((x) => { if (x.id === id) { x.sen = sen; x.saygi = n; } })); document.querySelectorAll('[data-act="gn-saygi"][data-id="' + id + '"]').forEach((b) => { b.setAttribute('aria-pressed', String(sen)); b.innerHTML = 'Saygı<span class="nokta">.</span>'; }); };
      const say = 0; guncelle(!on, 0);
      const r = await tistek('gonderi/' + id + '/saygi', 'POST'); if (r.ok && typeof r.j.sen === 'boolean') guncelle(r.j.sen, r.j.saygi); else if (!r.ok) { guncelle(on, say); toast(r.j.hata || 'Olmadı.'); }
    },
    'sos-tekrar'(el) { const ne = el.dataset.ne; if (ne === 'akis' || ne === 'kesfet') { sos[ne] = null; sos[ne + 'Hata'] = false; } else if (ne === 'gruplar') { sos.gruplar = null; sos.gruplarHata = false; } else if (ne === 'grup') sos.grup = null; render(); },
    'gn-daha'(el) { sosYukle(el.dataset.ne, null, true); el.disabled = true; },
    async ark(el) {
      if (el.dataset.onayli === '1' && el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Arkadaşlıktan çıkarılsın mı? Tekrar bas'; return; }
      el.disabled = true; const id = el.dataset.id;
      const r = await tistek('arkadas/' + encodeURIComponent(id), 'POST', { islem: el.dataset.is }); if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Olmadı.'); return; }
      (sos.araL || []).forEach((x) => { if (x.id === id) x.ark = r.j.ark; }); if (kisiOnbellek[id]) kisiOnbellek[id].ark = r.j.ark;
      if (el.dataset.is === 'ekle') toast(r.j.ark === 'tamam' ? 'Artık arkadaşsınız.' : 'İstek gönderildi.'); if (el.dataset.is === 'kabul') toast('Artık arkadaşsınız.');
      sos.ark = null; sos.akis = null; const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    async 'ark-davet'() { const t = 'COMEBACK. uygulamasında beni ekle: @' + hesap.kadi + '\n' + location.origin + '/comeback/'; try { if (navigator.share) { await navigator.share({ text: t }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(t); toast('Kopyalandı.'); } catch (e) { toast(t); } },
    async 'akis-ayar'(el) { S.ayar = S.ayar || {}; S.ayar.akis = el.dataset.deger; kaydet(); render(); },
    async 'kart-akis'(el) {
      el.disabled = true;
      try {
        if (el.dataset.kart === 'hafta') { await kartAkisa(haftaAfis((S.ayar || {}).haftaDuzen || 'serit', krRenk()), 'Haftam', el.dataset.g); }
        else if (el.dataset.kart === 'yil') { await kartAkisa(yilAfis(krRenk()), 'Yılım', el.dataset.g); }
        else if (el.dataset.kart === 'bitis') { if (!S.sonSeans) return; await kartAkisa(bitisKarti(S.sonSeans, bkTema()), S.sonSeans.ad, el.dataset.g); }
        else { const g = S.program.gunler.find((x) => x.id === el.dataset.id); if (!g) return; await kartAkisa(gunKarti(g), 'Bugün ' + g.ad, el.dataset.g); }
      } catch (e) { toast('Kart hazırlanamadı.'); } finally { el.disabled = false; }
    },
    async 'gr-durt'(el) { el.disabled = true; const r = await tistek('grup/' + encodeURIComponent(sos.grupId) + '/durt', 'POST', { kime: el.dataset.id }); if (!r.ok && !(r.j && r.j.sinir)) { el.disabled = false; toast(r.j.hata || 'Olmadı.'); return; } sos.durtuldu[sos.grupId + el.dataset.id] = 1; toast('Haber verildi: Bekliyoruz.'); render(); },
    async 'gr-jam-ac'(el) {
      if (S.jam) { git('#/jam'); return; }
      el.disabled = true; const b = bugunkuGun();
      const r = await tistek('jam/olustur', 'POST', { ad: b ? b.ad : 'Ortak antrenman', program: b ? { ad: b.ad, hareketler: b.hareketler } : null });
      if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Açılamadı.'); return; }
      S.jam = { kod: r.j.kod }; kaydet(); olay('jam'); jamV = null;
      await tistek('grup/' + encodeURIComponent(sos.grupId) + '/jam', 'POST', { kod: r.j.kod }); sos.grup = null;
      await jamCek(); jamBaslatZaman(); git('#/jam');
    },
    async 'gr-jam-katil'(el) {
      const kod = el.dataset.kod; el.disabled = true;
      const r = await tistek('jam/' + kod + '/katil', 'POST', {}); if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Katılamadın.'); return; }
      S.jam = { kod }; kaydet(); olay('jam'); jamV = null; await jamCek(); jamBaslatZaman(); git('#/jam');
    },
    async 'gr-davet-katil'(el) { el.disabled = true; const r = await tistek('grup/katil', 'POST', { kod: el.dataset.kod }); if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Katılınamadı.'); return; } sos.gruplar = null; toast(r.j.ad + ' grubuna katıldın.'); git('#/topluluk/grup/' + r.j.id); },
    async 'gr-kod-yenile'(el) {
      if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Eski bağlantı geçersiz olur · tekrar bas'; return; }
      const r = await tistek('grup/' + encodeURIComponent(el.dataset.id) + '/kod', 'POST', {});
      if (!r.ok) { toast(r.j.hata || 'Olmadı.'); return; }
      if (sos.grup) sos.grup.kod = r.j.kod; toast('Yeni kod: ' + r.j.kod + '. Eski bağlantılar artık çalışmaz.'); const sY = window.scrollY; render(); window.scrollTo(0, sY);
    },
    async 'gr-kod'(el) { const t = 'COMEBACK. "' + el.dataset.ad + '" grubuna katıl: ' + location.origin + '/comeback/#/katil/' + el.dataset.kod + ' (ya da Topluluk → Grup → kod ' + el.dataset.kod + ')'; try { if (navigator.share) { await navigator.share({ text: t }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(t); toast('Kopyalandı.'); } catch (e) { toast(t); } },
    'gr-ekle-ac'() { sos.grEkle = !sos.grEkle; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    async 'gr-ekle'(el) { el.disabled = true; const r = await tistek('grup/' + encodeURIComponent(sos.grupId) + '/ekle', 'POST', { kime: el.dataset.id }); if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Eklenemedi.'); return; } toast('Gruba eklendi.'); sos.grup = null; sos.gruplar = null; render(); },
    async 'gr-ayril'(el) { if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin? Tekrar bas'; return; } await tistek('grup/' + encodeURIComponent(sos.grupId) + '/ayril', 'POST'); sos.grup = null; sos.gruplar = null; git('#/topluluk/grup'); },
    async 'et-katil'(el) { el.disabled = true; const r = await tistek('etkinlik/' + encodeURIComponent(tp.etkinlikId) + '/katil', 'POST'); if (!r.ok) { el.disabled = false; toast(r.j.hata || 'Katılınamadı.'); return; } tp.etkinlik = null; tp.etkinlikler = null; render(); },
    async 'et-ayril'(el) { el.disabled = true; await tistek('etkinlik/' + encodeURIComponent(tp.etkinlikId) + '/ayril', 'POST'); tp.etkinlik = null; tp.etkinlikler = null; render(); },
    async 'et-iptal'(el) { if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin? Tekrar bas'; return; } const r = await tistek('etkinlik/' + encodeURIComponent(tp.etkinlikId) + '/iptal', 'POST'); if (!r.ok) { toast(r.j.hata || 'Olmadı.'); return; } tp.etkinlik = null; tp.etkinlikler = null; render(); },
    async 'et-paylas'() { const e = tp.etkinlik; if (!e) return; const u = location.origin + '/comeback/#/topluluk/etkinlik/' + e.id; const t = e.baslik + ' · ' + etZaman(e.zaman) + ' · ' + e.yer + '\nCOMEBACK. uygulamasında katıl: ' + u; try { if (navigator.share) { await navigator.share({ text: t }); return; } } catch (er) { if (er.name === 'AbortError') return; } try { await navigator.clipboard.writeText(t); toast('Kopyalandı.'); } catch (er) { toast(t); } },
    async 'tp-meydan-ayril'(el) { if (el.dataset.onay !== '1') { el.dataset.onay = '1'; el.textContent = 'Emin misin? Tekrar bas'; return; } await tistek('meydan/' + tp.meydanId + '/ayril', 'POST'); tp.meydanlar = null; tp.meydan = null; git('#/topluluk/meydan'); },
    'tp-mesaj-yenile'() { tp.mesaj = null; render(); },
    'gorus-tur'(el) { gorusTur = el.dataset.deger; el.parentNode.querySelectorAll('.hap').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); },
    'mk-yenile'() { mk.liste = null; render(); },
    'kirp-iptal'() { kirpKapat(); },
    'kirp-kaydet'() { if (!kirp) return; let d; try { d = kirpSonuc(); } catch (e) { d = null; } kirpKapat(); if (d) avatarYukle(null, d); else toast('Bu resim kırpılamadı. Başka bir resim dene.'); },
    'hs-sec'(el) { hsSecili = el.dataset.id; render(); },
    async 'hs-kaydet'() { if (!hsSecili || hsYuk) return; hsYuk = true; render(); try { const d = await hsHazirla(hsSecili); await avatarYukle(null, d); hsYuk = false; location.hash = '#/profilim'; } catch (e) { hsYuk = false; toast('Silüet yüklenemedi. Bir daha dene.'); render(); } },
    'avatar-sil'() { istek('foto', 'DELETE').then((r) => { if (r.ok) { hesap.foto = 0; toast('Profil resmi kaldırıldı.'); render(); } else toast(r.j.hata || 'Olmadı. Bir daha dene.'); }); },
    'veri-ac'() { veriAcik = true; render(); },
    'veri-kapat'() { veriAcik = false; silAcik = false; sifirOnay = false; render(); },
    'hf-ac'(el) { hesapForm = hesapForm === el.dataset.ne ? '' : el.dataset.ne; hfMesaj = ''; const sY = window.scrollY; render(); window.scrollTo(0, sY); const i = document.querySelector('.hf-form input'); if (i) i.focus({ preventScroll: true }); },
    'hf-kapat'() { hesapForm = ''; hfMesaj = ''; const sY = window.scrollY; render(); window.scrollTo(0, sY); },
    'sil-neden'(el) { silNeden = silNeden === el.dataset.deger ? '' : el.dataset.deger; document.querySelectorAll('[data-act="sil-neden"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.deger === silNeden))); },
    'sil-ac'() { silAcik = true; render(); const i = document.querySelector('[data-form="hesap-sil"] input'); if (i) i.focus(); },
    'sil-kapat'() { silAcik = false; render(); },
    sifirla() {
      if (!sifirOnay) { sifirOnay = true; render(); return; }
      S = bos(); kaydet(true); sifirOnay = false; try { indexedDB.deleteDatabase('comeback-foto'); } catch (e) { /* yok */ } fotoListe = null; fotoUrl = {}; git('#/');
    }
  };
  /* program düzenleme: hareketi tutup sürükle (dokunmatik + fare), ok tuşlarıyla da taşınır */
  (function () {
    let sur = null;
    const bitir = (iptal) => {
      if (!sur) return; const d = sur; sur = null; cancelAnimationFrame(d.raf);
      d.satirlar.forEach((e) => { e.style.transform = ''; e.style.transition = ''; e.classList.remove('surukle'); });
      document.body.classList.remove('pd-suruklen');
      if (!iptal && d.hedef !== d.i) { const l = ptaslak.gunler[d.g].hareketler; const [x] = l.splice(d.i, 1); l.splice(d.hedef, 0, x); if (navigator.vibrate) navigator.vibrate(12); }
      const sY = window.scrollY; render(); window.scrollTo(0, sY);
    };
    const ciz = () => {
      if (!sur) return; const d = sur;
      const dy = d.y - d.y0 + (window.scrollY - d.s0);
      d.el.style.transform = 'translateY(' + dy + 'px) scale(1.02)';
      const merkez = d.ust0 + d.h / 2 + dy; let hedef = 0;
      d.konum.forEach((k, j) => { if (j !== d.i && merkez > k.ust + k.h / 2) hedef = j < d.i ? j + 1 : j; });
      if (merkez < d.konum[0].ust + d.konum[0].h / 2) hedef = 0;
      d.hedef = Math.max(0, Math.min(d.satirlar.length - 1, hedef));
      d.satirlar.forEach((e, j) => { if (j === d.i) return; let kay = 0; if (d.i < d.hedef && j > d.i && j <= d.hedef) kay = -d.h; else if (d.i > d.hedef && j < d.i && j >= d.hedef) kay = d.h; e.style.transform = kay ? 'translateY(' + kay + 'px)' : ''; });
      // kenara yaklaşınca sayfayı kaydır
      if (d.y < 90) window.scrollBy(0, -10); else if (d.y > window.innerHeight - 120) window.scrollBy(0, 10);
      d.raf = requestAnimationFrame(ciz);
    };
    document.addEventListener('pointerdown', (e) => {
      const ss = e.target.closest('.set-sil');
      if (ss) { ss.classList.add('tut'); clearTimeout(ss._z); ss._z = setTimeout(() => { ss.classList.remove('tut'); ss.dataset.tutuldu = '1'; window.__tutSil = Date.now(); if (navigator.vibrate) navigator.vibrate(25); EYLEM['set-sil'](ss); }, 650);
        const birak = () => { clearTimeout(ss._z); ss.classList.remove('tut'); document.removeEventListener('pointerup', birak); document.removeEventListener('pointercancel', birak); }; document.addEventListener('pointerup', birak); document.addEventListener('pointercancel', birak); }
      const bt = e.target.closest('.btn.ana,.btn.beyaz'); if (bt) { const r = bt.getBoundingClientRect(); bt.style.setProperty('--bx', (e.clientX - r.left) + 'px'); bt.style.setProperty('--by', (e.clientY - r.top) + 'px'); }
      const t = e.target.closest('.pd-tut'); if (!t || sur || !ptaslak) return; e.preventDefault();
      const g = +t.dataset.g; const i = +t.dataset.i; const kutu = t.closest('.pd-gun'); const satirlar = Array.from(kutu.querySelectorAll('.pd-hareket'));
      const el = satirlar[i]; if (!el) return; const r0 = el.getBoundingClientRect();
      const konum = satirlar.map((x) => { const r = x.getBoundingClientRect(); return { ust: r.top + window.scrollY, h: r.height }; });
      sur = { g, i, hedef: i, el, satirlar, konum, y0: e.clientY, y: e.clientY, s0: window.scrollY, ust0: r0.top + window.scrollY, h: r0.height + 0 };
      // satır yükseklikleri farklı olabilir: kaydırma payı olarak sürüklenenin yüksekliği kullanılır
      try { t.setPointerCapture(e.pointerId); } catch (x) { /* yok */ }
      el.classList.add('surukle'); document.body.classList.add('pd-suruklen');
      satirlar.forEach((x, j) => { if (j !== i) x.style.transition = 'transform 220ms cubic-bezier(.23,1,.32,1)'; });
      if (navigator.vibrate) navigator.vibrate(8);
      sur.raf = requestAnimationFrame(ciz);
    });
    document.addEventListener('pointermove', (e) => { if (sur) { sur.y = e.clientY; e.preventDefault(); } }, { passive: false });
    document.addEventListener('pointerup', () => bitir(false));
    document.addEventListener('pointercancel', () => bitir(true));
    document.addEventListener('keydown', (e) => {
      const t = e.target.closest && e.target.closest('.pd-tut'); if (!t || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || !ptaslak) return; e.preventDefault();
      const g = +t.dataset.g; const i = +t.dataset.i; const l = ptaslak.gunler[g].hareketler; const j = i + (e.key === 'ArrowUp' ? -1 : 1); if (j < 0 || j >= l.length) return;
      const x = l[i]; l[i] = l[j]; l[j] = x; const sY = window.scrollY; render(); window.scrollTo(0, sY);
      const yeni = document.querySelector('.pd-tut[data-g="' + g + '"][data-i="' + j + '"]'); if (yeni) yeni.focus();
    });
  })();
  // kilo/tekrar: basılı tutunca hızlanarak artar/azalır; bırakınca bir kez çizilir
  function adimDegis(v) {
    if (!S.seans) return false; const y = (S.seans.setler[v.h] || [])[+v.i]; if (!y) return false; const d = +v.d;
    if (v.alan === 'kg') { const n = Math.max(0, Math.round(((oku(y.kg) || 0) + d) * 100) / 100); y.kg = n ? String(n).replace('.', ',') : ''; return y.kg; }
    const hl = seansHareket(S.seans); const x = hl[seansAnahtar({ hareketler: hl }).indexOf(v.h)] || {}; const n = Math.max(0, (parseInt(y.tekrar, 10) || parseInt(x.alt, 10) || 0) + d); y.tekrar = n ? String(n) : ''; return y.tekrar || '0';
  }
  let basili = null; let tikYut = false;
  function basiliBitir() {
    if (!basili) return; clearTimeout(basili.t); const tekrarlandi = basili.adet > 0; basili = null;
    if (tekrarlandi) { tikYut = true; setTimeout(() => { tikYut = false; }, 300); kaydet(); setTimeout(() => { const sY = window.scrollY; render(); window.scrollTo(0, sY); }, 0); }
  }
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('.od-adim-btn'); if (!b || e.button > 0) return;
    basiliBitir(); const v = { h: b.dataset.h, i: b.dataset.i, alan: b.dataset.alan, d: b.dataset.d };
    basili = { adet: 0 };
    const adim = () => {
      if (!basili) return; basili.adet++; const yeni = adimDegis(v); if (yeni === false) return basiliBitir();
      const inp = document.querySelector('.od-adim-in[data-in="' + v.alan + '"]'); if (inp) { inp.value = yeni === '0' ? '' : yeni; inp.style.width = (Math.max(1, inp.value.length) + 0.4) + 'ch'; inp.classList.toggle('uzun', inp.value.length >= 5); }
      basili.t = setTimeout(adim, basili.adet < 5 ? 150 : basili.adet < 15 ? 85 : 45);
    };
    basili.t = setTimeout(adim, 380);
  });
  ['pointerup', 'pointercancel'].forEach((ev) => document.addEventListener(ev, basiliBitir));
  window.addEventListener('blur', basiliBitir);
  // üç nokta menüsü: dışarı dokununca ya da içinden bir seçim yapılınca yumuşakça kapanır
  // set çipine uzun bas (480 ms): set işlemleri sayfası. Parmağı kaldırınca gelen tıklama yutulur.
  let uzunBekle = false;
  (function () { let z = 0, x0 = 0, y0 = 0, el0 = null;
    const birak = () => { clearTimeout(z); z = 0; if (el0) el0.classList.remove('tut'); el0 = null; };
    document.addEventListener('pointerdown', (e) => { const c = e.target.closest && e.target.closest('.od-set'); if (!c || !S.seans || (e.button != null && e.button > 0)) return; birak(); el0 = c; x0 = e.clientX; y0 = e.clientY; c.classList.add('tut');
      z = setTimeout(() => { const cip = el0; const d = cip && cip.dataset; birak(); if (!d || !d.h) return; uzunBekle = true;
        // Batu (8 Aralık): "aşağıdan kocaman yerine basılı tuttuğum setin üstünden ufak açılsın" → cam varsa çipin üstünde küçük cam menü
        const m = window.cbCam && window.cbCam.setMenu ? setMenuIc(d.h, d.i) : null; if (m && window.cbCam.setMenu(cip, m)) return;
        altSayfa = { tur: 'set-menu', h: d.h, i: d.i }; render(); }, 480); }, { passive: true });
    document.addEventListener('pointermove', (e) => { if (z && (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10)) birak(); }, { passive: true });
    ['pointerup', 'pointercancel'].forEach((t) => document.addEventListener(t, () => { birak(); if (uzunBekle) setTimeout(() => { uzunBekle = false; }, 350); }, { passive: true, capture: true }));
    document.addEventListener('scroll', birak, { passive: true, capture: true });
    document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('.od-set')) e.preventDefault(); });
  })();
  // masaüstü: odakta boşluk seti bitirir, yukarı/aşağı kiloyu, sağ/sol tekrarı değiştirir
  document.addEventListener('keydown', (e) => {
    if (!S.seans || e.metaKey || e.ctrlKey || e.altKey || !document.querySelector('.od .odak-kart') || document.querySelector('.od-sayfa')) return;
    const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    const bas = (sec) => { const b = document.querySelector(sec); if (!b || b.disabled) return; e.preventDefault(); b.click(); };
    if ((e.key === ' ' || e.code === 'Space') && (!document.activeElement || document.activeElement === document.body)) bas('.od-alt [data-act="tik"]');
    else if (e.key === 'ArrowUp') bas('.od-adim-btn[data-alan="kg"]:not([data-d^="-"])');
    else if (e.key === 'ArrowDown') bas('.od-adim-btn[data-alan="kg"][data-d^="-"]');
    else if (e.key === 'ArrowRight') bas('.od-adim-btn[data-alan="tekrar"]:not([data-d^="-"])');
    else if (e.key === 'ArrowLeft') bas('.od-adim-btn[data-alan="tekrar"][data-d^="-"]');
  });
  function ucKapat() { document.querySelectorAll('.uc-kap.acik').forEach((k) => { k.classList.remove('acik'); const b = k.querySelector('.uc-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }); }
  document.addEventListener('click', (e) => { if (!e.target.closest('.uc-btn')) ucKapat(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (document.querySelector('.uc-kap.acik')) { ucKapat(); return; }
    const sf = [...document.querySelectorAll('.od-sayfa')].filter((x) => !x.closest('#hayalet')).pop(); const pr = sf && sf.previousElementSibling; if (pr && pr.classList.contains('od-perde')) pr.click(); });
  // yatay kaydırma: ana sekmeler (Bugün · Antrenman · Beslenme · İlerleme) ve Grind'de başlık sekmeleri (Akış · Grup, Keşfet · Oku) arasında
  (function () {
    const ANA = ['#/', '#/antrenman', '#/beslenme', '#/ilerleme']; let b = null;
    const dizi = () => {
      if (document.body.classList.contains('odak-tam') || document.body.classList.contains('kilit') || nav.hidden) return null;
      if (document.querySelector('.od-sayfa, .uc-kap.acik, .tp-menu')) return null;
      const h = (location.hash || '#/').split('?')[0] || '#/'; let i;
      if (grindAktif) { for (const k of Object.keys(GR_BOLUM)) { const l = GR_BOLUM[k].map((x) => x[2]); i = l.indexOf(h); if (i >= 0 && l.length > 1) return { l, i }; } return null; }
      i = ANA.indexOf(h === '#' ? '#/' : h); return i >= 0 && !(S.seans && h === '#/antrenman') ? { l: ANA, i } : null;
    };
    app.addEventListener('touchstart', (e) => {
      b = null; if (e.touches.length !== 1) return; const t = e.touches[0]; const hedef = e.target;
      if (t.clientX < 24 || t.clientX > window.innerWidth - 24) return;   // kenar: tarayıcının kendi geri hareketi
      if (hedef.closest && hedef.closest('input,textarea,select,canvas,[contenteditable],.tp-menu-kap')) return;
      for (let a = hedef; a && a !== app && a.nodeType === 1; a = a.parentElement) { if (a.scrollWidth > a.clientWidth + 6) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') return; } }
      const d = dizi(); if (d) b = { x: t.clientX, y: t.clientY, t: performance.now(), d, dx: 0, yon: '' };
    }, { passive: true });
    app.addEventListener('touchmove', (e) => {
      if (!b) return; const t = e.touches[0]; const dx = t.clientX - b.x, dy = t.clientY - b.y;
      if (!b.yon && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) b.yon = Math.abs(dx) > Math.abs(dy) * 1.7 ? 'x' : 'y';
      if (b.yon === 'y') b = null; else b.dx = dx;
    }, { passive: true });
    app.addEventListener('touchend', () => {
      const k = b; b = null; if (!k || k.yon !== 'x') return; const dx = k.dx; const hiz = Math.abs(dx) / Math.max(1, performance.now() - k.t);
      if (Math.abs(dx) < 70 && !(hiz > 0.45 && Math.abs(dx) > 38)) return;
      const j = k.d.i + (dx < 0 ? 1 : -1); if (j < 0 || j >= k.d.l.length) return;
      kayYon = dx < 0 ? 1 : -1; location.hash = k.d.l[j];
    });
    app.addEventListener('touchcancel', () => { b = null; });
    // başlık sekmesine dokununca da içerik o yönden girer
    document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[data-yon]'); if (a) kayYon = +a.dataset.yon || 0; }, true);
  })();
  // alt sayfa: tutamaktan aşağı çekince parmağı izler; yeterince çekilince ya da hızlı bırakılınca kapanır, yoksa yerine döner
  (function () {
    let k = null;
    document.addEventListener('pointerdown', (e) => {
      const tut = e.target.closest && e.target.closest('.od-tutamak'); if (!tut || k) return; const s = tut.closest('.od-sayfa'); if (!s || s.closest('#hayalet')) return;
      const p = s.previousElementSibling && s.previousElementSibling.classList.contains('od-perde') ? s.previousElementSibling : null;
      k = { s, p, y0: e.clientY, dy: 0, id: e.pointerId, son: [[performance.now(), e.clientY]], yuk: s.offsetHeight }; try { tut.setPointerCapture(e.pointerId); } catch (x) { /* yok */ }
    });
    document.addEventListener('pointermove', (e) => {
      if (!k || e.pointerId !== k.id) return; let dy = e.clientY - k.y0; if (dy < 0) dy = dy / 6;   // yukarı çekince direnç
      if (!k.aktif && Math.abs(dy) < 6) return;
      if (!k.aktif) { k.aktif = true; k.s.style.animation = 'none'; k.s.style.transition = 'none'; if (k.p) { k.p.style.animation = 'none'; k.p.style.transition = 'none'; } }
      k.dy = dy; k.s.style.transform = 'translate(-50%,' + dy.toFixed(1) + 'px)'; if (k.p) k.p.style.opacity = String(Math.max(0.2, 1 - Math.max(0, dy) / (k.yuk * 1.15)));
      k.son.push([performance.now(), e.clientY]); if (k.son.length > 6) k.son.shift();
    });
    const bit = (e) => {
      if (!k || (e.pointerId !== undefined && e.pointerId !== k.id)) return; const b = k; k = null; if (!b.aktif) return;
      const a0 = b.son[0], a1 = b.son[b.son.length - 1]; const hiz = a1[0] > a0[0] ? (a1[1] - a0[1]) / (a1[0] - a0[0]) : 0;   // px/ms, aşağı artı
      const kapat = e.type !== 'pointercancel' && b.p && (b.dy > b.yuk * 0.3 || (hiz > 0.45 && b.dy > 24));
      if (kapat) {
        const kalan = b.yuk + 16 - b.dy; const sure = azHareket ? 0 : Math.round(Math.min(280, Math.max(130, kalan / Math.max(hiz, 1.1))));
        b.s.style.transition = 'transform ' + sure + 'ms cubic-bezier(.32,.72,0,1)'; b.s.style.transform = 'translate(-50%,' + (b.yuk + 16) + 'px)'; b.p.style.transition = 'opacity ' + sure + 'ms ease'; b.p.style.opacity = '0';
        setTimeout(() => { scKapandi = true; b.p.click(); setTimeout(() => { scKapandi = false; }, 60); }, sure);
      } else {
        b.s.style.transition = 'transform .32s cubic-bezier(.32,.72,0,1)'; b.s.style.transform = 'translate(-50%,0)'; if (b.p) { b.p.style.transition = 'opacity .22s ease'; b.p.style.opacity = '1'; }
        setTimeout(() => { if (!b.s.isConnected) return; b.s.classList.add('kalici'); b.s.style.transition = ''; b.s.style.transform = ''; b.s.style.animation = ''; if (b.p) { b.p.classList.add('kalici'); b.p.style.transition = ''; b.p.style.opacity = ''; b.p.style.animation = ''; } }, 340);
      }
    };
    document.addEventListener('pointerup', bit); document.addEventListener('pointercancel', bit);
  })();
  document.addEventListener('click', (e) => {
    if (uzunBekle) { e.preventDefault(); return; }
    const el = e.target.closest('[data-act]'); if (!el) return;
    ykBasildi(el);
    if (bitirOnay && el.dataset.act !== 'bitir') { bitirOnay = false; clearTimeout(bitirZaman); }
    if (tikYut && el.classList.contains('od-adim-btn')) { tikYut = false; e.preventDefault(); return; }
    const f = EYLEM[el.dataset.act]; if (!f) return;
    // tam ekran odak menüsü: içindeki bir işlem yapılınca menü kapanır (paneli açan işlemler hariç)
    if (odMenu && el.closest('.od-sayfa') && ['se-ac', 'din-ac', 'iptal', 'bitir', 'od-ekle-ac', 'od-seg'].indexOf(el.dataset.act) < 0) { odMenu = false; odEkle = false; }
    e.preventDefault(); f(el, e);
  });
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'pfBio') { const c = document.getElementById('pfBioSay'); if (c) { c.textContent = el.value.length + ' / 160 · profilinde ve akışta görünür'; c.style.color = el.value.length >= 150 ? 'var(--hata)' : ''; } return; }
    if (el.dataset && el.dataset.guc) { const g = el.closest('label').querySelector('.sifre-guc'); if (g) { const [p, y] = sifreGucu(el.value); g.dataset.s = p; g.querySelector('.sg-yazi').textContent = y; } return; }
    if (el.id === 'odAra') { odAra = el.value; const l = document.getElementById('odEkleListe'); if (l) l.innerHTML = odEkleListe(); return; }
    if (el.id === 'araQ') {
      aramaQ = el.value; aramaSonuc = null; fsSonuc = null; { const fk = document.getElementById('fsSonuc'); if (fk) fk.innerHTML = ''; }
      document.getElementById('yerelListe').innerHTML = yerelListe(aramaQ);
      document.getElementById('markaSonuc').innerHTML = '';
      // market ürünleri ayrıca düğmeyle aranmaz: yazmayı bırakınca kendiliğinden gelir
      clearTimeout(markaZaman); if (aramaQ.trim().length >= 3) markaZaman = setTimeout(() => markaAra(aramaQ), 650);
      return;
    }
    if (el.dataset && el.dataset.in === 'foto-not') { fotoNot = el.value; return; }
    if (el.dataset && el.dataset.in === 'pd-anlat') { pAnlat = el.value; return; }
    if (el.dataset && el.dataset.in === 'pg-metin') { if (pgTaslak) pgTaslak.metin = el.value; return; }
    if (el.dataset && el.dataset.in === 'prot-g') { if (hedefTaslak) hedefTaslak.protG = parseInt(el.value, 10) || 0; return; }
    if (el.dataset && el.dataset.in === 'bp-not') { bpTaslak.not = el.value; return; }
    if (el.dataset && el.dataset.in === 'jam-kod') { jamKodGir = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); return; }
    if (el.dataset && el.dataset.in === 'ark-ara') { arkAra(el.value.trim()); return; }
    if (el.dataset && el.dataset.in === 'fb-not') { if (fbTaslak) fbTaslak.not = el.value; return; }
    if (el.dataset && el.dataset.in === 'ka-ad') { if (kaTaslak) kaTaslak.ad = el.value; return; }
    if (el.dataset && el.dataset.in === 'ka-kat-yeni') { if (kaTaslak && el.value.trim()) { kaTaslak.kat = el.value.trim(); document.querySelectorAll('[data-act="ka-tkat"]').forEach((b) => b.setAttribute('aria-pressed', 'false')); } return; }
    if (el.dataset && el.dataset.in === 'degis-kalici') { degisKalici = el.checked; return; }
    if (el.id === 'kzAra') { kzAra = el.value; const y = document.getElementById('kzListe'); if (y) y.innerHTML = kzListe(); return; }
    if (el.id === 'rbAra') { rbAra = el.value; const y = document.getElementById('rbListe'); if (y) { y.innerHTML = rbListe(); rakamAyir(y); } return; }
    if (el.id === 'pdAra') {
      pAra = el.value; const yer = document.getElementById('pdListe');
      const hg = pdHedefGun(); if (yer && hg) yer.innerHTML = !pAra && !pBolge ? pdKategoriler(hg) : pdListe(hg);
      return;
    }
    if (el.dataset && el.dataset.pd && ptaslak) {
      const g = ptaslak.gunler[+el.dataset.g];
      if (el.dataset.pd === 'ad') ptaslak.ad = el.value;
      else if (el.dataset.pd === 'not') ptaslak.hocaNotu = el.value.slice(0, 300);
      else if (el.dataset.pd === 'gunad') g.ad = el.value.slice(0, 24);
      else if (el.dataset.pd === 'tekrar') {
        const x = g.hareketler[+el.dataset.i]; const c = M.tekrarCoz(el.value, x.birim);
        el.classList.toggle('hatali', !c);
        if (c) { x.alt = c.alt; x.ust = c.ust; x.tekrar = c.tekrar; }
      }
      return;
    }
    if (!el.dataset || !el.dataset.in) return;
    if (el.dataset.in === 'kg' || el.dataset.in === 'tekrar') {
      let v = el.value; if (el.classList.contains('od-adim-in')) { v = el.dataset.in === 'kg' ? v.replace('.', ',').replace(/[^0-9,]/g, '').replace(/,(?=.*,)/g, '').slice(0, 6) : v.replace(/\D/g, '').slice(0, 3); if (v !== el.value) el.value = v; el.style.width = (Math.max(1, v.length) + 0.4) + 'ch'; el.classList.toggle('uzun', v.length >= 5); }
      S.seans.setler[el.dataset.h][+el.dataset.i][el.dataset.in] = v; kaydet(); return;
    }
    if (el.dataset.in === 'porsiyon' && taslak) {
      const g = oku(el.value); taslak.secilenG = g > 0 ? g : 0;
      document.getElementById('porK').textContent = sayi((taslak.k * taslak.secilenG) / 100);
      document.getElementById('porM').innerHTML = '<div class="satir"><span>Protein</span><b style="color:var(--kobalt-yazi)">' + sayi((taslak.p * taslak.secilenG) / 100, 1) + ' g</b></div><div class="satir"><span>Karb.</span><b>' + sayi((taslak.kh * taslak.secilenG) / 100, 1) + ' g</b></div><div class="satir"><span>Yağ</span><b>' + sayi((taslak.y * taslak.secilenG) / 100, 1) + ' g</b></div>';
      document.querySelectorAll('[data-act="por-hizli"]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.g === taslak.secilenG)));
    }
  });
  // mesajda uzun bas (ya da sağ tık) → şikâyet çekmecesi
  (function mesajUzunBas() {
    let zm = null;
    const ac = (b) => { const h = location.hash.match(/^#\/mesaj\/(.+)$/); if (!h || !tp.mesaj) return; sikSayfa = { tur: 'mesaj', id: decodeURIComponent(h[1]), mid: +b.dataset.mid || 0, ad: (tp.mesaj.karsi || {}).ad || '' }; sikSec = ''; const sY = window.scrollY; render(); window.scrollTo(0, sY); };
    document.addEventListener('touchstart', (e) => { const b = e.target.closest && e.target.closest('.koc-balon[data-mid]'); if (!b) return; clearTimeout(zm); zm = setTimeout(() => ac(b), 550); }, { passive: true });
    ['touchend', 'touchmove', 'touchcancel'].forEach((t) => document.addEventListener(t, () => clearTimeout(zm), { passive: true }));
    document.addEventListener('contextmenu', (e) => { const b = e.target.closest && e.target.closest('.koc-balon[data-mid]'); if (b) { e.preventDefault(); ac(b); } });
  })();
  document.addEventListener('change', (e) => {
    if (e.target.dataset && e.target.dataset.actChange && EYLEM[e.target.dataset.actChange]) { EYLEM[e.target.dataset.actChange](e.target); return; }
    if (e.target.classList && e.target.classList.contains('od-adim-in') && S.seans) { const sY = window.scrollY; render(); window.scrollTo(0, sY); return; }
    if (e.target.dataset && e.target.dataset.hat && /^\d{2}:\d{2}$/.test(e.target.value)) { S.ayar = S.ayar || {}; const a = hatAyar(); a[e.target.dataset.hat] = e.target.value; S.ayar.hat = a; kaydet(true); hatEsitle(true); toast('Hatırlatıcı saati ' + e.target.value + '.'); return; }
    if (e.target.dataset && e.target.dataset.in === 'avatar' && e.target.files[0]) { kirpAc(e.target.files[0]); e.target.value = ''; return; }
    if (e.target.dataset && e.target.dataset.in === 'foto' && e.target.files[0]) fotoAnaliz(e.target.files[0]);
    if (e.target.dataset && e.target.dataset.in === 'hb-belge' && e.target.files[0]) {
      hbKucult(e.target.files[0]).then((d) => { hb.gorsel = d; const im = document.getElementById('hbOnizle'); if (im) { im.src = d; im.style.display = ''; } }).catch(() => toast('Görsel okunamadı. Başka bir fotoğraf dene.'));
    }
    if (e.target.dataset && e.target.dataset.in === 'vucut-foto' && e.target.files[0]) {
      const a = tarihKey() + '_' + fotoAci;
      kucultBlob(e.target.files[0], 1200).then((b) => fotoIslem('yaz', a, b).then(() => { if (fotoUrl[a]) URL.revokeObjectURL(fotoUrl[a]); fotoUrl[a] = URL.createObjectURL(b); fotoListe = Array.from(new Set((fotoListe || []).concat(a))).sort(); toast('Fotoğraf bu cihaza kaydedildi.'); render(); }))
        .catch(() => toast('Fotoğraf kaydedilemedi.'));
    }
  });
  document.addEventListener('focusin', (e) => { if (e.target.classList && e.target.classList.contains('od-adim-in')) setTimeout(() => { try { e.target.select(); } catch (z) { /* yok */ } }, 0); });
  document.addEventListener('keydown', (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('od-adim-in') && e.key === 'Enter') { e.preventDefault(); e.target.blur(); return; }
    if (e.target && e.target.id === 'kocMetin' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.target.form.requestSubmit(); }
  });
  document.addEventListener('submit', (e) => {
    const f = e.target; if (!f.dataset.form) return;
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f).entries());
    if (e.submitter && e.submitter.name) { v[e.submitter.name] = e.submitter.value; v._tus = e.submitter.value; }
    if (f.dataset.form === 'kurulum') return kurulumKaydet(f, v);
    if (f.dataset.form === 'kayit' || f.dataset.form === 'giris') return hesapFormu(f.dataset.form, f, v);
    if (f.dataset.form === 'sifre-unuttum' || f.dataset.form === 'sifre-yenile') return sifreFormu(f.dataset.form, v);
    if (f.dataset.form === 'gorus') return gorusGonder(v);
    if (f.dataset.form === 'koc') return kocGonder(v.metin);
    if (f.dataset.form === 'tp-konu') {
      const kat = (f.querySelector('[data-grup="fkat"][aria-pressed="true"]') || {}).dataset; const btn = f.querySelector('[type=submit]'); btn.disabled = true;
      tistek('forum', 'POST', { kategori: kat ? kat.deger : 'genel', baslik: v.baslik, metin: v.metin }).then((r) => { btn.disabled = false; if (!r.ok) { toast(r.j.hata || 'Yayınlanamadı.'); return; } tp.liste = null; git('#/topluluk/konu/' + r.j.id); });
      return;
    }
    if (f.dataset.form === 'gr-yeni') {
      const btn = f.querySelector('[type=submit]'); btn.disabled = true;
      tistek('grup', 'POST', { ad: v.ad, hedef: v.hedef }).then((r) => { btn.disabled = false; if (!r.ok) { toast(r.j.hata || 'Kurulamadı.'); return; } sos.gruplar = null; toast('Grup hazır. Kod: ' + r.j.kod); git('#/topluluk/grup/' + r.j.id); });
      return;
    }
    if (f.dataset.form === 'gr-katil') {
      tistek('grup/katil', 'POST', { kod: String(v.kod || '').trim() }).then((r) => { if (!r.ok) { toast(r.j.hata || 'Katılınamadı.'); return; } sos.gruplar = null; toast(r.j.ad + ' grubuna katıldın.'); git('#/topluluk/grup/' + r.j.id); });
      return;
    }
    if (f.dataset.form === 'tp-etkinlik') {
      const br = (f.querySelector('[data-grup="ebrans"][aria-pressed="true"]') || {}).dataset; const z = new Date(v.zaman).getTime();
      if (!String(v.baslik || '').trim() || !String(v.yer || '').trim()) { toast('Başlık ve yer yaz.'); return; }
      if (!(z > Date.now())) { toast('İleri bir tarih seç.'); return; }
      const btn = f.querySelector('[type=submit]'); btn.disabled = true;
      if (v.sehir) { if (!S.ayar) S.ayar = {}; S.ayar.etSehir = v.sehir; kaydet(); }
      tistek('etkinlik', 'POST', { brans: br ? br.deger : 'kosu', sehir: v.sehir || '', baslik: v.baslik, yer: v.yer, zaman: z, kontenjan: v.kontenjan || null, aciklama: v.aciklama }).then((r) => { btn.disabled = false; if (!r.ok) { toast(r.j.hata || 'Açılamadı.'); return; } tp.etkinlikler = null; git('#/topluluk/etkinlik/' + r.j.id); });
      return;
    }
    if (f.dataset.form === 'gr-yorum') {
      const metin = String(v.metin || '').trim(); if (!metin || !grDetay || !grDetay.g) return;
      const btn = f.querySelector('[type=submit]'); btn.disabled = true;
      tistek('gonderi/' + grDetay.g.id + '/yorum', 'POST', { metin }).then((r) => { btn.disabled = false; if (!r.ok) { toast(r.j.hata || 'Gönderilemedi.'); return; } const id = grDetay.g.id; grDetay = null; grYorum = null; render(); setTimeout(() => { if (grDetay && grDetay.id === id) window.scrollTo(0, document.documentElement.scrollHeight); }, 600); });
      return;
    }
    if (f.dataset.form === 'pg-paylas') {
      const t = pgTaslak; if (!t || t.yuk) return; t.metin = String(v.metin || '').trim(); t.yuk = true; render();
      tistek('gonderi', 'POST', { tur: 'program', metin: t.metin, gorunur: t.gor, sabit: !!t.sabit, veri: { program: t.pr } }).then((r) => {
        t.yuk = false; if (!r.ok) { toast(r.j.hata || 'Paylaşılamadı.'); render(); return; }
        olay('program_paylas'); pgTaslak = null; sos.kesfet = null; sos.akis = null; sos.yeniGn = Date.now(); sos.yeniGnId = null; if (hesap) delete kisiOnbellek[hesap.id];
        toast((t.gor === 'herkes' ? 'Paylaşıldı. Keşfet’te herkes görür.' : 'Paylaşıldı. Arkadaşların görür.') + (t.sabit ? ' Profilinde en üstte.' : '')); git('#/g');
      }).catch(() => { t.yuk = false; toast('Bağlantı kurulamadı.'); render(); });
      return;
    }
    if (f.dataset.form === 'gr-yazi') {
      const metin = String(v.metin || '').trim(); if (metin.length < 2) { toast('Bir şey yaz.'); return; }
      const btn = f.querySelector('[type=submit]'); btn.disabled = true;
      tistek('gonderi', 'POST', { tur: 'yazi', metin, gorunur: grYaziGor }).then((r) => { btn.disabled = false; if (!r.ok) { toast(r.j.hata || 'Paylaşılamadı.'); return; } f.reset(); sos.kesfet = null; sos.akis = null; sos.yeniGn = Date.now(); sos.yeniGnId = null; if (hesap) delete kisiOnbellek[hesap.id]; toast(grYaziGor === 'herkes' ? 'Paylaşıldı. Keşfet’te herkes görür.' : 'Paylaşıldı. Arkadaşların görür.'); render(); });
      return;
    }
    if (f.dataset.form === 'tp-cevap') {
      const metin = String(v.metin || '').trim(); if (!metin) return;
      tistek('forum/' + tp.konuId, 'POST', { metin }).then((r) => { if (!r.ok) { toast(r.j.hata || 'Gönderilemedi.'); return; } tp.konu = null; render(); });
      return;
    }
    if (f.dataset.form === 'tp-meydan') {
      const tur = (f.querySelector('[data-grup="mtur"][aria-pressed="true"]') || {}).dataset;
      tistek('meydan', 'POST', { ad: v.ad, tur: tur ? tur.deger : 'antrenman', hedef: v.hedef || 12, gun: v.gun || 30 }).then((r) => { if (!r.ok) { toast(r.j.hata || 'Oluşturulamadı.'); return; } tp.meydanlar = null; toast('Hazır. Kod: ' + r.j.kod); git('#/topluluk/meydan/' + r.j.id); });
      return;
    }
    if (f.dataset.form === 'tp-katil') {
      tistek('meydan/katil', 'POST', { kod: String(v.kod || '').trim() }).then((r) => { if (!r.ok) { toast(r.j.hata || 'Katılınamadı.'); return; } tp.meydanlar = null; toast(r.j.ad + ' meydan okumasına katıldın.'); git('#/topluluk/meydan/' + r.j.id); });
      return;
    }
    if (f.dataset.form === 'tp-mesaj') {
      const metin = String(v.metin || '').trim(); if (!metin) return;
      const ta = f.querySelector('textarea'); if (ta) ta.value = '';
      tistek('mesaj/' + encodeURIComponent(tp.mesajId), 'POST', { metin }).then(async (r) => { if (!r.ok) { if (ta) ta.value = metin; toast(r.j.hata || 'Gönderilemedi.'); return; } const r2 = await tistek('mesaj/' + encodeURIComponent(tp.mesajId)); if (r2.ok) tp.mesaj = r2.j; const a = document.getElementById('kocAkis'); if (a) { a.innerHTML = mesajAkis(); kocKaydir(); } mk.liste = null; });
      return;
    }
    if (f.dataset.form === 'hoca-ol') {
      const hataG = (m) => { const h = document.getElementById('formHata'); if (h) { h.textContent = m; h.hidden = false; h.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
      const g = { tur: v.tur, kademe: v.kademe || '', belgeAd: String(v.belgeAd || '').trim(), brans: String(v.brans || '').trim(), kurum: String(v.kurum || '').trim(), belgeNo: String(v.belgeNo || '').trim(), gorsel: hb.gorsel };
      if (g.tur === 'antrenor' && !g.kademe) return hataG('Antrenörlük belgesinin kademesini seç (en az 2. kademe).');
      if (!g.belgeAd) return hataG('Belgedeki adını soyadını yaz.');
      if (!g.gorsel) return hataG('Belgenin fotoğrafını ya da e-Devlet çıktısını ekle.');
      const btn = f.querySelector('button[type=submit]'); if (btn) btn.disabled = true;
      istek('hoca-basvuru', 'POST', g).then((r) => {
        if (btn) btn.disabled = false;
        if (!r.ok) return hataG(r.j.hata || 'Gönderilemedi. Bir daha dene.');
        hb.veri = null; hb.gorsel = ''; hb.yeniden = false; toast('Başvurun alındı. Sonucu e-postayla bildireceğiz.'); render(); window.scrollTo(0, 0);
      }).catch(() => { if (btn) btn.disabled = false; hataG('Bağlantı kurulamadı.'); });
      return;
    }
    if (f.dataset.form === 'yon-premium') {
      const gun = (e.submitter && e.submitter.value) || '30'; const kim0 = String(v.eposta || '').trim(); if (!kim0) { toast('E-posta ya da kullanıcı adı yaz.'); return; }
      istek('yonetim/premium', 'POST', { eposta: kim0, gun: +gun, neden: v.neden || '' }).then((r) => { toast(r.ok ? (r.j.ad || 'Hesap') + ' Premium’da · ' + (r.j.bitis ? premiumTarih(r.j.bitis) + ' tarihine kadar' : 'süresiz') + '.' : (r.j.hata || 'Olmadı. Bir daha dene.')); if (r.ok) { yon.veri = null; yon.sekme = 'premium'; render(); } });
      return;
    }
    if (f.dataset.form === 'yon-hoca') { istek('yonetim/rol', 'POST', { eposta: String(v.eposta || '').trim(), rol: 'koc' }).then((r) => { toast(r.ok ? 'Artık hoca.' : (r.j.hata || 'Olmadı. Bir daha dene.')); if (r.ok) { yon.veri = null; render(); } }); return; }
    if (f.dataset.form === 'takviye') {
      const ad = String(v.ad || '').trim().replace(/[<>]/g, '').slice(0, 40); if (!ad) { toast('Takviyenin adını yaz.'); return; }
      const mk = String(v.miktar || '').trim().replace(/[^\d.,]/g, '').slice(0, 8); const doz = mk ? mk + ' ' + (TK_BIRIM.indexOf(v.birim) >= 0 ? v.birim : 'g') : '';
      if (v.id) { const x = (S.takviye || []).find((t) => t.id === v.id); if (x) { x.ad = ad; x.doz = doz; x.zaman = v.zaman || ''; } tkDuzen = null; kaydet(true); render(); toast(ad + ' güncellendi.'); return; }
      S.takviye = (S.takviye || []).concat([{ id: kimlik(), ad, doz, zaman: v.zaman || '' }]); kaydet(true); render(); toast(ad + ' eklendi.'); return;
    }
    if (f.dataset.form === 'su') {
      let x = oku(v.miktar); if (!x || x <= 0) { toast('Miktarı yaz: 1,5 (litre) ya da 330 (ml).'); return; }
      const ml = Math.round(x <= 10 ? x * 1000 : x); const g = gun(); g.su = Math.max(0, (g.su || 0) + Math.min(ml, 5000)); olay('su'); kaydet(); render(); toast(sayi(ml) + ' ml su eklendi.'); return;
    }
    if (f.dataset.form === 'demo') {
      const g0 = { eposta: String(v.eposta || '').trim(), sifre: String(v.sifre || ''), ad: String(v.ad || '').trim(), sifirla: v._tus === 'sifirla', sil: v._tus === 'sil' };
      istek('yonetim/demo', 'POST', g0).then((r) => { if (!r.ok) { toast(r.j.hata || 'Kaydedilemedi.'); return; } toast(r.j.silindi ? 'Demo hesap silindi.' : r.j.sifirlandi ? 'Demo verisi sıfırlandı; ilk girişte örnek verilerle dolar.' : r.j.yeni ? 'Demo hesap açıldı.' : 'Demo hesabın şifresi güncellendi.'); yon.veri = null; render(); }).catch(() => toast('Bağlantı kurulamadı.'));
      return;
    }
    if (f.dataset.form === 'kadi') {
      istek('kullanici-adi', 'POST', { ad: String(v.ad || '').trim() }).then((r) => {
        if (!r.ok) { toast(r.j.hata || 'Kaydedilemedi.'); return; }
        hesap.kadi = r.j.kadi; toast('Kullanıcı adın @' + r.j.kadi + '.'); render();
      }).catch(() => toast('Bağlantı kurulamadı.'));
      return;
    }
    if (f.dataset.form === 'paylas-bul') {
      const kadi = String(v.kime || '').trim().replace(/^@/, '');
      if (kadi.length < 3) { toast('Kullanıcı adını yaz.'); return; }
      tistek('kisi?ad=' + encodeURIComponent(kadi)).then((r) => {
        if (!r.ok) { toast(r.j.hata || 'Bulunamadı.'); return; }
        if (r.j.ben) { toast('Bu senin kullanıcı adın.'); return; }
        paylasOnay = { kadi: r.j.kadi, ad: r.j.ad, not: String(v.not || '').trim().slice(0, 200) }; render();
      }).catch(() => toast('Bağlantı kurulamadı.'));
      return;
    }
    if (f.dataset.form === 'hoca-baglan') {
      if (!v.riza) { toast('Hocanın verilerini görebilmesi için onay kutusunu işaretle.'); return; }
      histek('baglan', 'POST', { kod: String(v.kod || '').trim().toUpperCase(), riza: true }).then((r) => {
        if (!r.ok) { toast(r.j.hata || 'Bağlanılamadı.'); return; }
        toast('Hocan ' + r.j.hoca.ad + ' ile bağlandın.'); hocaYukle();
      }).catch(() => toast('Bağlantı kurulamadı.'));
      return;
    }
    if (f.dataset.form === 'bekleme') return beklemeGonder(v);
    if (f.dataset.form === 'hesap-sil') return hesapSil(v);
    if (f.dataset.form === 'sifre-degistir' || f.dataset.form === 'eposta-degistir') return hesapDegis(f.dataset.form, v);
    if (f.dataset.form === 'ara') { if (aramaQ.trim().length >= 2) { markaAra(aramaQ); fsAra(aramaQ); } return; }
    if (f.dataset.form === 'barkod') return barkodBul(String(v.kod || '').replace(/\D/g, ''));
    if (f.dataset.form === 'olcu') {
      const o = { tarih: tarihKey() }; let n = 0;
      OLCU.forEach((x) => { if (v[x[0]] == null) return; const d = oku(v[x[0]]); if (d > 0 && d < (x[0] === 'yag' ? 70 : 250)) { o[x[0]] = d; n++; } });
      const okg = v.olcu_kilo != null && String(v.olcu_kilo).trim() ? oku(v.olcu_kilo) : null;
      if (okg != null && !(okg >= 30 && okg <= 250)) { toast('Kilonu 30–250 kg arasında gir.'); return; }
      if (okg != null) { const kk = tarihKey(); S.kilo = (S.kilo || []).filter((x) => x.tarih !== kk).concat({ tarih: kk, kg: okg }); S.profil.kilo = okg; sgKiloYaz(okg); if (!n) { kaydet(true); toast('Tartın kaydedildi.'); render(); return; } }
      if (!n) { toast('En az bir ölçü gir.'); return; }
      const once = (S.olcu || []).find((x) => x.tarih === o.tarih);
      S.olcu = (S.olcu || []).filter((x) => x.tarih !== o.tarih).concat(Object.assign({}, once || {}, o));
      kaydet(true); toast('Ölçülerin kaydedildi.'); render(); return;
    }
    if (f.dataset.form === 'kilo') {
      const kg = oku(v.kg); if (!(kg >= 30 && kg <= 250)) { toast('Kilonu 30–250 kg arasında gir.'); return; }
      const k = tarihKey(); S.kilo = S.kilo.filter((x) => x.tarih !== k).concat({ tarih: k, kg }); S.profil.kilo = kg; tartiAcik = false; kaydet(true); sgKiloYaz(kg); toast('Tartın kaydedildi.'); render(); return;
    }
    if (f.dataset.form === 'elle') {
      const hata = document.getElementById('elleHata');
      const ad = String(v.ad || '').trim(); const k = oku(v.k);
      if (!ad || !(k >= 0)) { hata.textContent = 'Ad ve kalori gerekli.'; hata.hidden = false; return; }
      gun().ogun.push({ id: kimlik(), ad: ad.slice(0, 60), g: oku(v.g) || 0, k, p: oku(v.p) || 0, kh: oku(v.kh) || 0, y: oku(v.y) || 0, ogun: ogunTuru(), saat: saat(), kaynak: 'elle' });
      if (v.kaydet) {
        const g = oku(v.g) > 0 ? oku(v.g) : 100; const c = 100 / g; const r1 = (x) => Math.round((oku(x) || 0) * c * 10) / 10;
        S.urunlerim = [{ ad: ad.slice(0, 60), k: Math.round(k * c), p: r1(v.p), kh: r1(v.kh), y: r1(v.y), g, birim: oku(v.g) > 0 ? '1 porsiyon' : '100 g', ozel: true }].concat((S.urunlerim || []).filter((x) => x.ad !== ad.slice(0, 60))).slice(0, 60);
      }
      olay('ogun_elle'); nkAnOgun([{ ad }], ogunTuru());
      kaydet(true); toast(ad + ' eklendi.'); git('#/beslenme');
    }
  });

  async function beklemeGonder(v) {
    const hataEl = document.getElementById('formHata'); const btn = document.getElementById('formBtn');
    const eposta = String(v.eposta || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) { hataEl.textContent = 'Geçerli bir e-posta adresi yaz.'; hataEl.hidden = false; return; }
    btn.disabled = true;
    try {
      const r = await istek('bekleme', 'POST', { ad: v.ad, eposta, hedef: beklemeHedef, kaynak: v.kaynak });
      if (!r.ok) { btn.disabled = false; hataEl.textContent = r.j.hata || 'Kaydedilemedi. Tekrar dene.'; hataEl.hidden = false; return; }
      beklemeSonuc = r.j.durum || 'bekliyor'; beklemeSira = r.j.sira ? { sira: r.j.sira, toplam: r.j.toplam } : null; render();
    } catch (e) { btn.disabled = false; hataEl.textContent = 'Bağlantı kurulamadı. İnternetini kontrol et.'; hataEl.hidden = false; }
  }
  async function gorusGonder(v) {
    const hataEl = document.getElementById('formHata'); const btn = document.getElementById('formBtn');
    const metin = String(v.metin || '').trim();
    if (metin.length < 3) { hataEl.textContent = 'Birkaç kelime yaz.'; hataEl.hidden = false; return; }
    btn.disabled = true;
    try {
      const r = await istek('gorus', 'POST', { tur: gorusTur, metin, ekran: sonRota || '' });
      if (!r.ok) { btn.disabled = false; hataEl.textContent = r.j.hata || 'Gönderilemedi. Tekrar dene.'; hataEl.hidden = false; return; }
      gorusTur = 'oneri'; toast('Teşekkürler, mesajın bize ulaştı.'); git('#/profil');
    } catch (e) { btn.disabled = false; hataEl.textContent = 'Bağlantı kurulamadı. İnternetini kontrol et.'; hataEl.hidden = false; }
  }
  async function hesapSil(v) {
    const hataEl = document.getElementById('formHata'); const btn = document.getElementById('formBtn');
    if (!v.sifre) { hataEl.textContent = 'Şifreni yaz.'; hataEl.hidden = false; return; }
    btn.disabled = true; btn.textContent = 'Siliniyor…';
    try {
      const r = await istek('sil', 'POST', Object.assign({ sifre: String(v.sifre) }, silNeden ? { neden: silNeden } : {}));
      if (!r.ok) { btn.disabled = false; btn.textContent = 'Kalıcı sil'; hataEl.textContent = r.j.hata || 'Silinemedi. Tekrar dene.'; hataEl.hidden = false; return; }
      hesap = null; silAcik = false; S = bos(); try { localStorage.removeItem(ANAHTAR); localStorage.removeItem(GKEY); G = null; localStorage.removeItem(FS_KEY); fsOn = null; localStorage.removeItem(KM_KEY); localStorage.removeItem('comeback:kamera-ayar'); localStorage.removeItem(SG_KEY); SGV = null; indexedDB.deleteDatabase('comeback-foto'); } catch (e) { /* yok */ } fotoListe = null; fotoUrl = {};
      silNeden = ''; git('#/veda');
    } catch (e) { btn.disabled = false; btn.textContent = 'Kalıcı sil'; hataEl.textContent = 'Bağlantı kurulamadı.'; hataEl.hidden = false; }
  }

  async function hesapDegis(tur, v) {
    const hataEl = document.getElementById('formHata'); const btn = document.getElementById('formBtn');
    const goster = (m) => { hataEl.textContent = m; hataEl.hidden = false; };
    hataEl.hidden = true;
    let govdeV;
    if (tur === 'sifre-degistir') {
      const eski = String(v.eski || ''), yeni = String(v.yeni || '');
      if (!eski) return goster('Mevcut şifreni yaz.');
      if (yeni.length < 8) return goster('Yeni şifre en az 8 karakter olmalı.');
      if (yeni !== String(v.yeni2 || '')) return goster('İki yeni şifre aynı değil.');
      if (yeni === eski) return goster('Yeni şifre eskisiyle aynı olamaz.');
      govdeV = { eski, yeni };
    } else {
      const eposta = String(v.eposta || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) return goster('Geçerli bir e-posta adresi yaz.');
      if (!v.sifre) return goster('Onay için şifreni yaz.');
      govdeV = { eposta, sifre: String(v.sifre) };
    }
    const eskiYazi = btn.innerHTML; btn.disabled = true; btn.textContent = tur === 'sifre-degistir' ? 'Değiştiriliyor…' : 'Gönderiliyor…'; btn.classList.add('isliyor');
    try {
      const r = await istek(tur, 'POST', govdeV);
      if (!r.ok) { btn.disabled = false; btn.innerHTML = eskiYazi; btn.classList.remove('isliyor'); return goster(r.j.hata || 'Olmadı. Tekrar dene.'); }
      if (tur === 'sifre-degistir') { hesapForm = ''; const sY = window.scrollY; render(); window.scrollTo(0, sY); toast('Şifren değişti.'); }
      else { hfMesaj = r.j.mesaj || 'Onay bağlantısı gönderildi.'; const sY = window.scrollY; render(); window.scrollTo(0, sY); }
    } catch (e) { btn.disabled = false; btn.innerHTML = eskiYazi; btn.classList.remove('isliyor'); goster('Bağlantı kurulamadı. İnternetini kontrol et.'); }
  }
  async function hesapFormu(tur, f, v) {
    const hataEl = document.getElementById('formHata'); const btn = document.getElementById('formBtn');
    const goster = (m) => { hataEl.textContent = m; hataEl.hidden = false; };
    hataEl.hidden = true;
    const eposta = String(v.eposta || '').trim(); const sifre = String(v.sifre || '');
    if (tur === 'kayit') {
      if (String(v.ad || '').trim().length < 2) return goster('Adını yaz.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) return goster('Geçerli bir e-posta adresi yaz.');
      if (sifre.length < 8) return goster('Şifre en az 8 karakter olmalı.');
      if (sifre !== String(v.sifre2 || '')) return goster('İki şifre aynı değil. Tekrar yaz.');
      if (!v.yetiskin) return goster('COMEBACK. 18 yaş ve üstü içindir; onay kutusunu işaretle.');
      if (!v.riza) return goster('Kayıtlarının hesabında saklanması için onay kutusunu işaretle.');
      if (!v.saglikRiza) return goster('Sağlık verilerin için açık rıza kutusunu işaretle.');
      if (!v.kosul) return goster('Kullanım koşullarını kabul etmen gerekiyor.');
    } else if (!eposta || !sifre) return goster('E-posta ve şifreni yaz.');
    btn.disabled = true; const eski = btn.innerHTML; btn.textContent = tur === 'kayit' ? 'Hesap oluşturuluyor…' : 'Giriş yapılıyor…'; btn.classList.add('isliyor');
    try {
      const r = await istek(tur, 'POST', tur === 'kayit' ? { ad: v.ad, eposta, sifre, yetiskin: true, riza: true, saglikRiza: true, kosul: true } : { eposta, sifre });
      if (!r.ok && r.j.beta) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); goster(r.j.hata); if (r.j.beta === 'yok') { hataEl.insertAdjacentHTML('beforeend', ' <a href="#/bekleme" style="color:inherit;font-weight:800">Bekleme listesine katıl →</a>'); } return; }
      if (!r.ok) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); return goster(r.j.hata || 'Bir sorun oluştu. Tekrar dene.'); }
      hesap = r.j.kullanici; cevrimdisi = false; paylasimYukle(); delete S.basvuru;
      if (hesap.rol === 'demo') { await veriCek(); if (!S.profil) { demoDoldur(); kaydet(true); } }
      if (tur === 'giris') { const yerel = S.profil; S = yerel ? S : bos(); await veriCek(); }
      else if (S.profil) await senkronGonder();
      toast(tur === 'kayit' ? 'Hesabın hazır. Hoş geldin, ' + hesap.ad + '.' : 'Tekrar hoş geldin, ' + hesap.ad + '.');
      let gk = ''; try { gk = sessionStorage.getItem('cb-grup-kod') || ''; sessionStorage.removeItem('cb-grup-kod'); } catch (e) { /* yok */ }
      git(S.profil ? (gk ? '#/katil/' + gk : '#/') : '#/kurulum');
    } catch (e) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); goster('Bağlantı kurulamadı. İnternetini kontrol et.'); }
  }

  async function basvuruGonder(f, v, p) {
    const hataEl = document.getElementById('kurulumHata'); const btn = document.getElementById('formBtn');
    const goster = (m) => { hataEl.textContent = m; hataEl.hidden = false; hataEl.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
    const eposta = String(v.eposta || '').trim(); const sifre = String(v.sifre || '');
    S.basvuruTaslak = Object.assign({}, p, { eposta });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) return goster('Geçerli bir e-posta adresi yaz.');
    if (sifre.length < 8) return goster('Şifre en az 8 karakter olmalı.');
    if (sifre !== String(v.sifre2 || '')) return goster('İki şifre aynı değil. Tekrar yaz.');
    if (!v.riza) return goster('Kayıtlarının hesabında saklanması için onay kutusunu işaretle.');
    if (!v.saglikRiza) return goster('Sağlık verilerin için açık rıza kutusunu işaretle.');
    if (!v.kosul) return goster('Kullanım koşullarını kabul etmen gerekiyor.');
    if (String(p.ad || '').length < 2) return goster('Adını yaz.');
    const st = Object.assign(bos(), { profil: p, hedef: hedefHesapla(p), program: programOlustur(p), hedefSurum: 2, kilo: [{ tarih: tarihKey(), kg: p.kilo }] });
    st.guncelleme = Date.now();
    btn.disabled = true; const eski = btn.innerHTML; btn.textContent = 'Gönderiliyor…'; btn.classList.add('isliyor');
    try {
      const r = await istek('basvuru', 'POST', { ad: p.ad, eposta, sifre, yetiskin: true, riza: true, saglikRiza: true, kosul: true, kaynak: String(v.kaynak || '').slice(0, 60), json: JSON.stringify(st) });
      if (!r.ok) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); return goster(r.j.hata || 'Bir sorun oluştu. Tekrar dene.'); }
      delete S.basvuruTaslak;
      if (r.j.durum === 'onayli' && r.j.kullanici) {
        S = st; hesap = r.j.kullanici; cevrimdisi = false; kaydet(true); paylasimYukle();
        toast('Hoş geldin, ' + hesap.ad + '.'); git('#/plan'); return;
      }
      S = bos(); S.basvuru = Object.assign({ eposta, zaman: Date.now() }, r.j.sira ? { sira: r.j.sira, toplam: r.j.toplam } : {}); kaydet(true);
      toast('Başvurun alındı.'); git('#/');
    } catch (e) { btn.disabled = false; btn.innerHTML = eski; btn.classList.remove('isliyor'); goster('Bağlantı kurulamadı. İnternetini kontrol et.'); }
  }
  function kurulumKaydet(f, v) {
    const secili = (g) => { const b = f.querySelector('[data-grup="' + g + '"][aria-pressed="true"]'); return b ? b.dataset.deger : null; };
    const p = {
      ad: String(v.ad || '').trim().slice(0, 30), cinsiyet: secili('cinsiyet') || 'e',
      yas: 0, boy: oku(v.boy), kilo: oku(v.kilo), ulke: ULKE.some((x) => x[0] === v.ulke) ? v.ulke : '', sehir: sehirDuz(v.sehir),
      hedef: secili('hedef') || 'kas', spor: secili('spor') || 'fitness', deneyim: secili('deneyim') || 'orta',
      gun: parseInt(document.getElementById('gunSay').textContent, 10),
      sakatlik: Array.from(f.querySelectorAll('[data-grup="sakatlik"][aria-pressed="true"]')).map((b) => b.dataset.deger),
      odak: Array.from(f.querySelectorAll('[data-grup="odak"][aria-pressed="true"]')).map((b) => b.dataset.deger).slice(0, 2),
      ortamlar: Array.from(f.querySelectorAll('[data-grup="ortam"][aria-pressed="true"]')).map((b) => b.dataset.deger), sure: parseInt(secili('sure') || '60', 10), sezon: secili('sezon') || 'disi', saglik: secili('saglik') === 'evet'
    };
    if (p.spor === 'fitness') p.sezon = 'disi';
    if (!p.ortamlar.length) p.ortamlar = ['salon'];
    p.ortam = p.ortamlar[0]; if (p.ortamlar.length < 2) delete p.ortamlar;
    const dG = parseInt(v.dgun, 10), dA = parseInt(v.day, 10), dY = parseInt(v.dyil, 10);
    const dTarih = new Date(dY, dA - 1, dG);
    const dogumOk = dY > 1900 && dA >= 1 && dA <= 12 && dG >= 1 && dTarih.getMonth() === dA - 1 && dTarih.getDate() === dG;
    if (dogumOk) { p.dogum = dY + '-' + String(dA).padStart(2, '0') + '-' + String(dG).padStart(2, '0'); p.yas = yasHesapla(p.dogum); }
    else if (!v.dgun && !v.day && !v.dyil && S.profil && S.profil.yas && f.dataset.mod !== 'basvuru') p.yas = S.profil.yas;
    const hata = document.getElementById('kurulumHata');
    if (!p.yas && !dogumOk) { hata.textContent = (v.dgun || v.day || v.dyil) ? 'Doğum tarihin geçerli değil; gün, ay ve yılı kontrol et.' : 'Doğum tarihini gir: gün, ay ve yıl.'; hata.hidden = false; hata.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    const sorun = !(p.yas >= 18 && p.yas <= 90) ? (p.yas > 0 && p.yas < 18 ? 'COMEBACK. 18 yaş ve üstü içindir.' : 'Yaşını 18–90 arasında gir.') : !v.yetiskin ? '18 yaşından büyük olduğunu onayla.' : !(p.boy >= 120 && p.boy <= 230) ? 'Boyunu santimetre olarak gir (120–230).' : !(p.kilo >= 30 && p.kilo <= 250) ? 'Kilonu 30–250 kg arasında gir.' : '';
    if (sorun) { hata.textContent = sorun; hata.hidden = false; hata.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    if (f.dataset.mod === 'basvuru') return basvuruGonder(f, v, p);
    const yazan = secili('yazan'); const kendim = yazan === 'ben' || yazan === 'anlat'; olay('kurulum'); if (v.tus !== 'kaydet') nkTanisIste();
    if (S.profil) { p.protSeviye = S.profil.protSeviye; p.protG = S.profil.protG; }
    if (v.tus === 'kaydet' && S.program) {
      const eskiGun = S.profil ? S.profil.gun : p.gun;
      S.profil = p; S.hedef = hedefHesapla(p); p.gun = eskiGun;
      const bk = tarihKey(); const kx = S.kilo.find((x) => x.tarih === bk); if (kx) kx.kg = p.kilo; else S.kilo.push({ tarih: bk, kg: p.kilo });
      kaydet(true); toast('Bilgilerin kaydedildi. Günlük hedefin ' + sayi(S.hedef.kcal) + ' kcal.'); git('#/profil'); return;
    }
    const eskiOzel = S.program && S.program.ozel ? S.program : null;
    S.profil = p; S.hedef = hedefHesapla(p);
    const k = tarihKey(); if (!S.kilo.some((x) => x.tarih === k)) S.kilo.push({ tarih: k, kg: p.kilo });
    S.seans = null;
    if (kendim) {
      if (!eskiOzel) S.program = bosOzelProgram(p.gun);
      kaydet(true); ptaslak = null;
      if (yazan === 'anlat' && String(v.anlat || '').trim().length >= 8) { pAnlat = String(v.anlat).trim(); git('#/program'); setTimeout(programKur, 50); return; }
      { const tus = f.querySelector('[type="submit"]') || f; if (window.cbCam && window.cbCam.sweep) window.cbCam.sweep(tus, () => git('#/program')); else git('#/program'); } return; // Batu (7 Aralık): programın hazır; sayfa kobalt dalgayla döner (sweep)
    }
    S.program = programOlustur(p);
    kaydet(true); git('#/plan');
  }

  /* ---------- ağ: ürün araması, barkod, fotoğraf ---------- */
  let markaZaman = null;
  async function markaAra(q) {
    aramaSonuc = { yukleniyor: true }; const kutu = document.getElementById('markaSonuc'); if (kutu) kutu.innerHTML = markaListe();
    try {
      const r = await fetch('/api/comeback/urun?ara=' + encodeURIComponent(q.trim()));
      const j = await r.json();
      aramaSonuc = r.ok ? { urunler: j.urunler || [] } : { hata: j.hata || 'Arama şu an yapılamıyor.' };
    } catch (e) { aramaSonuc = { hata: 'Bağlantı kurulamadı. İnternetini kontrol et.' }; }
    if (q !== aramaQ) return; // bu arada başka bir şey yazıldı
    const k2 = document.getElementById('markaSonuc'); if (k2) k2.innerHTML = markaListe();
  }
  async function barkodBul(kod) {
    const kutu = document.getElementById('barkodSonuc');
    if (kod.length < 8) { kutu.innerHTML = '<div class="t"><span class="hata">Barkod en az 8 haneli olmalı.</span></div>'; return; }
    kutu.innerHTML = '<div class="t"><span class="ik">Aranıyor…</span></div>';
    try {
      const r = await fetch('/api/comeback/urun?barkod=' + kod);
      const j = await r.json();
      if (!r.ok || !j.urun) { kutu.innerHTML = '<div class="t"><span class="hata">' + esc(j.hata || 'Bu barkodla ürün bulunamadı.') + '</span><a class="metin-btn" href="#/ekle/elle">Elle ekle</a></div>'; return; }
      barkodDurdur();
      taslak = Object.assign({}, j.urun, { secilenG: j.urun.g || 100, kaynak: 'off', donus: '#/ekle/barkod' }); git('#/porsiyon');
    } catch (e) { kutu.innerHTML = '<div class="t"><span class="hata">Bağlantı kurulamadı.</span></div>'; }
  }
  let barkodAkis = null, barkodIz = null;
  // Okuyucu: tarayıcıda yerleşik BarcodeDetector varsa o (Android Chrome), yoksa kendi sunucumuzdaki ZXing (iPhone Safari dahil)
  let okuyucuSoz = null;
  function okuyucuYukle() {
    if (okuyucuSoz) return okuyucuSoz;
    const formatlar = ['ean_13', 'ean_8', 'upc_a', 'upc_e'];
    okuyucuSoz = (async () => {
      if ('BarcodeDetector' in window) {
        try { const d = await window.BarcodeDetector.getSupportedFormats(); if (d.indexOf('ean_13') >= 0) return new window.BarcodeDetector({ formats: formatlar }); } catch (e) { /* yedeğe geç */ }
      }
      await new Promise((ok, red) => { const sc = document.createElement('script'); sc.src = '/comeback/vendor/barkod.js?v=1'; sc.onload = ok; sc.onerror = red; document.head.appendChild(sc); });
      return new window.CB_BARKOD({ formats: formatlar });
    })();
    okuyucuSoz.catch(() => { okuyucuSoz = null; });
    return okuyucuSoz;
  }
  // EAN/UPC kontrol hanesi: yanlış okumaları ele
  function kodGecerli(k) {
    if (!/^\d{8}$|^\d{12,13}$/.test(k)) return false;
    const d = k.split('').map(Number); const kontrol = d.pop(); let t = 0;
    d.reverse().forEach((x, i) => { t += x * (i % 2 === 0 ? 3 : 1); });
    return (10 - (t % 10)) % 10 === kontrol;
  }
  async function barkodBaslat() {
    const durum = document.getElementById('barkodDurum'); const video = document.getElementById('barkodVideo');
    const alan = document.getElementById('barkodAlan');
    if (barkodAkis) return;
    durum.textContent = 'Kamera açılıyor…';
    try {
      const [algila, akis] = await Promise.all([okuyucuYukle(), navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 } }, audio: false
      })]);
      barkodAkis = akis; barkodIz = akis.getVideoTracks()[0];
      // Sürekli odak ve (varsa) hafif yakınlaştırma: küçük barkodlar netleşir
      try {
        const yet = barkodIz.getCapabilities ? barkodIz.getCapabilities() : {}; const ileri = {};
        if (yet.focusMode && yet.focusMode.indexOf('continuous') >= 0) ileri.focusMode = 'continuous';
        if (yet.zoom && yet.zoom.max >= 1.5) ileri.zoom = Math.min(2, yet.zoom.max);
        if (Object.keys(ileri).length) await barkodIz.applyConstraints({ advanced: [ileri] });
        if (yet.torch) { const f = document.getElementById('barkodFener'); if (f) f.hidden = false; }
      } catch (e) { /* desteklenmiyor */ }
      video.srcObject = akis; await video.play();
      alan.classList.add('tariyor'); durum.textContent = 'Barkodu çerçevenin içine getir';
      // Yalnızca ortadaki şeridi oku: daha hızlı ve daha az yanlış okuma
      const tuval = document.createElement('canvas'); const cx = tuval.getContext('2d', { willReadFrequently: true });
      let son = '', ayni = 0, deneme = 0;
      const dongu = async () => {
        if (!barkodAkis) return;
        const vw = video.videoWidth, vh = video.videoHeight;
        if (vw) {
          deneme++;
          // Her 3 karede bir tüm kareyi, diğerlerinde ortadaki şeridi tara
          const tam = deneme % 3 === 0;
          const sw = tam ? vw : Math.round(vw * 0.8), sh = tam ? vh : Math.round(vh * 0.45);
          const sx = Math.round((vw - sw) / 2), sy = Math.round((vh - sh) / 2);
          const olcek = Math.min(1, 1280 / sw);
          tuval.width = Math.round(sw * olcek); tuval.height = Math.round(sh * olcek);
          cx.drawImage(video, sx, sy, sw, sh, 0, 0, tuval.width, tuval.height);
          try {
            const k = (await algila.detect(tuval)).map((x) => String(x.rawValue).replace(/\D/g, '')).find(kodGecerli);
            if (k) {
              // Aynı kodu iki kez üst üste görünce kabul et (yerleşik okuyucuda tek okuma yeter)
              ayni = k === son ? ayni + 1 : 1; son = k;
              if (ayni >= (algila instanceof (window.BarcodeDetector || Object) ? 1 : 2)) {
                if (navigator.vibrate) navigator.vibrate(40);
                alan.classList.add('bulundu'); durum.textContent = 'Bulundu: ' + k;
                const g = document.querySelector('[data-form=barkod] input[name=kod]'); if (g) g.value = k;
                barkodDurdur(); return barkodBul(k);
              }
            }
          } catch (e) { /* kare atla */ }
          if (deneme === 40) durum.textContent = 'Biraz uzaklaştır, ışığa çevir ya da numarayı yaz';
        }
        setTimeout(dongu, 90);
      };
      dongu();
    } catch (e) {
      durum.textContent = e && e.name === 'NotAllowedError' ? 'Kameraya izin verilmedi. Numarayı yazabilirsin.' : 'Kamera açılamadı. Numarayı yazabilirsin.';
      barkodDurdur();
    }
  }
  async function fenerDegistir(el) {
    if (!barkodIz) return;
    const acik = el.getAttribute('aria-pressed') !== 'true';
    try { await barkodIz.applyConstraints({ advanced: [{ torch: acik }] }); el.setAttribute('aria-pressed', String(acik)); } catch (e) { el.hidden = true; }
  }
  function barkodDurdur() {
    if (barkodAkis) { barkodAkis.getTracks().forEach((t) => t.stop()); barkodAkis = null; barkodIz = null; }
    const a = document.getElementById('barkodAlan'); if (a) a.classList.remove('tariyor');
  }

  async function kucult(file) {
    const img = await createImageBitmap(file);
    const s = Math.min(1, 1280 / Math.max(img.width, img.height)); // 1280 px: porsiyon ve ayrıntı için yeterli netlik
    const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  }
  let fotoNot = '';
  /* fotoğraf sonucu veri tabanına bağlanır: yapay zekâ gramı tahmin eder, besin değeri doğrulanmış 100 g değerinden gelir.
     Ad (Türkçe ya da İngilizce) veri tabanındaki bir yemekle sözcük sözcük örtüşürse kalori ve makrolar oradan hesaplanır;
     iki değer çok farklıysa (sos, yağ gibi görünmeyen kalori olabilir) ortalaması alınır. */
  // iki sözcük aynı kökten mi: salata/salatası, kızarmış/kızartması (en az 5 harf ortak baş)
  function benzer(a, b) { if (a === b) return true; const n = Math.min(a.length, b.length); if (n < 4) return false; let i = 0; while (i < n && a[i] === b[i]) i++; return i >= Math.min(5, n); }
  function veriyeBagla(x) {
    const kel = (t) => normal(t || '').split(/\s+/).filter((w) => w.length >= 3);
    const aranan = [kel(x.ad), kel(x.en)].filter((l) => l.length);
    if (!aranan.length || !D.YEMEK) return x;
    let en = null; let enP = 0;
    D.YEMEK.forEach((y) => {
      const adK = kel(y.ad); const tumK = kel(yAra(y));
      aranan.forEach((l) => {
        const kapsar = l.filter((w) => tumK.some((t) => benzer(w, t))).length / l.length;
        const geri = adK.filter((w) => l.some((v) => benzer(v, w))).length / Math.max(1, adK.length);
        const p = kapsar * 0.6 + geri * 0.4;
        if (p > enP) { enP = p; en = y; }
      });
    });
    if (!en || enP < 0.85) return x;
    const o = x.g / 100; const v = { k: en.k * o, p: en.p * o, kh: en.kh * o, y: en.y * o };
    const fark = x.k ? Math.abs(v.k - x.k) / Math.max(v.k, x.k) : 0;
    const kar = fark > 0.45 ? 0.5 : 1;
    ['k', 'p', 'kh', 'y'].forEach((m) => { x[m] = Math.round((v[m] * kar + x[m] * (1 - kar)) * 10) / 10; });
    x.veri = en.ad; if (x.emin === 'dusuk' && kar === 1) x.emin = 'orta';
    return x;
  }
  // bekleme: ne yapıldığı adım adım görünür (yanıt tek istekte gelir; 3. adım birkaç saniye sonra başlar)
  let fotoBas = 0; let fotoAdimZaman = 0;
  function fotoAdimlar() {
    const n = Date.now() - fotoBas > 3500 ? 2 : 1;
    const ad = [['Fotoğraf yüklendi', 'Fotoğraf yüklendi'], ['Yemekler tanınıyor', 'Yemekler tanındı'], ['Kalori ve makrolar hesaplanıyor', 'Kalori ve makrolar hesaplanacak']];
    return '<div class="t foto-adim" role="status" aria-live="polite"><b class="fa-bas">Fotoğraf okunuyor<span class="nokta">.</span></b><ol>' +
      ad.map((x, i) => '<li class="' + (i < n ? 'ok' : i === n ? 'su' : '') + '"><i aria-hidden="true"></i><span>' + (i === 0 ? x[0] : i < n ? x[1] : i === n ? x[0] : x[1]) + '</span></li>').join('') + '</ol>' +
      '<span class="fa-cubuk" aria-hidden="true">' + ad.map((x, i) => '<i class="' + (i <= n ? 'dolu' : '') + '"></i>').join('') + '</span>' +
      '<a class="metin-btn kucuk-metin" href="#/ekle/elle" style="align-self:flex-start">Elle gir</a></div>';
  }
  async function fotoAnaliz(file, eskiResim) {
    let resim = eskiResim;
    if (!resim) { try { resim = await kucult(file); } catch (e) { toast('Bu fotoğraf açılamadı. Başka bir fotoğraf dene.'); return; } }
    fotoBas = Date.now(); clearTimeout(fotoAdimZaman); fotoAdimZaman = setTimeout(() => { if (fotoSonuc && /inceleniyor/.test(fotoSonuc.durum) && /^#\/ekle/.test(location.hash)) { const sY = window.scrollY; render(); window.scrollTo(0, sY); } }, 3600);
    fotoSonuc = { resim, durum: 'Tabağın inceleniyor…' }; render();
    try {
      const r = await fetch('/api/comeback/foto', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ resim, not: fotoNot.trim().slice(0, 300) }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { fotoSonuc.durum = j.hata || 'Analiz şu an yapılamıyor.'; render(); return; }
      if (!j.kalemler || !j.kalemler.length) { fotoSonuc.durum = 'Tabakta yemek bulamadık. Daha yakından çekmeyi dene.'; render(); return; }
      fotoSonuc.kalemler = j.kalemler.map((x) => veriyeBagla({ emin: x.emin || 'orta', soru: String(x.soru || '').slice(0, 90), ad: String(x.ad || 'Yemek').slice(0, 50), en: String(x.en || ''), pisirme: x.pisirme || '', g: Math.max(1, +x.g || 100), k: Math.max(0, +x.k || 0), p: Math.max(0, +x.p || 0), kh: Math.max(0, +x.kh || 0), y: Math.max(0, +x.y || 0) }));
      fotoSonuc.durum = fotoSonuc.kalemler.length + ' yemek bulundu';
      render();
    } catch (e) { fotoSonuc.durum = 'Bağlantı kurulamadı.'; render(); }
  }

  app.innerHTML = '<header class="ust"><span class="logo">COMEBACK<i>.</i></span></header>';
  acilisCiz();
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.getElementById('kapanis')) EYLEM['kapanis-kapat'](); });
  gocEt();
  // ana ekran simgesine basılı tutunca çıkan kısayollar
  function kisayolIsle() {
    let k = ''; try { k = new URLSearchParams(location.search).get('k') || ''; } catch (e) { /* yok */ }
    if (!k) return; try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* yok */ }
    if (!S.profil) return;
    if (k === 'basla') git('#/antrenman');
    else if (k === 'ogun') git('#/ekle/foto');
    else if (k === 'su') { git('#/beslenme'); setTimeout(() => { if (EYLEM.su) EYLEM.su({ dataset: { ml: '250' } }); toast('Bir bardak su eklendi.'); }, 400); }
  }
  hesapYukle().then(render, render).then(kisayolIsle).then(() => { if (sgBagli()) sgEsitle(false); });
  // cam katmanı (7 Aralık, Liquid Glass UI, MIT; bkz. cam/OKU.md): alt çubuk merceği, büyük düğmeler, kaydırarak bitir. İlk çizimden sonra yüklenir.
  window.cbCam = { bitir() { if (!S.seans) return false; bitirOnay = true; EYLEM.bitir(); return !S.seans; }, bitirOlur() { return !!S.seans && Object.keys(S.seans.setler || {}).some((h) => (S.seans.setler[h] || []).some((x) => x.ok && !x.atla && x.tur !== 'isinma')); } };
  setTimeout(() => { const kok = location.href.split('#')[0].replace(/[^/]*$/, ''); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = kok + 'cam/cam.css?v=14'; document.head.appendChild(l); import(kok + 'cam/cam.js?v=14').then((m) => m.basla()).catch(() => {}); }, 60);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && sgBagli()) sgEsitle(false); });
})();
