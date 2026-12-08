# cam/ — Liquid Glass katmanı (7 Aralık 2026)

Batu: "liquid glass'a bayıldım, ordan ekleyebileceğimiz her şeyi ekleyelim."

- Kaynak: Liquid Glass UI, MIT, Bilal Abdullah Gürşen — https://github.com/bilalgursen/liquid-glass. Bileşen dosyaları birebir kopyalandı; lisans metni LICENSE-liquid-glass.txt. Tek değişiklik: engine.ts'teki `surfaceColorOf` yarı saydam zeminleri üst üste bindiriyor (gece kartlarında cam açık çıkıyordu). Yama `kaynak/yamalar/engine-surfaceColorOf.patch`; kiti yeniden kurarken `git apply` ile uygula.
- Uygulama React'sız olduğu için kit, küçük bir köprüyle (cam.tsx) tek dosyaya derlendi: React 19 + @ui-sdk + kit → cam.js (yaklaşık 140 KB gzip), Tailwind v4 çıktısı → cam.css (preflight yok; uygulamanın stillerine dokunmaz).
- Köprü uygulamanın kendi öğelerini yerinde giydirir; data-act tıklamaları aynen çalışır:
  - Alt çubuk: sekmelerin altında kitin sürgülü cam merceği (GlassLens).
  - `.buyuk-btn`: renkli cam düğme (GlassButton, rengi düğmenin kendi arka planı).
  - Antrenmanı bitir: kaydırarak onayla (GlassSlideToConfirm); app.js `window.cbCam.bitir()`.
- Yükleme: app.js sonunda, ilk çizimden sonra; WebGL2 yoksa kit sade CSS'e düşer.
- Derleme kaynağı oturum dışında tutulmuyor: cam.tsx ve vite ayarı bu klasördeki `kaynak/` altında.
- Sonraki eklemeler (aynı gün, cam.js?v=9):
  - kg / tekrar seçici: antrenmanda kilo ya da tekrar kutusuna basılı tut (430 ms) → üstünde cam sayı şeridi (kg: 40 üstünde 2,5, altında 1,25 adım; tekrar: 1). Sayıya dokununca mercek kayar, değer yazılır ve kaydedilir. Titreşim yok. Kısa dokunuş eskisi gibi klavyeyi açar.
  - Popover: takviye kutusunun başlığında "Hatırlat" → cam açılır pencerede takviye hatırlatıcısı anahtarı ve sabah/öğle/akşam saatleri (`data-cam-pop="şablon-id"` + `<template>`). Cam yoksa düğme Ayarlar › Hatırlatıcılar'a gider. Anahtar, render olmadan da güncellenir (aria-pressed gözlemcisi).
  - Arama: Takviyeler'de "Takviye ara"; hızlı ekle hapları yerinde süzülür, listede yoksa yazılan adla eklenir. Tüm arama kutuları (yemek, hareket, kullanıcı adı, takviye) cam arka planlı.
  - Input: `.mini` alanlar ve `.giris` kitin buzlu alan görünümünde (CSS; React'a çevrilmedi, uygulamanın dinleyicileri aynen).
  - Accordion: tüm `<details>` kutuları kitin "tiles" hareketiyle açılır (yayla açılış, içerik bulanıklıktan süzülür); azaltılmış harekette düz.
- 8 Aralık akşam (cam.js?v=14):
  - Set menüsü: antrenmanda alttaki set çipine basılı tut (480 ms) → çipin camı yukarı doğru küçük bir menüye büyür (kitin GlassMenu açılışı, `grow`); seçince ya da dışarı dokununca aynı yoldan geri döner. Satırlar app.js `setMenuIc()`; cam yoksa eski alt sayfa açılır. Kaynak: `kaynak/set-menu.tsx`.
  - Date Reel (kitin GlassDateReel'i, kite 8 Aralık'ta eklendi): Etkinlik aç → "Ne zaman?" makaralı; hatırlatıcı saatleri (Ayarlar › Hatırlatıcılar ve takviye "Hatırlat" penceresi) düğme olur, dokununca altında saat · dakika makarası açılır, değer 1,2 sn sonra tek sefer kaydedilir.
  - `[data-glass-popup]{border:0}`: Tailwind preflight olmadığı için tarayıcının [popover] çerçevesi açılan camların etrafında siyah çizgi çiziyordu.
  - Makaraların görünmez input'ları için kapsamlı sıfırlama (`.cam-reel input`, `.cam-saat-panel input`): uygulamanın katmansız `input{color:inherit}` kuralı kitin katmanlı sınıflarını eziyordu.
  - Kayan sayılar: beslenme özetinde sekme değişince rakamlar yerinde yeni değere döner (kitin Tabs örneğindeki gibi). NumberFlow, MIT, Maxwell Barvian — https://github.com/barvian/number-flow (`number-flow` paketi, vanilla öğe). app.js `[data-cam-sayi data-v data-sonek]` yazar; cam onu `<number-flow>` yapar ve data-v değişince günceller.
