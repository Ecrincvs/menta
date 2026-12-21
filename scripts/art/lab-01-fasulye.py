"""Fasulye deneyi: referanstan (docs/reference/lab-01-fasulye.jpg) temiz sahne ve hareketli parçalar.
Kullanım: python scripts/art/lab-01-fasulye.py   Koordinatlar 2576x1449 görünüme göredir."""
import cv2, numpy as np
from PIL import Image
K = 2688 / 2576
src = cv2.imread('docs/reference/lab-01-fasulye.jpg').astype(np.float32)
im = src.copy()
OUT = 'public/assets/art/lab/01/'
q = lambda v: int(round(v * K))
rng = np.random.default_rng(1)

def satir(x0, y0, x1, y1, w=8, maske=None):
    """satır satır: iki yandaki renk arasında geçiş (yatay dokular)"""
    a, b, t, d = q(x0), q(x1), q(y0), q(y1)
    L = np.median(im[t:d, a - w:a], axis=1)[:, None]; R = np.median(im[t:d, b:b + w], axis=1)[:, None]
    s = np.linspace(0, 1, b - a)[None, :, None]
    yama = L * (1 - s) + R * s
    if maske is None: im[t:d, a:b] = yama
    else:
        m = maske[t:d, a:b, None]; im[t:d, a:b] = im[t:d, a:b] * (1 - m) + yama * m
def sutun(x0, y0, x1, y1, w=8, alt=True):
    """sütun sütun: üst ve alttaki renk arasında geçiş (dikey dokular)"""
    a, b, t, d = q(x0), q(x1), q(y0), q(y1)
    U = np.median(im[t - w:t, a:b], axis=0)[None]; D = np.median(im[d:d + w, a:b], axis=0)[None] if alt else U
    s = np.linspace(0, 1, d - t)[:, None, None]
    im[t:d, a:b] = U * (1 - s) + D * s
def bos(): return np.zeros(im.shape[:2], np.uint8)
def boya(m, r=6):
    global im
    im = cv2.inpaint(np.clip(im, 0, 255).astype(np.uint8), m, r, cv2.INPAINT_TELEA).astype(np.float32)

# 1) kesikli oklar
m = bos()
ok = np.array([[418, 553], [560, 553], [700, 565], [840, 595], [960, 640], [1060, 695], [1124, 738]], float)
ok2 = np.array([[418, 730], [560, 714], [700, 713], [840, 726], [960, 755], [1105, 812]], float)
ok3 = np.array([[418, 902], [520, 880], [640, 870], [735, 873]], float)
for o in (ok, ok2, ok3): cv2.polylines(m, [np.round(o * K).astype(int)], False, 255, 26)
for x, y in ((1108, 727), (1088, 803), (720, 873)): cv2.circle(m, (q(x), q(y)), 24, 255, -1)
b, g, r = [src[..., i] for i in range(3)]
gri = ((b - r > 6) & (r < 205) & (b > 130)).astype(np.uint8)
gri = cv2.dilate(gri, np.ones((9, 9), np.uint8))
boya(m * gri, 5)
for o in (ok, ok2):  # dikey çizgilerin (pencere, sütun) üstünden geçen yerler
    for x in range(640, 1000, 4):
        y = np.interp(x, o[:, 0], o[:, 1]); sutun(x, y - 17, x + 4, y + 17, w=4)

# 2) zaman çizgisi, konuşma balonu, ışıltılar: duvar
sutun(886, 422, 1700, 584)
kav = bos()  # kavanoz korunur
cv2.fillPoly(kav, [np.round(np.array([[1141, 762], [1160, 745], [1220, 736], [1290, 733], [1360, 736], [1420, 745], [1437, 762], [1438, 800], [1432, 818], [1452, 842], [1459, 880], [1459, 1075], [1440, 1110], [1400, 1125], [1180, 1125], [1140, 1110], [1120, 1075], [1120, 880], [1128, 842], [1146, 818], [1140, 800]]) * K).astype(int)], 1)
dis = cv2.GaussianBlur((1 - kav).astype(np.float32), (0, 0), 1.2)
satir(1000, 584, 1690, 875, maske=dis)
satir(1000, 875, 1575, 1027, maske=dis)

# 3) su kabı, damlalar, su birikintisi
sutun(725, 786, 1062, 1024, alt=False)
satir(852, 1031, 1030, 1128, w=5)
satir(895, 1022, 1064, 1034, w=5)

