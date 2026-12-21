"""Dünya'nın hareketleri: uzay zemini (yörüngeler, yazılar, Dünya silinir; Güneş kalır), dönen Dünya kareleri, Ay ve astronot tilki.
Dünya dokusu: NASA Blue Marble, "Land shallow topo 2048.jpg" (Public domain, https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg).
Kullanım: python scripts/art/lab-20-dunya.py <doku.jpg> [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900."""
import sys
from lab_ortak import *
K = Sahne16('docs/reference/lab-20-dunya.jpg', 'public/assets/art/lab/20/', 20); n = K.n; k = K.k; H, W = K.ham.shape[:2]
# --- dönen Dünya: 48 kare (7,5 derece), eksen 23,5 derece sağa eğik, bakış 12 derece kuzeyden. Ayrıntı src/lab/deneyler/Dunya.tsx ile aynı olmalı.
doku = cv2.imread(sys.argv[1]).astype(np.float32); N, B, E = 48, 256, np.radians(23.5); beta = np.radians(12); TH, TW = doku.shape[:2]; doku = np.clip((doku / 255) ** .74 * 255 * 1.04, 0, 255); h = cv2.cvtColor(doku.astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32); h[..., 1] = np.clip(h[..., 1] * 1.12, 0, 255); doku = cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2BGR)
q = 2; r = B * q / 2 - 4 * q; yy, xx = np.mgrid[0:B * q, 0:B * q]; X = (xx - B * q / 2 + .5) / r; Y = -(yy - B * q / 2 + .5) / r; R2 = X * X + Y * Y; Zz = np.sqrt(np.clip(1 - R2, 0, 1)); x = X * np.cos(E) - Y * np.sin(E); y = X * np.sin(E) + Y * np.cos(E)
fi = np.arcsin(np.clip(y * np.cos(beta) + Zz * np.sin(beta), -1, 1)); dl = np.arctan2(x, Zz * np.cos(beta) - y * np.sin(beta)); al = np.clip((1 - np.sqrt(R2)) * r / q + .5, 0, 1)
kenar = np.clip(1 - Zz, 0, 1)[..., None] ** 2.2; pano = np.zeros((6 * B, 8 * B, 4), np.uint8)
for i in range(N):
    lam = dl + np.radians(-10 - i * 360 / N); u = ((lam / (2 * np.pi) + .5) % 1) * TW - .5; v = (.5 - fi / np.pi) * TH - .5; g = cv2.remap(doku, u.astype(np.float32), v.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP).astype(np.float32); g = g * (1 - kenar * .55) + np.array([255, 205, 140]) * kenar * .55
    c = np.dstack([np.clip(g, 0, 255), al * 255]); c = cv2.resize(c, (B, B), interpolation=cv2.INTER_AREA); s, t = divmod(i, 8); pano[s * B:(s + 1) * B, t * B:(t + 1) * B] = np.clip(c, 0, 255)
