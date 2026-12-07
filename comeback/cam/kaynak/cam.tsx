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

declare global { interface Window { cbCam?: { bitir?: () => boolean; toast?: (m: string, geri?: { label: string; onAction: () => void }) => void } } }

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
  if (b.closest('[data-cam-kok]') || b.dataset.act === 'bitir') return
  const kap = document.createElement('span'); kap.dataset.camKok = 'dugme'; kap.style.display = 'contents'
  b.replaceWith(kap)
  const at: Record<string, unknown> = {}
  for (const a of Array.from(b.attributes)) {
    if (a.name === 'class') at.className = a.value
    else if (a.name === 'style') at.style = Object.fromEntries(a.value.split(';').map((x) => x.split(':')).filter((x) => x.length > 1).map(([k, ...v]) => [k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v.join(':').trim()]))
    else if (a.name === 'tabindex') at.tabIndex = a.value
    else if (a.name === 'disabled') at.disabled = true
    else at[a.name] = a.value
  }
  ciz(kap, <GlassButton asChild material="tinted"><button {...at}><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: b.innerHTML }} /></button></GlassButton>)
}

// 3) antrenmanı bitir: kaydırarak onayla (yanlışlıkla bitmez; eski "bir kez daha bas" yerine)
function bitirGiydir(b: HTMLButtonElement) {
  if (b.closest('[data-cam-kok]')) return
  const kap = document.createElement('div'); kap.dataset.camKok = 'bitir'; kap.className = 'cam-kayd'
  b.replaceWith(kap)
  const onayla = () => new Promise<void>((tamam, ret) => { const ok = window.cbCam && window.cbCam.bitir ? window.cbCam.bitir() : false; ok ? tamam() : ret(new Error('bitmedi')) })
  ciz(kap, <GlassSlideToConfirm pendingLabel="Bitiriliyor" successLabel="Bitti" errorLabel="Önce bir set" onConfirm={onayla}>Kaydır, antrenmanı bitir</GlassSlideToConfirm>)
}

// 4) cam kart: arkasında hareket eden bir şey olan küçük kart (ana sayfada Nokta'nın odası; Batu 7 Aralık: "noktayı ufak bir karede, kartın içinde gibi")
function kartGiydir(k: HTMLElement) {
  if (k.dataset.camKok) return
  const ic = k.innerHTML; k.dataset.camKok = 'kart'; k.innerHTML = ''
  ciz(k, <GlassCard live className="cam-kart-ic rounded-[20px]"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ic }} /></GlassCard>)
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
  if (!kap) { kap = document.createElement('span'); kap.className = 'cam-anahtar-kap'; if (key) anahtarlar.set(key, kap) }
  sp.appendChild(kap)
  ciz(kap, <Switch checked={on} onChange={() => {}} label="" size="sm" color="#2E4BFF" />)
}

function tara(kok: ParentNode) {
  kok.querySelectorAll<HTMLElement>('.anahtar').forEach(anahtarGiydir)
  kok.querySelectorAll<HTMLElement>('[data-cam-kart]').forEach(kartGiydir)
  kok.querySelectorAll<HTMLButtonElement>('button[data-act="bitir"]').forEach(bitirGiydir)
  kok.querySelectorAll<HTMLButtonElement>('button.buyuk-btn, button.btn.ana, button.btn.siyah, button.btn.beyaz').forEach(dugmeGiydir)
}

export function basla() {
  window.cbCam = Object.assign(window.cbCam || {}, { toast: bildir })
  navGiydir(); tara(document)
  const nav = document.getElementById('nav')
  if (nav) { new MutationObserver(navGiydir).observe(nav, { attributes: true, attributeFilter: ['aria-current'], subtree: true }); new MutationObserver(navGiydir).observe(nav, { childList: true }) }
  const app = document.body
  new MutationObserver((l) => { let deg = false; for (const m of l) for (const n of Array.from(m.addedNodes)) if (n.nodeType === 1 && !(n as Element).closest('[data-cam-kok]')) { tara(n as Element); deg = true } if (deg) temizle() })
    .observe(app, { childList: true, subtree: true })
}
