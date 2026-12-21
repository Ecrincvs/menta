"""Tat alma deneyi: oda temizlenir, dil bölge renkleri olmadan yeniden boyanır (dilin her yeri bütün tatları alır); sekiz besin ve tilki kesilir.
Kullanım: python scripts/art/lab-11-tatlar.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84'ten başlar."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-11-tatlar.jpg', 'public/assets/art/lab/11/', 11); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def bgr(r, g, b): return np.array((b, g, r), np.float32)
for ad, *b in (('limon', 367, 643, 431, 695), ('bal', 489, 682, 537, 737), ('kraker', 596, 683, 660, 737), ('biber', 712, 683, 771, 736), ('cikolata', 828, 682, 888, 738), ('tursu', 943, 683, 1001, 737), ('zeytin', 1056, 683, 1118, 737), ('kahve', 1169, 683, 1236, 737)): K.nesne(ad, *n(*b), f=3, delik=ad == 'zeytin')
K.tilki(*n(1438, 227, 1566, 393), f=2)
agiz_im = K.ham.astype(np.float32).copy()
# --- ağzın içindeki çizgi ve parıltılar
z = lambda l: np.round((np.array(l, float) / 2.3 + (620, 210)) * k).astype(int)
iz = np.zeros((H, W), np.uint8)
for q in ([(530, 440), (835, 254)], [(5, 494), (200, 575)], [(640, 566), (812, 512)], [(5, 606), (125, 574)]): cv2.line(iz, *[tuple(map(int, v)) for v in z(q)], 255, 13)
for (x, y), r in (((145, 377), 34), ((186, 327), 21), ((657, 327), 27), ((687, 388), 18)): cv2.circle(iz, tuple(map(int, z([(x, y)])[0])), int(r / 2.3 * k), 255, -1)
agiz_im = cv2.inpaint(agiz_im.astype(np.uint8), iz, 5, cv2.INPAINT_TELEA).astype(np.float32)
# --- dil: yeniden boyanır
def egri(l, s=40):
    l = [l[-1]] + l + [l[0], l[1]]; c = []
    for p0, p1, p2, p3 in zip(l, l[1:], l[2:], l[3:]):
        p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
        for t in np.linspace(0, 1, s, endpoint=False): c.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return c
DIL = [(413, 403), (350, 382), (285, 374), (225, 386), (172, 424), (138, 490), (124, 570), (130, 650), (152, 740), (190, 822), (250, 902), (325, 952), (413, 970), (502, 952), (578, 902), (638, 822), (676, 740), (698, 650), (704, 570), (690, 490), (656, 424), (602, 386), (542, 374), (478, 382)]
sinir = (np.array(egri(DIL), float) / 2.3 + (620, 210)) * k; dm = np.zeros((H, W), np.uint8); cv2.fillPoly(dm, [np.round(sinir * 16).astype(int)], 255, cv2.LINE_AA, 4)
# --- ağzın maskesi (duvar ve masadan daha kırmızı)
a, u, b, d = n(612, 205, 990, 655); p = agiz_im[u:d, a:b]; m0 = ((p[..., 2] - p[..., 1]) > 52).astype(np.uint8)
m0 = cv2.morphologyEx(m0, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))); m0 = np.maximum(m0, (dm[u:d, a:b] > 127).astype(np.uint8)); m0 = tek(m0); m0 = cv2.morphologyEx(cv2.copyMakeBorder(m0, 40, 40, 40, 40, cv2.BORDER_CONSTANT), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (35, 35)))[40:-40, 40:-40]
agiz = np.zeros((H, W), np.uint8); agiz[u:d, a:b] = tek(m0) * 255
uz = cv2.distanceTransform((dm > 127).astype(np.uint8), cv2.DIST_L2, 5); kn = np.clip(uz / 95, 0, 1)[..., None] ** .6
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); cx, uy = 800 * k, (210 + 374 / 2.3) * k; v = ((yy - uy) / (259 * k)).clip(0, 1)[..., None]
dil = bgr(206, 84, 92) * (1 - kn) + (bgr(228, 116, 114) * (1 - v) + bgr(246, 146, 138) * v) * kn
dil *= 1 - .3 * np.exp(-((yy - uy) / (16 * k)) ** 2)[..., None]                                     # damağın gölgesi
oy = ((yy - uy) / (170 * k)); oluk = np.exp(-((xx - cx) / (4.5 * k)) ** 2) * np.clip(oy * 4, 0, 1) * np.clip((1.05 - oy) * 3, 0, 1); dil *= 1 - .2 * oluk[..., None]
for s, e in ((-1, 1), (1, 1)): dil += (bgr(255, 214, 206) - dil) * (.34 * np.exp(-((xx - cx - s * 34 * k) / (17 * k)) ** 2 - ((yy - (uy + 150 * k)) / (62 * k)) ** 2))[..., None]
q = np.random.default_rng(5); t = np.zeros((H, W), np.float32); g = np.zeros((H, W), np.float32)
for _ in range(420): # tat tomurcukları
    x, y = q.uniform(670, 930) * k, q.uniform(382, 625) * k
    if uz[int(y), int(x)] > 14: r = int(q.uniform(2.2, 4.4)); cv2.circle(t, (int(x), int(y)), r, 1, -1, cv2.LINE_AA); cv2.circle(g, (int(x) + 1, int(y) + 2), r, 1, -1, cv2.LINE_AA)
dil = dil * (1 - .16 * cv2.GaussianBlur(g, (0, 0), 1.2)[..., None]); dil += (bgr(255, 190, 182) - dil) * (.42 * cv2.GaussianBlur(t, (0, 0), .9))[..., None]
x_ = dm[..., None] / 255.; agiz_im = agiz_im * (1 - x_) + dil * x_; ck = np.zeros((H, W), np.uint8); cv2.polylines(ck, [np.round(sinir * 16).astype(int)], True, 255, 6, cv2.LINE_AA, 4); c_ = ck[..., None] / 255.; agiz_im = agiz_im * (1 - c_) + bgr(140, 34, 48) * c_
# --- oda: ağzın arkasındaki duvar ve masa
def sat(a, u, b, d, w=5): K.satir(*n(a, u), *n(b, d), int(w * k))
m = np.zeros((H, W), np.uint8); cv2.polylines(m, [np.array([n(x, y) for x, y in ((414, 636), (424, 612), (440, 588), (456, 568), (476, 548))])], False, 255, 24); K.sil(m, 5)
sat(456, 84, 1196, 636)
# --- tepsi: kartların arası, limonun yeri sağ ucun aynası
ar = [int(v * k) for v in (453, 570.5, 685, 800, 915, 1029.5, 1144, 1259)]; u, d = n(670, 786); C = [np.median(K.ham[u:d, x - 4:x + 4].astype(np.float32), axis=1) for x in ar]; C[0] = C[1]
for x in range(ar[0], ar[-1]): i = min(np.searchsorted(ar, x, 'right') - 1, 6); t = (x - ar[i]) / (ar[i + 1] - ar[i]); K.im[u:d, x] = C[i] * (1 - t) + C[i + 1] * t + K.rng.normal(0, 1, (d - u, 1))
# yan panel: üstte duvar, altta soldaki dolabın aynası
a, o, b, u, d = n(1204, 1436, 1582, 172, 405); duv = np.median(K.im[u:d, a - 8:a], axis=1)[:, None]; tah = np.median(K.im[u:d, b:b + 8], axis=1)[:, None]; K.im[u:d, a:o] = duv + K.rng.normal(0, 1, (d - u, o - a, 1)); K.im[u:d, o:b] = tah
a, b, u, d = *n(1204, 1582), *n(405, 634); x = np.arange(a, b); t = np.repeat(np.clip((x - a) / 10, 0, 1)[None, :, None], d - u, 0); t[n(532)[0] - u:] = np.clip((x - a) / 90, 0, 1)[None, :, None]; duz = np.median(K.im[u:d, a - 8:a], axis=1)[:, None]; K.im[u:d, a:b] = K.im[u:d, 2 * int(cx) - x] * t + duz * (1 - t)
sat(1200, 606, 1302, 642); K.im[:n(91)[0]] = K.im[n(91)[0]]
u, d, a, b = *n(618, 800), *n(296, 470); x = np.arange(a, b); t = np.clip((b - x) / 40, 0, 1)[None, :, None] * np.clip((x - a) / 20, 0, 1)[None, :, None]; K.im[u:d, a:b] = K.im[u:d, 2 * int(cx) - x] * t + K.im[u:d, a:b] * (1 - t)
sat(632, 804, 1222, 868); sat(556, 868, 1044, 896)
a_ = cv2.GaussianBlur(cv2.erode(agiz, np.ones((3, 3), np.uint8)).astype(np.float32) / 255, (0, 0), 1.1)[..., None]
yan = cv2.GaussianBlur(agiz.astype(np.float32) / 255, (0, 0), 16)[..., None]; K.im = K.im * (1 - .16 * yan); K.im = K.im * (1 - a_) + agiz_im * a_
u = n(84)[0]; s = K.im[u:]; s = cv2.resize(s, (2000, int(s.shape[0] * 2000 / W)), interpolation=cv2.INTER_AREA); K.webp('oda', keskin(s, .25), q=88); print('oda', s.shape)
if len(sys.argv) > 1: K.pano(sys.argv[1] + '/d11.png', ['oda'], ['tilki', 'limon', 'bal', 'kraker', 'biber', 'cikolata', 'tursu', 'zeytin', 'kahve'])
