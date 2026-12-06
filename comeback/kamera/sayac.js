/* COMEBACK. — kamerayla tekrar sayma
   Görüntü telefonda işlenir: hiçbir kare kaydedilmez, saklanmaz, sunucuya gitmez.
   Model: MediaPipe Pose Landmarker Lite (uygulamanın içinde, internetten indirilmez).

   Sayma: hareketi tanımaya gerek yok, sıradaki hareket programdan belli. Her hareket bir KURAL'a bağlanır;
   kural tek bir "ölçü" izler (çoğunlukla bir eklem açısı). Ölçü 180'e yakınken başlangıç duruşu, küçüldükçe hareketin zor ucu.
   İki eşik + histerezis: yukari'nın üstünden asagi'nın altına inip geri çıkmak bir tekrar.
   Yarım tekrar sayılmaz: yarim'in altına inip asagi'ya varmadan dönülürse "yarim" olayı çıkar (sesli uyarı için).
   Açının büyüdüğü hareketlerde (lateral raise, omuz pres, köprü) ölçü = 180 − açı alınır; böylece hepsi aynı makineyle sayılır. */

const N = { burun: 0, lOmuz: 11, rOmuz: 12, lDirsek: 13, rDirsek: 14, lBilek: 15, rBilek: 16, lKalca: 23, rKalca: 24, lDiz: 25, rDiz: 26, lAyak: 27, rAyak: 28 };
const GORUNUR = 0.5;
const MIN_TEKRAR_MS = 280; // iki tekrar arası en az (titreme çift saymasın; hızlı tekrar kaçmasın)

// eklem üçlüleri (taraf öneki l / r eklenir)
const UC = {
  dirsek: ['Omuz', 'Dirsek', 'Bilek'],
  diz: ['Kalca', 'Diz', 'Ayak'],
  kalca: ['Omuz', 'Kalca', 'Diz'], // gövde ile uyluk arası
  omuz: ['Kalca', 'Omuz', 'Dirsek'] // kol ile gövde arası
};

const YER = {
  karsi: 'Telefonu göğüs hizasına, karşına koy. Belden yukarısı görünsün.',
  yan: 'Telefonu bel hizasına, yanına koy. Yandan, tüm vücudun görünsün.',
  yer: 'Telefonu yere, yanına koy. Yandan, tüm vücudun görünsün.',
  her: 'Telefonu bel hizasına koy; karşından ya da yandan. Tüm vücudun görünsün.',
  makine: 'Telefonu makinenin yanına, bel hizasına koy. Yandan; kalça, diz ve ayak bileği görünsün.',
  sehpa: 'Telefonu sehpanın yanına, sehpa hizasına koy. Yandan, tüm vücudun görünsün.',
  yakin: 'Telefonu göğüs hizasına, karşına koy. Baş ve omuzlar yakından görünsün; başını sabit tut.'
};

/* asagi: bu değerin altı tam tekrar · yukari: bu değerin üstü başlangıç/bitiş · yarim: buraya inip asagi'ya varmadan dönmek yarım tekrar
   bir: iki tarafı birleştirme (ort, min = en çok çalışan taraf, iyi = en iyi görünen taraf) · taraf: sağ ve sol ayrı sayılabilir
   kisalma: iki nokta arasındaki dikey mesafenin ayaktaki hâline oranı (karşıdan bakınca açı yanıltır; bu oran derinliği verir)
   alttan: hareket alt uçtan da başlayabilir (yerden deadlift, alttan başlayan pres)
   ozel: açı yerine başka ölçü · acilma: iki nokta arası mesafenin taban genişliğine oranı (kapali: kapanırken sayılır)
   yukselme: kalçanın yükselişi (oran: tam sayılan yükseliş, uyluk boyuna oranla) · bacakArasi: iki uyluk arasındaki açı
   elYuk: elin omuza göre yüksekliği (gövde boyuna oranla; v1 başlangıç, v0 tam) · onKol: ön kolun dirsekten sapması (dış rotasyon)
   silkme: omuz ile burun arası dikey mesafe · salinim: ellerin orta çizgiden sağa sola gidişi (her yön bir sayılır)
   cevir: görüntü modele baş aşağı çevrilerek verilir (amut) */
