/* COMEBACK. Grind — makaleler: kısa, kaynaklı yazılar (Keşfet → Makaleler).
   Her yazı: id, baslik, kat, sure, ozet, bolumler [[başlık, metin]], kaynak [[ad, adres]].
   Kural: tıbbi iddia yok, rakamlar kaynaktaki aralıkla birebir; emin olunmayan bilgi yazılmaz. */
(function (kok) {
  const M = [
    {
      id: 'ne-kadar-hareket', baslik: 'Haftada ne kadar hareket?', kat: 'Temel', sure: '2 dk',
      ozet: 'Dünya Sağlık Örgütü yetişkinler için haftalık bir taban öneriyor. Çoğu insan için başlangıç noktası bu.',
      bolumler: [
        ['Taban', 'Yetişkinler için öneri haftada 150–300 dakika orta yoğunlukta ya da 75–150 dakika yüksek yoğunlukta aerobik hareket. İkisini karıştırabilirsin.'],
        ['Kas güçlendirme', 'Buna ek olarak haftada en az 2 gün, büyük kas gruplarının hepsini çalıştıran kuvvet antrenmanı öneriliyor.'],
        ['Az da sayılır', 'Hiç yapmamaktansa az yapmak daha iyi. Yeni başlıyorsan küçük başla, haftalar içinde artır.'],
        ['Oturmayı böl', 'Uzun süre oturmak ayrı bir risk. Gün içinde kalkıp birkaç dakika yürümek bile fark eder.']
      ],
      kaynak: [['WHO, Physical activity and sedentary behaviour guidelines (2020)', 'https://www.who.int/publications/i/item/9789240015128']]
    },
    {
      id: 'protein', baslik: 'Günde ne kadar protein?', kat: 'Beslenme', sure: '2 dk',
      ozet: 'Antrenman yapanlar için önerilen aralık, hareketsiz yetişkinlere göre daha yüksek.',
      bolumler: [
        ['Aralık', 'Düzenli antrenman yapanların çoğu için günlük vücut ağırlığının kilogramı başına 1,4–2,0 g protein yeterli. 75 kg biri için bu günde yaklaşık 105–150 g eder.'],
        ['Güne yay', 'Tek öğünde yığmak yerine günü 3–4 öğüne bölmek daha iyi. Her öğünde yaklaşık 20–40 g hedefleyebilirsin.'],
        ['Önce yemek', 'Proteinin büyük kısmı yemekten gelsin: et, tavuk, balık, yumurta, süt ürünleri, baklagiller. Toz protein yalnızca açığı kapatmak için bir kolaylık.'],
        ['Dikkat', 'Böbrek hastalığın varsa ya da doktorun bir sınır verdiyse, protein miktarını onunla konuş.']
      ],
      kaynak: [['Jäger ve ark., ISSN Position Stand: protein and exercise (2017)', 'https://doi.org/10.1186/s12970-017-0177-8']]
    },
    {
      id: 'kac-set', baslik: 'Kas için haftada kaç set?', kat: 'Antrenman', sure: '2 dk',
      ozet: 'Set sayısı arttıkça kas gelişimi de artıyor, ama bir noktaya kadar.',
      bolumler: [
        ['Sayı', 'Araştırmalar her kas grubu için haftada 10 ve üzeri setin, daha az sete göre daha fazla kas gelişimi sağladığını gösteriyor. Çoğu kişi için 10–20 set iyi bir aralık.'],
        ['Böl', 'Bu setleri haftaya en az iki güne yaymak hem toparlanmayı kolaylaştırır hem de set kalitesini korur.'],
        ['Kalite', 'Sayılan set, zorlayıcı settir. Setin sonunda 1–3 tekrar daha yapabilecek kadar güç kalsın.'],
        ['Yeniysen', 'Az setle başla. Toparlanabildiğini gördükçe her hafta bir iki set ekle.']
      ],
      kaynak: [['Schoenfeld, Ogborn, Krieger, Dose-response relationship between weekly resistance training volume and increases in muscle mass (2017)', 'https://doi.org/10.1080/02640414.2016.1210197']]
    },
    {
      id: 'ilerleme', baslik: 'İlerlemenin kuralı: kademeli yüklenme', kat: 'Antrenman', sure: '2 dk',
      ozet: 'Vücut, karşılaştığı yüke alışır. Gelişmeye devam etmek için yükü yavaş yavaş artırmak gerekir.',
      bolumler: [
        ['Ne demek?', 'Zamanla ya kiloyu, ya tekrarı, ya da set sayısını biraz artırırsın. Hepsini aynı anda değil, birini.'],
        ['Ne kadar?', 'Hedef tekrar aralığının üstüne iki antrenman üst üste çıkabiliyorsan kiloyu küçük bir adımla artır. COMEBACK. bunu senin için önerir.'],
        ['Teknik önce', 'Kilo artınca hareket bozuluyorsa bir adım geri dön. Doğru yapılan hafif set, bozuk yapılan ağır setten değerlidir.'],
        ['Sabır', 'İlerleme düz bir çizgi değil. Bazı haftalar yerinde saymak normal; uyku, stres ve beslenme hepsini etkiler.']
      ],
      kaynak: [['American College of Sports Medicine, Progression models in resistance training for healthy adults (2009)', 'https://doi.org/10.1249/MSS.0b013e3181915670']]
    },
    {
      id: 'uyku', baslik: 'Uyku, antrenmanın yarısı', kat: 'Toparlanma', sure: '2 dk',
      ozet: 'Kas antrenmanda yorulur, dinlenirken toparlanır. Uyku bunun en önemli parçası.',
      bolumler: [
        ['Ne kadar?', 'Yetişkinler için önerilen, gece düzenli olarak 7 saat ve üzeri uyku.'],
        ['Düzen', 'Her gün aşağı yukarı aynı saatte yatıp kalkmak, uyku süresi kadar önemli.'],
        ['Az uyuduysan', 'Kötü bir gecenin ardından antrenmanı bırakma; ağırlığı biraz düşür ya da hacmi azalt.'],
        ['Kafein', 'Kafein uykuyu saatler sonra bile etkileyebilir. Akşam antrenmanı öncesi dikkat et.']
      ],
      kaynak: [['Watson ve ark., Recommended amount of sleep for a healthy adult: AASM ve SRS ortak görüşü (2015)', 'https://doi.org/10.5665/sleep.4716']]
    },
    {
      id: 'isinma', baslik: 'Isınmayı atlama', kat: 'Antrenman', sure: '2 dk',
      ozet: 'İyi bir ısınma vücudu ağır setlere hazırlar ve ilk setlerin kalitesini artırır.',
      bolumler: [
        ['Genel ısınma', '5–10 dakika hafif tempolu hareket: yürüyüş, bisiklet, ip. Amaç nabzı ve vücut ısısını biraz yükseltmek.'],
        ['Hareketli esneme', 'Bekleyerek yapılan uzun esnemeler yerine, o günkü hareketlere benzeyen hareketli esnemeler yap.'],
        ['Isınma setleri', 'İlk ağır harekette, çalışma kilosuna ulaşmadan önce 2–3 hafif set yap. COMEBACK. bunları senin için hesaplar.'],
        ['Ağrı', 'Isınırken keskin bir ağrı hissedersen o hareketi bırak. Geçmeyen ağrıda bir uzmana danış.']
      ],
      kaynak: [['American College of Sports Medicine, ACSM\'s Guidelines for Exercise Testing and Prescription, 11. baskı (2021)', 'https://www.acsm.org/education-resources/books/guidelines-exercise-testing-prescription']]
    }
  ];
  kok.COMEBACK_MAKALE = M;
})(typeof window !== 'undefined' ? window : globalThis);
