"""Güvenli geçiş deneyi: cadde temizlenir (çocuk, otobüs, ok, düğmeler, kartlar, ışık hüzmesi); çocuk, otobüs ve tilki kesilir.
Kullanım: python scripts/art/lab-05-trafik.py [önizleme klasörü]   Koordinatlar 2576x1449 görünüme göredir; sahne y 135–1395."""
import cv2, numpy as np, sys, os
from PIL import Image
ham = cv2.resize(cv2.imread('docs/reference/lab-05-trafik.jpg'), (2576, 1449), interpolation=cv2.INTER_AREA); im = ham.astype(np.float32); H, W = im.shape[:2]
OUT = 'public/assets/art/lab/05/'; os.makedirs(OUT, exist_ok=True); rng = np.random.default_rng(5); KX, KY = 1167, 624  # yolun kaçış noktası
def satir(a, u, b, d, w=8, doku=1.5):
    L = np.median(im[u:d, a - w:a], axis=1)[:, None]; R = np.median(im[u:d, b:b + w], axis=1)[:, None]; L, R = [cv2.GaussianBlur(v, (1, 3), 0).reshape(-1, 1, 3) for v in (L, R)]
    s = np.linspace(0, 1, b - a)[None, :, None]; s = s * s * (3 - 2 * s); im[u:d, a:b] = L * (1 - s) + R * s + rng.normal(0, doku, (d - u, b - a, 1))
def webp(ad, bgr, a=None, q=88):
    rgb = cv2.cvtColor(np.clip(bgr, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB); Image.fromarray(rgb if a is None else np.dstack([rgb, a])).save(OUT + ad + '.webp', quality=q, method=6)
def tek(al):
    n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8); kon, _ = cv2.findContours(al, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); al[:] = 0; cv2.drawContours(al, kon, -1, 1, -1); return al
def kes(ad, x0, y0, x1, y1, pol, ic=()):
    p = ham[y0:y1, x0:x1].copy(); m = np.zeros(p.shape[:2], np.uint8); cv2.fillPoly(m, [np.array(pol) - (x0, y0)], 3)
    for q in ic: cv2.fillPoly(m, [np.array(q) - (x0, y0)], 1)
    cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); al = tek(cv2.morphologyEx(((m == 1) | (m == 3)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)))
    a = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), .9).astype(np.uint8); webp(ad, p, a, 92); tam = np.zeros((H, W), np.uint8); tam[y0:y1, x0:x1] = al; return tam
C = lambda *l: [(int(340 + x / 1.7), int(640 + y / 1.7)) for x, y in l]
cocuk = kes('cocuk', 455, 750, 600, 1058, C((222, 235), (262, 200), (330, 192), (400, 212), (412, 260), (398, 340), (372, 372), (392, 420), (428, 500), (420, 530), (396, 526), (364, 470), (366, 560), (384, 640), (412, 662), (406, 690), (342, 700), (322, 640), (304, 640), (304, 682), (278, 690), (232, 652), (250, 600), (262, 525), (200, 510), (202, 440), (232, 375), (290, 365), (244, 350), (228, 300)),
    [C((262, 230), (380, 230), (385, 330), (330, 365), (280, 345)), C((270, 400), (355, 395), (355, 515), (275, 510)), C((280, 540), (345, 540), (360, 630), (345, 640))])
otobus = kes('otobus', 860, 672, 1150, 918, C((898, 185), (935, 190), (942, 110), (985, 82), (1090, 72), (1200, 74), (1262, 98), (1322, 100), (1350, 150), (1370, 160), (1362, 262), (1335, 284), (1280, 268), (1276, 385), (1240, 395), (1230, 450), (1185, 455), (1172, 420), (996, 420), (988, 452), (940, 454), (930, 416), (906, 408), (918, 300), (932, 255), (900, 250)),
    [C((960, 130), (1250, 130), (1250, 370), (1200, 400), (935, 395)), C((1290, 120), (1320, 120), (1340, 240), (1290, 250)), C((905, 194), (930, 194), (930, 246), (905, 246))])
