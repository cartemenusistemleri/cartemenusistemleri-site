// COMEBACK. cam katmanı (7 Aralık 2026). Batu: "liquid glass'a bayıldım; ordan ekleyebileceğimiz her şeyi ekleyelim."
// Liquid Glass UI (MIT, Bilal Abdullah Gürşen, github.com/bilalgursen/liquid-glass) bileşenleri birebir kopyalandı (components/liquid-glass).
// Uygulama React'sız; bu köprü uygulamanın kendi öğelerini yerinde camla giydirir, uygulamanın data-act tıklamaları aynen çalışır.
import type { CSSProperties, ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { GlassLens } from './components/liquid-glass/glass-lens'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassStyles, GlassLayer } from './components/liquid-glass/glass-layer'
import { GlassCard } from './components/liquid-glass/glass-card'
import { GlassToaster, toast as camToast } from './components/liquid-glass/glass-toast'
import { Switch } from './components/liquid-glass/controls/Switch'
import './cam.css'

declare global { interface Window { cbCam?: { sweep?: (el: Element, change: () => void) => void; bitir?: () => boolean; bitirOlur?: () => boolean; toast?: (m: string, geri?: { label: string; onAction: () => void }) => void; setMenu?: (cip: HTMLElement, m: { baslik: string; alt: string; satirlar: string }) => boolean } } }

const kokler = new Map<Element, Root>()
const ciz = (yer: Element, el: ReactElement) => { let r = kokler.get(yer); if (!r) { r = createRoot(yer); kokler.set(yer, r) } r.render(el) }
const temizle = () => { for (const [y, r] of kokler) if (!y.isConnected) { r.unmount(); kokler.delete(y) } }

// stiller bir kez
{ const s = document.createElement('span'); s.hidden = true; document.body.appendChild(s); ciz(s, <GlassStyles />) }

// 1) alt çubuk: sürgülü cam mercek
function navGiydir() {
  const nav = document.getElementById('nav'); if (!nav) return
  nav.setAttribute('data-glass-host', ''); nav.classList.add('cam-nav')
  let y = nav.querySelector(':scope > .cam-lens')
  if (!y) { y = document.createElement('span'); y.className = 'cam-lens'; y.setAttribute('aria-hidden', 'true'); nav.prepend(y) }
  let sec: string | null = null
  nav.querySelectorAll<HTMLAnchorElement>('a[data-tab]').forEach((a) => {
    a.setAttribute('role', 'tab'); const on = a.getAttribute('aria-current') === 'page'; a.setAttribute('aria-selected', String(on))
    let h = a.querySelector(':scope > [data-glass-highlight]')
    if (on) { sec = a.dataset.tab || null; if (!h) { h = document.createElement('span'); h.setAttribute('data-glass-highlight', ''); h.className = 'cam-vurgu'; a.prepend(h) } } else if (h) h.remove()
  })
  ciz(y, <GlassLens value={sec} />)
}

// 2) düğmeler: Batu 20:19 "butonları güzel yapmışsın, hepsine uygula" → bütün .btn düğmeler ve .btn bağlantılar renkli cam (rengini kendi arka planından alır; çerçeveliler beyaz cam)
function dugmeGiydir(b: HTMLElement) {
  if (b.closest('[data-cam-kok]') || kaydetMi(b)) return
  const kap = document.createElement('span'); kap.dataset.camKok = 'dugme'; kap.style.display = 'contents'
  b.replaceWith(kap)
  const at = ozellik(b); const ic = <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: b.innerHTML }} />
  ciz(kap, <GlassButton asChild material="tinted">{b.tagName === 'A' ? <a {...at}>{ic}</a> : <button {...at}>{ic}</button>}</GlassButton>)
}
function ozellik(b: Element) {
  const at: Record<string, unknown> = {}
  for (const a of Array.from(b.attributes)) {
    if (a.name === 'class') at.className = a.value
    else if (a.name === 'style') at.style = Object.fromEntries(a.value.split(';').map((x) => x.split(':')).filter((x) => x.length > 1).map(([k, ...v]) => [k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v.join(':').trim()]))
    else if (a.name === 'tabindex') at.tabIndex = a.value
    else if (a.name === 'disabled') at.disabled = true
    else at[a.name] = a.value
  }
  return at
}

// 3) antrenmanı bitir: Batu (7 Aralık 20:16) kaydırmayı istemedi; eski çift dokunuş (app.js) aynen, düğme diğerleri gibi cam. İkinci dokunuşta sayfa kobalt dalgayla döner (app.js → cbCam.sweep).

// 4) cam kart: arkasında hareket eden bir şey olan küçük kart (ana sayfada Nokta'nın odası; Batu 7 Aralık: "noktayı ufak bir karede, kartın içinde gibi")
function kartGiydir(k: HTMLElement) {
  if (k.dataset.camKok) return
  const ic = k.innerHTML; k.dataset.camKok = 'kart'; k.innerHTML = ''
  ciz(k, <GlassCard live={k.dataset.camKart === 'canli'} className="cam-kart-ic rounded-[20px]"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ic }} /></GlassCard>)
}

// 5) bildirim: kitin cam bildirimi, altta ve alt çubuğun üstünde (kural: üstten bildirim yok)
let toastKuruldu = false
function bildir(m: string, geri?: { label: string; onAction: () => void }) {
  if (!toastKuruldu) { toastKuruldu = true; const y = document.createElement('div'); y.className = 'cam-toast-kok'; document.body.appendChild(y); ciz(y, <GlassToaster side="bottom" align="center" offset={92} gather={false} />) }
  if (geri) camToast(m, { action: { label: geri.label, onAction: geri.onAction } } as never); else camToast(m)
}

