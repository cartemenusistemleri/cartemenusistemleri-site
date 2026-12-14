# COMEBACK. hareket motoru (uygulamaya bağlı değil)

Hareketleri **Nokta** gösterir: logodaki nokta kafa, tek blok gövde, boğumsuz dümdüz kol ve bacak, ayakkabı yok. Kafa kobalt, yüz hep izleyene bakar. Kararlar ve nedenleri: proje belgeleri `claude/comeback-hareket-motoru.md` ve `claude/comeback-maskot.md`.

## Dosyalar
- `motor.js`: iskelet, ters kinematik, Nokta gövdesi, kıyafet (ince kat), ekipman, ışık, kadraj. three.js 0.170.
- `hareketler.js`: tarifler. `tarifler(olcu())` iskelet ölçüsünden türetir. Anahtarlar kütüphanedeki (`comeback/kutuphane.js`) hareket kimlikleridir; `durus` ve `selam` maskot duruşlarıdır. Kütüphanedeki 202 hareketin hepsi yazıldı (6 Aralık); form onayı bekliyor.
- `index.html` + `cek.mjs`: kare ve video çekimi (Playwright, yazılım WebGL).
- `denetle.mjs`: tarifleri tarayıcısız sınar (çözülüyor mu).
- `tani.mjs`: göze batan hataları arar: dirsek / diz atlaması, ip-bant-kablonun gövdeden geçmesi, eldeki ağırlığın gövdeye, bacağa, kafaya girmesi, ön kolun kafaya girmesi, kendi içine girme (el, ön kol, dirsek gövdeye ve bacağa), gövdenin ekipmana girmesi (ped, kutu, boru, kule). `node tani.mjs [tarif …]`. Tasarım gereği temaslar da listelenir; karar gözle verilir.

## Çalıştırma
Bu klasörde `npm i three@0.170.0` (node_modules depoya girmez).
- `node cek.mjs <hareket|hepsi> [gunduz|gece] [kare|video] [px] [fps]` → `cikti/` ya da `kareler/`.
- `node cek.mjs isler.json` → iş listesi. Örnek:
  `[{"cikti":"/tmp/squat.png","hareket":"squat","px":720,"t":0.6},{"cikti":"/tmp/squat","hareket":"squat","tema":"gece","px":540,"video":30}]`
  İş alanları: `tema`, `maskot` (nokta | uzun | eski), `kiyafet`, `ten`, `seffaf`, `kamera`, `doluluk`, `bakis`, `t` (0–1) ya da `sn`.
- `node denetle.mjs` → her tarifi üç bedende (nokta, uzun, ince) bir döngü boyunca çözer. Bakar: el ya da ayak hedefe yetişiyor mu, bir şey yerin altına iniyor mu, halter ya da dambıl kafanın içinden geçiyor mu. Sorun varsa 1 ile çıkar.
- Göğüs yazılı kıyafet için `sg.woff2` (Schibsted Grotesk; `comeback-marka/font/sg-latin.woff2` kopyası) bu klasöre konur; yoksa sistem yazısıyla çizilir.

