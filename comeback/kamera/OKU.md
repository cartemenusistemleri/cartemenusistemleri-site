# kamera/ — tekrar sayma denemesi

- `sayac.js` — COMEBACK.'in kendi kodu: açı, eşik + histerezis ile tekrar sayma, çizgi figür, model yükleme (önce GPU, olmazsa CPU).
- `vision_bundle.mjs`, `vision_wasm_internal.js`, `vision_wasm_internal.wasm` — Google `@mediapipe/tasks-vision` 1.3.0 (npm, Apache-2.0, `LICENSE-mediapipe.txt`).
  **Tek değişiklik:** kütüphane dakikada bir `odml.pa.googleapis.com/v1/log` adresine kullanım kaydı (protobuf: süreler, görev türü) gönderiyordu; `Sh` sınıfı kapatıldı, adres `about:blank` yapıldı. Kütüphane güncellenirse bu değişiklik yeniden yapılmalı ve tarayıcıda ağ istekleri kontrol edilmeli.
- `pose_landmarker_lite.task` — MediaPipe Pose Landmarker Lite (float16). SHA-256 `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`; storage.googleapis.com'a erişim olmadığı için iki ayrı npm paketinden (pose-landmarker-react-native 0.1.0, @yosefsabag/mediapipe-pose 0.5.3) alındı, ikisi bayt bayt aynı.
- Görüntü telefonda işlenir; kare kaydedilmez, saklanmaz, gönderilmez. Dosyalar uygulamanın içinde, internetten indirilmez.