# 4) güneş parıltısı ve kart yerleri (sol)
m = bos()
cv2.rectangle(m, (q(96), q(998)), (q(424), q(1168)), 255, -1)
cv2.ellipse(m, (q(450), q(1072)), (q(255), q(135)), 0, 0, 360, 255, -1)
maske_masa = bos(); cv2.fillPoly(maske_masa, [np.round(np.array([[815, 1025], [670, 1150], [670, 1235], [1000, 1235], [1000, 1025]]) * K).astype(int)], 1)
m[maske_masa > 0] = 0
gok = im[q(445):q(450), q(200):q(300)].mean((0, 1)); yes = im[q(816):q(822), q(150):q(300)].mean((0, 1)); koyu = im[q(990):q(996), q(120):q(300)].mean((0, 1))
for y0, y1, u, a in ((474, 636, None, None), (650, 812, None, None), (826, 988, None, None)): sutun(96, y0, 424, y1, w=4)
boya(m, 9)
yan = np.median(im[q(858):q(1024), q(700):q(714)], axis=1)[:, None]  # sütunun solundaki duvar
im[q(858):q(1024), q(712):q(792)] = np.repeat(yan, q(792) - q(712), axis=1)
# duvarı yumuşat (kavanoz, dolap, ölçer hariç)
d = np.zeros(im.shape[:2], np.float32)
for x0, y0, x1, y1 in ((966, 408, 1800, 740), (966, 740, 1690, 875), (966, 875, 1572, 1024)): d[q(y0):q(y1), q(x0):q(x1)] = 1
d *= (cv2.dilate(kav, np.ones((9, 9), np.uint8)) == 0)
pay = cv2.GaussianBlur(d, (0, 0), 22); bl = cv2.GaussianBlur(im * d[..., None], (0, 0), 22) / np.maximum(pay, 1e-3)[..., None]
im = np.where(d[..., None] > 0, bl, im)

# 5) sağ panel ve tilki
tilki_yer = (2190, 430, 2500, 650)
tahta = im[q(600):q(640), q(2180):q(2205)].mean((0, 1))
im[q(400):q(690), q(1926):q(2524)] = cv2.GaussianBlur(np.median(im[q(400):q(690), q(1916):q(1926)], axis=1)[:, None], (1, 41), 0).reshape(-1, 1, 3)
a = np.median(im[q(640):q(1229), q(1950) - 6:q(1950)], axis=1)[:, None]
yama = np.repeat(a, q(2524) - q(1936), axis=1)
im[q(742):q(1229), q(1936):q(2524)] = yama[q(742) - q(640):]
ust = np.median(im[q(676):q(742), q(1905):q(1912)], axis=1)[:, None]
im[q(676):q(742), q(1912):q(2524)] = ust
koy = im[q(885):q(1229), q(1936):q(2524)]
for x in (2030, 2300): cv2.line(im, (q(x), q(966)), (q(x), q(1229)), (74, 116, 170), 3)
for x in (2000, 2060): cv2.line(im, (q(x), q(1068)), (q(x), q(1128)), (120, 112, 108), 15, cv2.LINE_AA); cv2.line(im, (q(x), q(1068)), (q(x), q(1128)), (176, 170, 166), 9, cv2.LINE_AA)

# 6) kavanozun içi: sap ve pamuk gider, toprak ve cam kalır
satir(1262, 727, 1322, 842)
satir(1166, 842, 1414, 866, w=4)
sutun(1138, 862, 1444, 985, w=4, alt=False)
ust_t = im[q(962):q(1000), q(1150):q(1432)]
# toprağın üstü düz bir çizgi + dolgu
topr = np.median(src[q(1030):q(1090), q(1180):q(1215)], axis=(0, 1))
satir(1215, 975, 1385, 1090, w=6)
m = bos(); cv2.rectangle(m, (q(1136), q(938)), (q(1444), q(988)), 1, -1); m = m & kav
kat = im.copy(); kat[m > 0] = topr
cv2.ellipse(kat, (q(1290), q(960)), (q(149), q(17)), 0, 0, 360, tuple(float(v) for v in topr * 1.32), -1, cv2.LINE_AA)
cv2.ellipse(kat, (q(1290), q(960)), (q(149), q(17)), 0, 0, 360, tuple(float(v) for v in topr * .62), 4, cv2.LINE_AA)
al = bos(); cv2.rectangle(al, (q(1136), q(960)), (q(1444), q(988)), 1, -1); cv2.ellipse(al, (q(1290), q(960)), (q(151), q(19)), 0, 0, 360, 1, -1)
al = cv2.GaussianBlur((al & kav).astype(np.float32), (0, 0), .8)[..., None]
im = im * (1 - al) + kat * al
for _ in range(34):
    x, y = rng.uniform(1205, 1390), rng.uniform(995, 1088); r = rng.uniform(2, 5.5); c = topr * rng.choice([.72, 1.25])
    cv2.ellipse(im, (q(x), q(y)), (int(r * 1.3), int(r)), rng.uniform(0, 90), 0, 360, tuple(float(v) for v in c), -1, cv2.LINE_AA)