## Tarif yazma kuralları
- Poz yan düzlemde yazılır (x ileri, y yukarı): `govde`, `uyluk`, `baldir`, `pazu`, `onkol` açıları (dikeyden, derece) ya da el / ayak için hedef (`kolIk`, `bacakIk`; iki kemikli ters kinematik, `dirsekYon` / `dizYon` ipucuyla). Ayak sabitse (`ayakSabit`) kalça bilekten geriye hesaplanır.
- **Sabit sayı yok, ölçü oranı var.** Uzunluklar `L`, kalınlıklar `R`, kafa `KAFA`. Yere değen yerler kalınlıktan hesaplanır (`ayakY`, `elY`, `ucY`). Aynı tarif üç bedende de temiz çıkmalı.
- Tarif = `ortak` poz + `adim` listesi (`bekle: true` o pozda durur; yoksa bir sonrakine geçer; `egri`: yumusak | hizlan | yavasla | dogrusal) + `ekipman` + `kamera` yönü.
- El hedefi nokta ya da işlev olabilir (`om`: omuza göre, `gv`: gövdeye göre, `sarkX`: düz sarkan kol, `kafaya`: kafaya göre); iki poz arasında yumuşak karışır. Yay çizen kollar (curl, swing) açıyla yazılır.
- Poz alanları: `mil` (gövde sabit bir noktanın çevresinde döner: köprü, hip thrust) · `omuzKalk` (shrug) · `kafaOn` (sırtüstü ya da duvara yaslıyken kafa yüzeye otursun) · `yuz` (yüz açısı; amut) · `yol` (figür yerinde, zemin kayar; ileri sıçrama) · `top` (topun yeri; atış) · `kolIkUzak` (uzak kol ayrı hedef).
- Uzak taraf ayrı pozlanır: `uylukU`, `baldirU`, `bacakIkU`, `dizYonU`, `ayakAciU`, `pazuU`, `onkolU`, `kolIkUzak`, `dirsekYonUzak`, `kolZOranU`. Yoksa uzak taraf yakının eşidir. **Bir tarif içinde bir uzuv ya hep açıyla ya hep hedefle yazılır** (karışırsa poz geçişinde atlar).
- Yana: `ayakZ` / `ayakZU` ayağın yan yeri, `dizAcik` dizi dışa iter (bacak yana açıldıkça yan düzlemdeki boyu kısalır); `yanKol(aci)` kolu omuzdan yana açar; `kolZOran` yan açıklığın ne kadarının üst kolda olduğunu söyler (0: dirsek belde; 1: üst kol yana, ön kol yan düzlemde). `don` gövdeyi kendi ekseninde çevirir (artı: yakın omuz öne), `kafaEgim` başı yana eğer.
- `kok: { don: [x, y, z], yer: [x, y, z], egim }` bütün figürü çevirir ve taşır: yan yatış, yan plank (`yatir` yardımcısı eğimi ölçüden bulur), yana kayma, mekikte dönüş. Kök dönüşlü pozlarda yer denetimi yapılmaz.
- Yürüyüş ve koşu `adimla({...})` ile üretilir (basış ve salınım, karşı kol, zemin `yol` ile kayar); basamak `basamakla` ile (`bsm`: yalnız basamaklar kayar).
- **Dirsek üç boyutta çözülür (6 Aralık):** omuz–el ekseninin çevresindeki çemberde kutup yönüne en yakın nokta; kemik boyu korunur, dirsek bir karede ters yana atlamaz. Kutup = `dirsekYon` [x, y] + dışa pay (`dirsekAcik` büyüdükçe dirsek dışa açılır) ya da doğrudan `dirsekKutup` [x, y, dışa]. **İtişte kutup itiş yönünün tersidir:** ön kol itiş çizgisinde, el dirseğin hizasında kalır (bench: aşağı; şınav, dips: yukarı; ayakta itiş: geri). Yoksa hareket triceps çalışıyormuş gibi görünür (Batu).
- **Kafa:** yarıçap 0,22 (6 Aralık, bir tık küçüldü). Ağırlık, bar, ön kol ya da yer kafaya değiyorsa kafa yalnız o harekette en çok %14 küçülür (`kafaOlcek`; motor tarif başına bir kez bulur, tarif elle de verebilir). Daha fazlası gerekiyorsa tarif düzeltilir.
- **Baş üstü: kol uzar (Batu, 5 Aralık, karar B).** Nokta'nın kolu 0,45, omuzdan kafanın tepesine 0,55. `kolEsner` hedef uzaktaysa kolu o kata kadar uzatır (baş üstü 1,45); `kolUzat` kolu hareket boyunca sabit katla uzatır (amut, baş üstü triceps, skull crusher). Gövde ve kafa değişmez.
- Halter, dambıl ya da bar kafanın içinden geçmemeli: yol kafanın çevresinden dolanır (overhead press, barfiks, pullover). `denetle.mjs` bunu yakalar.