// 6) anahtarlar: kitin Switch'i (satır düğmesi tıklamayı yapar; anahtar yalnız gösterir). Uygulama ekranı yeniden çizse de aynı anahtar taşınır, yay animasyonu oynar.
const anahtarlar = new Map<string, HTMLElement>()
function anahtarGiydir(sp: HTMLElement) {
  if (sp.dataset.camKok) return
  const btn = sp.closest('button,a,[role=button]') as HTMLElement | null
  const on = btn ? btn.getAttribute('aria-pressed') === 'true' || btn.getAttribute('aria-checked') === 'true' : false
  const key = btn ? Object.entries(btn.dataset).map(([k, v]) => k + '=' + v).join('|') : ''
  sp.dataset.camKok = 'anahtar'; sp.classList.add('cam-anahtar'); sp.innerHTML = ''
  let kap = key ? anahtarlar.get(key) : undefined
  if (!kap) { kap = document.createElement('span'); kap.className = 'cam-anahtar-kap cam-kok'; if (key) anahtarlar.set(key, kap) }
  sp.appendChild(kap)
  const k2 = kap
  const ciz2 = () => ciz(k2, <Switch checked={!!btn && (btn.getAttribute('aria-pressed') === 'true' || btn.getAttribute('aria-checked') === 'true')} onChange={() => {}} label="" size="sm" color="#2541E8" />)
  ciz2(); void on
  if (btn) new MutationObserver(() => { if (sp.isConnected && sp.contains(k2)) ciz2() }).observe(btn, { attributes: true, attributeFilter: ['aria-pressed', 'aria-checked'] })
}

// 7) seçim listeleri: kitin GlassSelect'i; asıl <select> formda gizli kalır, seçim ona yazılır, uygulamanın change dinleyicisi çalışır
function secGiydir(sel: HTMLSelectElement) {
  if (sel.dataset.camKok || sel.multiple || sel.closest('.cam-kok')) return
  sel.dataset.camKok = 'sec'; sel.classList.add('cam-gizli'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true')
  const kap = document.createElement('span'); kap.className = 'cam-sec cam-kok'; sel.after(kap)
  const etiket = sel.getAttribute('aria-label') || (sel.labels && sel.labels[0] ? (sel.labels[0].textContent || '').trim() : '') || 'Seç'
  const yaz = () => import('./components/liquid-glass/glass-select').then(({ GlassSelect }) => ciz(kap, <GlassSelect label={<span className="sr-only">{etiket}</span>} options={Array.from(sel.options).map((o) => ({ value: o.value, label: (o.textContent || o.value).trim() }))} value={sel.value}
    onValueChange={(v) => { if (v == null) return; sel.value = v; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); yaz() }} />))
  yaz()
}

// 8) onay kutuları: kitin Checkbox'ı görünür, asıl kutu üstünde saydam durur (tıklama ve uygulamanın dinleyicileri aynen)
function kutuGiydir(inp: HTMLInputElement) {
  if (inp.dataset.camKok || inp.closest('.cam-kok')) return
  inp.dataset.camKok = 'kutu'
  const kap = document.createElement('span'); kap.className = 'cam-kutu'; inp.before(kap); kap.appendChild(inp)
  const yer = document.createElement('span'); yer.className = 'cam-kutu-ic cam-kok'; yer.setAttribute('aria-hidden', 'true'); kap.prepend(yer)
  inp.classList.add('cam-kutu-in')
  const yaz = () => import('./components/liquid-glass/controls/Checkbox').then(({ Checkbox }) => ciz(yer, <Checkbox checked={inp.checked} onChange={() => {}} label="" size="sm" color="#2541E8" disabled={inp.disabled} />))
  inp.addEventListener('change', yaz); yaz()
}

// yalnız yazısı "Kaydet" olan düğmeler (uzun yazılı düğmeler, örn. "Söz veriyorum · 4 gün", düz cam düğme kalır)
const kaydetMi = (b: HTMLElement) => /kaydet/.test(b.dataset.act || '') && /^kaydet\b/i.test((b.textContent || '').trim())
// 9) kaydet düğmeleri: Kaydet → Kaydediliyor → Kaydedildi (Merge); tıklama uygulamanın data-act işleyicisine aynen gider
function eylemGiydir(b: HTMLButtonElement) {
  if (b.closest('[data-cam-kok]')) return
  const kap = document.createElement('span'); kap.dataset.camKok = 'eylem'; kap.style.display = 'contents'
  b.replaceWith(kap)
  const at = ozellik(b); const yazi = (b.textContent || 'Kaydet').trim()
  const renkli = /(^|\s)(ana|siyah|kobalt)(\s|$)/.test(b.className)
  import('./components/liquid-glass/glass-action-button').then(({ GlassActionButton }) => ciz(kap, <GlassActionButton {...at} material={renkli ? 'tinted' : 'clear'} pendingLabel="Kaydediliyor" successLabel="Kaydedildi" resetAfter={1600} onAction={() => new Promise<void>((r) => setTimeout(r, 420))}>{yazi}</GlassActionButton>))
}

// 10) arama alanları: kitin buzlu cam yüzeyi alanın arkasında (Search'ün alan camı); uygulamanın kendi alanı, temizle düğmesi ve dinleyicileri aynen kalır
function araGiydir(k: HTMLElement) {
  if (k.dataset.camAra) return
  k.dataset.camAra = '1'; k.classList.add('cam-ara')
  const arka = document.createElement('span'); arka.className = 'cam-ara-arka cam-kok'; arka.setAttribute('aria-hidden', 'true'); k.prepend(arka)
  ciz(arka, <GlassCard className="cam-ara-cam rounded-full" />)
}

