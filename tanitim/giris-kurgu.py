"""Giriş sayfasının tanıtım filmi (1920x1080): tilki klipleri kendi hızında (24 kare/sn, dokunulmaz) + gerçek uygulama kayıtları (30 kare/sn) + anlatım + müzik.
   python tanitim/giris-kurgu.py ornek CIKTI.jpg 1 5 20   -> bu saniyelerin kareleri
   python tanitim/giris-kurgu.py parca I N                -> orta bölümün I. parçası (N parçaya bölünür, aynı anda çalıştırılır)
   python tanitim/giris-kurgu.py birlestir N              -> tilki klipleri + ses + birleştirme -> tanitim/cikti/mentaders-tanitim-filmi.mp4
   Geçişler yalnız yumuşak karışımdır; geçiş sesi, parlama ve kayma yok (proje sahibi 2026-12-27)."""
import cv2, numpy as np, json, subprocess, sys, wave, functools
T = 'tanitim/cikti/giris/'; CIKTI = 'tanitim/cikti/mentaders-tanitim-filmi.mp4'; SES = 'tanitim/ses/film/'; KL = 'C:/Users/klein/Downloads/'; ACILIS, KAPANIS = KL + 'gemini_generated_video_8b81c0d3.mp4', KL + 'gemini_generated_video_1695ba01.mp4'
W, H, FPS = 1920, 1080, 30
KOD = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-video_track_timescale', '90000']
cv2.setNumThreads(1)
# --- anlatımın yerleşimi: bölüm -> filmdeki başlangıcı ---
SU = {'neden': 6.32, 'yol': 12.8, 'ders': 30.56, 'kutu': 18.08, 'oyun': 14.4, 'lab': 12.32, 'veli': 19.44, 'ogretmen': 26.0, 'son': 7.68}
ARA = {'neden': .75, 'yol': .5, 'ders': .6, 'kutu': .8, 'oyun': .7, 'lab': .7, 'veli': .8, 'ogretmen': .8, 'son': .7}
KS = 10.0  # tilki kliplerinin boyu (240 kare, 24 kare/sn)
B = {}; z = KS
for k in SU: B[k] = z + ARA[k]; z = B[k] + SU[k]
KAP = round((z + .9) * FPS) / FPS; SURE = KAP + KS
def oku(y, f=1): return cv2.imdecode(np.fromfile(y, 'uint8'), f)
@functools.lru_cache(None)
def Y(ad):
    a = oku(T + f'y/{ad}.png', -1).astype('float32'); a[..., :3] *= a[..., 3:] / 255; return a
@functools.lru_cache(None)
def Z(ad): return oku(T + f'y/z-{ad}.png')
@functools.lru_cache(None)
def KY(ad): return json.load(open(T + ad + '/kayit.json', encoding='utf8'))
@functools.lru_cache(4)
def jpg(f): return oku(T + f)
def kare(ad, t):
    f = KY(ad)['kareler'][0][1]
    for s, y in KY(ad)['kareler']:
        if s > t: break
        f = y
    return jpg(f)
yum = lambda k: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, k)))
geri = lambda k: 1 - (1 - min(1, max(0, k))) ** 3
def koy(im, p, cx, cy, s=1.0, al=1.0, aci=0):
    if al <= .01 or s <= .03: return
    h, w = p.shape[:2]; M = cv2.getRotationMatrix2D((w / 2, h / 2), aci, s); M[:, 2] += (cx - w / 2, cy - h / 2)
    c = cv2.transform(np.float32([[[0, 0], [w, 0], [w, h], [0, h]]]), M)[0]
    x0, y0 = np.maximum(0, np.floor(c.min(0)).astype(int)); x1, y1 = np.minimum((W, H), np.ceil(c.max(0)).astype(int) + 1)
    if x1 <= x0 or y1 <= y0: return
    M[:, 2] -= (x0, y0); o = cv2.warpAffine(p, M, (int(x1 - x0), int(y1 - y0)), flags=cv2.INTER_AREA if s < .6 else cv2.INTER_LINEAR) * min(1, al)
    r = im[y0:y1, x0:x1]; r[:] = np.clip(r * (1 - o[..., 3:] / 255) + o[..., :3], 0, 255).astype('uint8')