K.webp('dunya', pano[..., :3], pano[..., 3], q=82)
# --- Ay ve tilki
a, u, b, d = n(537, 632, 583, 678); p = K.ham[u:d, a:b]; f = 4; g = keskin(buyut(p.astype(np.float32), f), .4); yy, xx = np.mgrid[0:g.shape[0], 0:g.shape[1]]; m = np.clip(20.8 * k * f - np.hypot(xx - (560 - 537) * k * f, yy - (655 - 632) * k * f), 0, 2) / 2; K.webp('ay', g, (m * 255).astype(np.uint8))
K.ayir('tilki', (1390, 330, 1558, 522), [[(1430, 360), (1500, 360), (1510, 400), (1490, 425), (1440, 425), (1420, 395)], [(1445, 435), (1495, 435), (1500, 475), (1455, 480)]], [[(1390, 330), (1405, 330), (1405, 410), (1390, 410)], [(1390, 465), (1435, 465), (1445, 522), (1390, 522)], [(1530, 330), (1558, 330), (1558, 400), (1545, 405)]], f=3)
# --- uzay: silinen yerler çevrenin rengiyle doldurulur, üstüne yıldız serpilir
m = np.zeros((H, W), np.uint8)
for q4 in ((550, 84, 1050, 152), (422, 208, 584, 292), (448, 288, 549, 320), (528, 308, 560, 342), (680, 228, 920, 278), (984, 208, 1166, 294), (934, 234, 992, 298), (1036, 288, 1116, 342), (134, 411, 300, 516), (286, 440, 350, 500), (464, 396, 570, 426), (396, 412, 484, 480), (250, 594, 330, 632), (506, 494, 604, 530), (530, 674, 590, 708), (586, 608, 652, 670), (318, 654, 510, 784), (966, 410, 1138, 491), (908, 440, 972, 462), (1070, 576, 1184, 634), (696, 610, 904, 718), (544, 748, 1056, 900), (1242, 104, 1580, 852), (0, 890, 1600, 900)): a, u, b, d = n(*q4); m[u:d, a:b] = 1
cv2.circle(m, tuple(n(417, 562)), n(146)[0], 1, -1); cv2.circle(m, tuple(n(560, 655)), n(38)[0], 1, -1); cv2.ellipse(m, tuple(n(419, 580)), tuple(n(226, 107)), 0, 0, 360, 1, n(16)[0]); cv2.ellipse(m, tuple(n(800, 464)), tuple(n(399, 183)), 0, 0, 360, 1, n(22)[0]); cv2.line(m, tuple(n(385, 645)), tuple(n(352, 706)), 1, 14)
o = 8; kc = cv2.resize(K.im, (W // o, H // o), interpolation=cv2.INTER_AREA); km = (cv2.resize(m.astype(np.float32), (W // o, H // o), interpolation=cv2.INTER_AREA) > 0).astype(np.float32); iyi = 1 - km; iyi[:int(90 * k / o)] = 0; cv2.circle(iyi, (int(800 * k / o), int(450 * k / o)), int(300 * k / o), 0, -1); iyi = cv2.erode(iyi, np.ones((3, 3), np.uint8)); dolu = kc * iyi[..., None]; top = np.zeros_like(kc); ag = np.zeros_like(km)
for sg in (4, 9, 20, 45):
    w = cv2.GaussianBlur(iyi, (0, 0), sg); v = cv2.GaussianBlur(dolu, (0, 0), sg) / np.maximum(w, 1e-4)[..., None]; g = np.clip((w - .12) / .2, 0, 1) * (1 - ag) if sg < 45 else 1 - ag; top += v * g[..., None]; ag += g
top = cv2.GaussianBlur(top, (0, 0), 1.6)
# Güneş'in parıltısı: silinmemiş yerlerden yarıçapa göre ölçülür, dolguya eklenir
gy, gx = np.mgrid[0:H // o, 0:W // o]; rr = np.hypot(gx * o / k - 800, gy * o / k - 450); hal = np.zeros((40, 3)); yar = np.arange(40) * 7 + 98
for q in range(40): se = (np.abs(rr - yar[q]) < 7) & (km < .5); hal[q] = np.median((kc - top)[se], axis=0) if se.sum() > 8 else (hal[q - 1] * .85)
hal = np.maximum(cv2.GaussianBlur(hal.astype(np.float32), (1, 5), 1.2), 0) * np.clip((370 - yar) / 90, 0, 1)[:, None]; top += np.dstack([np.interp(rr, yar, hal[:, c], right=0) for c in range(3)]); w = cv2.GaussianBlur(cv2.dilate(m, np.ones((7, 7), np.uint8)).astype(np.float32), (0, 0), 4)[..., None]; K.im = K.im * (1 - w) + (cv2.resize(top, (W, H), interpolation=cv2.INTER_CUBIC) + K.rng.normal(0, 1.2, (H, W, 1))) * w
yil = np.zeros((H, W), np.float32); ys, xs = np.where(m == 1); sec = K.rng.choice(len(ys), 420, replace=False)
for j in sec: cv2.circle(yil, (int(xs[j]), int(ys[j])), 1 if K.rng.random() < .85 else 2, float(K.rng.uniform(40, 190)), -1, cv2.LINE_AA)
K.im = np.clip(K.im + cv2.GaussianBlur(yil, (0, 0), .7)[..., None] * np.array([1, .95, .88]), 0, 255)
# Güneş'in üstündeki yazı: aynı yüzeyin altındaki dokuyla kapanır
a, u, b, d, o2 = n(738, 428, 864, 473, 42); p = K.im[u + o2:d + o2, a:b][::-1].copy(); w = np.zeros((d - u, b - a), np.float32); w[10:-10, 10:-10] = 1; w = cv2.GaussianBlur(w, (0, 0), 5)[..., None]; fark = np.median(K.im[u - 6:u, a:b], axis=(0, 1)) - np.median(p[:8], axis=(0, 1)); K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - w) + (p + fark * .3) * w
u, d = n(84)[0], n(88)[0]; K.im[u:d] = K.im[d + 1]
K.sahne('uzay')
if len(sys.argv) > 2: K.onizle(sys.argv[2] + '/d20.png', 'uzay', ['ay', 'tilki', 'dunya'])
