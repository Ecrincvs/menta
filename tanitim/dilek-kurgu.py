"""4 dilek reels kurgusu (1080x1920, 30 kare/sn): gerçek uygulama kayıtları tablet çerçevesinde, anlatım + müzik + efekt.
   python tanitim/dilek-kurgu.py            -> tanitim/cikti/mentaders-4-dilek-reels.mp4
   python tanitim/dilek-kurgu.py 1 5 20     -> yalnız bu saniyelerin örnek kareleri (tanitim/cikti/dilek/onizleme.jpg)"""
import cv2, numpy as np, json, subprocess, sys, wave
T = 'tanitim/cikti/dilek/'; CIKTI = 'tanitim/cikti/mentaders-4-dilek-reels.mp4'
W, H, FPS, SURE, A0 = 1080, 1920, 30, 44.4, .12
cv2.setNumThreads(2)
def png(ad):
    a = cv2.imread(T + f'y/{ad}.png', cv2.IMREAD_UNCHANGED).astype('float32'); a[..., :3] *= a[..., 3:] / 255; return a
P = {}
def Y(ad):
    if ad not in P: P[ad] = png(ad)
    return P[ad]
Z = {k: cv2.imread(T + f'y/z-{k}.png') for k in ('mavi', 'turuncu', 'mor', 'yesil')}
KY = {}
for a in ('plan', 'ana', 'yol-turkce', 'yol-matematik', 'yol-hayat', 'ada', 'yanlis', 'kutu', 'benzer', 'labirent', 'zipla', 'solucan', 'lab', 'renkler'): KY[a] = json.load(open(T + a + '/kayit.json', encoding='utf8'))
son = {}
def kare(ad, t):
    f = KY[ad]['kareler'][0][1]
    for z, y in KY[ad]['kareler']:
        if z > t: break
        f = y
    if son.get('f') != f: son.update(f=f, im=cv2.resize(cv2.imread(T + f), (EW, EH), interpolation=cv2.INTER_AREA))
    return son['im']
olay = lambda ad, tur: [o for o in KY[ad]['olaylar'] if o['ad'] == tur]
yum = lambda k: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, k)))
geri = lambda k: 1 + 2.7 * (min(1, max(0, k)) - 1) ** 3 + 1.7 * (min(1, max(0, k)) - 1) ** 2
def koy(im, p, cx, cy, s=1.0, al=1.0, aci=0):
    if al <= 0 or s <= .02: return
    h, w = p.shape[:2]; M = cv2.getRotationMatrix2D((w / 2, h / 2), aci, s); M[:, 2] += (cx - w / 2, cy - h / 2)
    c = cv2.transform(np.float32([[[0, 0], [w, 0], [w, h], [0, h]]]), M)[0]
    x0, y0 = np.maximum(0, np.floor(c.min(0)).astype(int)); x1, y1 = np.minimum((W, H), np.ceil(c.max(0)).astype(int) + 1)
    if x1 <= x0 or y1 <= y0: return
    M[:, 2] -= (x0, y0); o = cv2.warpAffine(p, M, (int(x1 - x0), int(y1 - y0)), flags=cv2.INTER_AREA if s < .6 else cv2.INTER_LINEAR) * min(1, al)
    im[y0:y1, x0:x1] = im[y0:y1, x0:x1] * (1 - o[..., 3:] / 255) + o[..., :3]
def zemin(ad, a):
    M = cv2.getRotationMatrix2D((1300, 1300), a * 5, 1); M[:, 2] += (540 - 1300, 883 - 1300); return cv2.warpAffine(Z[ad], M, (W, H), borderMode=cv2.BORDER_REFLECT).astype('float32')
# --- tablet: ekran 860×1375, çerçeve 26 px; içerik her karede bu dokuya konur, sonra bütün olarak çizilir ---
EW, EH, CR = 860, 1375, 26; TW, TH, GP = EW + 2 * CR, EH + 2 * CR, 50
def yuvar(w, h, r):
    m = np.zeros((h * 2, w * 2), 'uint8'); r *= 2; cv2.rectangle(m, (r, 0), (w * 2 - r, h * 2), 255, -1); cv2.rectangle(m, (0, r), (w * 2, h * 2 - r), 255, -1)
    for x in (r, w * 2 - r - 1):
        for y in (r, h * 2 - r - 1): cv2.circle(m, (x, y), r, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA)