# --- ekran çerçevesi ---
EW, EH, CR, GP = 1600, 900, 16, 50; EX, EY = 960, 597
def yuvar(w, h, r):
    m = np.zeros((h * 2, w * 2), 'uint8'); r *= 2; cv2.rectangle(m, (r, 0), (w * 2 - r, h * 2), 255, -1); cv2.rectangle(m, (0, r), (w * 2, h * 2 - r), 255, -1)
    for x in (r, w * 2 - r - 1):
        for y in (r, h * 2 - r - 1): cv2.circle(m, (x, y), r, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA)
TW, TH = EW + 2 * CR, EH + 2 * CR
TAB = np.zeros((TH + 2 * GP, TW + 2 * GP, 4), 'float32'); g = np.zeros(TAB.shape[:2], 'float32'); g[GP + 14:GP + 14 + TH, GP:GP + TW] = yuvar(TW, TH, 38); TAB[..., 3] = cv2.GaussianBlur(g, (0, 0), 14) * .32
m = yuvar(TW, TH, 38).astype('float32')[..., None] / 255; b = TAB[GP:GP + TH, GP:GP + TW]; b[:] = b * (1 - m) + np.float32([255, 255, 255, 255]) * m
MIC = yuvar(EW, EH, 26).astype('float32')[..., None] / 255
def ekran(im, ad, tk, cx=EX, cy=EY, s=1.0, zum=1.0, zx=.5, zy=.5, aci=0, al=1.0):
    ic = kare(ad, tk); h, w = ic.shape[:2]
    w1, h1 = w / zum, h / zum; x, y = (w - w1) * zx, (h - h1) * zy; f = EW / w1
    ic = cv2.warpAffine(ic, np.float32([[f, 0, -x * f], [0, f, -y * f]]), (EW, EH), flags=cv2.INTER_AREA if f < 1 else cv2.INTER_LINEAR)
    for o in KY(ad)['olaylar']:  # dokunuş halkası
        k = (tk - o['t'] + .12) / .5
        if 'x' in o and 0 <= k < 1:
            q = (int((o['x'] * w / 1280 - x) * f), int((o['y'] * w / 1280 - y) * f)); u = ic.copy(); r = int(14 + 26 * k); cv2.circle(u, q, r, (255, 255, 255), -1, cv2.LINE_AA); cv2.circle(u, q, r, (16, 100, 234), 6, cv2.LINE_AA); ic = cv2.addWeighted(u, .5 * (1 - k), ic, 1 - .5 * (1 - k), 0)
    if s == 1.0 and aci == 0:  # hızlı yol: gölgeli çerçeve + içerik
        x0, y0 = int(cx - TW / 2), int(cy - TH / 2); X, YY = x0 - GP, y0 - GP; a0, a1, b0, b1 = max(0, X), min(W, X + TAB.shape[1]), max(0, YY), min(H, YY + TAB.shape[0])
        if a1 <= a0 or b1 <= b0: return
        t = TAB[b0 - YY:b1 - YY, a0 - X:a1 - X]; r = im[b0:b1, a0:a1]; r[:] = (r * (1 - t[..., 3:] / 255) + t[..., :3] * (t[..., 3:] / 255)).astype('uint8')
        x0 += CR; y0 += CR; a0, a1, b0, b1 = max(0, x0), min(W, x0 + EW), max(0, y0), min(H, y0 + EH); r = im[b0:b1, a0:a1]; mm = MIC[b0 - y0:b1 - y0, a0 - x0:a1 - x0]; r[:] = (r * (1 - mm) + ic[b0 - y0:b1 - y0, a0 - x0:a1 - x0] * mm).astype('uint8'); return
    t = TAB.copy(); t[..., :3] *= t[..., 3:] / 255; e = t[GP + CR:GP + CR + EH, GP + CR:GP + CR + EW]; e[..., :3] = e[..., :3] * (1 - MIC) + ic * MIC
    koy(im, t, cx, cy, s, al, aci)
def parca(im, a, t0, x, y, n=30, hiz=900, tohum=1):
    r = np.random.default_rng(tohum); t = a - t0
    if not 0 <= t < 1.5: return
    for _ in range(n):
        u, v, b = r.uniform(0, 6.28), hiz * r.uniform(.4, 1.1), r.uniform(7, 16); c = [(70, 200, 255), (255, 255, 255), (90, 90, 255), (120, 220, 110), (255, 150, 90)][r.integers(5)]
        d = (1 - np.exp(-3 * t)) / 3 * 2; cv2.circle(im, (int(x + np.cos(u) * v * d), int(y + np.sin(u) * v * d + 520 * t * t)), max(1, int(b * (1 - t / 1.5))), c, -1, cv2.LINE_AA)