export const KURAL = {
  diz: { ad: 'Squat', uc: 'diz', bir: 'ort', kisalma: { cift: ['Kalca', 'Diz'], taban: 90 }, asagi: 130, yukari: 160, yarim: 150, uyari: 'Daha derin.', yer: YER.her },
  hamle: { ad: 'Lunge', uc: 'diz', bir: 'min', kisalma: { cift: ['Kalca', 'Diz'], taban: 90 }, asagi: 125, yukari: 160, yarim: 150, uyari: 'Daha derin.', yer: YER.yan },
  mentese: { ad: 'Deadlift / RDL', uc: 'kalca', bir: 'ort', kisalma: { cift: ['Omuz', 'Kalca'], taban: 10 }, asagi: 125, yukari: 160, yarim: 148, uyari: 'Kalçadan daha çok eğil.', yer: YER.yan },
  kopru: { ad: 'Köprü / hip thrust', uc: 'kalca', ters: true, bir: 'ort', asagi: 22, yukari: 45, yarim: 35, uyari: 'Kalçayı tam kaldır.', yer: YER.yer },
  sinav: { ad: 'Şınav', uc: 'dirsek', bir: 'iyi', kosul: 'dikDegil', kosulYazi: 'Şınav pozisyonuna geç.', asagi: 115, yukari: 145, yarim: 135, uyari: 'Daha aşağı.', yer: YER.yer },
  dips: { ad: 'Dips', uc: 'dirsek', bir: 'iyi', asagi: 110, yukari: 150, yarim: 135, uyari: 'Daha aşağı.', yer: YER.yan },
  pres: { ad: 'Omuz pres', uc: 'dirsek', ters: true, bir: 'min', taraf: true, elUstte: true, asagi: 35, yukari: 70, yarim: 52, uyari: 'Kolları tam uzat.', yer: YER.karsi },
  gogus: { ad: 'Göğüs pres', uc: 'dirsek', bir: 'iyi', alttan: true, asagi: 110, yukari: 150, yarim: 135, uyari: 'Daha aşağı indir.', yer: YER.yer },
  curl: { ad: 'Curl', uc: 'dirsek', bir: 'min', taraf: true, asagi: 70, yukari: 145, yarim: 115, uyari: 'Sonuna kadar kaldır.', yer: YER.karsi },
  uzatma: { ad: 'Triceps · baş üstü', uc: 'dirsek', bir: 'min', asagi: 95, yukari: 150, yarim: 125, uyari: 'Daha aşağı indir.', yer: YER.yan },
  itis: { ad: 'Triceps · aşağı itiş', uc: 'dirsek', ters: true, bir: 'min', asagi: 32, yukari: 65, yarim: 50, uyari: 'Kolu tam uzat.', yer: YER.yan },
  yan: { ad: 'Lateral raise', uc: 'omuz', ters: true, bir: 'min', taraf: true, asagi: 110, yukari: 145, yarim: 130, uyari: 'Omuz hizasına kadar.', yer: YER.karsi },
  cekDikey: { ad: 'Barfiks / pulldown', uc: 'dirsek', bir: 'ort', asagi: 100, yukari: 150, yarim: 130, uyari: 'Sonuna kadar çek.', yer: 'Telefonu karşına ya da arkana koy. Kolların ve gövden görünsün.' },
  cekYatay: { ad: 'Row', uc: 'dirsek', bir: 'min', asagi: 110, yukari: 150, yarim: 135, uyari: 'Sonuna kadar çek.', yer: YER.yan },
  bacakKaldir: { ad: 'Bacak kaldırma', uc: 'kalca', bir: 'ort', asagi: 120, yukari: 155, yarim: 140, uyari: 'Daha yukarı.', yer: YER.yan },
  acilma: { ad: 'Pull-apart / ters fly', ozel: 'acilma', asagi: 60, yukari: 140, yarim: 110, uyari: 'Sonuna kadar aç.', yer: YER.karsi },
  basamak: { ad: 'Step-up / kutu', ozel: 'yukselme', asagi: 70, yukari: 135, yarim: 110, uyari: 'Tam çık.', yer: YER.her },
  // ikinci tur (5 Aralık): makineler, kablolar, küçük ve dönme hareketleri. Hiçbiri gerçek kamerayla denenmedi.
  bacakIt: { ad: 'Leg press / hack squat', uc: 'diz', bir: 'min', asagi: 115, yukari: 155, yarim: 140, uyari: 'Daha derin.', yer: YER.makine },
  bacakBuk: { ad: 'Leg curl', uc: 'diz', bir: 'min', asagi: 110, yukari: 150, yarim: 135, uyari: 'Sonuna kadar bük.', yer: YER.makine },
  bacakUzat: { ad: 'Leg extension / Nordic', uc: 'diz', ters: true, bir: 'min', asagi: 35, yukari: 65, yarim: 50, uyari: 'Bacağı tam uzat.', yer: YER.makine },
  kalcaUzat: { ad: 'Bird dog / dead bug', uc: 'kalca', ters: true, bir: 'min', asagi: 35, yukari: 65, yarim: 50, uyari: 'Bacağı tam uzat.', yer: YER.yer },
  karin: { ad: 'Kablo crunch', uc: 'kalca', bir: 'ort', asagi: 110, yukari: 140, yarim: 125, uyari: 'Daha çok kıvrıl.', yer: YER.yan },
  kolIndir: { ad: 'Düz kol pulldown / pullover makinesi', uc: 'omuz', bir: 'min', asagi: 40, yukari: 95, yarim: 70, uyari: 'Kalçaya kadar indir.', yer: YER.yan },
  pullover: { ad: 'Dambıl pullover', uc: 'omuz', ters: true, bir: 'min', asagi: 35, yukari: 75, yarim: 55, uyari: 'Başın arkasına kadar indir.', yer: YER.sehpa },
  kapanma: { ad: 'Kablo crossover / pec deck', ozel: 'acilma', kapali: true, asagi: 40, yukari: 110, yarim: 80, uyari: 'Elleri önde birleştir.', yer: YER.karsi },
  dizAc: { ad: 'Abduktor makinesi', ozel: 'acilma', nokta: 'Diz', tabanN: 'Kalca', olcek: 1.8, asagi: 60, yukari: 140, yarim: 100, uyari: 'Sonuna kadar aç.', yer: 'Telefonu makinenin karşısına, diz hizasına koy. Kalça ve dizler görünsün.' },
  dizKapa: { ad: 'Adduktor makinesi', ozel: 'acilma', nokta: 'Diz', tabanN: 'Kalca', olcek: 1.8, kapali: true, asagi: 40, yukari: 110, yarim: 80, uyari: 'Dizleri birleştir.', yer: 'Telefonu makinenin karşısına, diz hizasına koy. Kalça ve dizler görünsün.' },
  bacakAc: { ad: 'Kickback / yana bacak açma', ozel: 'bacakArasi', tam: 45, asagi: 80, yukari: 135, yarim: 110, uyari: 'Bacağı daha çok aç.', yer: 'Telefonu bel hizasına koy. Geriye itişte yandan, yana açışta karşıdan; iki bacak da görünsün.' },
  yukaridanAsagi: { ad: 'Woodchop / top vurma', ozel: 'elYuk', v0: -1, v1: 0.6, alttan: true, asagi: 40, yukari: 105, yarim: 70, uyari: 'Sonuna kadar indir.', yer: YER.her },
  yatarakEl: { ad: 'Dambıl fly (yatarak)', ozel: 'elYuk', v0: 0.05, v1: 1, asagi: 60, yukari: 140, yarim: 100, uyari: 'Daha aşağı aç.', yer: YER.sehpa },
  disRot: { ad: 'Dış rotasyon (ayakta)', ozel: 'onKol', r0: -0.6, r1: 0.35, bir: 'min', asagi: 50, yukari: 130, yarim: 90, uyari: 'Sonuna kadar çevir.', yer: YER.karsi },
  disRotYan: { ad: 'Dış rotasyon (yan yatarak)', ozel: 'onKol', eksen: 'y', r0: -0.5, r1: 0.4, bir: 'iyi', asagi: 50, yukari: 130, yarim: 90, uyari: 'Sonuna kadar çevir.', yer: 'Telefonu yere, karşına koy. Yüzün kameraya dönük, tüm vücudun görünsün.' },
  silkme: { ad: 'Shrug', ozel: 'silkme', asagi: 60, yukari: 140, yarim: 100, uyari: 'Omuzları kulağa çek.', yer: YER.yakin },
  topuk: { ad: 'Calf raise / pogo', ozel: 'yukselme', oran: 0.13, asagi: 70, yukari: 135, yarim: 110, uyari: 'Parmak ucuna tam çık.', yer: 'Telefonu bel hizasına, sabit bir yere koy. Tüm vücudun görünsün; yerinden oynama.' },
  donus: { ad: 'Russian twist', ozel: 'salinim', esik: 45, asagi: 0, yukari: 0, yarim: 0, uyari: '', yer: 'Telefonu yere, karşına koy. Omuzlar ve eller görünsün.' },
  amut: { ad: 'Amut şınavı', uc: 'dirsek', bir: 'iyi', cevir: true, asagi: 115, yukari: 150, yarim: 135, uyari: 'Daha aşağı.', yer: YER.yer }
};

