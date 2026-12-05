# Nokta: hareket motorunun maskot gövdesi (deneme, uygulamaya bağlı değil)

Batu'nun kararı (5 Aralık 2026): maskot **Nokta** ve hareketleri o gösterecek. Bu klasör, üst klasördeki motorun Nokta giydirilmiş kopyasıdır; asıl motor (`../motor.js`, `../hareketler.js`) değiştirilmedi.

## Ne değişti
- **Gövde ölçüleri** `motor.js` → `BEDEN.nokta`: kısa bacak (0,30 + 0,29), kısa kol (0,23 + 0,22), gövde 0,40, kafa yarıçapı 0,235, boyun yok. `BEDEN.uzun` aynı yüzü gerçek insan oranında çizer (kıyas için), `BEDEN.ince` eski yüzsüz figürdür.
- **Boğum yok** (Batu, 5 Aralık: "Sürekli boğumlar yapıyoruz, yapmayalım. Dümdüz olsun kolları bacakları."): kol omuzdan ele, bacak kalçadan ayağa tek parça gibi iner ve hafifçe incelir (`koni`); eklemde iki parça aynı yarıçapta buluşur, düzken diz ve dirsek görünmez. Gövde yuvarlak köşeli tek blok (`kapsulE`); omuz topu, kalça topu, büyük el topu yok. El kolun ucudur. **Ayakkabı yok**; ayak gövdeyle aynı kobalt.
- **Kıyafet ince kat** (Batu: "Tişörtlerde boğum olmasın, çok ince bir kat olsun."): kıyafet gövdeyle aynı biçimde, %3,5–4,6 geniş bir kabuktur (`ortu`, `INCE`, `INCE_UST`); kabarık kol ağzı, kapüşon topağı, bant düğümü yok. Alın bandı kafanın üstünde ince bir kuşaktır.
- **Tarifler ölçüden türetilir** `hareketler.js` → `tarifler(olcu())`: şınavda gövde açısı ve el yeri, bench'te sehpa yüksekliği, kalça ve tutuş, squat'ta halterin yeri iskelet uzunluklarından hesaplanır. Aynı tarif `ince`, `uzun` ve `nokta` oranlarında çalışır. Asıl motordaki sayılar, eski ölçülerle bu formüllerden çıkar.
- **Yüz hep izleyene bakar:** kafa kendi ekseninde kamera tarafına döner (`bakis`, derece; varsayılan 50, bench 30, duruş 38). Öne eğilince yüz yarı yarıya kalkar. Bankta kafa mindere gömülmez.
- **Renk:** kafa kobalt #2E4BFF (gece #4A63FF); gövde ve yakın uzuv #2742E6, uzak uzuv #182BB0 (sol ve sağ ayrışsın).
- **Kıyafet** `KIYAFET`: sade, sort, spor (atlet + şort), tisort (göğüste COMEBACK.), kapuson, bant (alın bandı + bileklik), esofman, rekor (limon bant; yalnız zafer anında).
- **Selam ve duruş:** uzak kol ayrı hedef alabilir (`kolIkUzak`).
- Şeffaf zeminli çekim (`seffaf: true`), ortam yansıması (RoomEnvironment).

## Çalıştırma
`npm i three@0.170.0` (bu klasörde), sonra `node cek.mjs isler.json`. İş örneği:
`[{"cikti":"/tmp/squat.png","maskot":"nokta","kiyafet":"sade","hareket":"squat","px":720,"t":0.5},{"cikti":"/tmp/squat","maskot":"nokta","hareket":"squat","px":540,"video":30}]`
Göğüs yazısı için `sg.woff2` (Schibsted Grotesk; `comeback-marka/font/` içindekinin kopyası) bu klasöre konur; yoksa sistem yazısıyla çizilir.

## Sınırlar
- Büyük kafa yüzünden şınavın dibinde kafa yere çok yaklaşır; alt açı kafaya göre sınırlanır.
- Curl yandan bakınca küçük görünür; kamera yönü hareket başına ayarlanmalı.
- Telefonda canlı çizimin hızı ölçülmedi.