# --- aşama çubuğu: gökyüzü
satir(905, 135, 1672, 234)
# --- çocuk: arkasındaki kaldırım ve bisiklet yolu çizgilerin yönünde tamamlanır
m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.array(C((150, 640), (205, 500), (195, 430), (215, 200), (260, 185), (400, 190), (425, 240), (420, 400), (440, 520), (425, 700), (360, 712), (190, 690)))], 255); m = cv2.dilate(m, np.ones((7, 7), np.uint8)) > 0
kay = im.copy(); ys, xs = np.where(m); x528 = 528
A, Bk = 640 + 302 / 1.7, 640 + 448 / 1.7
def egim(y0): return np.clip(-.32 - (y0 - A) * (.156 / (Bk - A)), -.66, -.2)
yy = np.arange(560, 1300, .5); 
for x in range(xs.min(), xs.max() + 1):
    izin = yy + egim(yy) * (x - x528); hedef = np.where(m[:, x])[0]
    if not len(hedef): continue
    y0 = np.interp(hedef, izin, yy); e = egim(y0)
    def yan(yon):
        top = []; uz = np.full(len(hedef), 1e9)
        kol = np.arange(x, 380 if yon < 0 else 690, yon * 2); val = np.full((len(hedef), len(kol), 3), np.nan, np.float32)
        for i, k in enumerate(kol):
            yk = np.round(y0 + e * (k - x528)).astype(int).clip(0, H - 1); ok = ~m[yk, k] & (np.abs(k - 658) > 14); ilk = ok & (uz > 1e8); uz[ilk] = abs(k - x); al = ok & (abs(k - x) - uz < 60); val[al, i] = kay[yk[al], k]
        return np.nanmedian(val, axis=1), uz
    (L, a), (R, b) = yan(-1), yan(1); w = (b / (a + b))[:, None]; im[hedef, x] = np.where(np.isnan(L), R, np.where(np.isnan(R), L, L * w + R * (1 - w)))
# sarı kabartmalı şerit: ayakların altı yeniden çizilir
ser = np.zeros((H, W), np.uint8); cv2.fillPoly(ser, [np.array(C((396, 559), (548, 562), (250, 799), (5, 790)))], 1, cv2.LINE_8); alt = m & (np.arange(H)[:, None] > 640 + 530 / 1.7)
im[alt & (ser == 0)] = np.median(im[985:1000, 415:440].reshape(-1, 3), axis=0) + rng.normal(0, 1.5, (int((alt & (ser == 0)).sum()), 1)); kat = im.copy(); kat[ser == 1] = np.median(ham[1085:1098, 390:460].reshape(-1, 3), axis=0)
kose = [np.array(c, float) for c in C((396, 559), (5, 790), (548, 562), (250, 799))]
for i in range(1, 12):
    for j in range(0, 9):
        u, v = i / 12, (j + (i % 2) * .5) / 9; a, b = kose[0] * (1 - u) + kose[1] * u, kose[2] * (1 - u) + kose[3] * u; q = a * (1 - v) + b * v + (4, 0); cv2.line(kat, (int(q[0]), int(q[1])), (int(q[0] + 6), int(q[1] - 1)), (62, 138, 196), 2, cv2.LINE_AA)
