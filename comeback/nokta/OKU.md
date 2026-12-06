# COMEBACK. — canlı Nokta (hareket görseli)

6 Aralık 2026'da uygulamaya bağlandı. Hareket görseli olan her yerde (hareket sayfası, antrenmanda bilgi sayfası, antrenman kartı) Nokta hareketi canlı gösterir.

## Klasör
`2/` — güncel sürüm klasörü (6 Aralık 23:40: Nokta yoldaş eki). `1/` — ilk sürüm (yalnız hareketler), artık yüklenmiyor; silinebilir.

`1/` ve `2/` — sürüm klasörleri. İçindekiler değişince yeni numaralı klasör açılır (`2/`) ve `app.js` içindeki `noktaYukle` yolu güncellenir; önbellekte eski dosya kalmaz.

- `motor.js`, `hareketler.js`: hareket motoru sohbetinin kontrol sayfasındaki sürüm (artifact `21ae97f0…`, sürüm `1796582743-90e6`). Tek fark: `three` içe aktarmaları göreli yola çevrildi (`./three.module.min.js`, `./RoomEnvironment.js`, `./RoundedBoxGeometry.js`).
- `three.module.min.js`, `RoomEnvironment.js`, `RoundedBoxGeometry.js`: three.js 0.170.0 (MIT, `three-LICENSE.txt`).
- `sahne.js`: uygulama yapıştırıcısı. `figure[data-nk]` figürlerini izler; görünene canvas koyar, en çok 3 WebGL sahnesi açık tutar, ekran yeniden çizilince aynı sahneyi yeni figüre taşır, gece temasını (`body.gece`) izler, azaltılmış harekette tek kare çizer, yatay sürüklemeyle çevrilir.

## Güncelleme (motor değişince)
1. Kontrol sayfasından `motor.js` ve `hareketler.js` alınır; `motor.js` başındaki üç içe aktarma yukarıdaki gibi göreli yapılır.
2. `nokta/<yeni numara>/` klasörüne konur (üç.js dosyaları ve `sahne.js` kopyalanır).
3. `app.js` `noktaYukle` içindeki yol yeni numaraya çevrilir; `app.js ?v=`, `sw.js` `cb-vNN` artırılır.

## Şimdilik
- Kıyafet: motorun varsayılanı (sade). Yük kademesi 3. Nokta yoldaş (kıyafet, renk, eşya, ifade) uygulamada yok.
- 3B açılamazsa (WebGL yok) varsa eski fotoğraf görünür, yoksa görsel gizlenir.

## 2/ (6 Aralık 23:40): Nokta yoldaş eki
- `motor.js`: kontrol sayfası sürümü `1796582743-90e6` + yoldaş eki: kıyafet nesnesi (`sec.kiyafet` nesne), Nokta rengi (`sec.ten` yeni tonlar, `sec.kafaRenk`; koyu kafada açık göz), mekân (`sec.mekan`: studyo, salon, ev, park), `sec.ifade` ('mutlu'), elde nesne (`sec.elde`). `hareketler.js`: yoldaş anları (ic, shaker, kase, kutla, otur).
- `sahne.js`: figür seçenekleri `data-nk-stil` (JSON), `data-nk-mekan`, `data-nk-ifade`.
- `g/`: dolap (o01–o18) ve mekân küçük resimleri.
- Uygulama: `#/nokta` (Menü → Uygulama → Nokta), şimdilik `esIzin()` (yönetici ve deneme açanlar). `S.nokta = { acik, ad, kiy, ten, kafaKobalt, krenk, mekan }`. Yetiştirme açıksa hareket görselleri kullanıcının Nokta'sıyla.
- Motor sohbeti yeni motor verirse: yoldaş eki (`.github/comeback-hareket/nokta-yoldas/` yamaları ve bu klasördeki fark) yeni motora yeniden uygulanmalı.