TAB = np.zeros((TH + 2 * GP, TW + 2 * GP, 4), 'float32'); g = np.zeros(TAB.shape[:2], 'float32'); g[GP + 16:GP + 16 + TH, GP:GP + TW] = yuvar(TW, TH, 62); TAB[..., 3] = cv2.GaussianBlur(g, (0, 0), 16) * .34
m = yuvar(TW, TH, 62).astype('float32')[..., None] / 255; b = TAB[GP:GP + TH, GP:GP + TW]; b[:] = b * (1 - m) + np.float32([52, 32, 34, 255]) * m
MIC = yuvar(EW, EH, 40).astype('float32')[..., None] / 255
def tablet(im, ic, cx=540, cy=1050, s=1.0, aci=0, halka=None, zum=1.0, zx=.5, zy=.5):
    """zum/zx/zy: tabletin içindeki görüntüye yakınlaşma"""
    if halka:
        x, y, k = halka; ic = ic.copy(); u = ic.copy(); r = int(28 + 52 * k); q = (int(x * EW / 600), int(y * EH / 959)); cv2.circle(u, q, r, (255, 255, 255), -1, cv2.LINE_AA); cv2.circle(u, q, r, (10, 103, 240), 7, cv2.LINE_AA); ic = cv2.addWeighted(u, .8 * (1 - k), ic, 1 - .8 * (1 - k), 0)
    if zum > 1:
        w, h = EW / zum, EH / zum; x, y = (EW - w) * zx, (EH - h) * zy; ic = cv2.warpAffine(ic, np.float32([[zum, 0, -x * zum], [0, zum, -y * zum]]), (EW, EH), flags=cv2.INTER_CUBIC)
    t = TAB.copy(); e = t[GP + CR:GP + CR + EH, GP + CR:GP + CR + EW]; e[..., :3] = e[..., :3] * (1 - MIC) + ic * MIC; e[..., 3:] = 255
    koy(im, t, cx, cy, s, 1, aci)
def dokun(ad, t, tur):
    o = olay(ad, tur)[0]; k = (t - o['t'] + .15) / .55; return (o['x'], o['y'], k) if 0 <= k < 1 else None
def parca(im, a, t0, x, y, n=22, hiz=900, tohum=1):
    r = np.random.default_rng(tohum); t = a - t0
    if not 0 <= t < 1.3: return
    for _ in range(n):
        u, v, b = r.uniform(0, 6.28), hiz * r.uniform(.45, 1.1), r.uniform(9, 20); c = [(70, 200, 255), (255, 255, 255), (90, 90, 255), (120, 220, 110), (255, 150, 90)][r.integers(5)]
        d = (1 - np.exp(-3 * t)) / 3 * 2; q = (int(x + np.cos(u) * v * d), int(y + np.sin(u) * v * d + 620 * t * t)); cv2.circle(im, q, max(1, int(b * (1 - t / 1.3))), c, -1, cv2.LINE_AA)
# --- çekimler: (başlangıç, zemin, etiket, kayıt, kayıttaki an, hız, seçenek) — anlatım saatiyle ---
hop, zb = olay('zipla', 'hop')[0]['t'], olay('zipla', 'bitti')[0]['t']; sb, lb = olay('solucan', 'bitti')[0]['t'], olay('labirent', 'bitti')[0]['t']; yt, bt, kt = olay('yanlis', 'yanlis')[0]['t'], olay('benzer', 'dogru')[0]['t'], olay('renkler', 'karistir')[0]['t']
C = [(11.36, 'mavi', 'plan', 'plan', .9, .62, dict(zum=(1, 1.03))),
     (17.5, 'mor', 'ders', 'ana', .1, .9, dict(zum=(1, 1.08), zy=.3)),
     (18.68, 'turuncu', 'turkce', 'yol-turkce', .35, 1.5, {}), (19.33, 'mavi', 'matematik', 'yol-matematik', .2, 1.2, {}), (20.13, 'yesil', 'hayat', 'yol-hayat', .1, .8, {}),
     (21.33, 'mor', 'yol', 'yol-turkce', .9, 1.35, {}), (22.45, 'turuncu', 'ada', 'ada', .15, 1.05, {}),
     (24.27, 'turuncu', 'yanlis', 'yanlis', yt - .62, 1, dict(zum=(1.1, 1.5), zy=.62)),
     (25.46, 'mor', 'kutu', 'kutu', 0, .5, dict(zum=(1.0, 1.0))),
     (27.24, 'yesil', 'benzer', 'benzer', bt - 1.0, 1, dict(zum=(1.15, 1.5), zy=.62)),
     (29.33, 'turuncu', 'oyun', 'ada', 1.75, .5, dict(zum=(1, 1.06), zy=1)),
     (31.4, 'yesil', 'labirent', 'labirent', .5, 2.6, {}), (32.1, 'mavi', 'zipla', 'zipla', hop - .12, 1.15, dict(zum=(1.12, 1.12), zx=0, zy=1)), (32.86, 'yesil', 'solucan', 'solucan', sb - .78, 1, {}),
     (33.64, 'turuncu', 'tekrar', 'labirent', lb - 1.1, 1.25, {}),
     (35.24, 'mor', 'lab', 'lab', .3, 1.5, {}), (36.12, 'turuncu', 'deney', 'renkler', kt + .1, 2.0, dict(zum=(1.0, 1.22), zy=.42))]
