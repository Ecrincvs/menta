"""Soru Kutusu reels kurgusu: örnek videodaki tablet ekranına gerçek uygulama kaydını oturtur (1080×1920, 30 kare/sn).
   python tanitim/kutu-kurgu.py <çalışma klasörü> [saniye ...]   (saniye verilirse yalnız o kareler png yazılır)"""
import cv2, numpy as np, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kutu_izle import quad
T = sys.argv[1].rstrip('/') + '/'; ANLAR = [float(x) for x in sys.argv[2:]]
W, H, FPS, SURE, A0 = 1080, 1920, 30, 26.0, 0.1          # A0: anlatımın başlangıcı
ALTYAZI = False                                          # proje sahibi 2026-12-23: altyazı istemedi
CIKTI = 'tanitim/cikti/mentaders-soru-kutusu-reels.mp4'
oku = lambda p, f=cv2.IMREAD_COLOR: cv2.imread(T + p, f)
kare = {}
def K(n):
    if n not in kare: kare[n] = oku(f'k/{n:03d}.png')
    return kare[n]
# --- köşe izleme -------------------------------------------------------------------------------------------------
sift = cv2.SIFT_create(3000, contrastThreshold=0.01); eslestir = cv2.BFMatcher()
def tasi(ref, q, n):
    m = np.zeros(ref.shape[:2], 'uint8'); cv2.fillConvexPoly(m, q.astype(int), 255); m = cv2.dilate(m, np.ones((31, 31)))
    k1, d1 = sift.detectAndCompute(ref, m); k2, d2 = sift.detectAndCompute(K(n), None)
    e = [a for a, b in eslestir.knnMatch(d1, d2, k=2) if a.distance < .75 * b.distance]
    M, _ = cv2.findHomography(np.float32([k1[x.queryIdx].pt for x in e]), np.float32([k2[x.trainIdx].pt for x in e]), cv2.RANSAC, 2.0); return M
onbellek = T + 'kose.npz'
if os.path.exists(onbellek): z = np.load(onbellek); Q = {int(k): z[k] for k in z.files}
else:
    Q = {}; r1, _ = quad(K(1), (150, 690))
    for n in range(1, 55): Q[n] = cv2.perspectiveTransform(r1[None], tasi(K(1), r1, n))[0] if n > 1 else r1
    r70, _ = quad(K(70), (110, 740))
    for n in range(54, 97): Q[n] = cv2.perspectiveTransform(r70[None], tasi(K(70), r70, n))[0] if n != 70 else r70
    for n in range(107, 139): Q[n] = quad(K(n), (360, 640))[0]
    for a, b in ((1, 96), (107, 138)):                    # titremeyi yumuşat
        S = np.stack([Q[n] for n in range(a, b + 1)]); P = np.pad(S, ((2, 2), (0, 0), (0, 0)), 'edge')
        P[:2] = 2 * S[0] - S[2:0:-1]; P[-2:] = 2 * S[-1] - S[-2:-4:-1]
        for i in range(len(S)): Q[a + i] = np.float32((P[i:i + 5] * np.array([1, 2, 3, 2, 1])[:, None, None]).sum(0) / 9)
    np.savez(onbellek, **{str(k): v for k, v in Q.items()})
# --- uygulama kayıtları -------------------------------------------------------------------------------------------
KY = {a: json.load(open(T + a + '/kayit.json', encoding='utf8')) for a in ('kutu', 'test', 'dersler')}
son = {}
def kayit(ad, t):
    l = KY[ad]['kareler']; f = l[0][1]
    for z, y in l:
        if z > t: break
        f = y
    if son.get('f') != f: son.update(f=f, im=oku(f))
    return son['im']
olay = lambda ad, tur: [o for o in KY[ad]['olaylar'] if o['ad'] == tur]
YATAY, YATAY_X, DIK_X = oku('yatay-soru.png'), oku('yatay-yanlis.png'), oku('dik-yanlis.png')
yaz = lambda ad: oku(f'y/{ad}.png', cv2.IMREAD_UNCHANGED).astype('float32')
LISTE = json.load(open(T + 'y/liste.json', encoding='utf8')); YAZI = [yaz(f'c{i}') for i in range(len(LISTE))]
R = {k: yaz(k) for k in ('yanlis', 'turkce', 'hayat', 'kart', 'fark', 'son')}
def koy(im, png, cx, cy, s=1.0, al=1.0, aci=0):
    if al <= 0 or s <= .02: return
    h, w = png.shape[:2]; M = cv2.getRotationMatrix2D((w / 2, h / 2), aci, s); M[:, 2] += (cx - w / 2, cy - h / 2)
    pm = png.copy(); pm[..., :3] *= pm[..., 3:] / 255
    r = int(np.hypot(w, h) * s / 2) + 3; x0, y0, x1, y1 = max(0, int(cx - r)), max(0, int(cy - r)), min(W, int(cx + r)), min(H, int(cy + r))
    if x1 <= x0 or y1 <= y0: return
    M[:, 2] -= (x0, y0); o = cv2.warpAffine(pm, M, (x1 - x0, y1 - y0), flags=cv2.INTER_AREA if s < .6 else cv2.INTER_LINEAR) * al
    im[y0:y1, x0:x1] = im[y0:y1, x0:x1] * (1 - o[..., 3:] / 255) + o[..., :3]
