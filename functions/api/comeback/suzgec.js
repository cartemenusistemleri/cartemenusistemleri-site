// COMEBACK. — isim, kullanıcı adı ve biyografi süzgeci (ortak modül; uç değildir).
// Küfür, hakaret ve resmi hesap taklidi. Türkçe ve İngilizce; rakamla (s1kt1r), ayraçla (s.i.k.t.i.r)
// ve harf uzatarak (siiiktir) yazım da yakalanır. Hem kayıt/değişiklik anında hem yönetim taramasında aynı kural çalışır.
// Yanlış yakalamayı azaltmak için kısa ve başka kelimelerin içinde geçen kökler ("nazi" → Nazım, "sik" → klasik)
// yalnızca tek başına bir parça olduklarında sayılır.

// harfe çevirme: Türkçe harfler sadeleşir, harf yerine kullanılan rakam ve işaretler harfe döner.
// iKoru: "ı" olduğu gibi kalır. İsim ve biyografide Türkçe kökler böyle aranır; "sıkıcı", "sıkıştı", "sıkı" gibi
// masum kelimeler takılmaz. (Kullanıcı adında "ı" olamaz, orada her şey sadeleşir.)
export const sade = (v, iKoru) => String(v || '').toLocaleLowerCase('tr')
  .replace(/ı/g, iKoru ? 'ı' : 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .replace(/[0@4]/g, (c) => ({ 0: 'o', '@': 'a', 4: 'a' }[c])).replace(/[1!]/g, 'i').replace(/3/g, 'e').replace(/[5$]/g, 's').replace(/7/g, 't');
const tekrarsiz = (s) => s.replace(/([a-z])\1+/g, '$1');   // "siiiktir" → "siktir"

// kelimenin içinde de geçse sayılan kökler
const TR = 'amk|amq|orospu|orosbu|oruspu|orspu|siktir|sikerim|sikeyim|sikicem|sikecem|sikic|sikis|sikik|sikim|sikem|yarrak|yarak|yarram|tassak|tasak|ibne|pezevenk|pezeveng|kahpe|kevase|fahise|gavat|godos|amina(ko|ke|go|sok)|amcik|amcuk|anani|bacini|surtuk|kaltak|serefsiz|yavsak|got(un|veren|lek|os)|gotu(m|ne|nu)?$';
const EN = 'fuck|fvck|phuck|fuxk|fucc|shit|bitch|biatch|cunt|nigger|nigga|faggot|whore|slut|pussy|asshole|dickhead|cocksuck|wanker|bastard|retard|porn|rapist|pedophil|pedofil|neonazi|hitler|penis|vagina|blowjob|handjob|dildo|jizz|milf|hentai|tranny|xxx';
const KUFUR_TR = new RegExp('(' + TR + ')'); const KUFUR_EN = new RegExp('(' + EN + ')');
// yalnızca tek başına parça olduğunda sayılanlar (kullanıcı adında nokta, alt çizgi ve rakam parçaları ayırır)
const TAM_KADI = new Set(['sik', 'aq', 'kkk', 'tits', 'fag', 'kike', 'spic', 'chink', 'nazi', 'nazis']);
const TAM_AD = new Set(['kkk', 'nazi', 'nazis']);
// isim ve biyografide Türkçe harfiyle yazılmış kısa küfürler ("sık", "pic" gibi masum yazımlar takılmasın diye ham metinde aranır)
const KUFUR_KELIME = /(^|[^a-zçğıöşü])(sik|siki|aq|amk|oç|piç|göt)([^a-zçğıöşü]|$)/;
const TAKLIT = /(comeback|admin|yonetic|yonetim|destek|resmi|official|moderat|anthropic)/;

const kotu = (re, t) => re.test(t) || re.test(tekrarsiz(t));

// isim ve biyografide harf harf ayrılmış yazım ("s i k t i r"): tek harflik parçalar birleştirilip yeniden bakılır
const harfHarf = (s) => (s.match(/(?:^|[^a-z])((?:[a-z][^a-z]+){2,}[a-z])(?![a-z])/g) || []).some((m) => { const w = m.replace(/[^a-z]/g, ''); return kotu(KUFUR_TR, w) || kotu(KUFUR_EN, w) || TAM_KADI.has(w); });

// v: denetlenecek yazı · kadiMi: kullanıcı adı mı (tek parça, bitişik aranır) yoksa isim/biyografi mi (kelime kelime)
// Dönüş: sorun yoksa '', varsa kullanıcıya gösterilecek kısa neden.
export function isimHata(v, kadiMi) {
  const s = sade(v); const bitisik = s.replace(/[^a-z]/g, ''); const ham = String(v || '').toLocaleLowerCase('tr');
  const parca = s.split(/[^a-z]+/).filter(Boolean);
  const kufur = kadiMi
    ? (kotu(KUFUR_TR, bitisik) || kotu(KUFUR_EN, bitisik) || parca.some((w) => TAM_KADI.has(w) || TAM_KADI.has(tekrarsiz(w))))
    : (sade(v, true).split(/[^a-zı]+/).some((w) => w && kotu(KUFUR_TR, w)) || parca.some((w) => kotu(KUFUR_EN, w) || TAM_AD.has(w)) || KUFUR_KELIME.test(ham) || harfHarf(s));
  if (kufur) return 'Bu ifade kullanılamaz.';
  if (kadiMi && TAKLIT.test(bitisik)) return 'Resmi hesap gibi görünen adlar kullanılamaz.';
  if (!kadiMi && /comeback|admin|yonetici|moderator/.test(bitisik)) return 'Resmi hesap gibi görünen adlar kullanılamaz.';
  return '';
}