## Ekipman (sade parçalar)
- Elde: `halter` (iki elin ortasından geçer) · `dambil` (`dambilYon`: 'on' çekiç tutuş, 'x' öne dönük; `dambilEl: 1` yalnız yakın elde) · `dambilTek` (iki elle tek dambıl; `tekYon`: dik | 'kol' | 'z') · `kettlebell` (`kb: { tek, yon }`) · `top` · `landmine` (`{ x, plaka, uc }`).
- Sabit: `ped` (düz levha: sehpa, kutu, duvar, masa; `{ a, b, kalin, z, renk, zc }`) · `direk` (çubuk: bar, ayak, kazık; `{ a, b, r }`).
- **COMEBACK. makine dili (6 Aralık):** `kule: [{ x, z, h, dir, makarasiz }]` ağırlık kulesi (taban, direkler, krom kılavuz, plaka yığını, kobalt pim, köprüde küçük "COMEBACK." yazısı; kabloda makara halatın çıktığı yerde). Plakalar kabloda halat boyuyla, makinede `surucu` ile kalkar ('el' | 'dirsek' | 'bilek' | 'diz' | 'omuz' | 'kalca' | işlev; `yukOran` çarpanı).
- `ped` yuvarlak köşelidir (`renk`: minder | acik | govde | plaka; `yuv`: köşe yarıçapı, 0 keskin). `teker` / `hteker`: disk (makara, mil yatağı, plaka, düğme; `eksen` z | x | y; `renk` ekipman | plaka | krom | kobalt | lastik). `ip` parçası `[A, B, r, stil]`: ince olan halat ya da bant, kalın olan makine kolu; stil `tut` lastik tutamak, `krom` parlak mil.
- Tariflerde makine gövdesi: `govdeCer` (omurga, ayaklar, oturak direği, kule), `cati` (direk + mil + yataklar; `catal` mil gövdenin hizasındaysa), `makine`, `yatak`, `koltukAyak`, `sirtDestek`, `kolIp`, pec deck için `kanat`.
- Dirsek ya da ön kol gövdenin içinde kalırsa dirsek omuz–el ekseninin çevresinde gövdeden çıkana kadar döner (`dirsekSerbest: 1` kapatır). `kokUygula(k, p)` yan yatan figürün sahnedeki yerini verir.
- Duruş süreleri tarifler kurulurken 0,3 katına iner (akış); `duraksa` alanı katı değiştirir.
- **Yuvarlak bant (6 Aralık 17:40):** `ip` listesinde `{ yol: [P…], r, kose, kapali }` köşeleri yuvarlatılmış banttır (`ipAc` düz parçalara açar; çizim ve tani bunu kullanır). Bant düz kısımda gergin, döndüğü yerde `kose` yarıçapıyla kıvrılır; ayağı, tabanı, dizi ya da iki bacağı sarar. `landmine.r` plaka yarıçapı.
- **Akıcı geçiş (6 Aralık 17:20):** bekleme adımları arasındaki art arda hareket adımları tek koşudur (`kosuKur`). Hız yalnız koşunun başında ve sonunda yumuşar; ara pozlardan durmadan ve köşe yapmadan (Catmull-Rom) geçilir. Tek adımlı koşu kendi eğrisini kullanır. `keskin: 1` tarifler (sıçrama, iniş, fırlatma, adım) eski adım adım eğrilerle oynar: yere değme anı yumuşatılmaz.
- **Hiçbir şey gövdeye girmez (6 Aralık 12:34):** iskelet her karede engelleri bilir (gövde, kafa, iki uyluk, iki baldır). El ya da eldeki ağırlık (dambıl başlıkları, kettlebell gövdesi, top) bir engelin içindeyse el hedefi dışarı itilir (`elSerbest: 1` kapatır; değme payı el 2 cm, ağırlık 1 cm); dirsek ve ön kol engeldeyse dirsek eksen çevresinde döner. Açıyla yazılan kollar da aynı çözücüden geçer. İki elle ortadan tutulan ağırlık yana itilmez. `iskelet().itme`: elin ne kadar itildiği. Bacak arasından geçen kol itmeyle çözülmez; tarifte duruş genişletilir ve eller yaklaştırılır (kettlebell swing, deadlift, sumo, pull-through).
- `yazi: [{ c, w, yon, egim }]`: makine gövdesinde küçük "COMEBACK." yazısı (koşu bandı kapağı, merdiven tabanı, volan, leg press gövdesi). Dambıl: krom sap, altıgen başlık. Kardiyo makineleri, eğimli sehpa ve Smith de aynı dilde (6 Aralık 12:30).
- Bant ve kablo gövdenin içinden geçmez: bant kolun arkasından ya da üstünden dolanır (`ayakIpArka`), makine kolu ele dışından kısa tutamakla bağlanır (`kolIp`).
- Her karede: `ip(k)` iskeletten uç noktaları verir (bant, kablo, makine kolu; üçüncü değer kalınlık) · `hped(k)` iskeletle birlikte hareket eden levhalar (kızak, rulo, omuz pedi, basamak).
- Makine ayrı ayrı çizilmez; ortak parçalardan kurulur: `kule` (kablo direği + ağırlık bloğu), `oturak` / `sirtlik`, `cati` (mil + direk + blok), `kolIp` (milden ele kol), `rulo*` (bacak makinesi rulosu). Smith: serbest ağırlık tarifi + ray.
- Hazır yardımcılar `hareketler.js` başında: `sehpa`, `kutu`, `duvar`, `sandalye`, `barfiks`, `kazik`, `elIp`, `ayakIp`.

