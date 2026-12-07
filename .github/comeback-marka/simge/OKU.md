# COMEBACK. simgesi (8 Aralık 2026)

Batu'nun kararı: gece zemin (#15151B → #09090C), köşeden kobalt ışık (K3: sağ üstten #2E4BFF %82, sol alttan %18), beyaz COME / BACK., kobalt nokta (#3D5BFF). Cam ve parıltı yok, ışık zeminin içinde.

- Yazı: Schibsted Grotesk 900 (değişken fonttan 900 örneği), HarfBuzz çekirdek aralığı + %1,5 sıkı iz. Nokta fontun noktası değil, tam daire (fontun noktasından %4 büyük), K'dan 0,06 em boşluk, tabana oturur.
- Uygulamada: `comeback/ikon-*.png`, `apple-touch-icon.png`, `favicon-*`, `manifest.webmanifest` bu simge. Eski kobalt simge Ayarlar'da "Kobalt" seçeneği (`manifest-kobalt.webmanifest`).
- iOS (Icon Composer): `ios-katman-1-arka.svg`, `ios-katman-2-yazi.svg`, `ios-katman-3-nokta.svg`; katmanlarda cam kapalı.
- Android uyarlanabilir: `android-arka.svg` (arka plan), `android-uyarlanabilir.svg` (güvenli alanda tam simge); temalı tek renk için yazı ve nokta tek renk.
- Üretici: `uret.py` (fontTools + uharfbuzz; font `comeback-marka/font/sg-latin.woff2` 900'e örneklenir, yol `/tmp/logo/sg900.ttf`).
