"""Doğal ve yapay çevre deneyi: iki manzara (yazı, sürüklenen kart ve ok silinir), sekiz varlık ve tilki kesilir.
Kullanım: python scripts/art/lab-10-dogal-yapay.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-10-dogal-yapay.jpg', 'public/assets/art/lab/10/', 10); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def bgr(r, g, b): return np.array((b, g, r), np.float32)
for ad, *b in (('selale', 243, 489, 331, 554), ('apartman', 244, 657, 320, 728), ('orman', 383, 657, 483, 730), ('kopru', 531, 662, 632, 730), ('dag', 680, 658, 786, 729), ('park', 835, 653, 931, 726), ('magara', 985, 655, 1085, 725), ('yol', 1133, 655, 1233, 729)): K.nesne(ad, *n(*b), f=2, delik=ad in ('park', 'kopru'))
a, u, b, d = n(1563, 262, 1576, 434); s = K.ham[u:d, a:b].astype(np.float32); zem = np.median(K.ham[n(246)[0]:n(256)[0], n(1540)[0]:n(1558)[0]].reshape(-1, 3).astype(np.float32), axis=0); ciz = K.ham[n(250)[0], a:b].astype(np.float32); ciz = ciz[np.abs(ciz - zem).sum(-1).argmax()]
yak = np.minimum.reduce([np.abs(s - (zem * (1 - t) + ciz * t)).max(-1) for t in np.linspace(0, 1, 6)]) < 16; s[yak] = zem; K.ham[u:d, a:b] = s  # kartın çizgisi
K.tilki(*n(1469, 262, 1594, 432), f=2)
# --- gökteki yazılar
def gok(a, b, u, d, s=15):
    a, b, u, d = n(a, b, u, d); L, R = [cv2.GaussianBlur(np.median(K.im[u:d, i:i + 8], axis=1).astype(np.float32)[:, None], (1, 6 * s + 1), s) for i in (a - 8, b)]; t = np.linspace(0, 1, b - a)[None, :, None]; t = t * t * (3 - 2 * t); K.im[u:d, a:b] = L * (1 - t) + R * t + K.rng.normal(0, .8, (d - u, b - a, 1))
gok(138, 540, 211, 280); gok(786, 1168, 211, 277)
# --- sürüklenen kartın yeri: çimen, toprak kıyı ve ırmak
z = lambda l: (np.array(l, float) / 2.2 + (20, 195)) * k
def maske(q): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(q * 16).astype(int)], 255, cv2.LINE_AA, 4); return m
def egri(l, s=40): # Catmull-Rom
    l = [l[0]] + l + [l[-1]]; c = []
    for p0, p1, p2, p3 in zip(l, l[1:], l[2:], l[3:]):
        p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
        for t in np.linspace(0, 1, s, endpoint=False): c.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return c + [l[-1]]
delik = maske(z([(432, 604), (640, 602), (742, 606), (742, 908), (432, 908)])); kiyi = egri([(632, 606), (700, 618), (738, 644), (716, 690), (640, 742), (560, 786), (480, 828), (420, 860), (360, 900), (330, 925)])
yeni = K.im.copy(); su = cv2.GaussianBlur(np.zeros((H, W), np.float32), (3, 3), 0)
yy, xx = np.mgrid[0:H, 0:W]; gy = ((yy / k - 465) / 145).clip(0, 1)[..., None]; 
def yan(x):
    c = K.im[:, int((x / 2.2 + 20) * k) - 6:int((x / 2.2 + 20) * k) + 6]; return cv2.GaussianBlur(np.median(c, axis=1).astype(np.float32)[:, None], (1, 151), 40)
cim = yan(416) * .45 + bgr(160, 194, 92) * .55; irmak = yan(752) * .6 + bgr(112, 188, 224) * .4
def koy(m, renk): global yeni; a = m[..., None] / 255.; yeni = yeni * (1 - a) + renk * a
koy(np.full((H, W), 255, np.uint8), irmak)
sol = kiyi + [(200, 925), (200, 560), (632, 560)]; kay = [(x + 6, y + 13) for x, y in kiyi] + [(200, 940), (200, 560), (632, 560)]
koy(maske(z([(x + 10, y + 19) for x, y in kiyi] + [(200, 946), (200, 560), (632, 560)])), bgr(70, 142, 190)); koy(maske(z(kay)), bgr(148, 98, 58)); koy(maske(z([(x + 2, y + 3) for x, y in kiyi] + [(200, 928), (200, 560), (632, 560)])), bgr(96, 118, 44)); koy(maske(z(sol)), cim)
for q in ([(560, 838), (620, 826), (690, 832)], [(640, 780), (690, 768), (732, 772)], [(500, 880), (560, 870), (640, 876)], [(690, 720), (716, 712), (738, 714)]): cv2.polylines(yeni, [np.round(z(egri(q)) * 16).astype(int)], False, tuple(map(float, bgr(190, 228, 244))), 3, cv2.LINE_AA, 4)
for x, y in ((478, 660), (560, 690), (640, 660), (500, 760), (590, 636)):
    for d in (-9, -3, 4, 10): cv2.line(yeni, tuple(int(v) for v in z([(x + d * .5, y)])[0]), tuple(int(v) for v in z([(x + d * 1.5, y - 17 + abs(d) * .6)])[0]), tuple(map(float, bgr(94, 142, 52))), 3, cv2.LINE_AA)
yeni += K.rng.normal(0, 1.2, (H, W, 1)); a = np.minimum(1, cv2.GaussianBlur(cv2.dilate(delik, np.ones((15, 15), np.uint8)).astype(np.float32) / 255, (0, 0), 5))[..., None]; K.im = K.im * (1 - a) + yeni * a
# --- kesikli ok
m = np.zeros((H, W), np.uint8); cv2.polylines(m, [np.round(z(egri([(278, 925), (300, 890), (340, 846), (390, 808), (440, 786)]))).astype(int)], False, 255, 46, cv2.LINE_AA); K.sil(m, 5)
def kart(ad, x0, y0, x1, y1): a, u, b, d = n(x0, y0, x1, y1); K.webp(ad, keskin(K.im[u:d, a:b], .3), q=88); print(ad, d - u, b - a)
kart('dogal', 34, 207, 641, 612); kart('yapay', 672, 207, 1279, 612)
if len(sys.argv) > 1: K.pano(sys.argv[1] + '/d10.png', ['dogal'], ['tilki', 'selale', 'apartman', 'orman', 'kopru', 'dag', 'park', 'magara', 'yol'])