## Ölçüler (BEDEN.nokta)
uyluk 0,30 · baldır 0,29 · gövde 0,40 · pazu 0,23 · ön kol 0,22 · ayak 0,14 · kafa yarıçapı 0,235 · boyun yok.
Her parça [başta, sonda] yarıçapla tanımlıdır ve bir sonraki aynı yarıçaptan başlar: düzken diz ve dirsek görünmez. `uzun` aynı yüzü gerçek insan oranında çizer, `ince` ilk denemedeki yüzsüz figürdür; ikisi yalnız sınama için durur.

## Sırada
- Batu'nun form kontrolü: "Nokta hareket kontrolü" sayfası (claude.ai/artifact/5AEYNyRxtvijD8RcnD2BHr). Canlı motor, hareket hareket Olmuş / Olmamış ve not. Kararlar sayfanın veri deposunda `kontrol/<kimlik>` belgelerinde durur (`d`: olmus | olmamis, `n`: not).
- Notlara göre düzeltme turu. Sonra uygulamaya bağlama ve telefonda hız ölçümü (Batu söyleyince).

## Bilinen sınırlar
- Deadlift'in başında Nokta derin çöker: kol kısa, plaka yarıçapı 0,17.
- Şınavın ve pike şınavın dibinde büyük kafa yere değer; alt açı kafaya göre sınırlanır.
- Asılı hareketlerde figür karede küçük kalır (bar yüksekte).
- Gövde tek blok: omurga yuvarlanmaz. Kedi-deve, crunch ve yana eğilme baş ve gövde açısıyla anlatılır.
- Yan yatışta omuz kalçadan geniş olduğu için kalça yerden biraz havada kalır. Copenhagen'de kalça inip kalkmaz; alt bacak yukarı gelir.
- Kafa büyük: triceps esnemesinde öbür el dirseğe yetişmez (belde durur); lat esnemesinde kol uzar.
- Makinede kolu kuleye bağlayan kayış çizilmez; plakalar harekete göre kalkar. Kardiyo makinelerinde volan dönmez, koşu bandının bandı kaymaz (figür yerinde koşar).
- Bacak arasından geçen kol (kettlebell swing, pull-through, kettlebell deadlift) kalın uyluğa girer; duruş genişletildi, tam çözülmedi.
- Gerçek fizik yok; pozlar elle ayarlanır. Her tarifin formu bilen bir gözle onaylanmalı. Telefonda canlı çizim hızı ölçülmedi.