def etiket(im, ad):
    if ad: koy(im, Y('r-' + ad), 960, 74)
# --- ÇEKİMLER: (film saniyesi, zemin, başlık, kayıt, kayıttaki an, hız, seçenek) ya da (saniye, zemin, işlev) ---
C = []
def ekle_(bolum, l):
    for x in l: C.append((B[bolum] + x[0],) + x[1:])
ol = lambda ad, tur, i=0: [o for o in KY(ad)['olaylar'] if o['ad'] == tur][i]['t']
def s_logo(im, a, t): koy(im, Y('logo'), 960, 540, 1 + .012 * t)
KARTLAR = [('k-mat', 420, 300, 1.2, -5), ('k-tr', 1500, 300, 1.85, 5), ('k-hb', 400, 730, 2.5, 4)]
def s_kutu(im, a, t):  # yanlış sorular kutuya uçar
    v = [t - (s + .62) for *_, s, _ in KARTLAR]; zp = sum(.05 * np.exp(-5 * x) * np.cos(22 * x) for x in v if x > 0)
    koy(im, Y('kutu'), 960, 720, 1.05 * geri((t - .1) / .4) * (1 + zp) if t > .1 else 0)
    for ad, x, y, s, r in KARTLAR:
        q = yum((t - s) / .62); g = geri((t - (s - 1.2)) / .45) if t > s - 1.2 else 0
        if q < 1: koy(im, Y(ad), x + (960 - x) * q, y + (640 - y) * q - 260 * np.sin(np.pi * q), g * (1 - .75 * q), 1 - max(0, q - .85) / .15, r + 25 * q * np.sign(r)); koy(im, Y('carpi'), x + 235, y - 80, .8 * geri((t - s + .95) / .25) if q == 0 and t > s - .95 else 0)
def s_benzer(im, a, t):  # sayılar değişir, kelimeler değişir
    u = yum(t / .6); koy(im, Y('kutu'), 960, 720 + 160 * u, 1.05 - .25 * u)
    for ad, ad2, s in (('k-mat', 'k-mat2', 0), ('k-tr', 'k-tr2', 2.75)):
        u = t - s
        if u < 0 or (s == 0 and t > 2.8): continue
        g = geri(u / .35); ok = geri((u - .95) / .3) if u > .95 else 0
        koy(im, Y(ad), 960 + (480 - 960) * yum(u / .45), 760 + (380 - 760) * yum(u / .45), max(.05, 1.1 * g), 1, -3); koy(im, Y('ok'), 960, 380, ok); koy(im, Y(ad2), 1440, 380, 1.1 * geri((u - 1.15) / .3) if u > 1.15 else 0, 1, 3)
def s_cikti(im, a, t):  # soru kutudan çıkar, yıldız olur
    koy(im, Y('kutu'), 960, 760, 1.05 * (1 + (.08 * np.exp(-5 * t) * np.cos(20 * t)))); q = yum((t - .1) / .6)
    if t < 1.0: koy(im, Y('k-mat'), 960, 700 - 380 * q, .3 + .8 * q, min(1, t / .1) * min(1, max(0, (.95 - t) / .25)), 6 * (1 - q))
    if t >= .9: koy(im, Y('yildiz'), 960, 320, 1.5 * geri((t - .9) / .5), min(1, (t - .9) / .3), 5 * np.sin(a * 2.5))
    parca(im, t, .95, 960, 320, 26, 700, 8)
def s_guven(im, a, t):
    koy(im, Y('veli'), 470, 590, 1.1 * geri(t / .35)); koy(im, Y('h1'), 1230, 400, geri(t / .35)); koy(im, Y('h2'), 1230, 640, geri((t - .95) / .35) if t > .95 else 0)
def s_uclu(im, a, t):  # evde veliler, sınıfta öğretmenler, merkezde çocuğunuz
    k = yum((t - 4.35) / .6)
    for ad, tk, x, y, s0, s, e in (('veli', 1.0, 470, 400, .3, .46, 'veli'), ('sonuc', 2.2, 1450, 400, 1.4, .46, 'ogretmen'), ('ana', .3, 960, 770, 2.95, .46, None)):
        g = yum((t - s0) / .5) * (1 - k)
        if g > .01: ekran(im, ad, tk, x, y + 40 * (1 - yum((t - s0) / .5)), s, al=g); koy(im, Y('r-' + e), x, y - 262, .8, g) if e else None
    if k > 0: koy(im, Y('logo'), 960, 360, .95, k); koy(im, Y('dene'), 960, 640, 1, yum((t - 5.0) / .5)); koy(im, Y('adres'), 960, 830, 1.1, yum((t - 6.5) / .5))
