"""Sürtünme deneyi: sınıf ve üç rampa (yazılar, cetveller, arabalar, düğmeler silinir), araba ve tilki.
Kullanım: python scripts/art/lab-17-surtunme.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900."""
import sys
from lab_ortak import *
K = Sahne16('docs/reference/lab-17-surtunme.jpg', 'public/assets/art/lab/17/', 17); n = K.n
K.tilki(*n(1424, 246, 1566, 458), f=3)
R = lambda *q: [(x / 1.6, y / 1.6 + 210) for x, y in q]
K.cokgen('araba', R((1398, 203), (1410, 198), (1430, 196), (1450, 198), (1464, 206), (1478, 221), (1494, 228), (1504, 238), (1507, 246), (1506, 256), (1499, 262), (1494, 267), (1482, 271), (1470, 267), (1464, 262), (1412, 264), (1406, 269), (1394, 271), (1384, 267), (1380, 258), (1371, 255), (1368, 246), (1370, 236), (1374, 226), (1386, 213)), f=4, acik=150)
# --- yollar: cetvel ve araba, yolun kendi eğimiyle yukarıdan aşağıya doldurulur
def yol(yu, yd, L, Rr, u, d, s0, s1, ayna):
    """L, Rr: sol ve sağ kenarın üst ve alt x'i; ayna: dokuyu tekrarlamak için kullanılan satır sayısı"""
    k = K.k; xs = lambda y, s: (L[0] + (L[1] - L[0]) * (y - yu) / (yd - yu)) * (1 - s) + (Rr[0] + (Rr[1] - Rr[0]) * (y - yu) / (yd - yu)) * s
    src = K.im.copy(); H, W = src.shape[:2]
    for py in range(int(u * k), int(d * k)):
        y = py / k; a = int(np.ceil(xs(y, s0) * k)); b = int(xs(y, s1) * k); px = np.arange(a, b); s = (px / k - xs(y, 0)) / (xs(y, 1) - xs(y, 0)); i = (py - int(u * k)) % (2 * ayna); i = i if i < ayna else 2 * ayna - 1 - i; j = (int(d * k) - py) % (2 * ayna); j = j if j < ayna else 2 * ayna - 1 - j; t = (y - u) / (d - u); r = 0
        for yy, w in ((u - 1 - i / k, 1 - t), (d + 1 + j / k, t)): X = np.clip(np.round(xs(yy, 0) * k + s * (xs(yy, 1) - xs(yy, 0)) * k).astype(int), 0, W - 1); r = r + src[int(yy * k), X] * w
        K.im[py, a:b] = r + K.rng.normal(0, 1, (b - a, 1))
Y1 = (328.7, 392, (417, 386), (967, 984)); Y2 = (421, 494, (376, 340), (992, 1010)); Y3 = (529, 610, (328, 289), (1017, 1042))
K.sat(426, 326, 454, 345); K.sat(424, 594, 448, 613)
yol(*Y1, 342, 380, .004, .985, 2); yol(*Y1, 332.5, 384, .74, .975, 1); yol(*Y2, 441, 477, .004, .995, 6); yol(*Y2, 427, 483, .4, .65, 5); yol(*Y3, 551, 591, .004, .985, 9); K.kopya(402, 536, 524, 604, 130)
# --- yazılar
K.sat(546, 100, 1056, 158); K.sat(298, 222, 434, 279); K.dikey(414, 270, 628, 313, 265, 269); K.tekyan(414, 313, 628, 328, 640)
K.ince([(338, 268), (328, 296)], 9); K.sat(122, 414, 166, 462)
K.tekyan(438, 608, 584, 634, 600); K.ince([(264, 600), (256, 612), (248, 638)], 13)
K.sat(66, 629, 272, 640)
K.sat(66, 634, 1116, 736)
K.sat(1012, 320, 1136, 343); K.sat(1018, 378, 1130, 396); K.sat(1044, 420, 1162, 441); K.sat(1056, 476, 1152, 495); K.sat(1076, 531, 1194, 552); K.sat(1090, 590, 1182, 608)
K.sat(608, 778, 992, 866); K.sat(556, 868, 1046, 896); K.sat(1228, 182, 1576, 732)
K.sahne('sinif')
if len(sys.argv) > 1: K.onizle(sys.argv[1] + '/d17.png', 'sinif', ['araba', 'tilki'])