def maske(w, h, r):
    m = np.zeros((h, w), 'uint8'); cv2.rectangle(m, (r, 0), (w - r, h), 255, -1); cv2.rectangle(m, (0, r), (w, h - r), 255, -1)
    for x in (r, w - r - 1):
        for y in (r, h - r - 1): cv2.circle(m, (x, y), r, 255, -1, cv2.LINE_AA)
    return m
MASKE = {}
def ekran(zemin, M, q, ic, isik=1.0, on=None, halka=None):
    """zemin: kaynak kare · M: kamera (kaynak→çıktı) · q: köşeler · ic: ekran içeriği · on: öndeki parmak maskesi"""
    h, w = ic.shape[:2]
    if (w, h) not in MASKE: MASKE[w, h] = maske(w, h, int(min(w, h) * .03))
    if halka: # dokunma halkası (içerik pikseli)
        x, y, k = halka; ic = ic.copy(); ust = ic.copy(); r = int(w * (.035 + .06 * k)); cv2.circle(ust, (int(x), int(y)), r, (255, 255, 255), -1, cv2.LINE_AA); cv2.circle(ust, (int(x), int(y)), r, (40, 120, 250), max(3, w // 130), cv2.LINE_AA); ic = cv2.addWeighted(ust, .75 * (1 - k), ic, 1 - .75 * (1 - k), 0)
    P = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), q); G = M @ P
    olc = np.linalg.norm(cv2.perspectiveTransform(np.float32([[[0, 0], [w, 0]]]), G)[0][1] - cv2.perspectiveTransform(np.float32([[[0, 0], [w, 0]]]), G)[0][0]) / w
    if olc < .7: ic = cv2.GaussianBlur(ic, (0, 0), .42 / olc)
    arka = cv2.warpPerspective(zemin, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype('float32')
    o = cv2.warpPerspective(ic, G, (W, H), flags=cv2.INTER_LINEAR).astype('float32') * isik * np.float32([.94, .985, 1.0])
    a = cv2.GaussianBlur(cv2.warpPerspective(MASKE[w, h], G, (W, H)), (0, 0), .9).astype('float32') / 255
    if on is not None: a *= 1 - cv2.warpPerspective(on, M, (W, H), flags=cv2.INTER_LINEAR).astype('float32') / 255
    a = a[..., None]; return arka * (1 - a) + o * a
def parmak(n):
    """kaynak karede ekranın önündeki el: ten rengi + ilk (elsiz) kareden farklı"""
    if n > 58 or n < 2: return None
    r0 = 1 if n < 50 else 70; M = cv2.getPerspectiveTransform(Q[r0], Q[n]); ref = cv2.warpPerspective(K(r0), M, (720, 1280)); im = K(n)
    y = cv2.cvtColor(cv2.GaussianBlur(im, (3, 3), 0), cv2.COLOR_BGR2YCrCb).astype(int); hs = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(int)
    ten = (y[..., 1] > 136) & (y[..., 1] < 185) & (y[..., 2] < 126) & (y[..., 2] > 76) & ((hs[..., 0] < 18) | (hs[..., 0] > 174)) & (hs[..., 1] > 45) & (hs[..., 1] < 205)
    ic = np.zeros(ten.shape, 'uint8'); cv2.fillConvexPoly(ic, np.round(Q[n]).astype(int), 1); ic = cv2.erode(ic, np.ones((3, 3))) > 0
    # ekranın içinde ayrıca elsiz kareden farklı olmalı; dışında ten rengi yeter (el oradan içeri uzanır, bağ kopmaz)
    ten &= ~ic | (cv2.GaussianBlur(cv2.absdiff(ref, im), (5, 5), 0).max(2) > 18)
    ten = cv2.morphologyEx(ten.astype('uint8') * 255, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    s, l, st, _ = cv2.connectedComponentsWithStats(ten); o = np.zeros_like(ten); el = l[ic]
    for i in range(1, s):
        if st[i, 4] > 400 and st[i, 0] + st[i, 2] > Q[n][:, 0].max() + 8 and (el == i).sum() > 12: o[l == i] = 255
    dis = o.copy(); o[~ic] = 0; c, _ = cv2.findContours(o, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); o[:] = 0
    enb = max([cv2.contourArea(k) for k in c], default=0)   # delikler kapanır, küçük lekeler atılır; kenarda dışarıdaki elle birleşir
    cv2.drawContours(o, [k for k in c if cv2.contourArea(k) > .15 * enb], -1, 255, -1); dis[ic] = 0; o |= dis
    return cv2.GaussianBlur(cv2.dilate(o, np.ones((3, 3))), (0, 0), .8)
yum = lambda k: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, k)))
geri = lambda k: 1 + 2.7 * (min(1, max(0, k)) - 1) ** 3 + 1.7 * (min(1, max(0, k)) - 1) ** 2   # hafif sıçrayarak belirme
def kamera(z=1.0, cx=540, cy=960, dx=0, dy=0, aci=0):
    M = np.eye(3); M[:2] = cv2.getRotationMatrix2D((cx, cy), aci, z); M[:2, 2] += (dx + (540 - cx) * min(1, (z - 1) * 3), dy + (960 - cy) * min(1, (z - 1) * 3)); return M @ np.diag([1.5, 1.5, 1.0])
