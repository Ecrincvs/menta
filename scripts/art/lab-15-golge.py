"""Gölge deneyi: sinema salonu (düğmeler, yazılar, fener, kukla ve gölge silinir), fener, kukla, gölge ve tilki.
Kullanım: python scripts/art/lab-15-golge.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-15-golge.jpg', 'public/assets/art/lab/15/', 15); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def sat(x0, y0, x1, y1, w=4): a, u, b, d = n(x0, y0, x1, y1); K.satir(a, u, b, d, w)
def dikey(x0, y0, x1, y1, v0, v1): a, u, b, d, v, w = n(x0, y0, x1, y1, v0, v1); K.im[u:d, a:b] = np.median(K.im[v:w, a:b], axis=0)[None] + K.rng.normal(0, 1, (d - u, b - a, 1))
def ayir(kutu, kesin, olmaz, f=2):   # GrabCut ile nesne ayırma: (piksel, saydamlık)
    x0, y0, x1, y1 = kutu; a, u, b, d = n(*kutu); p = K.ham[u:d, a:b]; m = np.full(p.shape[:2], cv2.GC_PR_FGD, np.uint8); r = int(3 * k); m[:r] = m[-2:] = 0; m[:, :r] = m[:, -r:] = 0
    for L, v in ((olmaz, 0), (kesin, 1)):
        for q in L: cv2.fillPoly(m, [np.round((np.array(q, float) - (x0, y0)) * k).astype(int)], v)
    cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); al = ((m == 1) | (m == 3)).astype(np.uint8)
    c, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.float32)
    g = keskin(buyut(p.astype(np.float32), f), .4); al = cv2.GaussianBlur(cv2.resize(al, None, fx=f, fy=f, interpolation=cv2.INTER_LINEAR), (0, 0), 1.6); return g, np.clip((al - .5) * 2.6 + .25, 0, 1)
kutu = lambda a, b, c, d: [(a, b), (c, b), (c, d), (a, d)]
K.tilki(*n(1330, 336, 1558, 507), f=2)
# --- kukla ve gölgesi
KUK = (540, 396, 728, 534); g, al = ayir(KUK, [kutu(642, 450, 668, 476), kutu(602, 474, 640, 482), kutu(690, 405, 706, 418)], [[(540, 396), (676, 397), (664, 418), (655, 433), (640, 437), (616, 445), (599, 461), (577, 463), (540, 476)], [(728, 444), (700, 446), (687, 444), (681, 454), (680, 462), (693, 464), (696, 478), (728, 478)], kutu(695, 470, 728, 534), [(664, 500), (672, 492), (728, 492), (728, 534), (672, 534)], kutu(540, 500, 600, 534), [(621, 498), (634, 492), (634.5, 520), (622, 516)], [(672, 472), (680, 473), (683, 478), (679, 480)]])
K.webp('kukla', g, (al * 255).astype(np.uint8)); gol = cv2.GaussianBlur(al, (0, 0), 2.2); K.webp('golge', np.full_like(g, 58), (gol * 255).astype(np.uint8)); print('kukla', g.shape)
# buzlu cam / asetat kukla: aynı kukla, mavimsi açık tonda
q = Image.open(K.OUT + 'kukla.webp').convert('RGBA'); v = np.asarray(q).astype(np.float32); r0, g0, b0 = v[..., 0], v[..., 1], v[..., 2]; v = np.dstack([.25 * r0 + .4 * g0 + .1 * b0 + 76.5, .25 * r0 + .45 * g0 + .12 * b0 + 91.8, .25 * r0 + .45 * g0 + .15 * b0 + 107.1, v[..., 3]]); Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)).save(K.OUT + 'kukla-cam.webp', quality=90, method=4)
# --- fener: sağ alt köşesi kartın altında kalmıştı, tabanı aynalanır
a, u, b, d, o = n(288, 626, 333, 706, 285); K.ham[u:d, a:b] = K.ham[u:d, 2 * o - b:2 * o - a][:, ::-1]
FEN = (164, 466, 376, 708); g, al = ayir(FEN, [kutu(262, 516, 345, 536), kutu(267, 564, 271, 577), kutu(273, 581, 290, 586), kutu(281, 590, 289, 680), kutu(255, 688, 315, 698)], [[(164, 466), (336, 466), (330, 473), (298, 494), (282, 498), (266, 501), (244, 508), (224, 514), (214, 524), (164, 530)], [(274, 562), (287, 558), (287, 578), (276, 578)], kutu(164, 556, 220, 708), kutu(224, 606, 276, 668), kutu(294.5, 606, 376, 668), kutu(310, 556, 376, 672), kutu(334, 640, 376, 708), [(320, 700), (331, 692), (334, 692), (334, 708), (296, 708), (306, 705)]])
K.webp('fener', g, (al * 255).astype(np.uint8)); print('fener', g.shape)
# --- salon
sat(566, 98, 1035, 148)
def tekyan(x0, y0, x1, y1, kay, w=5, gecis=0):   # yalnızca bir taraftan doldurur; gecis: sağ uçta yumuşama
    a, u, b, d, c = n(x0, y0, x1, y1, kay); L = np.median(K.im[u:d, c - w:c + w], axis=1)[:, None] + K.rng.normal(0, 1, (d - u, b - a, 1)); t = np.clip((b - a - np.arange(b - a)) / max(1, gecis * k), 0, 1)[None, :, None]; K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - t) + L * t
def dgecis(x0, y0, x1, y1, w=4):   # yukarıdan aşağıya geçiş
    a, u, b, d = n(x0, y0, x1, y1); U = np.median(K.im[u - w:u, a:b], axis=0)[None]; D = np.median(K.im[d:d + w, a:b], axis=0)[None]; t = np.linspace(0, 1, d - u)[:, None, None]; K.im[u:d, a:b] = U * (1 - t) + D * t + K.rng.normal(0, 1, (d - u, b - a, 1))
dikey(238, 399, 374, 502, 394, 399)                                     # fener etiketi ve gövdenin arkası
tekyan(212, 500, 406, 562, 206, 5, 30); tekyan(317, 562, 490, 620, 496, 3); tekyan(286, 618, 964, 716, 972); sat(209, 558, 322, 654, 3)
masa = np.zeros((H, W), np.uint8); cv2.fillPoly(masa, [np.round(np.array([(233, 653), (345, 653), (345, 709), (150, 709)]) * k).astype(int)], 1); a, u, b, d, c = n(150, 653, 345, 709, 520); L = np.median(K.im[u:d, c - 5:c + 5], axis=1)[:, None] + K.rng.normal(0, 1, (d - u, b - a, 1)); mm = cv2.GaussianBlur(masa.astype(np.float32), (0, 0), 1)[u:d, a:b, None]; K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - mm) + L * mm
dgecis(573, 333, 618, 392); dgecis(543, 440, 618, 532)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32) / k; perde = np.zeros((H, W), np.uint8); cv2.fillPoly(perde, [np.round(np.array([(618, 235), (1134, 196), (1134, 535), (618, 526)]) * k).astype(int)], 1)
kirli = np.zeros((H, W), np.uint8)
for q in ((560, 330, 728, 392), (540, 394, 728, 540), (726, 214, 1096, 545)): a, u, b, d = n(*q); kirli[u:d, a:b] = 1
X = (xx - 880) / 260; Y = (yy - 370) / 170; T = np.stack([np.ones_like(X), X, Y, X * X, Y * Y, X * Y, X ** 3, Y ** 3], -1); iyi = (perde == 1) & (kirli == 0); ic = cv2.erode(iyi.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
C, *_ = np.linalg.lstsq(T[ic][::7], K.im[ic][::7], rcond=None); dolgu = np.minimum(T @ C, (228, 243, 250)) + K.rng.normal(0, .8, (H, W, 1)); w = cv2.GaussianBlur(cv2.dilate(kirli, np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 5) * perde; K.im = K.im * (1 - w[..., None]) + dolgu * w[..., None]
sat(600, 527, 782, 569); sat(836, 532, 978, 560); sat(630, 564, 650, 630)
sat(254, 728, 984, 794); tekyan(628, 802, 1052, 862, 622); dgecis(1048, 803, 1190, 862); tekyan(594, 864, 1010, 894, 588)
sat(1286, 168, 1578, 780)
u, d = n(84)[0], n(900)[0]; s = cv2.resize(K.im[u:d], (2200, int((d - u) * 2200 / W)), interpolation=cv2.INTER_AREA); K.webp('salon', keskin(s, .2), q=88); print(s.shape)
if len(sys.argv) > 1:
    t = Image.new('RGB', (1900, 1560), '#ff9ad5'); i = Image.open(K.OUT + 'salon.webp'); t.paste(i.resize((1900, i.height * 1900 // 2200)), (0, 0)); x = 0
    for f in ('kukla', 'golge', 'fener', 'tilki'): q = Image.open(K.OUT + f + '.webp').convert('RGBA'); q.thumbnail((540, 560)); t.paste(q, (x, 985), q); x += q.width + 10
    t.save(sys.argv[1] + '/d15.png')
