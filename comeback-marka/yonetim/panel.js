/* COMEBACK. — yönetim paneli. Yalnızca yönetici (rol admin) görür; veriler uygulamanın kendi yönetim uçlarından gelir.
   Bölümler: Özet · Şikâyetler (24 saat hedefi) · Hoca başvuruları · Kullanıcılar · Bekleme listesi · Görüşler · Hatalar · Yapay zekâ · Demo hesap */
(function () {
  'use strict';
  const H = '/api/comeback/hesap/'; const T = '/api/comeback/topluluk/';
  const kok = document.getElementById('panel');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tarih = (z) => (z ? new Date(z).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—');
  const gunTarih = (z) => (z ? new Date(z).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
  const saat = (z) => (Date.now() - z) / 3600e3;
  const once = (z) => { const s = saat(z); return s < 1 ? Math.max(1, Math.round(s * 60)) + ' dk önce' : s < 48 ? Math.round(s) + ' saat önce' : Math.round(s / 24) + ' gün önce'; };
  const dolar = (n) => (n == null ? '—' : '$' + (n < 1 ? n.toFixed(3) : n.toFixed(2)));
  const sayi = (n) => Number(n || 0).toLocaleString('tr-TR');
  let toastZ;
  function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.hidden = false; clearTimeout(toastZ); toastZ = setTimeout(() => { t.hidden = true; }, 2600); }

  async function iste(yol, yontem, veri) {
    const r = await fetch(yol, { method: yontem || 'GET', credentials: 'same-origin', headers: veri ? { 'content-type': 'application/json' } : {}, body: veri ? JSON.stringify(veri) : undefined });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok, durum: r.status, j };
  }

  const BOLUM = [
    ['ozet', 'Özet'], ['sikayet', 'Şikâyetler'], ['hoca', 'Hoca başvuruları'], ['kullanici', 'Kullanıcılar'],
    ['bekleme', 'Bekleme listesi'], ['gorus', 'Görüşler'], ['hata', 'Hatalar'], ['ai', 'Yapay zekâ'], ['demo', 'Demo hesap']
  ];
  const V = { ben: null, ozet: null, sikayet: null, rapor: null, hoca: null, kullanici: null, bekleme: null, gorus: null, hata: null, ai: null, demo: null, q: '', tara: false, secili: 0, sekme: 'bekliyor' };
  const bolum = () => { const b = (location.hash || '#ozet').slice(1); return BOLUM.some((x) => x[0] === b) ? b : 'ozet'; };

  /* ---------- giriş ---------- */
  function girisCiz(m) {
    kok.innerHTML = '<div class="giris"><form class="kart" id="girisForm" novalidate><div class="logo">COMEBACK<span class="nokta">.</span><small>Yönetim paneli</small></div>' +
      (m ? '<p class="hata-m" role="alert">' + esc(m) + '</p>' : '') +
      '<div class="form"><label>E-posta<input type="email" name="eposta" autocomplete="username" required></label><label>Şifre<input type="password" name="sifre" autocomplete="current-password" required></label>' +
      '<button class="btn ana" type="submit" style="min-height:44px;justify-content:center">Giriş yap</button></div>' +
      '<p class="ik">Yalnızca yönetici hesabıyla açılır.</p></form></div>';
    document.getElementById('girisForm').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      const r = await iste(H + 'giris', 'POST', { eposta: String(f.get('eposta') || '').trim(), sifre: String(f.get('sifre') || '') });
      if (!r.ok) return girisCiz(r.j.hata || 'Giriş olmadı.');
      if (!r.j.kullanici || r.j.kullanici.rol !== 'admin') return girisCiz('Bu hesap yönetici değil.');
      V.ben = r.j.kullanici; basla();
    });
  }

  /* ---------- veri ---------- */
  async function yukle(b, zorla) {
    if (b === 'ozet' && (zorla || !V.ozet)) {
      const [o, sk, rp, ai] = await Promise.all([iste(H + 'yonetim/ozet'), iste(T + 'sikayetler'), iste(T + 'raporlar'), iste(H + 'yonetim/ai')]);
      V.ozet = o.j; V.sikayet = sk.j.liste || []; V.rapor = rp.j.liste || []; V.ai = ai.ok ? ai.j : null;
    }
    if (b === 'sikayet' && (zorla || !V.sikayet || !V.rapor)) {
      const [sk, rp] = await Promise.all([iste(T + 'sikayetler'), iste(T + 'raporlar')]); V.sikayet = sk.j.liste || []; V.rapor = rp.j.liste || [];
    }
    if (b === 'hoca' && (zorla || !V.hoca)) V.hoca = (await iste(H + 'yonetim/hoca-basvurular')).j;
    if (b === 'kullanici' && (zorla || !V.kullanici)) V.kullanici = (await iste(H + 'yonetim/kullanicilar?' + (V.tara ? 'tara=1' : 'q=' + encodeURIComponent(V.q)))).j.liste || [];
    if (b === 'bekleme' && (zorla || !V.bekleme)) V.bekleme = (await iste(H + 'yonetim/bekleme')).j.liste || [];
    if (b === 'gorus' && (zorla || !V.gorus)) V.gorus = (await iste(H + 'yonetim/gorusler')).j.liste || [];
    if (b === 'hata' && (zorla || !V.hata)) V.hata = (await iste(H + 'yonetim/hatalar')).j.liste || [];
    if (b === 'ai' && (zorla || !V.ai)) { const r = await iste(H + 'yonetim/ai'); V.ai = r.ok ? r.j : { hata: r.j.hata || 'Yüklenemedi.' }; }
    if (b === 'demo' && (zorla || !V.demo)) V.demo = (await iste(H + 'yonetim/demo')).j.liste || [];
  }

  /* ---------- şikâyet kuyruğu: içerik şikâyetleri + profil/mesaj raporları, en eski önce ---------- */
  function kuyruk() {
    const a = (V.sikayet || []).map((x) => ({ cesit: 'icerik', zaman: x.ilk || x.son, x }));
    const b = (V.rapor || []).map((x) => ({ cesit: 'rapor', zaman: x.zaman, x }));
    return a.concat(b).sort((p, q) => p.zaman - q.zaman);
  }
  function yasEtiket(z) {
    const s = saat(z);
    return s >= 24 ? '<span class="etiket hata">24 saati geçti · ' + once(z) + '</span>' : s >= 12 ? '<span class="etiket uyari">' + once(z) + ' · ' + Math.max(1, Math.round(24 - s)) + ' saat kaldı</span>' : '<span class="etiket">' + once(z) + '</span>';
  }
  const TUR_AD = { konu: 'Forum konusu', cevap: 'Forum cevabı', gonderi: 'Paylaşım', yorum: 'Yorum' };
  const cezaBtn = (k, ek) => [['uyari', 'Uyar'], ['uzak', '7 gün'], ['kalici', 'Kalıcı']].map((c) => '<button class="btn" data-is="karar" data-k="' + esc(k) + '" data-ceza="' + c[0] + '"' + ek + '>' + c[1] + '</button>').join('');
  function sikayetOge(o, i) {
    const x = o.x; const sec = i === V.secili ? ' secili' : '';
    if (o.cesit === 'icerik') {
      const ek = ' data-tur="' + x.tur + '" data-id="' + x.hedef_id + '"';
      return '<div class="oge' + sec + '" data-i="' + i + '"><div><div class="ust-bilgi"><span class="etiket kobalt">' + (TUR_AD[x.tur] || x.tur) + '</span>' + yasEtiket(o.zaman) + '<span>' + x.adet + ' şikâyet</span>' + (x.sahipAd ? '<span>' + esc(x.sahipAd) + '</span>' : '') + (x.cezaSay ? '<span class="etiket uyari">daha önce ' + x.cezaSay + ' ceza</span>' : '') + (x.gizli ? '<span class="etiket">şu an gizli</span>' : '') + '</div>' +
        '<div class="metin">' + esc(x.metin || '(silinmiş)') + '</div>' + (x.nedenler ? '<div class="ik" style="margin-top:6px">Neden: ' + esc(x.nedenler) + '</div>' : '') + '</div>' +
        '<div class="eylem"><button class="btn ana" data-is="mod" data-gizli="1"' + ek + '>Gizle<kbd>G</kbd></button><button class="btn" data-is="mod" data-gizli="0"' + ek + '>Sorun yok<kbd>S</kbd></button>' + (x.sahip ? cezaBtn(x.sahip, ek) : '') + '</div></div>';
    }
    const kanit = x.tur === 'mesaj' && Array.isArray(x.kanit) ? '<div class="kanit">' + x.kanit.map((m) => '<div class="' + (m.k === 'hedef' ? 'h' : '') + (m.s ? ' s' : '') + '"><b>' + esc(m.k === 'hedef' ? x.hedefAd : x.eden) + '</b> ' + esc(m.m) + '</div>').join('') + '</div>'
      : x.tur === 'profil' && x.kanit ? '<div class="kanit"><div>Kullanıcı adı: <b>' + esc(x.kanit.kadi || '—') + '</b></div><div>İsim: <b>' + esc(x.kanit.ad || '—') + '</b></div><div>Biyografi: ' + esc(x.kanit.bio || '—') + '</div>' + (x.kanit.foto ? '<img src="/api/comeback/topluluk/foto/' + encodeURIComponent(x.hedef) + '?v=' + esc(x.kanit.foto) + '" alt="Profil resmi" style="width:72px;height:72px;border-radius:50%;object-fit:cover;margin-top:6px">' : '') + '</div>' : '';
    const rk = ' data-rapor="' + x.id + '"';
    const duzelt = x.tur === 'profil' ? [['kadi', 'Adı sıfırla'], ['foto', 'Resmi kaldır'], ['bio', 'Biyografiyi sil'], ['ad', 'İsmi gizle']].map((d) => '<button class="btn" data-is="karar" data-k="' + esc(x.hedef) + '" data-duzelt="' + d[0] + '"' + rk + '>' + d[1] + '</button>').join('') : '';
    return '<div class="oge' + sec + '" data-i="' + i + '"><div><div class="ust-bilgi"><span class="etiket kobalt">' + (x.tur === 'mesaj' ? 'Mesaj' : 'Profil') + '</span>' + yasEtiket(o.zaman) + '<span>hedef ' + esc(x.hedefAd) + '</span><span>şikâyet eden ' + esc(x.eden) + '</span>' + (x.cezaSay ? '<span class="etiket uyari">daha önce ' + x.cezaSay + ' ceza</span>' : '') + '</div>' +
      '<div class="metin">Neden: ' + esc(x.neden || '—') + '</div>' + kanit + '</div>' +
      '<div class="eylem"><button class="btn" data-is="karar"' + rk + '>Sorun yok<kbd>S</kbd></button>' + duzelt + cezaBtn(x.hedef, rk) + (x.cezaSay ? '<button class="btn" data-is="ceza-kaldir" data-k="' + esc(x.hedef) + '">Cezayı kaldır</button>' : '') + '</div></div>';
  }

  /* ---------- bölümler ---------- */
  function ozetCiz() {
    const o = V.ozet || {}; const k = kuyruk(); const enEski = k.length ? k[0].zaman : 0; const gec = k.filter((x) => saat(x.zaman) >= 24).length;
    const kutu = (b, n, ek, alt) => '<div class="kart' + (ek ? ' ' + ek : '') + '"><span class="k">' + b + '</span><span class="dev num">' + n + '</span>' + (alt ? '<span class="ik">' + alt + '</span>' : '') + '</div>';
    const ai = V.ai && !V.ai.hata ? V.ai : null;
    const OLAY = { antrenman_bitti: 'Antrenman bitirildi', ogun_foto: 'Fotoğrafla öğün', ogun_barkod: 'Barkodla öğün', ogun_liste: 'Listeden öğün', ogun_elle: 'Elle öğün', koc_mesaj: 'Koç mesajı', program_ozel: 'Kendi programını kaydetti', program_yorum: 'Program yorumu', kurulum: 'Kurulum', su: 'Su', paylas: 'Haftalık kart paylaşımı', program_kur: 'Yapay zekâya program kurdurdu', takviye: 'Takviye', jam: 'Jam', bplan: 'Beslenme programı' };
    return '<div class="izgara">' +
      kutu('Kullanıcı', sayi(o.kullanici), 'kobalt') + kutu('Son 7 gün aktif', sayi(o.aktif)) + kutu('Yeni (7 gün)', sayi(o.yeniKullanici)) + kutu('İkinci hafta dönüşü', o.donusAday ? Math.round(o.donus / o.donusAday * 100) + '%' : '—', '', o.donusAday ? o.donusAday + ' kişiden ' + o.donus : 'Henüz veri yok') +
      '<a class="kart' + (gec ? ' dikkat' : '') + '" href="#sikayet" style="text-decoration:none;color:inherit"><span class="k">Açık şikâyet</span><span class="dev num">' + k.length + '</span><span class="ik">' + (k.length ? (gec ? gec + ' tanesi 24 saati geçti' : 'En eskisi ' + once(enEski)) : 'Kuyruk boş') + '</span></a>' +
      '<a class="kart" href="#hoca" style="text-decoration:none;color:inherit"><span class="k">Hoca başvurusu</span><span class="dev num">' + sayi(o.hocaBasvuru) + '</span><span class="ik">bekliyor</span></a>' +
      '<a class="kart" href="#bekleme" style="text-decoration:none;color:inherit"><span class="k">Beta bekleme</span><span class="dev num">' + sayi(o.bekleyen) + '</span><span class="ik">' + sayi(o.onayli) + ' onaylı</span></a>' +
      '<a class="kart" href="#ai" style="text-decoration:none;color:inherit"><span class="k">Yapay zekâ · bu ay</span><span class="dev num">' + (ai ? dolar(ai.ay.maliyet) : '—') + '</span><span class="ik">' + (ai ? sayi(ai.ay.istek) + ' istek · kişi başı ' + dolar(ai.ortalama) : 'Kayıt yok') + '</span></a>' +
      '<div class="kart genis"><span class="k">Son 7 günde ne kullanıldı</span>' + ((o.olaylar || []).length ? o.olaylar.slice(0, 12).map((x) => '<div class="satir num"><span>' + esc(OLAY[x.olay] || x.olay) + '</span><b>' + sayi(x.adet) + '</b></div>').join('') : '<span class="ik">Henüz kayıt yok.</span>') + '</div>' +
      '<div class="kart genis"><span class="k">Yapay zekâ cevapları · son 30 gün</span>' + ((o.aiOy || []).length ? o.aiOy.map((x) => '<div class="satir num"><span>' + esc(({ koc: 'Koç', yorum: 'Program yorumu', yemek: 'Yemek önerisi', foto: 'Fotoğrafla kalori', kur: 'Program kurma', bplan: 'Beslenme programı' })[x.tur] || x.tur) + '</span><b>' + x.iyi + ' yararlı · ' + x.kotu + ' değil</b></div>').join('') : '<span class="ik">Henüz oy yok.</span>') +
      ((o.aiKotu || []).length ? '<details style="margin-top:6px"><summary class="ik" style="cursor:pointer">Yararlı bulunmayan ya da bildirilen son cevaplar</summary>' + o.aiKotu.map((x) => '<p class="ik" style="margin:6px 0">' + esc(x.tur) + ' · ' + tarih(x.zaman) + ': ' + esc(x.ornek) + '</p>').join('') + '</details>' : '') + '</div>' +
      '<div class="kart tam" style="flex-direction:row;justify-content:space-between;align-items:center"><span><b>Yedek</b><br><span class="ik">Tüm kullanıcı verisi (şifreler hariç), JSON. Veritabanı ayrıca Cloudflare D1 Time Travel ile geriye dönük otomatik geri yüklenebilir (ücretsiz planda 7 gün).</span></span><a class="btn ana" href="/api/comeback/hesap/yonetim/yedek" download>Yedeği indir</a></div>' +
      '</div>';
  }
  function sikayetCiz() {
    const k = kuyruk(); if (V.secili >= k.length) V.secili = Math.max(0, k.length - 1);
    return '<p class="ik" style="margin-bottom:12px">Hedef: her şikâyete 24 saat içinde karar (Apple 1.2). En eski üstte. Klavye: <kbd>J</kbd>/<kbd>K</kbd> gezin, <kbd>G</kbd> gizle, <kbd>S</kbd> sorun yok.</p>' +
      '<div class="liste">' + (k.length ? k.map(sikayetOge).join('') : '<div class="bos">Açık şikâyet yok.</div>') + '</div>';
  }
  const BELGE_AD = { antrenor: 'Antrenörlük belgesi', diploma: 'Spor bilimleri diploması', sertifika: 'Uluslararası sertifika' };
  function hocaCiz() {
    const v = V.hoca || {}; const l = v.liste || []; const bek = l.filter((x) => x.durum === 'bekliyor'); const eski = l.filter((x) => x.durum !== 'bekliyor');
    const s = V.sekme === 'karar' ? 'karar' : V.sekme === 'belgesiz' ? 'belgesiz' : 'bekliyor';
    const sek = '<div class="sekmeler">' + [['bekliyor', 'Bekleyen · ' + bek.length], ['belgesiz', 'Belgesi olmayan hocalar · ' + (v.belgesiz || []).length], ['karar', 'Kararlar · ' + eski.length]].map((x) => '<button data-is="sekme" data-deger="' + x[0] + '" aria-pressed="' + (s === x[0]) + '">' + x[1] + '</button>').join('') + '</div>';
    let g = '';
    if (s === 'bekliyor') g = '<p class="ik" style="margin-bottom:12px">Kural: en az <b>2. kademe (Temel Antrenör)</b> antrenörlük belgesi, spor bilimleri / BESYO diploması ya da tanınmış uluslararası sertifika. Belgedeki ad, hesaptaki adla eşleşmeli. Antrenörlük belgesini e-Devlet\'te <a href="https://www.turkiye.gov.tr/genclik-ve-spor-bakanligi" target="_blank" rel="noopener">Gençlik ve Spor Bakanlığı → Spor Elemanı Sorgulama</a> ile kontrol et. Karardan sonra belge görseli silinir.</p>' +
      '<div class="liste">' + (bek.length ? bek.map((x) => '<div class="oge"><div><div class="ust-bilgi"><span class="etiket kobalt">' + esc(BELGE_AD[x.tur] || x.tur) + '</span>' + (x.kademe ? '<span class="etiket kobalt">' + esc(x.kademe) + '. kademe</span>' : '') + '<span>' + once(x.zaman) + '</span></div>' +
        '<div><b>' + esc(x.ad) + '</b>' + (x.kullanici_adi ? ' · @' + esc(x.kullanici_adi) : '') + ' · ' + esc(x.eposta) + '</div>' +
        '<div class="kanit"><div>Belgedeki ad: <b>' + esc(x.belge_ad || '—') + '</b></div><div>Branş: <b>' + esc(x.brans || '—') + '</b></div><div>' + (x.tur === 'diploma' ? 'Üniversite' : 'Veren kurum') + ': <b>' + esc(x.kurum || '—') + '</b></div>' + (x.belge_no ? '<div>Belge no: <b>' + esc(x.belge_no) + '</b></div>' : '') + '</div>' +
        (x.gorsel_var ? '<img class="belge-gorsel" src="' + H + 'yonetim/hoca-belge/' + x.id + '" alt="Belge görseli" data-is="buyut">' : '') + '</div>' +
        '<div class="eylem" style="flex-direction:column;align-items:stretch;min-width:240px"><button class="btn ana" data-is="hoca-onay" data-id="' + x.id + '">Onayla · hoca yap</button><textarea placeholder="Reddetme nedeni (kullanıcıya gider)" data-neden="' + x.id + '"></textarea><button class="btn tehlike" data-is="hoca-ret" data-id="' + x.id + '">Reddet</button></div></div>').join('') : '<div class="bos">Bekleyen başvuru yok.</div>') + '</div>';
    else if (s === 'belgesiz') g = '<p class="ik" style="margin-bottom:12px">Belge kuralından önce hoca yapılan hesaplar. Son gün <b>' + esc(gunTarih(Date.parse((v.sonGun || '2027-01-01') + 'T00:00:00'))) + '</b>. Uygulamada bu hocalara belge yükleme uyarısı çıkıyor; süre dolunca üyeye çevir.</p>' +
      '<table><thead><tr><th>Hoca</th><th>Öğrenci</th><th>Hesap açılışı</th><th></th></tr></thead><tbody>' + ((v.belgesiz || []).length ? v.belgesiz.map((x) => '<tr><td><b>' + esc(x.ad) + '</b><span class="ik">' + esc(x.eposta) + (x.kullanici_adi ? ' · @' + esc(x.kullanici_adi) : '') + '</span></td><td class="num">' + x.ogrenci + '</td><td>' + gunTarih(x.olusturma) + '</td><td style="text-align:right"><button class="btn tehlike" data-is="rol" data-eposta="' + esc(x.eposta) + '" data-rol="uye">Üyeye çevir</button></td></tr>').join('') : '<tr><td colspan="4" class="bos">Belgesiz hoca yok.</td></tr>') + '</tbody></table>';
    else g = '<table><thead><tr><th>Kişi</th><th>Belge</th><th>Karar</th><th>Tarih</th></tr></thead><tbody>' + (eski.length ? eski.map((x) => '<tr><td><b>' + esc(x.ad) + '</b><span class="ik">' + esc(x.eposta) + '</span></td><td>' + esc(BELGE_AD[x.tur] || x.tur) + (x.kademe ? ' · ' + esc(x.kademe) + '. kademe' : '') + '<span class="ik">' + esc([x.brans, x.kurum].filter(Boolean).join(' · ')) + '</span></td><td>' + (x.durum === 'onayli' ? '<span class="etiket kobalt">Onaylandı</span>' : '<span class="etiket hata">Reddedildi</span>') + (x.neden ? '<span class="ik">' + esc(x.neden) + '</span>' : '') + '</td><td>' + tarih(x.karar_zaman) + '</td></tr>').join('') : '<tr><td colspan="4" class="bos">Henüz karar yok.</td></tr>') + '</tbody></table>';
    return sek + g;
  }
  const ROL_AD = { admin: 'Yönetici', koc: 'Hoca', uye: 'Üye', demo: 'Demo', aday: 'Aday' };
  // kullanıcı satırı: süzgece takılan ad, isim ya da biyografi işaretlenir; her satırdan yazılabilir, uyarılabilir, kısıtlanabilir
  const SORUN_AD = { kadi: 'kullanıcı adı', ad: 'isim', bio: 'biyografi' };
  const AD_NEDEN = 'Kullanıcı adın topluluk kurallarına uymuyor. Yeni bir kullanıcı adı seç.';
  function kullaniciCiz() {
    const l = V.kullanici || [];
    const kb = (x, yazi, ek) => '<button class="btn' + (ek.tehlike ? ' tehlike' : '') + '" data-is="karar" data-k="' + esc(x.id) + '"' + (ek.ceza ? ' data-ceza="' + ek.ceza + '"' : '') + (ek.duzelt ? ' data-duzelt="' + ek.duzelt + '"' : '') + (ek.neden ? ' data-neden="' + esc(ek.neden) + '"' : '') + '>' + yazi + '</button>';
    const eylem = (x) => {
      if (x.rol === 'admin') return '';
      const s = x.sorun || [];
      return '<div class="eylem">' +
        (s.indexOf('kadi') >= 0 ? kb(x, 'Adı sıfırla ve uyar', { duzelt: 'kadi', ceza: 'uyari', neden: AD_NEDEN }) : '') +
        (s.indexOf('ad') >= 0 ? kb(x, 'İsmi gizle ve uyar', { duzelt: 'ad', ceza: 'uyari', neden: 'İsmin topluluk kurallarına uymuyor. Profilinden gerçek adını yaz.' }) : '') +
        (s.indexOf('bio') >= 0 ? kb(x, 'Biyografiyi sil ve uyar', { duzelt: 'bio', ceza: 'uyari', neden: 'Biyografin topluluk kurallarına uymuyor. Yeniden yazabilirsin.' }) : '') +
        kb(x, 'Yaz', { ceza: 'not' }) + kb(x, 'Uyar', { ceza: 'uyari' }) +
        (x.kullanici_adi && s.indexOf('kadi') < 0 ? kb(x, 'Adı sıfırla', { duzelt: 'kadi', ceza: 'uyari', neden: AD_NEDEN }) : '') +
        kb(x, '7 gün', { ceza: 'uzak' }) + kb(x, 'Kalıcı', { ceza: 'kalici', tehlike: true }) +
        (x.kisitli ? '<button class="btn" data-is="ceza-kaldir" data-k="' + esc(x.id) + '">Kısıtlamayı kaldır</button>' : '') +
        (x.rol === 'koc' ? '<button class="btn" data-is="rol" data-eposta="' + esc(x.eposta) + '" data-rol="uye">Hocalığı kaldır</button>' : '') + '</div>';
    };
    const durum = (x) => (x.sorun || []).map((k) => '<span class="etiket hata">Uygunsuz ' + SORUN_AD[k] + '</span>').join(' ') + (x.kisitli ? ' <span class="etiket uyari">Kısıtlı</span>' : '') + (x.sorun && x.sorun.indexOf('bio') >= 0 && x.bio ? '<span class="ik">“' + esc(x.bio) + '”</span>' : '');
    return '<div class="ara-cubuk" style="margin-bottom:12px;flex-wrap:wrap"><form class="ara-cubuk" id="araForm" style="flex:1;min-width:260px;max-width:520px"><input type="search" name="q" placeholder="E-posta, ad ya da kullanıcı adı" value="' + esc(V.q) + '" aria-label="Kullanıcı ara"><button class="btn ana" type="submit" style="min-height:40px">Ara</button></form>' +
      '<button class="btn" data-is="tara" aria-pressed="' + (V.tara ? 'true' : 'false') + '" style="min-height:40px">' + (V.tara ? 'Taramayı kapat' : 'Uygunsuz adları tara') + '</button></div>' +
      (V.tara ? '<p class="ik" style="margin-bottom:12px">Bütün kullanıcıların kullanıcı adı, ismi ve biyografisi süzgeçten geçti. ' + (l.length ? l.length + ' hesap takıldı. Süzgeç yanılabilir; karar senin.' : 'Takılan hesap yok.') + ' “Adı sıfırla ve uyar” kullanıcı adını siler, kişiye nedenini gösterir ve yeni ad seçtirir.</p>' : '') +
      '<table><thead><tr><th>Kullanıcı</th><th>Rol</th><th>Kayıt</th><th>Son eşitleme</th><th>Uyarı ve ceza</th><th>Durum</th><th></th></tr></thead><tbody>' +
      (l.length ? l.map((x) => '<tr><td><b>' + esc(x.ad) + '</b><span class="ik">' + esc(x.eposta) + (x.kullanici_adi ? ' · @' + esc(x.kullanici_adi) : ' · kullanıcı adı yok') + '</span></td><td>' + esc(ROL_AD[x.rol] || x.rol) + (x.rol === 'koc' ? (x.hoca_belge ? ' <span class="etiket kobalt">belgeli</span>' : ' <span class="etiket uyari">belgesiz</span>') : '') + '</td><td>' + gunTarih(x.olusturma) + '</td><td>' + (x.son ? once(x.son) : '—') + '</td><td class="num">' + (x.ceza || 0) + '</td><td>' + (durum(x) || '—') + '</td><td>' + eylem(x) + '</td></tr>').join('') : '<tr><td colspan="7" class="bos">' + (V.tara ? 'Süzgece takılan hesap yok.' : 'Sonuç yok.') + '</td></tr>') + '</tbody></table>';
  }
  const HED = { yag: 'Kilo vermek', kas: 'Kas', guc: 'Güç', spor: 'Spor', donus: 'Geri dönüş' };
  const DUR = { bekliyor: 'Bekliyor', onayli: 'Onaylı', reddedildi: 'Reddedildi' };
  function beklemeCiz() {
    const l = V.bekleme || [];
    return '<table><thead><tr><th>Kişi</th><th>Hedef · kaynak</th><th>Başvuru</th><th>Durum</th><th></th></tr></thead><tbody>' + (l.length ? l.map((x) => '<tr><td><b>' + esc(x.ad || '—') + '</b><span class="ik">' + esc(x.eposta) + '</span></td><td>' + esc([HED[x.hedef] || x.hedef, x.kaynak].filter(Boolean).join(' · ') || '—') + (x.kayitli === 2 ? '<span class="ik">profil hazır, onay bekliyor</span>' : x.kayitli ? '<span class="ik">hesap açtı</span>' : '') + '</td><td>' + tarih(x.zaman) + '</td><td><span class="etiket' + (x.durum === 'onayli' ? ' kobalt' : x.durum === 'reddedildi' ? ' hata' : '') + '">' + DUR[x.durum] + '</span></td><td style="text-align:right;white-space:nowrap">' +
      (x.durum !== 'onayli' ? '<button class="btn ana" data-is="onay" data-eposta="' + esc(x.eposta) + '" data-durum="onayli">Onayla</button> ' : '') + (x.durum === 'bekliyor' ? '<button class="btn" data-is="onay" data-eposta="' + esc(x.eposta) + '" data-durum="reddedildi">Reddet</button>' : '') + '</td></tr>').join('') : '<tr><td colspan="5" class="bos">Henüz başvuru yok.</td></tr>') + '</tbody></table>';
  }
  function gorusCiz() {
    const l = V.gorus || [];
    return '<div class="liste">' + (l.length ? l.map((x) => '<div class="oge"><div><div class="ust-bilgi"><span class="etiket">' + esc(x.tur) + '</span><span>' + esc(x.ad || 'isimsiz') + '</span>' + (x.ekran ? '<span>' + esc(x.ekran) + '</span>' : '') + '<span>' + tarih(x.zaman) + '</span></div><div class="metin">' + esc(x.metin) + '</div></div><div></div></div>').join('') : '<div class="bos">Henüz görüş yok.</div>') + '</div>';
  }
  function hataCiz() {
    const l = V.hata || [];
    return '<table><thead><tr><th>Hata</th><th>Yer</th><th>Adet</th><th>Kişi</th><th>Son</th></tr></thead><tbody>' + (l.length ? l.map((x) => '<tr><td style="word-break:break-word"><b>' + esc(x.mesaj) + '</b><span class="ik">sürüm ' + esc(x.surum) + '</span></td><td style="word-break:break-all">' + esc([x.yer, x.ekran].filter(Boolean).join(' · ')) + '</td><td class="num">' + x.adet + '</td><td class="num">' + x.kisi + '</td><td>' + tarih(x.son) + '</td></tr>').join('') : '<tr><td colspan="5" class="bos">Hata kaydı yok.</td></tr>') + '</tbody></table>';
  }
  const AI_TUR = { sohbet: 'Koç sohbeti', foto: 'Fotoğrafla kalori', kur: 'Program kurma', program: 'Program yorumu', yemek: 'Yemek önerisi', bplan: 'Beslenme programı', blok: 'Blok planlama' };
  function aiCiz() {
    const a = V.ai || {}; if (a.hata) return '<div class="bos">' + esc(a.hata) + '</div>';
    const gunluk = a.gunluk || []; const enCok = Math.max(0.000001, ...gunluk.map((x) => x.maliyet || 0));
    const fiyat = Object.keys(a.fiyat || {}).map((k) => k + ': girdi $' + a.fiyat[k][0] + ' · çıktı $' + a.fiyat[k][1] + ' / milyon jeton').join(' · ');
    return '<div class="izgara">' +
      '<div class="kart kobalt"><span class="k">Bu ay tahmini maliyet</span><span class="dev num">' + dolar((a.ay || {}).maliyet) + '</span><span class="ik" style="color:rgba(255,255,255,.78)">≈ ₺' + Math.round(((a.ay || {}).maliyet || 0) * 49) + ' (1 $ ≈ 49 ₺)</span></div>' +
      '<div class="kart"><span class="k">Bu ay istek</span><span class="dev num">' + sayi((a.ay || {}).istek) + '</span></div>' +
      '<div class="kart"><span class="k">Kullanan kişi</span><span class="dev num">' + sayi(a.kisiSay) + '</span></div>' +
      '<div class="kart"><span class="k">Kişi başı (bu ay)</span><span class="dev num">' + dolar(a.ortalama) + '</span><span class="ik">Premium tavanı ≈ $0,25/ay</span></div>' +
      '<div class="kart tam"><span class="k">Son 30 gün · günlük maliyet</span>' + (gunluk.length ? '<div class="cubuklar">' + gunluk.map((x) => '<div style="height:' + Math.max(2, Math.round((x.maliyet || 0) / enCok * 100)) + '%" data-t="' + esc(x.gun.slice(5)) + ' · ' + dolar(x.maliyet) + ' · ' + x.istek + ' istek"></div>').join('') + '</div>' : '<span class="ik">Henüz kayıt yok. Kayıt 1 Aralık 2026\'dan itibaren tutuluyor.</span>') + '</div>' +
      '<div class="kart genis"><span class="k">Bu ay türe göre</span>' + ((a.tur || []).length ? a.tur.map((x) => '<div class="satir num"><span>' + esc(AI_TUR[x.tur] || x.tur) + '</span><span>' + sayi(x.istek) + ' istek · <b>' + dolar(x.maliyet) + '</b>' + (x.istek ? ' · istek başı ' + dolar(x.maliyet / x.istek) : '') + '</span></div>').join('') : '<span class="ik">Kayıt yok.</span>') + '</div>' +
      '<div class="kart genis"><span class="k">Bu ay en çok kullanan 10 hesap</span>' + ((a.kisi || []).length ? a.kisi.map((x) => '<div class="satir num"><span>' + esc(x.ad) + (x.rol && x.rol !== 'uye' ? ' <span class="etiket">' + esc(ROL_AD[x.rol] || x.rol) + '</span>' : '') + '</span><span>' + sayi(x.istek) + ' istek · <b>' + dolar(x.maliyet) + '</b></span></div>').join('') : '<span class="ik">Kayıt yok.</span>') + '</div>' +
      '</div><p class="ik">' + esc(fiyat) + '. Fiyat değişirse COMEBACK_AI_FIYAT ortam değişkeniyle güncellenir.</p>';
  }
  function demoCiz() {
    const l = V.demo || [];
    return '<p class="ik" style="margin-bottom:12px;max-width:640px">App Store / Google Play incelemesi için. Demo hesap bekleme listesine takılmaz, yapay zekâda kişisel günlük sınır yoktur; ilk girişte örnek verilerle dolar. Şifreyi yalnızca inceleme notlarına yaz.</p>' +
      '<form class="form kart" id="demoForm" style="margin-bottom:12px"><label>E-posta<input type="email" name="eposta" autocomplete="off" placeholder="demo@comeback.com.tr" required></label><label>Görünen ad<input type="text" name="ad" maxlength="40" placeholder="Demo Kullanıcı"></label><label>Şifre · en az 8 karakter<input type="text" name="sifre" autocomplete="new-password"></label>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn ana" type="submit" value="kaydet">Aç / şifreyi güncelle</button><button class="btn" type="submit" value="sifirla">Verisini sıfırla</button><button class="btn tehlike" type="submit" value="sil">Sil</button></div></form>' +
      '<table><thead><tr><th>Demo hesap</th><th>Açılış</th><th>Son kullanım</th></tr></thead><tbody>' + (l.length ? l.map((x) => '<tr><td><b>' + esc(x.ad) + '</b><span class="ik">' + esc(x.eposta) + '</span></td><td>' + gunTarih(x.olusturma) + '</td><td>' + tarih(x.son) + '</td></tr>').join('') : '<tr><td colspan="3" class="bos">Henüz demo hesap yok.</td></tr>') + '</tbody></table>';
  }
  const CIZ = { ozet: ozetCiz, sikayet: sikayetCiz, hoca: hocaCiz, kullanici: kullaniciCiz, bekleme: beklemeCiz, gorus: gorusCiz, hata: hataCiz, ai: aiCiz, demo: demoCiz };

  function rozetler() {
    const o = V.ozet || {}; const k = kuyruk(); const gec = k.some((x) => saat(x.zaman) >= 24);
    return { sikayet: k.length ? '<span class="rozet' + (gec ? ' kirmizi' : '') + '">' + k.length + '</span>' : '', hoca: o.hocaBasvuru ? '<span class="rozet">' + o.hocaBasvuru + '</span>' : '', bekleme: o.bekleyen ? '<span class="rozet gri">' + o.bekleyen + '</span>' : '' };
  }
  function ciz() {
    const b = bolum(); const rz = rozetler(); const ad = (BOLUM.find((x) => x[0] === b) || [])[1];
    kok.innerHTML = '<div class="kabuk"><nav class="yan" aria-label="Bölümler"><div class="logo">COMEBACK<span class="nokta">.</span><small>Yönetim</small></div>' +
      BOLUM.map((x) => '<a href="#' + x[0] + '"' + (x[0] === b ? ' aria-current="page"' : '') + '><span>' + x[1] + '</span>' + (rz[x[0]] || '') + '</a>').join('') +
      '<div class="alt"><span>' + esc(V.ben ? V.ben.ad : '') + '</span><button data-is="tema">Gündüz / gece</button><a href="https://cartemenusistemleri.com.tr/comeback/" style="padding:0;color:inherit">Uygulamaya dön</a><button data-is="cikis">Çıkış yap</button></div></nav>' +
      '<main class="icerik"><div class="baslik-satir"><h1>' + esc(ad) + '<span class="nokta">.</span></h1><button class="btn" data-is="yenile">Yenile<kbd>R</kbd></button></div>' + CIZ[b]() + '</main></div>';
    const sec = kok.querySelector('.oge.secili'); if (sec && b === 'sikayet') sec.scrollIntoView({ block: 'nearest' });
  }
  async function git(zorla) {
    const b = bolum();
    try { await yukle(b, zorla); if (b !== 'ozet' && !V.ozet) yukle('ozet').then(ciz).catch(() => {}); } catch (e) { toast('Bağlantı kurulamadı.'); }
    ciz();
  }

  /* ---------- eylemler ---------- */
  async function sonra(r, m, b) { toast(r.ok ? m : (r.j.hata || 'Olmadı. Bir daha dene.')); if (r.ok) { V.ozet = null; await yukle(b || bolum(), true); await yukle('ozet', true).catch(() => {}); ciz(); } }
  const IS = {
    async mod(d) { await sonra(await iste(T + 'moderasyon', 'POST', { tur: d.tur, id: +d.id, gizli: d.gizli === '1' }), d.gizli === '1' ? 'Gizlendi.' : 'Kapatıldı: sorun yok.'); },
    async karar(d) {
      if (d.ceza === 'kalici' && !confirm('Bu kişi toplulukta kalıcı olarak paylaşım yapamayacak. Emin misin?')) return;
      const neden = d.ceza === 'not' ? (prompt('Kullanıcıya gidecek not (ana sayfasında bir kart olarak görür):', '') || '').trim()
        : d.ceza ? (prompt('Kullanıcının göreceği neden (kısa):', d.neden || 'Topluluk kurallarına aykırı içerik.') || '').trim() : '';
      if (d.ceza && !neden) return;
      if (d.tur && d.id && d.ceza) await iste(T + 'moderasyon', 'POST', { tur: d.tur, id: +d.id, gizli: true });
      await sonra(await iste(T + 'karar', 'POST', { rapor: d.rapor ? +d.rapor : 0, kullanici: d.k || '', duzelt: d.duzelt || '', ceza: d.ceza || '', neden }), d.ceza === 'not' ? 'Not gönderildi.' : d.duzelt && d.ceza ? 'Düzeltildi, uyarı gönderildi.' : d.ceza === 'uyari' ? 'Uyarı gönderildi.' : d.ceza ? 'Kısıtlama verildi.' : 'Kaydedildi.');
    },
    async tara() { V.tara = !V.tara; if (V.tara) V.q = ''; await yukle('kullanici', true); ciz(); },
    async 'ceza-kaldir'(d) { await sonra(await iste(T + 'ceza-kaldir', 'POST', { kullanici: d.k }), 'Ceza kaldırıldı.'); },
    async rol(d) { if (d.rol === 'uye' && !confirm('Hocalığı kaldırılsın mı? Öğrencilerin elindeki programlar kalır.')) return; await sonra(await iste(H + 'yonetim/rol', 'POST', { eposta: d.eposta, rol: d.rol }), 'Güncellendi.'); },
    async onay(d) { await sonra(await iste(H + 'yonetim/onay', 'POST', { eposta: d.eposta, durum: d.durum }), d.durum === 'onayli' ? 'Onaylandı; kişiye e-posta gitti.' : 'Kaydedildi.'); },
    async 'hoca-onay'(d) { if (!confirm('Belgeyi kontrol ettin mi? Kişi doğrulanmış hoca olacak.')) return; await sonra(await iste(H + 'yonetim/hoca-karar', 'POST', { id: +d.id, karar: 'onay' }), 'Onaylandı; kişiye e-posta gitti.'); },
    async 'hoca-ret'(d) { const t = kok.querySelector('textarea[data-neden="' + d.id + '"]'); const neden = t ? t.value.trim() : ''; if (!neden) { toast('Önce reddetme nedenini yaz.'); if (t) t.focus(); return; } await sonra(await iste(H + 'yonetim/hoca-karar', 'POST', { id: +d.id, karar: 'ret', neden }), 'Reddedildi; kişiye e-posta gitti.'); },
    sekme(d) { V.sekme = d.deger; ciz(); },
    buyut(d, el) { el.classList.toggle('buyuk'); },
    yenile() { git(true); },
    tema() { const g = document.documentElement.getAttribute('data-tema') === 'gece' ? '' : 'gece'; if (g) document.documentElement.setAttribute('data-tema', g); else document.documentElement.removeAttribute('data-tema'); try { localStorage.setItem('cbp:tema', g); } catch (e) { /* yok */ } },
    async cikis() { await iste(H + 'cikis', 'POST'); V.ben = null; girisCiz(); }
  };
  kok.addEventListener('click', (e) => {
    const el = e.target.closest('[data-is]'); if (!el) { const o = e.target.closest('.oge[data-i]'); if (o) { V.secili = +o.dataset.i; kok.querySelectorAll('.oge.secili').forEach((x) => x.classList.remove('secili')); o.classList.add('secili'); } return; }
    const f = IS[el.dataset.is]; if (!f) return; e.preventDefault();
    if (el.tagName === 'BUTTON') { el.disabled = true; Promise.resolve(f(el.dataset, el)).finally(() => { el.disabled = false; }); } else f(el.dataset, el);
  });
  kok.addEventListener('submit', async (e) => {
    if (e.target.id === 'araForm') { e.preventDefault(); V.q = String(new FormData(e.target).get('q') || ''); V.tara = false; await yukle('kullanici', true); ciz(); }
    if (e.target.id === 'demoForm') {
      e.preventDefault(); const f = new FormData(e.target); const tus = (e.submitter && e.submitter.value) || 'kaydet';
      const g = { eposta: String(f.get('eposta') || '').trim(), ad: String(f.get('ad') || ''), sifre: String(f.get('sifre') || '') };
      if (tus === 'sil') { if (!confirm('Demo hesap silinsin mi?')) return; g.sil = true; } if (tus === 'sifirla') g.sifirla = true;
      const r = await iste(H + 'yonetim/demo', 'POST', g); await sonra(r, r.j.silindi ? 'Demo hesap silindi.' : r.j.sifirlandi ? 'Demo verisi sıfırlandı.' : r.j.yeni ? 'Demo hesap açıldı.' : 'Şifre güncellendi.', 'demo');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!V.ben || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
    const k = e.key.toLowerCase();
    if (k === 'r') { e.preventDefault(); git(true); return; }
    if (bolum() !== 'sikayet') return;
    const l = kuyruk(); if (!l.length) return;
    if (k === 'j' || k === 'arrowdown') { e.preventDefault(); V.secili = Math.min(l.length - 1, V.secili + 1); ciz(); }
    if (k === 'k' || k === 'arrowup') { e.preventDefault(); V.secili = Math.max(0, V.secili - 1); ciz(); }
    const o = l[V.secili]; if (!o) return;
    if (k === 'g' && o.cesit === 'icerik') IS.mod({ tur: o.x.tur, id: o.x.hedef_id, gizli: '1' });
    if (k === 's') { if (o.cesit === 'icerik') IS.mod({ tur: o.x.tur, id: o.x.hedef_id, gizli: '0' }); else IS.karar({ rapor: String(o.x.id) }); }
  });
  window.addEventListener('hashchange', () => { V.secili = 0; V.sekme = 'bekliyor'; git(false); window.scrollTo(0, 0); });

  async function basla() { await git(false); setInterval(() => { if (document.visibilityState === 'visible') yukle('ozet', true).then(() => { if (bolum() === 'ozet') ciz(); }).catch(() => {}); }, 120000); }
  (async () => {
    const r = await iste(H + 'ben').catch(() => ({ ok: false, j: {} }));
    if (!r.ok || !r.j.kullanici) return girisCiz();
    if (r.j.kullanici.rol !== 'admin') return girisCiz('Bu hesap yönetici değil. Yönetici hesabıyla giriş yap.');
    V.ben = r.j.kullanici; basla();
  })();
})();
