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

## 3/ (6 Aralık gece): Nokta herkese açık
- `motor.js`, `hareketler.js`: 2/ ile aynı. `sahne.js`: durağan pozlar (içme, kase, kutlama, oturma) bir kez çizilir, her karede yeniden çizilmez. `g/e_*.webp`: eşya küçük resimleri (`.github/comeback-hareket/nokta-yoldas/esya.js` + `urun.html` ile çekildi).
- Uygulama: `#/nokta` herkese açık (menü satırı ve rotadaki `esIzin()` kalktı). Tanışma bir kez: kurulum ya da antrenman bitince `S.nkTanis = 1`, Bugün'e ilk dönüşte alt sayfa (Yetiştir / Şimdilik değil); seçim `S.nokta.soruldu` ile bir daha sorulmaz.
- Anlar (yalnız yetiştirenlerde, `S.nokta.anlar !== false`): su → `ic` + seçili su eşyası; öğün → `kase`, ara öğün → `ic` + elma, kahve/çay → `ic` + fincan; takviye → `shaker` + seçili shaker, kapsül/tablet → hap kutusu. Sağ altta 132 px kart, 2,8 sn; Nokta'nın sayfasında "Nokta anları" anahtarı.
- Rekor anında limon kartta `kutla`, rekor kıyafeti, mutlu yüz (kart 3,2 sn). Set bitince ayrıca bir şey yok.
- Bugün kartı (yetiştirenlerde): oturan Nokta, "Seviye N · Bu hafta x / y", `#/nokta`'ya gider.
- Eşyalar rafı: `S.nokta.esya = { su, takviye }`. Su: matara (açık), galon (4 hafta su hedefi: haftada en az 4 gün hedef), cam şişe ve termos (Premium). Takviye: shaker (açık), siyah shaker (8 hafta takviye kaydı), hap kutusu (açık).
- **Yük kademesi (7 Aralık):** `hareketGorsel(id)` `data-nk-stil` içine son setin kilosunu yazar (`kg`; antrenmandaysa bu seansın son biten çalışma seti, değilse `S.son[id]` son çalışma seti; ısınma ve drop sayılmaz). `sahne.js` türü tariften bulur (halter, dambıl, kettlebell, ağırlık kuleli makine, plakalı makine) ve `yukKademe(kg, tur)` ile 1–5 kademe seçer; tür yoksa 3. Eşikler (Batu onayı): halter bar dahil 50/80/120/160 · dambıl tek el 8/14/22/32 · kettlebell 10/16/24/32 · makine yığın 20/40/65/95 · plakalı 40/80/160/240. `sahne.js?v=2` ile yüklenir.

