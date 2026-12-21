"""Elektrik devresi: boş çalışma masası (devre, yazılar, tepsi silinir), devre elemanları ve tilki. Tahta, kablolar, ampul ve anahtar kolu kodla çizilir.
Kullanım: python scripts/art/lab-19-devre.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900 (alt kenar 18. deneyin masasından)."""
import sys
from lab_ortak import *
K = Sahne16('docs/reference/lab-19-devre.jpg', 'public/assets/art/lab/19/', 19); n = K.n; k = K.k; H, W = K.ham.shape[:2]
def Z(f, ox, oy): return lambda *q: [(ox + x / f, oy + y / f) for x, y in q]
def yay(cx, cy, rx, ry, a0, a1, m=24): t = np.radians(np.linspace(a0, a1, m)); return [(cx + rx * np.cos(v), cy + ry * np.sin(v)) for v in t]
K.tilki(*n(1420, 238, 1566, 433), f=3)
for ad, q, e in (('i-pil', (102, 690, 184, 724), 40), ('i-yatak', (200, 677, 290, 737), 44), ('i-duy', (403, 681, 468, 728), 26), ('i-anahtar', (498, 676, 580, 736), 40)): K.nesne(ad, *n(*q), esik=e)
# --- pil ve pil yatağı
z = Z(4.6, 495, 515); PIL = z((150, 71), (790, 71), (802, 90), (801, 235), (640, 245), (605, 290), (340, 290), (320, 262), (300, 240), (138, 238), (135, 130), (140, 85))
YAT = z((83, 60), (105, 57), (114, 72), (130, 96), (140, 80), (150, 70), (790, 70), (801, 82), (822, 57), (850, 57), (862, 70), (891, 180), (889, 250), (879, 350), (870, 361), (75, 361), (63, 350), (49, 210), (52, 180))
a, u, b, d, o = n(590, 526, 605, 539, 22); K.ham[u:d, a:b] = K.ham[u:d, a + o:b + o]                          # etiket oku
K.cokgen('pil', PIL, f=4); ham = K.ham.copy()
m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(np.array(PIL) * k).astype(int)], 1); yy = np.arange(H)[:, None, None] / k; koyu = np.array([44, 38, 35]) + np.clip((yy - 540) / 35, 0, 1) * np.array([22, 20, 18]); K.ham = np.where(m[..., None] == 1, koyu + np.zeros((H, W, 3)), ham).astype(np.uint8)
K.cokgen('yatak', z((83, 60), (105, 57), (114, 72), (138, 118), (800, 118), (822, 57), (850, 57), (862, 70), (891, 180), (889, 250), (879, 350), (870, 361), (75, 361), (63, 350), (49, 210), (52, 180)), f=4); K.ham = ham
# --- duy: ampulün altındaki yuva boş çizilir
z = Z(4.6, 540, 340); cv2.fillPoly(K.ham, [np.round(np.array(z(*yay(265, 128, 112, 33, 0, 360, 60))) * k * 16).astype(int)], (236, 240, 243), cv2.LINE_AA, 4); cv2.polylines(K.ham, [np.round(np.array(z(*yay(265, 128, 112, 33, 178, 362, 40))) * k * 16).astype(int)], False, (62, 82, 104), 2, cv2.LINE_AA, 4)
cv2.fillPoly(K.ham, [np.round(np.array(z(*yay(265, 130, 86, 22, 0, 360, 60))) * k * 16).astype(int)], (104, 116, 124), cv2.LINE_AA, 4); cv2.polylines(K.ham, [np.round(np.array(z(*yay(265, 130, 86, 22, 0, 360, 60))) * k * 16).astype(int)], True, (62, 82, 104), 2, cv2.LINE_AA, 4)
K.cokgen('duy', z(*yay(265, 128, 114, 35, 180, 360), (379, 158), *yay(265, 235, 217, 92, -58, 0), (483, 300), *yay(265, 300, 217, 95, 0, 180), (47, 235), *yay(265, 235, 217, 92, 180, 238), (151, 158)), f=4)
# --- anahtar tabanı ve uçları (kol kodla)
z = Z(4.6, 770, 380); a, u, b, d, o = n(858, 495, 871, 503, 16); K.ham[u:d, a:b] = K.ham[u:d, a + o:b + o]; mm = np.zeros((H, W), np.uint8); cv2.line(mm, tuple(n(911.5, 469)), tuple(n(926, 460)), 255, 9); K.ham = cv2.inpaint(K.ham, mm, 4, cv2.INPAINT_TELEA)
K.cokgen('anahtar', z((55, 354), (146, 354), (147, 285), (158, 267), (230, 267), (238, 280), (246, 306), (253, 320), (253, 354), (504, 354), (506, 285), (515, 267), (595, 267), (603, 280), (603, 308), (616, 320), (616, 354), (648, 354), (660, 370), (715, 505), (713, 561), (100, 563), (87, 552), (46, 420), (49, 375)), f=4)
# --- bağlantı ucu: sağ yarısı kablonun altında kaldığı için sol yarısı aynalanır
c = int(round((290 + 174 / 7) * k)); a, b, u, d = *n(299, 340), *n(505, 562); r = c - a; K.ham[u:d, c:c + r] = K.ham[u:d, a:c][:, ::-1]
z = Z(7, 290, 505); sol = [(174, 94), (140, 97), (108, 108), (92, 135), (93, 170), (101, 195), (124, 214), (124, 260), (86, 274), (69, 300), (71, 345), (110, 371), (174, 383)]; K.cokgen('uc', z(*sol, *[(348 - x, y) for x, y in sol[::-1]]), f=5)
# --- masa: her satır, solda ve sağda temiz kalan tahtadan doldurulur
K.sat(365, 172, 826, 230); K.sat(430, 228, 866, 338)
kay = K.im.copy()
for py in range(n(337)[0], n(795)[0]):
    y = py / k; xl = max(150 - (y - 336) * .92, 34) + 8; xr = 1096 if y < 431 else 1160; a, b = n(xl, xr); L = np.median(kay[py, a - 6:a + 6], axis=0); R = np.median(kay[py, b - 8:b + 8], axis=0); t = np.linspace(0, 1, b - a)[:, None]; K.im[py, a:b] = L * (1 - t) + R * t + K.rng.normal(0, 1, (b - a, 1))
