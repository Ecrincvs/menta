"""İtme ve çekme deneyi: laboratuvar temizlenir (düzenek, etiket, kart ve panel silinir); iki el, ağırlıklar ve tilki kesilir.
Araba, yay ve dinamometre hareket ettiği için kodda çizilir. Kullanım: python scripts/art/lab-12-kuvvet.py [önizleme klasörü]
Koordinatlar 1600x900 görünüme göredir; sahne y 84'ten başlar."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-12-kuvvet.jpg', 'public/assets/art/lab/12/', 12); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def bgr(r, g, b): return np.array((b, g, r), np.float32)
for ad, *b in (('ag50', 257, 652, 290, 693), ('ag100', 307, 643, 344, 693), ('ag200', 361, 636, 401, 693)): K.nesne(ad, *n(*b), f=3)
K.tilki(*n(1379, 333, 1562, 491), f=2)
# --- eller
def egri(l, s=16):
    l = [l[0]] + l + [l[-1]]; c = []
    for p0, p1, p2, p3 in zip(l, l[1:], l[2:], l[3:]):
        p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
        for t in np.linspace(0, 1, s, endpoint=False): c.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return c + [l[-1]]
def el(ad, l, ox, oy, x0, y0, x1, y1):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round((np.array(egri(l), float) / 3 + (ox, oy)) * k * 16).astype(int)], 255, cv2.LINE_AA, 4); a, u, b, d = n(x0, y0, x1, y1); K.webp(ad, K.ham[u:d, a:b], cv2.GaussianBlur(m[u:d, a:b], (0, 0), .7)); print(ad, d - u, b - a)
el('el-sol', [(-6, 72), (60, 99), (120, 126), (200, 131), (268, 136), (310, 160), (345, 192), (385, 232), (420, 280), (447, 325), (436, 339), (420, 336), (392, 302), (352, 268), (342, 296), (322, 340), (318, 366), (298, 377), (268, 360), (222, 330), (178, 304), (128, 276), (92, 240), (60, 217), (-6, 214)], 0, 330, 0, 350, 152, 460)
el('el-sag', [(1547, 1196), (1552, 1170), (1572, 1118), (1604, 1086), (1660, 1066), (1725, 1057), (1775, 1076), (1815, 1112), (1850, 1136), (1892, 1150), (1892, 1290), (1800, 1284), (1740, 1270), (1690, 1271), (1655, 1250), (1628, 1212), (1600, 1212), (1572, 1210)], 620, 320 - 785 / 3, 1132, 408, 1250, 496)
im = K.im
def don(a, u, b, d, x, w=6): a, u, b, d, x, w = *n(a, u, b, d), *n(x, w); im[u:d, a:b] = np.median(im[u:d, x:x + w], axis=1)[:, None] + K.rng.normal(0, .8, (d - u, b - a, 1))
def dik(a, u, b, d, y, w=5): a, u, b, d, y, w = *n(a, u, b, d), *n(y, w); im[u:d, a:b] = np.median(im[y:y + w, a:b], axis=0)[None] + K.rng.normal(0, .8, (d - u, b - a, 1))
def sat(a, u, b, d, w=5): K.satir(*n(a, u), *n(b, d), int(w * k))
def boya(l, renk, yum=0):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(np.array(l, float) * k * 16).astype(int)], 255, cv2.LINE_AA, 4); a = m.astype(np.float32) / 255
    if yum: a = cv2.GaussianBlur(a, (0, 0), yum * k)
    K.im[:] = K.im * (1 - a[..., None]) + renk * a[..., None]
al = lambda x, y, r=4: np.median(K.ham[n(y - r)[0]:n(y + r)[0], n(x - r)[0]:n(x + r)[0]].reshape(-1, 3).astype(np.float32), axis=0)
# --- duvar, zemin ve sağdaki dolap
dolap, supurge, zemin, tahta, kenar = al(20, 470), al(165, 463, 3), al(1236, 540), al(150, 575, 3), bgr(150, 98, 52)
sat(330, 336, 762, 456); don(241, 336, 330, 456, 331); don(828, 330, 1250, 456, 800, 20)
don(330, 438, 1250, 455.6, 331)
# --- sol dolap, zemin ve masanın sol kenarı
boya([(0, 340), (241, 340), (241, 418), (13, 590), (0, 600)], dolap, 1.5); boya([(241, 418), (241, 434), (0, 616), (0, 600)], supurge, 1.5); boya([(241, 434), (241, 456), (180, 456), (76, 596), (0, 700), (0, 616)], zemin, 1.5)
for x, y in ((128, 0), (62, 0)): boya([(x, 340), (x + 2, 340), (x + 2, 503 + (128 - x) * .75), (x, 503 + (128 - x) * .75)], dolap * .82, .8)
for x, y in ((44, 448), (66, 438), (150, 408), (168, 400)): boya([(x, y), (x + 5, y - 2), (x + 5, y + 30), (x, y + 32)], dolap * .66, .8)
# --- masa üstü
don(330, 457, 1084, 482, 334, 8); a = K.ham[n(457)[0]:n(482)[0], n(334)[0]:n(342)[0]].astype(np.float32)
boya([(184, 457), (332, 457), (332, 484), (164, 484)], np.median(a.reshape(-1, 3), axis=0)); boya([(1084, 457), (1130, 520), (1180, 590), (1250, 688), (1250, 456)], zemin, .6); don(70, 594, 1176, 730, 441, 8)
boya([(162, 484), (152, 497), (78, 596), (150, 596), (152, 484)], tahta); boya([(78, 595), (152, 595), (152, 571), (97, 571)], tahta)
boya([(126, 566), (170, 574), (170, 600), (126, 600)], tahta, 1); don(1170, 640, 1192, 730, 441, 8)
for q in ([(184, 455.6), (1084, 455.6), (1084, 457.4), (184, 457.4)], [(184, 456), (186, 457), (79, 597), (77, 596)], [(1083, 457), (1085, 456), (1178, 592), (1176, 593)]): boya(q, kenar)
# --- düğmeler, puan kutusu, alt yazı, aşama çubuğu
sat(404, 780, 866, 838); don(930, 786, 1224, 828, 920, 6); dik(930, 826, 1224, 842, 845); don(404, 836, 1036, 900, 300); dik(1036, 860, 1076, 900, 853)
don(530, 102, 1004, 170, 500, 10); dik(996, 102, 1068, 170, 172); sat(232, 212, 416, 266); don(848, 212, 1004, 266, 838); don(1004, 212, 1052, 266, 1054); don(1248, 86, 1420, 900, 1240, 5); don(1420, 86, 1580, 900, 1584, 5); boya([(1246, 600), (1302, 600), (1302, 762), (1246, 684)], zemin, .6); boya([(1176, 592), (1178, 591), (1296, 752), (1294, 753)], kenar); K.im[:n(90)[0]] = K.im[n(91)[0]]
u = n(84)[0]; s = cv2.resize(K.im[u:], (2000, int((H - u) * 2000 / W)), interpolation=cv2.INTER_AREA); K.webp('lab', s, q=88); print('lab', s.shape)
if len(sys.argv) > 1: K.pano(sys.argv[1] + '/d12.png', ['lab'], ['tilki', 'el-sol', 'el-sag', 'ag50', 'ag100', 'ag200'])