## 4/ — canlı Nokta (7 Aralık 2026)
Batu: "noktaya animasyonlar ekleyelim el sallasın yürüsün canlı gibi olsun şuan robot bildiğin, su içme animasyonu vs." ve "etrafını daha gerçekçi üretelim".
- motor.js: `sec.canli` → göz kırpma (4,1 sn'de bir, arada çift), tarif adımındaki `surat` ('normal' | 'mutlu') ile ifade değişimi, `h.nefes` olan anlarda nefes; zıplarken temas gölgesi küçülür.
- motor.js: `sec.mekan` verilince Dreamina'da (Seedream 5.0 Pro, 7 Aralık) üretilmiş fotoğraf arka plan olur: g/f_<mekan>.webp, gece temasında g/f_<mekan>_gece.webp (aynı fotoğraf karartılıp maviye çekildi). Nokta görünmez zemine gölge düşürür, ana ışık fotoğraftaki güneşle aynı yönden ve renkte gelir, kamera sabittir (FOTO tablosu: isik, renk, gok, golge, h, d, x). `sec.foto: false` eski 3B mekânı açar.
- hareketler.js: yoldaş anları artık hareketli öyküler: bekle (boşta), selam (el sallama + boşta), yuru (iki adım gidip gelme), yasam (Nokta'nın sayfası: boşta → selam → yürüyüş), ic (su), shaker, kase, kutla (iki zıplama + yumruk), otur (yerde rahat oturur: bacaklar önde, eller arkada yere dayalı, ayak uçlarını oynatır, etrafa bakar). Duruş yürüyüşle aynı dilde (kalça + ayak hedefi). Tarif alanları: `nefes`, `duraksa: 1` (bekleme kısaltılmaz), adım pozunda `surat`.
- sahne.js: her figür `canli`; mekân fotoğrafında sürükleyerek çevirme kapalı (fotoğrafın bakışı sabit); azaltılmış harekette yoldaş anları ayakta duruş karesiyle çizilir.
- g/m_*.webp: mekân seçim kartları yeni fotoğraflarla yeniden üretildi.

## 4/ güncellemesi (8 Aralık): Nokta'nın salonu
Batu: "nokta boş durmasın, sürekli hareketler yapsın … noktanın odasına büyük bir salon kuralım bütün hareketleri yapabileceği … nokta isterse gezsin orayı hareketleri yapsın sürekli".
- Klasör aynı (`4/`); önbellek için sorgu artırıldı: `sahne.js?v=4` (app.js), `motor.js?v=6`, `hareketler.js?v=6` (sahne.js). Görseller (`g/`) değişmedi.
- `motor.js`: figür, ekipman (kule, yazı dahil) ve temas gölgesi tek kökte (`KG`). Yeni `yer(x, z, don)`: kökü odada taşır ve döndürür; ışık, zemin, mekân yerinde kalır. Kökü taşımayan sahnelerde (hareket görselleri) hiçbir şey değişmez.
- `hareketler.js`: yoldaş yürüyüşüne baş açısı (`bk`) eklendi; `T.yuruYap(n, bk)` (enumerable değil, listelere girmez) n adımlık yürüyüş tarifi verir, `son` yürüyüşün bittiği yerdir (bir adım döngüsü ≈ 0,4).
- `sahne.js`: yönetmen. `data-nk-yonet="kart"` (Bugün'deki kare kart) ya da `"oda"` (Nokta'nın sayfası) olan, mekânlı (fotoğraflı) figürde Nokta durmaz: mekâna göre listeden (salon, ev, park, stüdyo) karışık bir hareketi ~8,5 sn tekrarlar, her üç harekette bir (ve ara sıra) mola verir (su: seçili su eşyasıyla, shaker: seçili takviye eşyasıyla, soluklanma; odada el sallama da), sonra odada başka bir yere yürür. Her hareket kendi tarif kamerasının açısından görünsün diye kök döner. Ekipman değişirken eski kare üst tuvalde (`.nk-iz`) yumuşakça silinir. Kart saniyede 30 kare çizer. Azaltılmış harekette yönetmen çalışmaz; figürün kendi tarifi (kart: oturma, oda: yaşam) tek kare.
- Kart listesinde uzun kuleli makineler, büyük kardiyo aletleri ve kutuya sıçrama yok (yakın çekim, kırpma `[0.5, 0.53, 1.3]`).
- Motor sohbeti yeni motor verirse: KG kökü ve `yuruYap` eki de yeniden uygulanmalı.
- **Büyük salon (8 Aralık, gece):** `g/f_salon.webp` yerine Dreamina'da üretilen büyük salon (Seedream 5.0 Pro, 2048 kaynaktan 900 px; kobalt detaylı raflar, geniş zemin, soldan pencere ışığı). Gece kopyası aynı formülle karartıldı (R×0,33, G×0,38, B×0,475+5). `FOTO.salon`: `yon: [1, 0.06, 0.6]` (fotoğrafın ufku göz hizasında; motor `f.yon` varsa kamerayı ondan kurar), `d: 7.2`, `v: 2` (fotoğraf adresine sürüm). `g/m_salon.webp` yeni salonla yeniden çekildi. Sorgular: `sahne.js?v=5`, `motor.js?v=7`, `hareketler.js?v=7`.
- **Panorama salon, kamera Nokta'yı izler (8 Aralık, gece):** Batu: "kamera da Nokta'yı izlesin", "parmağınla kaydırıp bakabilsin, bırakınca Nokta'ya dönsün".
  - `g/f_salon.webp` artık 16:9 panorama (1600×900; Dreamina "Genişlet" ile aynı salon iki yana genişletildi, 8 kredi). `FOTO.salon`: `pan: true, oran: 1.778, v: 3`.
  - Motor (`PAN`): kamera tam kareyi fotoğraf oranında görür, tuval bir penceresini (`setViewOffset`) gösterir; fotoğraf dokusu aynı pencereye kırpılır, 3B ile fotoğraf birlikte kayar. `S.pan(cx, cy)` pencereyi kaydırır, `S.noktaKare()` Nokta'nın tam karedeki yerini verir. Gölge kamerası panoramada ±4,5.
  - Yönetmen (`sahne.js`): her karede pencere Nokta'ya yumuşakça kayar (`takip`); kartta dikeyde de izler, Nokta etiketin altında kalsın diye biraz aşağıda. Nokta'nın sayfasında parmakla yatay kaydırılır (`panSurukle`), bırakınca 2,6 sn sonra Nokta'ya döner. Kartta sürükleme yok (dokunuş sayfayı açar).
  - Panoramada duruş yerleri salonun boyunca (`YERLER_PANO`), sağ öndeki koşu bantlarından uzak. Sorgular: `sahne.js?v=6`, `motor.js?v=8`, `hareketler.js?v=8`.
- **Bütün mekânlar panorama (8 Aralık, gece):** ev, park ve stüdyo fotoğrafları da Dreamina "Genişlet" ile 16:9 yapıldı (mekân başı 8 kredi), 1600×900; gece kopyaları her mekânın eski gündüz→gece dönüşümüyle (kanal başına doğrusal) üretildi. `FOTO.ev/park/studyo`: `pan: true, oran: 1.778, v: 2`. Yerlerin yayılımı mekâna göre (`OLCEK`: salon 1, park 1, stüdyo 0,8, ev 0,55; evde mobilyaya girmesin). `g/m_*.webp` yeniden çekildi. Sorgular: `sahne.js?v=7`, `motor.js?v=9`, `hareketler.js?v=9`.

## 4/ güncellemesi (14 Aralık): kutlama düzeltmesi, tek kaynak
- `hareketler.js`: `kutla` dirsek dönmesi giderildi (çarpışma taraması). Sorgular: `hareketler.js?v=11` (sahne.js), `sahne.js?v=9` (app.js).
- `.github/comeback-hareket/motor.js` ve `hareketler.js` artık bu klasördekiyle aynı (yalnız içe aktarma yolları farklı). Motor işi orada yapılır ve buraya kopyalanır; yoldaş eki ayrıca yeniden uygulanmaz.
