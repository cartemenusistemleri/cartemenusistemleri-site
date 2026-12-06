# Nokta yoldaş: motor eki (6 Aralık 2026, tasarım sohbeti)

Uygulamaya bağlı değil. Hareket motoru sohbetinin kontrol sayfasındaki motorun (artifact 21ae97f0…, sürüm 1796568844-9d8e) üstüne yazılmış bir denemedir. Depodaki `../motor.js` daha eski; bu klasör ona değil, kontrol sayfasındaki sürüme göre.

- `motor.yama`, `hareketler.yama`: kontrol sayfasındaki sürüme göre fark (`diff -u`). Motor sohbeti bunları kendi güncel dosyasına uygular.
- `motor.js`, `hareketler.js`: yama uygulanmış tam dosyalar (çekimlerde bunlar kullanıldı).
- `index.html`, `cek.mjs`: kare çekim düzeneği. `node_modules` (three 0.170) ve `sg.woff2` yanına konunca çalışır: `node cek.mjs isler.json`.

## Eklenenler

**Kıyafet nesnesi.** `sec.kiyafet` ad ya da nesne olabilir:
`{ ust: atlet|tisort|uzunkol|crop, alt: sort|uzunSort|kisaTayt|tayt|uzun, kafa: bant|bere|kep, ustRenk, altRenk, kafaRenk, serit, kemer, eldiven, bileklik, logo: true|'acik'|'koyu', numara, numaraRenk }`.
Hazır adlar: sade, sort, spor, tisort, kapuson, bant, esofman, rekor. Gövde kıyafetleri gövdenin üstünde çok ince kat (`govdeOrtu`); boğum, kabarıklık, ayakkabı yok.

**Renk.** `RENK`: grafit, beyaz, kum, tas, gece, zeytin, bordo, buz, kiremit, limon (limon yalnız rekor). Kafa her zaman kobalt.

**Beden.** `sec.beden`: varsayılan, `nokta_v` (geniş omuz), `nokta_a` (geniş kalça). Gövde incelen kapsül (`kapsulE`, oran = omuz ucu / kalça ucu). `sec.kirpik`: göz köşesinde kirpik (yalnız seçenek C denemesi).

**Yük kademesi.** `sec.yuk` 1–5: halterde plaka sayısı ve boyu değişir. Kademe kişinin kendi rekorlarına göre artar, kiloya göre değil (öneri; uygulamada karar Batu'nun).

**Elde nesne.** `h.elde = { tur: 'matara'|'shaker'|'kase' }` ve `eldeCiz`.

**Yoldaş anları** (`hareketler.js`, `delete T._egimli` öncesi): `ic` (su), `shaker` (takviye), `kase` (öğün), `kutla` (rekor), `otur` (bekler, dinlenir).

Tasarım: claude.ai'deki maskot tuvali, "Nokta yoldaş" sayfası. Belge: proje içinde `claude/comeback-nokta-yoldas.md`.

## İkinci tur (6 Aralık akşam)
**Form (kaslı yol): kaldırıldı.** Denendi; Batu (6 Aralık 21:32): "Tek tip en iyi; kaslı hâli sevimliliğini kaybediyor." Nokta'nın bedeni tek tip kalır; `form1`–`form7` silindi.

**Mekân.** `sec.mekan`: `studyo`, `salon`, `ev`, `park`; gece temasında kararır. Mekân çerçevelemeye girmez (`sabit` kümesi), kamera Nokta'ya bakar; `doluluk` 0,45 civarı mekânı gösterir. Yalnız Nokta'nın sayfası için; antrenman ekranında kullanılmaz.

**Eşyalar.** `sec.elde` tarifin elindekini değiştirir: `{ tur: matara | galon | cam | termos | fincan | elma | vitamin | shaker | kase, renk, kapak, icRenk }`.

## esya.js (6 Aralık 22:30)
Eşyaların ayrıntılı tasarımı (11 eşya: matara, galon, cam şişe, termos, shaker, siyah shaker, haftalık hap kutusu, yulaf ve salata kasesi, fincan, elma; dikey COMEBACK. logosu). `urun.html` tek eşya çekimi. Motordaki elde nesne (ELDE) hâlâ basit; bu modeller motora alınınca Nokta'nın elinde de görünür.