def ustune(ad, x, y, s0, s=1.0, cik=99):
    return lambda im, a, t: koy(im, Y(ad), x, y, s * geri((t - s0) / .3) if t > s0 else 0, min(1, (cik - t) / .2))
def u_pdf(im, a, t):
    q = yum((t - .5) / .8); koy(im, Y('kagit'), 230 + 560 * q, 380 + 420 * q, geri(t / .3) * (1 - .55 * q), 1 - max(0, q - .85) / .15, -10 + 10 * q)
def u_odev(im, a, t):
    q = yum((t - .15) / .75); koy(im, Y('k-odev'), 200 + 1190 * q, 250 + 440 * q - 180 * np.sin(np.pi * q), geri(t / .25) * (1 - .45 * q), 1 - max(0, q - .85) / .15, -8 * (1 - q))
def kur():
    d = lambda ad, w: ol(ad, 'dogru') - w; h = lambda z, x=.5, y=.5: dict(zum=(z, z), zx=x, zy=y)
    lb, zh, zb = ol('labirent', 'bitti'), ol('zipla', 'hop'), ol('zipla', 'bitti'); yt = ol('yanlis', 'yanlis')
    ekle_('neden', [(-.75, 'acik', s_logo), (3.0, 'mor', None, 'yol-turkce', .1, .75, h(1))])
    ekle_('yol', [(-.3, 'mor', 'sinif', 'sinif', 0, .6, dict(h(1), son=1.2)), (3.95, 'mor', 'ana', 'ana', .2, .62, h(1)), (8.55, 'mor', 'yol', 'yol-matematik', .2, 1.3, h(1)), (10.05, 'mor', 'ada', 'ada', .1, .95, h(1))])
    ekle_('ders', [(-.35, 'mavi', 'turkce', 'tr-deyim', .1, .72, h(1)), (2.95, 'mavi', 'turkce', 'tr-oku', d('tr-oku', .75), 1, h(1)), (4.25, 'mavi', 'turkce', 'tr-mecaz', 3.0, 1.05, h(1)),
        (6.65, 'mavi', 'matematik', 'mat-problem', 0, .68, h(1)), (9.0, 'mavi', 'matematik', 'mat-denk', 3.9, 1.15, h(1)), (10.35, 'mavi', 'matematik', 'mat-kesir', .85, 1.0, h(1)),
        (11.7, 'mavi', 'hayat', 'hb-yon', 1.0, 1.0, h(1)), (13.95, 'mavi', 'hayat', 'hb-tarih', 3.0, 1.0, h(1)), (15.7, 'mavi', 'fen', 'fen-dunya', 3.0, 1.0, h(1)), (18.75, 'mavi', 'sosyal', 'sos-baskent', .3, .8, h(1)),
        (22.35, 'mavi', 'eslestir', 'sos-mucit', 1.0, 1.1, h(1)), (23.45, 'mavi', 'sirala', 'mat-kesir', .9, 1.5, h(1)), (24.25, 'mavi', 'grupla', 'mat-denk', 4.4, 1.4, h(1)), (25.05, 'mavi', 'coz', 'mat-problem', d('mat-problem', .4), 1, h(1)), (25.9, 'mavi', None, 'geri-donusum', 1.3, 1.0, h(1))])
    ekle_('kutu', [(-.4, 'mor', 'bilemezse', 'yanlis', yt - 1.75, .9, h(1)), (3.85, 'mor', s_kutu), (7.4, 'mor', s_benzer), (11.5, 'mor', 'kutu', 'kutu', .95, .33, h(1)),
        (14.2, 'mor', 'bir', 'benzer1', d('benzer1', .85), 1, h(1)), (15.4, 'mor', 'iki', 'benzer2', d('benzer2', .7), 1, h(1)), (16.75, 'mor', s_cikti)])
    ekle_('oyun', [(-.4, 'yesil', 'oyun', 'ada', 1.6, .55, h(1)), (2.6, 'yesil', 'labirent', 'labirent', lb - 2.6, 1.5, h(1)), (4.7, 'yesil', 'zipla', 'zipla', zh - .55, 1.0, h(1)), (6.4, 'yesil', 'solucan', 'solucan', .1, .85, h(1)), (8.7, 'yesil', 'icinde', 'labirent', .1, .1, h(1)), (12.0, 'yesil', None, 'zipla', zb - 1.0, .9, h(1))])
    ekle_('lab', [(-.4, 'mavi', 'lab', 'yuzme', .2, 1.05, h(1)), (2.4, 'mavi', 'lab', 'devre', ol('devre', 'yandi') + .3, 1.0, h(1)), (3.95, 'mavi', 'lab', 'lab', .1, 1.0, h(1)), (6.6, 'mavi', 'lab', 'yuzme', 4.0, 1.0, h(1)), (8.1, 'mavi', 'neden', 'neden', 0, .5, h(1))])
    ekle_('veli', [(-.4, 'mor', 'veli', 'veli', .1, .3, h(1)), (2.95, 'mor', 'plan', 'plan', .1, .6, h(1)), (8.8, 'mor', 'panel', 'veli', .9, 1.0, h(1)), (13.4, 'mor', 'sure', 'sure', 0, .75, h(1.15, x=.9, y=.1)), (15.6, 'mor', s_guven)])
    ekle_('ogretmen', [(-.4, 'mavi', 'ogretmen', 'sinif-ac', .25, .001, h(1)), (3.4, 'mavi', 'kod', 'sinif-ac', .26, 1.0, h(1)), (6.05, 'mavi', 'uyelik', 'katildi', .1, .95, h(1)), (8.45, 'mavi', 'pdf', 'pdf', .2, .3, h(1.12, x=.45, y=.95), u_pdf), (10.65, 'mavi', 'odev', 'pdf', 11.0, .85, h(1.12, x=.45)),
        (12.5, 'mavi', 'kime', 'kime', -.58, .72, h(1.18, x=.45, y=.75)), (17.3, 'mavi', 'dustu', 'dustu', .1, .75, h(1)), (20.9, 'mavi', 'sonuc', 'sonuc', .2, .8, h(1))])
    ekle_('son', [(-.4, 'acik', s_uclu)])
