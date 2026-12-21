"""Besin testi: sınıf masası ve üç test tepsisi (yazılar, damlalıklar, lekeler silinir), test sonuçları, damlalıklar, besinler ve tilki.
Biüret ayıracı gerçekte MAVİDİR, proteinle mora döner: resimdeki mor ayıraç maviye çevrilir.
Kullanım: python scripts/art/lab-18-besin.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900."""
import sys
from lab_ortak import *
K = Sahne16('docs/reference/lab-18-besin-testi.jpg', 'public/assets/art/lab/18/', 18); n = K.n; k = K.k; H, W = K.ham.shape[:2]; HAM = K.ham.copy()
def bolge(pts): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(np.array(pts, float) * k).astype(int)], 1); return m
kutu = lambda a, b, c, d: [(a, b), (c, b), (c, d), (a, d)]
def ton(im, m, dh, ds=1.0):
    """maskedeki mor tonları kaydırır"""
    h = cv2.cvtColor(np.clip(im, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); s = (m == 1) & (h[..., 0] > 116) & (h[..., 0] < 176) & (h[..., 1] > 28); w = cv2.GaussianBlur(s.astype(np.float32), (0, 0), .8)[..., None]; h2 = h.copy(); h2[..., 0] = (h[..., 0].astype(int) + dh) % 180; h2[..., 1] = np.clip(h[..., 1] * ds, 0, 255); return im * (1 - w) + cv2.cvtColor(h2, cv2.COLOR_HSV2BGR).astype(np.float32) * w
K.tilki(*n(1338, 332, 1540, 511), f=3)
# --- damlalık (temiz olan mordur): iyot kehribar, biüret mavi
D = [(x / 2.3 + 430, y / 2.3 + 230) for x, y in [(538, 37), (548, 34), (560, 36), (567, 45), (566, 56), (542, 90), (541, 98), (524, 146), (516, 147), (497, 129), (432, 206), (420, 224), (396, 242), (386, 244), (381, 239), (382, 230), (392, 219), (399, 200), (477, 115), (459, 100), (459, 92), (478, 68), (486, 66), (497, 71), (520, 47)]]
for ad, dh, ds in (('damla-iyot', 62, 2.2), ('damla-biuret', -24, 1.4)): K.ham = np.clip(ton(HAM.astype(np.float32), bolge(kutu(580, 240, 690, 345)), dh, ds), 0, 255).astype(np.uint8); K.cokgen(ad, D, f=3)
K.ham = HAM
K.cokgen('tereyagi', [(876, 512), (877, 509), (912, 491), (918, 491), (946, 504), (946, 527), (905, 544), (877, 530)], f=4)
for ad, q in (('ekmek', (190, 725, 222, 758)), ('yumurta', (317, 725, 344, 758)), ('ceviz', (472, 726, 502, 757)), ('patates', (567, 726, 596, 757)), ('sut', (695, 726, 721, 757))): K.nesne(ad, *n(*q), esik=14 if ad in ('yumurta', 'sut') else 20)
# --- yazılar
K.tekyan(552, 96, 1044, 156, 546); K.ince([(180, 360), (192, 369)], 7); K.sat(74, 334, 185, 391); K.tekyan(341, 228, 491, 269, 497); K.sat(331, 268, 432, 402); K.sat(326, 402, 350, 413)
K.sat(588, 240, 684, 333); K.sat(586, 332, 622, 353)
K.tekyan(214, 510, 399.5, 567, 213, 2); K.sat(297, 499, 324, 513)
a, u, b, d, c = n(296, 476, 326, 500, 341); K.im[u:d, a:b] = K.im[u:d, 2 * c - b:2 * c - a][:, ::-1]
K.sat(608, 489, 637, 515); K.sat(548, 512.6, 707, 567)
K.dgecis(702, 450, 760, 481); K.sat(888, 321, 1042, 379); K.sat(963, 376, 1001, 418); K.sat(983, 414, 1002, 433); K.sat(1087, 287, 1196, 343)
# --- test öncesi: lekesiz ekmek, patates ve kâğıt; mavi biüret
sonra = K.im.copy(); hsv = cv2.cvtColor(np.clip(K.im, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); mor = ((hsv[..., 0] > 112) & (hsv[..., 0] < 170) & (hsv[..., 1] > 30)).astype(np.uint8); R = lambda *q: [(x / 3 + 20, y / 3 + 230) for x, y in q]
ekm = bolge(R((236, 880), (370, 803), (506, 858), (503, 908), (380, 970), (240, 918)))
sivi = mor * bolge(R((180, 800), (565, 800), (565, 1030), (180, 1030))) * (1 - ekm); h2 = hsv.astype(np.float32); h2[..., 1] *= .28; h2[..., 2] = 255 - (255 - h2[..., 2]) * .45; w = cv2.GaussianBlur(sivi.astype(np.float32), (0, 0), 1.2)[..., None]; K.im = K.im * (1 - w) + cv2.cvtColor(np.clip(h2, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) * w
soluk = ((K.ham[..., 2].astype(int) - K.ham[..., 0]) < 42).astype(np.uint8); ic = bolge(R((250, 883), (372, 815), (494, 862), (494, 905), (440, 938), (382, 964), (252, 912))); K.sil(cv2.dilate(soluk * ic, np.ones((11, 11), np.uint8)) * ic * 255, 5); K.sil(cv2.dilate(soluk * bolge(R(*kutu(885, 612, 1010, 700))), np.ones((11, 11), np.uint8)) * 255, 5)
Q = lambda *q: [(x / 2.3 + 430, y / 2.3 + 230) for x, y in q]; K.sil((bolge(Q((1254, 505), (1282, 470), (1340, 462), (1402, 466), (1438, 518), (1412, 562), (1340, 575), (1264, 552))) | bolge(Q((1232, 480), (1270, 480), (1270, 508), (1232, 508)))) * 255, 7)
K.im = ton(K.im, bolge(kutu(476, 385, 545, 502)), -24, 1.3); K.im = ton(K.im, bolge(kutu(575, 390, 622, 499)), -34, 1.1)
def ek(ad, x0, y0, x1, y1, im, yum=5):   # sahnenin üstüne tam oturan sonuç resmi, yumuşak kenarlı
    a, u, b, d = n(x0, y0, x1, y1); m = np.zeros((d - u, b - a), np.float32); r = int(yum * 1.5); m[r:-r, r:-r] = 1; m = cv2.GaussianBlur(m, (0, 0), yum / 2); K.webp(ad, im[u:d, a:b], (np.clip(m, 0, 1) * 255).astype(np.uint8), q=92); print(ad, x0, y0 - 84, x1 - x0, y1 - y0)
ek('t-ekmek', 76, 495, 212, 578, sonra); ek('t-patates', 308, 425, 362, 470, sonra); ek('t-leke', 958, 424, 1060, 482, HAM.astype(np.float32))
def morart(ad, x0, y0, x1, y1, ust, sag, sol):
    im = K.im.copy(); h = cv2.cvtColor(np.clip(im, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); m = bolge([(sol, ust + 3), (sol + 5, ust), (sag - 5, ust), (sag, ust + 3), (sag, 484), (sag - 5, 494), (sol + 5, 494), (sol, 484)]); m = m * ((h[..., 1] < 92) & (h[..., 2] > 150)); w = cv2.GaussianBlur(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 1)[..., None]; g = im.mean(-1, keepdims=True) / 235
    yy = np.clip((np.arange(H) / k - ust) / (494 - ust), 0, 1)[:, None, None]; renk = np.array([222, 120, 186]) * (1 - yy) + np.array([188, 60, 172]) * yy; im = im * (1 - w) + np.clip(renk * g ** 1.5, 0, 255) * w; ek(ad, x0, y0, x1, y1, im, 3)
morart('t-yumurta', 634, 390, 680, 502, 397, 671.5, 641.5); morart('t-sut', 712, 400, 758, 500, 407, 750.5, 718.5)
K.sat(150, 654, 1092, 781); K.sat(472, 798, 1050, 866); K.sat(556, 870, 1044, 894); K.sat(1244, 164, 1582, 804)
K.sahne('sinif')
if len(sys.argv) > 1:
    K.onizle(sys.argv[1] + '/d18.png', 'sinif', ['damla-iyot', 'damla-biuret', 'tereyagi', 'ekmek', 'yumurta', 'ceviz', 'patates', 'sut', 't-ekmek', 't-patates', 't-leke', 't-yumurta', 't-sut', 'tilki'])
