# COMEBACK. tanıtım sitesi (comebackglobal.com)

Çıktı `comeback-marka/` klasöründedir ve Cloudflare Pages onu olduğu gibi sunar. Bu klasör kaynaktır.

## Kurmak
```
SURUM=3 node .github/comeback-site/kur.mjs
```
- `SURUM`: `site.css` ve `site.js` bağlarındaki `?v=` değeri. Stil ya da betik değişince bir artır.
- Görseller ve yazı tipi yalnız `comeback-marka/img` ve `comeback-marka/font` altında durur; kurucu onları kopyalamaz, yalnız varlığını denetler.
- `comeback-marka/img/og.jpg` uygulamanın paylaşım görselidir (comeback/index.html ve comeback/basla.html kullanır). Silme.

## Dosyalar
- `kur.mjs`: sayfa şablonu. `src/dil/en.json` ve `src/dil/tr.json`: bütün metinler.
- `src/site.css`, `src/site.js`: stil ve betik.
- `src/yasal/privacy.en.html`, `src/yasal/terms.en.html`: `comeback/gizlilik.html` ve `comeback/kosullar.html` metinlerinin İngilizce çevirisi. Türkçe metin değişince bunlar da elle güncellenir. Çeviride iki küçük ek var: acil durum satırında "yerel acil numaran (Türkiye'de 112)" ve iletişim için info@comebackglobal.com.

## Seçenekler (ortam değişkenleri)
`ALAN` (https://comebackglobal.com), `UYGULAMA` (uygulamanın adresi), `UC` (bekleme listesi ucu), `GIRIS=a|b` (giriş düzeni; yayında b), `ONIZLEME=1` (önizleme kurulumu), `CIKTI` (başka klasöre kur).

## Alan adı
comebackglobal.com aynı Pages projesine bağlanır; Cloudflare'de bir "URL yeniden yazma" kuralı kök yolları `/comeback-marka/` altına çevirir (`/api/comeback/` ve `/comeback-marka/` hariç). Bağlar bu yüzden görelidir: site hem `cartemenusistemleri.com.tr/comeback-marka/` hem `comebackglobal.com/` altında çalışır. Yasal sayfa bağları uzantısızdır (`privacy`, `terms`).

## Hoca paneli
`comeback-marka/hoca/` elle yazılır (kur.mjs üretmez). Hareket adları `node .github/comeback-site/hoca-adlar.mjs` ile `comeback/kutuphane.js` dosyasından `hoca/hareket-ad.js` içine kopyalanır; kütüphaneye hareket eklenince yeniden çalıştır ve `hoca/index.html` içindeki `hareket-ad.js?v=` sürümünü artır.
