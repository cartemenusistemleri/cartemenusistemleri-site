# COMEBACK. logo ve simge taslakları (8 Aralık). Schibsted Grotesk 900, HarfBuzz ile çekirdek aralığı (GPOS) + optik ayar; nokta tam daire.
import uharfbuzz as hb, json, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
FONT = '/tmp/logo/sg900.ttf'
tt = TTFont(FONT); gs = tt.getGlyphSet(); UPM = tt['head'].unitsPerEm; CAP = tt['OS/2'].sCapHeight
blob = hb.Blob.from_file_path(FONT); face = hb.Face(blob); font = hb.Font(face)
order = tt.getGlyphOrder()
def sat(metin, iz=0):
    """metni şekillendir: [(glyph, x)] ve genişlik. iz: harf arası ek boşluk (UPM)"""
    buf = hb.Buffer(); buf.add_str(metin); buf.guess_segment_properties(); hb.shape(font, buf, {'kern': True})
    x = 0; out = []
    for i, (inf, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        out.append((order[inf.codepoint], x + pos.x_offset)); x += pos.x_advance + (iz if i < len(buf.glyph_infos) - 1 else 0)
    return out, x
def yol(glifler, dx, dy, s=1.0):
    """glif listesini y ekseni aşağı SVG yoluna çevir; dy: taban çizgisi"""
    pen = SVGPathPen(gs)
    for g, x in glifler:
        tp = TransformPen(pen, (s, 0, 0, -s, dx + x * s, dy)); gs[g].draw(tp)
    return pen.getCommands()
def sinir(glifler):
    bp = BoundsPen(gs); 
    for g, x in glifler:
        gs[g].draw(TransformPen(bp, (1, 0, 0, 1, x, 0)))
    return bp.bounds
# optik ayar: büyük harflerde sıkı iz (−1,5% em); yuvarlak harf çiftleri biraz daha yakın
IZ = -0.015 * UPM
ust, wu = sat('COME', IZ); alt, wa = sat('BACK', IZ)
bu = sinir(ust); ba = sinir(alt)
print('COME', bu, 'BACK', ba, 'cap', CAP)
# nokta: K'nın gövde kalınlığına yakın çaplı tam daire; tabanda oturur (küçük taşma), K'dan optik boşluk
per = sinir([('period', 0)]); print('period', per)
cap_d = (per[2] - per[0])  # fontun noktasının genişliği
D = cap_d * 1.04; R = D / 2
bosluk = 0.06 * UPM
nx = ba[2] + bosluk + R; ny = R - 0.012 * UPM  # merkez tabandan R yukarıda, tabanın altına çok az taşar (yuvarlak harf gibi)
# iki satırı sola hizala, satır arası
SATIR = CAP * 1.17
sol = min(bu[0], ba[0])
genis = max(bu[2], nx + R) - sol
yuks = SATIR + CAP
json.dump({'ust': ust, 'alt': alt, 'bu': bu, 'ba': ba, 'R': R, 'nx': nx, 'ny': ny, 'SATIR': SATIR, 'CAP': CAP, 'sol': sol, 'genis': genis, 'yuks': yuks}, open('/tmp/logo/olcu.json', 'w'))
def logo_svg(renk='#111114', nokta='#2E4BFF', pad=0.0, arka=None, boyut=None):
    """altlı üstlü logo: viewBox birimi UPM"""
    P = pad * genis
    UST, ALT = 32, 44  # O'nun ve noktanın taşması için pay
    W = genis + 2 * P; H = yuks + 2 * P + UST + ALT
    dx = -sol + P; tab1 = P + UST + CAP; tab2 = P + UST + CAP + SATIR
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %.1f %.1f"%s>' % (W, H, (' width="%d" height="%d"' % boyut) if boyut else '')
    if arka: s += '<rect width="100%%" height="100%%" fill="%s"/>' % arka
    s += '<path fill="%s" d="%s %s"/>' % (renk, yol(ust, dx, tab1), yol(alt, dx, tab2))
    s += '<circle fill="%s" cx="%.1f" cy="%.1f" r="%.1f"/>' % (nokta, dx + nx, tab2 - ny, R)
    return s + '</svg>'
open('/tmp/logo/logo.svg', 'w').write(logo_svg())
print('genis', genis, 'yuks', yuks, 'oran', genis / yuks, 'COME genişlik', bu[2] - bu[0], 'BACK', ba[2] - ba[0])

# ---------- simge (1024) ----------
KOBALT = '#2E4BFF'; KOBALT_D = '#2541E8'; LIMON = '#D9F05A'; MUREKKEP = '#111114'; GECE = '#0D0E12'
def kelime_grubu(oran, cx, cy, kutu, renk, nokta, sadece=None):
    """oran: yazı genişliğinin kutuya oranı; (cx, cy): yazı bloğunun optik merkezi"""
    s = oran * kutu / genis
    # optik merkez: harf bloğu (nokta hariç) yatayda ortada; nokta taşar. Dikeyde iki satırın ortası.
    harfW = max(bu[2], ba[2]) - sol
    x0 = cx - (harfW * s) / 2 - sol * s + (genis - harfW) * s * -0.18
    y0 = cy - (yuks * s) / 2
    pen_u = yol(ust, x0 / s * 0 , 0)  # yer tutucu
    d1 = yol(ust, x0, y0 + CAP * s, s); d2 = yol(alt, x0, y0 + (CAP + SATIR) * s, s)
    out = ''
    if sadece in (None, 'yazi'): out += '<path fill="%s" d="%s %s"/>' % (renk, d1, d2)
    if sadece in (None, 'nokta'): out += '<circle fill="%s" cx="%.2f" cy="%.2f" r="%.2f"/>' % (nokta, x0 + nx * s, y0 + (CAP + SATIR) * s - ny * s, R * s)
    return out
def ikon(arka, yazi, nokta, oran=0.64, boyut=1024, katman=None, maske=None):
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">' % (boyut, boyut)
    if katman in (None, 'arka') and arka: s += '<rect width="%d" height="%d" fill="%s"/>' % (boyut, boyut, arka)
    if katman in (None, 'yazi'): s += kelime_grubu(oran, boyut / 2, boyut / 2, boyut, yazi, nokta, 'yazi' if katman else None)
    if katman == 'nokta': s += kelime_grubu(oran, boyut / 2, boyut / 2, boyut, yazi, nokta, 'nokta')
    return s + '</svg>'
import os
os.makedirs('/tmp/logo/cikti/ios', exist_ok=True); os.makedirs('/tmp/logo/cikti/android', exist_ok=True)
W = lambda ad, s: open('/tmp/logo/cikti/' + ad, 'w').write(s)
W('logo-comeback.svg', logo_svg(MUREKKEP, KOBALT))
W('logo-comeback-gece.svg', logo_svg('#FFFFFF', '#4F66EE'))
# iOS (Icon Composer): katmanlar ayrı; cam katman başına kapatılır (marka: düz kobalt, parıltı yok)
W('ios/varsayilan-tam.svg', ikon(KOBALT, '#FFFFFF', LIMON))
W('ios/varsayilan-beyaz-nokta.svg', ikon(KOBALT, '#FFFFFF', '#FFFFFF'))
W('ios/koyu-tam.svg', ikon(GECE, '#FFFFFF', LIMON))
W('ios/koyu-kobalt-nokta.svg', ikon(GECE, '#FFFFFF', '#4F66EE'))
W('ios/tonlu-tam.svg', ikon('#000000', '#FFFFFF', '#FFFFFF'))
W('ios/katman-1-arka-kobalt.svg', ikon(KOBALT, '#FFFFFF', LIMON, katman='arka'))
W('ios/katman-2-yazi.svg', ikon(None, '#FFFFFF', LIMON, katman='yazi'))
W('ios/katman-3-nokta.svg', ikon(None, '#FFFFFF', LIMON, katman='nokta'))
# Android uyarlanabilir simge: 108 dp tuval, güvenli alan 66 dp çaplı daire → yazı tuvalin %50'si
W('android/on-plan.svg', ikon(None, '#FFFFFF', LIMON, oran=0.5, boyut=432))
W('android/arka-plan.svg', ikon(KOBALT, '#FFFFFF', LIMON, oran=0.5, boyut=432, katman='arka'))
W('android/tek-renk.svg', ikon(None, '#000000', '#000000', oran=0.5, boyut=432))
print('ok')

# ---------- 8 Aralık 01:06, Batu: "logonun arka planını gece mi yapsak üstüne de beyaz comeback kobalt noktayla" ----------
def ikon_gece(nokta='#2E4BFF', isik=True, boyut=1024, oran=0.64, katman=None):
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">' % (boyut, boyut)
    s += '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15151B"/><stop offset="1" stop-color="#09090C"/></linearGradient>'
    s += '<radialGradient id="k" cx="1" cy="0" r="0.78"><stop offset="0" stop-color="#2E4BFF" stop-opacity=".42"/><stop offset="1" stop-color="#2E4BFF" stop-opacity="0"/></radialGradient>'
    s += '<radialGradient id="k2" cx="0" cy="1" r="0.6"><stop offset="0" stop-color="#2E4BFF" stop-opacity=".12"/><stop offset="1" stop-color="#2E4BFF" stop-opacity="0"/></radialGradient></defs>'
    if katman in (None, 'arka'):
        if isik: s += '<rect width="%d" height="%d" fill="url(#g)"/><rect width="%d" height="%d" fill="url(#k)"/><rect width="%d" height="%d" fill="url(#k2)"/>' % ((boyut,) * 6)
        else: s += '<rect width="%d" height="%d" fill="#0D0E12"/>' % (boyut, boyut)
    if katman in (None, 'yazi'): s += kelime_grubu(oran, boyut / 2, boyut / 2, boyut, '#FFFFFF', nokta, 'yazi' if katman else None)
    if katman == 'nokta': s += kelime_grubu(oran, boyut / 2, boyut / 2, boyut, '#FFFFFF', nokta, 'nokta')
    return s + '</svg>'
os.makedirs('/tmp/logo/cikti/gece', exist_ok=True)
W('gece/C1-duz-gece.svg', ikon_gece(isik=False))
W('gece/C2-gece-kobalt-isik.svg', ikon_gece(isik=True))
W('gece/C2-katman-1-arka.svg', ikon_gece(isik=True, katman='arka'))
W('gece/C2-katman-2-yazi.svg', ikon_gece(katman='yazi'))
W('gece/C2-katman-3-nokta.svg', ikon_gece(katman='nokta'))
W('gece/C1-katman-1-arka.svg', ikon_gece(isik=False, katman='arka'))
W('gece/android-arka-C2.svg', ikon_gece(isik=True, boyut=432, katman='arka'))
W('gece/android-on.svg', ikon_gece(boyut=432, oran=0.5, katman='yazi').replace('</svg>', '') + kelime_grubu(0.5, 216, 216, 432, '#FFFFFF', '#2E4BFF', 'nokta') + '</svg>')

# köşe ışığı denemeleri (Batu 01:1x: "köşeden kobaltı biraz arttırıp öneri sun")
def ikon_gece2(a1, r1, a2=0.12, r2=0.6, nokta='#3D5BFF', boyut=1024, katman=None):
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">' % (boyut, boyut)
    s += '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15151B"/><stop offset="1" stop-color="#09090C"/></linearGradient>'
    s += '<radialGradient id="k" cx="1" cy="0" r="%.2f"><stop offset="0" stop-color="#2E4BFF" stop-opacity="%.2f"/><stop offset=".55" stop-color="#2E4BFF" stop-opacity="%.3f"/><stop offset="1" stop-color="#2E4BFF" stop-opacity="0"/></radialGradient>' % (r1, a1, a1 * 0.32)
    s += '<radialGradient id="k2" cx="0" cy="1" r="%.2f"><stop offset="0" stop-color="#2E4BFF" stop-opacity="%.2f"/><stop offset="1" stop-color="#2E4BFF" stop-opacity="0"/></radialGradient></defs>' % (r2, a2)
    if katman in (None, 'arka'): s += '<rect width="%d" height="%d" fill="url(#g)"/><rect width="%d" height="%d" fill="url(#k)"/><rect width="%d" height="%d" fill="url(#k2)"/>' % ((boyut,) * 6)
    if katman in (None, 'yazi'): s += kelime_grubu(0.64 if boyut == 1024 else 0.5, boyut / 2, boyut / 2, boyut, '#FFFFFF', nokta, 'yazi' if katman else None)
    if katman == 'nokta': s += kelime_grubu(0.64, boyut / 2, boyut / 2, boyut, '#FFFFFF', nokta, 'nokta')
    return s + '</svg>'
ISIK = {'K1': (0.42, 0.78, 0.12), 'K2': (0.62, 0.9, 0.14), 'K3': (0.82, 1.05, 0.18), 'K4': (1.0, 1.25, 0.24)}
for ad, (a1, r1, a2) in ISIK.items(): W('gece/%s.svg' % ad, ikon_gece2(a1, r1, a2))