// 11) bölüm seçiciler (.od-seg, .pr-seg): alt çubuktaki gibi cam mercek; seçili seçenekte düz vurgu, basılı tutunca cam açılır
function segGiydir(seg: HTMLElement) {
  if (!seg.dataset.camSeg) { seg.dataset.camSeg = '1'; seg.setAttribute('data-glass-host', ''); seg.classList.add('cam-seg'); const y = document.createElement('span'); y.className = 'cam-lens cam-kok'; y.setAttribute('aria-hidden', 'true'); seg.prepend(y); new MutationObserver(() => segGiydir(seg)).observe(seg, { attributes: true, attributeFilter: ['aria-selected', 'aria-checked'], subtree: true }) }
  const y = seg.querySelector(':scope > .cam-lens'); if (!y) return
  let sec: string | null = null
  seg.querySelectorAll<HTMLElement>(':scope > [role="tab"], :scope > [role="radio"]').forEach((b, i) => {
    const on = b.getAttribute('aria-selected') === 'true' || b.getAttribute('aria-checked') === 'true'
    let h = b.querySelector(':scope > [data-glass-highlight]')
    if (on) { sec = String(i); if (!h) { h = document.createElement('span'); h.setAttribute('data-glass-highlight', ''); h.className = 'cam-vurgu-seg'; b.prepend(h) } } else if (h) h.remove()
  })
  ciz(y, <GlassLens value={sec} />)
}

const hepsi = <T extends Element>(kok: ParentNode, sec: string): T[] => [...(kok instanceof Element && kok.matches(sec) ? [kok as T] : []), ...Array.from(kok.querySelectorAll<T>(sec))]
// 12) "…" menüleri (.uc-kap): kitin GlassDropdownMenu'sü; düğmenin camı menüye dönüşür. Asıl menü satırları DOM'da gizli kalır, seçim onlara tıklar (uygulamanın data-act / href işleri aynen)
function ucGiydir(k: HTMLElement) {
  if (k.dataset.camKok) return
  const btn = k.querySelector<HTMLElement>(':scope > .uc-btn'); const menu = k.querySelector<HTMLElement>(':scope > .uc-menu'); if (!btn || !menu) return
  const ogeler = Array.from(menu.querySelectorAll<HTMLElement>('.uc-satir')); if (!ogeler.length) return
  k.dataset.camKok = 'menu'; menu.classList.add('cam-gizli'); menu.setAttribute('aria-hidden', 'true')
  const at = ozellik(btn); delete at['aria-expanded']; delete at['aria-haspopup']
  const ic = btn.innerHTML
  const yer = document.createElement('span'); yer.className = 'cam-kok cam-uc'; btn.replaceWith(yer)
  import('./components/liquid-glass/glass-dropdown-menu').then(({ GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem }) => ciz(yer,
    <GlassDropdownMenu onOpenChange={(o: boolean) => { if (!o) { k.classList.remove('acik'); const t = k.querySelector('[data-act="uc-ac"]'); if (t) t.setAttribute('aria-expanded', 'false') } }}>
      <GlassDropdownMenuTrigger asChild><button type="button" {...at}><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ic }} /></button></GlassDropdownMenuTrigger>
      <GlassDropdownMenuContent align="end">
        {ogeler.map((o, i) => <GlassDropdownMenuItem key={i} destructive={/tehlike|sil/.test(o.className + ' ' + (o.dataset.act || ''))} onSelect={() => setTimeout(() => o.click(), 0)}><span className="cam-uc-oge" dangerouslySetInnerHTML={{ __html: o.innerHTML }} /></GlassDropdownMenuItem>)}
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>))
}

// 13) yan yana iki-üç eylem (.bes-ekle: "Listeden ara · Elle gir"): kitin GlassButtonGroup'u, tek cam gövde; bağlantılar aynen
function grupGiydir(g: HTMLElement) {
  if (g.dataset.camKok) return
  const l = Array.from(g.children).filter((x) => x.matches('a,button')) as HTMLElement[]; if (l.length < 2 || l.length > 5) return
  g.dataset.camKok = 'grup'
  const ogeler = l.map((x) => ({ tag: x.tagName.toLowerCase(), at: ozellik(x), ic: x.innerHTML }))
  g.innerHTML = ''
  import('./components/liquid-glass/glass-button-group').then(({ GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator }) => ciz(g,
    <GlassButtonGroup aria-label="Ekleme" className="cam-grup bg-white dark:bg-[#1C1C22] dark:text-white">
      {ogeler.map((o, i) => [i ? <GlassButtonGroupSeparator key={'s' + i} /> : null,
        <GlassButtonGroupItem key={i} asChild>{o.tag === 'a' ? <a {...o.at} className="cam-grup-oge"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: o.ic }} /></a> : <button {...o.at} className="cam-grup-oge"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: o.ic }} /></button>}</GlassButtonGroupItem>])}
    </GlassButtonGroup>))
}