## Gerçek makinelere göre revizyon (6 Aralık)
- `pozAl` her poza `_u` yazar: döngünün neresinde olduğumuz (0–1). Dönen volan ve akan bant bunu okur (`hteker(k, p)`, `hped(k, p)`); döngü başa sararken iz kaymasın diye dönüş, iz sayısının tam katı seçilir.
- Koşu bandı: şerit çizgileri ayakla aynı hızda geriye akar (`bant(y0, egim, D)`; D yürüyüş üretecinin döngü yolu, 0,2'nin katı).
- Bisiklet ve eliptik: volan izleri pedal açısından döner. Kürek: volan `_u` ile döner, çekişte hızlanır; rayda krom şerit.
- Smith: krom kılavuz mil (`ip`, 'krom'), arkada siyah direk, askı pimleri, emniyet durdurucu. Hip thrust makinesi plakalı (kemer, plaka, ayak basamağı). Destekli barfiks: basamak ve dips tutamağı. Kablo çapraz: üst kiriş. Leg press ve hack: emniyet kolu, direkte yedek plaka. Back extension: bilek rulosu. Pec deck: milde krom flanş.
- Kettlebell bir gruptur (gövde, düz taban, iki yanda düz yüz, küçük yazı); sapla aynı yöne döner. Çarpışma küresi değişmedi (0,085).

## Yük kademesi (6 Aralık)
- Kullanıcının kaldırdığı yüke göre Nokta'nın ağırlığı büyür ya da küçülür. Kademe 1–5; 3 varsayılan çizimdir (hareket kütüphanesi bunu kullanır).
- Kullanım: `sahneKur(tuval, tema, olcek, { yuk: 4 })` ya da sonradan `S.yuk(4)`. Motor `sec.yuk` değerini her karede okur.
- Kilodan kademe: `yukKademe(kg, tur)`; `tur`: `halter` (bar dahil toplam; 50, 80, 120, 160 kg eşikleri: yan başına bir küçük, bir, iki, üç, dört plaka), `dambil` (tek el; 8, 14, 22, 32), `kettlebell` (10, 16, 24, 32), `makine` (yığın; 20, 40, 65, 95), `plakali` (takılan toplam; 40, 80, 160, 240). Eşikler `YUK_ESIK` içinde, uygulama bağlanırken ayarlanır.
- Ne değişir (`YUK` tablosu): halterde yan başına plaka sayısı (1. kademede tek küçük plaka), dambılda başlığın çapı ve boyu (dışa doğru uzar, kola yaklaşmaz), kettlebellde gövde, ağırlık kulesinde pimin yeri ve kalkan plaka sayısı, plakalı makinelerde plaka sayısı (`plk` yardımcısı; `yuk`, `kucuk` alanları), landmine ve T-bar'da plaka kalınlığı. Sağlık topu ve bantlar değişmez.
- Çarpışma kuralı kademeyi bilir: poz `_yuk` taşır, eldeki ağırlığın küreleri kademeyle büyür. Tarama: `YUK=5 node tani.mjs` (1–5). Beş kademede de bulgu sayısı aynı (31, bilinen temaslar).

## Temas gölgesi (6 Aralık)
- Figürün altında yumuşak koyu leke (`temas`): kalçanın zemindeki izdüşümünü izler, her sahnede açıktır. Kamera çerçevelemesine katılmaz.
- Denenip bırakılanlar (Batu: "gölge güzel, kalanına gerek yok"): eriyen aydınlık zemin, soluk ızgara, göz kırpma, nefes.

## Tek kaynak (14 Aralık)
- `motor.js` ve `hareketler.js` artık uygulamadaki motorla aynı (`comeback/nokta/4/`: yoldaş anları, canlı yüz, mekân fotoğrafı, panorama, taşınabilir kök `KG`, `yuruYap`); farkı yalnız three.js içe aktarma yolları (`three` ↔ `./three.module.min.js`, `./RoundedBoxGeometry.js`, `./RoomEnvironment.js`).
- Motor değişikliği burada yapılır, `node denetle.mjs` ve `node tani.mjs` temizse `comeback/nokta/4/` içine kopyalanır (içe aktarma yolları çevrilerek) ve `sahne.js` içindeki `?v=` sorguları artırılır. Böylece kontrol araçları kullanıcının gördüğü motoru sınar.
- Bu turda: `kutla` (rekor anı) dirseklerin bir karede dönmesi giderildi (eller biraz daha yanda ve kollar tam gerilmiyor; inişte kollar önce yana açılıp sonra iner).