SON = 37.72; DILEK = [-.2, 2.24, 4.12, 6.24]; LOGO = 8.42; DZ = ['mavi', 'turuncu', 'mor', 'yesil']
def dilek(a):
    i = max(j for j, t in enumerate(DILEK) if a >= t); t = a - DILEK[i]; im = zemin(DZ[i], a)
    k = geri(t / .3) if i or a > .1 else 1
    zp = 1 + .02 * abs(np.sin(a * 5.2)); koy(im, Y('veli'), 540, 1350 + 8 * np.sin(a * 5.2), zp, 1, 2 * np.sin(a * 2.6))
    koy(im, Y(f'd{i}'), 540, 720 + 160 * (1 - min(1, k)), max(.03, (.45 + .55 * k) * (1 + .018 * t)), t / .08 if i else 1, (-3 if i % 2 else 3) * (1 - yum(t / .4)) + (-1.5 if i % 2 else 1.5))
    for j in range(4): cv2.circle(im, (420 + j * 80, 330), 17, (255, 255, 255), -1 if j <= i else 5, cv2.LINE_AA)
    return im
def logo(a):
    t = a - LOGO; im = zemin('mor', a * 3)
    for j in range(4): # dört dilek logoya uçar
        q = yum((t - j * .07) / .5); x, y = [(250, 420), (830, 480), (240, 1500), (840, 1440)][j]
        if q < 1: koy(im, Y(f'd{j}'), x + (540 - x) * q, y + (860 - y) * q, .52 * (1 - q) + .04, 1 - max(0, q - .8) * 5, (-8, 7, 6, -7)[j] * (1 + 3 * q))
    r = t - .6
    if r > 0:
        if r < .5: cv2.circle(im, (540, 860), int(1300 * yum(r / .5)), (255, 255, 255), max(2, int(70 * (1 - r / .5))), cv2.LINE_AA)
        koy(im, Y('findik'), 540, 1400 + 420 * (1 - geri((r - .15) / .4)), 1 + .015 * np.sin(a * 9), 1 if r > .15 else 0, 2.5 * np.sin(a * 6)); parca(im, a, LOGO + .6, 540, 860, 40, 1150, 5)
        koy(im, Y('logo'), 540, 770, max(.03, geri(r / .38)) * (1 + .02 * t))
    return im
def cekim(a):
    i = max(j for j, c in enumerate(C) if a >= c[0]); t0, z, et, ad, k0, hz, s = C[i]; t1 = C[i + 1][0] if i + 1 < len(C) else SON; t = a - t0; u = t / (t1 - t0)
    im = zemin(z, a); tk = k0 + t * hz; h = None
    if ad == 'yanlis': h = dokun(ad, tk, 'yanlis')
    if ad == 'benzer': h = dokun(ad, tk, 'dogru')
    z0, z1 = s.get('zum', (1.0, 1.05)); g = geri(t / .32); yon = 1 if i % 2 else -1
    tablet(im, kare(ad, tk), 540 + yon * 190 * (1 - g), 1075 + 6 * np.sin(a * 2), .9 + .1 * g, yon * 4 * (1 - g) + .7 * yon, h, z0 + (z1 - z0) * yum(u), s.get('zx', .5), s.get('zy', .5))
    if et == 'kutu':
        q = yum((t - .38) / .55); v = t - .9 # yanlış soru büyük kutuya düşer
        koy(im, Y('kutu'), 540, 1370, geri((t - .08) / .3) * (1 + (.09 * np.exp(-5 * v) * np.cos(22 * v) if v > 0 else 0)) if t > .1 else .03)
        if t < .98: koy(im, Y('kart'), 540, 900 + 380 * q - 90 * np.sin(np.pi * q), 1.35 * geri(t / .25) * (1 - .72 * q), 1 - max(0, (t - .88) / .1), -14 * q)
        parca(im, a, t0 + .92, 540, 1230, 22, 700, 9)
    if et == 'yanlis' and t > .62: koy(im, Y('carpi'), 338, 1375, geri((t - .62) / .25))
    if et == 'benzer': parca(im, a, t0 + 1.0, 540, 1120, 34, 1000, 3)
    if et == 'tekrar': parca(im, a, t0 + .88, 540, 900, 34, 1000, 4)
    koy(im, Y('r-' + et), 540, 262, max(.03, geri((t - .06) / .28)) * (1 + .012 * np.sin(a * 6)), 1, -1.2 * yon)
    return im