/* Hareket → kural. durum: iyi = rahat okunması beklenir · dene = kural var, zor koşul (yerde yatış, alet ya da makine kapatması)
   sure = süre tutulur, sayım gerekmez · yok = tek kamerayla okunamaz (neden yazılır) · iki: iki taraf arka arkaya yapılır, sayılan toplamın yarısı set tekrarıdır */
const I = (kural, ek) => Object.assign({ kural, durum: 'iyi' }, ek);
const D = (kural, neden, ek) => Object.assign({ kural, durum: 'dene', neden }, ek);
const Y = (neden) => ({ durum: 'yok', neden });
const SONRA = 'Kuralı henüz yazılmadı.';
export const HARITA = {
  // göğüs
  bench: D('gogus', 'Yatarak; bar ve sehpa kapatabilir. Yandan çek.'), db_bench: D('gogus', 'Yatarak; sehpa kapatabilir. Yandan çek.'), machine_chest: D('gogus', 'Makine; yandan dirsek görünmeli.'),
  db_floor: D('gogus', 'Yerde yatış; yandan çek.'), pushup: I('sinav'), pushup_incline: I('sinav'), park_pushup: I('sinav'), pushup_decline: I('sinav'), diamond: I('sinav'),
  smith_bench: D('gogus', 'Yatarak; makine kapatabilir.'), pec_deck: D('kapanma', 'Makine; karşıdan çek. Pedler ön kolu kapatabilir.'), cable_fly: D('kapanma', 'Karşıdan çek; eller önde birleşir.'), db_fly: D('yatarakEl', 'Sehpada yatarak; yandan çek. Elin omuza göre yüksekliği izlenir.'), band_chest_press: D('gogus', 'Ayakta; yandan çek.'),
  incline_db: D('gogus', 'Eğimli sehpa; yandan çek.'), incline_bb: D('gogus', 'Eğimli sehpa; yandan çek.'), landmine: D('pres', 'Tek kol, öne doğru itiş.'), machine_incline: D('gogus', 'Makine; yandan dirsek görünmeli.'), smith_incline: D('gogus', 'Makine kapatabilir.'),
  // omuz
  ohp: I('pres'), db_ohp: I('pres'), arnold: I('pres'), kb_press: I('pres'), band_ohp: I('pres'), machine_shoulder: D('pres', 'Makine; karşıdan kollar görünmeli.'),
  pike_pushup: D('sinav', 'Kalça yukarıda; yandan çek.'), hs_pushup: D('amut', 'Baş aşağı; görüntü ters çevrilip okunur. Yandan çek.'), dips: D('dips', 'Paralel bar; yandan çek.'),
  lateral: I('yan'), band_lateral: I('yan'), cable_lateral: D('yan', 'Tek kol, kablo.'), machine_lateral: D('yan', 'Makine pedleri kolu kapatabilir.'), cable_upright: D('yan', 'Dirsek yükselişi izlenir.'),
  facepull: D('cekYatay', 'Kablo; yandan çek.'), band_pullapart: D('acilma', 'Karşıdan; eller omuz hizasında.'), rear_fly: D('acilma', 'Öne eğik; karşıdan çek.'), ytw: Y('Yüzüstü; kollar yerden birkaç santim kalkar ve gövdenin arkasında kalır.'), rear_delt_machine: D('acilma', 'Makine; karşıdan çek.'), cable_rear_fly: D('acilma', 'Kablo; karşıdan çek.'),
  ext_rot: D('disRot', 'Karşıdan çek; dirsek gövdede, ön kol dışa döner.', { iki: true }), prone_er: Y('Yüzüstü; ön kol birkaç santim döner, yerde kalır.'), db_ext_rot: D('disRotYan', 'Yan yatarak; yüzün kameraya dönük.', { iki: true }),
  // triceps
  bench_dips: I('dips'), pushdown: D('itis', 'Kablo; karşıdan ya da yandan.'), band_pushdown: D('itis', 'Bant; karşıdan ya da yandan.'), rope_pushdown: D('itis', 'Kablo; karşıdan ya da yandan.'), db_kickback: D('itis', 'Öne eğik; yandan çek.', { iki: true }),
  oh_ext: D('uzatma', 'Yandan çek; ön kol başın arkasına iner.'), cable_oh_ext: D('uzatma', 'Yandan çek.'), skull: D('uzatma', 'Yatarak; yandan çek.'),
  machine_triceps: D('dips', 'Makine; yandan dirsek görünmeli.'), triceps_press_machine: D('dips', 'Makine; yandan dirsek görünmeli.'), triceps_machine: D('itis', 'Makine; yandan dirsek görünmeli.'), close_bench: D('gogus', 'Yatarak; bar ve sehpa kapatabilir.'),
  // sırt
  row: D('cekYatay', 'Öne eğik; yandan çek.'), cs_row: D('cekYatay', 'Sehpa gövdeyi kapatabilir.'), cable_row: D('cekYatay', 'Oturarak; yandan çek.'), machine_row: D('cekYatay', 'Makine; yandan dirsek görünmeli.'),
  db_row: D('cekYatay', 'Tek kol; çalışan kol kameraya dönük.', { iki: true }), kb_row: D('cekYatay', 'Tek kol; çalışan kol kameraya dönük.', { iki: true }), inverted_row: D('cekYatay', 'Yandan çek.'), table_row: D('cekYatay', 'Masa gövdeyi kapatabilir.'), band_row: I('cekYatay'), tbar: D('cekYatay', 'Öne eğik; yandan çek.'),
  pullup: I('cekDikey'), chinup: I('cekDikey'), assisted_pullup: I('cekDikey'), negative_pullup: D('cekDikey', 'Yalnız iniş sayılır.'), band_pulldown: I('cekDikey'),
  lat: D('cekDikey', 'Makine; arkadan ya da karşıdan.'), close_lat: D('cekDikey', 'Makine; arkadan ya da karşıdan.'), machine_pulldown: D('cekDikey', 'Makine; arkadan ya da karşıdan.'), assisted_machine: D('cekDikey', 'Makine platformu bacakları kapatır; kollar görünmeli.'),
  straight_pulldown: D('kolIndir', 'Kablo; yandan çek. Kol düz iner.'), machine_pullover: D('kolIndir', 'Makine; yandan çek. Pedler dirseği kapatabilir.'), db_pullover: D('pullover', 'Sehpada yatarak; yandan çek.'), cable_pullover_rope: D('kolIndir', 'Kablo; yandan çek. Kol düz iner.'),
  db_shrug: D('silkme', 'Hareket birkaç santim; yakından, karşıdan çek. Baş sabit kalmalı.'), bb_shrug: D('silkme', 'Hareket birkaç santim; yakından, karşıdan çek. Baş sabit kalmalı.'),
  // biceps
  curl: I('curl'), hammer: I('curl'), bb_curl: I('curl'), band_curl: I('curl'), cable_curl: D('curl', 'Kablo; karşıdan.'), rope_hammer: D('curl', 'Kablo; karşıdan.'), incline_curl: D('curl', 'Eğimli sehpa; yandan çek.'),
  preacher: D('curl', 'Yandan çek; ped üst kolu kapatır, ön kol görünmeli.'), machine_curl: D('curl', 'Makine; yandan çek, ön kol görünmeli.'),
  // bacak
  squat: I('diz'), front_squat: I('diz'), box_squat: I('diz'), goblet: I('diz'), goblet_box: I('diz'), bw_squat: I('diz'), chair_squat: I('diz'), kb_goblet: I('diz'), band_squat: I('diz'),
  smith_squat: D('diz', 'Makine çerçevesi kapatabilir.'), spanish_squat: D('diz', 'Geriye yaslanarak; yandan çek.'), squat_jump: D('diz', 'Hızlı; sıçrama.'), legpress: D('bacakIt', 'Makine; yandan çek. Diz ve ayak bileği görünmeli.'), hack: D('bacakIt', 'Makine; yandan çek. Omuz pedleri üst gövdeyi kapatır.'),
  split_squat: I('hamle', { iki: true }), bw_split: I('hamle', { iki: true }), rev_lunge: I('hamle', { iki: true }), lateral_lunge: D('hamle', 'Yana adım; karşıdan çek.', { iki: true }), lunge: D('hamle', 'Yürüyerek kadrajdan çıkılır; yerinde yap.', { iki: true }),
  step_up: D('basamak', 'Kalçanın yükselişi izlenir.', { iki: true }), bw_step_up: D('basamak', 'Kalçanın yükselişi izlenir.', { iki: true }), box_jump: D('basamak', 'Kutuya çıkış izlenir.'),
  deadlift: D('mentese', 'Plakalar bacağı kapatabilir; yandan çek.', { alttan: true }), sumo_deadlift: D('mentese', 'Plakalar bacağı kapatabilir; yandan çek.', { alttan: true }), kb_deadlift: I('mentese', { alttan: true }),
  rdl: D('mentese', 'Plakalar kapatabilir; yandan çek.'), db_rdl: I('mentese'), good_morning: D('mentese', 'Yandan çek.'), kb_swing: D('mentese', 'Hızlı, savurma.'), back_ext: D('mentese', 'Makine bacakları kapatır.'), cable_pullthrough: D('mentese', 'Kablo; yandan çek.'),
  sl_rdl: D('mentese', 'Tek bacak; yandan çek.', { iki: true }), sl_rdl_bw: D('mentese', 'Tek bacak; yandan çek.', { iki: true }),
  glute_bridge: D('kopru', 'Yerde yatış; yandan çek.'), sl_bridge: D('kopru', 'Yerde yatış; yandan çek.', { iki: true }), db_hipthrust: D('kopru', 'Yandan çek.'), hipthrust: D('kopru', 'Bar kalçayı kapatabilir; yandan çek.'),
  hipthrust_machine: D('kopru', 'Makine kemeri kalçayı kapatabilir; yandan çek.'), glute_kickback: D('bacakAc', 'Kablo; yandan çek. İki uyluk arasındaki açı izlenir.', { iki: true }), glute_machine: D('bacakAc', 'Makine; yandan çek. İki uyluk arasındaki açı izlenir.', { iki: true }),
  legcurl: D('bacakBuk', 'Makine; yandan çek. Ped bileği kapatabilir.'), seated_legcurl: D('bacakBuk', 'Makine; yandan çek. Ped bileği kapatabilir.'), legext: D('bacakUzat', 'Makine; yandan çek.'), nordic: D('bacakUzat', 'Diz üstü; yandan çek. Gövdenin öne inişi diz açısından okunur.'), slider_curl: D('bacakBuk', 'Yerde yatış; yandan çek.'),
  calf: D('topuk', 'Hareket birkaç santim; kalçanın yükselişi izlenir.'), sl_calf: D('topuk', 'Hareket birkaç santim; kalçanın yükselişi izlenir.', { iki: true }), seated_calf: Y('Oturarak; yalnız topuk birkaç santim kalkar, ped dizi kapatır.'), legpress_calf: Y('Yalnız ayak ucu birkaç santim oynar; kızak ayağı kapatır.'), machine_calf: D('topuk', 'Makine; hareket birkaç santim. Kalçanın yükselişi izlenir.'),
  copenhagen: Y('Yan plank duruşunda kalça birkaç santim inip kalkar; güvenilir ayırt edilmez.'), copenhagen_kisa: Y('Yan plank duruşunda kalça birkaç santim inip kalkar; güvenilir ayırt edilmez.'), adductor_machine: D('dizKapa', 'Makine; karşıdan çek. Dizler arası mesafe izlenir.'), band_walk: Y('Yana adımlarla kadrajdan çıkılır.'), side_lying_abd: D('bacakAc', 'Yan yatarak; yüzün kameraya dönük.', { iki: true }), abductor_machine: D('dizAc', 'Makine; karşıdan çek. Dizler arası mesafe izlenir.'), cable_abduction: D('bacakAc', 'Kablo; karşıdan çek.', { iki: true }),
  // karın
  leg_raise: D('bacakKaldir', 'Yerde yatış; yandan çek.'), hanging_raise: D('bacakKaldir', 'Barda asılı; yandan çek.'), bar_leg_raise: D('bacakKaldir', 'Barda asılı; yandan çek.'),
  crunch: Y('Omuzlar yerden birkaç santim kalkar; yerde yatarken güvenilir ayırt edilmez.'), deadbug: D('kalcaUzat', 'Yerde yatış; yandan çek. Uzanan bacak sayılır.', { iki: true }), birddog: D('kalcaUzat', 'Dört ayak; yandan çek. Uzanan bacak sayılır.', { iki: true }), cable_crunch: D('karin', 'Diz üstü; yandan çek.'), ab_machine: Y('Oturarak gövde 20–30 derece kıvrılır; pedler göğsü ve kolları kapatır.'),
  pallof: D('gogus', 'Yandan çek; kolların öne uzaması sayılır.'), band_pallof: D('gogus', 'Yandan çek; kolların öne uzaması sayılır.'), woodchop: D('yukaridanAsagi', 'Ellerin yukarıdan aşağı gidişi izlenir.', { iki: true }), band_woodchop: D('yukaridanAsagi', 'Ellerin yukarıdan aşağı gidişi izlenir.', { iki: true }), russian_twist: D('donus', 'Karşıdan çek; ellerin sağa sola gidişi izlenir. Her dokunuş bir sayılır.'), mb_rot_throw: Y('Top atışı ve dönme; hareket tek yönlü ve çok hızlı.'),
  // sıçrama
  pogo: D('topuk', 'Küçük ve hızlı sıçrama; kalçanın yükselişi izlenir.'), drop_landing: D('basamak', 'Kutuya her çıkış bir tekrar sayılır; iniş ayrıca ölçülmez.'), broad_jump: Y('Öne sıçrama; kadrajdan çıkılır.'), lateral_bound: Y('Yana sıçrama; kadrajdan çıkılır.'), mb_chest_pass: D('gogus', 'Hızlı; yandan çek. Kolların uzaması sayılır.'), mb_slam: D('yukaridanAsagi', 'Hızlı; ellerin yukarıdan aşağı gidişi izlenir.')
};
// bir hareketin kamera bilgisi; tip: kütüphanedeki tip (s = süreli, k = koşu/kardiyo)
export function kameraBilgi(id, tip) {
  const kok = String(id).split('#')[0];
  if (tip === 's' || tip === 'k') return { durum: 'sure' };
  return HARITA[kok] || { durum: 'yok', neden: SONRA };
}

