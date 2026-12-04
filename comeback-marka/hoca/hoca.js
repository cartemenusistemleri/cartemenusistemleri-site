/* COMEBACK. — hoca paneli (web). Yalnız hoca (rol koc) ya da yönetici görür; veriler uygulamanın kendi hoca ve mesaj uçlarından gelir.
   Bölümler: Öğrenciler · Öğrenci (Özet, Program, Antrenmanlar, Mesaj) · Davet kodu.
   Uygulamadaki hoca ekranının yerine geçmez; aynı uçları kullanır. Program düzenleme uygulamada; buradan hocanın kendi programı gönderilir. */
(function () {
  'use strict';
  const H = '/api/comeback/hesap/'; const HO = '/api/comeback/hoca/'; const T = '/api/comeback/topluluk/';
  const kok = document.getElementById('panel');
  const AD = window.CB_HAREKET_AD || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const gunTarih = (z) => (z ? new Date(z).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) : '');
  const saatTarih = (z) => (z ? new Date(z).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
  const sayi = (n) => Number(n || 0).toLocaleString('tr-TR');
  const kg = (n) => (n ? String(Math.round(n * 10) / 10).replace('.', ',') + ' kg' : '');
  const HEDEF = { kas: 'Kas', yag: 'Yağ yakımı', guc: 'Güç', kondisyon: 'Kondisyon' };
  const DENEYIM = { yeni: 'Yeni başlayan', orta: 'Orta', ileri: 'İleri' };
  const HAFTA = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const GERI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  let toastZ;
  function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.hidden = false; clearTimeout(toastZ); toastZ = setTimeout(() => { t.hidden = true; }, 2600); }
  async function iste(yol, yontem, veri) {
    const r = await fetch(yol, { method: yontem || 'GET', credentials: 'same-origin', headers: veri ? { 'content-type': 'application/json' } : {}, body: veri ? JSON.stringify(veri) : undefined });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok, durum: r.status, j };
  }

  const V = { ben: null, liste: null, kod: undefined, ogr: {}, mesaj: {}, benim: undefined, sekme: 'ozet', onay: '', yukleniyor: false };
  const rota = () => { const h = (location.hash || '#ogrenciler').slice(1).split('/'); return h[0] === 'ogrenci' && h[1] ? { ad: 'ogrenci', id: h[1] } : { ad: h[0] === 'kod' ? 'kod' : 'ogrenciler' }; };

  /* ---------- giriş ---------- */
  function girisCiz(m) {
    kok.innerHTML = '<div class="giris"><form class="kart" id="girisForm" novalidate><div class="logo">COMEBACK<span class="nokta">.</span><small>Hoca paneli</small></div>' +
      (m ? '<p class="hata-m" role="alert">' + esc(m) + '</p>' : '') +
      '<div class="form"><label>E-posta<input type="email" name="eposta" autocomplete="username" required></label><label>Şifre<input type="password" name="sifre" autocomplete="current-password" required></label>' +
      '<button class="btn ana" type="submit" style="min-height:44px;justify-content:center">Giriş yap</button></div>' +
      '<p class="ik">Uygulamadaki hoca hesabınla açılır. Hoca başvurusu uygulamadan yapılır.</p></form></div>';
    document.getElementById('girisForm').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      const r = await iste(H + 'giris', 'POST', { eposta: String(f.get('eposta') || '').trim(), sifre: String(f.get('sifre') || '') });
      if (!r.ok) return girisCiz(r.j.hata || 'Giriş olmadı.');
      if (!hocaMi(r.j.kullanici)) return girisCiz('Bu hesap hoca hesabı değil.');
      V.ben = r.j.kullanici; git();
    });
  }
  const hocaMi = (k) => !!k && (k.rol === 'koc' || k.rol === 'admin');

  /* ---------- veri ---------- */
  async function yukle() {
    const r = rota();
    if (r.ad === 'ogrenciler' && !V.liste) { const x = await iste(HO + 'ogrenciler'); if (x.durum === 401) return 'giris'; V.liste = x.ok ? (x.j.liste || []) : []; if (!x.ok) V.hata = x.j.hata || 'Liste alınamadı.'; }
    if (r.ad === 'kod' && V.kod === undefined) { const x = await iste(HO + 'kod'); if (x.durum === 401) return 'giris'; V.kod = x.ok ? x.j.kod : null; }
    if (r.ad === 'ogrenci') {
      if (!V.ogr[r.id]) { const x = await iste(HO + 'ogrenci/' + encodeURIComponent(r.id)); if (x.durum === 401) return 'giris'; V.ogr[r.id] = x.ok ? x.j : { hata: x.j.hata || 'Öğrenci bulunamadı.' }; }
      if (V.sekme === 'mesaj' && !V.mesaj[r.id]) { const x = await iste(T + 'mesaj/' + encodeURIComponent(r.id)); V.mesaj[r.id] = x.ok ? { liste: x.j.liste || [] } : { liste: [], hata: x.j.hata || 'Mesajlar alınamadı.' }; }
      if (V.sekme === 'program' && V.benim === undefined) { const x = await iste(H + 'veri'); let s = null; try { s = x.ok && x.j.json ? JSON.parse(x.j.json) : null; } catch (e) { s = null; } V.benim = s && s.program && Array.isArray(s.program.gunler) && s.program.gunler.length ? s.program : null; }
    }
    return '';
  }

  /* ---------- çizim ---------- */
  function programCiz(pr) {
    if (!pr || !pr.gunler || !pr.gunler.length) return '<p class="ik">Program yok.</p>';
    return pr.gunler.map((g) => '<div class="ho-gun"><b>' + esc(g.ad || 'Gün') + (HAFTA[g.hafta] ? ' <span class="ik" style="font-weight:400">· ' + HAFTA[g.hafta] + '</span>' : '') + '</b><ol>' +
      (g.hareketler || []).map((h) => '<li>' + esc(AD[h.id] || h.id) + '<span class="num">' + esc(h.set) + ' × ' + esc(h.tekrar || (h.alt && h.ust ? h.alt + '–' + h.ust : '')) + (h.birim && h.birim !== 'tekrar' ? ' ' + esc(h.birim) : '') + '</span></li>').join('') + '</ol></div>').join('');
  }
  function ogrencilerCiz() {
    const l = V.liste || [];
    if (!l.length) return '<div class="ho-kutu"><div class="bos">Henüz öğrencin yok. Davet kodunu paylaş; öğrenci uygulamada Profil → Hocam bölümünden kodu girer.</div></div>';
    return '<div class="ho-kutu">' + l.map((x) => { const sa = x.son_antrenman; return '<a class="ho-satir" href="#ogrenci/' + encodeURIComponent(x.id) + '"><div><b>' + esc(x.ad) + '</b><span>' + esc(HEDEF[x.hedef] || '') + (x.gun ? ' · haftada ' + x.gun + ' gün' : '') + '</span></div>' +
      '<div class="ho-gizle"><b class="num">' + sayi(x.haftalik) + '</b><span>bu hafta antrenman</span></div>' +
      '<div class="ho-gizle"><b>' + (sa ? esc(gunTarih(sa.tarih)) : 'Yok') + '</b><span>' + (sa ? esc(sa.ad || 'son antrenman') : 'son antrenman') + '</span></div>' +
      '<div class="ho-gizle"><b class="num">' + (kg(x.kilo) || 'Yok') + '</b><span>' + esc(x.program || 'program yok') + '</span></div>' + OK + '</a>'; }).join('') + '</div>';
  }
  function ogrenciCiz(id) {
    const d = V.ogr[id] || {}; const geri = '<a class="ho-geri" href="#ogrenciler">' + GERI + 'Öğrenciler</a>';
    if (d.hata) return geri + '<div class="ho-kutu"><div class="bos">' + esc(d.hata) + '</div></div>';
    const o = d.ozet || {}; const p = o.profil || {}; const sek = [['ozet', 'Özet'], ['program', 'Program'], ['antrenman', 'Antrenmanlar'], ['mesaj', 'Mesaj']];
    let govde = '';
    if (V.sekme === 'ozet') {
      const sonKilo = (o.kilo || []).slice(-1)[0]; const ilkKilo = (o.kilo || [])[0];
      const fark = sonKilo && ilkKilo && sonKilo !== ilkKilo ? Math.round((sonKilo.kg - ilkKilo.kg) * 10) / 10 : null;
      const hb = new Date(); hb.setDate(hb.getDate() - ((hb.getDay() + 6) % 7)); const hbk = hb.toISOString().slice(0, 10);
      const buHafta = (o.antrenmanlar || []).filter((a) => a.tarih >= hbk).length;
      govde = '<div class="ho-izgara">' +
        '<div class="ho-olcu"><span>Bu hafta</span><b class="num">' + buHafta + (p.gun ? ' / ' + p.gun : '') + '</b><small>antrenman</small></div>' +
        '<div class="ho-olcu"><span>Kilo</span><b class="num">' + (sonKilo ? kg(sonKilo.kg) : 'Yok') + '</b><small>' + (fark != null ? (fark > 0 ? '+' : '') + String(fark).replace('.', ',') + ' kg, son ' + (o.kilo || []).length + ' ölçüm' : 'tek ölçüm') + '</small></div>' +
        '<div class="ho-olcu"><span>Kalori hedefi</span><b class="num">' + (o.hedef && o.hedef.kcal ? sayi(o.hedef.kcal) : 'Yok') + '</b><small>' + (o.ortKcal14 ? 'son 14 günde ortalama ' + sayi(o.ortKcal14) + ' (' + o.kayitliGun14 + ' gün kayıt)' : 'son 14 günde kayıt yok') + '</small></div>' +
        '<div class="ho-olcu"><span>Protein hedefi</span><b class="num">' + (o.hedef && o.hedef.protein ? sayi(o.hedef.protein) + ' g' : 'Yok') + '</b><small>günlük</small></div></div>' +
        '<section class="ho-bolum"><h2>Profil</h2><p>' + [HEDEF[p.hedef], DENEYIM[p.deneyim] || p.deneyim, p.yas ? p.yas + ' yaş' : '', p.boy ? p.boy + ' cm' : '', p.gun ? 'haftada ' + p.gun + ' gün' : '', p.ortam, p.spor].filter(Boolean).map(esc).join(' · ') + '</p>' +
        (p.sakatlik && p.sakatlik.length ? '<p class="ho-uyari">Bildirdiği hassas bölgeler: ' + p.sakatlik.map(esc).join(', ') + '</p>' : '') + '</section>' +
        (d.bekleyen ? '<section class="ho-bolum"><h2>Gönderdiğin program yanıt bekliyor</h2><p class="ik">' + esc((d.bekleyen.program && d.bekleyen.program.ad) || 'Program') + ' · ' + esc(saatTarih(d.bekleyen.zaman)) + '</p></section>' : '');
    } else if (V.sekme === 'program') {
      const onayda = V.onay === 'gonder:' + id;
      govde = '<section class="ho-bolum"><h2>Öğrencinin programı' + (o.program ? ' · ' + esc(o.program.ad || '') : '') + '</h2>' + programCiz(o.program) + '</section>' +
        '<section class="ho-bolum"><h2>Program gönder</h2>' + (V.benim
          ? '<p>Kendi programın: <b>' + esc(V.benim.ad || 'Programım') + '</b> · ' + V.benim.gunler.length + ' gün. Öğrenci uygulamada görür; kabul ederse programı bununla değişir.</p>' +
            '<textarea class="ho-not" id="hoNot" maxlength="300" placeholder="Not (isteğe bağlı)"></textarea>' +
            '<div class="ho-eylem"><button class="btn ana" data-is="gonder" data-id="' + esc(id) + '">' + (onayda ? 'Evet, gönder' : 'Programımı gönder') + '</button>' + (onayda ? '<button class="btn" data-is="vazgec">Vazgeç</button>' : '') + '</div>'
          : '<p class="ik">Göndermek için önce uygulamada kendi programını hazırla (Antrenman → Program). Burada o program görünür.</p>') + '</section>';
    } else if (V.sekme === 'antrenman') {
      const a = o.antrenmanlar || [];
      govde = '<section class="ho-bolum"><h2>Son antrenmanlar</h2>' + (a.length ? '<table class="ho-tablo"><thead><tr><th>Tarih</th><th>Antrenman</th><th>Set</th><th>Süre</th><th>Hacim</th></tr></thead><tbody>' +
        a.map((x) => '<tr><td class="num">' + esc(gunTarih(x.tarih)) + '</td><td>' + esc(x.ad || '') + '</td><td class="num">' + sayi(x.set) + '</td><td class="num">' + (x.dk ? sayi(x.dk) + ' dk' : '') + '</td><td class="num">' + (x.hacim ? sayi(x.hacim) + ' kg' : '') + '</td></tr>').join('') + '</tbody></table>' : '<p class="ik">Kayıtlı antrenman yok.</p>') + '</section>' +
        (function () { const rk = Object.keys(o.rekor || {}); return rk.length ? '<section class="ho-bolum"><h2>Rekorlar</h2><table class="ho-tablo"><thead><tr><th>Hareket</th><th>Rekor</th><th>Tarih</th></tr></thead><tbody>' + rk.slice(0, 30).map((h) => '<tr><td>' + esc(AD[h] || h) + '</td><td class="num">' + kg(o.rekor[h].kg) + ' × ' + sayi(o.rekor[h].tekrar) + '</td><td class="num">' + esc(gunTarih(o.rekor[h].tarih)) + '</td></tr>').join('') + '</tbody></table></section>' : ''; })();
    } else {
      const m = V.mesaj[id] || { liste: [] };
      govde = '<section class="ho-bolum"><h2>Mesajlar</h2>' + (m.hata ? '<p class="hata-m" role="alert">' + esc(m.hata) + '</p>' : '') +
        '<div class="ho-mesajlar" id="hoMesajlar">' + (m.liste.length ? m.liste.map((x) => '<div class="ho-balon' + (x.ben ? ' ben' : '') + '">' + esc(x.metin) + '<small>' + esc(saatTarih(x.zaman)) + '</small></div>').join('') : '<p class="ik">Henüz mesaj yok.</p>') + '</div>' +
        '<form class="ho-yaz" id="hoYaz"><textarea name="metin" maxlength="2000" rows="2" placeholder="Mesaj yaz" required></textarea><button class="btn ana" type="submit" style="min-height:48px">Gönder</button></form></section>';
    }
    const cikarOnay = V.onay === 'cikar:' + id;
    return geri + '<div class="sekmeler" role="group" aria-label="Öğrenci bölümleri">' + sek.map((s) => '<button data-is="sekme" data-s="' + s[0] + '" aria-pressed="' + (V.sekme === s[0]) + '">' + s[1] + '</button>').join('') + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:12px">' + govde + '</div>' +
      '<div class="ho-eylem" style="margin-top:20px"><button class="btn tehlike" data-is="cikar" data-id="' + esc(id) + '">' + (cikarOnay ? 'Evet, öğrencilerimden çıkar' : 'Öğrencilerimden çıkar') + '</button>' + (cikarOnay ? '<button class="btn" data-is="vazgec">Vazgeç</button><span class="ho-uyari">Öğrencinin kayıtları silinmez; yalnız bağlantı biter.</span>' : '') + '</div>';
  }
  function kodCiz() {
    const yenile = V.onay === 'kod';
    return '<section class="ho-bolum"><h2>Davet kodun</h2>' + (V.kod ? '<div class="ho-kod">' + esc(V.kod) + '</div>' : '<p class="ik">Kod alınamadı.</p>') +
      '<p class="ik">Öğrenci uygulamada Profil → Hocam bölümünden bu kodu girer ve verilerini seninle paylaşmayı onaylar.</p>' +
      '<div class="ho-eylem">' + (V.kod ? '<button class="btn ana" data-is="kopyala">Kopyala</button>' : '') + '<button class="btn" data-is="kod-yenile">' + (yenile ? 'Evet, yeni kod üret' : 'Yeni kod üret') + '</button>' + (yenile ? '<button class="btn" data-is="vazgec">Vazgeç</button><span class="ho-uyari">Eski kod çalışmaz olur. Bağlı öğrencilerin etkilenmez.</span>' : '') + '</div></section>';
  }
  function ciz() {
    const r = rota(); const d = r.ad === 'ogrenci' ? V.ogr[r.id] : null;
    const baslik = r.ad === 'ogrenci' ? ((d && d.ogrenci && d.ogrenci.ad) || 'Öğrenci') : r.ad === 'kod' ? 'Davet kodu' : 'Öğrenciler';
    kok.innerHTML = '<div class="kabuk"><nav class="yan" aria-label="Bölümler"><div class="logo">COMEBACK<span class="nokta">.</span><small>Hoca</small></div>' +
      [['ogrenciler', 'Öğrenciler'], ['kod', 'Davet kodu']].map((x) => '<a href="#' + x[0] + '"' + ((r.ad === x[0] || (r.ad === 'ogrenci' && x[0] === 'ogrenciler')) ? ' aria-current="page"' : '') + '><span>' + x[1] + '</span>' + (x[0] === 'ogrenciler' && V.liste ? '<span class="rozet">' + V.liste.length + '</span>' : '') + '</a>').join('') +
      '<div class="alt"><span>' + esc(V.ben ? V.ben.ad : '') + '</span><button data-is="tema">Gündüz / gece</button><a href="https://cartemenusistemleri.com.tr/comeback/" style="padding:0;color:inherit">Uygulamaya dön</a><button data-is="cikis">Çıkış yap</button></div></nav>' +
      '<main class="icerik"><div class="baslik-satir"><h1>' + esc(baslik) + '<span class="nokta">.</span></h1><button class="btn" data-is="yenile">Yenile</button></div>' +
      (r.ad === 'ogrenci' ? ogrenciCiz(r.id) : r.ad === 'kod' ? kodCiz() : ogrencilerCiz()) + '</main></div>';
    const ml = document.getElementById('hoMesajlar'); if (ml) ml.scrollTop = ml.scrollHeight;
  }
  async function git() {
    if (!V.ben) { const b = await iste(H + 'ben'); if (!b.ok || !b.j.kullanici) return girisCiz(''); if (!hocaMi(b.j.kullanici)) return girisCiz('Bu hesap hoca hesabı değil.'); V.ben = b.j.kullanici; }
    const s = await yukle(); if (s === 'giris') { V.ben = null; return girisCiz('Oturum kapanmış. Yeniden giriş yap.'); }
    ciz();
  }

  /* ---------- olaylar ---------- */
  const IS = {
    sekme: (d) => { V.sekme = d.s; V.onay = ''; git(); },
    vazgec: () => { V.onay = ''; ciz(); },
    yenile: () => { const r = rota(); if (r.ad === 'ogrenciler') V.liste = null; if (r.ad === 'kod') V.kod = undefined; if (r.ad === 'ogrenci') { delete V.ogr[r.id]; delete V.mesaj[r.id]; V.benim = undefined; } git(); },
    tema: () => { const y = document.documentElement.getAttribute('data-tema') === 'gece' ? 'gunduz' : 'gece'; document.documentElement.setAttribute('data-tema', y); try { localStorage.setItem('cbp:tema', y); } catch (e) { /* yok */ } },
    cikis: async () => { await iste(H + 'cikis', 'POST', {}); V.ben = null; V.liste = null; V.ogr = {}; V.mesaj = {}; V.benim = undefined; V.kod = undefined; girisCiz(''); },
    kopyala: async () => { try { await navigator.clipboard.writeText(V.kod || ''); toast('Kod kopyalandı.'); } catch (e) { toast('Kopyalanamadı. Kodu elle seç.'); } },
    'kod-yenile': async () => { if (V.onay !== 'kod') { V.onay = 'kod'; return ciz(); } V.onay = ''; const x = await iste(HO + 'kod', 'POST', {}); if (x.ok) { V.kod = x.j.kod; toast('Yeni kod hazır.'); } else toast(x.j.hata || 'Kod yenilenemedi.'); ciz(); },
    gonder: async (d) => {
      if (V.onay !== 'gonder:' + d.id) { V.onay = 'gonder:' + d.id; const n = document.getElementById('hoNot'); const yazi = n ? n.value : ''; ciz(); const n2 = document.getElementById('hoNot'); if (n2) n2.value = yazi; return; }
      const n = document.getElementById('hoNot'); V.onay = '';
      const x = await iste(HO + 'ogrenci/' + encodeURIComponent(d.id) + '/program', 'POST', { program: V.benim, not: n ? n.value.trim() : '' });
      if (x.ok) { delete V.ogr[d.id]; toast('Program gönderildi.'); } else toast(x.j.hata || 'Gönderilemedi.');
      git();
    },
    cikar: async (d) => {
      if (V.onay !== 'cikar:' + d.id) { V.onay = 'cikar:' + d.id; return ciz(); }
      V.onay = ''; const x = await iste(HO + 'ogrenci/' + encodeURIComponent(d.id) + '/cikar', 'POST', {});
      if (x.ok) { V.liste = null; delete V.ogr[d.id]; toast('Öğrenci listenden çıkarıldı.'); location.hash = '#ogrenciler'; } else { toast(x.j.hata || 'Çıkarılamadı.'); ciz(); }
    }
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-is]'); if (!b || !V.ben) return; const f = IS[b.dataset.is]; if (f) { e.preventDefault(); f(b.dataset); } });
  document.addEventListener('submit', async (e) => {
    if (e.target.id !== 'hoYaz') return; e.preventDefault();
    const r = rota(); const a = e.target.elements.metin; const metin = a.value.trim(); if (!metin || V.yukleniyor) return;
    V.yukleniyor = true; const x = await iste(T + 'mesaj/' + encodeURIComponent(r.id), 'POST', { metin }); V.yukleniyor = false;
    if (!x.ok) return toast(x.j.hata || 'Gönderilemedi.');
    delete V.mesaj[r.id]; git();
  });
  window.addEventListener('hashchange', () => { V.sekme = 'ozet'; V.onay = ''; git(); window.scrollTo(0, 0); });
  git();
})();