cv2.line(kat, C((396, 559))[0], C((5, 790))[0], (60, 105, 140), 2, cv2.LINE_AA); al = cv2.GaussianBlur((m & (cv2.dilate(ser, np.ones((3, 3), np.uint8)) > 0) & alt).astype(np.float32), (0, 0), .8)[..., None]; im = im * (1 - al) + kat * al
# --- otobüs: yol, kaldırım taşı, çim ve bisiklet yolu kaçış noktasına göre çizilir
m = cv2.dilate(cv2.morphologyEx(otobus, cv2.MORPH_CLOSE, np.ones((31, 31), np.uint8)), np.ones((15, 15), np.uint8)); m[742:804, 862:900] = 1; m[794:820, 1090:1118] = 1; m[868:902, 1064:1098] = 1; cv2.fillPoly(m, [np.array([(880, 890), (1090, 890), (1100, 916), (1080, 922), (880, 922), (868, 905)])], 1)
yol = np.zeros_like(im); renk = np.array([np.median(im[y, 1160:1200] if y < 700 else im[y, 1165:1205], axis=0) for y in range(H)]); renk = cv2.GaussianBlur(renk.astype(np.float32)[:, None], (1, 31), 0); yol[:] = renk + rng.normal(0, 1.5, (H, W, 1))
def alan(p, bgr): cv2.fillPoly(yol, [np.array(p, np.int32)], bgr, cv2.LINE_AA)
orn = lambda x, y, r=3: tuple(float(v) for v in np.median(ham[y - r:y + r + 1, x - r:x + r + 1], axis=(0, 1)))
alan([(850, 848), (1122, 660), (1080, 640), (840, 640), (840, 848)], orn(866, 822)); alan([(850, 806), (1108, 660), (1080, 640), (840, 640)], (74, 150, 116)); alan([(850, 740), (1078, 660), (1060, 640), (840, 640)], orn(850, 725)); alan([(850, 706), (1000, 662), (980, 640), (840, 640)], orn(850, 690))
cv2.line(yol, (850, 848), (1122, 660), (110, 110, 118), 2, cv2.LINE_AA); cv2.line(yol, (850, 808), (1108, 660), (96, 104, 112), 2, cv2.LINE_AA)
a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.5)[..., None]; im = im * (1 - a) + yol * a
# --- geçitteki ok, el ve yazı: çizgiler kaçış noktasına doğru düz sürer
def yolda(x0, u, x1, d, k0, k1):
    X, Y = np.meshgrid(np.arange(x0, x1), np.arange(u, d)); top = []
    for yk in np.linspace(k0, k1, 7): top.append(cv2.remap(im, (KX + (X - KX) * (yk - KY) / (Y - KY)).astype(np.float32), np.full(X.shape, yk, np.float32), cv2.INTER_LINEAR))
    w = np.ones(X.shape, np.float32); r = np.linspace(0, 1, 26); w[:, :26] *= r; w[:, -26:] *= r[::-1]; w = w[..., None]; im[u:d, x0:x1] = im[u:d, x0:x1] * (1 - w) + w * (np.median(top, axis=0) + rng.normal(0, 1.5, (d - u, x1 - x0, 1)))
# her çizginin iki kenarı üstte ve altta bulunur, arası düz birleştirilir
def kenar(y): s = cv2.GaussianBlur(im[y - 1:y + 2].mean((0, 2))[None].astype(np.float32), (5, 1), 0)[0] > 185; k = np.where(np.diff(s.astype(int)) != 0)[0]; return k[(k > (700 if y < 1000 else 560)) & (k < 1500)]
ku, ka = kenar(981), kenar(1117); print('kenarlar', ku, ka); doku = np.median(im[1114:1124], axis=0); n = min(len(ku), len(ka))
for y in range(982, 1114):
    s = (y - 981) / (1117 - 981); e = ku[:n] * (1 - s) + ka[:n] * s; X = np.arange(int(max(676 - (y - 982) * .62, 597)), 1136); kay = np.interp(X, np.r_[e[0] - 300, e, e[-1] + 300], np.r_[ka[0] - 300, ka[:n], ka[n - 1] + 300]); im[y, X] = cv2.remap(doku[None].astype(np.float32), kay[None].astype(np.float32), np.zeros((1, len(X)), np.float32), cv2.INTER_LINEAR)[0] + rng.normal(0, 1.5, (len(X), 1))