function aci(a, b, c, en) {
  const abx = (a.x - b.x) * en, aby = a.y - b.y, cbx = (c.x - b.x) * en, cby = c.y - b.y;
  let g = Math.abs((Math.atan2(aby, abx) - Math.atan2(cby, cbx)) * 180 / Math.PI); if (g > 180) g = 360 - g; return g;
}
const gor = (p) => (p ? (p.visibility == null ? 1 : p.visibility) : 0);
const kis = (v) => Math.max(0, Math.min(1, v));

// tek ölçü için durum makinesi
// Kişisel derinlik: aynı derinlikte iki yarım tekrar arka arkaya gelirse kişinin hareket açıklığı öğrenilir,
// o iki tekrar sayılır ve bundan sonra o derinlik yeterli olur. Oturum boyunca kural ve taraf başına saklanır.
const OGREN = {};
export function ogrenSifirla() { Object.keys(OGREN).forEach((k) => delete OGREN[k]); }
export const ogrenilen = (kuralAd) => Object.keys(OGREN).filter((k) => k.indexOf(kuralAd + ':') === 0).map((k) => OGREN[k]);
// Tek karelik sıçramaları (modelin bir karede uzvu yanlış yere koyması) eler. Saniyede ~18 karede en hızlı gerçek
// hareket kare başına ~30 derece; 50'den büyük atlama bir kare bekletilir, sonraki kare de oradaysa ikisi de kabul edilir.
const SICRA = 50;
function suz(z, g) {
  if (z.kabul == null || Math.abs(g - z.kabul) <= SICRA) { z.bek = null; z.kabul = g; return g; }
  if (z.bek != null && Math.abs(g - z.bek) <= SICRA / 2) { z.bek = null; z.kabul = g; return g; }
  z.bek = g; return null;
}