# 7) ölçer ekranı
cv2.fillPoly(im, [np.round(np.array([[1628, 962], [1733, 971], [1723, 1096], [1614, 1086]]) * K).astype(int)], tuple(float(v) for v in src[q(1050):q(1056), q(1690):q(1720)].mean((0, 1))), cv2.LINE_AA)

sahne = np.clip(im, 0, 255)[q(406):q(1229), q(54):q(2523)].copy()
# sol pencere: kartların ardında kalan bölüm yeniden çizilir (sahne pikselleri)
H, B, SS = 860, 640, 4
def cok(noktalar, renk):
    al = np.zeros((H * 2, B * 2), np.uint8); cv2.fillPoly(al, [np.round(np.array(noktalar, float) * 2).astype(int)], 255, cv2.LINE_AA)
    a = cv2.resize(al, (B, H), interpolation=cv2.INTER_AREA)[:sahne.shape[0], :, None] / 255.
    sahne[:, :B] = sahne[:, :B] * (1 - a) + (renk[:sahne.shape[0]] if isinstance(renk, np.ndarray) else np.array(renk[::-1], np.float32)) * a
def cizgi(x0, y0, x1, y1, renk=(176, 126, 92), k=2):
    kat = sahne[:, :B].astype(np.uint8).copy(); cv2.line(kat, (x0, y0), (x1, y1), tuple(int(v) for v in renk[::-1]), k, cv2.LINE_AA); sahne[:, :B] = kat
t = np.linspace(0, 1, H)[:, None, None]
cok([(0, 70), (366, 100), (366, 512), (0, 588)], (np.array([250, 236, 214]) * (1 - t) + np.array([244, 250, 246]) * t).astype(np.float32))
for x, y, yc, renk in ((10, 262, 62, (221, 235, 194)), (84, 232, 58, (221, 235, 194)), (150, 280, 56, (221, 235, 194)), (215, 340, 58, (212, 230, 188)), (280, 392, 52, (221, 235, 194)), (340, 430, 48, (212, 230, 188)), (20, 380, 80, (190, 218, 172)), (120, 410, 74, (190, 218, 172)), (215, 455, 62, (190, 218, 172)), (300, 480, 52, (176, 209, 163))):
    a = np.linspace(0, 2 * np.pi, 40); cok([(np.clip(x + np.cos(v) * yc, 0, 366), y + np.sin(v) * yc) for v in a], renk)
cok([(0, 400), (150, 430), (366, 500), (366, 512), (0, 588)], (183, 213, 167))
cok([(0, 40), (366, 70), (366, 104), (0, 76)], (222, 194, 168)); cizgi(0, 40, 366, 70); cizgi(0, 76, 366, 104)
duv = np.median(sahne[:, 600:640], axis=1)[:, None]; duv = np.vstack([duv, duv[-3:]])[:H]; duv[:640] = duv[640]
cok([(0, 730), (560, 578), (610, 640), (610, 860), (0, 860)], duv.astype(np.float32))
cok([(0, 588), (366, 512), (386, 508), (386, 545), (0, 642)], (222, 194, 168))
cok([(0, 642), (386, 545), (450, 545), (507, 562), (0, 692)], (253, 243, 224))
cok([(0, 692), (507, 562), (565, 577), (0, 732)], (232, 205, 176))
for c in ((0, 588, 366, 512), (0, 612, 386, 526), (0, 642, 386, 545), (0, 692, 507, 562), (0, 732, 565, 577)): cizgi(*c)
cok([(364, 0), (386, 0), (386, 550), (364, 550)], (240, 219, 196)); cizgi(365, 0, 365, 512); cizgi(384, 0, 384, 548)
sahne = np.clip(sahne, 0, 255).astype(np.uint8)
Image.fromarray(cv2.cvtColor(sahne, cv2.COLOR_BGR2RGB)).save(OUT + 'oda.webp', quality=88, method=6)