def yakin(ic, z=1.0, cy=960, halka=None, dx=0, aci=0): return ekran(K(138), kamera(z, 540, cy, dx, 0, aci), Q[138], ic, .985, None, halka)
def dokun(ad, t, tur, i=0):
    o = olay(ad, tur)[i]; k = (t - o['t'] + .12) / .5; return (o['x'] * 1.7, o['y'] * 1.7, k) if 0 <= k < 1 else None
KES = [4.15, 6.4, 8.42, 9.95, 14.3, 17.85, 18.57, 19.29, 20.01, 20.75]  # kesme anları (anlatım saati): kısa savurma geçişi
def sahne(a):
    if a < 4.15:
        n = min(96, max(1, 1 + int((a + A0) * 24 * .96))); yanlis = n >= 52; im = K(n)
        z = 1.0 + .05 * yum(a / 4.1) + .5 * yum((a - 3.75) / .4)
        r = ekran(im, kamera(z, 300, 1130), Q[n], YATAY_X if yanlis else YATAY, .97, parmak(n))
        return r
    if a < 6.4:
        n = min(138, 107 + int((a - 4.15) * 24)); return ekran(K(n), kamera(1 + .16 * yum((a - 5.2) / 1.0), 540, 1090), Q[n], DIK_X, .985)
    if a < 8.42:
        t = a - 6.4; r = yakin(kayit('kutu', .55 + t), 1.03)
        k = yum((t - .25) / .75)                          # soru kartı kutuya düşer
        if t < 1.12: koy(r, R['kart'], 540 - 265 * k, 330 + 95 * k - 230 * np.sin(np.pi * k) * .55 + 40 * k, 1.05 * geri(t / .22) * (1 - .8 * k), 1 - max(0, (t - .98) / .14), -24 * k)
        elif t < 1.5: # kutuya girince küçük parıltı
            q = (t - 1.12) / .38
            for i in range(9): u = i * .698; cv2.circle(r, (int(275 + np.cos(u) * 125 * q), int(465 + np.sin(u) * 125 * q)), int(13 * (1 - q)) + 1, (60, 175 + i % 3 * 25, 255), -1, cv2.LINE_AA)
        return r
    if a < 9.95: t = .3 + (a - 8.42) * 1.12; return yakin(kayit('test', t), 1.03 + .05 * yum((a - 8.42) / 1.5), 960, dokun('test', t, 'testi-baslat') or dokun('test', t, 'basla'))
    d1, d2 = olay('test', 'dogru1')[0]['t'], olay('test', 'dogru2')[0]['t']
    if a < 14.3:
        t = min(d1 - .2, d1 - 1.25 + (a - 9.95)) if a < 13.45 else d1 - .2 + a - 13.45
        r = yakin(kayit('test', t), 1 + .22 * yum((a - 9.95) / .9), 1060, dokun('test', t, 'dogru1'))
        if 11.45 < a < 13.5: koy(r, R['fark'], 540, 505, geri((a - 11.45) / .28), 1 - max(0, (a - 13.35) / .15))
        return r
    if a < 17.85: t = d2 - .3 + (a - 14.3) * (1 if a < 16.2 else 1.25) + (0 if a < 16.2 else -.475); return yakin(kayit('test', t), 1.22 - .2 * yum((a - 15.2) / .7), 1060, dokun('test', t, 'dogru2'))
    if a < 20.75:
        i = min(3, int((a - 17.85) / .72)); d = (0, 1, 2, 4)[i]; t0 = 17.85 + i * .72; t = olay('dersler', 'dogru')[d]['t'] - .24 + (a - t0); r = yakin(kayit('dersler', t), 1.12 + .05 * (a - t0), 1000, dokun('dersler', t, 'dogru', d))
        koy(r, R[['turkce', 'hayat', 'turkce', 'hayat'][i]], 540, 470, 1.15 * geri((a - t0 - .2) / .2)); return r
    t = a - 20.75; r = yakin(kayit('kutu', 1.9), 1.08 - .04 * yum(t / 4)); r = cv2.GaussianBlur(r, (0, 0), 1 + 13 * yum(t / .35)) * (1 - .22 * yum(t / .35))
    koy(r, R['son'], 540, 900, geri((t - .05) / .38) * (1 + .012 * np.sin(max(0, t - .6) * 3.2))); return r