yolda(870, 1260, 1710, 1395, 1250, 1257)
# --- ışık kartı ve yan panel
satir(1694, 664, 1952, 898, 5)
for x in range(2002, 2546): t = (x - 2002) % 180; im[318:1275, x] = im[318:1275, 2001 - (t if t < 90 else 179 - t)]
# --- yeşil ışığın hüzmesi: okulun pencereleri sağdan, ağaç kendi yarısından tamamlanır
q = lambda v, o: int(round(o + v / 1.6)); u, d = q(295, 280), q(500, 280)
def tasi(a, b, kayma): im[u:d, a:b] = ham[u:d, a + kayma:b + kayma]
tasi(q(555, 1440), q(602, 1440), 39); im[u:d, q(474, 1440):q(555, 1440)] = im[u:d, q(474, 1440) + 78:q(555, 1440) + 78]
x0 = 1500; n = 84; u0 = q(290, 280); ag = im.copy(); ag[u0:561, x0:x0 + n] = ham[u0:561, x0 - n:x0][:, ::-1]
tac = np.zeros((H, W), np.uint8); cv2.ellipse(tac, (1505, 482), (74, 84), 0, 0, 360, 1, -1); tac[561:] = 0; tac[:, :x0] = 0; al = cv2.GaussianBlur(tac.astype(np.float32), (0, 0), 1.5)[..., None]
# tacın dışında kalan yeşil parıltı: yeşil fazlası alınır
bo = im[u0:640, 1500:1590].copy(); faz = np.clip(bo[..., 1] - bo[..., [0, 2]].max(-1) - 6, 0, None); bo[..., 1] -= faz * .7; im[u0:640, 1500:1590] = bo; im = im * (1 - al) + ag * al
# ok kalıntısı ve bordürün köşesi: bordür kendi yönünde sürer
im[1028:1056, 596:650] = im[1060:1088, 558:612]
for y in range(976, 1012): e = int(704 - (y - 976) * 1.19); im[y, e - 48:e] = im[y + 40, e - 48 - 48:e - 48]
# sağ alt köşe: bordür düz sürer, kaldırım sade
kal = np.median(im[1120:1135, 1960:1995].reshape(-1, 3), axis=0); kop = im.copy()
for x in range(2002, W):
    sx = 2001 - (x - 2002) % 60; ys = np.arange(1062, 1395); yk = np.round(ys - .78 * (x - sx)).astype(int); ok = yk >= 1126 + .773 * (sx - 1875); im[ys, x] = np.where(ok[:, None], kop[np.maximum(yk, 1125), sx], kal + rng.normal(0, 1.2, (len(ys), 1)))
webp('cadde', im[135:1395], q=86)
# --- tilki
p = ham[408:718, 2290:2524].copy(); p = cv2.resize(p, None, fx=1.5, fy=1.5, interpolation=cv2.INTER_LANCZOS4); h, w = p.shape[:2]; mk = np.zeros((h + 2, w + 2), np.uint8); yum = cv2.bilateralFilter(p, 7, 18, 5)
for t in [(x, y) for x in range(1, w, 5) for y in (1, h - 2)] + [(x, y) for y in range(1, h, 5) for x in (1, w - 2)]:
    if not mk[t[1] + 1, t[0] + 1] and p[t[1], t[0]].min() > 165: cv2.floodFill(yum, mk, t, 0, (5,) * 3, (5,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
al = tek(cv2.morphologyEx((mk[1:-1, 1:-1] == 0).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)))
zem = np.median(p[:20, :20], axis=(0, 1)); bos = cv2.morphologyEx((np.abs(yum.astype(int) - zem).max(-1) < 9).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); n, et, ist, _ = cv2.connectedComponentsWithStats(bos)
for i in range(1, n):
    if ist[i, 4] > 160: al[cv2.dilate((et == i).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0] = 0
a = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), 1); yy, xx = np.where(a > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); webp('tilki', p[c], a[c].astype(np.uint8), 92)
if len(sys.argv) > 1:
    t = Image.new('RGB', (1960, 1400), '#ff9ad5'); t.paste(Image.open(OUT + 'cadde.webp').resize((1960, 959)), (0, 0)); x = 4
    for f in ('cocuk', 'otobus', 'tilki'): i = Image.open(OUT + f + '.webp').convert('RGBA'); print(f, i.size); t.paste(i, (x, 964), i); x += i.width + 20
    t.save(sys.argv[1] + '/d5.png')