def kapanis(a):
    t = a - SON; im = zemin('mor', a * 2); koy(im, Y('findik'), 540, 1450 + 500 * (1 - geri((t - .1) / .45)), 1 + .012 * np.sin(a * 8), 1, 2.5 * np.sin(a * 5)); parca(im, a, SON + .12, 540, 700, 40, 1150, 8)
    koy(im, Y('son'), 540, 640, max(.03, geri(t / .38)) * (1 + .008 * np.sin(t * 3)))
    if t > 2.6: parca(im, a, SON + 2.65, 540, 1010, 26, 900, 11); koy(im, Y('adres'), 540, 1010, max(.03, geri((t - 2.6) / .32)) * (1 + .03 * abs(np.sin((t - 2.6) * 4))))
    return im
KES = DILEK[1:] + [LOGO] + [c[0] for c in C] + [SON]
def cizim(sn):
    a = sn - A0; im = dilek(a) if a < LOGO else logo(a) if a < C[0][0] else cekim(a) if a < SON else kapanis(a)
    for i, k in enumerate(KES):
        u = (a - k) / .09
        if -1 < u < 1: g = 1 - abs(u); n = int(130 * g) | 1; im = cv2.blur(im, (n, 1) if i % 2 else (1, n)) * (1 - .15 * g) + 255 * .15 * g
    return np.clip(im, 0, 255).astype('uint8')
if len(sys.argv) > 1:
    l = [cv2.resize(cizim(float(s)), (360, 640), interpolation=cv2.INTER_AREA) for s in sys.argv[1:]]
    while len(l) % 6: l.append(np.zeros_like(l[0]))
    cv2.imwrite(T + 'onizleme.jpg', np.vstack([np.hstack(l[i:i + 6]) for i in range(0, len(l), 6)])); sys.exit()
# --- ses efektleri koddan sentezlenir ---
HZ = 44100; ef = np.zeros(int(SURE * HZ)); rs = np.random.default_rng(3)
def ekle(t, x, g): i = max(0, int((t + A0) * HZ)); n = min(len(x), len(ef) - i); ef[i:i + n] += x[:n] * g
z = lambda s: np.arange(int(s * HZ)) / HZ
def nota(f, s, d=9): t = z(s); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-d * t) * np.minimum(1, t * 300)
def hus():
    t = z(.3); x = rs.standard_normal(len(t)); f = np.zeros_like(x); y = 0.0
    for i, v in enumerate(x): y += (.04 + .3 * np.sin(np.pi * t[i] / .3) ** 2) * (v - y); f[i] = y
    return f * np.sin(np.pi * t / .3) ** 2
HU = hus()
for k in KES: ekle(k - .15, HU, .26)
for k in DILEK: ekle(max(0, k) + .02, nota(620, .12, 26), .13)
def arp(t, l, g=.11, d=5): [ekle(t + i * .065, nota(f, .7, d), g) for i, f in enumerate(l)]
arp(LOGO + .58, (523, 659, 784, 1047, 1319), .13); arp(27.24 + 1.0, (784, 1175), .16); arp(33.64 + .88, (659, 784, 1047, 1319)); arp(SON + .1, (523, 784, 1047, 1319)); arp(SON + 2.62, (784, 1047, 1568), .13)
yz = 24.27 + .62; ekle(yz, nota(233, .3, 8), .2); ekle(yz + .13, nota(175, .4, 7), .22); ekle(25.46 + .9, nota(196, .3, 14), .3); ekle(25.46 + .92, nota(1175, .4, 9), .09)
with wave.open(T + 'efekt.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(HZ); w.writeframes((np.clip(ef, -1, 1) * 32767).astype('<i2').tobytes())
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', 'tanitim/ses/dilek.mp3', '-i', T + 'muzik.wav', '-i', T + 'efekt.wav', '-filter_complex',
    f'[1:a]aresample=44100,adelay={int(A0 * 1000)}:all=1,apad,asplit[s][k];[2:a]volume=0.5[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=350[m];[3:a]volume=0.9[e];[s][m][e]amix=inputs=3:normalize=0:duration=longest,atrim=0:{SURE},afade=t=out:st={SURE - 1.2}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]',
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-t', str(SURE), '-movflags', '+faststart', CIKTI], stdin=subprocess.PIPE)
for i in range(int(SURE * FPS)): p.stdin.write(cizim(i / FPS).tobytes())
p.stdin.close(); print('kod', p.wait(), CIKTI)
