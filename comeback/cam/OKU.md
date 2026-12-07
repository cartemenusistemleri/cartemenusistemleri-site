# cam/ — Liquid Glass katmanı (7 Aralık 2026)

Batu: "liquid glass'a bayıldım, ordan ekleyebileceğimiz her şeyi ekleyelim."

- Kaynak: Liquid Glass UI, MIT, Bilal Abdullah Gürşen — https://github.com/bilalgursen/liquid-glass. Bileşen dosyaları birebir kopyalandı (motor ve gölgelendirici değiştirilmedi); lisans metni LICENSE-liquid-glass.txt.
- Uygulama React'sız olduğu için kit, küçük bir köprüyle (cam.tsx) tek dosyaya derlendi: React 19 + @ui-sdk + kit → cam.js (yaklaşık 140 KB gzip), Tailwind v4 çıktısı → cam.css (preflight yok; uygulamanın stillerine dokunmaz).
- Köprü uygulamanın kendi öğelerini yerinde giydirir; data-act tıklamaları aynen çalışır:
  - Alt çubuk: sekmelerin altında kitin sürgülü cam merceği (GlassLens).
  - `.buyuk-btn`: renkli cam düğme (GlassButton, rengi düğmenin kendi arka planı).
  - Antrenmanı bitir: kaydırarak onayla (GlassSlideToConfirm); app.js `window.cbCam.bitir()`.
- Yükleme: app.js sonunda, ilk çizimden sonra; WebGL2 yoksa kit sade CSS'e düşer.
- Derleme kaynağı oturum dışında tutulmuyor: cam.tsx ve vite ayarı bu klasördeki `kaynak/` altında.