// 14) kg / tekrar seçici (Batu: "akıllı saatlerde kilo değiştirmek için basarız, bu tasarım çıkar, sayıları değiştirip kilo ayarlanır"): kutuya basılı tutunca üstünde cam şerit açılır;
// sayıya dokununca mercek kayar, değer yazılır, uygulama kaydeder. Titreşim yok.
let secici: HTMLElement | null = null
function seciciKapat() { const s = secici; if (!s) return; secici = null; s.classList.add('cik'); setTimeout(() => { s.remove(); temizle() }, 180) }
function seciciAc(inp: HTMLInputElement) {
  seciciKapat()
  const kg = inp.dataset.in === 'kg'; const v0 = parseFloat((inp.value || inp.placeholder || '0').replace(',', '.')) || (kg ? 20 : 8)
  // Batu (8 Aralık): "her kiloyu koyalım, buçuklu olarak da": kg 0,5'er adımla geniş aralık; tekrar 1'den
  const l: number[] = []
  if (kg) { const alt = Math.max(0.5, Math.floor((v0 - 40) * 2) / 2), ust = Math.max(alt + 60, Math.ceil((v0 + 40) * 2) / 2); for (let v = alt; v <= ust + 1e-9; v += 0.5) l.push(Math.round(v * 10) / 10); if (!l.some((x) => Math.abs(x - v0) < 1e-9)) { l.push(v0); l.sort((a, b) => a - b) } }
  else { const ust = Math.max(30, v0 + 15); for (let v = 1; v <= ust; v++) l.push(v); if (!l.includes(v0)) { l.push(v0); l.sort((a, b) => a - b) } }
  const yaz = (v: number) => (kg ? String(v).replace('.', ',') : String(v))
  const k = document.createElement('div'); k.className = 'cam-secici'; k.setAttribute('role', 'radiogroup'); k.setAttribute('aria-label', kg ? 'Kilo seç' : 'Tekrar seç'); k.dataset.camSeg = ''
  k.innerHTML = l.map((v) => '<button type="button" role="radio" aria-checked="' + (v === v0) + '" data-v="' + v + '">' + yaz(v) + (kg ? '<small>kg</small>' : '') + '</button>').join('')
  document.body.appendChild(k); secici = k
  const r = inp.getBoundingClientRect(); k.style.top = Math.max(12, r.top - 76) + 'px'
  segGiydir(k)
  const sec = k.querySelector<HTMLElement>('[aria-checked="true"]'); if (sec) k.scrollLeft = sec.offsetLeft - k.clientWidth / 2 + sec.offsetWidth / 2
  k.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-v]'); if (!b) return
    k.querySelectorAll('[role="radio"]').forEach((x) => x.setAttribute('aria-checked', String(x === b)))
    inp.value = yaz(+b.dataset.v!); inp.dispatchEvent(new Event('input', { bubbles: true }))
    setTimeout(() => { seciciKapat(); inp.dispatchEvent(new Event('change', { bubbles: true })) }, 420) })
}
{ let zaman = 0, acildi = 0, bas: { x: number; y: number } | null = null
  document.addEventListener('pointerdown', (e) => {
    const t = e.target as Element
    if (secici && !secici.contains(t)) seciciKapat()
    const inp = t.closest && t.closest<HTMLInputElement>('.od-adim-in'); if (!inp) return
    bas = { x: e.clientX, y: e.clientY }; clearTimeout(zaman)
    zaman = window.setTimeout(() => { bas = null; inp.blur(); acildi = Date.now(); seciciAc(inp) }, 430)
  }, true)
  document.addEventListener('pointermove', (e) => { if (bas && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 8) { clearTimeout(zaman); bas = null } }, true)
  document.addEventListener('pointerup', () => { clearTimeout(zaman); bas = null }, true)
  document.addEventListener('focusin', (e) => { const t = e.target as HTMLElement; if (secici && Date.now() - acildi < 900 && t.matches && t.matches('.od-adim-in')) t.blur() }, true)
  document.addEventListener('contextmenu', (e) => { if (secici && Date.now() - acildi < 1500) e.preventDefault() }, true)
  document.addEventListener('keydown', (e) => { if (secici && e.key === 'Escape') seciciKapat() }) }

// 14a) set menüsü (8 Aralık, Batu: "setin üstüne basılı tutunca menü aşağıdan kocaman yerine basılı tuttuğum setin üstünden ufak açılsın").
// app.js uzun basışta window.cbCam.setMenu(çip, { baslik, alt, satirlar }) çağırır; satırlar uygulamanın kendi düğmeleri (gizli kopya),
// menüden seçilen satıra tıklanır. Cam yoksa (eski cihaz) app.js eski alt sayfayı açar.
let setMenuKok: { yer: HTMLElement; gizli: HTMLElement } | null = null
function setMenuAc(cip: HTMLElement, m: { baslik: string; alt: string; satirlar: string }) {
  if (setMenuKok) { setMenuKok.yer.remove(); setMenuKok.gizli.remove(); setMenuKok = null; temizle() }
  const gizli = document.createElement('div'); gizli.className = 'cam-gizli'; gizli.setAttribute('aria-hidden', 'true'); gizli.innerHTML = m.satirlar
  const satirlar = Array.from(gizli.querySelectorAll<HTMLElement>('[data-act]')); if (!satirlar.length) return false
  const r = cip.getBoundingClientRect(); const yer = document.createElement('div'); yer.className = 'cam-sm-kok'
  document.body.append(gizli, yer); const bu = { yer, gizli }; setMenuKok = bu
  const coz = (t: string) => { const d = document.createElement('textarea'); d.innerHTML = t; return d.value }  // app.js esc() edilmiş metin
  const ogeler = satirlar.map((x) => ({ ik: x.querySelector('svg')?.innerHTML || '', ad: (x.querySelector('b')?.textContent || x.textContent || '').trim(), tehlike: x.dataset.is === 'set-sil' }))
  import('./set-menu').then(({ SetMenu }) => ciz(yer, <SetMenu kutu={{ x: r.left, y: r.top, w: r.width, h: r.height, r: getComputedStyle(cip).borderRadius || '16px' }} baslik={coz(m.baslik)} alt={coz(m.alt)} ogeler={ogeler}
    sec={(i) => setTimeout(() => satirlar[i]?.click(), 0)}
    bitti={() => { if (setMenuKok === bu) setMenuKok = null; setTimeout(() => { gizli.remove(); yer.remove(); temizle() }, 0) }} />))
  return true
}