class Makine {
  constructor(h, anahtar) { this.h = h; this.anahtar = anahtar; this.sayi = 0; this.yarimSayi = 0; this.durum = 'bekle'; this.y = null; this.enAz = 999; this.sonTekrar = -1e9; this.son = {}; this.diplar = []; }
  get asagi() { const k = OGREN[this.anahtar]; return k != null ? k : this.h.asagi; }
  isle(g, t) {
    const h = this.h; const o = { yeni: false, yarim: false }; const m = suz(this.son, g); if (m == null) return o;
    this.y = this.y == null ? m : this.y * 0.3 + m * 0.7; const y = this.y;
    if (this.durum === 'bekle') { if (y > h.yukari) this.durum = 'ust'; else if (h.alttan && y < h.asagi) { this.durum = 'alt'; this.enAz = y; } return o; }
    if (this.durum === 'ust') { if (y < h.yarim) { this.durum = 'iniyor'; this.enAz = y; } return o; }
    this.enAz = Math.min(this.enAz, y);
    if (this.durum === 'iniyor' && y < this.asagi) this.durum = 'alt';
    if (y > h.yukari) {
      if (this.durum === 'alt') { if (t - this.sonTekrar >= MIN_TEKRAR_MS) { this.sayi++; o.yeni = true; this.sonTekrar = t; } this.diplar = []; }
      else {
        this.yarimSayi++; o.yarim = true;
        // açıklığın en az %60'ı yapıldıysa ve son iki dip birbirine yakınsa: bu kişinin derinliği bu
        const acik = h.yukari - this.enAz, tam = h.yukari - h.asagi;
        if (acik >= 0.6 * tam && this.enAz <= h.asagi + 0.5 * (h.yarim - h.asagi) && t - this.sonTekrar >= MIN_TEKRAR_MS) {
          this.diplar.push(this.enAz); if (this.diplar.length > 2) this.diplar.shift();
          if (this.diplar.length === 2 && Math.abs(this.diplar[0] - this.diplar[1]) <= 10) {
            OGREN[this.anahtar] = Math.min(h.yarim - 3, Math.max(this.diplar[0], this.diplar[1]) + 4);
            this.sayi += 2; this.yarimSayi -= 2; o.yeni = true; o.yarim = false; o.ogrendi = true; o.ek = 2; this.sonTekrar = t; this.diplar = [];
          }
        } else this.diplar = [];
      }
      this.durum = 'ust';
    }
    return o;
  }
}

