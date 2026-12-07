# COMEBACK. uygulama içi simge ailesi (8 Aralık 2026): MIK ve B_IK yolları. Çıktı /tmp/simge/yeni.json; app.js içindeki haritalara elle aktarıldı.
import json, math
# dişli: 8 diş, yumuşak köşeli
def disli(n=8, R=8.6, r=6.7, cx=12, cy=12, dis=0.42):
    pts=[]
    for i in range(n):
        a0=2*math.pi*i/n; w=2*math.pi/n
        for t,rr in [(-dis/2*w - w*0.08, r),(-dis/2*w, R),(dis/2*w, R),(dis/2*w + w*0.08, r)]:
            a=a0+t; pts.append((cx+rr*math.cos(a), cy+rr*math.sin(a)))
    return 'M' + ' L'.join('%.2f %.2f'%p for p in pts) + 'Z'
KASE='<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9.5 20h5"/><path d="M12 11.5c.2-3.2 2-5.4 5-6-.2 3-2 5.3-5 6"/><path d="M11.4 11.4C10.6 9 8.9 7.6 6.5 7.3c.2 2.1 1.3 3.5 3.2 4.1"/>'
HAP='<rect x="2.9" y="8.6" width="18.2" height="6.8" rx="3.4" transform="rotate(-45 12 12)"/><path d="M9.6 9.6l4.8 4.8"/>'
BALON='M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.2A.5.5 0 0 1 6 19.8V17h.5A2.5 2.5 0 0 1 4 14.5z'
Y = {
 'kamera': '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M8.5 7l1.3-2.3h4.4L15.5 7"/><circle cx="12" cy="13.2" r="3.2"/>',
 'nokta': '<circle cx="12" cy="9.8" r="6.3"/><path d="M9.8 9v1M14.2 9v1M10 12.1c1.1.9 2.9.9 4 0"/><path d="M7.6 20.5c.9-1.7 2.5-2.6 4.4-2.6s3.5.9 4.4 2.6"/>',
 'yildiz': '<path d="M12 3.9l2.45 5 5.5.8-4 3.9.95 5.5L12 16.5l-4.9 2.6.95-5.5-4-3.9 5.5-.8z"/>',
 'program': '<path d="M4 6.5h11M4 11.5h11M4 16.5h6.5"/><path d="M14 16.8l2.2 2.2 3.8-4.5"/>',
 'plan': '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.8h17M8 3.3v3.4M16 3.3v3.4"/><path d="M7.8 13.8h.01M12 13.8h.01M16.2 13.8h.01M7.8 17h.01M12 17h.01" stroke-width="2.4"/>',
 'jam': '<circle cx="9" cy="8.5" r="3.2"/><circle cx="16.6" cy="9.6" r="2.5"/><path d="M3.5 19.5c.6-3 2.8-4.9 5.5-4.9s4.9 1.9 5.5 4.9"/><path d="M15.4 14.5c.4-.1.8-.1 1.2-.1 2.1 0 3.6 1.5 4 4.1"/>',
 'gonder': '<path d="M20.5 3.5L10.2 13.8"/><path d="M20.5 3.5l-6.3 16.6a.5.5 0 0 1-.93.04L10.2 13.8 3.85 10.73a.5.5 0 0 1 .04-.93z"/>',
 'hedef': '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
 'bplan': KASE.replace('M12 11.5c.2-3.2 2-5.4 5-6-.2 3-2 5.3-5 6"/><path d="M11.4 11.4C10.6 9 8.9 7.6 6.5 7.3c.2 2.1 1.3 3.5 3.2 4.1"/>','M12 11.5c.2-3.2 2-5.4 5-6-.2 3-2 5.3-5 6"/>') + '<path d="M7.5 3.5v3M6 5h3" />',
 'takviye': HAP,
 'topluluk': '<path d="' + BALON + '"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.4"/>',
 'siralama': '<path d="M3.5 20.5h17"/><path d="M9 20.5V9.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11"/><path d="M3.5 20.5v-5.5a1 1 0 0 1 1-1H9M15 12.5h4.5a1 1 0 0 1 1 1v7"/><path d="M12 3.5l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2z" stroke-width="1.3"/>',
 'ogrenci': '<path d="M2.8 9.2L12 4.8l9.2 4.4L12 13.6z"/><path d="M6.5 11.3v4.2c1.4 1.4 3.4 2.2 5.5 2.2s4.1-.8 5.5-2.2v-4.2"/><path d="M21.2 9.2v5"/>',
 'gorus': '<path d="' + BALON + '"/><path d="M12 7.5v3.5M12 13.6h.01"/>',
 'yonetim': '<path d="M12 3.3l7.2 2.7v5.6c0 4.3-3 7.6-7.2 9-4.2-1.4-7.2-4.7-7.2-9V6z"/><path d="M8.9 12.2l2.2 2.2 4-4.3"/>',
 'mesaj': '<path d="' + BALON + '"/><path d="M8 9h8M8 12.5h5"/>',
 'gizlilik': '<rect x="4.8" y="10.5" width="14.4" height="10" rx="2.5"/><path d="M8.3 10.5V8a3.7 3.7 0 0 1 7.4 0v2.5"/><path d="M12 14.3v2.4"/>',
 'kosul': '<path d="M6.5 3.5h7l4.5 4.5v10A2.5 2.5 0 0 1 15.5 20.5h-9A2.5 2.5 0 0 1 4 18V6a2.5 2.5 0 0 1 2.5-2.5z"/><path d="M13.5 3.5V8H18"/><path d="M7.8 12.5h6.4M7.8 16h4.2"/>',
 'kisi': '<circle cx="12" cy="8.3" r="3.8"/><path d="M4.8 20.3c.9-3.6 3.6-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
 'ses': '<path d="M4 9.8v4.4a1 1 0 0 0 1 1h3l4.5 3.8V5L8 8.8H5a1 1 0 0 0-1 1z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/>',
 'agirlik': '<path d="M5.25 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM15.75 8.75a1.5 1.5 0 0 1 3 0v6.5a1.5 1.5 0 0 1-3 0zM2.75 10.5v3M21.25 10.5v3M8.25 12h7.5"/>',
 'gorunum': '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor"/>',
 'zil': '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z"/><path d="M10 20.8a2.2 2.2 0 0 0 4 0"/>',
 'catal': KASE,
 'ayar': '<path d="' + disli() + '"/><circle cx="12" cy="12" r="2.9"/>',
 'gelen': '<path d="M3.5 13.5l2.3-6.9A2.5 2.5 0 0 1 8.2 4.8h7.6a2.5 2.5 0 0 1 2.4 1.8l2.3 6.9V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/><path d="M3.5 13.5h4.6l1.4 2.5h5l1.4-2.5h4.6"/>',
 'mola': '<circle cx="12" cy="13.2" r="7.3"/><path d="M10 2.9h4M12 2.9v3"/><path d="M12 13.2V9.6M18.2 6.8l1.1-1.1"/>',
 'gecmis': '<path d="M4.2 12a7.8 7.8 0 1 0 2.3-5.5L4.2 8.8"/><path d="M4.2 4.5v4.3h4.3"/><path d="M12 8v4.3l3 1.8"/>',
 'veri': '<ellipse cx="12" cy="6.3" rx="7" ry="2.8"/><path d="M5 6.3v11.4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.3"/><path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
}
B = {
 'kalori': '<path d="M12 3.3c.6 2.6 5.2 4.9 5.2 10.1a5.2 5.2 0 0 1-10.4 0c0-2.5 1.3-4.2 2.5-5.2.2 1.6 1 2.7 2.1 3.2-.3-2.8-.4-5.6.6-8.1z"/>',
 'takviye': HAP,
 'catal': KASE,
 'tarti': '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M8 10.2a5 5 0 0 1 8 0"/><path d="M12 10.6l1.6-2.4"/>',
 'tabak': '<path d="M4 12.5h16a8 8 0 0 1-16 0z" transform="translate(0 -1)"/><path d="M9.5 20h5"/><path d="M9 3.6c-.9 1 .9 2 0 3.1M12 3.3c-.9 1 .9 2 0 3.1M15 3.6c-.9 1 .9 2 0 3.1"/>',
}
json.dump({'MIK': Y, 'B_IK': B}, open('/tmp/simge/yeni.json', 'w'))
print(len(Y), len(B))