// 14b) tarih ve saat: kitin GlassDateReel'i (8 Aralık, Batu: "date reel yeni gelmiş bak bakalım"). Şimdilik etkinlik açarken "Ne zaman?".
// Asıl <input> formda gizli kalır, makaralar durunca değer ona yazılır (form aynen okur). Gün ve ay Türkçe, saat 24'lük, dakika 5'er.
function reelGiydir(inp: HTMLInputElement) {
  if (inp.dataset.camReel) return
  inp.dataset.camReel = '1'
  const iso = (d: Date) => { const z = (n: number) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(Math.floor(d.getMinutes() / 5) * 5) }
  const simdi = new Date(); const son = new Date(simdi); son.setFullYear(son.getFullYear() + 2)
  // makaralar <label class="alan"> dışında, aynı görünüşte bir kartta: uygulamanın .alan input yazı stilleri makaralara bulaşmasın,
  // dokunuş da gizli input'u (telefonun kendi tarih penceresini) açmasın. Asıl input formda, gizli etiketin içinde kalır.
  const L = inp.closest('label'); const yer = document.createElement('div'); yer.className = 'cam-reel'
  const etiket = (L?.querySelector(':scope > span')?.textContent || 'Ne zaman').trim()
  if (L) {
    const kart = document.createElement('div'); kart.className = (L.className.replace(/\balan\b/g, '') + ' cam-reel-kart').replace(/\s+/g, ' ').trim()
    const bas = document.createElement('span'); bas.className = 'cam-reel-bas'; bas.textContent = etiket; kart.append(bas, yer)
    L.insertAdjacentElement('beforebegin', kart); L.hidden = true
  } else { inp.insertAdjacentElement('afterend', yer); inp.classList.add('cam-gizli') }
  import('./components/liquid-glass/glass-date-reel').then(({ GlassDateReel }) => ciz(yer,
    <GlassDateReel mode="datetime" defaultValue={inp.value || iso(simdi)} min={iso(simdi)} max={iso(son)} minuteStep={5} hourCycle={24} locale="tr-TR" aria-label={etiket} className="cam-reel-ic"
      onValueChange={(v: string | null) => { if (!v || v < iso(new Date())) return; inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })) }} />))
}

// 14c) hatırlatıcı saatleri (8 Aralık, Batu: Date Reel → "Hatırlatıcı saatleri"): saat bir düğme olur; dokununca saatlerin altında
// makara açılır (saat · dakika, 5'er). Makara durunca düğme hemen değişir; uygulamaya (kaydet + bildirim planı) 1,2 sn sonra tek sefer yazılır.
// Aynı satırdaki başka saate dokununca makara ona geçer, aynı saate yine dokununca kapanır. Asıl <input type="time"> gizli kalır.
const saatPanel = new WeakMap<Element, { panel: HTMLElement; ic: HTMLElement; inp: HTMLInputElement | null; bekle: number; yaz: () => void }>()
function saatGiydir(inp: HTMLInputElement) {
  if (inp.dataset.camSaat) return
  const grup = inp.closest('.hat-saatler'); if (!grup) return
  inp.dataset.camSaat = '1'; inp.classList.add('cam-gizli'); inp.tabIndex = -1
  const ad = (inp.closest('label')?.querySelector(':scope > span')?.textContent || 'Saat').trim()
  const tus = document.createElement('button'); tus.type = 'button'; tus.className = 'cam-saat-tus num'; tus.textContent = inp.value || '--:--'
  tus.setAttribute('aria-expanded', 'false'); tus.setAttribute('aria-label', ad + ' hatırlatıcı saati, ' + (inp.value || 'seçilmedi'))
  inp.insertAdjacentElement('afterend', tus)
  tus.addEventListener('click', (e) => {
    e.preventDefault()
    let p = saatPanel.get(grup)
    if (!p || !p.panel.isConnected) {
      const panel = document.createElement('div'); panel.className = 'cam-saat-panel'
      const ic = document.createElement('div'); ic.className = 'cam-saat-ic'; panel.appendChild(ic); grup.insertAdjacentElement('afterend', panel)
      p = { panel, ic, inp: null, bekle: 0, yaz: () => {} }; saatPanel.set(grup, p)
    }
    const P = p
    P.yaz()  // öncekinin bekleyen değeri hemen yazılsın
    grup.querySelectorAll('.cam-saat-tus').forEach((b) => b.setAttribute('aria-expanded', 'false'))
    if (P.inp === inp && P.panel.classList.contains('acik')) { P.panel.classList.remove('acik'); P.inp = null; return }
    P.inp = inp; tus.setAttribute('aria-expanded', 'true'); P.panel.classList.add('acik')
    let son = inp.value
    P.yaz = () => { clearTimeout(P.bekle); if (son && son !== inp.value && /^\d{2}:\d{2}$/.test(son)) { inp.value = son; inp.dispatchEvent(new Event('change', { bubbles: true })) } }
    import('./components/liquid-glass/glass-date-reel').then(({ GlassDateReel }) => ciz(P.ic,
      <GlassDateReel key={inp.dataset.hat || ad} mode="time" defaultValue={inp.value || '08:00'} minuteStep={5} hourCycle={24} locale="tr-TR" aria-label={ad + ' saati'} className="cam-saat-makara"
        onValueChange={(v: string | null) => { if (!v) return; son = v; tus.textContent = v; tus.setAttribute('aria-label', ad + ' hatırlatıcı saati, ' + v); clearTimeout(P.bekle); P.bekle = window.setTimeout(() => P.yaz(), 1200) }} />))
  })
}