g = cv2.GaussianBlur(K.im, (31, 1), 0); a, u, b, d = n(60, 345, 1090, 795); K.im[u:d, a:b] = g[u:d, a:b] + K.rng.normal(0, 1, (d - u, b - a, 1))
# sağa doğru: dolaplar aynalanır, masa sürer
a, b, c = n(1174, 1600, 1174); u, d = n(168, 337); m = min(b - a, c); K.im[u:d, a:a + m] = K.im[u:d, c - m:c][:, ::-1]
u, d = n(337, 795); a = n(1098)[0]; K.im[u:d, a:W] = np.median(K.im[u:d, a - 12:a - 2], axis=1)[:, None] + K.rng.normal(0, 1, (d - u, W - a, 1))
# sola ve yukarıya doğru
u, d, a = *n(168, 795), n(29)[0]; K.im[u:d, :a] = K.im[u:d, a:a + 3].mean(1, keepdims=True)
u, d = n(84, 171); K.im[u:d] = np.median(K.im[d:d + 5], axis=0)[None] + K.rng.normal(0, 1, (d - u, W, 1))
K.tekyan(240, 84, 290, 168, 234); K.tekyan(1110, 84, 1242, 168, 1104)   # mikroskop ve ayak boruları uzamasın
# alt: masanın kenarı (18. deneyin temizlenmiş sahnesi)
alt = cv2.imread('public/assets/art/lab/18/sinif.webp'); alt = cv2.resize(alt, (W, int(round(alt.shape[0] * W / alt.shape[1])))).astype(np.float32); u, d = n(784, 900); K.im[u:d] = alt[n(784 - 84)[0]:n(784 - 84)[0] + d - u]
r = n(26)[0]; t = np.linspace(0, 1, r)[:, None, None]; K.im[u - r:u] = K.im[u - r:u] * (1 - t) + K.im[u:u + 3].mean(0)[None] * t
K.sahne('masa')
if len(sys.argv) > 1: K.onizle(sys.argv[1] + '/d19.png', 'masa', ['pil', 'yatak', 'duy', 'anahtar', 'uc', 'i-pil', 'i-yatak', 'i-duy', 'i-anahtar', 'tilki'])