def cizim(sn):
    a = sn - A0; r = sahne(a)
    for i, k in enumerate(KES):                            # savurma: kesmenin iki yanında yöne göre bulanıklık + kayma
        u = (a - k) / .11
        if -1 < u < 1:
            g = 1 - abs(u); n = int(190 * g) | 1; r = cv2.blur(r, (n, 1) if i % 2 == 0 else (1, n)); r = r * (1 - .18 * g) + 255 * .18 * g
    for i, (b, s, _) in enumerate(LISTE if ALTYAZI else []):
        if b - .04 <= a < s + .03: koy(r, YAZI[i], 540, 1490 if i < 2 else 1405, geri((a - b + .04) / .22), min(1, (s + .03 - a) / .08))
    return np.clip(r, 0, 255).astype('uint8')
if ANLAR:
    for s in ANLAR: cv2.imwrite(T + f'on-{s:05.2f}.png', cizim(s))
    sys.exit()
# --- ses: efektler koddan sentezlenir -----------------------------------------------------------------------------
HZ = 44100; ef = np.zeros(int(SURE * HZ)); rs = np.random.default_rng(3)
def ekle(t, x, g):
    i = int((t + A0) * HZ); n = min(len(x), len(ef) - i); ef[i:i + n] += x[:n] * g
z = lambda s: np.arange(int(s * HZ)) / HZ
def nota(f, s, d=9): t = z(s); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-d * t) * np.minimum(1, t * 300)
def hus():
    t = z(.32); x = rs.standard_normal(len(t)); f = np.zeros_like(x); y = 0.0
    for i, v in enumerate(x): y += (.04 + .30 * np.sin(np.pi * t[i] / .32) ** 2) * (v - y); f[i] = y
    return f * np.sin(np.pi * t / .32) ** 2
for k in KES: ekle(k - .16, hus(), .34)
e = 51 / 24 / .96 - A0; ekle(e, nota(233, .3, 8), .2); ekle(e + .13, nota(175, .4, 7), .22)
for i, f in enumerate((880, 740, 587, 440)): ekle(6.9 + i * .1, nota(f, .16, 18), .09)
ekle(7.5, nota(196, .3, 14), .3); ekle(7.52, nota(1175, .4, 9), .08)
def dogru(t): ekle(t, nota(784, .3), .15); ekle(t + .08, nota(1175, .5, 7), .16)
for t in (13.66, 14.62): dogru(t)
for i in range(4): dogru(17.85 + i * .72 + .25)
for i, f in enumerate((523, 659, 784, 1047, 1319)): ekle(16.45 + i * .07, nota(f, .6, 5), .11)
for i, f in enumerate((523, 784, 1047)): ekle(20.9 + i * .06, nota(f, .9, 4), .1)
import wave
with wave.open(T + 'efekt.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(HZ); w.writeframes((np.clip(ef, -1, 1) * 32767).astype('<i2').tobytes())
ms = int(A0 * 1000)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', 'tanitim/ses/kutu.mp3', '-i', 'tanitim/cikti/muzik.wav', '-i', T + 'efekt.wav', '-filter_complex',
    f'[1:a]aresample=44100,adelay={ms}:all=1,apad,asplit[s][k];[2:a]volume=0.5[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=350[m];[3:a]volume=0.9[e];[s][m][e]amix=inputs=3:normalize=0:duration=longest,atrim=0:{SURE},afade=t=out:st={SURE - 1.2}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]',
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-t', str(SURE), '-movflags', '+faststart', CIKTI], stdin=subprocess.PIPE)
for i in range(int(SURE * FPS)): p.stdin.write(cizim(i / FPS).tobytes())
p.stdin.close(); print('kod', p.wait(), CIKTI)