// 14d) kayan sayılar (8 Aralık, Batu: beslenme sekmeleri "tabs gibi, tıklayınca çıksın hepsi sıra sıra"): kitin Tabs örneğindeki gibi
// NumberFlow (MIT, Maxwell Barvian, github.com/barvian/number-flow). [data-cam-sayi data-v="1102" data-sonek=" g"] yerinde durur;
// app.js data-v'yi değiştirince rakamlar yeni değere döner. Azaltılmış harekette düz değişir (NumberFlow'un kendisi bakar).
function sayiGiydir(el: HTMLElement) {
  if (el.dataset.camHazir) return
  import('number-flow').then(() => {
    if (el.dataset.camHazir || !el.isConnected) return
    el.dataset.camHazir = '1'
    const nf = document.createElement('number-flow') as HTMLElement & { locales?: string; numberSuffix?: string; format?: Intl.NumberFormatOptions; update: (v: number) => void }
    nf.locales = 'tr-TR'; nf.format = { maximumFractionDigits: 0 }; nf.numberSuffix = el.dataset.sonek || ''
    el.textContent = ''; el.appendChild(nf); nf.update(+(el.dataset.v || 0))
    let bekle = false
    new MutationObserver(() => { if (bekle) return; bekle = true; queueMicrotask(() => { bekle = false; nf.numberSuffix = el.dataset.sonek || ''; nf.update(+(el.dataset.v || 0)) }) })
      .observe(el, { attributes: true, attributeFilter: ['data-v', 'data-sonek'] })
  })
}

// 15) açılır pencere (Popover): [data-cam-pop="şablon-id"] düğmesi, içerik <template>'ten; içindeki data-act'ler uygulamada aynen (ör. takviye hatırlatmaları)
function popGiydir(t: HTMLElement) {
  if (t.dataset.camKok) return
  const tpl = document.getElementById(t.dataset.camPop || '') as HTMLTemplateElement | null; if (!tpl) return
  const ic = tpl.innerHTML; const yazi = (t.textContent || '').trim(); const cls = 'cam-pop-tus ' + (t.dataset.camPopSinif || '')
  const yer = document.createElement('span'); yer.className = 'cam-kok cam-pop'; yer.dataset.camKok = 'pop'; t.replaceWith(yer)
  import('./components/liquid-glass/glass-popover').then(({ GlassPopover, GlassPopoverTrigger, GlassPopoverContent }) => ciz(yer,
    <GlassPopover><GlassPopoverTrigger className={cls}>{yazi}</GlassPopoverTrigger>
      <GlassPopoverContent over="edge" side="bottom" align="end"><div className="cam-pop-ic" dangerouslySetInnerHTML={{ __html: ic }} /></GlassPopoverContent></GlassPopover>))
}

// 16) açılır kutular (<details>): kitin "tiles" akordeonunun hareketi. Yükseklik yayla açılır (hafif taşar, oturur), içerik bulanıklıktan süzülür; kapanırken hızlı.
const yay = (a: number, b: number, k = 420, c = 30, ms = 420) => { const f: Keyframe[] = []; let x = 0, v = 0; const dt = 1 / 240; const n = Math.round(ms / (1000 / 60))
  for (let i = 0, t = 0; i <= n; i++) { f.push({ height: (a + (b - a) * x) + 'px', offset: i / n }); const hedef = t + 1 / 60; while (t < hedef) { const kuv = -k * (x - 1) - c * v; v += kuv * dt; x += v * dt; t += dt } }
  f[f.length - 1] = { height: b + 'px', offset: 1 }; return f }
document.addEventListener('click', (e) => {
  const sm = (e.target as Element).closest && (e.target as Element).closest('summary'); if (!sm) return
  const d = sm.parentElement as HTMLDetailsElement | null; if (!d || d.tagName !== 'DETAILS' || d.dataset.camAk === 'kos') return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('az-hareket') || !d.animate) return
  e.preventDefault(); d.dataset.camAk = 'kos'
  const ic = Array.from(d.children).filter((x) => x !== sm) as HTMLElement[]
  const bas = d.offsetHeight; const acilis = !d.open
  d.open = !d.open; const son = d.offsetHeight; if (!acilis) d.open = true
  d.style.overflow = 'hidden'
  const an = d.animate(acilis ? yay(bas, son) : [{ height: bas + 'px' }, { height: son + 'px' }], acilis ? { duration: 420, easing: 'linear' } : { duration: 240, easing: 'cubic-bezier(.4,0,.2,1)' })
  ic.forEach((x) => x.animate(acilis ? [{ opacity: 0, filter: 'blur(3px)', transform: 'translateY(10px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], acilis ? { duration: 320, delay: 90, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' } : { duration: 130, easing: 'ease-out', fill: 'forwards' }))
  an.onfinish = an.oncancel = () => { if (!acilis) d.open = false; d.style.overflow = ''; ic.forEach((x) => x.getAnimations().forEach((a) => a.cancel())); delete d.dataset.camAk }
})

