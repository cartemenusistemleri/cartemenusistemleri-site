/* COMEBACK. tanıtım sitesi: tur (tek telefon, değişen ekranlar), söz, noktalar, sorular, bekleme listesi. Kütüphane yok. */
(() => {
  'use strict';
  const d = document; const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, k) => (k || d).querySelector(s); const $$ = (s, k) => Array.from((k || d).querySelectorAll(s));
  const sinir = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---- söz: kaydırdıkça kelimeler yanar ---- */
  const soz = $('.soz-metin'); const kelimeler = soz ? $$('.k', soz) : [];
  if (soz && !az) soz.classList.add('hazir');
  function sozGuncelle(vh) {
    if (!soz || az) return; const r = soz.getBoundingClientRect();
    const p = sinir((vh * 0.86 - r.top) / (r.height + vh * 0.3), 0, 1); const n = Math.round(p * kelimeler.length * 1.04);
    for (let i = 0; i < kelimeler.length; i++) kelimeler[i].classList.toggle('yan', i < n);
  }

  /* ---- tur ---- */
  const tur = $('.tur'); const adimlar = tur ? $$('.tur-liste li', tur) : []; const ekranlar = tur ? $$('.tur-sahne .tel-ekran img', tur) : []; const turTel = tur ? $('.tur-sahne .tel', tur) : null;
  let aktif = -1;
  function turSec(i, ic) {
    if (i !== aktif) {
      aktif = i;
      adimlar.forEach((li, k) => { li.classList.toggle('aktif', k === i); const b = $('button', li); if (b) b.setAttribute('aria-expanded', String(k === i)); });
      ekranlar.forEach((im, k) => im.classList.toggle('aktif', k === i));
      if (turTel && ekranlar[i]) turTel.dataset.ton = ekranlar[i].dataset.ton || 'acik';
      tur.dataset.adim = String(i);
    }
    adimlar.forEach((li, k) => li.style.setProperty('--p', k === i ? ic.toFixed(3) : '0'));
  }
  function turGuncelle(vh) {
    if (!tur || !adimlar.length) return; const r = tur.getBoundingClientRect(); const yol = r.height - vh;
    if (yol <= 0) { turSec(0, 0); return; }
    const f = sinir(-r.top / yol, 0, 0.9999) * adimlar.length; turSec(Math.floor(f), f - Math.floor(f));
  }
  adimlar.forEach((li, i) => { const b = $('button', li); if (!b) return; b.addEventListener('click', () => {
    const yol = tur.offsetHeight - innerHeight; if (yol <= 0) return;
    scrollTo({ top: tur.offsetTop + yol * (i + 0.45) / adimlar.length, behavior: az ? 'auto' : 'smooth' });
  }); });

  /* ---- üst çubuk: gölge ve bulunduğun bölüm ---- */
  const ust = $('.ust'); const baglar = $$('.ust-bag a[href^="#"]'); const hedefler = baglar.map((a) => d.getElementById(a.getAttribute('href').slice(1)));
  function ustGuncelle(vh) {
    if (ust) ust.classList.toggle('kaydi', scrollY > 24);
    let su = -1; hedefler.forEach((h, i) => { if (h && h.getBoundingClientRect().top <= vh * 0.42) su = i; });
    baglar.forEach((a, i) => { if (i === su) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }

  /* ---- giriş: kaydırırken telefonlar arasında hafif derinlik ---- */
  const gTel = $$('.giris-tel .tel'); const genis = matchMedia('(min-width: 901px)');
  function girisGuncelle(vh) {
    if (az || !gTel.length) return; const y = genis.matches ? Math.min(scrollY, vh * 1.2) : 0;
    gTel.forEach((e) => { e.style.translate = y ? '0 ' + (-(y * (e.classList.contains('a') ? 0.05 : 0.11))).toFixed(1) + 'px' : ''; });
  }

  let bekliyor = false;
  function kare() { bekliyor = false; const vh = innerHeight; girisGuncelle(vh); sozGuncelle(vh); turGuncelle(vh); ustGuncelle(vh); }
  function iste() { if (!bekliyor) { bekliyor = true; requestAnimationFrame(kare); } }
  addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste, { passive: true }); kare();

  /* ---- bir kez: görünce ---- */
  const birKez = $$('.yil, .sohbet, .grind-tel');
  if ('IntersectionObserver' in window && !az) {
    const g = new IntersectionObserver((kayit) => kayit.forEach((k) => { if (k.isIntersecting) { k.target.classList.add('gorundu'); g.unobserve(k.target); } }), { threshold: 0.3, rootMargin: '0px 0px -6% 0px' });
    birKez.forEach((e) => g.observe(e));
  } else birKez.forEach((e) => e.classList.add('gorundu'));

  /* ---- sorular ---- */
  $$('.sss button').forEach((b) => {
    const cvp = d.getElementById(b.getAttribute('aria-controls')); if (!cvp) return; cvp.setAttribute('aria-hidden', 'true');
    b.addEventListener('click', () => { const ac = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(ac)); cvp.classList.toggle('acik', ac); cvp.setAttribute('aria-hidden', String(!ac)); });
  });

  /* ---- bekleme listesi ---- */
  $$('.liste').forEach((kap) => {
    const f = $('form', kap), giris = $('input', kap), durum = $('.liste-durum', kap); if (!f || !giris || !durum) return; const m = f.dataset;
    const yaz = (metin, hata) => { durum.textContent = metin; durum.classList.toggle('hata', !!hata); };
    giris.addEventListener('input', () => { if (durum.classList.contains('hata')) yaz('', false); });
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); if (f.classList.contains('bekliyor')) return;
      const v = giris.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { yaz(m.gecersiz, true); giris.focus(); return; }
      f.classList.add('bekliyor'); yaz('', false);
      try {
        const gonder = (uc) => fetch(uc, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ eposta: v, kaynak: m.kaynak }) });
        const jsonMu = (x) => (x.headers.get('content-type') || '').indexOf('application/json') >= 0;
        let r = null; try { r = await gonder(m.uc); } catch (err) { r = null; }
        // Site uygulamanın sunucusundan ayrı bir yerde duruyorsa bu adreste uç yoktur (yanıt JSON değildir): asıl sunucuya gönder
        if ((!r || !jsonMu(r)) && location.hostname !== 'cartemenusistemleri.com.tr' && m.uc.charAt(0) === '/') r = await gonder('https://cartemenusistemleri.com.tr' + m.uc);
        const j = await r.json().catch(() => ({}));
        if (r.ok && j && j.ok) { $$('.liste').forEach((k) => { k.classList.add('tamam'); const s = $('.liste-durum', k); s.classList.remove('hata'); s.textContent = j.sira ? m.tamamSira.replace('{n}', j.sira) : m.tamam; }); }
        else yaz(r.status === 429 ? m.cok : (r.status === 400 ? m.gecersiz : m.hata), true);
      } catch (err) { yaz(m.hata, true); }
      f.classList.remove('bekliyor');
    });
  });
})();