// sağa sola salınım (Russian twist): el orta çizgiden eşik kadar yana geçince, yön her değiştiğinde bir sayılır
class Salinim {
  constructor(h) { this.h = h; this.sayi = 0; this.yarimSayi = 0; this.durum = 'bekle'; this.y = null; this.yon = 0; this.sonTekrar = -1e9; }
  isle(g, t) {
    const o = { yeni: false, yarim: false }; this.son = this.son || {}; const m = suz(this.son, g); if (m == null) return o;
    this.y = this.y == null ? m : this.y * 0.3 + m * 0.7;
    const yon = this.y > this.h.esik ? 1 : this.y < -this.h.esik ? -1 : 0;
    if (yon && yon !== this.yon) { this.yon = yon; if (t - this.sonTekrar >= MIN_TEKRAR_MS) { this.sayi++; o.yeni = true; this.sonTekrar = t; this.durum = 'ust'; } }
    return o;
  }
}

export class Sayac {
  // kuralAd: KURAL anahtarı · mod: 'birlikte' | 'ayri' (yalnız taraf: true kurallarda) · ek: { alttan }
  constructor(kuralAd, mod, ek) { this.ayar(kuralAd, mod, ek); }
  ayar(kuralAd, mod, ek) {
    this.kuralAd = KURAL[kuralAd] ? kuralAd : 'diz'; this.ek = ek || {};
    this.h = Object.assign({}, KURAL[this.kuralAd], this.ek.alttan ? { alttan: true } : {});
    this.mod = this.h.taraf && mod === 'ayri' ? 'ayri' : 'birlikte';
    const a = this.kuralAd + ':';
    this.m = this.mod === 'ayri' ? { l: new Makine(this.h, a + 'l'), r: new Makine(this.h, a + 'r') } : { t: this.h.ozel === 'salinim' ? new Salinim(this.h) : new Makine(this.h, a + 't') };
    this.hazir = false; this.kosulTamam = true; this.taban = {};
  }
  sifirla() { this.ayar(this.kuralAd, this.mod, this.ek); }
  get sayi() { return Object.values(this.m).reduce((a, x) => a + x.sayi, 0); }
  get yarim() { return Object.values(this.m).reduce((a, x) => a + x.yarimSayi, 0); }
  get taraflar() { return this.mod === 'ayri' ? { l: this.m.l.sayi, r: this.m.r.sayi } : null; }
  get durum() { return Object.values(this.m).map((x) => x.durum).join('/'); }
  get dinlenik() { return Object.values(this.m).every((x) => x.durum === 'bekle' || x.durum === 'ust'); }
  // bir karenin noktaları → { yeni, yarim, olcu, hazir, kosul, taraf }
  isle(lm, en, t) {
    const h = this.h; const P = (ad) => lm[N[ad]];
    const var_ = (ad) => { const p = P(ad); return gor(p) >= GORUNUR && p.x > -0.02 && p.x < 1.02 && p.y > -0.02 && p.y < 1.02; };
    const sonuc = { yeni: false, yarim: false, olcu: null, hazir: false, kosul: true };
    const dinlenik = this.dinlenik;
    const olc = { l: null, r: null }; const gv = { l: 0, r: 0 }; let tek = null;
    if (h.ozel === 'acilma') {
      // iki nokta (bilek, diz) arası mesafenin taban (omuz, kalça) genişliğine oranı: 1 = yan yana, ~3,2 = açık
      const nk = h.nokta || 'Bilek', tb = h.tabanN || 'Omuz';
      if (['l' + tb, 'r' + tb, 'l' + nk, 'r' + nk].every(var_)) {
        const uz = (a, b) => Math.hypot((P(a).x - P(b).x) * en, P(a).y - P(b).y); const og = uz('l' + tb, 'r' + tb);
        if (og > 0.04) { const k = kis((uz('l' + nk, 'r' + nk) / og - 1) / (h.olcek || 2.2)); tek = h.kapali ? 180 * k : 180 - 180 * k; }
      }
    } else if (h.ozel === 'yukselme') {
      // kalçanın ayaktaki yüksekliğine göre yükselişi, uyluk boyuna oranla
      const yl = ['l', 'r'].filter((s) => var_(s + 'Kalca') && var_(s + 'Diz'));
      if (yl.length) {
        const ky = yl.reduce((a, s) => a + P(s + 'Kalca').y, 0) / yl.length; const uy = yl.reduce((a, s) => a + (P(s + 'Diz').y - P(s + 'Kalca').y), 0) / yl.length;
        const T = this.taban; if (dinlenik) { T.y = T.y == null ? ky : T.y * 0.97 + ky * 0.03; T.u = Math.max((T.u || 0) * 0.995, uy); }
        if (T.y != null && T.u > 0.03) tek = 180 - 180 * kis((T.y - ky) / ((h.oran || 0.6) * T.u));
      }
    } else if (h.ozel === 'bacakArasi') {
      // iki uyluğun doğrultuları arasındaki açı (0 = bacaklar yan yana)
      if (['lKalca', 'rKalca', 'lDiz', 'rDiz'].every(var_)) {
        const yon = (s) => Math.atan2(P(s + 'Diz').y - P(s + 'Kalca').y, (P(s + 'Diz').x - P(s + 'Kalca').x) * en);
        let a = Math.abs(yon('l') - yon('r')) * 180 / Math.PI; if (a > 180) a = 360 - a;
        tek = 180 - 180 * kis(a / (h.tam || 45));
      }
    } else if (h.ozel === 'elYuk') {
      // elin omuza göre yüksekliği, gövde boyuna oranla (yatarken de çalışsın diye gövde boyu iki boyutlu alınır)
      const yl = ['l', 'r'].filter((s) => var_(s + 'Bilek') && var_(s + 'Omuz') && var_(s + 'Kalca'));
      if (yl.length) {
        const v = yl.reduce((a, s) => a + (P(s + 'Omuz').y - P(s + 'Bilek').y) / Math.max(0.05, Math.hypot((P(s + 'Omuz').x - P(s + 'Kalca').x) * en, P(s + 'Omuz').y - P(s + 'Kalca').y)), 0) / yl.length;
        tek = 180 * kis((v - h.v0) / (h.v1 - h.v0));
      }
    } else if (h.ozel === 'silkme') {
      // omuz çizgisi ile burun arası dikey mesafe, omuz genişliğine oranla; dinlenirkenki değere göre azalış
      if (['lOmuz', 'rOmuz', 'burun'].every(var_)) {
        const og = Math.hypot((P('lOmuz').x - P('rOmuz').x) * en, P('lOmuz').y - P('rOmuz').y);
        if (og > 0.04) { const o = ((P('lOmuz').y + P('rOmuz').y) / 2 - P('burun').y) / og; const T = this.taban; if (dinlenik) T.o = T.o == null ? o : T.o * 0.97 + o * 0.03; if (T.o > 0.1) tek = 180 - 180 * kis((T.o - o) / (0.2 * T.o)); }
      }
    } else if (h.ozel === 'salinim') {
      // ellerin omuz ortasından yana sapması, omuz genişliğinin yüzdesi (işaretli)
      const el = ['l', 'r'].filter((s) => var_(s + 'Bilek'));
      if (var_('lOmuz') && var_('rOmuz') && el.length) {
        const og = Math.hypot((P('lOmuz').x - P('rOmuz').x) * en, P('lOmuz').y - P('rOmuz').y); const ex = el.reduce((a, s) => a + P(s + 'Bilek').x, 0) / el.length;
        if (og > 0.04) tek = 100 * (ex - (P('lOmuz').x + P('rOmuz').x) / 2) * en / og;
      }
    } else if (h.ozel === 'onKol') {
      // dış rotasyon: ön kolun dirsekten sapması, üst kol boyuna oranla. Ayakta yana (x), yan yatarken yukarı (y)
      const orta = var_('lOmuz') && var_('rOmuz') ? (P('lOmuz').x + P('rOmuz').x) / 2 : null;
      ['l', 'r'].forEach((s) => {
        if (!['Omuz', 'Dirsek', 'Bilek'].every((x) => var_(s + x))) return;
        const O = P(s + 'Omuz'), Dr = P(s + 'Dirsek'), B = P(s + 'Bilek'); const ust = Math.hypot((O.x - Dr.x) * en, O.y - Dr.y); if (ust < 0.03) return;
        let r;
        if (h.eksen === 'y') r = (Dr.y - B.y) / ust;
        else { if (orta == null || Math.abs(B.y - Dr.y) > 0.6 * ust) return; r = (B.x - Dr.x) * en * (Dr.x >= orta ? 1 : -1) / ust; } // kol sarkıyorsa (çalışmayan kol) alınmaz
        olc[s] = 180 * kis((h.r1 - r) / (h.r1 - h.r0)); gv[s] = Math.min(gor(O), gor(Dr), gor(B));
      });
    } else {
      const u = UC[h.uc];
      ['l', 'r'].forEach((s) => {
        const ad = u.map((x) => s + x); if (!ad.every(var_)) return;
        let g = aci(P(ad[0]), P(ad[1]), P(ad[2]), en); if (h.ters) g = 180 - g;
        // omuz pres: el omuzdan aşağıdaysa (kollar yanda sarkıyor) uzatma sayılmaz
        if (h.elUstte && P(s + 'Bilek').y > P(s + 'Omuz').y + 0.02) g = 180;
        olc[s] = g; gv[s] = Math.min.apply(null, ad.map((x) => gor(P(x))));
      });
      if (h.kisalma && this.mod !== 'ayri') {
        const c = h.kisalma.cift; const T = this.taban;
        ['l', 'r'].forEach((s) => {
          if (!var_(s + c[0]) || !var_(s + c[1])) return; const dy = P(s + c[1]).y - P(s + c[0]).y;
          if (dinlenik) T[s] = Math.max((T[s] || 0) * 0.995, dy);
          if (T[s] > 0.03) { const k = h.kisalma.taban + (180 - h.kisalma.taban) * kis(dy / T[s]); olc[s] = olc[s] == null ? k : Math.min(olc[s], k); }
        });
      }
    }
    const lst = ['l', 'r'].filter((s) => olc[s] != null);
    this.hazir = tek != null || lst.length > 0;
    // koşul: şınavda gövde dik duruyorsa (ayakta, diz üstü) sayma
    if (h.kosul === 'dikDegil' && this.hazir) {
      const s = gv.l >= gv.r ? 'l' : 'r';
      if (var_(s + 'Kalca') && var_(s + 'Omuz')) { const dy = P(s + 'Kalca').y - P(s + 'Omuz').y; const dx = Math.abs(P(s + 'Kalca').x - P(s + 'Omuz').x) * en; if (dy > 0.12 && dx < 0.6 * dy) { this.kosulTamam = false; sonuc.kosul = false; return sonuc; } }
    }
    this.kosulTamam = true; sonuc.hazir = this.hazir;
    if (!this.hazir) return sonuc;
    const isleM = (m, g, taraf) => { if (g == null) return; const o = m.isle(g, t); if (o.yeni && taraf) sonuc.taraf = taraf; sonuc.yeni = sonuc.yeni || o.yeni; sonuc.yarim = sonuc.yarim || o.yarim; if (o.ogrendi) sonuc.ogrendi = true; };
    if (tek != null) { sonuc.olcu = tek; isleM(this.m.t, tek); return sonuc; }
    if (this.mod === 'ayri') { isleM(this.m.l, olc.l, 'l'); isleM(this.m.r, olc.r, 'r'); sonuc.olcu = Math.min.apply(null, lst.map((s) => olc[s])); return sonuc; }
    let g;
    if (h.bir === 'min') g = Math.min.apply(null, lst.map((s) => olc[s]));
    else if (h.bir === 'iyi') g = olc[lst.reduce((a, s) => (gv[s] > gv[a] ? s : a), lst[0])];
    else g = lst.reduce((a, s) => a + olc[s], 0) / lst.length;
    sonuc.olcu = g; isleM(this.m.t, g); return sonuc;
  }
}