// 17) alt çubuk (Button Group): iç içe cam gövdeler; sağda kobalt "+" gövdesi menüye büyür (Antrenmana başla, Öğün ekle, +1 bardak su, Tartıl);
// antrenman sürerken "+" yerine süre gövdesi. Yalnız telefon genişliğinde; masaüstünde yan çubuk kalır. Eski çubuğa dönmek için adreste ?cubuk=1
// Batu 10 Aralık 23:55 "alt çubuk çok yavaş çalışıyor": sekme adını açıp kapatan `reveal` kaldırıldı. O düzen dokunuştan sonra ad 1,2 sn açık kalsın diye
// camı ~1,6 sn boyunca her karede yeniden çizdiriyordu (ölçüm: sekme başına ~100 kare). Şimdi dört sekme sabit yerinde, adlar ikonun altında (iPhone sekme çubuğu
// düzeni); seçim kobalt renk + altında CSS ile kayan hap. Sekme değişince camın boyu değişmez, cam yeniden çizilmez.
const eylem = (act: string, veri: Record<string, string> = {}) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.act = act; Object.assign(b.dataset, veri); b.hidden = true; document.body.appendChild(b); b.click(); b.remove() }
function cubukKur() {
  const nav = document.getElementById('nav'); if (!nav) return
  let ac = true; try { if (/[?&]cubuk=1/.test(location.search)) localStorage.setItem('cb-cubuk', '1'); if (/[?&]cubuk=2/.test(location.search)) localStorage.removeItem('cb-cubuk'); ac = localStorage.getItem('cb-cubuk') !== '1' } catch (e) { ac = true }
  if (!ac) return
  Promise.all([import('./components/liquid-glass/glass-button-group'), import('./components/liquid-glass/glass-menu')]).then(([g, m]) => {
    const { GlassButtonGroup, GlassButtonGroupItem } = g; const { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } = m
    const yer = document.createElement('div'); yer.className = 'cam-cubuk cam-kok'; yer.dataset.camKok = 'cubuk'; document.body.appendChild(yer)
    document.body.classList.add('cubuk-2')
    const svg = (yol: string) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={yol} /></svg>
    const git = (h: string) => { if (location.hash !== h) location.hash = h }
    let sonImza = ''
    const ciz3 = () => {
      const l = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[data-tab]'))
      const grind = nav.classList.contains('grind-nav')
      const canli = document.getElementById('canli'); const sure = canli ? (canli.querySelector('.canli-sure')?.textContent || '') : ''
      const dolu = canli?.querySelector<SVGCircleElement>('.dolu'); const ofs = dolu ? (dolu.style.strokeDashoffset || getComputedStyle(dolu).strokeDashoffset || '100') : '100'
      // aynı görüntü için yeniden çizme: gözlemciler aynı değişikliği birkaç kez haber verir
      const imza = [nav.hidden, grind, !!canli, sure, ofs, l.map((a) => a.dataset.tab + (a.getAttribute('aria-current') === 'page' ? '*' : '') + (a.querySelector('svg')?.innerHTML.length || 0)).join(',')].join('|')
      if (imza === sonImza) return; sonImza = imza
      yer.hidden = nav.hidden
      const secili = l.findIndex((a) => a.getAttribute('aria-current') === 'page')
      // sekme gövdesi: kitin cam katmanı (GlassLayer) durağan çizilir (swell kapalı): dokunuşta şişme, çekilme ve ışık yok, o yüzden dokunuş başına
      // onlarca kare yeniden çizim de yok. Basma tepkisi CSS'te (ikon küçülür), seçim hapı transform ile kayar.
      ciz(yer, <div className="cam-cubuk-dis" role="navigation" aria-label="Ana menü">
        <div data-glass-host="" className={'cam-cubuk-sekme inline-flex shrink-0 items-center rounded-full p-1 font-semibold whitespace-nowrap select-none bg-white dark:bg-[#1C1C22]' + (canli ? ' cubuk-dar' : '')}>
          <GlassLayer material="tinted" swell={false} />
          <span className="cubuk-secim" aria-hidden="true" hidden={secili < 0} style={{ '--i': Math.max(0, secili) } as CSSProperties} />
          {l.map((a) => { const aktif = a.getAttribute('aria-current') === 'page'; const ad = a.getAttribute('aria-label') || ''; return (
            <button type="button" key={a.dataset.tab} aria-label={ad} className={'cubuk-oge' + (aktif ? ' cubuk-aktif' : '')} aria-current={aktif ? 'page' : undefined} onClick={() => a.click()}>
              <span className="cubuk-ik" dangerouslySetInnerHTML={{ __html: a.querySelector('svg')?.outerHTML || '' }} />
              {canli ? null : <span className="cubuk-ad" aria-hidden="true">{ad}</span>}
            </button>) })}
        </div>
        {grind ? null : canli ? (
          <GlassButtonGroup size="lg" className="cam-cubuk-canli bg-white dark:bg-[#1C1C22]">
            <GlassButtonGroupItem aria-label={'Antrenmana dön, ' + sure} className="cubuk-canli-oge" onClick={() => git('#/antrenman')}>
              <svg className="cubuk-halka" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14" className="iz" /><circle cx="18" cy="18" r="14" className="dolu" pathLength={100} strokeDasharray="100" strokeDashoffset={ofs} transform="rotate(-90 18 18)" /></svg>
              <span className="num cubuk-sure">{sure}</span>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        ) : (
          <GlassMenu>
            <GlassButtonGroup size="lg" className="bg-[#2541E8] text-white">
              <GlassMenuTrigger asChild><GlassButtonGroupItem aria-label="Hızlı ekle" className="px-0 cubuk-arti">{svg('M12 5v14M5 12h14')}</GlassButtonGroupItem></GlassMenuTrigger>
            </GlassButtonGroup>
            <GlassMenuContent side="top" align="end" className="cam-cubuk-menu">
              <GlassMenuItem onClick={() => git('#/antrenman')}>{svg('M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12')}Antrenmana başla</GlassMenuItem>
              <GlassMenuItem onClick={() => git('#/ekle/foto')}>{svg('M6 3v6a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2.2 1.4-3 4-3 7 0 1.7.9 3 3 3')}Öğün ekle</GlassMenuItem>
              <GlassMenuItem onClick={() => eylem('su', { ml: '250' })}>{svg('M7 3h10l-1.5 18h-7zM7.6 9h8.8')}+1 bardak su</GlassMenuItem>
              <GlassMenuItem onClick={() => { git('#/'); setTimeout(() => eylem('tarti-ac'), 350) }}>{svg('M4 6h16v14H4zM9 11h6M12 11l1.5-2')}Tartıl</GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        )}
      </div>)
    }
    ciz3()
    new MutationObserver(ciz3).observe(nav, { attributes: true, childList: true, subtree: true, attributeFilter: ['aria-current', 'hidden', 'class'] })
    // antrenman süre gövdesi: bütün sayfanın stil değişikliklerini dinlemek yerine yalnız #canli izlenir; gelişi ve gidişi için gövdenin çocuk listesi
    let izlenen: Element | null = null; const canliGoz = new MutationObserver(ciz3)
    const canliBagla = () => { const c = document.getElementById('canli'); if (c !== izlenen) { canliGoz.disconnect(); izlenen = c; if (c) canliGoz.observe(c, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style'] }); ciz3() } }
    canliBagla(); new MutationObserver(canliBagla).observe(document.body, { childList: true, subtree: true })
  })
}

function tara(kok: ParentNode) {
  hepsi<HTMLElement>(kok, '[data-cam-pop]').forEach(popGiydir)
  hepsi<HTMLElement>(kok, '.bes-ekle, [data-cam-grup]').forEach(grupGiydir)
  hepsi<HTMLElement>(kok, '.uc-kap').forEach(ucGiydir)
  hepsi<HTMLElement>(kok, '.ara-kap').forEach(araGiydir)
  hepsi<HTMLElement>(kok, '.od-seg[role="tablist"], .pr-seg[role="radiogroup"], [data-cam-seg]').forEach(segGiydir)
  // form satırlarındaki küçük seçimler (.mini: doğum ayı, ülke) yerel kalır: yanındaki giriş kutularıyla aynı boy ve biçim, iPhone'da sistemin kendi seçicisi açılır
  hepsi<HTMLSelectElement>(kok, 'select').filter((s) => !s.closest('.mini')).forEach(secGiydir)
  hepsi<HTMLInputElement>(kok, 'input[type="datetime-local"]').forEach(reelGiydir)
  hepsi<HTMLInputElement>(kok, 'input[type="time"][data-hat]').forEach(saatGiydir)
  hepsi<HTMLElement>(kok, '[data-cam-sayi]').forEach(sayiGiydir)
  hepsi<HTMLInputElement>(kok, 'input[type="checkbox"]').forEach(kutuGiydir)
  hepsi<HTMLButtonElement>(kok, 'button[data-act*="kaydet"]').filter(kaydetMi).forEach(eylemGiydir)
  hepsi<HTMLElement>(kok, '.anahtar').forEach(anahtarGiydir)
  hepsi<HTMLElement>(kok, '[data-cam-kart]').forEach(kartGiydir)
  hepsi<HTMLElement>(kok, 'button.buyuk-btn, button.btn, a.btn').forEach(dugmeGiydir)
}

export function basla() {
  cubukKur()
  // büyük geçiş (Turn): sayfa kobalt bir dalgayla döner, değişiklik dalganın altında olur
  const sweep = (el: Element, change: () => void) => { import('./components/liquid-glass/glass-sweep').then(({ sweepPage, sweepFrom }) => { let oldu = false; try { oldu = sweepPage({ ...sweepFrom(el, 'center'), work: Promise.resolve(), change, colors: ['#0D0F22', '#2E4BFF', '#7A8EFF', '#E8ECFF'] }) } catch (e) { oldu = false } if (!oldu) change() }).catch(() => change()) }
  window.cbCam = Object.assign(window.cbCam || {}, { toast: bildir, sweep, setMenu: setMenuAc })
  navGiydir(); tara(document)
  const nav = document.getElementById('nav')
  if (nav) { new MutationObserver(navGiydir).observe(nav, { attributes: true, attributeFilter: ['aria-current'], subtree: true }); new MutationObserver(navGiydir).observe(nav, { childList: true }) }
  const app = document.body
  // cam köklerinin içi taranmaz (kendi çizdikleri); yalnız hatırlatıcı saatleri orada da makaraya döner (takviye "Hatırlat" penceresi)
  new MutationObserver((l) => { let deg = false; for (const m of l) for (const n of Array.from(m.addedNodes)) if (n.nodeType === 1) { if (!(n as Element).closest('[data-cam-kok], .cam-kok')) { tara(n as Element); deg = true } else hepsi<HTMLInputElement>(n as Element, 'input[type="time"][data-hat]').forEach(saatGiydir) } if (deg) temizle() })
    .observe(app, { childList: true, subtree: true })
}
