"""Sesin yayılması deneyi: sınıf (düğmeler, dalgalar, TINNN yazısı, tokmak ve top silinir; onlar kodla çizilir), tokmak ve tilki.
Kullanım: python scripts/art/lab-14-ses.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900 (alt şerit yerine zemin uzatılır)."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-14-ses.jpg', 'public/assets/art/lab/14/', 14)
n = lambda *v: [int(round(q * k)) for q in v]
def sat(x0, y0, x1, y1, w=4): a, u, b, d = n(x0, y0, x1, y1); K.satir(a, u, b, d, w)
K.tilki(*n(1364, 314, 1557, 491), f=2)
def tekyan(x0, y0, x1, y1, kay, w=4):   # yalnızca temiz taraftan doldurur
    a, u, b, d, c = n(x0, y0, x1, y1, kay); K.im[u:d, a:b] = np.median(K.im[u:d, c - w:c + w], axis=1)[:, None] + K.rng.normal(0, .8, (d - u, b - a, 1))
for q in ((84, 402, 93.5, 420), (93, 402, 98, 412), (97, 402, 141, 409.5)): a, u, b, d = n(*q); K.ham[u:d, a:b] = np.median(K.ham[slice(*n(420, 440)), slice(*n(56, 70))], (0, 1))
K.nesne('tokmak', *n(44, 404, 141, 514), f=3)
sat(536, 104, 1064, 166)                                               # aşama çubuğu
# diyapazon: dalgalar, yazı, top, tokmak
sat(195, 284, 316, 334); sat(217, 332, 264, 445); sat(194, 334, 219, 366); sat(194, 402, 219, 445)
a, u, b, d, v, w = n(162, 364, 194, 406, 345, 362); K.im[u:d, a:b] = np.median(K.im[v:w, a:b], axis=0)[None] + K.rng.normal(0, .8, (d - u, b - a, 1)); tekyan(192.5, 362, 219, 406, 224)
tekyan(74, 326, 140.5, 407, 70); tekyan(46, 402, 141.5, 440, 42); tekyan(46, 438, 146, 488, 42); sat(46, 486, 82, 514)
sat(594, 322, 673, 347); sat(594, 358, 673, 382)                       # ip dalgaları
a = n(568)[0]
for x0, y0, x1, y1 in ((575, 546, 609, 606), (604, 578, 642, 606)):     # parmak çizgileri
    x0, y0, x1, y1 = n(x0, y0, x1, y1); f = np.clip(np.minimum(np.arange(x1 - x0) + 1, 8) / 8, 0, 1)[None, :, None]; K.im[y0:y1, x0:x1] = K.im[y0:y1, x0:x1] * (1 - f) + (np.median(K.im[y0:y1, a - 5:a + 5], axis=1)[:, None] + K.rng.normal(0, 1, (y1 - y0, x1 - x0, 1))) * f
m = np.zeros(K.im.shape[:2], np.uint8)
for q in ((1002, 436, 1033, 504), (1091, 436, 1122, 484), (1100, 484, 1122, 504), (1024, 426, 1046, 443), (1077, 426, 1099, 443)): a, u, b, d = n(*q); m[u:d, a:b] = ((K.im[u:d, a:b, 2] - K.im[u:d, a:b, 0]) > 22) * 255   # zilin dalgaları
K.sil(cv2.dilate(m, np.ones((7, 7), np.uint8)), 5)
for x0, x1 in ((62, 256), (264, 420), (505, 702), (727, 956), (988, 1188)): sat(x0, 708, x1, 766)   # düğmeler
sat(1249, 84, 1573, 793)
u, d = n(84)[0], n(790)[0]; s = K.im[u:d]; ek = n(816)[0] - (d - u); alt = np.repeat(np.median(s[-10:], axis=0)[None], ek, 0) + K.rng.normal(0, 1, (ek, s.shape[1], 1)); s = np.vstack([s, alt * np.linspace(1, .93, ek)[:, None, None]])
s = cv2.resize(s, (2200, int(s.shape[0] * 2200 / s.shape[1])), interpolation=cv2.INTER_AREA); K.webp('sinif', keskin(s, .2), q=88); print(s.shape)
if len(sys.argv) > 1:
    t = Image.new('RGB', (1900, 1700), '#ff9ad5'); i = Image.open(K.OUT + 'sinif.webp'); t.paste(i.crop((0, 0, 1750, i.height)).resize((1900, i.height * 1900 // 1750)), (0, 0)); x = 0
    for f in ('tilki', 'tokmak'): q = Image.open(K.OUT + f + '.webp').convert('RGBA'); t.paste(q, (x, 1230), q); x += q.width + 20
    t.save(sys.argv[1] + '/d14.png')