kur(); GEC = .45
def klip(y, i):
    c = cv2.VideoCapture(y); c.set(cv2.CAP_PROP_POS_FRAMES, i); return cv2.resize(c.read()[1], (W, H), interpolation=cv2.INTER_LANCZOS4)
@functools.lru_cache(None)
def kapanis_ilk(): return klip(KAPANIS, 0)
ONB = {}  # aynı ekran karesi yeniden çizilmez (hız ve bellek)
def cekim(i, a):
    c = C[i]; t = a - c[0]
    if callable(c[2]): im = Z(c[1]).copy(); c[2](im, a, t); return im
    _, _, et, ad, k0, hz, s = c[:7]; tk = min(s.get('son', 99), max(0, k0 + t * hz)); im = None
    kayit = [y for z, y in KY(ad)['kareler'] if z <= tk][-1]; halka = any('x' in o and 0 <= (tk - o['t'] + .12) / .5 < 1 for o in KY(ad)['olaylar'])
    if ONB.get(i, (0,))[0] == kayit and not halka: im = ONB[i][1].copy()
    else:
        im = Z(c[1]).copy(); ekran(im, ad, tk, EX, EY, 1.0, s['zum'][0], s['zx'], s['zy']); etiket(im, et)
        if not halka:
            for k in [k for k in ONB if k < i - 1]: del ONB[k]
            ONB[i] = (kayit, im.copy())
    if len(c) > 7: c[7](im, a, t)
    return im
def karis(x, y, k): return cv2.addWeighted(x, 1 - k, y, k, 0)
def cizim(a):
    if a < KS: return klip(ACILIS, int(a * 24))
    if a >= KAP: return klip(KAPANIS, min(239, int((a - KAP) * 24)))
    i = max([j for j, c in enumerate(C) if a >= c[0]] or [0]); im = cekim(i, a); t = a - C[i][0]
    if i and t < GEC: im = karis(cekim(i - 1, a), im, yum(t / GEC))
    if a < KS + .6: im = karis(np.zeros_like(im), im, yum((a - KS) / .6))  # patinin karanlığından açılır
    if a > KAP - .6: im = karis(im, kapanis_ilk(), yum((a - KAP + .6) / .6))
    return im
