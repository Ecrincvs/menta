"""Pusula ve ülkeler deneyi: masa sahnesi temizlenir (yazı, pusula, düğme, kart ve panel silinir); yapılar ve tilki kesilir. Pusula ile bayraklar kodda çizilir.
Kullanım: python scripts/art/lab-09-pusula.py [önizleme klasörü]   Koordinatlar 1900x1069 görünüme göredir; sahne y 100'den başlar."""
import cv2, numpy as np, os, sys, tempfile
from lab_ortak import *
KAYNAK = 'docs/reference/lab-09-pusula.jpg'; k = 2688 / 1900
N = Kesim(KAYNAK, 'public/assets/art/lab/09/', 9); gec = os.path.join(tempfile.gettempdir(), 'lab09.png'); cv2.imwrite(gec, cv2.resize(N.ham, (1900, 1069), interpolation=cv2.INTER_AREA)); K = Kesim(gec, N.OUT, 9); ham = K.ham.astype(np.float32); os.remove(gec)
n = lambda *v: [int(round(q * k)) for q in v]
x0, y0, x1, y1 = n(745, 846, 779, 878); g = N.ham[y0:y1, x0:x1]; cv2.circle(g, (int((772.6 - 745) * k), int((843.6 - 846) * k)), int(13 * k), tuple(map(int, np.median(g[-3:].reshape(-1, 3), axis=0))), -1)
for ad, *b in (('bulgaristan', 446, 847, 481, 878), ('rusya', 595, 836, 629, 878), ('gurcistan', 745, 846, 779, 878), ('iran', 894, 846, 926, 878), ('irak', 1045, 849, 1078, 878), ('misir', 1191.5, 852, 1227, 878), ('libya', 1341.5, 844, 1377, 878), ('yunanistan', 1490, 847, 1523, 878)): N.nesne(ad, *n(*b), f=4)
N.tilki(*n(1690, 266, 1860, 486), f=2)
# --- gök: aşama çubuğu, başlık, üst etiketler
def gok(a, b, u, d, s=9):
    L, R = [cv2.GaussianBlur(np.median(K.im[u:d, i:i + 8], axis=1).astype(np.float32)[:, None], (1, 6 * s + 1), s) for i in (a - 8, b)]; t = np.linspace(0, 1, b - a)[None, :, None]; t = t * t * (3 - 2 * t); K.im[u:d, a:b] = L * (1 - t) + R * t + K.rng.normal(0, .8, (d - u, b - a, 1))
gok(612, 1284, 98, 280); gok(692, 1222, 280, 392)
# --- pusulanın sağındaki ışın: yanındaki manzaranın aynası
def ayna(a, b, u, d, eksen, gecis=10):
    x = np.arange(a, b); K.im[u:d, a:b] = K.im[u:d, 2 * eksen - x]
ayna(1050, 1212, 392, 560, 1212); ayna(690, 850, 392, 560, 689)
# --- harita üstündeki yazılar ve düğme
m = np.zeros(K.ham.shape[:2], np.uint8)
for a, u, b, d in ((694, 622, 814, 678), (1086, 622, 1216, 678)): p = K.ham[u:d, a:b].astype(np.int16); m[u:d, a:b] = cv2.dilate((p.max(-1) < 150).astype(np.uint8), np.ones((7, 7), np.uint8))
K.sil(m, 4); K.satir(776, 700, 1170, 822, 6); K.satir(790, 560, 1112, 700, 6)
# --- ülke kartları: aralıklardaki sütunlardan
ar = [354, 502, 951, 1099.5, 1249, 1398, 1546]; C = [np.median(ham[816:942, int(x) - 2:int(x) + 2], axis=1) for x in ar]
for x in range(356, 1546): i = min(np.searchsorted(ar, x, 'right') - 1, 5); t = np.clip((x - ar[i]) / (ar[i + 1] - ar[i]), 0, 1); K.im[816:942, x] = C[i] * (1 - t) + C[i + 1] * t + K.rng.normal(0, 1, (126, 1))
K.satir(650, 940, 812, 978, 6); K.satir(824, 944, 1376, 1032, 6); K.satir(676, 1030, 1226, 1066, 6)
# --- yan panel
K.im[198:262, 1476:1900] = cv2.GaussianBlur(np.median(K.im[198:262, 1466:1476], axis=1).astype(np.float32)[:, None], (1, 31), 5) + K.rng.normal(0, .8, (64, 424, 1))
x = np.arange(1476, 1900); t = np.clip((x - 1476) / 24, 0, 1)[None, :, None]; t = np.repeat(t, 510, 0); t[:105] = np.clip((x - 1476) / 300, 0, 1)[None, :, None]; t[436:] = np.clip((x - 1506) / 24, 0, 1)[None, :, None]; sag = K.im[262:772, 1900 - x].copy(); duz = np.repeat(np.median(K.im[262:772, 1470:1476], axis=1)[:, None], len(x), 1); K.im[262:772, x[0]:x[-1] + 1] = duz * (1 - t) + sag * t
gok(1468, 1590, 198, 356, 6)
K.webp('masa', keskin(K.im[100:1069], .25), q=88); print('masa', K.im[100:1069].shape)
if len(sys.argv) > 1: K.pano(sys.argv[1] + '/d9.png', ['masa'], ['tilki', 'bulgaristan', 'rusya', 'gurcistan', 'iran', 'irak', 'misir', 'libya', 'yunanistan'])