# ---- saydam parçalar: kenardan zemin taşırılarak kesilir
def kes(ad, x0, y0, x1, y1, tol=16, en=None, sil=(), yesil=False, az=.02, ince=False):
    p = src[q(y0):q(y1), q(x0):q(x1)].astype(np.uint8).copy(); h, w = p.shape[:2]
    m = np.zeros((h + 2, w + 2), np.uint8)
    yum = cv2.bilateralFilter(p, 7, 25, 5)
    for x in range(0, w, 3):
        for y in (0, h - 1):
            if not m[y + 1, x + 1]: cv2.floodFill(yum, m, (x, y), 0, (tol,) * 3, (tol,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
    for y in range(0, h, 3):
        for x in (0, w - 1):
            if not m[y + 1, x + 1]: cv2.floodFill(yum, m, (x, y), 0, (tol,) * 3, (tol,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
    al = (m[1:-1, 1:-1] == 0).astype(np.uint8)
    if yesil:
        P = p.astype(int); al = (~((P[..., 1] - P[..., 2] > 14) & (P[..., 1] - P[..., 0] > 5))).astype(np.uint8); al = cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        gri = (np.abs(P[..., 2] - P[..., 0]) < 34) & (P.mean(-1) > 105) & (P.mean(-1) < 205); gri[:, :q(2404) - q(x0)] = False; gri[q(528) - q(y0):] = False; al[cv2.dilate(gri.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0] = 0  # arkadaki kâğıt
        for a, b, c, d in sil: al[max(0, q(b) - q(y0)):q(d) - q(y0), q(a) - q(x0):q(c) - q(x0)] = 0
    n, et, ist, _ = cv2.connectedComponentsWithStats(al)
    if n > 1:
        bb = ist[1:, 4].max(); al = np.isin(et, [i for i in range(1, n) if ist[i, 4] > max(12, bb * az)]).astype(np.uint8)
    for a, b, c, d in sil: al[q(b) - q(y0):q(d) - q(y0), q(a) - q(x0):q(c) - q(x0)] = 0
    if not ince: al = cv2.erode(al, np.ones((3, 3), np.uint8))
    af = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), .8)
    ys, xs = np.where(af > 8); s = (slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1))
    rgba = np.dstack([cv2.cvtColor(p, cv2.COLOR_BGR2RGB), af.astype(np.uint8)])[s]
    i = Image.fromarray(rgba)
    if en: i = i.resize((en, round(en * i.height / i.width)), Image.LANCZOS)
    i.save(OUT + ad + '.webp', quality=92, method=6)
kes('pamuk', 222, 495, 324, 575, tol=5)
kes('fasulye', 230, 672, 318, 752, tol=30)
kes('su', 240, 845, 304, 928, tol=30)
kes('gunes', 230, 1022, 316, 1102, tol=9, az=.004, ince=True)
kes('kap', 728, 788, 902, 960, tol=7)
kes('tilki', 2226, 432, 2480, 642, yesil=True, az=.03, sil=((2434, 430, 2482, 562),))
kes('tohum', 950, 477, 1005, 520, tol=30)
kes('kok', 1140, 474, 1218, 523, tol=8, ince=True)
kes('filiz', 1354, 476, 1414, 522, tol=30)
kes('buyume', 1554, 474, 1630, 522, tol=30)
# yapraklar: yeşil + kenar çizgisi
p = src[q(636):q(745), q(1185):q(1400)]; b, g, r = [p[..., i] for i in range(3)]
al = ((g > r + 10) & (g > b + 25)).astype(np.uint8); al = cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = cv2.erode((et == 1 + ist[1:, 4].argmax()).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32)
Image.fromarray(np.dstack([cv2.cvtColor(p.astype(np.uint8), cv2.COLOR_BGR2RGB), (cv2.GaussianBlur(al, (0, 0), .8) * 255).astype(np.uint8)])).save(OUT + 'yaprak.webp', quality=92, method=6)

# önizleme
import sys, glob, os
if len(sys.argv) > 1:
    t = Image.new('RGB', (1500, 420), '#ff9ad5'); x = 6
    for f in sorted(glob.glob(OUT + '*.webp')):
        if 'oda' in f: continue
        i = Image.open(f).convert('RGBA'); print(os.path.basename(f), i.size); t.paste(i, (x % 1400, 6 + x // 1400 * 210), i); x += i.width + 12
    t.save(sys.argv[1] + '/parca.png'); Image.open(OUT + 'oda.webp').save(sys.argv[1] + '/oda.png')