if __name__ == '__main__':
    is_ = sys.argv[1]
    if is_ == 'ornek':
        l = [cv2.putText(cv2.resize(cizim(float(s)), (480, 270), interpolation=cv2.INTER_AREA), s, (6, 262), 0, .5, (0, 0, 255), 2) for s in sys.argv[3:]]
        while len(l) % 4: l.append(np.zeros_like(l[0]))
        cv2.imwrite(sys.argv[2], np.vstack([np.hstack(l[i:i + 4]) for i in range(0, len(l), 4)]))
    if is_ == 'zaman': print('SURE', SURE, 'KAP', round(KAP, 2), {k: round(v, 2) for k, v in B.items()})
    if is_ == 'parca':
        i, n = int(sys.argv[2]), int(sys.argv[3]); n0, N = round(KS * FPS), round(KAP * FPS); a, b = n0 + (N - n0) * i // n, n0 + (N - n0) * (i + 1) // n
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-threads', '3', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', *KOD, T + f'p{i}.mp4'], stdin=subprocess.PIPE)
        for f in range(a, b): p.stdin.write(cizim(f / FPS).tobytes())
        p.stdin.close(); print('parça', i, p.wait())
    if is_ == 'birlestir':
        n = int(sys.argv[2])
        for y, ad in ((ACILIS, 'tac'), (KAPANIS, 'tkap')): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', y, '-an', '-vf', 'scale=1920:1080:flags=lanczos:out_color_matrix=bt709:out_range=tv' + (',fade=t=out:st=9.4:d=0.6' if ad == 'tkap' else ''), *KOD, T + ad + '.mp4'], check=True)
        open(T + 'liste.txt', 'w').write(''.join(f"file '{x}.mp4'\n" for x in ['tac', *[f'p{i}' for i in range(n)], 'tkap']))
        def olc(l):  # sesin ortalama düzeyi (LUFS); ses ezilmez, yalnız tek bir kazanç verilir
            r = subprocess.run(['ffmpeg', '-hide_banner', *sum([['-i', SES + x + '.mp3'] for x in l], []), '-filter_complex', ''.join(f'[{i}:a]' for i in range(len(l))) + f'concat=n={len(l)}:v=0:a=1,ebur128', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf8').stderr; return float(r.split('I:')[-1].split('LUFS')[0])
        kk, kt = -17 - olc(list(B)), -17 - olc(['tilki', 'tilkison']); print('kazanç', kk, kt)
        g, fl, ad = ['-f', 'concat', '-safe', '0', '-i', T + 'liste.txt', '-i', T + 'muzik.wav'], [], []
        def ses(d, at, kz, bas=0, son=None, hiz=1.0):
            j = 2 + len(ad); g.extend(['-i', SES + d + '.mp3']); kes = f'atrim={bas}' + (f':{son}' if son else '') + ',asetpts=PTS-STARTPTS,'
            fl.append(f'[{j}:a]{kes}' + (f'atempo={hiz},' if hiz != 1 else '') + f'highpass=f=70,volume={kz}dB,aresample=48000,adelay={int(at * 1000)}:all=1,aresample=async=1:first_pts=0,apad[s{j}]'); ad.append(f'[s{j}]')
        for at, b, e, h in ((1.1, 0, 1.76, 1.06), (2.98, 1.78, 4.3, 1.12), (5.28, 4.32, 7.68, 1.1), (8.08, 7.68, None, 1.0)): ses('tilki', at, kt, b, e, h)  # ağız hareketleri: 1.1, 3.0, 5.3, 8.2
        for k, v in B.items(): ses(k, v, kk)
        ses('tilkison', KAP + 1.93, kt, 0, 1.06); ses('tilkison', KAP + 3.15, kt, 1.08)
        f = ';'.join(fl) + f";{''.join(ad)}amix=inputs={len(ad)}:normalize=0:duration=longest,atrim=0:{SURE},asplit[s][k];[1:a]aresample=48000,volume=0.26[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=4:attack=80:release=700[m];[s][m]amix=inputs=2:normalize=0:duration=longest,atrim=0:{SURE},afade=t=out:st={SURE - 2}:d=2,volume=1.5dB,alimiter=limit=0.84:level=0,aresample=48000:async=1:first_pts=0[a]"
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', *g, '-filter_complex', f, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', str(SURE), '-movflags', '+faststart', CIKTI]); print('kod', r.returncode, CIKTI, SURE)
