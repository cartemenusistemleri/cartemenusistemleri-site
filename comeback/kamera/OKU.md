# kamera/ — kamerayla tekrar sayma

- `sayac.js` — COMEBACK.'in kendi kodu:
  - `KURAL`: 17 sayma kuralı (squat, lunge, deadlift/RDL, köprü, şınav, dips, omuz pres, göğüs pres, curl, iki triceps, lateral raise, barfiks/pulldown, row, bacak kaldırma, pull-apart, step-up). Her kural tek bir ölçü (eklem açısı ya da oran) + üç eşik: `yukari` (başlangıç), `yarim` (yarım tekrar uyarısı), `asagi` (tam tekrar).
  - `HARITA` + `kameraBilgi(id, tip)`: kütüphanedeki her hareket → kural ve durum (`iyi`, `dene`, `sure`, `yok` + neden; `iki`: iki taraf arka arkaya).
  - `Sayac`: durum makinesi (bekle → ust → iniyor → alt → ust = 1 tekrar), sağ-sol ayrı sayım, karşıdan görüşte dikey kısalma oranı, şınavda "gövde dik değil" koşulu, omuz preste "el omuzun üstünde" koşulu.
  - `ciz`: çizgi figür · `modelYukle`: önce GPU, olmazsa CPU.
  - Sınamalar depoda değil: çalışma ortamında `birim.mjs` (39 yapay hareket sınaması), `odak-test.mjs` (eller serbest akışı uçtan uca), `liste.mjs` (hareket listesi belgesini üretir).
- `vision_bundle.js`, `vision_wasm_internal.js`, `vision_wasm_internal.wasm` — Google `@mediapipe/tasks-vision` 1.3.0 (npm, Apache-2.0, `LICENSE-mediapipe.txt`).
  **Tek değişiklik:** kütüphane dakikada bir `odml.pa.googleapis.com/v1/log` adresine kullanım kaydı (protobuf: süreler, görev türü) gönderiyordu; `Sh` sınıfı kapatıldı, adres `about:blank` yapıldı. Kütüphane güncellenirse bu değişiklik yeniden yapılmalı ve tarayıcıda ağ istekleri kontrol edilmeli.
- `pose_landmarker_lite.task` — MediaPipe Pose Landmarker Lite (float16). SHA-256 `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`; storage.googleapis.com'a erişim olmadığı için iki ayrı npm paketinden (pose-landmarker-react-native 0.1.0, @yosefsabag/mediapipe-pose 0.5.3) alındı, ikisi bayt bayt aynı.
- Görüntü telefonda işlenir; kare kaydedilmez, saklanmaz, gönderilmez. Dosyalar uygulamanın içinde, internetten indirilmez.

## İkinci tur kuralları (5 Aralık 2026, sayac.js ?v=5)

17 kurala 19 kural eklendi (toplam 36): makineler (`bacakIt`, `bacakBuk`, `bacakUzat`, `dizAc`, `dizKapa`), kablolar (`kolIndir`, `kapanma`, `karin`, `bacakAc`), yatarak (`pullover`, `yatarakEl`), küçük hareketler (`silkme`: omuz–burun mesafesi, `topuk`: kalçanın birkaç santim yükselişi), dönme (`donus`: ellerin sağa sola gidişi, `yukaridanAsagi`: elin yüksekliği, `disRot`, `disRotYan`), yerde (`kalcaUzat`) ve `amut` (görüntü modele 180° çevrilerek verilir; `cevir`).
Harita: 202 hareketten 36 rahat, 117 denenecek, 37 süreli, 12 okunamaz. İkinci tur kurallarının hiçbiri gerçek kamerayla denenmedi; eşikler yapay noktalarla sınandı (`.github/comeback-test/kamera-birim.mjs`, 69 sınama).

## Üçüncü tur (7 Aralık 2026, sayac.js ?v=6)

- **Hassas model:** `pose_landmarker_full.task` (Pose Landmarker Full, float16; SHA-256 `4eaa5eb7a98365221087693fcc286334cf0858e2eb6e15b506aa4a7ecdcec4ad`). Lite ile aynı yoldan alındı: storage.googleapis.com kapalı; üç npm paketinde (vision-camera-pose-landmarks-plugin 0.1.0, pose-landmarker-react-native 0.1.0, @yosefsabag/mediapipe-pose 0.5.3) içindeki iki tflite dosyası bayt bayt aynı. `modelYukle(kok, 'hassas' | 'hizli')`. Uygulamada "Doğruluk: Otomatik" önce hassası dener; kare başına ortalama 70 ms'yi geçerse hızlıya geçer ve bunu hatırlar (`kmAyar().yavas`).
- **Sıçrama süzgeci:** bir karede 50 dereceden büyük atlama bir kare bekletilir; sonraki kare de oradaysa kabul edilir (gerçek hızlı hareket), değilse atılır (modelin bir karelik hatası). Ortanca süzgeç denendi, hızlı tekrarlarda dibi kırptığı için bırakıldı.
- **Kişisel derinlik:** aynı derinlikte (±10°) iki yarım tekrar arka arkaya gelirse ve açıklığın en az %60'ı yapılıp dip yarım ile tam eşiğin ortasından derindeyse, o derinlik bu kişi için yeterli sayılır; o iki tekrar da sayılır (`o.ogrendi`, uygulama "Derinliğini öğrendim." der). Sayfa açık kaldıkça kural ve taraf başına saklanır (`OGREN`, `ogrenSifirla()`).
