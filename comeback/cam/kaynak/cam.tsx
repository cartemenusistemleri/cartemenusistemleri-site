// COMEBACK. cam katmanı (7 Aralık 2026). Batu: "liquid glass'a bayıldım; ordan ekleyebileceğimiz her şeyi ekleyelim."
// Liquid Glass UI (MIT, Bilal Abdullah Gürşen, github.com/bilalgursen/liquid-glass) bileşenleri birebir kopyalandı (components/liquid-glass).
// Uygulama React'sız; bu köprü uygulamanın kendi öğelerini yerinde camla giydirir, uygulamanın data-act tıklamaları aynen çalışır.
import type { ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { GlassLens } from './components/liquid-glass/glass-lens'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassSlideToConfirm } from './components/liquid-glass/glass-slide-to-confirm'
import { GlassStyles } from './components/liquid-glass/glass-layer'
import { GlassCard } from './components/liquid-glass/glass-card'
import { GlassToaster, toast as camToast } from './components/liquid-glass/glass-toast'
import { Switch } from './components/liquid-glass/controls/Switch'
import './cam.css'

declare global { interface Window { cbCam?: { sweep?: (el: Element, change: () => void) => void; bitir?: () => boolean; bitirOlur?: () => boolean; toast?: (m: string, geri?: { label: string; onAction: () => void }) => void } } }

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

// 2) ana düğmeler (.btn.ana, .btn.siyah, .btn.beyaz, .buyuk-btn): renkli cam (rengini düğmenin kendi arka planından alır)
function dugmeGiydir(b: HTMLButtonElement) {
  if (b.closest('[data-cam-kok]') || b.dataset.act === 'bitir' || kaydetMi(b)) return
  const kap = document.createElement('span'); kap.dataset.camKok = 'dugme'; kap.style.display = 'contents'
  b.replaceWith(kap)
  const at = ozellik(b)
  ciz(kap, <GlassButton asChild material="tinted"><button {...at}><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: b.innerHTML }} /></button></GlassButton>)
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

// 3) antrenmanı bitir: kaydırarak onayla (yanlışlıkla bitmez; eski "bir kez daha bas" yerine)
function bitirGiydir(b: HTMLButtonElement) {
  if (b.closest('[data-cam-kok]')) return
  const kap = document.createElement('div'); kap.dataset.camKok = 'bitir'; kap.className = 'cam-kayd'
  b.replaceWith(kap)
  const onayla = () => new Promise<void>((tamam, ret) => {
    const c = window.cbCam
    if (!c || !c.bitir || (c.bitirOlur && !c.bitirOlur())) { ret(new Error('bitmedi')); return }
    tamam()
    // "Bitti" görününce sayfa kobalt bir dalgayla döner ve özet gelir (Turn: sweepPage)
    setTimeout(() => { import('./components/liquid-glass/glass-sweep').then(({ sweepPage, sweepFrom }) => { let oldu = false; try { oldu = sweepPage({ ...sweepFrom(kap, 'bottom'), work: Promise.resolve(), change: () => { c.bitir && c.bitir() }, colors: ['#0D0F22', '#2E4BFF', '#7A8EFF', '#E8ECFF'] }) } catch (e) { oldu = false } if (!oldu) c.bitir && c.bitir() }).catch(() => { c.bitir && c.bitir() }) }, 700)
  })
  ciz(kap, <GlassSlideToConfirm pendingLabel="Bitiriliyor" successLabel="Bitti" errorLabel="Önce bir set" onConfirm={onayla}>Kaydır, antrenmanı bitir</GlassSlideToConfirm>)
}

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
  ciz(kap, <Switch checked={on} onChange={() => {}} label="" size="sm" color="#2E4BFF" />)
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
  const yaz = () => import('./components/liquid-glass/controls/Checkbox').then(({ Checkbox }) => ciz(yer, <Checkbox checked={inp.checked} onChange={() => {}} label="" size="sm" color="#2E4BFF" disabled={inp.disabled} />))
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
    <GlassButtonGroup aria-label="Ekleme" className="cam-grup">
      {ogeler.map((o, i) => [i ? <GlassButtonGroupSeparator key={'s' + i} /> : null,
        <GlassButtonGroupItem key={i} asChild>{o.tag === 'a' ? <a {...o.at} className="cam-grup-oge"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: o.ic }} /></a> : <button {...o.at} className="cam-grup-oge"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: o.ic }} /></button>}</GlassButtonGroupItem>])}
    </GlassButtonGroup>))
}

function tara(kok: ParentNode) {
  hepsi<HTMLElement>(kok, '.bes-ekle, [data-cam-grup]').forEach(grupGiydir)
  hepsi<HTMLElement>(kok, '.uc-kap').forEach(ucGiydir)
  hepsi<HTMLElement>(kok, '.ara-kap').forEach(araGiydir)
  hepsi<HTMLElement>(kok, '.od-seg[role="tablist"], .pr-seg[role="radiogroup"], [data-cam-seg]').forEach(segGiydir)
  hepsi<HTMLSelectElement>(kok, 'select').forEach(secGiydir)
  hepsi<HTMLInputElement>(kok, 'input[type="checkbox"]').forEach(kutuGiydir)
  hepsi<HTMLButtonElement>(kok, 'button[data-act*="kaydet"]').filter(kaydetMi).forEach(eylemGiydir)
  hepsi<HTMLElement>(kok, '.anahtar').forEach(anahtarGiydir)
  hepsi<HTMLElement>(kok, '[data-cam-kart]').forEach(kartGiydir)
  hepsi<HTMLButtonElement>(kok, 'button[data-act="bitir"]').forEach(bitirGiydir)
  hepsi<HTMLButtonElement>(kok, 'button.buyuk-btn, button.btn.ana, button.btn.siyah, button.btn.beyaz').forEach(dugmeGiydir)
}

export function basla() {
  // büyük geçiş (Turn): sayfa kobalt bir dalgayla döner, değişiklik dalganın altında olur
  const sweep = (el: Element, change: () => void) => { import('./components/liquid-glass/glass-sweep').then(({ sweepPage, sweepFrom }) => { let oldu = false; try { oldu = sweepPage({ ...sweepFrom(el, 'center'), work: Promise.resolve(), change, colors: ['#0D0F22', '#2E4BFF', '#7A8EFF', '#E8ECFF'] }) } catch (e) { oldu = false } if (!oldu) change() }).catch(() => change()) }
  window.cbCam = Object.assign(window.cbCam || {}, { toast: bildir, sweep })
  navGiydir(); tara(document)
  const nav = document.getElementById('nav')
  if (nav) { new MutationObserver(navGiydir).observe(nav, { attributes: true, attributeFilter: ['aria-current'], subtree: true }); new MutationObserver(navGiydir).observe(nav, { childList: true }) }
  const app = document.body
  new MutationObserver((l) => { let deg = false; for (const m of l) for (const n of Array.from(m.addedNodes)) if (n.nodeType === 1 && !(n as Element).closest('[data-cam-kok], .cam-kok')) { tara(n as Element); deg = true } if (deg) temizle() })
    .observe(app, { childList: true, subtree: true })
}