// çizgi figür: kobalt kafa, kobalt çizgiler; görünmeyen noktalar çizilmez
const BAG = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];
export function ciz(ctx, lm, w, h, ayna, hazir) {
  ctx.clearRect(0, 0, w, h); if (!lm) return;
  const X = (p) => (ayna ? 1 - p.x : p.x) * w, Y = (p) => p.y * h;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = hazir ? '#4A63FF' : 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(3, w / 90);
  BAG.forEach(([a, b]) => { const p = lm[a], q = lm[b]; if (gor(p) < GORUNUR || gor(q) < GORUNUR) return; ctx.beginPath(); ctx.moveTo(X(p), Y(p)); ctx.lineTo(X(q), Y(q)); ctx.stroke(); });
  const bas = lm[0]; if (gor(bas) >= GORUNUR) { ctx.fillStyle = hazir ? '#4A63FF' : 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(X(bas), Y(bas), Math.max(8, w / 34), 0, Math.PI * 2); ctx.fill(); }
}

// model: önce GPU, olmazsa CPU. tur 'hassas' = Pose Landmarker Full (daha doğru, ~2 kat yavaş), 'hizli' = Lite
const modelSoz = {};
export function modelYukle(kok, tur) {
  tur = tur === 'hizli' ? 'hizli' : 'hassas'; if (modelSoz[tur]) return modelSoz[tur];
  const dosya = tur === 'hizli' ? 'pose_landmarker_lite.task' : 'pose_landmarker_full.task';
  const soz = modelSoz[tur] = (async () => {
    const v = await import(kok + 'vision_bundle.js');
    const fs = await v.FilesetResolver.forVisionTasks(kok.replace(/\/$/, ''));
    const kur = (delegate) => v.PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: kok + dosya, delegate }, runningMode: 'VIDEO', numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
    try { return { lm: await kur('GPU'), islemci: 'GPU', tur }; } catch (e) { return { lm: await kur('CPU'), islemci: 'CPU', tur }; }
  })();
  soz.catch(() => { delete modelSoz[tur]; });
  return soz;
}
