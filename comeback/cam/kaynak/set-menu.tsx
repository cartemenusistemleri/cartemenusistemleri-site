// COMEBACK. set menüsü (8 Aralık). Batu: "antrenman sırasında setin üstüne basılı tutunca menü açılıyor ya onu aşağıdan kocaman yerine
// basılı tuttuğum setin üstünden ufak açılsın, animasyonla birlikte". Basılı tutulan set çipinin camı yukarı doğru küçük bir menüye büyür
// (kitin GlassMenu açılışı, 'grow'), seçince ya da dışarı dokununca aynı yoldan çipe geri döner.
// Satırlar uygulamanın kendi set işlemleri (app.js setMenuIc): seçilen satırın gizli kopyasına tıklanır, uygulamanın data-act işleri aynen çalışır.
// Kit: Liquid Glass UI (MIT, github.com/bilalgursen/liquid-glass). Titreşim yok.
import { useEffect, useState, type CSSProperties } from 'react'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from './components/liquid-glass/glass-popup'

export type SetMenuOge = { ik: string; ad: string; tehlike?: boolean }
export type SetMenuProps = {
  kutu: { x: number; y: number; w: number; h: number; r: string }
  baslik: string
  alt: string
  ogeler: SetMenuOge[]
  sec: (i: number) => void
  bitti: () => void
}

export function SetMenu({ kutu, baslik, alt, ogeler, sec, bitti }: SetMenuProps) {
  const popup = useGlassPopup({ opening: 'grow' })
  const [acik, setAcik] = useState(false)
  const [gor, setGor] = useState(true)
  useEffect(() => { const r = requestAnimationFrame(() => setAcik(true)); return () => cancelAnimationFrame(r) }, [])
  // ekran döner ya da boyu değişirse menü çipin yanında kalmaz: kapat
  useEffect(() => { const k = () => setAcik(false); window.addEventListener('resize', k); return () => window.removeEventListener('resize', k) }, [])
  const kapandi = (o: boolean) => { if (o) return; setGor(false); setTimeout(bitti, 160) }
  const tetik: CSSProperties = { left: kutu.x, top: kutu.y, width: kutu.w, height: kutu.h, borderRadius: kutu.r }
  return (
    <Menu open={acik} onOpenChange={(o: boolean) => setAcik(o)} onOpenChangeComplete={kapandi}>
      <MenuTrigger data-glass-host="" aria-label={baslik + ' işlemleri'} className={'cam-sm-tetik' + (gor ? ' gor' : '')} style={tetik}>
        <GlassPopupAnchor popup={popup} />
      </MenuTrigger>
      <MenuContent data-glass-popup="" data-glass-skip="" side="top" align="center" sideOffset={10} collisionPadding={12} className="cam-sm-pop group/glass">
        <GlassPopupSurface popup={popup} />
        <div data-glass-list="" className="cam-sm-liste">
          {/* başlık da sıradaki ilk öğe: cam gelmeden görünmez, cam giderken önce o söner */}
          <div data-glass-item="" className="cam-sm-bas" aria-hidden style={{ '--glass-i': 0 } as CSSProperties}>
            <b>{baslik}</b>
            {alt ? <span>{alt}</span> : null}
          </div>
          {ogeler.map((o, i) => (
            <MenuItem key={i} data-glass-item="" className={'cam-sm-oge' + (o.tehlike ? ' tehlike' : '')} style={{ '--glass-i': i + 1 } as CSSProperties} onSelect={() => sec(i)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: o.ik }} />
              <span>{o.ad}</span>
            </MenuItem>
          ))}
        </div>
      </MenuContent>
    </Menu>
  )
}

export default SetMenu
